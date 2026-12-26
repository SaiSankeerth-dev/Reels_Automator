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
// 1. MAIN HUMAN CHARACTER (MATCHING REFERENCE EXACTLY)
// Low-poly young male: dark spiky hair, angular peach face,
// small vertical eyes, blue clothing, NO helmet, NO glasses!
// -------------------------------------------------------------
function buildHumanCharacter() {
  const root = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xe8a882, // Peach-toned facial material matching reference
    roughness: 0.65,
    metalness: 0.02,
    flatShading: true,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x1a1619, // Dark spiky hair
    roughness: 0.85,
    metalness: 0.02,
    flatShading: true,
  });
  const clothMat = new THREE.MeshStandardMaterial({
    color: 0x27477d, // Royal/navy blue clothing matching reference
    roughness: 0.72,
    metalness: 0.05,
    flatShading: true,
  });
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0xa4b9dc, // Light periwinkle collar trim
    roughness: 0.65,
    flatShading: true,
  });
  const pantsMat = new THREE.MeshStandardMaterial({
    color: 0x161d2b,
    roughness: 0.85,
    flatShading: true,
  });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111116 });
  const mouthMat = new THREE.MeshBasicMaterial({ color: 0x2c1516 });

  // Pelvis & Seated Thighs (Hips at y=0.54, thighs extend forward under desk)
  const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.16, 0.32), pantsMat);
  pelvis.position.set(0, 0.54, 0);
  pelvis.castShadow = true;
  root.add(pelvis);

  const leftThigh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.36), pantsMat);
  leftThigh.position.set(-0.14, 0.52, 0.16);
  leftThigh.castShadow = true;
  root.add(leftThigh);

  const rightThigh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.36), pantsMat);
  rightThigh.position.set(0.14, 0.52, 0.16);
  rightThigh.castShadow = true;
  root.add(rightThigh);

  // Lower Legs & Feet to floor
  const leftCalf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 0.15), pantsMat);
  leftCalf.position.set(-0.14, 0.24, 0.30);
  leftCalf.castShadow = true;
  root.add(leftCalf);

  const rightCalf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 0.15), pantsMat);
  rightCalf.position.set(0.14, 0.24, 0.30);
  rightCalf.castShadow = true;
  root.add(rightCalf);

  // Torso (Blue clothing matching reference)
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.52, 0.30), clothMat);
  torso.position.set(0, 0.86, 0.0);
  torso.castShadow = true;
  root.add(torso);

  const collar = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.10, 0.06), collarMat);
  collar.position.set(0, 1.08, 0.14);
  root.add(collar);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.14, 6), skinMat);
  neck.position.set(0, 1.16, 0.02);
  root.add(neck);

  // Head Assembly
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.34, 0.04);

  // Angular Low-poly Face Mesh (Peach tone, faceted)
  const headMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.23, 1), skinMat);
  headMesh.scale.set(0.96, 1.12, 1.02);
  headMesh.castShadow = true;
  headGroup.add(headMesh);

  // Low-poly Nose facet
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.08, 4), skinMat);
  nose.position.set(0, 0.01, 0.23);
  nose.rotation.x = Math.PI / 4;
  headGroup.add(nose);

  // Small Vertical Rectangular Eyes (Matching reference)
  const eyeLeft = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.055, 0.02), eyeMat);
  eyeLeft.position.set(-0.085, 0.045, 0.22);
  headGroup.add(eyeLeft);

  const eyeRight = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.055, 0.02), eyeMat);
  eyeRight.position.set(0.085, 0.045, 0.22);
  headGroup.add(eyeRight);

  // Simple speaking mouth
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.032, 0.025), mouthMat);
  mouth.position.set(0, -0.09, 0.215);
  headGroup.add(mouth);

  // DARK SPIKY HAIR (Faceted low-poly hair spikes matching reference)
  const hairGroup = new THREE.Group();
  const hairSpikes = [
    // Center crest spikes
    { pos: [0, 0.22, 0.06], rot: [-0.30, 0, 0], scale: [0.12, 0.24, 0.14] },
    { pos: [0, 0.26, -0.06], rot: [-0.55, 0, 0], scale: [0.13, 0.26, 0.14] },
    { pos: [0, 0.22, -0.16], rot: [-0.80, 0, 0], scale: [0.12, 0.22, 0.14] },
    // Left angled spikes
    { pos: [-0.10, 0.22, 0.07], rot: [-0.25, 0, 0.35], scale: [0.11, 0.23, 0.13] },
    { pos: [-0.14, 0.24, -0.05], rot: [-0.50, 0, 0.42], scale: [0.12, 0.25, 0.13] },
    { pos: [-0.13, 0.18, -0.15], rot: [-0.75, 0, 0.32], scale: [0.11, 0.22, 0.12] },
    { pos: [-0.18, 0.10, 0.03], rot: [0, 0, 0.48], scale: [0.10, 0.19, 0.12] },
    { pos: [-0.08, 0.16, 0.14], rot: [-0.15, 0, 0.25], scale: [0.09, 0.18, 0.11] },
    // Right angled spikes
    { pos: [0.10, 0.22, 0.07], rot: [-0.25, 0, -0.35], scale: [0.11, 0.23, 0.13] },
    { pos: [0.14, 0.24, -0.05], rot: [-0.50, 0, -0.42], scale: [0.12, 0.25, 0.13] },
    { pos: [0.13, 0.18, -0.15], rot: [-0.75, 0, -0.32], scale: [0.11, 0.22, 0.12] },
    { pos: [0.18, 0.10, 0.03], rot: [0, 0, -0.48], scale: [0.10, 0.19, 0.12] },
    { pos: [0.08, 0.16, 0.14], rot: [-0.15, 0, -0.25], scale: [0.09, 0.18, 0.11] },
    // Back base hair volume
    { pos: [0, 0.06, -0.18], rot: [-0.95, 0, 0], scale: [0.24, 0.26, 0.16] },
  ];

  hairSpikes.forEach((s) => {
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.22, 4), hairMat);
    spike.position.set(s.pos[0], s.pos[1], s.pos[2]);
    spike.rotation.set(s.rot[0], s.rot[1], s.rot[2]);
    spike.scale.set(s.scale[0] / 0.10, s.scale[1] / 0.22, s.scale[2] / 0.10);
    spike.castShadow = true;
    hairGroup.add(spike);
  });
  headGroup.add(hairGroup);
  root.add(headGroup);

  // Left & Right Arms (blue sweater sleeves with hands resting forward on table)
  const leftUpperArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.28, 0.12), clothMat);
  leftUpperArm.position.set(-0.31, 0.98, 0.06);
  leftUpperArm.rotation.x = 0.45;
  leftUpperArm.rotation.z = 0.15;
  leftUpperArm.castShadow = true;
  root.add(leftUpperArm);

  const leftForearm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 0.28), clothMat);
  leftForearm.position.set(-0.28, 0.85, 0.24);
  leftForearm.castShadow = true;
  root.add(leftForearm);

  const leftHand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.10), skinMat);
  leftHand.position.set(-0.28, 0.84, 0.38);
  leftHand.castShadow = true;
  root.add(leftHand);

  const rightUpperArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.28, 0.12), clothMat);
  rightUpperArm.position.set(0.31, 0.98, 0.06);
  rightUpperArm.rotation.x = 0.45;
  rightUpperArm.rotation.z = -0.15;
  rightUpperArm.castShadow = true;
  root.add(rightUpperArm);

  const rightForearm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 0.28), clothMat);
  rightForearm.position.set(0.24, 0.85, 0.24);
  rightForearm.rotation.y = -0.25;
  rightForearm.castShadow = true;
  root.add(rightForearm);

  const rightHand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.10), skinMat);
  rightHand.position.set(0.20, 0.84, 0.38);
  rightHand.castShadow = true;
  root.add(rightHand);

  function setState({ mouthAmp = 0, blink = 0, headTurn = 0, t = 0 }) {
    mouth.scale.set(1.0, 1.0 + mouthAmp * 2.2, 1.0);
    const bScale = clamp(1 - blink, 0.08, 1);
    eyeLeft.scale.y = bScale;
    eyeRight.scale.y = bScale;
    headGroup.rotation.y = headTurn + Math.sin(t * 1.8) * 0.02;
    headGroup.rotation.x = Math.sin(t * 1.2) * 0.015;
  }

  return { root, setState };
}

