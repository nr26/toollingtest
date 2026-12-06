import { BasicCalculator } from './calculator-suite/BasicCalculator'
import { DiscountCalculator } from './calculator-suite/DiscountCalculator'
import { GstCalculator } from './calculator-suite/GstCalculator'
import { PercentageCalculator } from './calculator-suite/PercentageCalculator'
import { UnitConverter } from './calculator-suite/UnitConverter'
import { ColourPaletteGenerator } from './design-tools/ColourPaletteGenerator'
import { CssBoxShadowGenerator } from './design-tools/CssBoxShadowGenerator'
import { GradientGenerator } from './design-tools/GradientGenerator'
import { HexRgbConverter } from './design-tools/HexRgbConverter'
import { JsonFormatter } from './developer-tools/JsonFormatter'
import { JsonMinifier } from './developer-tools/JsonMinifier'
import { JsonValidator } from './developer-tools/JsonValidator'
import { TextDiffChecker } from './developer-tools/TextDiffChecker'
import { UrlEncoderDecoder } from './developer-tools/UrlEncoderDecoder'
import { ImageCompressor } from './image-lab/ImageCompressor'
import { ImageConverter } from './image-lab/ImageConverter'
import { ImageCropper } from './image-lab/ImageCropper'
import { ImageResizer } from './image-lab/ImageResizer'
import { ContactQrGenerator } from './qr-studio/ContactQrGenerator'
import { EmailQrGenerator } from './qr-studio/EmailQrGenerator'
import { QrCodeGenerator } from './qr-studio/QrCodeGenerator'
import { WifiQrGenerator } from './qr-studio/WifiQrGenerator'
import { CaseConverter } from './text-toolkit/CaseConverter'
import { CharacterCounter } from './text-toolkit/CharacterCounter'
import { DuplicateLineRemover } from './text-toolkit/DuplicateLineRemover'
import { TextCleaner } from './text-toolkit/TextCleaner'
import { WordCounter } from './text-toolkit/WordCounter'

export const TOOL_COMPONENTS = {
  'qr-code-generator': QrCodeGenerator,
  'wifi-qr-generator': WifiQrGenerator,
  'email-qr-generator': EmailQrGenerator,
  'contact-qr-generator': ContactQrGenerator,
  'image-compressor': ImageCompressor,
  'image-resizer': ImageResizer,
  'image-cropper': ImageCropper,
  'image-converter': ImageConverter,
  'word-counter': WordCounter,
  'character-counter': CharacterCounter,
  'case-converter': CaseConverter,
  'duplicate-line-remover': DuplicateLineRemover,
  'text-cleaner': TextCleaner,
  'json-formatter': JsonFormatter,
  'json-validator': JsonValidator,
  'json-minifier': JsonMinifier,
  'text-diff-checker': TextDiffChecker,
  'url-encoder-decoder': UrlEncoderDecoder,
  'colour-palette-generator': ColourPaletteGenerator,
  'hex-to-rgb-converter': HexRgbConverter,
  'gradient-generator': GradientGenerator,
  'css-box-shadow-generator': CssBoxShadowGenerator,
  'percentage-calculator': PercentageCalculator,
  'discount-calculator': DiscountCalculator,
  'gst-calculator': GstCalculator,
  'basic-calculator': BasicCalculator,
  'unit-converter': UnitConverter,
}
