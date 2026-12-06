export function round2(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

export function formatInr(value) {
  if (!Number.isFinite(value)) return '₹0.00'
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(round2(value))
}

export function formatSmartNumber(value, maxDecimals = 8) {
  if (!Number.isFinite(value)) return '0'
  if (Math.abs(value) === 0) return '0'
  if (Math.abs(value) < 1e-6 || Math.abs(value) >= 1e12) {
    return value.toPrecision(6).replace(/\.?0+$/, '')
  }
  const factor = 10 ** maxDecimals
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor
  return String(rounded)
}

export function calculatePercentage(mode, rawA, rawB) {
  const a = Number(rawA)
  const b = Number(rawB)

  if (rawA === '' || rawB === '' || !Number.isFinite(a) || !Number.isFinite(b)) {
    return { valid: false, error: 'Enter valid numbers in both fields.', result: null, formula: '', steps: '' }
  }

  switch (mode) {
    case 'of': {
      const res = (a / 100) * b
      return {
        valid: true,
        error: '',
        result: `${formatSmartNumber(res)}`,
        formula: `(X ÷ 100) × Y`,
        steps: `(${formatSmartNumber(a)} ÷ 100) × ${formatSmartNumber(b)} = ${formatSmartNumber(res)}`,
      }
    }
    case 'whatPercent': {
      if (b === 0) {
        return { valid: false, error: 'Total value (Y) cannot be zero.', result: null, formula: '', steps: '' }
      }
      const res = (a / b) * 100
      return {
        valid: true,
        error: '',
        result: `${formatSmartNumber(res)}%`,
        formula: `(X ÷ Y) × 100`,
        steps: `(${formatSmartNumber(a)} ÷ ${formatSmartNumber(b)}) × 100 = ${formatSmartNumber(res)}%`,
      }
    }
    case 'increase': {
      if (a === 0) {
        return { valid: false, error: 'Starting value (X) cannot be zero.', result: null, formula: '', steps: '' }
      }
      const diff = b - a
      const res = (diff / Math.abs(a)) * 100
      return {
        valid: true,
        error: '',
        result: `${formatSmartNumber(res)}%`,
        formula: `((New − Old) ÷ |Old|) × 100`,
        steps: `((${formatSmartNumber(b)} − ${formatSmartNumber(a)}) ÷ ${formatSmartNumber(Math.abs(a))}) × 100 = ${formatSmartNumber(res)}%`,
      }
    }
    case 'decrease': {
      if (a === 0) {
        return { valid: false, error: 'Starting value (X) cannot be zero.', result: null, formula: '', steps: '' }
      }
      const diff = a - b
      const res = (diff / Math.abs(a)) * 100
      return {
        valid: true,
        error: '',
        result: `${formatSmartNumber(res)}%`,
        formula: `((Old − New) ÷ |Old|) × 100`,
        steps: `((${formatSmartNumber(a)} − ${formatSmartNumber(b)}) ÷ ${formatSmartNumber(Math.abs(a))}) × 100 = ${formatSmartNumber(res)}%`,
      }
    }
    default:
      return { valid: false, error: 'Unsupported calculation mode.', result: null, formula: '', steps: '' }
  }
}

export function calculateDiscount(rawPrice, rawDiscount, rawExtra = '0') {
  const price = Number(rawPrice)
  const discountPct = Number(rawDiscount)
  const extraPct = rawExtra === '' ? 0 : Number(rawExtra)

  if (rawPrice === '' || rawDiscount === '' || !Number.isFinite(price) || !Number.isFinite(discountPct) || !Number.isFinite(extraPct)) {
    return { valid: false, error: 'Enter valid numeric values for price and discount.' }
  }
  if (price < 0) {
    return { valid: false, error: 'Original price cannot be negative.' }
  }
  if (discountPct < 0 || discountPct > 100 || extraPct < 0 || extraPct > 100) {
    return { valid: false, error: 'Discount percentages must be between 0% and 100%.' }
  }

  const firstDiscount = round2(price * (discountPct / 100))
  const afterFirst = round2(price - firstDiscount)
  const extraDiscount = round2(afterFirst * (extraPct / 100))
  const finalPrice = round2(afterFirst - extraDiscount)
  const totalSaved = round2(price - finalPrice)
  const effectivePct = price > 0 ? round2((totalSaved / price) * 100) : 0

  return {
    valid: true,
    error: '',
    originalPrice: round2(price),
    firstDiscount,
    afterFirst,
    extraDiscount,
    totalSaved,
    finalPrice,
    effectivePct,
  }
}

export const GST_RATES = [0, 5, 12, 18, 28]

export function calculateGst({ rawAmount, rate = 18, mode = 'exclusive', supplyType = 'intra' }) {
  const amount = Number(rawAmount)
  if (rawAmount === '' || !Number.isFinite(amount)) {
    return { valid: false, error: 'Enter a valid amount.' }
  }
  if (amount < 0) {
    return { valid: false, error: 'Amount cannot be negative.' }
  }

  let baseAmount
  let gstAmount
  let finalAmount

  if (mode === 'inclusive') {
    baseAmount = round2(amount / (1 + rate / 100))
    gstAmount = round2(amount - baseAmount)
    finalAmount = round2(amount)
  } else {
    baseAmount = round2(amount)
    gstAmount = round2(amount * (rate / 100))
    finalAmount = round2(baseAmount + gstAmount)
  }

  const cgst = supplyType === 'intra' ? round2(gstAmount / 2) : 0
  const sgst = supplyType === 'intra' ? round2(gstAmount - cgst) : 0
  const igst = supplyType === 'inter' ? gstAmount : 0

  return {
    valid: true,
    error: '',
    baseAmount,
    gstAmount,
    finalAmount,
    cgst,
    sgst,
    igst,
  }
}

/**
 * Safe recursive-descent arithmetic parser.
 * Supports +, -, *, /, %, parentheses, unary +/-, and decimals.
 * Never uses eval() or Function().
 */
export function evaluateArithmeticExpression(rawExpression) {
  const input = String(rawExpression ?? '').trim()
  if (!input) {
    return { valid: false, value: null, error: 'Enter an expression.' }
  }

  const tokens = []
  let i = 0
  while (i < input.length) {
    const ch = input[i]
    if (/\s/.test(ch)) {
      i += 1
      continue
    }
    if (/[0-9.]/.test(ch)) {
      let numStr = ''
      let dots = 0
      while (i < input.length && /[0-9.]/.test(input[i])) {
        if (input[i] === '.') dots += 1
        numStr += input[i]
        i += 1
      }
      if (dots > 1 || numStr === '.') {
        return { valid: false, value: null, error: 'Invalid number format.' }
      }
      tokens.push({ type: 'num', value: Number(numStr) })
      continue
    }
    if ('+-*/()%'.includes(ch)) {
      tokens.push({ type: 'op', value: ch })
      i += 1
      continue
    }
    return { valid: false, value: null, error: `Unsupported character "${ch}".` }
  }

  let pos = 0

  function peek() {
    return tokens[pos]
  }

  function consume() {
    const t = tokens[pos]
    pos += 1
    return t
  }

  function parseExpression() {
    let left = parseTerm()
    while (peek()?.type === 'op' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value
      const right = parseTerm()
      left = op === '+' ? left + right : left - right
    }
    return left
  }

  function parseTerm() {
    let left = parsePostfix()
    while (peek()?.type === 'op' && (peek().value === '*' || peek().value === '/')) {
      const op = consume().value
      const right = parsePostfix()
      if (op === '/') {
        if (right === 0) {
          throw new Error('Division by zero is not allowed.')
        }
        left /= right
      } else {
        left *= right
      }
    }
    return left
  }

  function parsePostfix() {
    let value = parseUnary()
    while (peek()?.type === 'op' && peek().value === '%') {
      consume()
      value /= 100
    }
    return value
  }

  function parseUnary() {
    if (peek()?.type === 'op' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value
      const val = parseUnary()
      return op === '-' ? -val : val
    }
    return parsePrimary()
  }

  function parsePrimary() {
    const tok = peek()
    if (!tok) {
      throw new Error('Unexpected end of expression.')
    }
    if (tok.type === 'num') {
      consume()
      return tok.value
    }
    if (tok.type === 'op' && tok.value === '(') {
      consume()
      const val = parseExpression()
      if (peek()?.type !== 'op' || peek().value !== ')') {
        throw new Error('Missing closing parenthesis.')
      }
      consume()
      return val
    }
    throw new Error('Invalid expression syntax.')
  }

  try {
    const result = parseExpression()
    if (pos < tokens.length) {
      return { valid: false, value: null, error: 'Invalid expression syntax.' }
    }
    if (!Number.isFinite(result)) {
      return { valid: false, value: null, error: 'Result is out of finite range.' }
    }
    return { valid: true, value: result, error: '' }
  } catch (err) {
    return {
      valid: false,
      value: null,
      error: err instanceof Error ? err.message : 'Invalid expression.',
    }
  }
}

export const UNIT_CATEGORIES = {
  length: {
    label: 'Length',
    units: [
      { id: 'mm', label: 'Millimetre (mm)', factor: 0.001 },
      { id: 'cm', label: 'Centimetre (cm)', factor: 0.01 },
      { id: 'm', label: 'Metre (m)', factor: 1 },
      { id: 'km', label: 'Kilometre (km)', factor: 1000 },
      { id: 'in', label: 'Inch (in)', factor: 0.0254 },
      { id: 'ft', label: 'Foot (ft)', factor: 0.3048 },
      { id: 'yd', label: 'Yard (yd)', factor: 0.9144 },
      { id: 'mi', label: 'Mile (mi)', factor: 1609.344 },
    ],
  },
  weight: {
    label: 'Weight',
    units: [
      { id: 'mg', label: 'Milligram (mg)', factor: 0.000001 },
      { id: 'g', label: 'Gram (g)', factor: 0.001 },
      { id: 'kg', label: 'Kilogram (kg)', factor: 1 },
      { id: 't', label: 'Metric Tonne (t)', factor: 1000 },
      { id: 'oz', label: 'Ounce (oz)', factor: 0.028349523125 },
      { id: 'lb', label: 'Pound (lb)', factor: 0.45359237 },
    ],
  },
  temperature: {
    label: 'Temperature',
    units: [
      { id: 'C', label: 'Celsius (°C)' },
      { id: 'F', label: 'Fahrenheit (°F)' },
      { id: 'K', label: 'Kelvin (K)' },
    ],
  },
  data: {
    label: 'Data (Decimal SI)',
    note: 'Uses decimal SI units (1 KB = 1,000 bytes, 1 MB = 1,000 KB).',
    units: [
      { id: 'B', label: 'Byte (B)', factor: 1 },
      { id: 'KB', label: 'Kilobyte (KB)', factor: 1e3 },
      { id: 'MB', label: 'Megabyte (MB)', factor: 1e6 },
      { id: 'GB', label: 'Gigabyte (GB)', factor: 1e9 },
      { id: 'TB', label: 'Terabyte (TB)', factor: 1e12 },
    ],
  },
  time: {
    label: 'Time',
    units: [
      { id: 's', label: 'Seconds (s)', factor: 1 },
      { id: 'min', label: 'Minutes (min)', factor: 60 },
      { id: 'hr', label: 'Hours (hr)', factor: 3600 },
      { id: 'day', label: 'Days (day)', factor: 86400 },
    ],
  },
}

export function convertUnit(categoryId, rawValue, fromUnitId, toUnitId) {
  const value = Number(rawValue)
  if (rawValue === '' || !Number.isFinite(value)) {
    return { valid: false, result: '', error: 'Enter a valid numeric value.' }
  }

  const category = UNIT_CATEGORIES[categoryId]
  if (!category) {
    return { valid: false, result: '', error: 'Unsupported unit category.' }
  }

  if (categoryId === 'temperature') {
    let celsius
    if (fromUnitId === 'C') celsius = value
    else if (fromUnitId === 'F') celsius = ((value - 32) * 5) / 9
    else if (fromUnitId === 'K') celsius = value - 273.15
    else return { valid: false, result: '', error: 'Invalid source unit.' }

    if (celsius < -273.15) {
      return { valid: false, result: '', error: 'Temperature cannot be below absolute zero (-273.15 °C / 0 K).' }
    }

    let output
    if (toUnitId === 'C') output = celsius
    else if (toUnitId === 'F') output = (celsius * 9) / 5 + 32
    else if (toUnitId === 'K') output = celsius + 273.15
    else return { valid: false, result: '', error: 'Invalid target unit.' }

    return { valid: true, result: formatSmartNumber(output), error: '' }
  }

  if (value < 0) {
    return { valid: false, result: '', error: `${category.label} value cannot be negative.` }
  }

  const fromUnit = category.units.find((u) => u.id === fromUnitId)
  const toUnit = category.units.find((u) => u.id === toUnitId)
  if (!fromUnit || !toUnit) {
    return { valid: false, result: '', error: 'Select valid source and target units.' }
  }

  const baseValue = value * fromUnit.factor
  const converted = baseValue / toUnit.factor
  return { valid: true, result: formatSmartNumber(converted), error: '' }
}