// -------------------------------------------------------------
// 2. ORANGE AI ROBOT CHARACTER (MATCHING REFERENCE EXACTLY)
// Compact rectangular box body, coral-orange front, warm yellow
// sides, two vertical black slit eyes, rectangular side module.
// -------------------------------------------------------------
function buildOrangeRobot() {
  const root = new THREE.Group();
  const bodyGrp = new THREE.Group();
  root.add(bodyGrp);

  const coralFrontMat = new THREE.MeshStandardMaterial({
    color: 0xdf5a3c, // Coral-orange matching reference front
    roughness: 0.62,
    metalness: 0.04,
    flatShading: true,
  });
  const yellowSideMat = new THREE.MeshStandardMaterial({
    color: 0xf59838, // Warm yellow-orange matching reference side highlight
    roughness: 0.58,
    metalness: 0.05,
    flatShading: true,
  });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111115 });

  // Central Rectangular Box Body (Compact & friendly proportions: 0.48w x 0.40h x 0.32d)
  const bodyMesh = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.40, 0.32), coralFrontMat);
  bodyMesh.position.set(0, 0.98, 0);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  bodyGrp.add(bodyMesh);

  // Warm Yellow-Orange Top & Right Highlight Facets
  const topPlate = new THREE.Mesh(new THREE.BoxGeometry(0.482, 0.06, 0.322), yellowSideMat);
  topPlate.position.set(0, 1.17, 0);
  bodyGrp.add(topPlate);

  const rightSidePlate = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.395, 0.322), yellowSideMat);
  rightSidePlate.position.set(0.23, 0.98, 0);
  bodyGrp.add(rightSidePlate);

  // Two Simple Vertical Black Rectangular Eyes
  const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.105, 0.02), eyeMat);
  leftEye.position.set(-0.11, 1.05, 0.162);
  bodyGrp.add(leftEye);

  const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.105, 0.02), eyeMat);
  rightEye.position.set(0.11, 1.05, 0.162);
  bodyGrp.add(rightEye);

  // Small Rectangular Side Module on the right side
  const sideModule = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.14), yellowSideMat);
  sideModule.position.set(0.27, 0.96, 0.02);
  sideModule.castShadow = true;
  bodyGrp.add(sideModule);

  // Short Block-shaped Legs
  const legMat = new THREE.MeshStandardMaterial({
    color: 0xcc4b2e,
    roughness: 0.70,
    flatShading: true,
  });
  const legL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.18, 0.14), legMat);
  legL.position.set(-0.13, 0.69, 0);
  legL.castShadow = true;
  bodyGrp.add(legL);

  const legR = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.18, 0.14), legMat);
  legR.position.set(0.13, 0.69, 0);
  legR.castShadow = true;
  bodyGrp.add(legR);

  function setState({ mouthAmp = 0, blink = 0, tilt = 0, hop = 0, t = 0 }) {
    bodyGrp.position.y = hop + mouthAmp * 0.025;
    bodyGrp.rotation.z = tilt + Math.sin(t * 1.5) * 0.035;

    const bScale = clamp(1 - blink, 0.05, 1);
    leftEye.scale.y = bScale;
    rightEye.scale.y = bScale;
  }

  return { root, setState };
}

