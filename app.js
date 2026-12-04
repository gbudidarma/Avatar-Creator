(function () {
  'use strict';

  const BG_SWATCHES = [
    { hex: '#0e797f', name: 'Original Teal' },
    { hex: '#1d3557', name: 'Oxford Navy' },
    { hex: '#2d6a4f', name: 'Forest Sage' },
    { hex: '#c85a32', name: 'Terracotta' },
    { hex: '#d99b26', name: 'Ochre Gold' },
    { hex: '#e06d53', name: 'Warm Coral' },
    { hex: '#3d5a80', name: 'Steel Blue' },
    { hex: '#22252a', name: 'Carbon' },
    { hex: '#e8d8c8', name: 'Warm Cream' },
    { hex: '#6b705c', name: 'Olive' },
    { hex: '#9b2226', name: 'Crimson' },
    { hex: '#4a5759', name: 'Slate' },
  ];

  const SKIN_SWATCHES = [
    '#ffe0cc',
    '#feba97',
    '#f1a87e',
    '#d98b5f',
    '#b56a43',
    '#8c4b2b',
    '#5e311d',
  ];

  const HAIR_SWATCHES = [
    '#232524',
    '#3d2b1f',
    '#63412c',
    '#9e6b3b',
    '#d4a857',
    '#8f3a29',
    '#7c838a',
    '#d7dce0',
  ];

  const GLASSES_SWATCHES = [
    '#534e4a',
    '#1b1d1f',
    '#8c6239',
    '#2a5c6a',
    '#8b2635',
    '#c79a4b',
  ];

  const OUTFIT_SWATCHES = [
    '#242625',
    '#1f3a52',
    '#2f5233',
    '#7a2e2e',
    '#4f565e',
    '#d9d4cc',
    '#b56e2b',
    '#0e797f',
  ];

  const OPTION_CATALOG = {
    hairStyle: [
      { id: 'cowlick', label: 'Cowlick Classic' },
      { id: 'sidepart', label: 'Side Part' },
      { id: 'spiky', label: 'Spiky Crop' },
      { id: 'curly', label: 'Curly Top' },
      { id: 'pompadour', label: 'Pompadour' },
      { id: 'longwaves', label: 'Long Waves' },
      { id: 'bob', label: 'Bob Cut' },
      { id: 'buzz', label: 'Buzz Cut' },
      { id: 'bald', label: 'Bald' },
      { id: 'ai_traced', label: 'AI Freeform Trace' },
    ],
    faceShape: [
      { id: 'ai_traced', label: 'AI Fitted (Photo)' },
      { id: 'roundedSquare', label: 'Rounded Square' },
      { id: 'oval', label: 'Classic Oval' },
      { id: 'chiseled', label: 'Chiseled Jaw' },
      { id: 'softRound', label: 'Soft Round' },
    ],
    glassesStyle: [
      { id: 'roundedSquare', label: 'Rounded Square' },
      { id: 'round', label: 'Round Frames' },
      { id: 'wayfarer', label: 'Thick Wayfarer' },
      { id: 'aviator', label: 'Aviator' },
      { id: 'rimless', label: 'Rimless Wire' },
      { id: 'none', label: 'No Glasses' },
    ],
    eyebrowStyle: [
      { id: 'ai_traced', label: 'AI Fitted' },
      { id: 'thickRounded', label: 'Thick Rounded' },
      { id: 'arched', label: 'Arched' },
      { id: 'straight', label: 'Straight' },
      { id: 'relaxed', label: 'Relaxed' },
      { id: 'raised', label: 'Raised' },
    ],
    eyeStyle: [
      { id: 'ai_traced', label: 'AI Matched' },
      { id: 'dots', label: 'Friendly Dots' },
      { id: 'happy', label: 'Happy Arcs' },
      { id: 'wink', label: 'Wink' },
      { id: 'focused', label: 'Focused' },
      { id: 'wide', label: 'Bright Wide' },
    ],
    beardStyle: [
      { id: 'stubble', label: 'Chin Stubble' },
      { id: 'none', label: 'Clean Shaven' },
      { id: 'full', label: 'Full Short Beard' },
      { id: 'mustache', label: 'Mustache' },
      { id: 'goatee', label: 'Goatee' },
    ],
    mouthStyle: [
      { id: 'ai_traced', label: 'AI Expression' },
      { id: 'smile', label: 'Gentle Smile' },
      { id: 'grin', label: 'Big Grin' },
      { id: 'smirk', label: 'Confident Smirk' },
      { id: 'neutral', label: 'Calm Neutral' },
      { id: 'openSmile', label: 'Open Smile' },
    ],
    noseStyle: [
      { id: 'hook', label: 'Curved Hook' },
      { id: 'button', label: 'Small Button' },
      { id: 'angled', label: 'Angled Bridge' },
    ],
    outfitStyle: [
      { id: 'polo', label: 'Polo Shirt' },
      { id: 'crewneck', label: 'Crewneck Tee' },
      { id: 'hoodie', label: 'Hoodie' },
      { id: 'buttonup', label: 'Button-Up' },
      { id: 'suit', label: 'Suit & Tie' },
    ],
  };

  const REFERENCE_DEFAULTS = {
    renderMode: 'vector',
    bgType: 'solid',
    bgColor: '#0e797f',
    gradColor1: '#0e797f',
    gradColor2: '#1d3557',
    gradAngle: 135,
    iconShape: 'square',
    hairStyle: 'cowlick',
    hairScale: 100,
    hairColor: '#232524',
    faceShape: 'roundedSquare',
    skinColor: '#feba97',
    glassesStyle: 'roundedSquare',
    glassesColor: '#534e4a',
    eyebrowStyle: 'thickRounded',
    eyeStyle: 'dots',
    beardStyle: 'stubble',
    mouthStyle: 'smile',
    noseStyle: 'hook',
    outfitStyle: 'polo',
    outfitColor: '#242625',
    outlineColor: '#0d0f10',
    outlineWidth: 8,
    avatarScale: 100,
    cutoutRemoveBg: true,
    toonAutoFrame: true,
    cutoutTolerance: 42,
    cutoutFeather: 4,
    cutoutVectorize: true,
    cutoutPosterLevels: 3,
    cutoutInkStrength: 50,
  };

  const FACE_OVAL_INDICES = [
    10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379,
    378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127,
    162, 21, 54, 103, 67, 109,
  ];

  const state = {
    ...REFERENCE_DEFAULTS,
    comparePhoto: false,
    activeSourceName: 'IMG_8599.jpeg',
    activeSourceUrl: '',
    sourceImage: null,
    lastAnalysis: null,
    aiData: null, // Holds MediaPipe neural segmentation, landmarks, transform & traced paths
    isReferenceSource: true,
  };

  // MediaPipe Neural Vision Instances
  const neuralAI = {
    ready: false,
    loading: false,
    failed: false,
    segmenter: null,
    landmarker: null,
    initPromise: null,
  };

  // DOM References
  const el = {
    brandLogoIcon: document.getElementById('brand-logo-icon'),
    modeVectorBtn: document.getElementById('mode-vector-btn'),
    modeCutoutBtn: document.getElementById('mode-cutout-btn'),
    randomizeBtn: document.getElementById('randomize-btn'),
    resetRefBtn: document.getElementById('reset-ref-btn'),
    headerDownloadPngBtn: document.getElementById('header-download-png-btn'),
    stageModeLabel: document.getElementById('stage-mode-label'),
    compareToggleBtn: document.getElementById('compare-toggle-btn'),
    previewSvgBox: document.getElementById('preview-svg-box'),
    previewCanvasBox: document.getElementById('preview-canvas-box'),
    cutoutCanvas: document.getElementById('cutout-canvas'),
    compareOverlay: document.getElementById('compare-overlay'),
    compareSourceImg: document.getElementById('compare-source-img'),
    sourceThumbImg: document.getElementById('source-thumb-img'),
    sourceThumbName: document.getElementById('source-thumb-name'),
    shapePills: document.getElementById('shape-pills'),
    bgTypeSolid: document.getElementById('bg-type-solid'),
    bgTypeGradient: document.getElementById('bg-type-gradient'),
    bgTypeTransparent: document.getElementById('bg-type-transparent'),
    bgSolidControls: document.getElementById('bg-solid-controls'),
    bgGradientControls: document.getElementById('bg-gradient-controls'),
    bgTransparentNote: document.getElementById('bg-transparent-note'),
    bgColorPicker: document.getElementById('bg-color-picker'),
    bgHexInput: document.getElementById('bg-hex-input'),
    bgResetTealBtn: document.getElementById('bg-reset-teal-btn'),
    bgSwatchGrid: document.getElementById('bg-swatch-grid'),
    bgHueSlider: document.getElementById('bg-hue-slider'),
    bgSatSlider: document.getElementById('bg-sat-slider'),
    bgLightSlider: document.getElementById('bg-light-slider'),
    bgHueVal: document.getElementById('bg-hue-val'),
    bgSatVal: document.getElementById('bg-sat-val'),
    bgLightVal: document.getElementById('bg-light-val'),
    gradColor1: document.getElementById('grad-color-1'),
    gradColor2: document.getElementById('grad-color-2'),
    gradAngleSlider: document.getElementById('grad-angle-slider'),
    gradAngleVal: document.getElementById('grad-angle-val'),
    aiStatusPill: document.getElementById('ai-status-pill'),
    aiStatusText: document.getElementById('ai-status-text'),
    photoDropzone: document.getElementById('photo-dropzone'),
    photoFileInput: document.getElementById('photo-file-input'),
    browsePhotoBtn: document.getElementById('browse-photo-btn'),
    webcamOpenBtn: document.getElementById('webcam-open-btn'),
    samplesBar: document.getElementById('samples-bar'),
    reapplyAnalysisBtn: document.getElementById('reapply-analysis-btn'),
    analysisChips: document.getElementById('analysis-chips'),
    analysisSummaryText: document.getElementById('analysis-summary-text'),
    geminiApiKeyInput: document.getElementById('gemini-api-key-input'),
    geminiGenerateBtn: document.getElementById('gemini-generate-btn'),
    geminiStatusText: document.getElementById('gemini-status-text'),
    vectorCustomizerPanel: document.getElementById('vector-customizer-panel'),
    cutoutControlsPanel: document.getElementById('cutout-controls-panel'),
    hairScaleSlider: document.getElementById('hair-scale-slider'),
    hairScaleVal: document.getElementById('hair-scale-val'),
    outlineWidthSlider: document.getElementById('outline-width-slider'),
    outlineWidthVal: document.getElementById('outline-width-val'),
    avatarScaleSlider: document.getElementById('avatar-scale-slider'),
    avatarScaleVal: document.getElementById('avatar-scale-val'),
    cutoutRemoveBgToggle: document.getElementById('cutout-remove-bg-toggle'),
    toonAutoFrameToggle: document.getElementById('toon-auto-frame-toggle'),
    cutoutToleranceSlider: document.getElementById('cutout-tolerance-slider'),
    cutoutToleranceVal: document.getElementById('cutout-tolerance-val'),
    cutoutFeatherSlider: document.getElementById('cutout-feather-slider'),
    cutoutFeatherVal: document.getElementById('cutout-feather-val'),
    cutoutVectorizeToggle: document.getElementById('cutout-vectorize-toggle'),
    cutoutPosterSlider: document.getElementById('cutout-poster-slider'),
    cutoutPosterVal: document.getElementById('cutout-poster-val'),
    cutoutInkSlider: document.getElementById('cutout-ink-slider'),
    cutoutInkVal: document.getElementById('cutout-ink-val'),
    exportSizeSelect: document.getElementById('export-size-select'),
    downloadPngBtn: document.getElementById('download-png-btn'),
    downloadSvgBtn: document.getElementById('download-svg-btn'),
    copySvgBtn: document.getElementById('copy-svg-btn'),
    copyPngBtn: document.getElementById('copy-png-btn'),
    webcamModal: document.getElementById('webcam-modal'),
    webcamVideo: document.getElementById('webcam-video'),
    webcamCancelBtn: document.getElementById('webcam-cancel-btn'),
    webcamCaptureBtn: document.getElementById('webcam-capture-btn'),
    toast: document.getElementById('toast-notification'),
  };

  let webcamStream = null;
  let toastTimer = null;

  // Color & Math Utilities
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function rgbToHex(r, g, b) {
    return (
      '#' +
      [r, g, b]
        .map((c) => clamp(Math.round(c), 0, 255).toString(16).padStart(2, '0'))
        .join('')
    );
  }

  function hexToRgb(hex) {
    const clean = hex.replace('#', '').trim();
    if (clean.length === 3) {
      return {
        r: parseInt(clean[0] + clean[0], 16),
        g: parseInt(clean[1] + clean[1], 16),
        b: parseInt(clean[2] + clean[2], 16),
      };
    }
    if (clean.length !== 6) return { r: 14, g: 121, b: 127 };
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }

  function rgbToHsl(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0);
          break;
        case g:
          h = (b - r) / d + 2;
          break;
        case b:
          h = (r - g) / d + 4;
          break;
      }
      h /= 6;
    }
    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
  }

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = clamp(s, 0, 100) / 100;
    l = clamp(l, 0, 100) / 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) [r, g, b] = [c, x, 0];
    else if (h < 120) [r, g, b] = [x, c, 0];
    else if (h < 180) [r, g, b] = [0, c, x];
    else if (h < 240) [r, g, b] = [0, x, c];
    else if (h < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
  }

  function shadeColor(hex, factor, warmShift = 0) {
    const { r, g, b } = hexToRgb(hex);
    return rgbToHex(
      r * factor + warmShift,
      g * (factor - 0.04),
      b * (factor - 0.06)
    );
  }

  function colorDistance(c1, c2) {
    const dr = c1.r - c2.r;
    const dg = c1.g - c2.g;
    const db = c1.b - c2.b;
    return Math.sqrt(dr * dr + dg * dg + db * db);
  }

  function harmonizeSkinColor(hex) {
    const { r, g, b } = hexToRgb(hex);
    const hsl = rgbToHsl(r, g, b);
    const warmH = clamp(hsl.h < 45 ? hsl.h : 21, 17, 25);
    const sat = clamp(Math.max(hsl.s + 26, 78), 72, 95);
    const light = clamp(Math.round(46 + hsl.l * 0.52), 46, 84);
    return hslToHex(warmH, sat, light);
  }

  function harmonizeDarkFill(hex, minL = 15, neutralHex = '#232524') {
    const { r, g, b } = hexToRgb(hex);
    const hsl = rgbToHsl(r, g, b);
    if (hsl.l < minL) {
      if (hsl.s < 18) return neutralHex;
      return hslToHex(hsl.h, Math.min(hsl.s, 40), minL);
    }
    return hex;
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('visible');
    }, 2600);
  }

  function setAiStatus(mode, text) {
    el.aiStatusPill.classList.remove('ready', 'busy');
    if (mode === 'ready') el.aiStatusPill.classList.add('ready');
    if (mode === 'busy') el.aiStatusPill.classList.add('busy');
    el.aiStatusText.textContent = text;
  }

  // Initialize MediaPipe Neural Vision AI Models
  function initNeuralAI() {
    if (neuralAI.initPromise) return neuralAI.initPromise;
    neuralAI.loading = true;
    setAiStatus('busy', 'Loading Neural AI Models...');

    neuralAI.initPromise = (async () => {
      try {
        const vision = await import(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs'
        );
        const { FilesetResolver, ImageSegmenter, FaceLandmarker } = vision;
        const fileset = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
        );

        const [segmenter, landmarker] = await Promise.all([
          ImageSegmenter.createFromOptions(fileset, {
            baseOptions: {
              modelAssetPath:
                'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/latest/selfie_multiclass_256x256.tflite',
              delegate: 'CPU',
            },
            runningMode: 'IMAGE',
            outputCategoryMask: true,
            outputConfidenceMasks: false,
          }),
          FaceLandmarker.createFromOptions(fileset, {
            baseOptions: {
              modelAssetPath:
                'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
              delegate: 'CPU',
            },
            runningMode: 'IMAGE',
            numFaces: 1,
            outputFaceBlendshapes: true,
          }),
        ]);

        neuralAI.segmenter = segmenter;
        neuralAI.landmarker = landmarker;
        neuralAI.ready = true;
        neuralAI.loading = false;
        setAiStatus('ready', 'Neural AI Ready');
        return true;
      } catch (err) {
        console.warn('Neural AI fallback to heuristic mode:', err);
        neuralAI.failed = true;
        neuralAI.loading = false;
        setAiStatus('fallback', 'Heuristic Mode (Offline)');
        return false;
      }
    })();

    return neuralAI.initPromise;
  }

  // Geometry & Contour Tracing Helpers (Marching Squares + Chaikin Smoothing)
  function buildSmoothClosedSvgPath(points, scaleX = 1, scaleY = 1) {
    if (!points || points.length < 3) return '';
    const n = points.length;
    const pts = points.map((p) => ({ x: p.x * scaleX, y: p.y * scaleY }));
    let d = `M ${((pts[n - 1].x + pts[0].x) / 2).toFixed(1)} ${((pts[n - 1].y + pts[0].y) / 2).toFixed(1)} `;
    for (let i = 0; i < n; i++) {
      const p0 = pts[i];
      const p1 = pts[(i + 1) % n];
      const midX = ((p0.x + p1.x) / 2).toFixed(1);
      const midY = ((p0.y + p1.y) / 2).toFixed(1);
      d += `Q ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} ${midX} ${midY} `;
    }
    return d + 'Z';
  }

  function chaikinSmooth(points, iterations = 2) {
    let pts = points;
    for (let it = 0; it < iterations; it++) {
      const next = [];
      const n = pts.length;
      if (n < 3) break;
      for (let i = 0; i < n; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % n];
        next.push({ x: a.x * 0.75 + b.x * 0.25, y: a.y * 0.75 + b.y * 0.25 });
        next.push({ x: a.x * 0.25 + b.x * 0.75, y: a.y * 0.25 + b.y * 0.75 });
      }
      pts = next;
    }
    return pts;
  }

  function rdpClosed(points, epsilon) {
    if (points.length <= 6) return points;
    const perpDist = (p, a, b) => {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const lenSq = dx * dx + dy * dy;
      if (lenSq === 0) return Math.hypot(p.x - a.x, p.y - a.y);
      const t = clamp(((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq, 0, 1);
      return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
    };
    const rdpOpen = (pts, eps) => {
      if (pts.length < 3) return pts;
      let maxD = 0;
      let idx = 0;
      for (let i = 1; i < pts.length - 1; i++) {
        const d = perpDist(pts[i], pts[0], pts[pts.length - 1]);
        if (d > maxD) {
          maxD = d;
          idx = i;
        }
      }
      if (maxD > eps) {
        const left = rdpOpen(pts.slice(0, idx + 1), eps);
        const right = rdpOpen(pts.slice(idx), eps);
        return left.slice(0, -1).concat(right);
      }
      return [pts[0], pts[pts.length - 1]];
    };
    const half = Math.floor(points.length / 2);
    const part1 = rdpOpen(points.slice(0, half + 1), epsilon);
    const part2 = rdpOpen(points.slice(half).concat([points[0]]), epsilon);
    return part1.slice(0, -1).concat(part2.slice(0, -1));
  }

  function extractSmoothContoursFromMask(mask, W, H, minAreaPts = 14) {
    // Pad mask by 1px border of zeros so edge contours close cleanly
    const pw = W + 2;
    const ph = H + 2;
    const grid = new Uint8Array(pw * ph);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        grid[(y + 1) * pw + (x + 1)] = mask[y * W + x] ? 1 : 0;
      }
    }

    // Collect directed half-edges along grid cell boundaries
    const edgeMap = new Map();
    const key = (x, y) => `${x},${y}`;
    const addEdge = (x0, y0, x1, y1) => {
      const k = key(x0, y0);
      if (!edgeMap.has(k)) edgeMap.set(k, []);
      edgeMap.get(k).push({ x: x1, y: y1 });
    };

    for (let y = 0; y < ph; y++) {
      for (let x = 0; x < pw; x++) {
        if (!grid[y * pw + x]) continue;
        // Clockwise boundary around filled cell (x,y) -> [x..x+1, y..y+1]
        if (y === 0 || !grid[(y - 1) * pw + x]) addEdge(x, y, x + 1, y);
        if (x === pw - 1 || !grid[y * pw + (x + 1)]) addEdge(x + 1, y, x + 1, y + 1);
        if (y === ph - 1 || !grid[(y + 1) * pw + x]) addEdge(x + 1, y + 1, x, y + 1);
        if (x === 0 || !grid[y * pw + (x - 1)]) addEdge(x, y + 1, x, y);
      }
    }

    const loops = [];
    for (const [startKey, targets] of edgeMap.entries()) {
      while (targets.length) {
        const [sx, sy] = startKey.split(',').map(Number);
        const loop = [{ x: sx - 1, y: sy - 1 }];
        let next = targets.pop();
        let prevX = sx;
        let prevY = sy;
        let guard = 0;
        while (next && guard++ < pw * ph * 2) {
          if (next.x === sx && next.y === sy) break;
          loop.push({ x: next.x - 1, y: next.y - 1 });
          const nk = key(next.x, next.y);
          const list = edgeMap.get(nk);
          if (!list || !list.length) break;
          // Prefer turning left/right cleanly at saddle vertices
          let pickIdx = 0;
          if (list.length > 1) {
            const dx = next.x - prevX;
            const dy = next.y - prevY;
            let bestScore = -999;
            for (let i = 0; i < list.length; i++) {
              const ndx = list[i].x - next.x;
              const ndy = list[i].y - next.y;
              const cross = dx * ndy - dy * ndx; // prefer clockwise turn
              if (cross > bestScore) {
                bestScore = cross;
                pickIdx = i;
              }
            }
          }
          prevX = next.x;
          prevY = next.y;
          next = list.splice(pickIdx, 1)[0];
        }
        if (loop.length >= minAreaPts) {
          const simplified = rdpClosed(loop, 1.15);
          if (simplified.length >= 5) {
            loops.push(chaikinSmooth(simplified, 2));
          }
        }
      }
    }

    // Build combined SVG path string scaled to 1024x1024
    const scaleX = 1024 / W;
    const scaleY = 1024 / H;
    return loops.map((lp) => buildSmoothClosedSvgPath(lp, scaleX, scaleY)).join(' ');
  }

  function smoothBinaryGrid(src, W, H, passes = 2) {
    let cur = new Uint8Array(src);
    let nxt = new Uint8Array(W * H);
    for (let p = 0; p < passes; p++) {
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          let sum = 0;
          for (let dy = -1; dy <= 1; dy++) {
            const cy = clamp(y + dy, 0, H - 1);
            for (let dx = -1; dx <= 1; dx++) {
              sum += cur[cy * W + clamp(x + dx, 0, W - 1)];
            }
          }
          nxt[y * W + x] = sum >= 5 ? 1 : 0;
        }
      }
      cur.set(nxt);
    }
    return cur;
  }

  // Full Neural AI + Heuristic Photo Analysis Engine
  async function analyzePhotoWithAI(img, isReference = false) {
    // 1. Prepare bounded working canvas preserving full original aspect ratio
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const maxDim = 512;
    const scale = Math.min(1, maxDim / Math.max(iw, ih));
    const W = Math.max(64, Math.round(iw * scale));
    const H = Math.max(64, Math.round(ih * scale));

    const workCanvas = document.createElement('canvas');
    workCanvas.width = W;
    workCanvas.height = H;
    const wctx = workCanvas.getContext('2d', { willReadFrequently: true });
    wctx.drawImage(img, 0, 0, W, H);
    const imgData = wctx.getImageData(0, 0, W, H).data;

    const getPx = (x, y) => {
      const ix = clamp(Math.round(x), 0, W - 1);
      const iy = clamp(Math.round(y), 0, H - 1);
      const idx = (iy * W + ix) * 4;
      return { r: imgData[idx], g: imgData[idx + 1], b: imgData[idx + 2] };
    };
    const luma = (c) => 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;

    // Reference avatar stays faithful to exact tuned reference vectors
    if (isReference) {
      const heuristics = analyzeHeuristicFallback(img);
      return {
        usedNeural: false,
        analysis: {
          skinColor: REFERENCE_DEFAULTS.skinColor,
          hairColor: REFERENCE_DEFAULTS.hairColor,
          hairStyle: REFERENCE_DEFAULTS.hairStyle,
          faceShape: REFERENCE_DEFAULTS.faceShape,
          glassesStyle: REFERENCE_DEFAULTS.glassesStyle,
          glassesColor: REFERENCE_DEFAULTS.glassesColor,
          eyebrowStyle: REFERENCE_DEFAULTS.eyebrowStyle,
          eyeStyle: REFERENCE_DEFAULTS.eyeStyle,
          beardStyle: REFERENCE_DEFAULTS.beardStyle,
          mouthStyle: REFERENCE_DEFAULTS.mouthStyle,
          outfitStyle: REFERENCE_DEFAULTS.outfitStyle,
          outfitColor: REFERENCE_DEFAULTS.outfitColor,
        },
        aiData: {
          workCanvas,
          W,
          H,
          hasFace: false,
          heuristics,
        },
      };
    }

    // Wait briefly if Neural AI is still loading on startup
    if (!neuralAI.ready && !neuralAI.failed) {
      setAiStatus('busy', 'Loading Neural AI...');
      await initNeuralAI();
    }

    if (neuralAI.ready && neuralAI.segmenter && neuralAI.landmarker) {
      try {
        setAiStatus('busy', 'Tracing Face & Hair Vectors...');
        const segRes = neuralAI.segmenter.segment(workCanvas);
        const maskData = new Uint8Array(segRes.categoryMask.getAsUint8Array());
        const maskW = segRes.categoryMask.width;
        const maskH = segRes.categoryMask.height;
        segRes.close();

        const lmRes = neuralAI.landmarker.detect(workCanvas);
        const landmarks =
          lmRes.faceLandmarks && lmRes.faceLandmarks.length
            ? lmRes.faceLandmarks[0]
            : null;
        const blendshapes =
          lmRes.faceBlendshapes && lmRes.faceBlendshapes.length
            ? lmRes.faceBlendshapes[0].categories
            : [];

        const getBlend = (name) => {
          const found = blendshapes.find((c) => c.categoryName === name);
          return found ? found.score : 0;
        };

        // Compute color medians per neural semantic class (1=hair, 2=bodySkin, 3=faceSkin, 4=clothes, 5=acc)
        const buckets = { 1: [], 2: [], 3: [], 4: [], 5: [] };
        for (let my = 0; my < maskH; my += 2) {
          const py = Math.floor((my / maskH) * H);
          for (let mx = 0; mx < maskW; mx += 2) {
            const cls = maskData[my * maskW + mx];
            if (cls >= 1 && cls <= 5) {
              const px = Math.floor((mx / maskW) * W);
              const c = getPx(px, py);
              const lum = luma(c);
              if (cls === 3 && (lum < 55 || lum > 250)) continue;
              buckets[cls].push(c);
            }
          }
        }

        const medianOf = (arr, fallback) => {
          if (!arr || arr.length < 6) return fallback;
          const mid = Math.floor(arr.length / 2);
          const r = arr.map((p) => p.r).sort((a, b) => a - b)[mid];
          const g = arr.map((p) => p.g).sort((a, b) => a - b)[mid];
          const b = arr.map((p) => p.b).sort((a, b) => a - b)[mid];
          return rgbToHex(r, g, b);
        };

        const rawSkinColor = medianOf(buckets[3], REFERENCE_DEFAULTS.skinColor);
        const rawSkinRgb = hexToRgb(rawSkinColor);
        const skinLum = luma(rawSkinRgb);
        const skinColor = harmonizeSkinColor(rawSkinColor);
        const hairColor = harmonizeDarkFill(
          medianOf(buckets[1], REFERENCE_DEFAULTS.hairColor),
          15,
          REFERENCE_DEFAULTS.hairColor
        );
        const outfitColor = harmonizeDarkFill(
          medianOf(buckets[4], REFERENCE_DEFAULTS.outfitColor),
          15.5,
          REFERENCE_DEFAULTS.outfitColor
        );

        // Build normalized alignment transform into 1024x1024 icon space
        let transform = {
          eyeMidX: W * 0.5,
          eyeMidY: H * 0.41,
          scale: (1024 * 0.72) / Math.min(W, H),
          angle: 0,
          eyeDist: 134,
        };

        let aiFacePath = '';
        let aiHairBackPath = '';
        let aiHairFrontPath = '';
        let aiParams = null;
        let detectedGlasses = false;
        let glassesColor = REFERENCE_DEFAULTS.glassesColor;
        let detectedGlassesStyle = 'none';
        let detectedBeardStyle = 'none';
        let detectedOutfitStyle = 'crewneck';
        let detectedHairStyle = 'cowlick';
        let detectedFaceShape = 'roundedSquare';
        let detectedMouthStyle = 'smile';
        let detectedEyeStyle = 'dots';
        let detectedEyebrowStyle = 'thickRounded';
        let aiChinY = 612;

        if (landmarks) {
          const pt = (idx) => ({
            x: landmarks[idx].x * W,
            y: landmarks[idx].y * H,
          });
          const avgPts = (indices) => {
            const sum = indices.reduce(
              (acc, i) => {
                const p = pt(i);
                acc.x += p.x;
                acc.y += p.y;
                return acc;
              },
              { x: 0, y: 0 }
            );
            return { x: sum.x / indices.length, y: sum.y / indices.length };
          };

          const leftEye = landmarks[468]
            ? pt(468)
            : avgPts([33, 133, 159, 145]);
          const rightEye = landmarks[473]
            ? pt(473)
            : avgPts([362, 263, 386, 374]);
          const eyeMid = {
            x: (leftEye.x + rightEye.x) / 2,
            y: (leftEye.y + rightEye.y) / 2,
          };
          const rawEyeDist = Math.hypot(
            rightEye.x - leftEye.x,
            rightEye.y - leftEye.y
          );
          const angle = Math.atan2(
            rightEye.y - leftEye.y,
            rightEye.x - leftEye.x
          );
          const chin = pt(152);
          const foreheadTop = pt(10);
          const faceH = Math.hypot(
            chin.x - foreheadTop.x,
            chin.y - foreheadTop.y
          );

          const scaleByEye = 132 / Math.max(24, rawEyeDist);
          const scaleByFace = 308 / Math.max(50, faceH);
          const normScale = scaleByEye * 0.55 + scaleByFace * 0.45;

          transform = {
            eyeMidX: eyeMid.x,
            eyeMidY: eyeMid.y,
            scale: normScale,
            angle: clamp(angle, -0.35, 0.35),
          };

          const mapToIcon = (p) => {
            const dx = p.x - transform.eyeMidX;
            const dy = p.y - transform.eyeMidY;
            const cos = Math.cos(-transform.angle);
            const sin = Math.sin(-transform.angle);
            return {
              x: 512 + (dx * cos - dy * sin) * transform.scale,
              y: 428 + (dx * sin + dy * cos) * transform.scale,
            };
          };

          const mapFromIcon = (ix, iy) => {
            const rx = (ix - 512) / transform.scale;
            const ry = (iy - 428) / transform.scale;
            const cos = Math.cos(transform.angle);
            const sin = Math.sin(transform.angle);
            return {
              x: transform.eyeMidX + (rx * cos - ry * sin),
              y: transform.eyeMidY + (rx * sin + ry * cos),
            };
          };

          // 1. Symmetric Parametric Face Morph based on IMG_8599.jpeg proportions (with natural cranium dome for Bald)
          const cheekL_lm = pt(234);
          const cheekR_lm = pt(454);
          const jawL_lm = pt(172);
          const jawR_lm = pt(397);
          const faceWidthPx = Math.hypot(cheekR_lm.x - cheekL_lm.x, cheekR_lm.y - cheekL_lm.y);
          const jawWidthPx = Math.hypot(jawR_lm.x - jawL_lm.x, jawR_lm.y - jawL_lm.y);
          const widthScale = clamp((faceWidthPx / Math.max(40, faceH)) / 0.84, 0.94, 1.05);
          const jawScale = clamp((jawWidthPx / Math.max(30, faceWidthPx)) / 0.78, 0.92, 1.06) * widthScale;
          const chinDrop = clamp(mapToIcon(chin).y - 610, -10, 10);
          aiChinY = 612 + chinDrop;

          const sx = (x, s) => (512 + (x - 512) * s).toFixed(1);
          const sy = (y, d) => (y + d).toFixed(1);
          aiFacePath = `M ${sx(384, widthScale)} 340
            C ${sx(384, widthScale)} 266, ${sx(434, widthScale)} 246, 512 246
            C ${sx(590, widthScale)} 246, ${sx(640, widthScale)} 266, ${sx(640, widthScale)} 340
            L ${sx(641, widthScale)} 456
            C ${sx(641, widthScale)} 510, ${sx(625, jawScale)} 556, ${sx(596, jawScale)} ${sy(586, chinDrop)}
            C ${sx(572, jawScale)} ${sy(608, chinDrop)}, 544 ${sy(612, chinDrop)}, 512 ${sy(612, chinDrop)}
            C 480 ${sy(612, chinDrop)}, ${sx(452, jawScale)} ${sy(608, chinDrop)}, ${sx(428, jawScale)} ${sy(586, chinDrop)}
            C ${sx(399, jawScale)} 556, ${sx(383, widthScale)} 510, ${sx(383, widthScale)} 456 Z`;
          detectedFaceShape = 'ai_traced';

          // 2. Hair Classification + Optional Freeform Contour Trace
          const G = 128;
          const hairGridFull = new Uint8Array(G * G);
          const hairGridFront = new Uint8Array(G * G);
          let hairPixelCount = 0;
          let jawSideHairHits = 0;
          let shoulderHairHits = 0;

          for (let gy = 0; gy < G; gy++) {
            const iy = (gy + 0.5) * (1024 / G);
            for (let gx = 0; gx < G; gx++) {
              const ix = (gx + 0.5) * (1024 / G);
              const src = mapFromIcon(ix, iy);
              if (src.x >= 0 && src.x < W && src.y >= 0 && src.y < H) {
                const mx = clamp(Math.floor((src.x / W) * maskW), 0, maskW - 1);
                const my = clamp(Math.floor((src.y / H) * maskH), 0, maskH - 1);
                const cls = maskData[my * maskW + mx];
                if (cls === 1) {
                  hairGridFull[gy * G + gx] = 1;
                  hairPixelCount++;
                  if (iy >= 475 && iy <= 595 && (ix < 395 || ix > 629)) {
                    jawSideHairHits++;
                  }
                  if (iy > 595 && iy <= 740 && (ix < 430 || ix > 594)) {
                    shoulderHairHits++;
                  }
                  if (iy <= 425 || (iy <= 465 && (ix < 395 || ix > 629))) {
                    hairGridFront[gy * G + gx] = 1;
                  }
                }
              }
            }
          }

          if (hairPixelCount >= 25) {
            const smoothedBack = smoothBinaryGrid(hairGridFull, G, G, 2);
            const smoothedFront = smoothBinaryGrid(hairGridFront, G, G, 2);
            const dilatedFront = new Uint8Array(smoothedFront);
            for (let gy = 1; gy < 46; gy++) {
              for (let gx = 0; gx < G; gx++) {
                if (smoothedFront[(gy - 1) * G + gx]) {
                  dilatedFront[gy * G + gx] = 1;
                }
              }
            }
            aiHairBackPath = extractSmoothContoursFromMask(smoothedBack, G, G, 16);
            aiHairFrontPath = extractSmoothContoursFromMask(dilatedFront, G, G, 10);

            if (hairPixelCount < 60) {
              detectedHairStyle = 'buzz';
            } else if (shoulderHairHits >= 35) {
              detectedHairStyle = 'longwaves';
            } else if (jawSideHairHits >= 45) {
              detectedHairStyle = 'bob';
            } else {
              detectedHairStyle = 'cowlick';
            }
          } else {
            detectedHairStyle = 'bald';
          }

          // 3–5. Store Parametric Eyebrow, Eye & Mouth Metrics so stroke widths scale dynamically with sw
          const browCenterIcon = mapToIcon(avgPts([105, 334]));
          const browOffsetY = clamp(browCenterIcon.y - 368, -6, 6);
          const browArch = clamp(getBlend('browInnerUp') * 8, 0, 7);

          const lEyeIcon = mapToIcon(leftEye);
          const rEyeIcon = mapToIcon(rightEye);
          const halfEyeSpan = clamp((rEyeIcon.x - lEyeIcon.x) / 2, 62, 72);
          const eyeY = clamp((lEyeIcon.y + rEyeIcon.y) / 2, 422, 434);
          const blinkL = getBlend('eyeBlinkLeft');
          const blinkR = getBlend('eyeBlinkRight');

          const mLeft = mapToIcon(pt(61));
          const mRight = mapToIcon(pt(291));
          const halfMouthW = clamp((mRight.x - mLeft.x) / 2, 48, 62);
          const smileScore = (getBlend('mouthSmileLeft') + getBlend('mouthSmileRight')) / 2;
          const jawOpenScore = getBlend('jawOpen');
          const cornerY = clamp(518 + chinDrop * 0.35, 512, 526);
          const depth = clamp(18 + smileScore * 12, 12, 30);

          aiParams = {
            browOffsetY,
            browArch,
            halfEyeSpan,
            eyeY,
            blinkL,
            blinkR,
            halfMouthW,
            cornerY,
            depth,
            jawOpenScore,
          };
          detectedEyebrowStyle = 'ai_traced';
          detectedEyeStyle = 'ai_traced';
          detectedMouthStyle = 'ai_traced';

          // 6. Glasses Detection
          let accNearEyes = 0;
          let bridgeHits = 0;
          const gSamples = [];
          const bridgeTop = pt(168);
          const bridgeBot = pt(197);

          for (let t = 0; t <= 1; t += 0.1) {
            const bx = bridgeTop.x + (bridgeBot.x - bridgeTop.x) * t;
            const by = bridgeTop.y + (bridgeBot.y - bridgeTop.y) * t;
            const mx = clamp(Math.floor((bx / W) * maskW), 0, maskW - 1);
            const my = clamp(Math.floor((by / H) * maskH), 0, maskH - 1);
            if (maskData[my * maskW + mx] === 5) accNearEyes++;
            const p = getPx(bx, by);
            if (colorDistance(p, rawSkinRgb) > 48 && luma(p) < skinLum - 20) {
              bridgeHits++;
              gSamples.push(p);
            }
          }
          for (const idx of [127, 356, 130, 359, 143, 372]) {
            const ep = pt(idx);
            const mx = clamp(Math.floor((ep.x / W) * maskW), 0, maskW - 1);
            const my = clamp(Math.floor((ep.y / H) * maskH), 0, maskH - 1);
            if (maskData[my * maskW + mx] === 5) accNearEyes++;
            const p = getPx(ep.x, ep.y);
            if (colorDistance(p, rawSkinRgb) > 52 && luma(p) < skinLum - 25) {
              gSamples.push(p);
            }
          }
          const cL = pt(133);
          const cR = pt(362);
          for (let t = 0.25; t <= 0.75; t += 0.1) {
            const bx = cL.x + (cR.x - cL.x) * t;
            const by = cL.y + (cR.y - cL.y) * t - rawEyeDist * 0.06;
            const p = getPx(bx, by);
            if (colorDistance(p, rawSkinRgb) > 50 && luma(p) < skinLum - 24) {
              bridgeHits++;
              gSamples.push(p);
            }
          }

          detectedGlasses = accNearEyes >= 2 || bridgeHits >= 3;
          if (detectedGlasses) {
            detectedGlassesStyle = 'roundedSquare';
            glassesColor = gSamples.length
              ? harmonizeDarkFill(medianOf(gSamples, REFERENCE_DEFAULTS.glassesColor), 26, REFERENCE_DEFAULTS.glassesColor)
              : REFERENCE_DEFAULTS.glassesColor;
          }

          // 7. Beard / Stubble Detection
          const cheekL = getPx(pt(117).x, pt(117).y);
          const cheekR = getPx(pt(346).x, pt(346).y);
          const cleanSkinLum = (luma(cheekL) + luma(cheekR)) / 2;

          let jawDark = 0;
          let jawTotal = 0;
          for (const idx of [136, 150, 149, 176, 148, 152, 377, 400, 378, 379, 365, 200, 199, 175]) {
            const jp = pt(idx);
            const p = getPx(jp.x, jp.y - faceH * 0.03);
            jawTotal++;
            if (luma(p) < cleanSkinLum - 32) jawDark++;
          }
          let lipDark = 0;
          for (const idx of [164, 167, 393]) {
            const lp = pt(idx);
            if (luma(getPx(lp.x, lp.y)) < cleanSkinLum - 34) lipDark++;
          }
          const jawRatio = jawDark / Math.max(1, jawTotal);
          if (jawRatio > 0.52) detectedBeardStyle = 'full';
          else if (jawRatio > 0.22 || (jawRatio > 0.14 && lipDark >= 2)) detectedBeardStyle = 'stubble';
          else if (lipDark >= 2) detectedBeardStyle = 'mustache';
          else detectedBeardStyle = 'none';

          // 8. Outfit Collar Style
          const chinIcon = mapToIcon(chin);
          let vSkinCount = 0;
          for (let iy = chinIcon.y + 35; iy <= chinIcon.y + 115; iy += 12) {
            const s = mapFromIcon(512, iy);
            if (s.x >= 0 && s.x < W && s.y >= 0 && s.y < H) {
              const mx = clamp(Math.floor((s.x / W) * maskW), 0, maskW - 1);
              const my = clamp(Math.floor((s.y / H) * maskH), 0, maskH - 1);
              if (maskData[my * maskW + mx] === 2 || maskData[my * maskW + mx] === 3) {
                vSkinCount++;
              }
            }
          }
          const shirtLum = luma(hexToRgb(outfitColor));
          detectedOutfitStyle = vSkinCount >= 2 && (shirtLum < 70 || detectedHairStyle !== 'longwaves') ? 'polo' : 'crewneck';
        }

        setAiStatus('ready', 'Neural AI Ready');

        return {
          usedNeural: true,
          analysis: {
            skinColor,
            hairColor,
            hairStyle: detectedHairStyle,
            faceShape: detectedFaceShape,
            glassesStyle: detectedGlassesStyle,
            glassesColor,
            eyebrowStyle: detectedEyebrowStyle,
            eyeStyle: detectedEyeStyle,
            beardStyle: detectedBeardStyle,
            mouthStyle: detectedMouthStyle,
            outfitStyle: detectedOutfitStyle,
            outfitColor,
          },
          aiData: {
            workCanvas,
            W,
            H,
            maskData,
            maskW,
            maskH,
            hasFace: !!landmarks,
            transform,
            aiFacePath,
            aiHairBackPath,
            aiHairFrontPath,
            aiParams,
            aiChinY,
          },
        };
      } catch (err) {
        console.warn('MediaPipe inference error, using heuristic fallback:', err);
        setAiStatus('fallback', 'Heuristic Mode');
      }
    }

    const heur = analyzeHeuristicFallback(img);
    return {
      usedNeural: false,
      analysis: heur,
      aiData: {
        workCanvas,
        W,
        H,
        hasFace: false,
      },
    };
  }

  function analyzeHeuristicFallback(img) {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const minDim = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
    const sx = ((img.naturalWidth || img.width) - minDim) / 2;
    const sy = ((img.naturalHeight || img.height) - minDim) / 2;
    ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);

    const data = ctx.getImageData(0, 0, size, size).data;
    const getPx = (x, y) => {
      const ix = clamp(Math.round(x), 0, size - 1);
      const iy = clamp(Math.round(y), 0, size - 1);
      const idx = (iy * size + ix) * 4;
      return { r: data[idx], g: data[idx + 1], b: data[idx + 2] };
    };
    const luma = (c) => 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;

    const corners = [getPx(6, 6), getPx(size - 7, 6), getPx(6, size - 7), getPx(size - 7, size - 7)];
    const cornerAvg = {
      r: Math.round(corners.reduce((a, c) => a + c.r, 0) / 4),
      g: Math.round(corners.reduce((a, c) => a + c.g, 0) / 4),
      b: Math.round(corners.reduce((a, c) => a + c.b, 0) / 4),
    };
    const bgUniform = corners.every((c) => colorDistance(c, cornerAvg) < 35);

    let minX = 0, maxX = size - 1, minY = 0, maxY = size - 1;
    if (bgUniform) {
      minX = size; maxX = 0; minY = size; maxY = 0;
      for (let y = 0; y < size; y += 2) {
        for (let x = 0; x < size; x += 2) {
          if (colorDistance(getPx(x, y), cornerAvg) > 32) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX - minX < 40 || maxY - minY < 40) {
        minX = 0; maxX = size - 1; minY = 0; maxY = size - 1;
      }
    }

    const bw = maxX - minX;
    const bh = maxY - minY;
    const relPx = (rx, ry) => getPx(minX + rx * bw, minY + ry * bh);

    function sampleZone(rx0, ry0, rx1, ry1, filterFn, skipBgFilter = false) {
      const samples = [];
      for (let ry = ry0; ry <= ry1; ry += 0.025) {
        for (let rx = rx0; rx <= rx1; rx += 0.025) {
          const p = relPx(rx, ry);
          if (skipBgFilter || !bgUniform || colorDistance(p, cornerAvg) > 28) {
            if (!filterFn || filterFn(p)) samples.push(p);
          }
        }
      }
      if (!samples.length) return null;
      const mid = Math.floor(samples.length / 2);
      return {
        r: samples.map((s) => s.r).sort((a, b) => a - b)[mid],
        g: samples.map((s) => s.g).sort((a, b) => a - b)[mid],
        b: samples.map((s) => s.b).sort((a, b) => a - b)[mid],
      };
    }

    const isWarmSkin = (p) => luma(p) > 78 && luma(p) < 248 && p.r >= p.g - 6 && p.r >= p.b;
    const skinCandidates = [
      sampleZone(0.37, 0.31, 0.45, 0.42, isWarmSkin, true),
      sampleZone(0.55, 0.31, 0.63, 0.42, isWarmSkin, true),
      sampleZone(0.41, 0.19, 0.59, 0.25, isWarmSkin, true),
    ].filter(Boolean);
    skinCandidates.sort((a, b) => luma(b) - luma(a));
    const skinSample = skinCandidates[0] || null;
    const skinColor = skinSample ? rgbToHex(skinSample.r, skinSample.g, skinSample.b) : REFERENCE_DEFAULTS.skinColor;
    const skinLum = skinSample ? luma(skinSample) : 185;

    const hairSample = sampleZone(0.35, 0.02, 0.65, 0.11, (p) => !skinSample || colorDistance(p, skinSample) > 26);
    const hairColor = hairSample ? rgbToHex(hairSample.r, hairSample.g, hairSample.b) : REFERENCE_DEFAULTS.hairColor;

    let sideHairHits = 0;
    for (let ry = 0.36; ry <= 0.52; ry += 0.04) {
      for (const rx of [0.22, 0.27, 0.73, 0.78]) {
        if (hairSample && colorDistance(relPx(rx, ry), hairSample) < 52) {
          sideHairHits++;
          break;
        }
      }
    }
    const hairStyle = !hairSample || (skinSample && colorDistance(hairSample, skinSample) < 25)
      ? 'buzz'
      : sideHairHits >= 3
      ? 'longwaves'
      : 'cowlick';

    let bridgeHits = 0;
    const gPx = [];
    for (let ry = 0.23; ry <= 0.32; ry += 0.012) {
      for (const rx of [0.49, 0.50, 0.51]) {
        const p = relPx(rx, ry);
        if (skinSample && colorDistance(p, skinSample) > 45 && (!hairSample || colorDistance(p, hairSample) > 18 || luma(p) > 45)) {
          bridgeHits++;
          gPx.push(p);
        }
      }
    }
    const glassesStyle = bridgeHits >= 2 ? 'roundedSquare' : 'none';
    const glassesColor = gPx.length
      ? rgbToHex(
          gPx.reduce((a, c) => a + c.r, 0) / gPx.length,
          gPx.reduce((a, c) => a + c.g, 0) / gPx.length,
          gPx.reduce((a, c) => a + c.b, 0) / gPx.length
        )
      : REFERENCE_DEFAULTS.glassesColor;

    let darkChin = 0;
    let totalChin = 0;
    for (let ry = 0.45; ry <= 0.52; ry += 0.012) {
      for (let rx = 0.42; rx <= 0.58; rx += 0.025) {
        totalChin++;
        if (luma(relPx(rx, ry)) < skinLum - 45) darkChin++;
      }
    }
    const chinRatio = totalChin ? darkChin / totalChin : 0;
    const beardStyle = chinRatio > 0.35 ? 'full' : chinRatio > 0.09 ? 'stubble' : 'none';

    const shirtSample = sampleZone(0.36, 0.72, 0.64, 0.90, (p) => !skinSample || colorDistance(p, skinSample) > 25);
    const outfitColor = shirtSample ? rgbToHex(shirtSample.r, shirtSample.g, shirtSample.b) : REFERENCE_DEFAULTS.outfitColor;

    let neckVHits = 0;
    if (skinSample) {
      for (let ry = 0.55; ry <= 0.62; ry += 0.015) {
        if (colorDistance(relPx(0.5, ry), skinSample) < 55) neckVHits++;
      }
    }

    return {
      skinColor,
      hairColor,
      hairStyle,
      faceShape: 'roundedSquare',
      glassesStyle,
      glassesColor,
      eyebrowStyle: 'thickRounded',
      eyeStyle: 'dots',
      beardStyle,
      mouthStyle: 'smile',
      outfitStyle: neckVHits >= 2 ? 'polo' : 'crewneck',
      outfitColor,
    };
  }

  function applyPhotoAnalysis(result) {
    if (!result || !result.analysis) return;
    const a = result.analysis;
    state.lastAnalysis = a;
    state.aiData = result.aiData;
    state.skinColor = a.skinColor;
    state.hairColor = a.hairColor;
    state.hairStyle = a.hairStyle;
    state.faceShape = a.faceShape;
    state.glassesStyle = a.glassesStyle;
    state.glassesColor = a.glassesColor;
    state.eyebrowStyle = a.eyebrowStyle;
    state.eyeStyle = a.eyeStyle;
    state.beardStyle = a.beardStyle;
    state.mouthStyle = a.mouthStyle;
    state.outfitStyle = a.outfitStyle;
    state.outfitColor = a.outfitColor;

    renderAnalysisChips(a, result.usedNeural);
    syncControlsToState();
    renderActiveOutput();
  }

  function renderAnalysisChips(analysis, usedNeural = false) {
    if (!analysis) return;
    const chips = [
      { label: 'Skin', color: analysis.skinColor },
      { label: 'Hair', color: analysis.hairColor },
      { label: 'Outfit', color: analysis.outfitColor },
    ];
    if (analysis.glassesStyle !== 'none') {
      chips.push({ label: 'Glasses', color: analysis.glassesColor });
    }
    el.analysisChips.innerHTML = chips
      .map(
        (c) => `
      <span class="chip-item">
        <span class="chip-dot" style="background:${c.color}"></span>
        <span>${c.label}: ${c.color.toUpperCase()}</span>
      </span>`
      )
      .join('');

    const badgePrefix = usedNeural ? 'AI Traced' : 'Reference/Heuristic';
    const traits = [
      badgePrefix,
      analysis.glassesStyle !== 'none' ? 'Glasses detected' : 'No glasses',
      analysis.beardStyle === 'full'
        ? 'Full beard'
        : analysis.beardStyle === 'stubble'
        ? 'Chin stubble'
        : analysis.beardStyle === 'mustache'
        ? 'Mustache'
        : 'Clean shaven',
      analysis.outfitStyle === 'polo' ? 'Polo collar' : 'Crewneck',
    ];
    el.analysisSummaryText.textContent = traits.join(' · ');
  }

  // Vector SVG Generator
  function getCornerRadius(shape, size = 1024) {
    if (shape === 'squircle') return Math.round(size * 0.22);
    if (shape === 'rounded') return Math.round(size * 0.12);
    if (shape === 'circle') return Math.round(size * 0.5);
    return 0;
  }

  function getFacePaths(faceShape, aiData) {
    if (faceShape === 'ai_traced' && aiData && aiData.aiFacePath) {
      return { headPath: aiData.aiFacePath };
    }
    switch (faceShape) {
      case 'oval':
        return {
          headPath:
            'M 388 338 C 388 266, 440 246, 512 246 C 584 246, 636 266, 636 338 L 635 462 C 635 544, 578 614, 512 614 C 446 614, 389 544, 389 462 Z',
        };
      case 'chiseled':
        return {
          headPath:
            'M 384 338 C 384 268, 436 246, 512 246 C 588 246, 640 268, 640 338 L 638 480 L 610 568 C 588 602, 552 614, 512 614 C 472 614, 436 602, 414 568 L 386 480 Z',
        };
      case 'softRound':
        return {
          headPath:
            'M 376 348 C 376 270, 434 246, 512 246 C 590 246, 648 270, 648 348 C 650 468, 632 552, 572 592 C 546 610, 478 610, 452 592 C 392 552, 374 468, 376 348 Z',
        };
      case 'roundedSquare':
      default:
        return {
          headPath:
            'M 384 340 C 384 266, 434 246, 512 246 C 590 246, 640 266, 640 340 L 641 456 C 641 510, 625 556, 596 586 C 572 608, 544 612, 512 612 C 480 612, 452 608, 428 586 C 399 556, 383 510, 383 456 Z',
        };
    }
  }

  function renderBackHair(hairStyle, hairColor, ink, sw, aiData, hairScale = 1) {
    if (hairStyle === 'bald') return '';
    const wrapHair = (svg) =>
      hairScale !== 1
        ? `<g transform="translate(512, 340) scale(${hairScale}) translate(-512, -340)">${svg}</g>`
        : svg;

    if (hairStyle === 'ai_traced' && aiData && aiData.aiHairBackPath) {
      return wrapHair(`
        <path d="${aiData.aiHairBackPath}" fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" />
      `);
    }
    if (hairStyle === 'longwaves') {
      const fine = (sw * 0.65).toFixed(1);
      return wrapHair(`
        <path d="M 380 318 C 350 358, 346 426, 348 486 C 336 544, 332 612, 352 664 C 366 688, 404 684, 422 652 L 424 340 Z"
          fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        <path d="M 644 318 C 674 358, 678 426, 676 486 C 688 544, 692 612, 672 664 C 658 688, 620 684, 602 652 L 600 340 Z"
          fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        <path d="M 366 446 C 356 502, 356 566, 370 626" fill="none" stroke="${ink}" stroke-width="${fine}" stroke-linecap="round" opacity="0.4" />
        <path d="M 658 446 C 668 502, 668 566, 654 626" fill="none" stroke="${ink}" stroke-width="${fine}" stroke-linecap="round" opacity="0.4" />
      `);
    }
    if (hairStyle === 'bob') {
      return wrapHair(`
        <path d="M 372 330 C 348 394, 346 492, 368 546 C 380 568, 408 568, 416 544 L 416 340 Z"
          fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        <path d="M 652 330 C 676 394, 678 492, 656 546 C 644 568, 616 568, 608 544 L 608 340 Z"
          fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
      `);
    }
    return '';
  }

  function renderFrontHair(hairStyle, hairColor, ink, sw, aiData, hairScale = 1) {
    if (hairStyle === 'bald') return '';
    const wrapHair = (svg) =>
      hairScale !== 1
        ? `<g transform="translate(512, 340) scale(${hairScale}) translate(-512, -340)">${svg}</g>`
        : svg;

    if (hairStyle === 'ai_traced' && aiData && aiData.aiHairBackPath) {
      if (aiData.aiHairFrontPath) {
        return wrapHair(`
          <path d="${aiData.aiHairFrontPath}" fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" />
        `);
      }
      return '';
    }
    const fine = (sw * 0.65).toFixed(1);
    switch (hairStyle) {
      case 'buzz':
        return wrapHair(`
          <path d="M 384 368 C 384 276, 434 240, 512 240 C 590 240, 640 276, 640 368
                   C 630 328, 596 304, 512 304 C 428 304, 394 328, 384 368 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        `);
      case 'sidepart':
        return wrapHair(`
          <path d="M 388 432 C 374 410, 368 380, 370 342 C 372 268, 424 224, 504 224
                   C 588 224, 654 264, 654 342 C 656 380, 648 410, 636 432
                   C 626 376, 614 330, 588 308 C 546 280, 482 298, 434 316
                   C 408 326, 396 376, 388 432 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
          <path d="M 456 236 C 466 260, 484 276, 514 284" fill="none" stroke="${ink}" stroke-width="${fine}" stroke-linecap="round" />
        `);
      case 'spiky':
        return wrapHair(`
          <path d="M 388 432 C 374 410, 368 368, 372 324 C 374 294, 384 274, 394 260
                   L 388 238 L 424 248 L 438 210 L 474 234 L 510 202 L 542 232
                   L 580 208 L 594 248 L 630 236 L 622 268
                   C 644 296, 654 352, 636 432
                   C 626 368, 616 320, 588 308 C 546 296, 478 296, 436 308
                   C 408 320, 398 368, 388 432 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        `);
      case 'curly':
        return wrapHair(`
          <path d="M 386 432 C 362 394, 362 340, 380 302 C 372 268, 394 232, 432 228
                   C 450 202, 492 198, 514 216 C 540 196, 582 204, 594 232
                   C 632 234, 652 272, 642 304 C 660 342, 658 394, 636 432
                   C 626 370, 614 324, 584 312 C 538 298, 486 298, 440 312
                   C 410 324, 396 370, 386 432 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        `);
      case 'pompadour':
        return wrapHair(`
          <path d="M 388 432 C 374 404, 368 340, 386 280 C 412 212, 504 190, 586 214
                   C 644 232, 656 318, 636 432
                   C 626 368, 616 320, 590 304 C 544 282, 476 288, 434 308
                   C 408 320, 398 368, 388 432 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
          <path d="M 434 246 C 484 224, 546 224, 584 248" fill="none" stroke="${ink}" stroke-width="${fine}" stroke-linecap="round" opacity="0.45" />
        `);
      case 'longwaves':
        return wrapHair(`
          <path d="M 386 432 C 374 378, 380 286, 448 236 C 504 198, 600 222, 634 290
                   C 650 330, 648 386, 636 432
                   C 626 374, 610 330, 576 310 C 546 292, 514 296, 488 316
                   C 464 334, 434 328, 414 344 C 398 360, 392 392, 386 432 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        `);
      case 'bob':
        return wrapHair(`
          <path d="M 386 432 C 372 362, 386 238, 512 224 C 638 238, 652 362, 636 432
                   C 626 366, 610 322, 574 316 L 450 316 C 414 322, 396 366, 386 432 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        `);
      case 'cowlick':
      default:
        return wrapHair(`
          <path d="M 388 434
                   C 376 414, 370 388, 370 356
                   C 370 320, 378 290, 400 262
                   L 390 252 L 414 248 L 432 222 L 446 234
                   C 476 222, 536 220, 584 238
                   C 626 254, 654 296, 654 356
                   C 654 388, 646 414, 636 434
                   C 626 382, 616 332, 594 314
                   C 570 300, 540 300, 512 300
                   C 484 300, 454 300, 430 314
                   C 408 332, 398 382, 388 434 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" />
        `);
    }
  }

  function renderEyebrows(style, color, sw, aiData) {
    const bw = (sw * 1.15).toFixed(1);
    if (style === 'ai_traced' && aiData && aiData.aiParams) {
      const { browOffsetY, browArch } = aiData.aiParams;
      return `
        <path d="M 408 ${(377 + browOffsetY).toFixed(1)} Q 443 ${(362 + browOffsetY - browArch).toFixed(1)} 478 ${(375 + browOffsetY).toFixed(1)}"
          fill="none" stroke="${color}" stroke-width="${bw}" stroke-linecap="round" />
        <path d="M 546 ${(375 + browOffsetY).toFixed(1)} Q 581 ${(362 + browOffsetY - browArch).toFixed(1)} 616 ${(377 + browOffsetY).toFixed(1)}"
          fill="none" stroke="${color}" stroke-width="${bw}" stroke-linecap="round" />
      `;
    }
    switch (style) {
      case 'arched':
        return `
          <path d="M 406 382 Q 444 354 480 374" fill="none" stroke="${color}" stroke-width="${bw}" stroke-linecap="round" />
          <path d="M 544 374 Q 580 354 618 382" fill="none" stroke="${color}" stroke-width="${bw}" stroke-linecap="round" />
        `;
      case 'straight':
        return `
          <path d="M 406 376 L 480 376" fill="none" stroke="${color}" stroke-width="${bw}" stroke-linecap="round" />
          <path d="M 544 376 L 618 376" fill="none" stroke="${color}" stroke-width="${bw}" stroke-linecap="round" />
        `;
      case 'relaxed':
        return `
          <path d="M 408 380 Q 444 370 478 378" fill="none" stroke="${color}" stroke-width="${(sw * 1.05).toFixed(1)}" stroke-linecap="round" />
          <path d="M 546 378 Q 580 370 616 380" fill="none" stroke="${color}" stroke-width="${(sw * 1.05).toFixed(1)}" stroke-linecap="round" />
        `;
      case 'raised':
        return `
          <path d="M 406 372 Q 444 352 480 368" fill="none" stroke="${color}" stroke-width="${bw}" stroke-linecap="round" />
          <path d="M 544 376 Q 580 368 618 378" fill="none" stroke="${color}" stroke-width="${bw}" stroke-linecap="round" />
        `;
      case 'thickRounded':
      default:
        return `
          <path d="M 408 377 Q 443 363 478 375" fill="none" stroke="${color}" stroke-width="${bw}" stroke-linecap="round" />
          <path d="M 546 375 Q 581 363 616 377" fill="none" stroke="${color}" stroke-width="${bw}" stroke-linecap="round" />
        `;
    }
  }

  function renderEyes(style, ink, sw, aiData) {
    const blinkW = (sw * 0.9).toFixed(1);
    if (style === 'ai_traced' && aiData && aiData.aiParams) {
      const { halfEyeSpan, eyeY, blinkL, blinkR } = aiData.aiParams;
      const lx = (512 - halfEyeSpan).toFixed(1);
      const rx = (512 + halfEyeSpan).toFixed(1);
      const eyeL =
        blinkL > 0.58
          ? `<path d="M ${(512 - halfEyeSpan - 18).toFixed(1)} ${(eyeY + 4).toFixed(1)} Q ${lx} ${(eyeY - 14).toFixed(1)} ${(512 - halfEyeSpan + 18).toFixed(1)} ${(eyeY + 4).toFixed(1)}" fill="none" stroke="${ink}" stroke-width="${blinkW}" stroke-linecap="round" />`
          : `<ellipse cx="${lx}" cy="${eyeY.toFixed(1)}" rx="10.5" ry="13.5" fill="${ink}" />`;
      const eyeR =
        blinkR > 0.58
          ? `<path d="M ${(512 + halfEyeSpan - 18).toFixed(1)} ${(eyeY + 4).toFixed(1)} Q ${rx} ${(eyeY - 14).toFixed(1)} ${(512 + halfEyeSpan + 18).toFixed(1)} ${(eyeY + 4).toFixed(1)}" fill="none" stroke="${ink}" stroke-width="${blinkW}" stroke-linecap="round" />`
          : `<ellipse cx="${rx}" cy="${eyeY.toFixed(1)}" rx="10.5" ry="13.5" fill="${ink}" />`;
      return eyeL + eyeR;
    }
    switch (style) {
      case 'happy':
        return `
          <path d="M 426 432 Q 445 412 464 432" fill="none" stroke="${ink}" stroke-width="${blinkW}" stroke-linecap="round" />
          <path d="M 560 432 Q 579 412 598 432" fill="none" stroke="${ink}" stroke-width="${blinkW}" stroke-linecap="round" />
        `;
      case 'wink':
        return `
          <ellipse cx="445" cy="428" rx="10.5" ry="13.5" fill="${ink}" />
          <path d="M 560 432 Q 579 414 598 432" fill="none" stroke="${ink}" stroke-width="${blinkW}" stroke-linecap="round" />
        `;
      case 'focused':
        return `
          <ellipse cx="445" cy="430" rx="11.5" ry="10.5" fill="${ink}" />
          <ellipse cx="579" cy="430" rx="11.5" ry="10.5" fill="${ink}" />
        `;
      case 'wide':
        return `
          <ellipse cx="445" cy="428" rx="12.5" ry="15" fill="${ink}" />
          <circle cx="449" cy="422" r="3.5" fill="#ffffff" />
          <ellipse cx="579" cy="428" rx="12.5" ry="15" fill="${ink}" />
          <circle cx="583" cy="422" r="3.5" fill="#ffffff" />
        `;
      case 'dots':
      default:
        return `
          <ellipse cx="445" cy="428" rx="10.5" ry="13.5" fill="${ink}" />
          <ellipse cx="579" cy="428" rx="10.5" ry="13.5" fill="${ink}" />
        `;
    }
  }

  function renderGlasses(style, color, sw) {
    if (style === 'none') return '';
    const gw = (sw * 1.12).toFixed(1);
    const armW = (sw * 0.95).toFixed(1);
    const brW = (sw * 1.02).toFixed(1);

    switch (style) {
      case 'round':
        return `
          <g fill="none" stroke="${color}" stroke-width="${gw}" stroke-linecap="round" stroke-linejoin="round">
            <line x1="364" y1="416" x2="394" y2="424" stroke-width="${armW}" />
            <line x1="660" y1="416" x2="630" y2="424" stroke-width="${armW}" />
            <circle cx="444" cy="430" r="50" fill="rgba(255,255,255,0.03)" />
            <circle cx="580" cy="430" r="50" fill="rgba(255,255,255,0.03)" />
            <path d="M 494 424 Q 512 414 530 424" stroke-width="${brW}" />
          </g>
        `;
      case 'wayfarer':
        return `
          <g fill="none" stroke="${color}" stroke-width="${(sw * 1.35).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round">
            <line x1="362" y1="406" x2="388" y2="412" stroke-width="${gw}" />
            <line x1="662" y1="406" x2="636" y2="412" stroke-width="${gw}" />
            <path d="M 386 394 L 496 396 C 496 446, 482 470, 442 470 C 400 470, 386 446, 386 394 Z" fill="rgba(255,255,255,0.03)" />
            <path d="M 528 396 L 638 394 C 638 446, 624 470, 582 470 C 542 470, 528 446, 528 396 Z" fill="rgba(255,255,255,0.03)" />
            <path d="M 496 404 L 528 404" />
          </g>
        `;
      case 'aviator':
        return `
          <g fill="none" stroke="${color}" stroke-width="${(sw * 0.85).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round">
            <line x1="364" y1="414" x2="388" y2="418" />
            <line x1="660" y1="414" x2="636" y2="418" />
            <path d="M 388 402 C 424 394, 474 398, 496 410 C 496 458, 468 480, 434 478 C 400 476, 386 446, 388 402 Z" fill="rgba(255,255,255,0.03)" />
            <path d="M 636 402 C 600 394, 550 398, 528 410 C 528 458, 556 480, 590 478 C 624 476, 638 446, 636 402 Z" fill="rgba(255,255,255,0.03)" />
            <line x1="484" y1="402" x2="540" y2="402" />
            <path d="M 496 414 Q 512 408 528 414" />
          </g>
        `;
      case 'rimless':
        return `
          <g fill="none" stroke="${color}" stroke-width="${(sw * 0.58).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round">
            <line x1="364" y1="418" x2="390" y2="424" />
            <line x1="660" y1="418" x2="634" y2="424" />
            <rect x="390" y="396" width="106" height="70" rx="18" fill="rgba(255,255,255,0.05)" />
            <rect x="528" y="396" width="106" height="70" rx="18" fill="rgba(255,255,255,0.05)" />
            <path d="M 496 416 Q 512 408 528 416" />
          </g>
        `;
      case 'roundedSquare':
      default:
        return `
          <g fill="none" stroke="${color}" stroke-width="${gw}" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 360 408 L 389 415" stroke-width="${armW}" />
            <path d="M 664 408 L 635 415" stroke-width="${armW}" />
            <path d="M 388 408 C 402 396, 476 396, 492 408 C 498 424, 496 456, 482 466 C 462 476, 418 476, 400 464 C 386 454, 384 426, 388 408 Z" fill="rgba(255,255,255,0.025)" />
            <path d="M 532 408 C 548 396, 622 396, 636 408 C 640 426, 638 454, 624 464 C 606 476, 562 476, 542 466 C 528 456, 526 424, 532 408 Z" fill="rgba(255,255,255,0.025)" />
            <path d="M 495 413 Q 512 403 529 413" stroke-width="${brW}" />
          </g>
        `;
    }
  }

  function renderNose(style, ink, sw) {
    const nw = (sw * 0.82).toFixed(1);
    switch (style) {
      case 'button':
        return `<path d="M 499 476 Q 512 488 525 476" fill="none" stroke="${ink}" stroke-width="${nw}" stroke-linecap="round" />`;
      case 'angled':
        return `<path d="M 508 424 L 494 476 L 516 482" fill="none" stroke="${ink}" stroke-width="${nw}" stroke-linecap="round" stroke-linejoin="round" />`;
      case 'hook':
      default:
        return `<path d="M 497 434 C 492 452, 482 470, 484 480 C 486 489, 502 490, 514 486" fill="none" stroke="${ink}" stroke-width="${nw}" stroke-linecap="round" />`;
    }
  }

  function renderMouth(style, ink, sw, aiData) {
    const mw = (sw * 0.88).toFixed(1);
    const fillW = (sw * 0.78).toFixed(1);
    if (style === 'ai_traced' && aiData && aiData.aiParams) {
      const { halfMouthW, cornerY, depth, jawOpenScore } = aiData.aiParams;
      const mx1 = (512 - halfMouthW).toFixed(1);
      const mx2 = (512 + halfMouthW).toFixed(1);
      if (jawOpenScore > 0.36) {
        return `
          <path d="M ${mx1} ${cornerY.toFixed(1)} Q 512 ${(cornerY + 10).toFixed(1)} ${mx2} ${cornerY.toFixed(1)} C ${(512 + halfMouthW - 10).toFixed(1)} ${(cornerY + 34).toFixed(1)}, ${(512 - halfMouthW + 10).toFixed(1)} ${(cornerY + 34).toFixed(1)}, ${mx1} ${cornerY.toFixed(1)} Z"
            fill="#ffffff" stroke="${ink}" stroke-width="${fillW}" stroke-linejoin="round" />
        `;
      }
      return `
        <path d="M ${mx1} ${cornerY.toFixed(1)} C ${(512 - halfMouthW * 0.45).toFixed(1)} ${(cornerY + depth).toFixed(1)}, ${(512 + halfMouthW * 0.45).toFixed(1)} ${(cornerY + depth).toFixed(1)}, ${mx2} ${cornerY.toFixed(1)}"
          fill="none" stroke="${ink}" stroke-width="${mw}" stroke-linecap="round" />
      `;
    }
    switch (style) {
      case 'grin':
        return `<path d="M 452 514 Q 512 558 572 514 Z" fill="#ffffff" stroke="${ink}" stroke-width="${fillW}" stroke-linejoin="round" />`;
      case 'smirk':
        return `<path d="M 468 522 Q 516 534 562 508" fill="none" stroke="${ink}" stroke-width="${mw}" stroke-linecap="round" />`;
      case 'neutral':
        return `<path d="M 468 522 L 556 522" fill="none" stroke="${ink}" stroke-width="${mw}" stroke-linecap="round" />`;
      case 'openSmile':
        return `
          <path d="M 462 514 Q 512 524 562 514 C 556 552, 468 552, 462 514 Z" fill="#8b2d2d" stroke="${ink}" stroke-width="${fillW}" stroke-linejoin="round" />
          <path d="M 484 540 Q 512 532 540 540" fill="none" stroke="#e87b7b" stroke-width="${(sw * 0.7).toFixed(1)}" stroke-linecap="round" />
        `;
      case 'smile':
      default:
        return `<path d="M 456 518 C 480 538, 544 538, 568 518" fill="none" stroke="${ink}" stroke-width="${mw}" stroke-linecap="round" />`;
    }
  }

  function renderBeard(style, hairColor, ink, sw, aiData, faceShape) {
    const dy =
      faceShape === 'ai_traced' && aiData && aiData.aiChinY
        ? aiData.aiChinY - 612
        : 0;
    const wrap = (svg) =>
      dy !== 0 ? `<g transform="translate(0, ${dy.toFixed(1)})">${svg}</g>` : svg;
    const bw = (sw * 0.85).toFixed(1);

    switch (style) {
      case 'none':
        return '';
      case 'full':
        return wrap(`
          <path d="M 384 468 C 388 548, 440 612, 512 612 C 584 612, 636 548, 640 468
                   C 630 494, 614 510, 586 508 C 562 506, 548 494, 512 494
                   C 476 494, 462 506, 438 508 C 410 510, 394 494, 384 468 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${bw}" stroke-linejoin="round" />
        `);
      case 'mustache':
        return `
          <path d="M 454 504 C 468 486, 494 488, 512 496 C 530 488, 556 486, 570 504
                   C 554 510, 530 506, 512 502 C 494 506, 470 510, 454 504 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${(sw * 0.6).toFixed(1)}" stroke-linejoin="round" />
        `;
      case 'goatee':
        return wrap(`
          <path d="M 464 554 C 470 598, 492 612, 512 612 C 532 612, 554 598, 560 554
                   C 542 562, 482 562, 464 554 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${(sw * 0.78).toFixed(1)}" stroke-linejoin="round" />
        `);
      case 'stubble':
      default:
        return wrap(`
          <path d="M 436 586 L 444 596 L 453 586 L 462 598 L 471 588 L 480 601 L 490 589
                   L 499 602 L 508 590 L 516 602 L 526 590 L 535 601 L 544 589 L 554 598
                   L 563 587 L 572 596 L 588 586
                   C 566 608, 540 612, 512 612 C 484 612, 458 608, 436 586 Z"
            fill="${hairColor}" />
        `);
    }
  }

  function renderOutfitAndLimbs(stateObj) {
    const { skinColor, outfitStyle, outfitColor, outlineColor: ink, outlineWidth: sw } = stateObj;
    const shadowSkin = shadeColor(skinColor, 0.84, 5);
    const shirtTrim = shadeColor(outfitColor, 1.07, 1);
    const seamW = (sw * 0.78).toFixed(1);
    const fineW = (sw * 0.68).toFixed(1);

    const armsAndNeck = `
      <defs>
        <clipPath id="clip-neck"><path d="M 442 586 L 582 586 L 582 712 L 442 712 Z" /></clipPath>
        <clipPath id="clip-arm-l"><path d="M 248 855 L 336 855 L 328 1030 L 236 1030 Z" /></clipPath>
        <clipPath id="clip-arm-r"><path d="M 688 855 L 776 855 L 788 1030 L 696 1030 Z" /></clipPath>
      </defs>
      <path d="M 250 858 L 335 858 L 327 1030 L 236 1030 Z" fill="${skinColor}" />
      <path d="M 244 855 C 272 874, 308 876, 338 866 L 338 896 C 304 904, 270 900, 240 886 Z" fill="${shadowSkin}" clip-path="url(#clip-arm-l)" />
      <path d="M 250 858 L 236 1030 M 335 858 L 327 1030" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />

      <path d="M 689 858 L 774 858 L 788 1030 L 697 1030 Z" fill="${skinColor}" />
      <path d="M 686 866 C 716 876, 752 874, 780 855 L 784 886 C 754 900, 720 904, 686 896 Z" fill="${shadowSkin}" clip-path="url(#clip-arm-r)" />
      <path d="M 689 858 L 697 1030 M 774 858 L 788 1030" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />

      <path d="M 444 586 L 580 586 L 580 708 L 444 708 Z" fill="${skinColor}" />
      <path d="M 440 592 C 474 624, 550 624, 584 592 L 584 644 C 546 664, 478 664, 440 644 Z" fill="${shadowSkin}" clip-path="url(#clip-neck)" />
      <path d="M 444 590 L 444 632 M 580 590 L 580 632" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
    `;

    let shirt = '';
    if (outfitStyle === 'crewneck') {
      shirt = `
        <path d="M 440 606 C 464 648, 560 648, 584 606 C 644 628, 712 652, 740 694 L 788 852 C 754 868, 712 870, 686 862 L 690 1030 L 334 1030 L 338 862 C 312 870, 270 868, 236 852 L 284 694 C 312 652, 380 628, 440 606 Z"
          fill="${outfitColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        <path d="M 432 612 C 462 666, 562 666, 592 612" fill="none" stroke="${ink}" stroke-width="${seamW}" stroke-linecap="round" />
        <line x1="338" y1="818" x2="334" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
        <line x1="686" y1="818" x2="690" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
      `;
    } else if (outfitStyle === 'hoodie') {
      shirt = `
        <path d="M 420 594 C 460 658, 564 658, 604 594 C 662 622, 714 652, 740 694 L 788 852 C 754 868, 712 870, 686 862 L 690 1030 L 334 1030 L 338 862 C 312 870, 270 868, 236 852 L 284 694 C 310 652, 362 622, 420 594 Z"
          fill="${outfitColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        <path d="M 412 598 C 430 676, 488 696, 512 696 C 536 696, 594 676, 612 598" fill="none" stroke="${ink}" stroke-width="${seamW}" stroke-linecap="round" />
        <line x1="478" y1="686" x2="474" y2="790" stroke="${ink}" stroke-width="${fineW}" stroke-linecap="round" />
        <line x1="546" y1="686" x2="550" y2="790" stroke="${ink}" stroke-width="${fineW}" stroke-linecap="round" />
        <line x1="338" y1="818" x2="334" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
        <line x1="686" y1="818" x2="690" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
      `;
    } else if (outfitStyle === 'buttonup') {
      shirt = `
        <path d="M 438 602 L 512 690 L 586 602 C 646 626, 712 652, 740 694 L 788 852 C 754 868, 712 870, 686 862 L 690 1030 L 334 1030 L 338 862 C 312 870, 270 868, 236 852 L 284 694 C 312 652, 378 626, 438 602 Z"
          fill="${outfitColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        <path d="M 438 594 C 422 618, 418 648, 428 678 L 496 694 L 444 596 Z" fill="${shirtTrim}" stroke="${ink}" stroke-width="${seamW}" stroke-linejoin="round" />
        <path d="M 586 594 C 602 618, 606 648, 596 678 L 528 694 L 580 596 Z" fill="${shirtTrim}" stroke="${ink}" stroke-width="${seamW}" stroke-linejoin="round" />
        <line x1="512" y1="692" x2="512" y2="1030" stroke="${ink}" stroke-width="${fineW}" stroke-linecap="round" />
        <circle cx="512" cy="754" r="6" fill="${ink}" />
        <circle cx="512" cy="834" r="6" fill="${ink}" />
        <circle cx="512" cy="914" r="6" fill="${ink}" />
        <line x1="338" y1="818" x2="334" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
        <line x1="686" y1="818" x2="690" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
      `;
    } else if (outfitStyle === 'suit') {
      shirt = `
        <path d="M 438 602 L 512 840 L 586 602 C 646 626, 712 652, 740 694 L 788 852 C 754 868, 712 870, 686 862 L 690 1030 L 334 1030 L 338 862 C 312 870, 270 868, 236 852 L 284 694 C 312 652, 378 626, 438 602 Z"
          fill="${outfitColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        <polygon points="442,602 582,602 512,835" fill="#f3f5f7" stroke="${ink}" stroke-width="${seamW}" stroke-linejoin="round" />
        <polygon points="496,650 528,650 522,684 534,798 512,835 490,798 502,684" fill="#8b2635" stroke="${ink}" stroke-width="${fineW}" stroke-linejoin="round" />
        <path d="M 438 602 L 402 688 L 444 720 L 424 756 L 512 840" fill="none" stroke="${ink}" stroke-width="${seamW}" stroke-linejoin="round" />
        <path d="M 586 602 L 622 688 L 580 720 L 600 756 L 512 840" fill="none" stroke="${ink}" stroke-width="${seamW}" stroke-linejoin="round" />
        <line x1="338" y1="818" x2="334" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
        <line x1="686" y1="818" x2="690" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
      `;
    } else {
      shirt = `
        <path d="M 438 602 L 512 694 L 586 602 C 648 626, 712 650, 740 694 L 788 852 C 754 868, 712 870, 686 860 L 690 1030 L 334 1030 L 338 860 C 312 870, 270 868, 236 852 L 284 694 C 312 650, 376 626, 438 602 Z"
          fill="${outfitColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        <path d="M 244 834 C 274 848, 308 850, 338 842" fill="none" stroke="${ink}" stroke-width="${fineW}" stroke-linecap="round" />
        <path d="M 780 834 C 750 848, 716 850, 686 842" fill="none" stroke="${ink}" stroke-width="${fineW}" stroke-linecap="round" />
        <line x1="338" y1="816" x2="332" y2="1030" stroke="${ink}" stroke-width="${seamW}" stroke-linecap="round" />
        <line x1="686" y1="816" x2="692" y2="1030" stroke="${ink}" stroke-width="${seamW}" stroke-linecap="round" />
        <path d="M 300 684 L 312 708" fill="none" stroke="${ink}" stroke-width="${fineW}" stroke-linecap="round" />
        <path d="M 724 684 L 712 708" fill="none" stroke="${ink}" stroke-width="${fineW}" stroke-linecap="round" />
        <path d="M 498 684 C 494 718, 492 758, 492 808 L 528 808 C 528 758, 530 718, 534 684 Z"
          fill="${shirtTrim}" stroke="${ink}" stroke-width="${fineW}" stroke-linejoin="round" />
        <path d="M 426 588 C 406 614, 404 652, 434 714 L 494 684 L 444 592 Z"
          fill="${shirtTrim}" stroke="${ink}" stroke-width="${seamW}" stroke-linejoin="round" />
        <path d="M 598 588 C 618 614, 620 652, 590 714 L 530 684 L 580 592 Z"
          fill="${shirtTrim}" stroke="${ink}" stroke-width="${seamW}" stroke-linejoin="round" />
      `;
    }

    return armsAndNeck + shirt;
  }

  function renderBackgroundSvgLayer(stateObj, idSuffix = 'main') {
    const r = getCornerRadius(stateObj.iconShape, 1024);
    const rxAttr = r > 0 ? `rx="${r}" ry="${r}"` : '';

    if (stateObj.bgType === 'transparent') return { defs: '', bg: '' };
    if (stateObj.bgType === 'gradient') {
      const rad = (stateObj.gradAngle * Math.PI) / 180;
      const x1 = (50 - Math.cos(rad) * 50).toFixed(1);
      const y1 = (50 - Math.sin(rad) * 50).toFixed(1);
      const x2 = (50 + Math.cos(rad) * 50).toFixed(1);
      const y2 = (50 + Math.sin(rad) * 50).toFixed(1);
      const gradId = `bgGrad_${idSuffix}`;
      return {
        defs: `
          <linearGradient id="${gradId}" x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%">
            <stop offset="0%" stop-color="${stateObj.gradColor1}" />
            <stop offset="100%" stop-color="${stateObj.gradColor2}" />
          </linearGradient>
        `,
        bg: `<rect width="1024" height="1024" ${rxAttr} fill="url(#${gradId})" />`,
      };
    }
    return {
      defs: '',
      bg: `<rect width="1024" height="1024" ${rxAttr} fill="${stateObj.bgColor}" />`,
    };
  }

  function renderVectorSVG(stateObj, idSuffix = 'main') {
    const ink = stateObj.outlineColor;
    const sw = stateObj.outlineWidth;
    const scale = stateObj.avatarScale / 100;
    const hairScale = (stateObj.hairScale || 100) / 100;
    const r = getCornerRadius(stateObj.iconShape, 1024);
    const rxAttr = r > 0 ? `rx="${r}" ry="${r}"` : '';
    const clipId = `iconShapeClip_${idSuffix}`;
    const { defs: bgDefs, bg: bgRect } = renderBackgroundSvgLayer(stateObj, idSuffix);
    const { headPath } = getFacePaths(stateObj.faceShape, stateObj.aiData);
    const earInnerW = (sw * 0.65).toFixed(1);

    const transformAttr =
      scale === 1
        ? ''
        : `transform="translate(512, 1024) scale(${scale}) translate(-512, -1024)"`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
      <defs>
        <clipPath id="${clipId}">
          <rect width="1024" height="1024" ${rxAttr} />
        </clipPath>
        ${bgDefs}
      </defs>
      <g clip-path="url(#${clipId})">
        ${bgRect}
        <g ${transformAttr}>
          ${renderBackHair(stateObj.hairStyle, stateObj.hairColor, ink, sw, stateObj.aiData, hairScale)}
          ${renderOutfitAndLimbs(stateObj)}

          <!-- Ears -->
          <path d="M 388 424 C 348 412, 336 446, 344 478 C 350 502, 372 510, 392 496 Z"
            fill="${stateObj.skinColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
          <path d="M 372 444 C 354 440, 353 476, 370 484"
            fill="none" stroke="${ink}" stroke-width="${earInnerW}" stroke-linecap="round" />

          <path d="M 636 424 C 676 412, 688 446, 680 478 C 674 502, 652 510, 632 496 Z"
            fill="${stateObj.skinColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
          <path d="M 652 444 C 670 440, 671 476, 654 484"
            fill="none" stroke="${ink}" stroke-width="${earInnerW}" stroke-linecap="round" />

          <!-- Head Base -->
          <path d="${headPath}" fill="${stateObj.skinColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />

          <!-- Facial Hair -->
          ${renderBeard(stateObj.beardStyle, stateObj.hairColor, ink, sw, stateObj.aiData, stateObj.faceShape)}

          <!-- Features -->
          ${renderEyebrows(stateObj.eyebrowStyle, '#4b4341', sw, stateObj.aiData)}
          ${renderEyes(stateObj.eyeStyle, ink, sw, stateObj.aiData)}
          ${renderNose(stateObj.noseStyle, ink, sw)}
          ${renderMouth(stateObj.mouthStyle, ink, sw, stateObj.aiData)}

          <!-- Front Hair -->
          ${renderFrontHair(stateObj.hairStyle, stateObj.hairColor, ink, sw, stateObj.aiData, hairScale)}

          <!-- Eyeglasses -->
          ${renderGlasses(stateObj.glassesStyle, stateObj.glassesColor, sw)}
        </g>
      </g>
    </svg>`;
  }

  // AI Neural Toon Portrait Renderer (Semantic Cel-Shaded Vector Canvas)
  function renderPhotoCutoutCanvas() {
    const canvas = el.cutoutCanvas;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const W = 1024;
    const H = 1024;
    ctx.clearRect(0, 0, W, H);

    if (!state.sourceImage) return;

    ctx.save();
    const cornerR = getCornerRadius(state.iconShape, W);
    if (cornerR > 0) {
      ctx.beginPath();
      ctx.roundRect(0, 0, W, H, cornerR);
      ctx.clip();
    }

    // 1. Paint Custom Background
    if (state.bgType === 'solid') {
      ctx.fillStyle = state.bgColor;
      ctx.fillRect(0, 0, W, H);
    } else if (state.bgType === 'gradient') {
      const rad = (state.gradAngle * Math.PI) / 180;
      const dx = Math.cos(rad) * 512;
      const dy = Math.sin(rad) * 512;
      const grad = ctx.createLinearGradient(512 - dx, 512 - dy, 512 + dx, 512 + dy);
      grad.addColorStop(0, state.gradColor1);
      grad.addColorStop(1, state.gradColor2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    // 2. Render aligned person onto 360x360 offscreen buffer
    const workSize = 360;
    const off = document.createElement('canvas');
    off.width = workSize;
    off.height = workSize;
    const octx = off.getContext('2d', { willReadFrequently: true });

    const img = state.sourceImage;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const ai = state.aiData;
    const hasNeuralMask = !!(ai && ai.maskData && ai.hasFace && ai.transform);

    if (hasNeuralMask && state.toonAutoFrame) {
      // Align using MediaPipe face landmarks to match reference framing (eyeMid -> 512, 428)
      const scaleFactor = workSize / 1024;
      const t = ai.transform;
      const srcScale = t.scale * (ai.W / iw) * scaleFactor * (state.avatarScale / 100);
      octx.save();
      octx.translate(workSize * 0.5, workSize * (428 / 1024));
      octx.rotate(-t.angle);
      octx.scale(srcScale, srcScale);
      octx.translate(-t.eyeMidX * (iw / ai.W), -t.eyeMidY * (ih / ai.H));
      octx.drawImage(img, 0, 0, iw, ih);
      octx.restore();
    } else {
      const minDim = Math.min(iw, ih);
      const sx = (iw - minDim) / 2;
      const sy = (ih - minDim) / 2;
      const sc = state.avatarScale / 100;
      const dw = workSize * sc;
      const dh = workSize * sc;
      octx.drawImage(img, sx, sy, minDim, minDim, (workSize - dw) / 2, workSize - dh, dw, dh);
    }

    const imgData = octx.getImageData(0, 0, workSize, workSize);
    const px = imgData.data;

    // Build aligned semantic class map (0=bg, 1=hair, 2=bodySkin, 3=faceSkin, 4=clothes, 5=acc)
    const total = workSize * workSize;
    const clsGrid = new Uint8Array(total);
    if (hasNeuralMask) {
      const t = ai.transform;
      const scaleFactor = workSize / 1024;
      const sc = state.toonAutoFrame
        ? t.scale * scaleFactor * (state.avatarScale / 100)
        : 1;
      for (let y = 0; y < workSize; y++) {
        for (let x = 0; x < workSize; x++) {
          let sx, sy;
          if (state.toonAutoFrame) {
            const dx = (x - workSize * 0.5) / sc;
            const dy = (y - workSize * (428 / 1024)) / sc;
            const cos = Math.cos(t.angle);
            const sin = Math.sin(t.angle);
            sx = t.eyeMidX + (dx * cos - dy * sin);
            sy = t.eyeMidY + (dx * sin + dy * cos);
          } else {
            sx = (x / workSize) * ai.W;
            sy = (y / workSize) * ai.H;
          }
          if (sx >= 0 && sx < ai.W && sy >= 0 && sy < ai.H) {
            const mx = clamp(Math.floor((sx / ai.W) * ai.maskW), 0, ai.maskW - 1);
            const my = clamp(Math.floor((sy / ai.H) * ai.maskH), 0, ai.maskH - 1);
            clsGrid[y * workSize + x] = ai.maskData[my * ai.maskW + mx];
          }
        }
      }
    }

    // 3. Semantic Flat Cel-Shade Vectorizer
    if (state.cutoutVectorize) {
      // Smooth photographic skin/hair noise with 3x3 edge-aware bilateral pass
      const smooth = new Uint8ClampedArray(px.length);
      for (let y = 0; y < workSize; y++) {
        for (let x = 0; x < workSize; x++) {
          const i = (y * workSize + x) * 4;
          const cr = px[i], cg = px[i + 1], cb = px[i + 2];
          let sr = 0, sg = 0, sb = 0, wSum = 0;
          for (let dy = -2; dy <= 2; dy++) {
            const cy = clamp(y + dy, 0, workSize - 1);
            for (let dx = -2; dx <= 2; dx++) {
              const cx = clamp(x + dx, 0, workSize - 1);
              const ni = (cy * workSize + cx) * 4;
              const diff = Math.abs(px[ni] - cr) + Math.abs(px[ni + 1] - cg) + Math.abs(px[ni + 2] - cb);
              const w = diff < 85 ? 1 : 0.08;
              sr += px[ni] * w;
              sg += px[ni + 1] * w;
              sb += px[ni + 2] * w;
              wSum += w;
            }
          }
          smooth[i] = sr / wSum;
          smooth[i + 1] = sg / wSum;
          smooth[i + 2] = sb / wSum;
          smooth[i + 3] = px[i + 3];
        }
      }

      const bands = clamp(state.cutoutPosterLevels, 2, 8);
      const inkWeight = state.cutoutInkStrength / 100;
      const lumAt = (x, y) => {
        const cx = clamp(x, 0, workSize - 1);
        const cy = clamp(y, 0, workSize - 1);
        const i = (cy * workSize + cx) * 4;
        return 0.299 * smooth[i] + 0.587 * smooth[i + 1] + 0.114 * smooth[i + 2];
      };

      // Palette bases per semantic class for ultra-clean flat vector aesthetic
      const baseSkin = hexToRgb(state.skinColor);
      const shadowSkin = hexToRgb(shadeColor(state.skinColor, 0.84, 6));
      const baseHair = hexToRgb(state.hairColor);
      const baseOutfit = hexToRgb(state.outfitColor);
      const shadowOutfit = hexToRgb(shadeColor(state.outfitColor, 0.82, 0));

      const skinLumRef = 0.299 * baseSkin.r + 0.587 * baseSkin.g + 0.114 * baseSkin.b;

      for (let y = 0; y < workSize; y++) {
        for (let x = 0; x < workSize; x++) {
          const idx = y * workSize + x;
          const i = idx * 4;
          const cls = hasNeuralMask ? clsGrid[idx] : 0;
          const l = lumAt(x, y);

          let r, g, b;
          if (hasNeuralMask && (cls === 2 || cls === 3)) {
            // Flat 2-tone cel skin, preserving dark pupils/lashes/stubble
            if (l < skinLumRef * 0.48) {
              r = 24; g = 24; b = 26;
            } else if (l < skinLumRef * 0.84) {
              r = shadowSkin.r; g = shadowSkin.g; b = shadowSkin.b;
            } else {
              r = baseSkin.r; g = baseSkin.g; b = baseSkin.b;
            }
          } else if (hasNeuralMask && cls === 1) {
            r = l < 40 ? 22 : baseHair.r;
            g = l < 40 ? 23 : baseHair.g;
            b = l < 40 ? 24 : baseHair.b;
          } else if (hasNeuralMask && cls === 4) {
            const outLum = 0.299 * baseOutfit.r + 0.587 * baseOutfit.g + 0.114 * baseOutfit.b;
            if (l < outLum * 0.72) {
              r = shadowOutfit.r; g = shadowOutfit.g; b = shadowOutfit.b;
            } else {
              r = baseOutfit.r; g = baseOutfit.g; b = baseOutfit.b;
            }
          } else {
            const step = 255 / bands;
            r = Math.round(smooth[i] / step) * step;
            g = Math.round(smooth[i + 1] / step) * step;
            b = Math.round(smooth[i + 2] / step) * step;
          }

          // Bold ink contours on semantic boundaries AND internal feature gradients
          let isBoundaryInk = false;
          if (hasNeuralMask && cls > 0) {
            for (let dy = -1; dy <= 1 && !isBoundaryInk; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                const nCls = clsGrid[clamp(y + dy, 0, workSize - 1) * workSize + clamp(x + dx, 0, workSize - 1)];
                // Draw ink outline between person & bg, hair & face, face & neck/clothes
                if (nCls !== cls && !(cls === 2 && nCls === 3) && !(cls === 3 && nCls === 2)) {
                  isBoundaryInk = true;
                  break;
                }
              }
            }
          }

          const gx =
            -lumAt(x - 1, y - 1) + lumAt(x + 1, y - 1) -
            2 * lumAt(x - 1, y) + 2 * lumAt(x + 1, y) -
            lumAt(x - 1, y + 1) + lumAt(x + 1, y + 1);
          const gy =
            -lumAt(x - 1, y - 1) - 2 * lumAt(x, y - 1) - lumAt(x + 1, y - 1) +
            lumAt(x - 1, y + 1) + 2 * lumAt(x, y + 1) + lumAt(x + 1, y + 1);
          const mag = Math.hypot(gx, gy);

          if ((isBoundaryInk && inkWeight > 0.15) || mag > 135 - inkWeight * 70) {
            const dark = Math.max(0.08, 1 - inkWeight * 0.95);
            r = Math.round(r * dark);
            g = Math.round(g * dark);
            b = Math.round(b * dark);
          }

          px[i] = r;
          px[i + 1] = g;
          px[i + 2] = b;
        }
      }
    }

    // 4. Background Removal (Neural Mask OR Flood Fill Fallback)
    if (state.cutoutRemoveBg) {
      if (hasNeuralMask) {
        for (let idx = 0; idx < total; idx++) {
          if (clsGrid[idx] === 0) {
            px[idx * 4 + 3] = 0;
          }
        }
      } else {
        const visited = new Uint8Array(total);
        const bgMask = new Uint8Array(total);
        const tol = state.cutoutTolerance * 1.45;
        const seedR = Math.round((px[0] + px[(workSize - 1) * 4]) / 2);
        const seedG = Math.round((px[1] + px[(workSize - 1) * 4 + 1]) / 2);
        const seedB = Math.round((px[2] + px[(workSize - 1) * 4 + 2]) / 2);

        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;
        const enqueue = (idx) => {
          if (!visited[idx]) {
            visited[idx] = 1;
            queue[tail++] = idx;
          }
        };
        for (let x = 0; x < workSize; x++) {
          enqueue(x);
          enqueue((workSize - 1) * workSize + x);
        }
        for (let y = 0; y < workSize; y++) {
          enqueue(y * workSize);
          enqueue(y * workSize + workSize - 1);
        }
        while (head < tail) {
          const idx = queue[head++];
          const p4 = idx * 4;
          const dist = Math.hypot(px[p4] - seedR, px[p4 + 1] - seedG, px[p4 + 2] - seedB);
          if (dist <= tol) {
            bgMask[idx] = 1;
            px[p4 + 3] = 0;
            const x = idx % workSize;
            const y = (idx / workSize) | 0;
            if (x > 0) enqueue(idx - 1);
            if (x < workSize - 1) enqueue(idx + 1);
            if (y > 0) enqueue(idx - workSize);
            if (y < workSize - 1) enqueue(idx + workSize);
          }
        }

        const feather = state.cutoutFeather;
        if (feather > 0) {
          const alphaCopy = new Uint8ClampedArray(total);
          for (let i = 0; i < total; i++) alphaCopy[i] = px[i * 4 + 3];
          for (let y = 1; y < workSize - 1; y++) {
            for (let x = 1; x < workSize - 1; x++) {
              const idx = y * workSize + x;
              if (bgMask[idx]) continue;
              let nearBg = false;
              for (let dy = -2; dy <= 2 && !nearBg; dy++) {
                for (let dx = -2; dx <= 2; dx++) {
                  if (bgMask[clamp(y + dy, 0, workSize - 1) * workSize + clamp(x + dx, 0, workSize - 1)]) {
                    nearBg = true;
                    break;
                  }
                }
              }
              if (nearBg) {
                const p4 = idx * 4;
                const d = Math.hypot(px[p4] - seedR, px[p4 + 1] - seedG, px[p4 + 2] - seedB);
                if (d < tol * (1 + feather * 0.14)) {
                  px[p4 + 3] = Math.round(alphaCopy[idx] * clamp((d - tol * 0.85) / (tol * 0.65), 0, 1));
                }
              }
            }
          }
        }
      }
    }

    octx.putImageData(imgData, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(off, 0, 0, W, H);
    ctx.restore();
  }

  // Optional Cloud Generative AI (Gemini Image Generation)
  async function generateWithGeminiAI() {
    const apiKey = el.geminiApiKeyInput.value.trim();
    if (!apiKey) {
      showToast('Please paste your Google Gemini API Key first.');
      return;
    }
    if (!state.sourceImage) return;

    try {
      localStorage.setItem('avatar_studio_gemini_key', apiKey);
    } catch (_) {}

    el.geminiGenerateBtn.disabled = true;
    el.geminiStatusText.textContent = 'Generating AI vector avatar via Gemini...';

    try {
      const toJpegBase64 = (imgOrUrl) =>
        new Promise((resolve) => {
          const run = (im) => {
            const c = document.createElement('canvas');
            c.width = 512;
            c.height = 512;
            const ctx = c.getContext('2d');
            const iw = im.naturalWidth || im.width;
            const ih = im.naturalHeight || im.height;
            const m = Math.min(iw, ih);
            ctx.drawImage(im, (iw - m) / 2, (ih - m) / 2, m, m, 0, 0, 512, 512);
            resolve(c.toDataURL('image/jpeg', 0.88).split(',')[1]);
          };
          if (typeof imgOrUrl === 'string') {
            const im = new Image();
            im.onload = () => run(im);
            im.src = imgOrUrl;
          } else {
            run(imgOrUrl);
          }
        });

      const userB64 = await toJpegBase64(state.sourceImage);
      const refUri = window.REFERENCE_AVATAR_DATA_URI || './assets/reference-avatar.jpeg';
      const refB64 = await toJpegBase64(refUri);

      const promptText =
        'Create a clean 1:1 flat bold-outline vector avatar icon of the person in the FIRST image, drawn in the exact artistic style, stroke weight (#111314 dark rounded ink lines), flat shading, head-and-shoulders framing, and minimalist proportions of the SECOND reference image. Place the avatar centered on a solid flat #0e797f teal background with no text or watermark.';

      const body = {
        contents: [
          {
            parts: [
              { text: promptText },
              { inlineData: { mimeType: 'image/jpeg', data: userB64 } },
              { inlineData: { mimeType: 'image/jpeg', data: refB64 } },
            ],
          },
        ],
        generationConfig: {
          responseModalities: ['TEXT', 'IMAGE'],
        },
      };

      const models = ['gemini-2.0-flash-exp-image-generation', 'gemini-2.5-flash-image'];
      let imgB64 = null;
      let imgMime = 'image/png';
      let lastErr = '';

      for (const model of models) {
        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
          }
        );
        const json = await resp.json();
        if (!resp.ok) {
          lastErr = json?.error?.message || `HTTP ${resp.status}`;
          continue;
        }
        const parts = json?.candidates?.[0]?.content?.parts || [];
        const imgPart = parts.find((p) => p.inlineData && p.inlineData.data);
        if (imgPart) {
          imgB64 = imgPart.inlineData.data;
          imgMime = imgPart.inlineData.mimeType || 'image/png';
          break;
        }
      }

      if (!imgB64) {
        throw new Error(lastErr || 'No image returned by Gemini API');
      }

      const dataUrl = `data:${imgMime};base64,${imgB64}`;
      const genImg = new Image();
      genImg.onload = () => {
        state.sourceImage = genImg;
        state.activeSourceUrl = dataUrl;
        state.activeSourceName = 'Gemini AI Avatar';
        el.sourceThumbImg.src = dataUrl;
        el.compareSourceImg.src = dataUrl;
        el.sourceThumbName.textContent = 'Gemini AI Avatar';
        state.renderMode = 'cutout';
        state.cutoutRemoveBg = true;
        state.cutoutVectorize = false;
        state.aiData = null; // Use clean flood-fill on solid teal generated output so custom background works cleanly!
        syncControlsToState();
        renderActiveOutput();
        el.geminiStatusText.textContent = 'Generated! Use Custom Background Color on the left to swap the background.';
        showToast('Gemini AI avatar generated — customize background anytime');
      };
      genImg.src = dataUrl;
    } catch (err) {
      el.geminiStatusText.textContent = `Gemini error: ${err.message}`;
      showToast(`Gemini generation failed: ${err.message}`);
    } finally {
      el.geminiGenerateBtn.disabled = false;
    }
  }

  // Rendering & UI Sync
  function renderActiveOutput() {
    const svgString = renderVectorSVG(state, 'main');
    el.previewSvgBox.innerHTML = svgString;

    el.brandLogoIcon.innerHTML = renderVectorSVG(
      { ...REFERENCE_DEFAULTS, bgColor: state.bgType === 'solid' ? state.bgColor : '#0e797f', aiData: null },
      'brand'
    );

    if (state.renderMode === 'cutout') {
      el.previewSvgBox.classList.add('hidden');
      el.previewCanvasBox.classList.remove('hidden');
      el.vectorCustomizerPanel.classList.add('hidden');
      el.cutoutControlsPanel.classList.remove('hidden');
      el.stageModeLabel.textContent = 'AI Neural Toon Portrait (1024×1024)';
      renderPhotoCutoutCanvas();
    } else {
      el.previewCanvasBox.classList.add('hidden');
      el.previewSvgBox.classList.remove('hidden');
      el.cutoutControlsPanel.classList.add('hidden');
      el.vectorCustomizerPanel.classList.remove('hidden');
      el.stageModeLabel.textContent = 'AI Vector Icon SVG (1024×1024)';
    }
  }

  function setSolidBgColor(hex) {
    const valid = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex.toLowerCase() : '#0e797f';
    state.bgColor = valid;
    el.bgColorPicker.value = valid;
    el.bgHexInput.value = valid.toUpperCase();

    const { r, g, b } = hexToRgb(valid);
    const hsl = rgbToHsl(r, g, b);
    el.bgHueSlider.value = hsl.h;
    el.bgSatSlider.value = hsl.s;
    el.bgLightSlider.value = hsl.l;
    el.bgHueVal.textContent = `${hsl.h}°`;
    el.bgSatVal.textContent = `${hsl.s}%`;
    el.bgLightVal.textContent = `${hsl.l}%`;

    document.querySelectorAll('#bg-swatch-grid .swatch-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.hex === valid);
    });
  }

  function syncControlsToState() {
    el.modeVectorBtn.classList.toggle('active', state.renderMode === 'vector');
    el.modeVectorBtn.setAttribute('aria-selected', String(state.renderMode === 'vector'));
    el.modeCutoutBtn.classList.toggle('active', state.renderMode === 'cutout');
    el.modeCutoutBtn.setAttribute('aria-selected', String(state.renderMode === 'cutout'));

    el.bgTypeSolid.classList.toggle('active', state.bgType === 'solid');
    el.bgTypeGradient.classList.toggle('active', state.bgType === 'gradient');
    el.bgTypeTransparent.classList.toggle('active', state.bgType === 'transparent');
    el.bgSolidControls.classList.toggle('hidden', state.bgType !== 'solid');
    el.bgGradientControls.classList.toggle('hidden', state.bgType !== 'gradient');
    el.bgTransparentNote.classList.toggle('hidden', state.bgType !== 'transparent');

    setSolidBgColor(state.bgColor);
    el.gradColor1.value = state.gradColor1;
    el.gradColor2.value = state.gradColor2;
    el.gradAngleSlider.value = state.gradAngle;
    el.gradAngleVal.textContent = `${state.gradAngle}°`;

    el.shapePills.querySelectorAll('.shape-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.shape === state.iconShape);
    });

    Object.keys(OPTION_CATALOG).forEach((key) => {
      const container = document.getElementById(key.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()) + '-grid');
      if (!container) return;
      container.querySelectorAll('.option-card').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.value === state[key]);
      });
    });

    syncMiniColorBar('hair-color-bar', state.hairColor);
    syncMiniColorBar('skin-color-bar', state.skinColor);
    syncMiniColorBar('glasses-color-bar', state.glassesColor);
    syncMiniColorBar('outfit-color-bar', state.outfitColor);

    el.hairScaleSlider.value = state.hairScale;
    el.hairScaleVal.textContent = `${state.hairScale}%`;
    el.outlineWidthSlider.value = state.outlineWidth;
    el.outlineWidthVal.textContent = `${state.outlineWidth}px`;
    el.avatarScaleSlider.value = state.avatarScale;
    el.avatarScaleVal.textContent = `${state.avatarScale}%`;
    el.cutoutRemoveBgToggle.checked = state.cutoutRemoveBg;
    el.toonAutoFrameToggle.checked = state.toonAutoFrame;
    el.cutoutToleranceSlider.value = state.cutoutTolerance;
    el.cutoutToleranceVal.textContent = `${state.cutoutTolerance}`;
    el.cutoutFeatherSlider.value = state.cutoutFeather;
    el.cutoutFeatherVal.textContent = `${state.cutoutFeather}px`;
    el.cutoutVectorizeToggle.checked = state.cutoutVectorize;
    el.cutoutPosterSlider.value = state.cutoutPosterLevels;
    el.cutoutPosterVal.textContent = `${state.cutoutPosterLevels}`;
    el.cutoutInkSlider.value = state.cutoutInkStrength;
    el.cutoutInkVal.textContent = `${state.cutoutInkStrength}%`;
  }

  function syncMiniColorBar(containerId, currentHex) {
    const bar = document.getElementById(containerId);
    if (!bar) return;
    bar.querySelectorAll('.mini-swatch').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.hex.toLowerCase() === currentHex.toLowerCase());
    });
    const picker = bar.querySelector('input[type="color"]');
    if (picker) picker.value = currentHex;
  }

  function buildBgSwatches() {
    el.bgSwatchGrid.innerHTML = BG_SWATCHES.map(
      (s) =>
        `<button class="swatch-btn" type="button" data-hex="${s.hex}" title="${s.name} (${s.hex.toUpperCase()})" style="background:${s.hex}" aria-label="${s.name}"></button>`
    ).join('');

    el.bgSwatchGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.swatch-btn');
      if (!btn) return;
      state.bgType = 'solid';
      setSolidBgColor(btn.dataset.hex);
      syncControlsToState();
      renderActiveOutput();
    });
  }

  function buildOptionGrids() {
    Object.entries(OPTION_CATALOG).forEach(([key, items]) => {
      const gridId = key.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()) + '-grid';
      const grid = document.getElementById(gridId);
      if (!grid) return;
      grid.innerHTML = items
        .map((item) => `<button class="option-card" type="button" data-value="${item.id}">${item.label}</button>`)
        .join('');
      grid.addEventListener('click', (e) => {
        const card = e.target.closest('.option-card');
        if (!card) return;
        state[key] = card.dataset.value;
        syncControlsToState();
        renderActiveOutput();
      });
    });
  }

  function buildMiniColorBar(containerId, swatches, stateKey) {
    const bar = document.getElementById(containerId);
    if (!bar) return;
    const buttonsHtml = swatches
      .map(
        (hex) =>
          `<button class="mini-swatch" type="button" data-hex="${hex}" style="background:${hex}" aria-label="Color ${hex}"></button>`
      )
      .join('');
    bar.innerHTML = `${buttonsHtml}<input class="mini-color-input" type="color" value="${state[stateKey]}" aria-label="Custom ${stateKey}" />`;

    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('.mini-swatch');
      if (!btn) return;
      state[stateKey] = btn.dataset.hex;
      syncControlsToState();
      renderActiveOutput();
    });
    const picker = bar.querySelector('input[type="color"]');
    picker.addEventListener('input', (e) => {
      state[stateKey] = e.target.value;
      syncControlsToState();
      renderActiveOutput();
    });
  }

  // Load Image + Run AI Photo Translation
  function loadSourceImageFromUrl(url, displayName, isReference = false) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = async () => {
      state.sourceImage = img;
      state.activeSourceUrl = url;
      state.activeSourceName = displayName;
      state.isReferenceSource = isReference;
      el.sourceThumbImg.src = url;
      el.compareSourceImg.src = url;
      el.sourceThumbName.textContent = displayName;

      const result = await analyzePhotoWithAI(img, isReference);
      applyPhotoAnalysis(result);
      if (!isReference) {
        showToast(
          result.usedNeural
            ? `AI traced "${displayName}" into vector avatar`
            : `Analyzed "${displayName}" into vector avatar`
        );
      }
    };
    img.onerror = () => {
      showToast('Could not read the selected image file.');
    };
    img.src = url;
  }

  function setupSamplesBar() {
    const refUri = window.REFERENCE_AVATAR_DATA_URI || './assets/reference-avatar.jpeg';
    const manUri = window.SAMPLE_MAN_DATA_URI || './assets/sample-man.jpg';
    const womanUri = window.SAMPLE_WOMAN_DATA_URI || './assets/sample-woman.jpg';

    const samples = [
      { id: 'ref', label: 'IMG_8599 (Ref Icon)', url: refUri, isRef: true },
      { id: 'man', label: 'Real Photo: Man', url: manUri, isRef: false },
      { id: 'woman', label: 'Real Photo: Woman', url: womanUri, isRef: false },
    ];

    samples.forEach((s, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sample-btn' + (idx === 0 ? ' active' : '');
      btn.innerHTML = `<img src="${s.url}" alt="${s.label}" /><span>${s.label}</span>`;
      btn.addEventListener('click', () => {
        el.samplesBar.querySelectorAll('.sample-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        loadSourceImageFromUrl(s.url, s.label, !!s.isRef);
      });
      el.samplesBar.appendChild(btn);
    });

    loadSourceImageFromUrl(refUri, 'IMG_8599.jpeg', true);
  }

  // File Upload & Webcam
  function handleFileSelection(file) {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      el.samplesBar.querySelectorAll('.sample-btn').forEach((b) => b.classList.remove('active'));
      loadSourceImageFromUrl(ev.target.result, file.name, false);
    };
    reader.readAsDataURL(file);
  }

  async function openWebcam() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('Webcam access is not available in this browser.');
      return;
    }
    try {
      webcamStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      el.webcamVideo.srcObject = webcamStream;
      el.webcamModal.classList.add('open');
    } catch (err) {
      showToast('Camera permission denied or no camera found.');
    }
  }

  function closeWebcam() {
    if (webcamStream) {
      webcamStream.getTracks().forEach((t) => t.stop());
      webcamStream = null;
    }
    el.webcamVideo.srcObject = null;
    el.webcamModal.classList.remove('open');
  }

  function captureWebcam() {
    const video = el.webcamVideo;
    if (!video.videoWidth) return;
    const size = Math.min(video.videoWidth, video.videoHeight);
    const sx = (video.videoWidth - size) / 2;
    const sy = (video.videoHeight - size) / 2;
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    c.getContext('2d').drawImage(video, sx, sy, size, size, 0, 0, 512, 512);
    const dataUrl = c.toDataURL('image/png');
    closeWebcam();
    el.samplesBar.querySelectorAll('.sample-btn').forEach((b) => b.classList.remove('active'));
    loadSourceImageFromUrl(dataUrl, 'Webcam Selfie.png', false);
  }

  // Export Functions
  function renderExportCanvas(size) {
    return new Promise((resolve, reject) => {
      const outCanvas = document.createElement('canvas');
      outCanvas.width = size;
      outCanvas.height = size;
      const ctx = outCanvas.getContext('2d');

      if (state.renderMode === 'cutout') {
        ctx.drawImage(el.cutoutCanvas, 0, 0, size, size);
        resolve(outCanvas);
        return;
      }

      const svgText = renderVectorSVG(state, 'export');
      const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, size, size);
        URL.revokeObjectURL(url);
        resolve(outCanvas);
      };
      img.onerror = (err) => {
        URL.revokeObjectURL(url);
        reject(err);
      };
      img.src = url;
    });
  }

  async function downloadPng() {
    const size = parseInt(el.exportSizeSelect.value, 10) || 1024;
    try {
      const canvas = await renderExportCanvas(size);
      const link = document.createElement('a');
      link.download = `avatar-vector-${size}x${size}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast(`Exported ${size}×${size} PNG avatar`);
    } catch (e) {
      showToast('Failed to export PNG.');
    }
  }

  function downloadSvg() {
    const svgText = renderVectorSVG(state, 'download');
    const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = 'avatar-vector.svg';
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Exported scalable vector SVG');
  }

  async function copySvg() {
    const svgText = renderVectorSVG(state, 'clipboard');
    try {
      await navigator.clipboard.writeText(svgText);
      showToast('SVG markup copied to clipboard');
    } catch (e) {
      showToast('Clipboard permission unavailable.');
    }
  }

  async function copyPng() {
    const size = parseInt(el.exportSizeSelect.value, 10) || 1024;
    try {
      const canvas = await renderExportCanvas(size);
      canvas.toBlob(async (blob) => {
        if (!blob || !navigator.clipboard || !window.ClipboardItem) {
          showToast('PNG clipboard copy is not supported in this context.');
          return;
        }
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        showToast('PNG image copied to clipboard');
      }, 'image/png');
    } catch (e) {
      showToast('Could not copy PNG to clipboard.');
    }
  }

  function randomizeAvatar() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    state.bgColor = pick(BG_SWATCHES).hex;
    state.hairStyle = pick(OPTION_CATALOG.hairStyle.filter((x) => x.id !== 'ai_traced')).id;
    state.hairColor = pick(HAIR_SWATCHES);
    state.faceShape = pick(OPTION_CATALOG.faceShape.filter((x) => x.id !== 'ai_traced')).id;
    state.skinColor = pick(SKIN_SWATCHES);
    state.glassesStyle = pick(OPTION_CATALOG.glassesStyle).id;
    state.glassesColor = pick(GLASSES_SWATCHES);
    state.eyebrowStyle = pick(OPTION_CATALOG.eyebrowStyle.filter((x) => x.id !== 'ai_traced')).id;
    state.eyeStyle = pick(OPTION_CATALOG.eyeStyle.filter((x) => x.id !== 'ai_traced')).id;
    state.beardStyle = pick(OPTION_CATALOG.beardStyle).id;
    state.mouthStyle = pick(OPTION_CATALOG.mouthStyle.filter((x) => x.id !== 'ai_traced')).id;
    state.noseStyle = pick(OPTION_CATALOG.noseStyle).id;
    state.outfitStyle = pick(OPTION_CATALOG.outfitStyle).id;
    state.outfitColor = pick(OUTFIT_SWATCHES);
    syncControlsToState();
    renderActiveOutput();
  }

  // Event Binding
  function bindEvents() {
    el.modeVectorBtn.addEventListener('click', () => {
      state.renderMode = 'vector';
      syncControlsToState();
      renderActiveOutput();
    });

    el.modeCutoutBtn.addEventListener('click', () => {
      state.renderMode = 'cutout';
      syncControlsToState();
      renderActiveOutput();
    });

    el.compareToggleBtn.addEventListener('click', () => {
      state.comparePhoto = !state.comparePhoto;
      el.compareToggleBtn.classList.toggle('active', state.comparePhoto);
      el.compareToggleBtn.setAttribute('aria-pressed', String(state.comparePhoto));
      el.compareOverlay.classList.toggle('hidden', !state.comparePhoto);
    });

    el.randomizeBtn.addEventListener('click', randomizeAvatar);
    el.resetRefBtn.addEventListener('click', () => {
      Object.assign(state, REFERENCE_DEFAULTS);
      syncControlsToState();
      renderActiveOutput();
      showToast('Reset to original reference icon style');
    });

    el.shapePills.addEventListener('click', (e) => {
      const pill = e.target.closest('.shape-pill');
      if (!pill) return;
      state.iconShape = pill.dataset.shape;
      syncControlsToState();
      renderActiveOutput();
    });

    el.bgTypeSolid.addEventListener('click', () => {
      state.bgType = 'solid';
      syncControlsToState();
      renderActiveOutput();
    });
    el.bgTypeGradient.addEventListener('click', () => {
      state.bgType = 'gradient';
      syncControlsToState();
      renderActiveOutput();
    });
    el.bgTypeTransparent.addEventListener('click', () => {
      state.bgType = 'transparent';
      syncControlsToState();
      renderActiveOutput();
    });

    el.bgColorPicker.addEventListener('input', (e) => {
      state.bgType = 'solid';
      setSolidBgColor(e.target.value);
      renderActiveOutput();
    });

    el.bgHexInput.addEventListener('input', (e) => {
      let val = e.target.value.trim();
      if (!val.startsWith('#')) val = '#' + val;
      if (/^#[0-9a-fA-F]{6}$/.test(val)) {
        state.bgType = 'solid';
        setSolidBgColor(val);
        renderActiveOutput();
      }
    });

    el.bgResetTealBtn.addEventListener('click', () => {
      state.bgType = 'solid';
      setSolidBgColor('#0e797f');
      syncControlsToState();
      renderActiveOutput();
    });

    const handleHslChange = () => {
      const h = parseInt(el.bgHueSlider.value, 10);
      const s = parseInt(el.bgSatSlider.value, 10);
      const l = parseInt(el.bgLightSlider.value, 10);
      const hex = hslToHex(h, s, l);
      state.bgColor = hex;
      el.bgColorPicker.value = hex;
      el.bgHexInput.value = hex.toUpperCase();
      el.bgHueVal.textContent = `${h}°`;
      el.bgSatVal.textContent = `${s}%`;
      el.bgLightVal.textContent = `${l}%`;
      document.querySelectorAll('#bg-swatch-grid .swatch-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.hex === hex);
      });
      renderActiveOutput();
    };
    el.bgHueSlider.addEventListener('input', handleHslChange);
    el.bgSatSlider.addEventListener('input', handleHslChange);
    el.bgLightSlider.addEventListener('input', handleHslChange);

    el.gradColor1.addEventListener('input', (e) => {
      state.gradColor1 = e.target.value;
      renderActiveOutput();
    });
    el.gradColor2.addEventListener('input', (e) => {
      state.gradColor2 = e.target.value;
      renderActiveOutput();
    });
    el.gradAngleSlider.addEventListener('input', (e) => {
      state.gradAngle = parseInt(e.target.value, 10);
      el.gradAngleVal.textContent = `${state.gradAngle}°`;
      renderActiveOutput();
    });

    document.querySelectorAll('.tabs-nav .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        document.querySelectorAll('.tabs-nav .tab-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
        });
        document.querySelectorAll('.tab-panel').forEach((panel) => {
          panel.classList.toggle('active', panel.id === `tab-${target}`);
        });
      });
    });

    el.hairScaleSlider.addEventListener('input', (e) => {
      state.hairScale = parseInt(e.target.value, 10);
      el.hairScaleVal.textContent = `${state.hairScale}%`;
      renderActiveOutput();
    });
    el.outlineWidthSlider.addEventListener('input', (e) => {
      state.outlineWidth = parseInt(e.target.value, 10);
      el.outlineWidthVal.textContent = `${state.outlineWidth}px`;
      renderActiveOutput();
    });
    el.avatarScaleSlider.addEventListener('input', (e) => {
      state.avatarScale = parseInt(e.target.value, 10);
      el.avatarScaleVal.textContent = `${state.avatarScale}%`;
      renderActiveOutput();
    });

    el.cutoutRemoveBgToggle.addEventListener('change', (e) => {
      state.cutoutRemoveBg = e.target.checked;
      renderActiveOutput();
    });
    el.toonAutoFrameToggle.addEventListener('change', (e) => {
      state.toonAutoFrame = e.target.checked;
      renderActiveOutput();
    });
    el.cutoutToleranceSlider.addEventListener('input', (e) => {
      state.cutoutTolerance = parseInt(e.target.value, 10);
      el.cutoutToleranceVal.textContent = `${state.cutoutTolerance}`;
      renderActiveOutput();
    });
    el.cutoutFeatherSlider.addEventListener('input', (e) => {
      state.cutoutFeather = parseInt(e.target.value, 10);
      el.cutoutFeatherVal.textContent = `${state.cutoutFeather}px`;
      renderActiveOutput();
    });
    el.cutoutVectorizeToggle.addEventListener('change', (e) => {
      state.cutoutVectorize = e.target.checked;
      renderActiveOutput();
    });
    el.cutoutPosterSlider.addEventListener('input', (e) => {
      state.cutoutPosterLevels = parseInt(e.target.value, 10);
      el.cutoutPosterVal.textContent = `${state.cutoutPosterLevels}`;
      renderActiveOutput();
    });
    el.cutoutInkSlider.addEventListener('input', (e) => {
      state.cutoutInkStrength = parseInt(e.target.value, 10);
      el.cutoutInkVal.textContent = `${state.cutoutInkStrength}%`;
      renderActiveOutput();
    });

    el.photoDropzone.addEventListener('click', () => el.photoFileInput.click());
    el.browsePhotoBtn.addEventListener('click', () => el.photoFileInput.click());
    el.photoDropzone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.photoFileInput.click();
      }
    });
    el.photoFileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleFileSelection(e.target.files[0]);
      }
    });
    el.photoDropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      el.photoDropzone.classList.add('drag-over');
    });
    el.photoDropzone.addEventListener('dragleave', () => {
      el.photoDropzone.classList.remove('drag-over');
    });
    el.photoDropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      el.photoDropzone.classList.remove('drag-over');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileSelection(e.dataTransfer.files[0]);
      }
    });

    el.reapplyAnalysisBtn.addEventListener('click', async () => {
      if (state.sourceImage) {
        const result = await analyzePhotoWithAI(state.sourceImage, false);
        applyPhotoAnalysis(result);
        showToast('Re-ran AI photo-to-vector trace');
      }
    });

    // Gemini Key persistence & trigger
    try {
      const savedKey = localStorage.getItem('avatar_studio_gemini_key');
      if (savedKey) el.geminiApiKeyInput.value = savedKey;
    } catch (_) {}
    el.geminiGenerateBtn.addEventListener('click', generateWithGeminiAI);

    el.webcamOpenBtn.addEventListener('click', openWebcam);
    el.webcamCancelBtn.addEventListener('click', closeWebcam);
    el.webcamCaptureBtn.addEventListener('click', captureWebcam);

    el.downloadPngBtn.addEventListener('click', downloadPng);
    el.headerDownloadPngBtn.addEventListener('click', downloadPng);
    el.downloadSvgBtn.addEventListener('click', downloadSvg);
    el.copySvgBtn.addEventListener('click', copySvg);
    el.copyPngBtn.addEventListener('click', copyPng);
  }

  function init() {
    buildBgSwatches();
    buildOptionGrids();
    buildMiniColorBar('hair-color-bar', HAIR_SWATCHES, 'hairColor');
    buildMiniColorBar('skin-color-bar', SKIN_SWATCHES, 'skinColor');
    buildMiniColorBar('glasses-color-bar', GLASSES_SWATCHES, 'glassesColor');
    buildMiniColorBar('outfit-color-bar', OUTFIT_SWATCHES, 'outfitColor');
    bindEvents();
    syncControlsToState();
    initNeuralAI();
    setupSamplesBar();
  }

  init();
})();
