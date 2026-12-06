export async function copyToClipboard(text) {
  if (!text && text !== '') {
    return { ok: false, error: 'Nothing to copy.' }
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(String(text))
      return { ok: true }
    }

    const textarea = document.createElement('textarea')
    textarea.value = String(text)
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)

    return copied ? { ok: true } : { ok: false, error: 'Copy command failed.' }
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to access clipboard.',
    }
  }
}