// -------------------------------------------------------------
// 3. CHAIR HELPER (REALISTIC ERGONOMIC SEATING)
// -------------------------------------------------------------
function buildChair(color = 0x182035) {
  const grp = new THREE.Group();
  const fabricMat = new THREE.MeshStandardMaterial({ color, roughness: 0.82, flatShading: true });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x111625, roughness: 0.45, metalness: 0.7 });

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.08, 0.48), fabricMat);
  seat.position.set(0, 0.50, 0);
  seat.castShadow = true;
  seat.receiveShadow = true;
  grp.add(seat);

  const back = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.55, 0.08), fabricMat);
  back.position.set(0, 0.82, -0.22);
  back.rotation.x = -0.08;
  back.castShadow = true;
  grp.add(back);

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
// 4. ENVIRONMENT: DEEP BLUE/PURPLE CINEMATIC WORLD WITH
// HIGH GOLDEN BOKEH GARLAND, WINDOW MULLIONS & DISTANT CITY
// -------------------------------------------------------------
function buildCinematicEnvironment(scene) {
  const bgMat = new THREE.MeshBasicMaterial({ color: 0x090b1c });
  const backPlane = new THREE.Mesh(new THREE.PlaneGeometry(24, 16), bgMat);
  backPlane.position.set(0, 3.5, -3.2);
  scene.add(backPlane);

  // Large Architectural Studio Window Frame & Mullions
  const windowFrameMat = new THREE.MeshStandardMaterial({ color: 0x0f152a, roughness: 0.8 });
  const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.08, 6.0, 0.10), windowFrameMat);
  mullionV.position.set(0.65, 3.0, -2.8);
  scene.add(mullionV);

  const mullionH = new THREE.Mesh(new THREE.BoxGeometry(8.0, 0.08, 0.10), windowFrameMat);
  mullionH.position.set(0.0, 3.4, -2.8);
  scene.add(mullionH);

  // Distant City Skyline Silhouettes with glowing amber window specks
  const cityGroup = new THREE.Group();
  const cityRng = mulberry32(404);
  const cityBuildings = 14;
  for (let i = 0; i < cityBuildings; i++) {
    const bw = 0.35 + cityRng() * 0.40;
    const bh = 1.0 + cityRng() * 1.6;
    const bx = -3.2 + i * 0.48;
    const bMesh = new THREE.Mesh(
      new THREE.BoxGeometry(bw, bh, 0.2),
      new THREE.MeshBasicMaterial({ color: 0x0c1126 })
    );
    bMesh.position.set(bx, 0.5 + bh * 0.5, -2.9);
    cityGroup.add(bMesh);

    for (let w = 0; w < 6; w++) {
      if (cityRng() > 0.4) {
        const winDot = new THREE.Mesh(
          new THREE.PlaneGeometry(0.03, 0.03),
          new THREE.MeshBasicMaterial({ color: cityRng() > 0.5 ? 0xffbe55 : 0x4cc9f0 })
        );
        winDot.position.set(bx - bw * 0.3 + cityRng() * (bw * 0.6), 0.7 + cityRng() * (bh - 0.3), -2.79);
        cityGroup.add(winDot);
      }
    }
  }
  scene.add(cityGroup);

  // GOLDEN BOKEH GARLAND (Positioned high at y=3.00m, framing the top border above subtitles!)
  const garlandGroup = new THREE.Group();
  const garlandY = 3.05;
  const bokehGarland = [
    { x: -1.50, y: garlandY + 0.12, r: 0.19, color: 0xffe29a, opacity: 0.90 },
    { x: -0.78, y: garlandY + 0.02, r: 0.23, color: 0xffd068, opacity: 0.96 },
    { x: 0.0, y: garlandY - 0.04, r: 0.25, color: 0xffeaab, opacity: 0.98 },
    { x: 0.78, y: garlandY + 0.03, r: 0.22, color: 0xffc857, opacity: 0.94 },
    { x: 1.50, y: garlandY + 0.14, r: 0.19, color: 0xffe6a3, opacity: 0.88 },
  ];

  bokehGarland.forEach((b) => {
    // Inner bright core
    const coreMat = new THREE.MeshBasicMaterial({
      color: b.color,
      transparent: true,
      opacity: b.opacity,
    });
    const core = new THREE.Mesh(new THREE.CircleGeometry(b.r, 24), coreMat);
    core.position.set(b.x, b.y, -2.5);
    garlandGroup.add(core);

    // Mid soft glow halo
    const haloMat = new THREE.MeshBasicMaterial({
      color: b.color,
      transparent: true,
      opacity: b.opacity * 0.40,
    });
    const halo = new THREE.Mesh(new THREE.CircleGeometry(b.r * 1.55, 24), haloMat);
    halo.position.set(b.x, b.y, -2.52);
    garlandGroup.add(halo);

    // Outer soft bokeh bloom
    const bloomMat = new THREE.MeshBasicMaterial({
      color: b.color,
      transparent: true,
      opacity: b.opacity * 0.18,
    });
    const bloom = new THREE.Mesh(new THREE.CircleGeometry(b.r * 2.2, 24), bloomMat);
    bloom.position.set(b.x, b.y, -2.54);
    garlandGroup.add(bloom);
  });

  // Floating soft bokeh discs of varying depth
  const bokehRng = mulberry32(888);
  const bokehColors = [0xffd068, 0x4cc9f0, 0xf77f00, 0xe0aaff, 0xffbe76];
  for (let i = 0; i < 24; i++) {
    const rad = 0.06 + bokehRng() * 0.15;
    const mat = new THREE.MeshBasicMaterial({
      color: bokehColors[i % bokehColors.length],
      transparent: true,
      opacity: 0.22 + bokehRng() * 0.38,
    });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(rad, 16), mat);
    disc.position.set(-2.8 + bokehRng() * 5.6, 1.2 + bokehRng() * 2.8, -2.4 - bokehRng() * 0.4);
    garlandGroup.add(disc);
  }
  scene.add(garlandGroup);

  return { garlandGroup };
}

