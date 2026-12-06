export const HARMONY_MODES = [
  { id: 'complementary', label: 'Complementary' },
  { id: 'analogous', label: 'Analogous' },
  { id: 'triadic', label: 'Triadic' },
  { id: 'split-complementary', label: 'Split-Complementary' },
  { id: 'monochromatic', label: 'Monochromatic' },
]

export function normalizeHex(input) {
  const trimmed = String(input ?? '').trim()
  if (!trimmed) {
    return { valid: false, hex: '', error: 'Enter a HEX colour (e.g. #2563EB or #26E).' }
  }

  const withoutHash = trimmed.startsWith('#') ? trimmed.slice(1) : trimmed
  if (!/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(withoutHash)) {
    return {
      valid: false,
      hex: '',
      error: 'Invalid HEX format. Use #RGB or #RRGGBB with characters 0–9 and A–F.',
    }
  }

  const expanded =
    withoutHash.length === 3
      ? withoutHash
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : withoutHash

  return { valid: true, hex: `#${expanded.toUpperCase()}`, error: '' }
}

export function hexToRgb(hexInput) {
  const norm = normalizeHex(hexInput)
  if (!norm.valid) return null
  const num = parseInt(norm.hex.slice(1), 16)
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  }
}

export function rgbToHex(r, g, b) {
  const channels = [r, g, b]
  if (channels.some((c) => !Number.isInteger(c) || c < 0 || c > 255)) {
    return {
      valid: false,
      hex: '',
      error: 'Each RGB channel must be a whole number between 0 and 255.',
    }
  }
  const hex =
    '#' +
    channels
      .map((c) => c.toString(16).padStart(2, '0').toUpperCase())
      .join('')
  return { valid: true, hex, error: '' }
}

export function parseRgbString(input) {
  const trimmed = String(input ?? '').trim()
  if (!trimmed) {
    return { valid: false, rgb: null, error: 'Enter an RGB value (e.g. 37, 99, 235 or rgb(37, 99, 235)).' }
  }

  const match = trimmed.match(/^(?:rgb\s*\(\s*)?(-?\d+)\s*,\s*(-?\d+)\s*,\s*(-?\d+)\s*\)?$/i)
  if (!match) {
    return {
      valid: false,
      rgb: null,
      error: 'Invalid RGB format. Use "r, g, b" or "rgb(r, g, b)".',
    }
  }

  const r = Number(match[1])
  const g = Number(match[2])
  const b = Number(match[3])

  if ([r, g, b].some((v) => !Number.isInteger(v) || v < 0 || v > 255)) {
    return {
      valid: false,
      rgb: null,
      error: 'RGB values must be integers between 0 and 255.',
    }
  }

  return { valid: true, rgb: { r, g, b }, error: '' }
}

export function rgbToHsl(r, g, b) {
  const rn = r / 255
  const gn = g / 255
  const bn = b / 255
  const max = Math.max(rn, gn, bn)
  const min = Math.min(rn, gn, bn)
  const l = (max + min) / 2
  let h = 0
  let s = 0

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0)
        break
      case gn:
        h = (bn - rn) / d + 2
        break
      default:
        h = (rn - gn) / d + 4
        break
    }
    h /= 6
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  }
}

export function hslToHex(h, s, l) {
  const hue = ((h % 360) + 360) % 360
  const sat = Math.min(100, Math.max(0, s)) / 100
  const light = Math.min(100, Math.max(0, l)) / 100

  const c = (1 - Math.abs(2 * light - 1)) * sat
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1))
  const m = light - c / 2

  let r1 = 0
  let g1 = 0
  let b1 = 0

  if (hue < 60) {
    r1 = c
    g1 = x
  } else if (hue < 120) {
    r1 = x
    g1 = c
  } else if (hue < 180) {
    g1 = c
    b1 = x
  } else if (hue < 240) {
    g1 = x
    b1 = c
  } else if (hue < 300) {
    r1 = x
    b1 = c
  } else {
    r1 = c
    b1 = x
  }

  return rgbToHex(
    Math.round((r1 + m) * 255),
    Math.round((g1 + m) * 255),
    Math.round((b1 + m) * 255)
  ).hex
}

