import * as THREE from '../lib/three.module.min.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(a, b, x) {
  const t = clamp((x - a) / Math.max(1e-6, b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

function createBrickTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#141824';
  ctx.fillRect(0, 0, 512, 512);
  const rng = mulberry32(319);
  const rows = 16;
  const cols = 6;
  const bh = 512 / rows;
  const bw = 512 / cols;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (bw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const shade = 0.80 + rng() * 0.32;
      const rr = Math.round(38 * shade);
      const gg = Math.round(44 * shade);
      const bb = Math.round(62 * shade);
      ctx.fillStyle = `rgb(${rr},${gg},${bb})`;
      ctx.fillRect(col * bw + offset + 3, r * bh + 3, bw - 6, bh - 6);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.2, 2.2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLaptopScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0b0f19';
  ctx.fillRect(0, 0, 512, 320);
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

  // Mouth
  const mouth = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.03, 6), new THREE.MeshBasicMaterial({ color: 0x2d1712 }));
  mouth.rotation.x = Math.PI / 2;
  mouth.position.set(0, -0.11, 0.23);
  headGroup.add(mouth);

  root.add(headGroup);

  // Arms & Hands on desk
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.44, 0.14), jacketMat);
  leftArm.position.set(-0.34, 0.72, 0.08);
  leftArm.rotation.x = 0.55;
  leftArm.rotation.z = 0.18;
  root.add(leftArm);

  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.44, 0.14), jacketMat);
  rightArm.position.set(0.34, 0.72, 0.08);
  rightArm.rotation.x = 0.55;
  rightArm.rotation.z = -0.18;
  root.add(rightArm);

  function setState({ mouthAmp = 0, blink = 0, headTurn = 0, t = 0 }) {
    // Lip sync mouth opening
    mouth.scale.set(1.0, 1.0 + mouthAmp * 1.8, 1.0);
    // Eye blink
    const bScale = clamp(1 - blink, 0.08, 1);
    eyeLeft.scale.y = bScale;
    eyeRight.scale.y = bScale;
    pupilLeft.scale.y = bScale;
    pupilRight.scale.y = bScale;
    // Head turn
    headGroup.rotation.y = headTurn + Math.sin(t * 1.8) * 0.02;
    headGroup.rotation.x = Math.sin(t * 1.2) * 0.015;
  }

  return { root, setState };
}

