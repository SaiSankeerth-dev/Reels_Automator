import * as THREE from '../lib/three.module.min.js';

/**
 * 3D Studio Stage Engine — "Maybe You're The Robot" (Project 06)
 * Three.js Procedural Cinematic Studio with Tariq Vance & Claude Mascot
 */

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(min, max, value) {
  const x = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return x * x * (3 - 2 * x);
}

// Procedural Brick Texture for Studio Back Wall
function createBrickTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 512, 512);

  const rowHeight = 32;
  const brickWidth = 64;
  const rng = mulberry32(42);

  for (let y = 0; y < 512; y += rowHeight) {
    const isShifted = (y / rowHeight) % 2 === 1;
    const xStart = isShifted ? -brickWidth / 2 : 0;
    for (let x = xStart; x < 512 + brickWidth; x += brickWidth) {
      const tone = 28 + Math.floor(rng() * 18);
      ctx.fillStyle = `rgb(${tone}, ${tone + 4}, ${tone + 14})`;
      ctx.fillRect(x + 2, y + 2, brickWidth - 4, rowHeight - 4);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

// Procedural Screen Code Texture for Laptop
function createLaptopScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0a0f1d';
  ctx.fillRect(0, 0, 512, 320);

  // Editor Sidebar
  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 0, 120, 320);
  ctx.fillStyle = '#1f2937';
  ctx.fillRect(0, 0, 512, 28);
  const colors = ['#38bdf8', '#34d399', '#fbbf24', '#f472b6', '#94a3b8'];
  const rng = mulberry32(777);
  for (let i = 0; i < 15; i++) {
    ctx.fillStyle = '#374151';
    ctx.fillRect(14, 44 + i * 17, 52 + rng() * 30, 6);
    const x0 = 140 + (i % 3) * 16;
    ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
    ctx.fillRect(x0, 42 + i * 17, 70 + rng() * 120, 8);
    if (rng() > 0.4) {
      ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
      ctx.fillRect(x0 + 150, 42 + i * 17, 45 + rng() * 80, 8);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// -------------------------------------------------------------
// 1. TARIQ VANCE (DEVELOPER)
// -------------------------------------------------------------
function buildTariq() {
  const root = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xc68b59,
    roughness: 0.68,
    metalness: 0.02,
    flatShading: true,
  });
  const beanieMat = new THREE.MeshStandardMaterial({
    color: 0x1d707a,
    roughness: 0.82,
    metalness: 0.05,
    flatShading: true,
  });
  const beanieTrimMat = new THREE.MeshStandardMaterial({
    color: 0x238b99,
    roughness: 0.85,
    flatShading: true,
  });
  const jacketMat = new THREE.MeshStandardMaterial({
    color: 0x21324b,
    roughness: 0.72,
    metalness: 0.08,
    flatShading: true,
  });
  const shirtMat = new THREE.MeshStandardMaterial({
    color: 0xe8ecef,
    roughness: 0.65,
    flatShading: true,
  });
  const glassesMat = new THREE.MeshStandardMaterial({
    color: 0xe5b53b,
    metalness: 0.85,
    roughness: 0.25,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x2a1d17,
    roughness: 0.85,
    flatShading: true,
  });
  const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x111625 });

  // Torso & Jacket
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.70, 0.32), jacketMat);
  torso.position.set(0, 0.72, 0);
  torso.castShadow = true;
  root.add(torso);

  const shirtV = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.62, 0.04), shirtMat);
  shirtV.position.set(0, 0.72, 0.15);
  root.add(shirtV);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.16, 6), skinMat);
  neck.position.set(0, 1.10, 0);
  root.add(neck);

  // Head Assembly
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.28, 0.04);

  const headMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 1), skinMat);
  headMesh.scale.set(1.0, 1.15, 1.05);
  headMesh.castShadow = true;
  headGroup.add(headMesh);

  // Hair curls under beanie
  const rng = mulberry32(101);
  for (let i = 0; i < 7; i++) {
    const curl = new THREE.Mesh(new THREE.DodecahedronGeometry(0.045, 0), hairMat);
    const angle = -0.7 + i * 0.24;
    curl.position.set(Math.sin(angle) * 0.22, 0.12, Math.cos(angle) * 0.22);
    headGroup.add(curl);
  }

  // Beanie
  const beanie = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.58), beanieMat);
  beanie.position.set(0, 0.13, -0.01);
  beanie.scale.set(1.02, 1.12, 1.06);
  headGroup.add(beanie);

  const beanieTrim = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.038, 6, 12), beanieTrimMat);
  beanieTrim.position.set(0, 0.10, -0.01);
  beanieTrim.rotation.x = Math.PI / 2;
  headGroup.add(beanieTrim);

  // Glasses & Eyes
  const eyeLeft = new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 8), eyeWhiteMat);
  eyeLeft.position.set(-0.105, 0.02, 0.22);
  headGroup.add(eyeLeft);

  const pupilLeft = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), pupilMat);
  pupilLeft.position.set(-0.105, 0.02, 0.252);
  headGroup.add(pupilLeft);

  const rimLeft = new THREE.Mesh(new THREE.TorusGeometry(0.070, 0.010, 6, 16), glassesMat);
  rimLeft.position.set(-0.105, 0.02, 0.245);
  headGroup.add(rimLeft);

  const eyeRight = new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 8), eyeWhiteMat);
  eyeRight.position.set(0.105, 0.02, 0.22);
  headGroup.add(eyeRight);

  const pupilRight = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), pupilMat);
  pupilRight.position.set(0.105, 0.02, 0.252);
  headGroup.add(pupilRight);

  const rimRight = new THREE.Mesh(new THREE.TorusGeometry(0.070, 0.010, 6, 16), glassesMat);
  rimRight.position.set(0.105, 0.02, 0.245);
  headGroup.add(rimRight);

  const bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.08, 5), glassesMat);
  bridge.rotation.z = Math.PI / 2;
  bridge.position.set(0, 0.03, 0.255);
  headGroup.add(bridge);

  // Subtle Natural Stylized Mouth Group
  const mouthGroup = new THREE.Group();
  mouthGroup.position.set(0, -0.115, 0.24);
  headGroup.add(mouthGroup);

  // Small subtle dark mouth capsule
  const mouthMat = new THREE.MeshBasicMaterial({ color: 0x221310 });
  const mouth = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.020, 0.014, 8), mouthMat);
  mouth.rotation.x = Math.PI / 2;
  mouthGroup.add(mouth);

  root.add(headGroup);

  // Articulated Arms reaching forward to keyboard & mouse
  const leftArmGroup = new THREE.Group();
  leftArmGroup.position.set(-0.30, 0.86, 0.06);
  root.add(leftArmGroup);

  const leftUpperArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.32, 0.12), jacketMat);
  leftUpperArm.position.set(0, -0.14, 0.06);
  leftUpperArm.rotation.x = 0.52;
  leftArmGroup.add(leftUpperArm);

  const leftForearmGroup = new THREE.Group();
  leftForearmGroup.position.set(0, -0.26, 0.12);
  leftArmGroup.add(leftForearmGroup);

  const leftForearm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.30, 0.10), jacketMat);
  leftForearm.position.set(0, -0.06, 0.12);
  leftForearm.rotation.x = 1.15;
  leftForearm.rotation.y = 0.22;
  leftForearmGroup.add(leftForearm);

  const leftHand = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.045, 0.12), skinMat);
  leftHand.position.set(0.02, -0.14, 0.24);
  leftForearmGroup.add(leftHand);

  const rightArmGroup = new THREE.Group();
  rightArmGroup.position.set(0.30, 0.86, 0.06);
  root.add(rightArmGroup);

  const rightUpperArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.32, 0.12), jacketMat);
  rightUpperArm.position.set(0, -0.14, 0.06);
  rightUpperArm.rotation.x = 0.48;
  rightArmGroup.add(rightUpperArm);

  const rightForearmGroup = new THREE.Group();
  rightForearmGroup.position.set(0, -0.26, 0.12);
  rightArmGroup.add(rightForearmGroup);

  const rightForearm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.30, 0.10), jacketMat);
  rightForearm.position.set(0, -0.06, 0.12);
  rightForearm.rotation.x = 1.10;
  rightForearm.rotation.y = -0.20;
  rightForearmGroup.add(rightForearm);

  const rightHand = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.045, 0.12), skinMat);
  rightHand.position.set(-0.02, -0.14, 0.24);
  rightForearmGroup.add(rightHand);

  function setState({ mouthAmp = 0, blink = 0, headTurn = 0, isTyping = false, isPanicking = false, t = 0 }) {
    // Natural, subtle lip-sync movement (NEVER overly elongated)
    const openY = 0.28 + mouthAmp * 0.48; // Subtle natural height (max 0.76)
    const openX = 1.05 + mouthAmp * 0.14; // Subtle natural width
    mouthGroup.scale.set(openX, openY, 1.0);
    mouthGroup.position.y = -0.115 - mouthAmp * 0.005; // Gentle 5mm jaw drop

    // Eye blink
    const bScale = clamp(1 - blink, 0.08, 1);
    eyeLeft.scale.y = bScale;
    eyeRight.scale.y = bScale;
    pupilLeft.scale.y = bScale;
    pupilRight.scale.y = bScale;

    // Head turn & subtle vocal nodding
    headGroup.rotation.y = headTurn + Math.sin(t * 1.8) * 0.02;
    headGroup.rotation.x = (mouthAmp > 0.1 ? Math.sin(t * 14.0) * 0.018 : 0) + Math.sin(t * 1.2) * 0.012;

    // Hand & Arm gesturing
    if (isTyping) {
      leftForearmGroup.position.y = -0.26 + Math.sin(t * 22) * 0.012;
      rightForearmGroup.position.y = -0.26 + Math.cos(t * 22) * 0.012;
      rightArmGroup.rotation.x = 0;
    } else if (isPanicking) {
      // Exasperated head clutch gesture
      rightArmGroup.rotation.x = -0.32 + Math.sin(t * 6) * 0.06;
      rightForearmGroup.rotation.x = -0.35;
      leftForearmGroup.position.y = -0.26 + Math.sin(t * 4) * 0.008;
    } else {
      // Resting on desk with subtle breathing
      leftForearmGroup.position.y = -0.26 + Math.sin(t * 1.5) * 0.004;
      rightForearmGroup.position.y = -0.26 + Math.sin(t * 1.5 + 0.4) * 0.004;
      rightArmGroup.rotation.x = 0;
      rightForearmGroup.rotation.x = 0;
    }
  }

  return { root, setState };
}