// -------------------------------------------------------------
// 5. EXPORT initStudioStage (HyperFrames Standard API)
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
  renderer.toneMappingExposure = 1.25;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x090b1c);
  scene.fog = new THREE.FogExp2(0x090b1c, 0.04);

  const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 45);

  // LIGHTING: MATCHING THE CINEMATIC BLUE/PURPLE & WARM HIGHLIGHTS
  const hemi = new THREE.HemisphereLight(0x35285e, 0x090b1a, 0.95);
  scene.add(hemi);

  // Soft warm key lighting from front-right
  const keyFill = new THREE.DirectionalLight(0xffe0b2, 1.45);
  keyFill.position.set(2.4, 3.2, 3.2);
  keyFill.castShadow = true;
  keyFill.shadow.mapSize.set(1024, 1024);
  scene.add(keyFill);

  // Cool cyan/blue rim lighting from back-left (hair highlight & robot edge)
  const rimLight = new THREE.DirectionalLight(0x4cc9f0, 1.75);
  rimLight.position.set(-2.6, 3.6, -2.2);
  scene.add(rimLight);

  // Soft warm fill light
  const fillLight = new THREE.DirectionalLight(0xffbe76, 0.55);
  fillLight.position.set(-1.8, 2.2, 2.8);
  scene.add(fillLight);

  // Build the cinematic blue/purple environment
  const { garlandGroup } = buildCinematicEnvironment(scene);

  // Ground Floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 14),
    new THREE.MeshStandardMaterial({ color: 0x070914, roughness: 0.88 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Chairs behind table
  const humanChair = buildChair(0x182035);
  humanChair.position.set(-0.48, 0, -0.06);
  humanChair.rotation.y = 0.18;
  scene.add(humanChair);

  const robotChair = buildChair(0x202435);
  robotChair.position.set(0.48, 0.04, -0.06);
  robotChair.rotation.y = -0.18;
  scene.add(robotChair);

  // Characters
  const human = buildHumanCharacter();
  human.root.position.set(-0.48, 0.0, -0.06);
  human.root.rotation.y = 0.22;
  scene.add(human.root);

  const robot = buildOrangeRobot();
  robot.root.position.set(0.48, 0.0, -0.06);
  robot.root.rotation.y = -0.22;
  scene.add(robot.root);

  // Foreground Studio Table & Props
  const deskGroup = new THREE.Group();
  scene.add(deskGroup);

  const deskTopMat = new THREE.MeshStandardMaterial({
    color: 0x222a3d,
    roughness: 0.65,
    metalness: 0.08,
    flatShading: true,
  });
  const deskLegMat = new THREE.MeshStandardMaterial({
    color: 0x111625,
    roughness: 0.55,
    metalness: 0.65,
    flatShading: true,
  });

  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.10, 0.06, 0.48), deskTopMat);
  deskTop.position.set(0.0, 0.79, 0.32);
  deskTop.receiveShadow = true;
  deskTop.castShadow = true;
  deskGroup.add(deskTop);

  const legCoords = [
    [-0.95, 0.12],
    [0.95, 0.12],
    [-0.95, 0.52],
    [0.95, 0.52],
  ];
  legCoords.forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.76, 8), deskLegMat);
    leg.position.set(lx, 0.38, lz);
    leg.castShadow = true;
    leg.receiveShadow = true;
    deskGroup.add(leg);
  });

  // Desk Laptop
  const laptopBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.02, 0.32),
    new THREE.MeshStandardMaterial({ color: 0x161d2d, roughness: 0.4, metalness: 0.5 })
  );
  laptopBase.position.set(-0.12, 0.83, 0.30);
  laptopBase.rotation.y = 0.18;
  laptopBase.castShadow = true;
  laptopBase.receiveShadow = true;
  scene.add(laptopBase);

  const screenTex = createLaptopScreenTexture();
  const laptopLid = new THREE.Group();
  laptopLid.position.set(-0.09, 0.84, 0.16);
  laptopLid.rotation.y = 0.18;
  laptopLid.rotation.x = -0.22;
  const lidGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.44, 0.28),
    new THREE.MeshBasicMaterial({ map: screenTex })
  );
  lidGlow.position.set(0, 0.15, 0.011);
  laptopLid.add(lidGlow);
  scene.add(laptopLid);

  // Ceramic Coffee Mug
  const mug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.05, 0.12, 10),
    new THREE.MeshStandardMaterial({ color: 0xece5d5, roughness: 0.45 })
  );
  mug.position.set(0.24, 0.88, 0.36);
  mug.castShadow = true;
  mug.receiveShadow = true;
  scene.add(mug);

  // -------------------------------------------------------------
  // RENDER FUNCTION (CALIBRATED TO REFERENCE CINEMATOGRAPHY)
  // -------------------------------------------------------------
  function renderAt(t, ctxState = {}) {
    const camMode = ctxState.cam || 'studio_wide';
    const shotProgress = clamp(ctxState.shotProgress || 0, 0, 1);
    const pushZoom = ctxState.pushZoom || 0;

    // Blink cycles
    const blinkT = (t * 0.28) % 1;
    const hBlink = smoothstep(0.92, 0.96, blinkT) * (1 - smoothstep(0.96, 1.0, blinkT));
    const rBlinkT = ((t + 1.2) * 0.25) % 1;
    const rBlink = smoothstep(0.93, 0.965, rBlinkT) * (1 - smoothstep(0.965, 1.0, rBlinkT));

    // Character updates
    human.setState({
      mouthAmp: ctxState.tariqAmp || 0,
      blink: hBlink,
      headTurn: ctxState.tariqTurn || 0.10,
      t,
    });

    robot.setState({
      mouthAmp: ctxState.claudeAmp || 0,
      blink: rBlink,
      tilt: ctxState.claudeTilt || 0,
      hop: ctxState.claudeHop || 0,
      t,
    });

    // Gentle bokeh garland subtle drift
    garlandGroup.position.y = Math.sin(t * 0.4) * 0.025;

    // Camera Presets for Native 1080x1920 (9:16 vertical view)
    if (camMode === 'dev_cu') {
      // Human Medium Close-up
      camera.fov = 34;
      camera.position.set(-0.25, 1.26, 1.95);
      camera.lookAt(-0.48, 1.22, -0.06);
    } else if (camMode === 'dev_cu_push') {
      const zPull = pushZoom * shotProgress;
      camera.fov = 34 - zPull * 3.0;
      camera.position.set(-0.25 - zPull * 0.04, 1.26, 1.95 - zPull * 0.20);
      camera.lookAt(-0.48, 1.22, -0.06);
    } else if (camMode === 'kip_cu') {
      // Orange Robot Close-up (Framed with natural breathing room)
      const zPull = pushZoom * shotProgress;
      camera.fov = 33 - zPull * 2.0;
      camera.position.set(0.24, 1.08, 2.05 - zPull * 0.15);
      camera.lookAt(0.48, 1.04, -0.06);
    } else {
      // studio_wide: Balanced 2-character shot with full room bokeh garland
      camera.fov = 44;
      camera.position.set(0.0, 1.20, 2.95);
      camera.lookAt(0.0, 1.02, 0.10);
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  return { renderAt };
}