// -------------------------------------------------------------
// 2. CLAUDE (EXACT 8-BIT / PIXEL SPRITE MASCOT IN 3D VOXEL)
// -------------------------------------------------------------
function buildClaude() {
  const root = new THREE.Group();
  const bodyGrp = new THREE.Group();
  root.add(bodyGrp);

  // Warm terracotta clay matching sprite #c1785c
  const terracottaMat = new THREE.MeshStandardMaterial({
    color: 0xc1785c,
    roughness: 0.65,
    metalness: 0.04,
    flatShading: true,
  });
  // Slightly darker inner leg / shadow tone
  const terracottaDarkMat = new THREE.MeshStandardMaterial({
    color: 0xaa5f45,
    roughness: 0.72,
    metalness: 0.04,
    flatShading: true,
  });
  // Obsidian matte black eyes with soft keycap sheen
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x111111,
    roughness: 0.20,
    metalness: 0.15,
    flatShading: true,
  });

  // Central Cuboid Body (8 units wide x 6 units high x 5 units deep in sprite proportions)
  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.42, 0.34), terracottaMat);
  mainBody.position.set(0, 0.35, 0);
  mainBody.castShadow = true;
  mainBody.receiveShadow = true;
  bodyGrp.add(mainBody);

  // Left Arm Block (protrudes on the left, centered vertically)
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.28, 0.35, 0);
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.22), terracottaMat);
  leftArm.position.set(-0.07, 0, 0);
  leftArm.castShadow = true;
  leftArmPivot.add(leftArm);
  bodyGrp.add(leftArmPivot);

  // Right Arm Block (protrudes on the right, centered vertically)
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
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.18, 0.18), (i === 1 || i === 2) ? terracottaDarkMat : terracottaMat);
    leg.position.set(lx, 0.09, 0);
    leg.castShadow = true;
    leg.receiveShadow = true;
    bodyGrp.add(leg);
  });

  // Dual Square Black Inset Eyes (matching pixel sprite exactly)
  const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.082, 0.024), eyeMat);
  leftEye.position.set(-0.155, 0.43, 0.172);
  leftEye.castShadow = true;
  bodyGrp.add(leftEye);

  const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.082, 0.024), eyeMat);
  rightEye.position.set(0.155, 0.43, 0.172);
  rightEye.castShadow = true;
  bodyGrp.add(rightEye);

  function setState({ mouthAmp = 0, blink = 0, tilt = 0, hop = 0, wave = 0, t = 0 }) {
    // Subtle talking bounce
    bodyGrp.position.y = hop + mouthAmp * 0.025;
    bodyGrp.rotation.z = tilt + Math.sin(t * 1.5) * 0.03;

    // Arm micro-gestures
    leftArmPivot.rotation.z = wave * 0.3 + (mouthAmp > 0 ? Math.sin(t * 12) * 0.15 : 0);
    rightArmPivot.rotation.z = -wave * 0.3 - (mouthAmp > 0 ? Math.sin(t * 12) * 0.15 : 0);

    // Eye blink
    const bScale = clamp(1 - blink, 0.05, 1);
    leftEye.scale.y = bScale;
    rightEye.scale.y = bScale;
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
  const deskBodyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85, flatShading: true });
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 1.18), deskTopMat);
  deskTop.position.set(0.22, 0.96, 0.18);
  deskTop.receiveShadow = true;
  deskTop.castShadow = true;
  deskGroup.add(deskTop);

  // Ergonomic Chair
  const chairMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8, flatShading: true });
  const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.09, 0.56), chairMat);
  chairSeat.position.set(-0.78, 0.82, 0.14);
  scene.add(chairSeat);
  const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.78, 0.52), chairMat);
  chairBack.position.set(-1.08, 1.24, 0.14);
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
  lidGlow.position.set(0, 0.17, 0.011);
  laptopLid.add(lidGlow);
  scene.add(laptopLid);

  // Ceramic Coffee Mug
  const mug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.055, 0.13, 10),
    new THREE.MeshStandardMaterial({ color: 0xece5d5, roughness: 0.45 })
  );
  mug.position.set(0.32, 1.05, 0.44);
  mug.castShadow = true;
  scene.add(mug);

  // Brass Desk Lamp (at x=0.14, clean framing!)
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a34f, roughness: 0.35, metalness: 0.72, flatShading: true });
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.03, 10), brassMat);
  lampBase.position.set(0.14, 1.015, -0.16);
  scene.add(lampBase);
  const lampArm = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.65, 6), brassMat);
  lampArm.position.set(0.14, 1.32, -0.10);
  lampArm.rotation.z = -0.35;
  scene.add(lampArm);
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

  // Characters
  const tariq = buildTariq();
  tariq.root.position.set(-0.78, 0.0, 0.14);
  tariq.root.rotation.y = Math.PI * 0.42;
  scene.add(tariq.root);

  const claude = buildClaude();
  claude.root.position.set(0.82, 1.16, 0.18);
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
      t,
    });

    claude.setState({
      mouthAmp: ctxState.claudeAmp || 0,
      blink: cBlink,
      tilt: ctxState.claudeTilt || 0,
      hop: ctxState.claudeHop || 0,
      wave: ctxState.claudeWave || 0,
      t,
    });

    // Gentle bokeh drift
    bokehGroup.position.y = Math.sin(t * 0.4) * 0.03;

    // Camera Presets (9:16 mobile framing, adjusted for lower-third IDE window)
    if (camMode === 'dev_cu') {
      camera.fov = 34;
      camera.position.set(0.40, 1.48, 2.10);
      camera.lookAt(-0.78, 1.25, 0.14);
    } else if (camMode === 'dev_cu_push') {
      const zPull = pushZoom * shotProgress;
      camera.fov = 34 - zPull * 3.0;
      camera.position.set(0.40 - zPull * 0.10, 1.48, 2.10 - zPull * 0.35);
      camera.lookAt(-0.78, 1.25, 0.14);
    } else if (camMode === 'kip_cu') {
      const zPull = pushZoom * shotProgress;
      camera.fov = 32 - zPull * 2.0;
      camera.position.set(0.42, 1.30, 2.35 - zPull * 0.15);
      camera.lookAt(0.82, 1.24, 0.18);
    } else {
      // studio_wide
      camera.fov = 43;
      camera.position.set(0.0, 1.65, 4.65);
      camera.lookAt(0.0, 1.42, 0.12);
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  return { renderAt };
}