// -------------------------------------------------------------
// 2. CLAUDE (HIGH-FIDELITY 3D MASCOT MATCHING USER REFERENCE)
// -------------------------------------------------------------
function buildClaude() {
  const root = new THREE.Group();
  const bodyGrp = new THREE.Group();
  root.add(bodyGrp);

  // Warm terracotta clay matching Image 1 (#c87b55 / 0xc87b55)
  const terracottaMat = new THREE.MeshStandardMaterial({
    color: 0xc87b55,
    roughness: 0.56,
    metalness: 0.03,
    flatShading: true,
  });
  const terracottaDarkMat = new THREE.MeshStandardMaterial({
    color: 0xaa5f45,
    roughness: 0.65,
    metalness: 0.03,
    flatShading: true,
  });
  // Obsidian matte black eyes with soft keycap sheen
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x141416,
    roughness: 0.22,
    metalness: 0.15,
    flatShading: true,
  });
  // Glowing golden amber material for antennae bulbs and chest logo
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0xfff0b3,
    emissive: 0xffa000,
    emissiveIntensity: 2.8,
    roughness: 0.2,
  });
  const hudGlassMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    transparent: true,
    opacity: 0.78,
    roughness: 0.15,
    metalness: 0.2,
    emissive: 0x0f172a,
    emissiveIntensity: 0.2,
  });

  // Central Cuboid Body (8 units wide x 6 units high x 5 units deep)
  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.42, 0.36), terracottaMat);
  mainBody.position.set(0, 0.35, 0);
  mainBody.castShadow = true;
  mainBody.receiveShadow = true;
  bodyGrp.add(mainBody);

  // Dual Curved Antennae Stalks with Glowing Golden Bulbs (Top of Head)
  [-0.12, 0.12].forEach((ax, idx) => {
    const stalkGrp = new THREE.Group();
    stalkGrp.position.set(ax, 0.56, 0.02);
    stalkGrp.rotation.z = idx === 0 ? 0.22 : -0.22; // Outward curve

    // Stalk cylinder
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.09, 8), terracottaMat);
    stalk.position.set(0, 0.045, 0);
    stalkGrp.add(stalk);

    // Glowing golden spherical bulb
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.034, 16, 16), glowMat);
    bulb.position.set(0, 0.095, 0);
    stalkGrp.add(bulb);

    bodyGrp.add(stalkGrp);
  });

  // Floating Holographic HUD Console Screen (above Claude's head)
  const hudGrp = new THREE.Group();
  hudGrp.position.set(0, 0.74, 0.04);
  bodyGrp.add(hudGrp);

  // HUD Glass Panel
  const hudPanel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.012), hudGlassMat);
  hudGrp.add(hudPanel);

  // HUD Terminal Prompt "> _" on left side
  const promptMesh = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.008, 0.005), glowMat);
  promptMesh.position.set(-0.16, 0.02, 0.01);
  hudGrp.add(promptMesh);

  const promptBlink = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.008, 0.005), glowMat);
  promptBlink.position.set(-0.11, 0.02, 0.01);
  hudGrp.add(promptBlink);

  // HUD Dynamic Audio Waveform Visualizer Bars (8 bars on right side)
  const waveBars = [];
  const barCount = 9;
  for (let i = 0; i < barCount; i++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.07, 0.006), glowMat);
    bar.position.set(-0.02 + i * 0.024, 0.01, 0.01);
    hudGrp.add(bar);
    waveBars.push(bar);
  }

  // Left Arm Block
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.28, 0.35, 0);
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.22), terracottaMat);
  leftArm.position.set(-0.07, 0, 0);
  leftArm.castShadow = true;
  leftArmPivot.add(leftArm);
  bodyGrp.add(leftArmPivot);

  // Right Arm Block
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.28, 0.35, 0);
  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.22), terracottaMat);
  rightArm.position.set(0.07, 0, 0);
  rightArm.castShadow = true;
  rightArmPivot.add(rightArm);
  bodyGrp.add(rightArmPivot);

  // Four Pillar Legs extending straight down beneath the body
  const legPositions = [-0.195, -0.065, 0.065, 0.195];
  legPositions.forEach((lx, i) => {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.072, 0.18, 0.18),
      i === 1 || i === 2 ? terracottaDarkMat : terracottaMat
    );
    leg.position.set(lx, 0.09, 0);
    leg.castShadow = true;
    leg.receiveShadow = true;
    bodyGrp.add(leg);
  });

  // Dual Expressive Inset Keycap Eyes (angled gently inward)
  const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.094, 0.024), eyeMat);
  leftEye.position.set(-0.155, 0.43, 0.182);
  leftEye.rotation.z = -0.14; // Inward tilt
  leftEye.castShadow = true;
  bodyGrp.add(leftEye);

  const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.094, 0.024), eyeMat);
  rightEye.position.set(0.155, 0.43, 0.182);
  rightEye.rotation.z = 0.14; // Inward tilt
  rightEye.castShadow = true;
  bodyGrp.add(rightEye);

  // Embossed Glowing Claude Sunburst / Asterisk on Front Body (lower right chest)
  const sunburstGrp = new THREE.Group();
  sunburstGrp.position.set(0.13, 0.23, 0.183);
  bodyGrp.add(sunburstGrp);
  // 8 radiating spokes with distinct asterisk shape
  for (let s = 0; s < 8; s++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.084, 0.008), glowMat);
    spoke.rotation.z = (s * Math.PI) / 8;
    sunburstGrp.add(spoke);
  }
  // Dark center core so the spokes radiate cleanly outward
  const centerCore = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.01, 8), terracottaMat);
  centerCore.rotation.x = Math.PI / 2;
  centerCore.position.set(0, 0, 0.005);
  sunburstGrp.add(centerCore);

  // Embossed Glowing "AI" Square Badge on Right Side
  const badgeGrp = new THREE.Group();
  badgeGrp.position.set(0.282, 0.42, 0.02);
  bodyGrp.add(badgeGrp);
  const aiFrame = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.088, 0.088), glowMat);
  badgeGrp.add(aiFrame);

  // Horizontal Glowing LED Status Bar below AI badge
  const statusBar = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.016, 0.070), glowMat);
  statusBar.position.set(0.282, 0.27, 0.02);
  bodyGrp.add(statusBar);

  function setState({ mouthAmp = 0, blink = 0, tilt = 0, hop = 0, wave = 0, isPunchline = false, t = 0 }) {
    // Subtle talking bounce
    bodyGrp.position.y = hop + mouthAmp * 0.020;

    // Animate HUD audio waveform bars dynamically
    waveBars.forEach((bar, idx) => {
      const freq = 12.0 + idx * 3.5;
      const hScale = Math.max(0.15, Math.sin(t * freq + idx * 0.8) * 0.5 + 0.5) * (0.3 + mouthAmp * 1.4);
      bar.scale.y = clamp(hScale, 0.15, 1.35);
      bar.position.y = 0.01 + (bar.scale.y - 1.0) * 0.035;
    });

    // Floating HUD gentle hover
    hudGrp.position.y = 0.74 + Math.sin(t * 2.2) * 0.012;

    // Punchline comedic deadpan pose
    if (isPunchline) {
      bodyGrp.rotation.x = 0.08;
      bodyGrp.rotation.z = -0.06;
      leftEye.scale.y = 0.65;
      rightEye.scale.y = 0.65;
    } else {
      bodyGrp.rotation.x = 0;
      bodyGrp.rotation.z = tilt + Math.sin(t * 1.5) * 0.03;
      // Eye blink
      const bScale = clamp(1 - blink, 0.05, 1);
      leftEye.scale.y = bScale;
      rightEye.scale.y = bScale;
    }

    // Arm micro-gestures
    leftArmPivot.rotation.z = wave * 0.3 + (mouthAmp > 0 ? Math.sin(t * 12) * 0.15 : 0);
    rightArmPivot.rotation.z = -wave * 0.3 - (mouthAmp > 0 ? Math.sin(t * 12) * 0.15 : 0);
  }

  return { root, setState };
}

