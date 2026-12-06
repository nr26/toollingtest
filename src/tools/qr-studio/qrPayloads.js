const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function isValidEmail(email) {
  return EMAIL_REGEX.test(email.trim())
}

/**
 * Escapes special characters for ZXing-compatible Wi-Fi QR payloads:
 * backslash, semicolon, comma, colon, and double quote.
 */
export function escapeWifiValue(value) {
  return String(value).replace(/([\\;,:"])/g, '\\$1')
}

export function buildWifiPayload({ ssid = '', password = '', security = 'WPA', hidden = false }) {
  const trimmedSsid = ssid.trim()
  if (!trimmedSsid) {
    return { valid: false, error: 'Enter a network name (SSID) to generate a QR code.', payload: '' }
  }

  if (security !== 'nopass' && !password) {
    return { valid: false, error: 'Enter a password or switch security type to None.', payload: '' }
  }

  const escapedSsid = escapeWifiValue(trimmedSsid)
  const escapedPassword = security === 'nopass' ? '' : escapeWifiValue(password)
  const hiddenFlag = hidden ? 'true' : 'false'

  const payload =
    security === 'nopass'
      ? `WIFI:T:nopass;S:${escapedSsid};H:${hiddenFlag};;`
      : `WIFI:T:${security};S:${escapedSsid};P:${escapedPassword};H:${hiddenFlag};;`

  return { valid: true, error: '', payload }
}

export function buildEmailPayload({ email = '', subject = '', body = '' }) {
  const trimmedEmail = email.trim()
  if (!trimmedEmail) {
    return { valid: false, error: 'Enter an email address to generate a QR code.', payload: '' }
  }

  if (!isValidEmail(trimmedEmail)) {
    return { valid: false, error: 'Enter a valid email address (e.g. name@example.com).', payload: '' }
  }

  const params = []
  if (subject.trim()) {
    params.push(`subject=${encodeURIComponent(subject.trim())}`)
  }
  if (body.trim()) {
    params.push(`body=${encodeURIComponent(body.trim())}`)
  }

  const query = params.length > 0 ? `?${params.join('&')}` : ''
  return { valid: true, error: '', payload: `mailto:${trimmedEmail}${query}` }
}

function escapeVCardValue(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
}

export function buildVCardPayload({
  fullName = '',
  phone = '',
  email = '',
  organization = '',
  website = '',
}) {
  const name = fullName.trim()
  const trimmedPhone = phone.trim()
  const trimmedEmail = email.trim()
  const trimmedOrg = organization.trim()
  const trimmedWebsite = website.trim()

  if (!name) {
    return { valid: false, error: 'Full name is required to generate a contact QR code.', payload: '' }
  }

  if (!trimmedPhone && !trimmedEmail) {
    return { valid: false, error: 'Provide at least a phone number or email address.', payload: '' }
  }

  if (trimmedEmail && !isValidEmail(trimmedEmail)) {
    return { valid: false, error: 'Enter a valid email address (e.g. name@example.com).', payload: '' }
  }

  const nameParts = name.split(/\s+/)
  const firstName = nameParts[0] ?? ''
  const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : ''

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeVCardValue(name)}`,
    `N:${escapeVCardValue(lastName)};${escapeVCardValue(firstName)};;;`,
  ]

  if (trimmedOrg) {
    lines.push(`ORG:${escapeVCardValue(trimmedOrg)}`)
  }
  if (trimmedPhone) {
    lines.push(`TEL;TYPE=CELL:${trimmedPhone}`)
  }
  if (trimmedEmail) {
    lines.push(`EMAIL:${trimmedEmail}`)
  }
  if (trimmedWebsite) {
    lines.push(`URL:${trimmedWebsite}`)
  }

  lines.push('END:VCARD')

  return { valid: true, error: '', payload: lines.join('\n') }
}
