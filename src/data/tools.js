export const CATEGORIES = [
  {
    id: 'qr-studio',
    name: 'QR Studio',
    description: 'Generate clean QR codes for links, Wi-Fi, email, and contacts.',
    iconName: 'QrCode',
  },
  {
    id: 'image-lab',
    name: 'Image Lab',
    description: 'Compress, resize, crop, and convert images locally in your browser.',
    iconName: 'Image',
  },
  {
    id: 'text-toolkit',
    name: 'Text Toolkit',
    description: 'Count words and characters, convert case, and clean up text.',
    iconName: 'Type',
  },
  {
    id: 'developer-tools',
    name: 'Developer Tools',
    description: 'Format, validate, and minify JSON, compare diffs, and encode URLs.',
    iconName: 'Code2',
  },
  {
    id: 'design-tools',
    name: 'Design Tools',
    description: 'Build colour palettes, convert HEX to RGB, and generate CSS utilities.',
    iconName: 'Palette',
  },
  {
    id: 'calculator-suite',
    name: 'Calculator Suite',
    description: 'Compute percentages, discounts, GST, and everyday unit conversions.',
    iconName: 'Calculator',
  },
]

export const TOOLS = [
  // QR Studio
  {
    id: 'qr-code-generator',
    name: 'QR Code Generator',
    categoryId: 'qr-studio',
    iconName: 'QrCode',
    description: 'Create crisp QR codes for URLs, plain text, or custom payloads.',
    keywords: ['qr', 'barcode', 'link', 'url', 'scan'],
    popularity: 100,
    status: 'ready',
  },
  {
    id: 'wifi-qr-generator',
    name: 'Wi-Fi QR Generator',
    categoryId: 'qr-studio',
    iconName: 'Wifi',
    description: 'Generate scannable QR codes so guests can join Wi-Fi networks.',
    keywords: ['wifi', 'ssid', 'network', 'password', 'qr'],
    popularity: 88,
    status: 'ready',
  },
  {
    id: 'email-qr-generator',
    name: 'Email QR Generator',
    categoryId: 'qr-studio',
    iconName: 'Mail',
    description: 'Encode pre-filled email recipients, subjects, and body text.',
    keywords: ['email', 'mailto', 'message', 'qr'],
    popularity: 72,
    status: 'ready',
  },
  {
    id: 'contact-qr-generator',
    name: 'Contact QR Generator',
    categoryId: 'qr-studio',
    iconName: 'Contact',
    description: 'Share vCard contact details that save directly to a phone.',
    keywords: ['contact', 'vcard', 'phone', 'address', 'qr'],
    popularity: 76,
    status: 'ready',
  },

  // Image Lab
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    categoryId: 'image-lab',
    iconName: 'Minimize2',
    description: 'Reduce image file size locally without uploading files.',
    keywords: ['image', 'compress', 'optimize', 'size', 'jpg', 'png', 'webp'],
    popularity: 96,
    status: 'ready',
  },
  {
    id: 'image-resizer',
    name: 'Image Resizer',
    categoryId: 'image-lab',
    iconName: 'Maximize2',
    description: 'Resize images to exact pixel dimensions or aspect ratios.',
    keywords: ['image', 'resize', 'dimensions', 'width', 'height'],
    popularity: 90,
    status: 'ready',
  },
  {
    id: 'image-cropper',
    name: 'Image Cropper',
    categoryId: 'image-lab',
    iconName: 'Crop',
    description: 'Crop photos and graphics with preset or freeform ratios.',
    keywords: ['image', 'crop', 'trim', 'aspect ratio'],
    popularity: 80,
    status: 'ready',
  },
  {
    id: 'image-converter',
    name: 'Image Converter',
    categoryId: 'image-lab',
    iconName: 'RefreshCw',
    description: 'Convert between PNG, JPEG, and WebP formats in your browser.',
    keywords: ['image', 'convert', 'png', 'jpeg', 'webp'],
    popularity: 85,
    status: 'ready',
  },

  // Text Toolkit
  {
    id: 'word-counter',
    name: 'Word Counter',
    categoryId: 'text-toolkit',
    iconName: 'FileText',
    description: 'Count words, sentences, paragraphs, and estimated reading time.',
    keywords: ['word', 'count', 'reading time', 'essay', 'text'],
    popularity: 94,
    status: 'ready',
  },
  {
    id: 'character-counter',
    name: 'Character Counter',
    categoryId: 'text-toolkit',
    iconName: 'Hash',
    description: 'Measure character lengths with and without spaces for limits.',
    keywords: ['character', 'length', 'limit', 'text', 'count'],
    popularity: 84,
    status: 'ready',
  },
  {
    id: 'case-converter',
    name: 'Case Converter',
    categoryId: 'text-toolkit',
    iconName: 'CaseSensitive',
    description: 'Switch text between uppercase, lowercase, title case, and camelCase.',
    keywords: ['case', 'uppercase', 'lowercase', 'title', 'camel'],
    popularity: 89,
    status: 'ready',
  },
  {
    id: 'duplicate-line-remover',
    name: 'Duplicate Line Remover',
    categoryId: 'text-toolkit',
    iconName: 'ListFilter',
    description: 'Remove repeated lines from lists while preserving order.',
    keywords: ['duplicate', 'lines', 'unique', 'dedupe', 'list'],
    popularity: 74,
    status: 'ready',
  },
  {
    id: 'text-cleaner',
    name: 'Text Cleaner',
    categoryId: 'text-toolkit',
    iconName: 'Eraser',
    description: 'Strip extra spaces, blank lines, and unwanted formatting.',
    keywords: ['clean', 'whitespace', 'trim', 'format', 'text'],
    popularity: 78,
    status: 'ready',
  },

  // Developer Tools
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    categoryId: 'developer-tools',
    iconName: 'Braces',
    description: 'Pretty-print JSON payloads with configurable indentation.',
    keywords: ['json', 'format', 'pretty', 'indent', 'beautify'],
    popularity: 98,
    status: 'ready',
  },
  {
    id: 'json-validator',
    name: 'JSON Validator',
    categoryId: 'developer-tools',
    iconName: 'CheckCircle2',
    description: 'Validate JSON syntax and pinpoint line and column errors.',
    keywords: ['json', 'validate', 'lint', 'syntax', 'error'],
    popularity: 86,
    status: 'ready',
  },
  {
    id: 'json-minifier',
    name: 'JSON Minifier',
    categoryId: 'developer-tools',
    iconName: 'FileCode2',
    description: 'Compact JSON by removing unnecessary whitespace and line breaks.',
    keywords: ['json', 'minify', 'compact', 'compress'],
    popularity: 75,
    status: 'ready',
  },
  {
    id: 'text-diff-checker',
    name: 'Text Diff Checker',
    categoryId: 'developer-tools',
    iconName: 'GitCompare',
    description: 'Compare two text blocks side by side to spot additions and removals.',
    keywords: ['diff', 'compare', 'text', 'changes', 'code'],
    popularity: 91,
    status: 'ready',
  },
  {
    id: 'url-encoder-decoder',
    name: 'URL Encoder / Decoder',
    categoryId: 'developer-tools',
    iconName: 'Link2',
    description: 'Encode or decode URL components and query parameters safely.',
    keywords: ['url', 'encode', 'decode', 'percent', 'query'],
    popularity: 87,
    status: 'ready',
  },

  // Design Tools
  {
    id: 'colour-palette-generator',
    name: 'Colour Palette Generator',
    categoryId: 'design-tools',
    iconName: 'Palette',
    description: 'Generate harmonious colour palettes and copy HEX codes.',
    keywords: ['colour', 'color', 'palette', 'swatch', 'scheme'],
    popularity: 92,
    status: 'ready',
  },
  {
    id: 'hex-to-rgb-converter',
    name: 'HEX to RGB Converter',
    categoryId: 'design-tools',
    iconName: 'Pipette',
    description: 'Convert colour values accurately between HEX, RGB, and HSL.',
    keywords: ['hex', 'rgb', 'hsl', 'colour', 'color', 'convert'],
    popularity: 83,
    status: 'ready',
  },
  {
    id: 'gradient-generator',
    name: 'Gradient Generator',
    categoryId: 'design-tools',
    iconName: 'Layers',
    description: 'Compose CSS linear and radial gradients and copy clean CSS.',
    keywords: ['gradient', 'css', 'linear', 'radial', 'background'],
    popularity: 79,
    status: 'ready',
  },
  {
    id: 'css-box-shadow-generator',
    name: 'CSS Box Shadow Generator',
    categoryId: 'design-tools',
    iconName: 'Square',
    description: 'Adjust shadow offset, blur, spread, and opacity visually.',
    keywords: ['css', 'box shadow', 'shadow', 'elevation'],
    popularity: 77,
    status: 'ready',
  },

  // Calculator Suite
  {
    id: 'percentage-calculator',
    name: 'Percentage Calculator',
    categoryId: 'calculator-suite',
    iconName: 'Percent',
    description: 'Calculate percentage of a value, percentage change, and ratios.',
    keywords: ['percentage', 'percent', 'math', 'change', 'ratio'],
    popularity: 93,
    status: 'ready',
  },
  {
    id: 'discount-calculator',
    name: 'Discount Calculator',
    categoryId: 'calculator-suite',
    iconName: 'Tag',
    description: 'Find final sale price and total savings after discount rates.',
    keywords: ['discount', 'sale', 'price', 'savings', 'percent'],
    popularity: 81,
    status: 'ready',
  },
  {
    id: 'gst-calculator',
    name: 'GST Calculator',
    categoryId: 'calculator-suite',
    iconName: 'Receipt',
    description: 'Compute GST-inclusive and GST-exclusive amounts quickly.',
    keywords: ['gst', 'tax', 'invoice', 'inclusive', 'exclusive'],
    popularity: 82,
    status: 'ready',
  },
  {
    id: 'basic-calculator',
    name: 'Basic Calculator',
    categoryId: 'calculator-suite',
    iconName: 'Calculator',
    description: 'Evaluate arithmetic expressions with operator precedence and keyboard support.',
    keywords: ['calculator', 'math', 'arithmetic', 'add', 'subtract', 'multiply', 'divide'],
    popularity: 89,
    status: 'ready',
  },
  {
    id: 'unit-converter',
    name: 'Unit Converter',
    categoryId: 'calculator-suite',
    iconName: 'ArrowLeftRight',
    description: 'Convert length, weight, temperature, and data storage units.',
    keywords: ['unit', 'convert', 'length', 'weight', 'temperature'],
    popularity: 88,
    status: 'ready',
  },
]

export function getCategoryById(categoryId) {
  return CATEGORIES.find((category) => category.id === categoryId) ?? null
}

export function getToolById(toolId) {
  return TOOLS.find((tool) => tool.id === toolId) ?? null
}

export function getToolsByCategory(categoryId) {
  return TOOLS.filter((tool) => tool.categoryId === categoryId)
}

export function getPopularTools(limit = 6) {
  return [...TOOLS]
    .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
    .slice(0, limit)
}

export function filterTools(query = '', categoryId = 'all') {
  const normalized = query.trim().toLowerCase()

  return TOOLS.filter((tool) => {
    if (categoryId !== 'all' && tool.categoryId !== categoryId) {
      return false
    }

    if (!normalized) return true

    const category = getCategoryById(tool.categoryId)
    const haystack = [
      tool.name,
      tool.description,
      category?.name ?? '',
      ...(tool.keywords ?? []),
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(normalized)
  })
}
