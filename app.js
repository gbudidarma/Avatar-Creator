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
      { id: 'buzz', label: 'Buzz / Bald' },
    ],
    faceShape: [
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
      { id: 'thickRounded', label: 'Thick Rounded' },
      { id: 'arched', label: 'Arched' },
      { id: 'straight', label: 'Straight' },
      { id: 'relaxed', label: 'Relaxed' },
      { id: 'raised', label: 'Raised' },
    ],
    eyeStyle: [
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
    outlineColor: '#111314',
    outlineWidth: 13,
    avatarScale: 100,
    cutoutRemoveBg: true,
    cutoutTolerance: 42,
    cutoutFeather: 4,
    cutoutVectorize: false,
    cutoutPosterLevels: 5,
    cutoutInkStrength: 65,
  };

  const state = {
    ...REFERENCE_DEFAULTS,
    comparePhoto: false,
    activeSourceName: 'IMG_8599.jpeg',
    activeSourceUrl: '',
    sourceImage: null,
    lastAnalysis: null,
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
    photoDropzone: document.getElementById('photo-dropzone'),
    photoFileInput: document.getElementById('photo-file-input'),
    browsePhotoBtn: document.getElementById('browse-photo-btn'),
    webcamOpenBtn: document.getElementById('webcam-open-btn'),
    samplesBar: document.getElementById('samples-bar'),
    reapplyAnalysisBtn: document.getElementById('reapply-analysis-btn'),
    analysisChips: document.getElementById('analysis-chips'),
    analysisSummaryText: document.getElementById('analysis-summary-text'),
    vectorCustomizerPanel: document.getElementById('vector-customizer-panel'),
    cutoutControlsPanel: document.getElementById('cutout-controls-panel'),
    outlineWidthSlider: document.getElementById('outline-width-slider'),
    outlineWidthVal: document.getElementById('outline-width-val'),
    avatarScaleSlider: document.getElementById('avatar-scale-slider'),
    avatarScaleVal: document.getElementById('avatar-scale-val'),
    cutoutRemoveBgToggle: document.getElementById('cutout-remove-bg-toggle'),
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

  // Color Utilities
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

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('visible');
    }, 2400);
  }

  // Vector SVG Generator
  function getCornerRadius(shape, size = 1024) {
    if (shape === 'squircle') return Math.round(size * 0.22);
    if (shape === 'rounded') return Math.round(size * 0.12);
    if (shape === 'circle') return Math.round(size * 0.5);
    return 0;
  }

  function getFacePaths(faceShape) {
    switch (faceShape) {
      case 'oval':
        return {
          headPath:
            'M 386 336 C 386 276, 440 264, 512 264 C 584 264, 638 276, 638 336 L 636 462 C 636 544, 578 614, 512 614 C 446 614, 388 544, 388 462 Z',
          chinY: 614,
        };
      case 'chiseled':
        return {
          headPath:
            'M 380 336 C 380 278, 434 268, 512 268 C 590 268, 644 278, 644 336 L 642 480 L 614 568 C 592 602, 554 614, 512 614 C 470 614, 432 602, 410 568 L 382 480 Z',
          chinY: 614,
        };
      case 'softRound':
        return {
          headPath:
            'M 374 348 C 374 282, 432 266, 512 266 C 592 266, 650 282, 650 348 C 652 468, 634 552, 574 592 C 546 610, 478 610, 450 592 C 390 552, 372 468, 374 348 Z',
          chinY: 605,
        };
      case 'roundedSquare':
      default:
        return {
          headPath:
            'M 380 340 C 380 284, 434 268, 512 268 C 590 268, 644 284, 644 340 L 644 470 C 644 548, 584 612, 512 612 C 440 612, 380 548, 380 470 Z',
          chinY: 612,
        };
    }
  }

  function renderBackHair(hairStyle, hairColor, ink, sw) {
    if (hairStyle === 'longwaves') {
      return `
        <path d="M 358 320 C 318 390, 310 540, 332 652 C 344 700, 396 710, 420 676 L 420 340 Z"
          fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        <path d="M 666 320 C 706 390, 714 540, 692 652 C 680 700, 628 710, 604 676 L 604 340 Z"
          fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
      `;
    }
    if (hairStyle === 'bob') {
      return `
        <path d="M 352 330 C 328 408, 326 518, 354 576 C 366 594, 404 594, 412 568 L 412 340 Z"
          fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        <path d="M 672 330 C 696 408, 698 518, 670 576 C 658 594, 620 594, 612 568 L 612 340 Z"
          fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
      `;
    }
    return '';
  }

  function renderFrontHair(hairStyle, hairColor, ink, sw) {
    switch (hairStyle) {
      case 'buzz':
        return `
          <path d="M 378 368 C 378 272, 434 236, 512 236 C 590 236, 646 272, 646 368
                   C 636 330, 602 302, 512 302 C 422 302, 388 330, 378 368 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        `;
      case 'sidepart':
        return `
          <path d="M 376 420 C 366 346, 372 246, 456 220 C 534 196, 626 226, 648 292
                   C 660 330, 656 382, 646 420 C 638 362, 624 318, 594 300
                   C 554 276, 488 294, 428 310 C 402 318, 386 356, 376 420 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
          <path d="M 454 226 C 464 252, 482 270, 512 280" fill="none" stroke="${ink}" stroke-width="${Math.max(6, sw - 5)}" stroke-linecap="round" />
        `;
      case 'spiky':
        return `
          <path d="M 378 422 C 366 358, 370 296, 388 260 L 378 232 L 420 242 L 434 198 L 474 226
                   L 510 186 L 542 224 L 584 196 L 598 242 L 638 228 L 628 264
                   C 650 298, 656 358, 646 422
                   C 636 356, 620 310, 588 302 C 546 292, 478 292, 436 302
                   C 404 310, 388 356, 378 422 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        `;
      case 'curly':
        return `
          <path d="M 376 426 C 350 388, 352 332, 372 300 C 360 264, 384 222, 426 218
                   C 444 188, 490 182, 514 202 C 542 180, 588 188, 602 220
                   C 644 222, 666 266, 652 302 C 674 334, 672 390, 646 426
                   C 638 366, 622 322, 588 310 C 540 294, 484 294, 436 310
                   C 402 322, 384 366, 376 426 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        `;
      case 'pompadour':
        return `
          <path d="M 378 424 C 366 354, 372 288, 396 248 C 424 188, 516 170, 594 198
                   C 654 220, 668 294, 646 424
                   C 636 356, 622 312, 594 298 C 544 274, 474 282, 432 304
                   C 404 318, 388 358, 378 424 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
          <path d="M 432 238 C 482 214, 548 214, 590 240" fill="none" stroke="${ink}" stroke-width="${Math.max(5, sw - 6)}" stroke-linecap="round" opacity="0.55" />
        `;
      case 'longwaves':
        return `
          <path d="M 374 422 C 364 334, 382 232, 474 212 C 538 198, 622 224, 646 300
                   C 656 336, 654 382, 648 422
                   C 634 352, 608 308, 558 296 C 504 284, 430 308, 398 346
                   C 384 364, 378 392, 374 422 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        `;
      case 'bob':
        return `
          <path d="M 374 422 C 366 336, 382 228, 512 214 C 642 228, 658 336, 648 422
                   C 636 358, 616 324, 578 320 L 446 320 C 408 324, 386 358, 374 422 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        `;
      case 'cowlick':
      default:
        return `
          <path d="M 378 424
                   C 368 358, 370 296, 396 254
                   L 382 236 L 408 242 L 404 214 L 430 232
                   C 456 218, 486 214, 514 214
                   C 588 214, 648 258, 652 332
                   C 654 366, 650 398, 644 424
                   C 634 356, 620 310, 594 302
                   C 548 294, 476 294, 430 302
                   C 404 310, 388 356, 378 424 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" />
        `;
    }
  }

  function renderEyebrows(style, color) {
    switch (style) {
      case 'arched':
        return `
          <path d="M 406 382 Q 444 354 480 374" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round" />
          <path d="M 544 374 Q 580 354 618 382" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round" />
        `;
      case 'straight':
        return `
          <path d="M 406 376 L 480 376" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round" />
          <path d="M 544 376 L 618 376" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round" />
        `;
      case 'relaxed':
        return `
          <path d="M 408 380 Q 444 370 478 378" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" />
          <path d="M 546 378 Q 580 370 616 380" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" />
        `;
      case 'raised':
        return `
          <path d="M 406 372 Q 444 352 480 368" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round" />
          <path d="M 544 376 Q 580 368 618 378" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round" />
        `;
      case 'thickRounded':
      default:
        return `
          <path d="M 408 378 Q 444 364 478 374" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round" />
          <path d="M 546 374 Q 580 364 616 378" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round" />
        `;
    }
  }

  function renderEyes(style, ink) {
    switch (style) {
      case 'happy':
        return `
          <path d="M 426 432 Q 445 412 464 432" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round" />
          <path d="M 560 432 Q 579 412 598 432" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round" />
        `;
      case 'wink':
        return `
          <ellipse cx="445" cy="428" rx="11" ry="14" fill="${ink}" />
          <path d="M 560 432 Q 579 414 598 432" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round" />
        `;
      case 'focused':
        return `
          <ellipse cx="445" cy="430" rx="12" ry="11" fill="${ink}" />
          <ellipse cx="579" cy="430" rx="12" ry="11" fill="${ink}" />
        `;
      case 'wide':
        return `
          <ellipse cx="445" cy="428" rx="13" ry="16" fill="${ink}" />
          <circle cx="449" cy="422" r="3.5" fill="#ffffff" />
          <ellipse cx="579" cy="428" rx="13" ry="16" fill="${ink}" />
          <circle cx="583" cy="422" r="3.5" fill="#ffffff" />
        `;
      case 'dots':
      default:
        return `
          <ellipse cx="445" cy="428" rx="11" ry="14" fill="${ink}" />
          <ellipse cx="579" cy="428" rx="11" ry="14" fill="${ink}" />
        `;
    }
  }

  function renderGlasses(style, color) {
    if (style === 'none') return '';
    switch (style) {
      case 'round':
        return `
          <g fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
            <line x1="364" y1="418" x2="394" y2="424" />
            <line x1="660" y1="418" x2="630" y2="424" />
            <circle cx="444" cy="430" r="50" fill="rgba(255,255,255,0.05)" />
            <circle cx="580" cy="430" r="50" fill="rgba(255,255,255,0.05)" />
            <path d="M 494 424 Q 512 414 530 424" />
          </g>
        `;
      case 'wayfarer':
        return `
          <g fill="none" stroke="${color}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round">
            <line x1="362" y1="406" x2="388" y2="412" stroke-width="12" />
            <line x1="662" y1="406" x2="636" y2="412" stroke-width="12" />
            <path d="M 386 394 L 496 396 C 496 446, 482 470, 442 470 C 400 470, 386 446, 386 394 Z" fill="rgba(255,255,255,0.04)" />
            <path d="M 528 396 L 638 394 C 638 446, 624 470, 582 470 C 542 470, 528 446, 528 396 Z" fill="rgba(255,255,255,0.04)" />
            <path d="M 496 404 L 528 404" />
          </g>
        `;
      case 'aviator':
        return `
          <g fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
            <line x1="364" y1="414" x2="388" y2="418" />
            <line x1="660" y1="414" x2="636" y2="418" />
            <path d="M 388 402 C 424 394, 474 398, 496 410 C 496 458, 468 480, 434 478 C 400 476, 386 446, 388 402 Z" fill="rgba(255,255,255,0.05)" />
            <path d="M 636 402 C 600 394, 550 398, 528 410 C 528 458, 556 480, 590 478 C 624 476, 638 446, 636 402 Z" fill="rgba(255,255,255,0.05)" />
            <line x1="484" y1="402" x2="540" y2="402" />
            <path d="M 496 414 Q 512 408 528 414" />
          </g>
        `;
      case 'rimless':
        return `
          <g fill="none" stroke="${color}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="364" y1="418" x2="390" y2="424" />
            <line x1="660" y1="418" x2="634" y2="424" />
            <rect x="390" y="396" width="106" height="70" rx="18" fill="rgba(255,255,255,0.06)" />
            <rect x="528" y="396" width="106" height="70" rx="18" fill="rgba(255,255,255,0.06)" />
            <path d="M 496 416 Q 512 408 528 416" />
          </g>
        `;
      case 'roundedSquare':
      default:
        return `
          <g fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 362 406 L 390 416" stroke-width="10" />
            <path d="M 662 406 L 634 416" stroke-width="10" />
            <rect x="389" y="394" width="107" height="76" rx="22" fill="rgba(255,255,255,0.04)" />
            <rect x="528" y="394" width="107" height="76" rx="22" fill="rgba(255,255,255,0.04)" />
            <path d="M 496 412 Q 512 404 528 412" />
          </g>
        `;
    }
  }

  function renderNose(style, ink) {
    switch (style) {
      case 'button':
        return `<path d="M 499 476 Q 512 488 525 476" fill="none" stroke="${ink}" stroke-width="9" stroke-linecap="round" />`;
      case 'angled':
        return `<path d="M 508 424 L 494 476 L 516 482" fill="none" stroke="${ink}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />`;
      case 'hook':
      default:
        return `<path d="M 497 434 C 492 452, 483 468, 484 478 C 485 488, 502 490, 514 486" fill="none" stroke="${ink}" stroke-width="9.5" stroke-linecap="round" />`;
    }
  }

  function renderMouth(style, ink) {
    switch (style) {
      case 'grin':
        return `
          <path d="M 452 514 Q 512 558 572 514 Z" fill="#ffffff" stroke="${ink}" stroke-width="9" stroke-linejoin="round" />
        `;
      case 'smirk':
        return `
          <path d="M 468 522 Q 516 534 562 508" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round" />
        `;
      case 'neutral':
        return `
          <path d="M 468 522 L 556 522" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round" />
        `;
      case 'openSmile':
        return `
          <path d="M 462 514 Q 512 524 562 514 C 556 552, 468 552, 462 514 Z" fill="#8b2d2d" stroke="${ink}" stroke-width="9" stroke-linejoin="round" />
          <path d="M 484 540 Q 512 532 540 540" fill="none" stroke="#e87b7b" stroke-width="8" stroke-linecap="round" />
        `;
      case 'smile':
      default:
        return `
          <path d="M 456 516 Q 512 540 568 516" fill="none" stroke="${ink}" stroke-width="10.5" stroke-linecap="round" />
        `;
    }
  }

  function renderBeard(style, hairColor, ink, sw) {
    switch (style) {
      case 'none':
        return '';
      case 'full':
        return `
          <path d="M 380 468 C 384 548, 438 614, 512 614 C 586 614, 640 548, 644 468
                   C 634 494, 616 510, 586 508 C 562 506, 548 494, 512 494
                   C 476 494, 462 506, 438 508 C 408 510, 390 494, 380 468 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="${Math.max(8, sw - 3)}" stroke-linejoin="round" />
        `;
      case 'mustache':
        return `
          <path d="M 454 504 C 468 486, 494 488, 512 496 C 530 488, 556 486, 570 504
                   C 554 510, 530 506, 512 502 C 494 506, 470 510, 454 504 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="6" stroke-linejoin="round" />
        `;
      case 'goatee':
        return `
          <path d="M 464 554 C 470 598, 492 614, 512 614 C 532 614, 554 598, 560 554
                   C 542 562, 482 562, 464 554 Z"
            fill="${hairColor}" stroke="${ink}" stroke-width="8" stroke-linejoin="round" />
        `;
      case 'stubble':
      default:
        return `
          <path d="M 434 584 L 443 595 L 452 585 L 461 598 L 470 587 L 479 601 L 489 589
                   L 498 602 L 508 590 L 516 602 L 526 590 L 535 601 L 544 589 L 554 598
                   L 563 586 L 572 595 L 590 584
                   C 568 608, 540 614, 512 614 C 484 614, 456 608, 434 584 Z"
            fill="${hairColor}" />
        `;
    }
  }

  function renderOutfitAndLimbs(stateObj) {
    const { skinColor, outfitStyle, outfitColor, outlineColor: ink, outlineWidth: sw } = stateObj;
    const shadowSkin = shadeColor(skinColor, 0.83, 6);
    const shirtTrim = shadeColor(outfitColor, 1.18, 2);

    // Arms + Neck base & shadows (same proportions as reference IMG_8599.jpeg)
    const armsAndNeck = `
      <defs>
        <clipPath id="clip-neck">
          <path d="M 440 586 L 584 586 L 584 712 L 440 712 Z" />
        </clipPath>
        <clipPath id="clip-arm-l">
          <path d="M 248 855 L 336 855 L 328 1030 L 236 1030 Z" />
        </clipPath>
        <clipPath id="clip-arm-r">
          <path d="M 688 855 L 776 855 L 788 1030 L 696 1030 Z" />
        </clipPath>
      </defs>

      <!-- Left & Right Lower Arms -->
      <path d="M 250 858 L 335 858 L 327 1030 L 236 1030 Z" fill="${skinColor}" />
      <path d="M 244 855 C 272 874, 308 876, 338 866 L 338 898 C 304 906, 270 902, 240 886 Z"
        fill="${shadowSkin}" clip-path="url(#clip-arm-l)" />
      <path d="M 250 858 L 236 1030 M 335 858 L 327 1030" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />

      <path d="M 689 858 L 774 858 L 788 1030 L 697 1030 Z" fill="${skinColor}" />
      <path d="M 686 866 C 716 876, 752 874, 780 855 L 784 886 C 754 902, 720 906, 686 898 Z"
        fill="${shadowSkin}" clip-path="url(#clip-arm-r)" />
      <path d="M 689 858 L 697 1030 M 774 858 L 788 1030" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />

      <!-- Neck -->
      <path d="M 442 586 L 582 586 L 582 708 L 442 708 Z" fill="${skinColor}" />
      <path d="M 438 592 C 472 624, 552 624, 586 592 L 586 644 C 546 664, 478 664, 438 644 Z"
        fill="${shadowSkin}" clip-path="url(#clip-neck)" />
      <path d="M 442 590 L 442 630 M 582 590 L 582 630" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
    `;

    let shirt = '';
    if (outfitStyle === 'crewneck') {
      shirt = `
        <path d="M 440 606 C 464 648, 560 648, 584 606
                 C 644 628, 712 652, 740 694 L 788 852
                 C 754 868, 712 870, 686 862 L 690 1030 L 334 1030 L 338 862
                 C 312 870, 270 868, 236 852 L 284 694
                 C 312 652, 380 628, 440 606 Z"
          fill="${outfitColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        <path d="M 432 612 C 462 666, 562 666, 592 612" fill="none" stroke="${ink}" stroke-width="${Math.max(8, sw - 2)}" stroke-linecap="round" />
        <line x1="338" y1="818" x2="334" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
        <line x1="686" y1="818" x2="690" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
      `;
    } else if (outfitStyle === 'hoodie') {
      shirt = `
        <path d="M 420 594 C 460 658, 564 658, 604 594
                 C 662 622, 714 652, 740 694 L 788 852
                 C 754 868, 712 870, 686 862 L 690 1030 L 334 1030 L 338 862
                 C 312 870, 270 868, 236 852 L 284 694
                 C 310 652, 362 622, 420 594 Z"
          fill="${outfitColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        <path d="M 412 598 C 430 676, 488 696, 512 696 C 536 696, 594 676, 612 598"
          fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
        <line x1="478" y1="686" x2="474" y2="790" stroke="${ink}" stroke-width="8" stroke-linecap="round" />
        <line x1="546" y1="686" x2="550" y2="790" stroke="${ink}" stroke-width="8" stroke-linecap="round" />
        <line x1="338" y1="818" x2="334" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
        <line x1="686" y1="818" x2="690" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
      `;
    } else if (outfitStyle === 'buttonup') {
      shirt = `
        <path d="M 438 602 L 512 690 L 586 602
                 C 646 626, 712 652, 740 694 L 788 852
                 C 754 868, 712 870, 686 862 L 690 1030 L 334 1030 L 338 862
                 C 312 870, 270 868, 236 852 L 284 694
                 C 312 652, 378 626, 438 602 Z"
          fill="${outfitColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        <path d="M 438 594 C 422 618, 418 648, 428 678 L 496 694 L 444 596 Z"
          fill="${shirtTrim}" stroke="${ink}" stroke-width="${Math.max(8, sw - 3)}" stroke-linejoin="round" />
        <path d="M 586 594 C 602 618, 606 648, 596 678 L 528 694 L 580 596 Z"
          fill="${shirtTrim}" stroke="${ink}" stroke-width="${Math.max(8, sw - 3)}" stroke-linejoin="round" />
        <line x1="512" y1="692" x2="512" y2="1030" stroke="${ink}" stroke-width="8" stroke-linecap="round" />
        <circle cx="512" cy="754" r="7" fill="${ink}" />
        <circle cx="512" cy="834" r="7" fill="${ink}" />
        <circle cx="512" cy="914" r="7" fill="${ink}" />
        <line x1="338" y1="818" x2="334" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
        <line x1="686" y1="818" x2="690" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
      `;
    } else if (outfitStyle === 'suit') {
      const tieColor = '#8b2635';
      shirt = `
        <path d="M 438 602 L 512 840 L 586 602
                 C 646 626, 712 652, 740 694 L 788 852
                 C 754 868, 712 870, 686 862 L 690 1030 L 334 1030 L 338 862
                 C 312 870, 270 868, 236 852 L 284 694
                 C 312 652, 378 626, 438 602 Z"
          fill="${outfitColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        <polygon points="442,602 582,602 512,835" fill="#f3f5f7" stroke="${ink}" stroke-width="${Math.max(8, sw - 3)}" stroke-linejoin="round" />
        <polygon points="496,650 528,650 522,684 534,798 512,835 490,798 502,684" fill="${tieColor}" stroke="${ink}" stroke-width="8" stroke-linejoin="round" />
        <path d="M 438 602 L 402 688 L 444 720 L 424 756 L 512 840" fill="none" stroke="${ink}" stroke-width="${Math.max(8, sw - 2)}" stroke-linejoin="round" />
        <path d="M 586 602 L 622 688 L 580 720 L 600 756 L 512 840" fill="none" stroke="${ink}" stroke-width="${Math.max(8, sw - 2)}" stroke-linejoin="round" />
        <line x1="338" y1="818" x2="334" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
        <line x1="686" y1="818" x2="690" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
      `;
    } else {
      // Polo Shirt matching reference IMG_8599.jpeg
      shirt = `
        <path d="M 438 602 L 512 694 L 586 602
                 C 648 624, 712 650, 740 694 L 788 850
                 C 754 866, 712 868, 686 858 L 690 1030 L 334 1030 L 338 858
                 C 312 868, 270 866, 236 850 L 284 694
                 C 312 650, 376 624, 438 602 Z"
          fill="${outfitColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
        <!-- Sleeve Cuff Bands -->
        <path d="M 244 834 C 274 848, 308 850, 338 842" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round" />
        <path d="M 780 834 C 750 848, 716 850, 686 842" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round" />
        <!-- Side Torso Seam Lines -->
        <line x1="338" y1="812" x2="334" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
        <line x1="686" y1="812" x2="690" y2="1030" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" />
        <!-- Placket Box -->
        <rect x="490" y="672" width="36" height="134" rx="8" fill="${shirtTrim}" stroke="${ink}" stroke-width="7" />
        <!-- Left & Right Polo Collar Flaps -->
        <path d="M 438 590 C 414 612, 410 644, 422 678 L 494 698 C 482 666, 464 624, 444 590 Z"
          fill="${shirtTrim}" stroke="${ink}" stroke-width="${Math.max(8, sw - 3)}" stroke-linejoin="round" />
        <path d="M 586 590 C 610 612, 614 644, 602 678 L 530 698 C 542 666, 560 624, 580 590 Z"
          fill="${shirtTrim}" stroke="${ink}" stroke-width="${Math.max(8, sw - 3)}" stroke-linejoin="round" />
      `;
    }

    return armsAndNeck + shirt;
  }

  function renderBackgroundSvgLayer(stateObj, idSuffix = 'main') {
    const r = getCornerRadius(stateObj.iconShape, 1024);
    const rxAttr = r > 0 ? `rx="${r}" ry="${r}"` : '';

    if (stateObj.bgType === 'transparent') {
      return { defs: '', bg: '' };
    }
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
    const r = getCornerRadius(stateObj.iconShape, 1024);
    const rxAttr = r > 0 ? `rx="${r}" ry="${r}"` : '';
    const clipId = `iconShapeClip_${idSuffix}`;
    const { defs: bgDefs, bg: bgRect } = renderBackgroundSvgLayer(stateObj, idSuffix);
    const { headPath } = getFacePaths(stateObj.faceShape);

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
          ${renderBackHair(stateObj.hairStyle, stateObj.hairColor, ink, sw)}
          ${renderOutfitAndLimbs(stateObj)}

          <!-- Ears -->
          <path d="M 384 422 C 344 416, 336 456, 348 486 C 356 504, 376 512, 390 500 Z"
            fill="${stateObj.skinColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
          <path d="M 368 446 C 356 446, 356 480, 368 482"
            fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round" />

          <path d="M 640 422 C 680 416, 688 456, 676 486 C 668 504, 648 512, 634 500 Z"
            fill="${stateObj.skinColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />
          <path d="M 656 446 C 668 446, 668 480, 656 482"
            fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round" />

          <!-- Head Base -->
          <path d="${headPath}" fill="${stateObj.skinColor}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" />

          <!-- Facial Hair -->
          ${renderBeard(stateObj.beardStyle, stateObj.hairColor, ink, sw)}

          <!-- Features -->
          ${renderEyebrows(stateObj.eyebrowStyle, '#4b4341')}
          ${renderEyes(stateObj.eyeStyle, ink)}
          ${renderNose(stateObj.noseStyle, ink)}
          ${renderMouth(stateObj.mouthStyle, ink)}

          <!-- Front Hair -->
          ${renderFrontHair(stateObj.hairStyle, stateObj.hairColor, ink, sw)}

          <!-- Eyeglasses -->
          ${renderGlasses(stateObj.glassesStyle, stateObj.glassesColor)}
        </g>
      </g>
    </svg>`;
  }

  // Photo Analyzer
  function analyzeUploadedPhoto(img) {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    // Center-crop square fit
    const minDim = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
    const sx = ((img.naturalWidth || img.width) - minDim) / 2;
    const sy = ((img.naturalHeight || img.height) - minDim) / 2;
    ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);

    const data = ctx.getImageData(0, 0, size, size).data;
    const getPx = (x, y) => {
      const ix = clamp(Math.round(x), 0, size - 1);
      const iy = clamp(Math.round(y), 0, size - 1);
      const idx = (iy * size + ix) * 4;
      return { r: data[idx], g: data[idx + 1], b: data[idx + 2], a: data[idx + 3] };
    };
    const luma = (c) => 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;

    // 1. Sample 4 corners to detect solid background
    const corners = [getPx(6, 6), getPx(size - 7, 6), getPx(6, size - 7), getPx(size - 7, size - 7)];
    const cornerAvg = {
      r: Math.round(corners.reduce((a, c) => a + c.r, 0) / 4),
      g: Math.round(corners.reduce((a, c) => a + c.g, 0) / 4),
      b: Math.round(corners.reduce((a, c) => a + c.b, 0) / 4),
    };
    const bgUniform = corners.every((c) => colorDistance(c, cornerAvg) < 35);

    // 2. Find subject bounding box if uniform background exists
    let minX = 0, maxX = size - 1, minY = 0, maxY = size - 1;
    if (bgUniform) {
      minX = size;
      maxX = 0;
      minY = size;
      maxY = 0;
      for (let y = 0; y < size; y += 2) {
        for (let x = 0; x < size; x += 2) {
          const p = getPx(x, y);
          if (colorDistance(p, cornerAvg) > 32) {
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

    // Helper for median color in region
    function sampleZone(rx0, ry0, rx1, ry1, filterFn, skipBgFilter = false) {
      const samples = [];
      for (let ry = ry0; ry <= ry1; ry += 0.025) {
        for (let rx = rx0; rx <= rx1; rx += 0.025) {
          const p = relPx(rx, ry);
          if (skipBgFilter || !bgUniform || colorDistance(p, cornerAvg) > 28) {
            if (!filterFn || filterFn(p)) {
              samples.push(p);
            }
          }
        }
      }
      if (!samples.length) return null;
      const rs = samples.map((s) => s.r).sort((a, b) => a - b);
      const gs = samples.map((s) => s.g).sort((a, b) => a - b);
      const bs = samples.map((s) => s.b).sort((a, b) => a - b);
      const mid = Math.floor(samples.length / 2);
      return { r: rs[mid], g: gs[mid], b: bs[mid], count: samples.length };
    }

    // 3. Skin tone (mid-cheek & lower-forehead bands, preferring warm skin tones)
    const isWarmSkin = (p) => luma(p) > 78 && luma(p) < 248 && p.r >= p.g - 6 && p.r >= p.b;
    const leftCheek = sampleZone(0.37, 0.31, 0.45, 0.42, isWarmSkin, true);
    const rightCheek = sampleZone(0.55, 0.31, 0.63, 0.42, isWarmSkin, true);
    const forehead = sampleZone(0.41, 0.19, 0.59, 0.25, isWarmSkin, true);
    const skinCandidates = [leftCheek, rightCheek, forehead].filter(Boolean);
    let skinSample = null;
    if (skinCandidates.length) {
      // Pick the brightest warm skin candidate to avoid hair/glasses tint
      skinCandidates.sort((a, b) => luma(b) - luma(a));
      skinSample = skinCandidates[0];
    }
    const detectedSkinHex = skinSample ? rgbToHex(skinSample.r, skinSample.g, skinSample.b) : REFERENCE_DEFAULTS.skinColor;
    const skinLum = skinSample ? luma(skinSample) : 185;

    // 4. Hair color (top crown region)
    const hairSample = sampleZone(0.35, 0.02, 0.65, 0.11, (p) => {
      if (!skinSample) return true;
      return colorDistance(p, skinSample) > 26;
    });
    const detectedHairHex = hairSample ? rgbToHex(hairSample.r, hairSample.g, hairSample.b) : REFERENCE_DEFAULTS.hairColor;

    // 5. Hair silhouette length (check side edges beside jaw/neck at ry=0.35..0.54)
    let sideHairHits = 0;
    for (let ry = 0.36; ry <= 0.52; ry += 0.04) {
      for (const rx of [0.22, 0.27, 0.73, 0.78]) {
        const sp = relPx(rx, ry);
        if (hairSample && colorDistance(sp, hairSample) < 52) {
          sideHairHits++;
          break;
        }
      }
    }
    let detectedHairStyle = 'cowlick';
    if (!hairSample || (skinSample && colorDistance(hairSample, skinSample) < 25)) {
      detectedHairStyle = 'buzz';
    } else if (sideHairHits >= 3) {
      detectedHairStyle = 'longwaves';
    }

    // 6. Glasses detection (check bridge band x=0.47..0.53, y=0.22..0.33 and outer rim)
    let bridgeContrastHits = 0;
    const glassesPixels = [];
    for (let ry = 0.23; ry <= 0.32; ry += 0.012) {
      for (const rx of [0.49, 0.50, 0.51]) {
        const p = relPx(rx, ry);
        if (skinSample && colorDistance(p, skinSample) > 45) {
          if (!hairSample || colorDistance(p, hairSample) > 18 || luma(p) > 45) {
            bridgeContrastHits++;
            glassesPixels.push(p);
          }
        }
      }
    }
    const hasGlasses = bridgeContrastHits >= 2;
    let detectedGlassesColor = REFERENCE_DEFAULTS.glassesColor;
    if (glassesPixels.length) {
      const gAvg = {
        r: Math.round(glassesPixels.reduce((a, c) => a + c.r, 0) / glassesPixels.length),
        g: Math.round(glassesPixels.reduce((a, c) => a + c.g, 0) / glassesPixels.length),
        b: Math.round(glassesPixels.reduce((a, c) => a + c.b, 0) / glassesPixels.length),
      };
      detectedGlassesColor = rgbToHex(gAvg.r, gAvg.g, gAvg.b);
    }

    // 7. Facial hair / Chin stubble detection (y=0.45..0.52, x=0.42..0.58)
    let darkChinCount = 0;
    let totalChinCount = 0;
    for (let ry = 0.45; ry <= 0.52; ry += 0.012) {
      for (let rx = 0.42; rx <= 0.58; rx += 0.025) {
        const p = relPx(rx, ry);
        totalChinCount++;
        if (luma(p) < skinLum - 45) darkChinCount++;
      }
    }
    const chinRatio = totalChinCount ? darkChinCount / totalChinCount : 0;
    const detectedBeardStyle = chinRatio > 0.35 ? 'full' : chinRatio > 0.09 ? 'stubble' : 'none';

    // 8. Outfit color & collar type (y=0.72..0.90, x=0.36..0.64)
    const shirtSample = sampleZone(0.36, 0.72, 0.64, 0.90, (p) => {
      if (!skinSample) return true;
      return colorDistance(p, skinSample) > 25;
    });
    const detectedOutfitHex = shirtSample ? rgbToHex(shirtSample.r, shirtSample.g, shirtSample.b) : REFERENCE_DEFAULTS.outfitColor;

    // Check V-neck skin opening at y=0.55..0.62
    let neckVHits = 0;
    if (skinSample) {
      for (let ry = 0.55; ry <= 0.62; ry += 0.015) {
        if (colorDistance(relPx(0.5, ry), skinSample) < 55) neckVHits++;
      }
    }
    const detectedOutfitStyle = neckVHits >= 2 ? 'polo' : 'crewneck';

    return {
      bgUniform,
      detectedBgHex: bgUniform ? rgbToHex(cornerAvg.r, cornerAvg.g, cornerAvg.b) : null,
      skinColor: detectedSkinHex,
      hairColor: detectedHairHex,
      hairStyle: detectedHairStyle,
      glassesStyle: hasGlasses ? 'roundedSquare' : 'none',
      glassesColor: detectedGlassesColor,
      beardStyle: detectedBeardStyle,
      outfitStyle: detectedOutfitStyle,
      outfitColor: detectedOutfitHex,
    };
  }

  function applyPhotoAnalysis(analysis, includeBackground = false) {
    if (!analysis) return;
    state.skinColor = analysis.skinColor;
    state.hairColor = analysis.hairColor;
    state.hairStyle = analysis.hairStyle;
    state.glassesStyle = analysis.glassesStyle;
    state.glassesColor = analysis.glassesColor;
    state.beardStyle = analysis.beardStyle;
    state.outfitStyle = analysis.outfitStyle;
    state.outfitColor = analysis.outfitColor;
    if (includeBackground && analysis.bgUniform && analysis.detectedBgHex) {
      setSolidBgColor(analysis.detectedBgHex);
    }
    renderAnalysisChips(analysis);
    syncControlsToState();
    renderActiveOutput();
  }

  function renderAnalysisChips(analysis) {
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

    const traits = [
      analysis.glassesStyle !== 'none' ? 'Glasses detected' : 'No glasses',
      analysis.beardStyle === 'full'
        ? 'Full beard'
        : analysis.beardStyle === 'stubble'
        ? 'Chin stubble'
        : 'Clean shaven',
      analysis.outfitStyle === 'polo' ? 'Collar shirt' : 'Crewneck',
    ];
    el.analysisSummaryText.textContent = traits.join(' · ');
  }

  // Direct Photo Cutout & Vectorizer (Canvas)
  function renderPhotoCutoutCanvas() {
    const canvas = el.cutoutCanvas;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const W = 1024;
    const H = 1024;
    ctx.clearRect(0, 0, W, H);

    if (!state.sourceImage) return;

    // 1. Draw custom background
    ctx.save();
    const cornerR = getCornerRadius(state.iconShape, W);
    if (cornerR > 0) {
      ctx.beginPath();
      ctx.roundRect(0, 0, W, H, cornerR);
      ctx.clip();
    }

    if (state.bgType === 'solid') {
      ctx.fillStyle = state.bgColor;
      ctx.fillRect(0, 0, W, H);
    } else if (state.bgType === 'gradient') {
      const rad = (state.gradAngle * Math.PI) / 180;
      const cx = W / 2;
      const cy = H / 2;
      const dx = Math.cos(rad) * (W / 2);
      const dy = Math.sin(rad) * (H / 2);
      const grad = ctx.createLinearGradient(cx - dx, cy - dy, cx + dx, cy + dy);
      grad.addColorStop(0, state.gradColor1);
      grad.addColorStop(1, state.gradColor2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    // 2. Process foreground image on an offscreen 512x512 working buffer for instant responsiveness
    const workSize = 512;
    const off = document.createElement('canvas');
    off.width = workSize;
    off.height = workSize;
    const octx = off.getContext('2d', { willReadFrequently: true });

    const img = state.sourceImage;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const minDim = Math.min(iw, ih);
    const sx = (iw - minDim) / 2;
    const sy = (ih - minDim) / 2;
    octx.drawImage(img, sx, sy, minDim, minDim, 0, 0, workSize, workSize);

    const imgData = octx.getImageData(0, 0, workSize, workSize);
    const px = imgData.data;

    // Optional Cel-Shade Vectorizer Filter (color quantization + ink edge overlay)
    if (state.cutoutVectorize) {
      const levels = state.cutoutPosterLevels;
      const step = 255 / (levels - 1);
      const inkWeight = state.cutoutInkStrength / 100;
      const origCopy = new Uint8ClampedArray(px);
      const lumaAt = (x, y) => {
        const cx = clamp(x, 0, workSize - 1);
        const cy = clamp(y, 0, workSize - 1);
        const i = (cy * workSize + cx) * 4;
        return 0.299 * origCopy[i] + 0.587 * origCopy[i + 1] + 0.114 * origCopy[i + 2];
      };

      for (let y = 0; y < workSize; y++) {
        for (let x = 0; x < workSize; x++) {
          const i = (y * workSize + x) * 4;
          // Quantize to flat color bands
          let r = Math.round(origCopy[i] / step) * step;
          let g = Math.round(origCopy[i + 1] / step) * step;
          let b = Math.round(origCopy[i + 2] / step) * step;

          // Sobel gradient for bold ink outlines
          const gx =
            -lumaAt(x - 1, y - 1) + lumaAt(x + 1, y - 1) -
            2 * lumaAt(x - 1, y) + 2 * lumaAt(x + 1, y) -
            lumaAt(x - 1, y + 1) + lumaAt(x + 1, y + 1);
          const gy =
            -lumaAt(x - 1, y - 1) - 2 * lumaAt(x, y - 1) - lumaAt(x + 1, y - 1) +
            lumaAt(x - 1, y + 1) + 2 * lumaAt(x, y + 1) + lumaAt(x + 1, y + 1);
          const mag = Math.sqrt(gx * gx + gy * gy);

          if (mag > 125 - inkWeight * 65) {
            const darken = Math.max(0.08, 1 - inkWeight * 0.92);
            r = Math.round(r * darken);
            g = Math.round(g * darken);
            b = Math.round(b * darken);
          }

          px[i] = r;
          px[i + 1] = g;
          px[i + 2] = b;
        }
      }
    }

    // Background removal via border-seeded flood fill + edge fringe clean
    if (state.cutoutRemoveBg) {
      const total = workSize * workSize;
      const visited = new Uint8Array(total);
      const bgMask = new Uint8Array(total);
      const tol = state.cutoutTolerance * 1.45;

      // Seed color from top-left & top-right corners (using original unmodified pixels if vectorized)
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
        const dr = px[p4] - seedR;
        const dg = px[p4 + 1] - seedG;
        const db = px[p4 + 2] - seedB;
        const dist = Math.sqrt(dr * dr + dg * dg + db * db);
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

      // Edge de-spill & feather clean so original background color fringe disappears cleanly
      const feather = state.cutoutFeather;
      if (feather > 0) {
        const alphaCopy = new Uint8ClampedArray(total);
        for (let i = 0; i < total; i++) alphaCopy[i] = px[i * 4 + 3];

        for (let y = 1; y < workSize - 1; y++) {
          for (let x = 1; x < workSize - 1; x++) {
            const idx = y * workSize + x;
            if (bgMask[idx]) continue;

            // Check distance to nearest bg pixel within 2px
            let nearBg = false;
            for (let dy = -2; dy <= 2 && !nearBg; dy++) {
              for (let dx = -2; dx <= 2; dx++) {
                const nIdx = clamp(y + dy, 0, workSize - 1) * workSize + clamp(x + dx, 0, workSize - 1);
                if (bgMask[nIdx]) {
                  nearBg = true;
                  break;
                }
              }
            }

            if (nearBg) {
              const p4 = idx * 4;
              const dr = px[p4] - seedR;
              const dg = px[p4 + 1] - seedG;
              const db = px[p4 + 2] - seedB;
              const dist = Math.sqrt(dr * dr + dg * dg + db * db);
              if (dist < tol * (1 + feather * 0.14)) {
                const factor = clamp((dist - tol * 0.85) / (tol * 0.65), 0, 1);
                px[p4 + 3] = Math.round(alphaCopy[idx] * factor);
              }
            }
          }
        }
      }
    }

    octx.putImageData(imgData, 0, 0);

    // Draw scaled subject onto main 1024x1024 canvas
    const scale = state.avatarScale / 100;
    const drawW = W * scale;
    const drawH = H * scale;
    const drawX = (W - drawW) / 2;
    const drawY = H - drawH;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(off, drawX, drawY, drawW, drawH);

    ctx.restore();
  }

  // Rendering & UI Sync
  function renderActiveOutput() {
    const svgString = renderVectorSVG(state, 'main');
    el.previewSvgBox.innerHTML = svgString;

    // Update brand icon preview
    el.brandLogoIcon.innerHTML = renderVectorSVG(
      { ...REFERENCE_DEFAULTS, bgColor: state.bgType === 'solid' ? state.bgColor : '#0e797f' },
      'brand'
    );

    if (state.renderMode === 'cutout') {
      el.previewSvgBox.classList.add('hidden');
      el.previewCanvasBox.classList.remove('hidden');
      el.vectorCustomizerPanel.classList.add('hidden');
      el.cutoutControlsPanel.classList.remove('hidden');
      el.stageModeLabel.textContent = 'Photo Cutout & Vectorize (1024×1024)';
      renderPhotoCutoutCanvas();
    } else {
      el.previewCanvasBox.classList.add('hidden');
      el.previewSvgBox.classList.remove('hidden');
      el.cutoutControlsPanel.classList.add('hidden');
      el.vectorCustomizerPanel.classList.remove('hidden');
      el.stageModeLabel.textContent = 'Live Vector SVG (1024×1024)';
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
    // Render mode buttons
    el.modeVectorBtn.classList.toggle('active', state.renderMode === 'vector');
    el.modeVectorBtn.setAttribute('aria-selected', state.renderMode === 'vector');
    el.modeCutoutBtn.classList.toggle('active', state.renderMode === 'cutout');
    el.modeCutoutBtn.setAttribute('aria-selected', state.renderMode === 'cutout');

    // Background tabs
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

    // Shape pills
    el.shapePills.querySelectorAll('.shape-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.shape === state.iconShape);
    });

    // Option grids
    Object.keys(OPTION_CATALOG).forEach((key) => {
      const container = document.getElementById(key.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()) + '-grid');
      if (!container) return;
      container.querySelectorAll('.option-card').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.value === state[key]);
      });
    });

    // Mini swatch bars
    syncMiniColorBar('hair-color-bar', state.hairColor);
    syncMiniColorBar('skin-color-bar', state.skinColor);
    syncMiniColorBar('glasses-color-bar', state.glassesColor);
    syncMiniColorBar('outfit-color-bar', state.outfitColor);

    // Sliders
    el.outlineWidthSlider.value = state.outlineWidth;
    el.outlineWidthVal.textContent = `${state.outlineWidth}px`;
    el.avatarScaleSlider.value = state.avatarScale;
    el.avatarScaleVal.textContent = `${state.avatarScale}%`;
    el.cutoutRemoveBgToggle.checked = state.cutoutRemoveBg;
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

  // UI Builders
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
        .map(
          (item) =>
            `<button class="option-card" type="button" data-value="${item.id}">${item.label}</button>`
        )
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

  // Procedural Sample Portrait Data URIs + Reference Image
  function createProceduralSampleUri(opts) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = opts.bg;
    ctx.fillRect(0, 0, 512, 512);

    // Shirt
    ctx.fillStyle = opts.shirt;
    ctx.beginPath();
    ctx.moveTo(120, 512);
    ctx.lineTo(155, 340);
    ctx.quadraticCurveTo(256, 300, 357, 340);
    ctx.lineTo(392, 512);
    ctx.closePath();
    ctx.fill();

    // Neck & Head
    ctx.fillStyle = opts.skin;
    ctx.fillRect(216, 265, 80, 70);
    ctx.beginPath();
    ctx.ellipse(256, 210, 74, 92, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = opts.hair;
    ctx.beginPath();
    ctx.arc(256, 156, 76, Math.PI * 0.96, Math.PI * 2.04);
    ctx.fill();
    if (opts.longHair) {
      ctx.fillRect(164, 156, 30, 185);
      ctx.fillRect(318, 156, 30, 185);
    }

    // Glasses
    if (opts.glasses) {
      ctx.strokeStyle = opts.glasses;
      ctx.lineWidth = 8;
      ctx.strokeRect(195, 185, 48, 36);
      ctx.strokeRect(269, 185, 48, 36);
      ctx.beginPath();
      ctx.moveTo(243, 198);
      ctx.lineTo(269, 198);
      ctx.stroke();
    }

    // Beard
    if (opts.beard) {
      ctx.fillStyle = opts.hair;
      ctx.beginPath();
      ctx.arc(256, 232, 66, 0.15, Math.PI - 0.15);
      ctx.fill();
    }

    // Eyes & Mouth
    ctx.fillStyle = '#1d1f20';
    ctx.beginPath();
    ctx.arc(220, 202, 5.5, 0, Math.PI * 2);
    ctx.arc(292, 202, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#632c24';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(256, 244, 24, 0.2, Math.PI - 0.2);
    ctx.stroke();

    return c.toDataURL('image/png');
  }

  function loadSourceImageFromUrl(url, displayName, isReference = false) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      state.sourceImage = img;
      state.activeSourceUrl = url;
      state.activeSourceName = displayName;
      el.sourceThumbImg.src = url;
      el.compareSourceImg.src = url;
      el.sourceThumbName.textContent = displayName;

      if (isReference) {
        // Exact tuned reference vector match + populate detected chips
        Object.assign(state, {
          ...REFERENCE_DEFAULTS,
          renderMode: state.renderMode,
          bgType: state.bgType,
          bgColor: state.bgColor,
          iconShape: state.iconShape,
        });
        const analysis = analyzeUploadedPhoto(img);
        state.lastAnalysis = analysis;
        renderAnalysisChips({
          skinColor: REFERENCE_DEFAULTS.skinColor,
          hairColor: REFERENCE_DEFAULTS.hairColor,
          outfitColor: REFERENCE_DEFAULTS.outfitColor,
          glassesStyle: REFERENCE_DEFAULTS.glassesStyle,
          glassesColor: REFERENCE_DEFAULTS.glassesColor,
          beardStyle: REFERENCE_DEFAULTS.beardStyle,
          outfitStyle: REFERENCE_DEFAULTS.outfitStyle,
        });
        syncControlsToState();
        renderActiveOutput();
      } else {
        const analysis = analyzeUploadedPhoto(img);
        state.lastAnalysis = analysis;
        applyPhotoAnalysis(analysis, false);
        showToast(`Vectorized "${displayName}" — customize background or traits anytime`);
      }
    };
    img.onerror = () => {
      showToast('Could not read the selected image file.');
    };
    img.src = url;
  }

  function setupSamplesBar() {
    const refUri = window.REFERENCE_AVATAR_DATA_URI || './assets/reference-avatar.jpeg';
    const samples = [
      { id: 'ref', label: 'IMG_8599 (Ref)', url: refUri, isRef: true },
      {
        id: 'tan',
        label: 'Tan Portrait',
        url: createProceduralSampleUri({
          bg: '#d9d4cc',
          skin: '#d98b5f',
          hair: '#3d2b1f',
          shirt: '#1f3a52',
          glasses: null,
          beard: false,
        }),
      },
      {
        id: 'long',
        label: 'Long Hair + Glasses',
        url: createProceduralSampleUri({
          bg: '#e8d8c8',
          skin: '#ffe0cc',
          hair: '#8f3a29',
          shirt: '#0e797f',
          glasses: '#2a5c6a',
          longHair: true,
        }),
      },
      {
        id: 'beard',
        label: 'Bearded Studio',
        url: createProceduralSampleUri({
          bg: '#3d5a80',
          skin: '#b56a43',
          hair: '#232524',
          shirt: '#2f5233',
          glasses: '#534e4a',
          beard: true,
        }),
      },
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

    // Load Reference Image on startup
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
    state.hairStyle = pick(OPTION_CATALOG.hairStyle).id;
    state.hairColor = pick(HAIR_SWATCHES);
    state.faceShape = pick(OPTION_CATALOG.faceShape).id;
    state.skinColor = pick(SKIN_SWATCHES);
    state.glassesStyle = pick(OPTION_CATALOG.glassesStyle).id;
    state.glassesColor = pick(GLASSES_SWATCHES);
    state.eyebrowStyle = pick(OPTION_CATALOG.eyebrowStyle).id;
    state.eyeStyle = pick(OPTION_CATALOG.eyeStyle).id;
    state.beardStyle = pick(OPTION_CATALOG.beardStyle).id;
    state.mouthStyle = pick(OPTION_CATALOG.mouthStyle).id;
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

    // Shape selector
    el.shapePills.addEventListener('click', (e) => {
      const pill = e.target.closest('.shape-pill');
      if (!pill) return;
      state.iconShape = pill.dataset.shape;
      syncControlsToState();
      renderActiveOutput();
    });

    // Background tabs & pickers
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

    // Feature Tabs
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

    // Vector sliders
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

    // Cutout controls
    el.cutoutRemoveBgToggle.addEventListener('change', (e) => {
      state.cutoutRemoveBg = e.target.checked;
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

    // File upload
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

    el.reapplyAnalysisBtn.addEventListener('click', () => {
      if (state.sourceImage) {
        const analysis = analyzeUploadedPhoto(state.sourceImage);
        state.lastAnalysis = analysis;
        applyPhotoAnalysis(analysis, false);
        showToast('Re-applied extracted photo traits');
      }
    });

    // Webcam
    el.webcamOpenBtn.addEventListener('click', openWebcam);
    el.webcamCancelBtn.addEventListener('click', closeWebcam);
    el.webcamCaptureBtn.addEventListener('click', captureWebcam);

    // Export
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
    setupSamplesBar();
  }

  init();
})();