// -------------------------------------------------------------
// 3. EXPORT initStudioStage (HyperFrames Standard API)
// -------------------------------------------------------------
export function initStudioStage(canvas, options = {}) {
  const width = options.width || 1080;
  const height = options.height || 1920;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: true,
  });
  renderer.setSize(width, height, false);
  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070c18);
  scene.fog = new THREE.FogExp2(0x070c18, 0.05);

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 45);

  // Lighting
  const hemi = new THREE.HemisphereLight(0x5299d3, 0x1a1523, 0.85);
  scene.add(hemi);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.85);
  rimLight.position.set(2.8, 3.6, -2.5);
  scene.add(rimLight);

  const keyFill = new THREE.DirectionalLight(0xfff1d6, 0.9);
  keyFill.position.set(-2.5, 3.2, 3.4);
  keyFill.castShadow = true;
  keyFill.shadow.mapSize.set(1024, 1024);
  scene.add(keyFill);

  // Warm tungsten practical desk lamp (2800K)
  const lampLight = new THREE.PointLight(0xffb74d, 4.8, 7.5, 1.4);
  lampLight.position.set(0.14, 1.60, 0.10);
  lampLight.castShadow = true;
  lampLight.shadow.mapSize.set(1024, 1024);
  scene.add(lampLight);

  // Studio Room Architecture
  const brickTex = createBrickTexture();
  const backWall = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 9),
    new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.92, metalness: 0.02 })
  );
  backWall.position.set(-1.5, 2.5, -2.45);
  backWall.receiveShadow = true;
  scene.add(backWall);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshStandardMaterial({ color: 0x0b1222, roughness: 0.88 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Large Night Studio Window
  const windowFrameMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 });
  const winGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 4.8),
    new THREE.MeshBasicMaterial({ color: 0x060d1f })
  );
  winGlass.position.set(2.5, 2.8, -2.42);
  scene.add(winGlass);

  const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.9, 0.14), windowFrameMat);
  mullionV.position.set(2.5, 2.8, -2.38);
  scene.add(mullionV);

  const mullionH = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.12, 0.14), windowFrameMat);
  mullionH.position.set(2.5, 2.7, -2.38);
  scene.add(mullionH);

  // City Bokeh Discs
  const bokehGroup = new THREE.Group();
  const bokehRng = mulberry32(112);
  const bokehPalette = [0xfbbf24, 0x38bdf8, 0x38d9a9, 0xfb7185, 0xfde68a];
  for (let i = 0; i < 36; i++) {
    const rad = 0.05 + bokehRng() * 0.14;
    const mat = new THREE.MeshBasicMaterial({
      color: bokehPalette[i % bokehPalette.length],
      transparent: true,
      opacity: 0.35 + bokehRng() * 0.45,
    });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(rad, 16), mat);
    disc.position.set(-3.2 + bokehRng() * 7.8, 1.0 + bokehRng() * 3.8, -2.35 - bokehRng() * 0.04);
    bokehGroup.add(disc);
  }
  scene.add(bokehGroup);

  // Main Wooden Desk
  const deskGroup = new THREE.Group();
  scene.add(deskGroup);
  const deskTopMat = new THREE.MeshStandardMaterial({ color: 0x7c5338, roughness: 0.78, flatShading: true });
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.10, 0.08, 0.95), deskTopMat);
  deskTop.position.set(0.40, 0.96, 0.10);
  deskTop.receiveShadow = true;
  deskTop.castShadow = true;
  deskGroup.add(deskTop);

  // Ergonomic Chair (Tariq sits realistically here)
  const chairMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8, flatShading: true });
  const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.08, 0.52), chairMat);
  chairSeat.position.set(-0.78, 0.80, 0.22);
  scene.add(chairSeat);
  const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.75, 0.48), chairMat);
  chairBack.position.set(-1.05, 1.25, 0.22);
  chairBack.rotation.z = 0.08;
  scene.add(chairBack);

  // Desk Laptop
  const laptopBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.025, 0.36),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.5 })
  );
  laptopBase.position.set(-0.1, 1.01, 0.08);
  laptopBase.rotation.y = 0.25;
  scene.add(laptopBase);

  const screenTex = createLaptopScreenTexture();
  const laptopLid = new THREE.Group();
  laptopLid.position.set(-0.06, 1.02, -0.08);
  laptopLid.rotation.y = 0.25;
  laptopLid.rotation.x = -0.2;
  const lidGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.48, 0.30),
    new THREE.MeshBasicMaterial({ map: screenTex })
  );
  lidGlow.position.set(0, 0.15, 0.015);
  laptopLid.add(lidGlow);
  const lidBack = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.34, 0.02),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.6 })
  );
  lidBack.position.set(0, 0.15, 0);
  laptopLid.add(lidBack);
  scene.add(laptopLid);

  // Brass Task Lamp
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a373, metalness: 0.85, roughness: 0.3 });
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.03, 16), brassMat);
  lampBase.position.set(0.12, 1.015, 0.06);
  scene.add(lampBase);

  const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.55, 8), brassMat);
  lampStem.position.set(0.14, 1.30, 0.06);
  lampStem.rotation.z = -0.25;
  scene.add(lampStem);

  const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.18, 10, 1, true), brassMat);
  lampShade.position.set(0.24, 1.60, 0.06);
  lampShade.rotation.z = 0.55;
  scene.add(lampShade);

  // Hardcover Books Stack under Claude
  const bookColors = [0x1d707a, 0x9e2a2b, 0x22333b];
  [0, 1].forEach((bIdx) => {
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(0.68 - bIdx * 0.04, 0.065, 0.44 - bIdx * 0.04),
      new THREE.MeshStandardMaterial({ color: bookColors[bIdx], roughness: 0.75, flatShading: true })
    );
    book.position.set(0.82, 1.025 + bIdx * 0.068, 0.18);
    book.rotation.y = bIdx * 0.07;
    book.castShadow = true;
    book.receiveShadow = true;
    scene.add(book);
  });

  // Claude's Ceramic Coffee Mug on Desk
  const mugGrp = new THREE.Group();
  mugGrp.position.set(0.52, 1.04, 0.32);
  const mugMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.045, 0.09, 12),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 })
  );
  mugGrp.add(mugMesh);
  // Claude orange asterisk on mug
  const mugStar = new THREE.Mesh(
    new THREE.BoxGeometry(0.01, 0.035, 0.01),
    new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0xf97316, emissiveIntensity: 1.5 })
  );
  mugStar.position.set(0, 0.01, 0.048);
  mugGrp.add(mugStar);
  scene.add(mugGrp);

  // Characters
  const tariq = buildTariq();
  tariq.root.position.set(-0.78, 0.45, 0.22);
  tariq.root.rotation.y = Math.PI * 0.38;
  scene.add(tariq.root);

  const claude = buildClaude();
  // Lowered flush onto the book riser (1.126m)
  claude.root.position.set(0.82, 1.126, 0.18);
  claude.root.rotation.y = -Math.PI * 0.32;
  scene.add(claude.root);

  function renderAt(t, ctxState = {}) {
    const camMode = ctxState.cam || 'studio_wide';
    const shotProgress = clamp(ctxState.shotProgress || 0, 0, 1);
    const pushZoom = ctxState.pushZoom || 0;

    // Blink cycles
    const blinkT = (t * 0.28) % 1;
    const tBlink = smoothstep(0.92, 0.96, blinkT) * (1 - smoothstep(0.96, 1.0, blinkT));
    const cBlinkT = ((t + 1.2) * 0.25) % 1;
    const cBlink = smoothstep(0.93, 0.965, cBlinkT) * (1 - smoothstep(0.965, 1.0, cBlinkT));

    // Character updates
    tariq.setState({
      mouthAmp: ctxState.tariqAmp || 0,
      blink: tBlink,
      headTurn: ctxState.tariqTurn || 0.15,
      isTyping: ctxState.isTyping || false,
      isPanicking: ctxState.isPanicking || false,
      t,
    });

    claude.setState({
      mouthAmp: ctxState.claudeAmp || 0,
      blink: cBlink,
      tilt: ctxState.claudeTilt || 0,
      hop: ctxState.claudeHop || 0,
      wave: ctxState.claudeWave || 0,
      isPunchline: ctxState.isPunchline || false,
      t,
    });

    // Gentle bokeh drift
    bokehGroup.position.y = Math.sin(t * 0.4) * 0.03;

    // Camera Presets (9:16 mobile framing)
    if (camMode === 'dev_cu') {
      camera.fov = 34;
      camera.position.set(0.20, 1.82, 2.30);
      camera.lookAt(-0.78, 1.68, 0.22);
    } else if (camMode === 'dev_ecu') {
      // Dramatic extreme close-up during panic / bicycle beat
      const zPull = pushZoom * shotProgress;
      camera.fov = 28 - zPull * 1.5;
      camera.position.set(0.35 - zPull * 0.04, 1.80, 2.05 - zPull * 0.15);
      camera.lookAt(-0.78, 1.68, 0.22);
    } else if (camMode === 'dev_desk') {
      // Over-desk view showing hands typing and laptop screen
      camera.fov = 36;
      camera.position.set(-0.35, 1.65, 1.95);
      camera.lookAt(-0.55, 1.25, 0.25);
    } else if (camMode === 'dev_cu_push') {
      const zPull = pushZoom * shotProgress;
      camera.fov = 32 - zPull * 4.0;
      camera.position.set(0.18 - zPull * 0.10, 1.82, 2.20 - zPull * 0.40);
      camera.lookAt(-0.78, 1.68, 0.22);
    } else if (camMode === 'claude_cu' || camMode === 'kip_cu') {
      const zPull = pushZoom * shotProgress;
      camera.fov = 33 - zPull * 1.5;
      camera.position.set(0.38, 1.48, 2.45 - zPull * 0.15);
      camera.lookAt(0.82, 1.48, 0.18);
    } else if (camMode === 'twoshot') {
      camera.fov = 38;
      camera.position.set(0.05, 1.68, 3.45);
      camera.lookAt(0.05, 1.40, 0.15);
    } else if (camMode === 'captcha_front') {
      camera.fov = 41;
      camera.position.set(0.0, 1.65, 4.00);
      camera.lookAt(0.0, 1.40, 0.15);
    } else {
      // studio_wide
      camera.fov = 44;
      camera.position.set(0.0, 1.78, 4.75);
      camera.lookAt(0.0, 1.42, 0.15);
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  return { renderAt, scene, camera, renderer };
}
