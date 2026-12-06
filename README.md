# ToolNest

**Tools that make work simpler.**

ToolNest is a browser-side multi-purpose utility platform built with React, Vite, Tailwind CSS, React Router, and Lucide icons. All processing runs locally in the browser with no backend required.

## Modules (27 Tools)

- **QR Studio:** QR Code Generator, Wi-Fi QR Generator, Email QR Generator, Contact QR Generator
- **Image Lab:** Image Compressor, Image Resizer, Image Cropper, Image Converter
- **Text Toolkit:** Word Counter, Character Counter, Case Converter, Duplicate Line Remover, Text Cleaner
- **Developer Tools:** JSON Formatter, JSON Validator, JSON Minifier, Text Diff Checker, URL Encoder / Decoder
- **Design Tools:** Colour Palette Generator, HEX to RGB Converter, Gradient Generator, CSS Box Shadow Generator
- **Calculator Suite:** Percentage Calculator, Discount Calculator, GST Calculator, Basic Calculator, Unit Converter

## Local Development

```bash
npm install
npm run dev
```

## Quality Checks

```bash
npm run lint
npm run build
```

## Vercel Deployment

This project includes `vercel.json` for Vite build detection and SPA client-side routing rewrites:

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **SPA Rewrite:** All routes rewrite to `/index.html`

To deploy:

1. Initialize Git and commit your changes:
   ```bash
   git init
   git add .
   git commit -m "Initial ToolNest release"
   ```
2. Push to a Git repository (GitHub, GitLab, or Bitbucket) and import it in Vercel, or run `npx vercel` from the project root.
