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
  tex.repeat.set(2.4, 2.4);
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
// 1. TARIQ VANCE (DEVELOPER - NATURALLY SEATED BEHIND DESK)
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
  const pantsMat = new THREE.MeshStandardMaterial({
    color: 0x18202c,
    roughness: 0.85,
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

  // Pelvis & Seated Thighs (Hips at y=0.54, thighs extend forward under desk)
  const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.16, 0.32), pantsMat);
  pelvis.position.set(0, 0.54, 0);
  pelvis.castShadow = true;
  root.add(pelvis);

  // Left & Right Thighs (extending forward to knees at z = 0.22, y = 0.52)
  const leftThigh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.36), pantsMat);
  leftThigh.position.set(-0.14, 0.52, 0.16);
  leftThigh.castShadow = true;
  root.add(leftThigh);

  const rightThigh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.36), pantsMat);
  rightThigh.position.set(0.14, 0.52, 0.16);
  rightThigh.castShadow = true;
  root.add(rightThigh);

  // Lower Legs & Feet (from knees down to floor at y=0)
  const leftCalf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 0.15), pantsMat);
  leftCalf.position.set(-0.14, 0.24, 0.30);
  leftCalf.castShadow = true;
  root.add(leftCalf);

  const rightCalf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 0.15), pantsMat);
  rightCalf.position.set(0.14, 0.24, 0.30);
  rightCalf.castShadow = true;
  root.add(rightCalf);

  // Torso & Navy Bomber Jacket (y=0.62 to 1.15; tabletop is y=0.82 so chest/shoulders are clearly above desk)
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.52, 0.30), jacketMat);
  torso.position.set(0, 0.86, 0.0);
  torso.castShadow = true;
  root.add(torso);

  const shirtV = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.46, 0.04), shirtMat);
  shirtV.position.set(0, 0.88, 0.14);
  root.add(shirtV);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.14, 6), skinMat);
  neck.position.set(0, 1.16, 0.02);
  root.add(neck);

  // Head Assembly (centered at y=1.34, z=0.04)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.34, 0.04);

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

  // Left Arm: Shoulders at y=1.06, forearm/hand resting forward on table surface (y=0.84)
  const leftUpperArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.28, 0.12), jacketMat);
  leftUpperArm.position.set(-0.31, 0.98, 0.06);
  leftUpperArm.rotation.x = 0.45;
  leftUpperArm.rotation.z = 0.15;
  leftUpperArm.castShadow = true;
  root.add(leftUpperArm);

  const leftForearm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 0.28), jacketMat);
  leftForearm.position.set(-0.28, 0.85, 0.24);
  leftForearm.castShadow = true;
  root.add(leftForearm);

  const leftHand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.10), skinMat);
  leftHand.position.set(-0.28, 0.84, 0.38);
  leftHand.castShadow = true;
  root.add(leftHand);

  // Right Arm: Shoulders at y=1.06, forearm/hand resting toward center of table
  const rightUpperArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.28, 0.12), jacketMat);
  rightUpperArm.position.set(0.31, 0.98, 0.06);
  rightUpperArm.rotation.x = 0.45;
  rightUpperArm.rotation.z = -0.15;
  rightUpperArm.castShadow = true;
  root.add(rightUpperArm);

  const rightForearm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 0.28), jacketMat);
  rightForearm.position.set(0.24, 0.85, 0.24);
  rightForearm.rotation.y = -0.25;
  rightForearm.castShadow = true;
  root.add(rightForearm);

  const rightHand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.10), skinMat);
  rightHand.position.set(0.20, 0.84, 0.38);
  rightHand.castShadow = true;
  root.add(rightHand);

  function setState({ mouthAmp = 0, blink = 0, headTurn = 0, t = 0 }) {
    mouth.scale.set(1.0, 1.0 + mouthAmp * 1.8, 1.0);
    const bScale = clamp(1 - blink, 0.08, 1);
    eyeLeft.scale.y = bScale;
    eyeRight.scale.y = bScale;
    pupilLeft.scale.y = bScale;
    pupilRight.scale.y = bScale;
    headGroup.rotation.y = headTurn + Math.sin(t * 1.8) * 0.02;
    headGroup.rotation.x = Math.sin(t * 1.2) * 0.015;
  }

  return { root, setState };
}

