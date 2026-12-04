# Avatar Vector Studio

AI-powered photo-to-vector avatar creator that translates any uploaded portrait photo into a flat, bold-outline vector avatar icon with instant custom background colors, trait editing, and crisp SVG/PNG export.

**Live App:** https://gbudidarma.github.io/Avatar-Creator/

## AI Photo-to-Avatar Capabilities

- **On-Device Neural Vision AI (`@mediapipe/tasks-vision`)**: Runs private, instant neural inference directly in the browser using `FaceLandmarker` (478 3D face landmarks + 52 expression blendshapes) and `ImageSegmenter` (`selfie_multiclass_256x256` semantic masks for hair, face skin, body skin, clothes, and accessories).
- **AI Vector Icon (SVG Mode)**: Traces your real hair silhouette via Marching Squares + Chaikin curve smoothing, fits a smooth Bezier face contour to your jawline and cheekbones, detects glasses, beard/stubble, smile expression, and collar style, and renders an editable flat bold-outline vector SVG.
- **AI Neural Toon (Canvas Mode)**: Removes complex indoor/outdoor backgrounds with neural segmentation, auto-frames the head and shoulders, and applies semantic flat cel-shading with bold ink outlines.
- **Optional Cloud Generative AI (Gemini Image-to-Avatar)**: Enter your own Google Gemini API key to generate a brand-new stylized illustration directly from your photo and reference style while keeping custom background colors editable.
- **Custom Background Color Dock**: Solid colors (picker, HEX input, HSL sliders, and 12 curated swatches), 2-stop linear gradients with angle control, or transparent backgrounds, plus `512×512`, `1024×1024`, and `2048×2048` PNG/SVG export.

## Running Locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.