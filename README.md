# Avatar Vector Studio

Convert any uploaded portrait photo into a flat, bold-outline vector avatar icon with instant custom background colors, trait customization, and crisp SVG/PNG export.

**Live App:** https://gbudidarma.github.io/Avatar-Creator/

## Features

- **Photo-to-Vector Auto Analyzer**: Drop a photo, choose a file, or capture a webcam selfie to extract skin tone, hair color, hair length, glasses, facial hair, and shirt style into a clean flat vector avatar icon.
- **Custom Background Color Studio**: Switch instantly between Solid Colors (picker, HEX input, HSL sliders, and 12 curated swatches), 2-stop Linear Gradients with angle control, and Transparent backgrounds.
- **Modular Vector SVG Customizer**: Fine-tune 8 hairstyles, 4 face shapes, 6 glasses frames, 5 eyebrow/eye/mouth/beard/outfit styles, outline stroke thickness, avatar scale, and 4 icon shapes (`Square`, `Squircle`, `Rounded`, `Circle`).
- **Photo Cutout & Vectorize Mode**: Strip the original background from any uploaded photo via border-seeded flood fill and edge cleaning, with an optional Cel-Shade Vectorize filter.
- **High-Resolution Export**: Download scalable `1024×1024` SVG files or export `512×512`, `1024×1024`, and `2048×2048` PNGs.

## Running Locally

Because everything runs 100% client-side in vanilla HTML, CSS, and JavaScript, you can serve the repository with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.