// -------------------------------------------------------------
// 2. CLAUDE (EXACT 8-BIT / PIXEL SPRITE MASCOT SEATED BEHIND DESK)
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
  const terracottaDarkMat = new THREE.MeshStandardMaterial({
    color: 0xaa5f45,
    roughness: 0.72,
    metalness: 0.04,
    flatShading: true,
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x111111,
    roughness: 0.20,
    metalness: 0.15,
    flatShading: true,
  });

  // Four Pillar Legs (seated on chair from y=0.55 to y=0.75)
  const legPositions = [-0.195, -0.065, 0.065, 0.195];
  legPositions.forEach((lx, i) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.20, 0.18), (i === 1 || i === 2) ? terracottaDarkMat : terracottaMat);
    leg.position.set(lx, 0.65, 0);
    leg.castShadow = true;
    leg.receiveShadow = true;
    bodyGrp.add(leg);
  });

  // Central Cuboid Body (y=0.75 to y=1.20; table is y=0.82 so body & face are high and clear!)
  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.45, 0.34), terracottaMat);
  mainBody.position.set(0, 0.975, 0);
  mainBody.castShadow = true;
  mainBody.receiveShadow = true;
  bodyGrp.add(mainBody);

  // Left Arm Block (protrudes on the left, centered vertically)
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.28, 0.98, 0);
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.22), terracottaMat);
  leftArm.position.set(-0.07, 0, 0.05);
  leftArm.castShadow = true;
  leftArmPivot.add(leftArm);
  bodyGrp.add(leftArmPivot);

  // Right Arm Block (protrudes on the right, centered vertically)
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.28, 0.98, 0);
  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.22), terracottaMat);
  rightArm.position.set(0.07, 0, 0.05);
  rightArm.castShadow = true;
  rightArmPivot.add(rightArm);
  bodyGrp.add(rightArmPivot);

  // Dual Square Black Inset Eyes (matching pixel sprite exactly at y=1.06)
  const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.082, 0.024), eyeMat);
  leftEye.position.set(-0.155, 1.06, 0.172);
  leftEye.castShadow = true;
  bodyGrp.add(leftEye);

  const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.082, 0.024), eyeMat);
  rightEye.position.set(0.155, 1.06, 0.172);
  rightEye.castShadow = true;
  bodyGrp.add(rightEye);

  function setState({ mouthAmp = 0, blink = 0, tilt = 0, hop = 0, wave = 0, t = 0 }) {
    bodyGrp.position.y = hop + mouthAmp * 0.025;
    bodyGrp.rotation.z = tilt + Math.sin(t * 1.5) * 0.03;

    leftArmPivot.rotation.z = wave * 0.3 + (mouthAmp > 0 ? Math.sin(t * 12) * 0.15 : 0);
    rightArmPivot.rotation.z = -wave * 0.3 - (mouthAmp > 0 ? Math.sin(t * 12) * 0.15 : 0);

    const bScale = clamp(1 - blink, 0.05, 1);
    leftEye.scale.y = bScale;
    rightEye.scale.y = bScale;
  }

  return { root, setState };
}

// -------------------------------------------------------------
// 3. CHAIR HELPER (REALISTIC ERGONOMIC SEATING)
// -------------------------------------------------------------
function buildChair(color = 0x242d3d) {
  const grp = new THREE.Group();
  const fabricMat = new THREE.MeshStandardMaterial({ color, roughness: 0.82, flatShading: true });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x111625, roughness: 0.45, metalness: 0.7 });

  // Seat Cushion
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.08, 0.48), fabricMat);
  seat.position.set(0, 0.50, 0);
  seat.castShadow = true;
  seat.receiveShadow = true;
  grp.add(seat);

  // Backrest
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.55, 0.08), fabricMat);
  back.position.set(0, 0.82, -0.22);
  back.rotation.x = -0.08;
  back.castShadow = true;
  grp.add(back);

  // Center column & 4 base legs to floor
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.46, 8), frameMat);
  column.position.set(0, 0.23, 0);
  column.castShadow = true;
  grp.add(column);

  const baseOffsets = [
    [-0.22, 0.22],
    [0.22, 0.22],
    [-0.22, -0.22],
    [0.22, -0.22],
  ];
  baseOffsets.forEach(([bx, bz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.06, 0.28), frameMat);
    leg.position.set(bx * 0.5, 0.03, bz * 0.5);
    leg.lookAt(bx, 0.03, bz);
    leg.castShadow = true;
    grp.add(leg);
  });

  return grp;
}