export function generateRandomHex() {
  const num = Math.floor(Math.random() * 0xffffff)
  return `#${num.toString(16).padStart(6, '0').toUpperCase()}`
}

export function getContrastTextColor(hex) {
  const rgb = hexToRgb(hex)
  if (!rgb) return '#0F172A'
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255
  return luminance > 0.6 ? '#0F172A' : '#FFFFFF'
}

export function generateHarmonyHexes(baseHex, mode) {
  const rgb = hexToRgb(baseHex) ?? { r: 37, g: 99, b: 235 }
  const { h, s, l } = rgbToHsl(rgb.r, rgb.g, rgb.b)
  const safeS = Math.max(25, s)
  const safeL = Math.min(72, Math.max(28, l))

  switch (mode) {
    case 'complementary':
      return [
        hslToHex(h, safeS, Math.max(20, safeL - 14)),
        hslToHex(h, safeS, safeL),
        hslToHex(h, Math.max(20, safeS - 18), Math.min(85, safeL + 22)),
        hslToHex(h + 180, safeS, safeL),
        hslToHex(h + 180, safeS, Math.max(22, safeL - 16)),
      ]
    case 'analogous':
      return [
        hslToHex(h - 40, safeS, safeL),
        hslToHex(h - 20, safeS, Math.min(82, safeL + 10)),
        hslToHex(h, safeS, safeL),
        hslToHex(h + 20, safeS, Math.min(82, safeL + 10)),
        hslToHex(h + 40, safeS, Math.max(22, safeL - 10)),
      ]
    case 'triadic':
      return [
        hslToHex(h, safeS, safeL),
        hslToHex(h, Math.max(20, safeS - 15), Math.min(84, safeL + 18)),
        hslToHex(h + 120, safeS, safeL),
        hslToHex(h + 240, safeS, safeL),
        hslToHex(h + 240, safeS, Math.max(22, safeL - 15)),
      ]
    case 'split-complementary':
      return [
        hslToHex(h, safeS, safeL),
        hslToHex(h, Math.max(20, safeS - 15), Math.min(85, safeL + 20)),
        hslToHex(h + 150, safeS, safeL),
        hslToHex(h + 210, safeS, safeL),
        hslToHex(h + 210, safeS, Math.max(22, safeL - 14)),
      ]
    case 'monochromatic':
    default:
      return [
        hslToHex(h, safeS, 20),
        hslToHex(h, safeS, 35),
        hslToHex(h, safeS, 50),
        hslToHex(h, Math.max(20, safeS - 10), 68),
        hslToHex(h, Math.max(15, safeS - 18), 84),
      ]
  }
}

export function formatPaletteExport(palette, format) {
  if (format === 'rgb') {
    return palette
      .map((item) => {
        const rgb = hexToRgb(item.hex)
        return rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : item.hex
      })
      .join('\n')
  }

  if (format === 'css') {
    const vars = palette
      .map((item, idx) => `  --color-${idx + 1}: ${item.hex};`)
      .join('\n')
    return `:root {\n${vars}\n}`
  }

  return palette.map((item) => item.hex).join('\n')
}

export function buildGradientValue({ type = 'linear', angle = 135, stops = [] }) {
  const sorted = [...stops].sort((a, b) => a.position - b.position)
  const stopList = sorted.map((s) => `${s.color} ${s.position}%`).join(', ')
  if (type === 'radial') {
    return `radial-gradient(circle, ${stopList})`
  }
  return `linear-gradient(${angle}deg, ${stopList})`
}

export function buildBoxShadowValue({
  x = 0,
  y = 8,
  blur = 24,
  spread = 0,
  color = '#0F172A',
  opacity = 0.15,
  inset = false,
}) {
  const rgb = hexToRgb(color) ?? { r: 15, g: 23, b: 42 }
  const alpha = Number(opacity.toFixed(2))
  const prefix = inset ? 'inset ' : ''
  return `${prefix}${x}px ${y}px ${blur}px ${spread}px rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`
}