// -------------------------------------------------------------
// 4. EXPORT initStudioStage (HyperFrames Standard API)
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
  renderer.toneMappingExposure = 1.18;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070c18);
  scene.fog = new THREE.FogExp2(0x070c18, 0.045);

  const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 45);

  // Lighting
  const hemi = new THREE.HemisphereLight(0x5299d3, 0x1a1523, 0.85);
  scene.add(hemi);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.85);
  rimLight.position.set(2.8, 3.8, -2.5);
  scene.add(rimLight);

  const keyFill = new THREE.DirectionalLight(0xfff1d6, 0.95);
  keyFill.position.set(-2.5, 3.4, 3.4);
  keyFill.castShadow = true;
  keyFill.shadow.mapSize.set(1024, 1024);
  scene.add(keyFill);

  // Warm tungsten practical desk lamp (2800K)
  const lampLight = new THREE.PointLight(0xffb74d, 4.5, 7.5, 1.4);
  lampLight.position.set(0.06, 1.35, 0.18);
  lampLight.castShadow = true;
  lampLight.shadow.mapSize.set(1024, 1024);
  scene.add(lampLight);

  // Studio Room Architecture
  const brickTex = createBrickTexture();
  const backWall = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 10),
    new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.92, metalness: 0.02 })
  );
  backWall.position.set(-0.5, 3.0, -2.45);
  backWall.receiveShadow = true;
  scene.add(backWall);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 14),
    new THREE.MeshStandardMaterial({ color: 0x0b1222, roughness: 0.88 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Large Night Studio Window
  const windowFrameMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 });
  const winGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 5.4),
    new THREE.MeshBasicMaterial({ color: 0x060d1f })
  );
  winGlass.position.set(2.5, 3.1, -2.42);
  scene.add(winGlass);

  const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.12, 5.5, 0.14), windowFrameMat);
  mullionV.position.set(2.5, 3.1, -2.38);
  scene.add(mullionV);

  const mullionH = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.12, 0.14), windowFrameMat);
  mullionH.position.set(2.5, 3.0, -2.38);
  scene.add(mullionH);

  // City Bokeh Discs
  const bokehGroup = new THREE.Group();
  const bokehRng = mulberry32(112);
  const bokehPalette = [0xfbbf24, 0x38bdf8, 0x38d9a9, 0xfb7185, 0xfde68a];
  for (let i = 0; i < 38; i++) {
    const rad = 0.06 + bokehRng() * 0.16;
    const mat = new THREE.MeshBasicMaterial({
      color: bokehPalette[i % bokehPalette.length],
      transparent: true,
      opacity: 0.35 + bokehRng() * 0.45,
    });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(rad, 16), mat);
    disc.position.set(-3.2 + bokehRng() * 7.8, 1.2 + bokehRng() * 4.2, -2.35 - bokehRng() * 0.04);
    bokehGroup.add(disc);
  }
  scene.add(bokehGroup);

  // -------------------------------------------------------------
  // CHAIRS BEHIND TABLE (Both characters seated properly!)
  // -------------------------------------------------------------
  const tariqChair = buildChair(0x1e2838);
  tariqChair.position.set(-0.52, 0, -0.08);
  tariqChair.rotation.y = 0.18;
  scene.add(tariqChair);

  const claudeChair = buildChair(0x272b38);
  claudeChair.position.set(0.52, 0.05, -0.08);
  claudeChair.rotation.y = -0.18;
  scene.add(claudeChair);

  // -------------------------------------------------------------
  // CHARACTERS SEATED BEHIND TABLE
  // -------------------------------------------------------------
  const tariq = buildTariq();
  tariq.root.position.set(-0.52, 0.0, -0.08);
  tariq.root.rotation.y = 0.22;
  scene.add(tariq.root);

  const claude = buildClaude();
  claude.root.position.set(0.52, 0.0, -0.08);
  claude.root.rotation.y = -0.22;
  scene.add(claude.root);

  // -------------------------------------------------------------
  // FOREGROUND STUDIO TABLE & PROPS
  // -------------------------------------------------------------
  const deskGroup = new THREE.Group();
  scene.add(deskGroup);

  const deskTopMat = new THREE.MeshStandardMaterial({
    color: 0x744a2c,
    roughness: 0.68,
    metalness: 0.05,
    flatShading: true,
  });
  const deskLegMat = new THREE.MeshStandardMaterial({
    color: 0x1a202c,
    roughness: 0.55,
    metalness: 0.65,
    flatShading: true,
  });

  // Tabletop Slab (Centered at z = 0.34, top surface is y = 0.82)
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.10, 0.06, 0.52), deskTopMat);
  deskTop.position.set(0.0, 0.79, 0.34);
  deskTop.receiveShadow = true;
  deskTop.castShadow = true;
  deskGroup.add(deskTop);

  // 4 Desk Legs firmly touching floor
  const legCoords = [
    [-0.95, 0.14],
    [0.95, 0.14],
    [-0.95, 0.54],
    [0.95, 0.54],
  ];
  legCoords.forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.76, 8), deskLegMat);
    leg.position.set(lx, 0.38, lz);
    leg.castShadow = true;
    leg.receiveShadow = true;
    deskGroup.add(leg);
  });

  // Desk Laptop (rests firmly on y=0.82)
  const laptopBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.02, 0.32),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.5 })
  );
  laptopBase.position.set(-0.14, 0.83, 0.32);
  laptopBase.rotation.y = 0.18;
  laptopBase.castShadow = true;
  laptopBase.receiveShadow = true;
  scene.add(laptopBase);

  const screenTex = createLaptopScreenTexture();
  const laptopLid = new THREE.Group();
  laptopLid.position.set(-0.11, 0.84, 0.18);
  laptopLid.rotation.y = 0.18;
  laptopLid.rotation.x = -0.22;
  const lidGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.44, 0.28),
    new THREE.MeshBasicMaterial({ map: screenTex })
  );
  lidGlow.position.set(0, 0.15, 0.011);
  laptopLid.add(lidGlow);
  scene.add(laptopLid);

  // Ceramic Coffee Mug (rests at y=0.82)
  const mug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.05, 0.12, 10),
    new THREE.MeshStandardMaterial({ color: 0xece5d5, roughness: 0.45 })
  );
  mug.position.set(0.28, 0.88, 0.38);
  mug.castShadow = true;
  mug.receiveShadow = true;
  scene.add(mug);

  // Brass Desk Lamp (rests at y=0.82)
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a34f, roughness: 0.35, metalness: 0.72, flatShading: true });
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.10, 0.024, 10), brassMat);
  lampBase.position.set(0.06, 0.832, 0.18);
  lampBase.castShadow = true;
  scene.add(lampBase);

  const lampArm = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.55, 6), brassMat);
  lampArm.position.set(0.06, 1.10, 0.20);
  lampArm.rotation.z = -0.32;
  lampArm.castShadow = true;
  scene.add(lampArm);

  const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.16, 10, 1, true), brassMat);
  lampShade.position.set(0.14, 1.34, 0.22);
  lampShade.rotation.z = 0.55;
  lampShade.castShadow = true;
  scene.add(lampShade);

  // Tech Notebook on table
  const notebook = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.02, 0.22),
    new THREE.MeshStandardMaterial({ color: 0x1d707a, roughness: 0.75, flatShading: true })
  );
  notebook.position.set(0.44, 0.83, 0.26);
  notebook.rotation.y = -0.12;
  notebook.castShadow = true;
  notebook.receiveShadow = true;
  scene.add(notebook);

  // -------------------------------------------------------------
  // RENDER FUNCTION (CALIBRATED FOR BALANCED 9:16 VERTICAL CINEMATOGRAPHY)
  // -------------------------------------------------------------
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
      headTurn: ctxState.tariqTurn || 0.10,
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

    // Camera Presets for Native 1080x1920 (9:16 vertical view)
    if (camMode === 'dev_cu') {
      camera.fov = 34;
      camera.position.set(-0.28, 1.25, 2.05);
      camera.lookAt(-0.52, 1.20, -0.08);
    } else if (camMode === 'dev_cu_push') {
      const zPull = pushZoom * shotProgress;
      camera.fov = 34 - zPull * 3.0;
      camera.position.set(-0.28 - zPull * 0.05, 1.25, 2.05 - zPull * 0.20);
      camera.lookAt(-0.52, 1.20, -0.08);
    } else if (camMode === 'kip_cu') {
      const zPull = pushZoom * shotProgress;
      camera.fov = 33 - zPull * 2.0;
      camera.position.set(0.28, 1.10, 2.15 - zPull * 0.15);
      camera.lookAt(0.52, 1.00, -0.08);
    } else {
      // studio_wide: Balanced 2-character shot with full vertical room depth
      camera.fov = 44;
      camera.position.set(0.0, 1.18, 2.95);
      camera.lookAt(0.0, 1.00, 0.12);
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  return { renderAt };
}
