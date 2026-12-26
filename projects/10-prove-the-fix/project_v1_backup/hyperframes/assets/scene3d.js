import * as THREE from '../lib/three.module.min.js';
import { getShotAt, getAudioAmpsAt } from './timeline_data.js';

/**
 * 3D STUDIO STAGE ENGINE — "Prove The Fix" (Project 10)
 * 
 * Features:
 * 1. TARIQ VANCE (Developer) — Canonical teal beanie (#2A7F8E), circular gold glasses (#D4A34F),
 *    headphones, teal bomber jacket, dual-axis gaze tracking, typing, chin tap, deadpan camera stare.
 * 2. CLAUDE PIXEL MASCOT — 3D clay voxel mascot (#D96B43), 4 pillar legs, dual square eyes,
 *    independent arm tabs, celebratory hops, awkward eye-aversion, stunned freeze, thinking state.
 * 3. REALISTIC WORKSTATION — Live terminal with Jest test runner (PASS -> FAIL),
 *    dynamic red alarm monitor bounce PointLight, backlit keyboard, optical mouse, candle glow.
 * 4. CINEMATOGRAPHY — Handheld Steadicam micro-drift, OTS, punch-in, slow 4th-wall zoom, end framing.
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

// -------------------------------------------------------------
// 1. LIVE FUNCTIONAL TERMINAL CANVAS TEXTURE (JEST TEST RUNNER)
// -------------------------------------------------------------
function createLiveTerminalTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  function update(t) {
    // Terminal background
    ctx.fillStyle = (t >= 9.4 && t < 13.0) ? '#1f0d10' : '#080d1a';
    ctx.fillRect(0, 0, 1024, 640);

    // Top window title bar
    ctx.fillStyle = (t >= 9.4 && t < 13.0) ? '#381216' : '#151f33';
    ctx.fillRect(0, 0, 1024, 46);

    // Window controls (Mac/Linux dots)
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(26, 23, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(50, 23, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#10b981'; ctx.beginPath(); ctx.arc(74, 23, 7, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px "JetBrains Mono", monospace';
    ctx.fillText('bash · tariq@checkout-service: ~ (jest --coverage)', 106, 30);

    ctx.font = '18px "JetBrains Mono", monospace';
    let y = 80;
    const lineHeight = 30;
    const blinkCursor = Math.floor(t * 3.0) % 2 === 0;

    if (t < 3.4) {
      // Act 1: Git commit "fix"
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('tariq@checkout-service:~$ git log -1 --stat', 32, y); y += lineHeight + 4;
      ctx.fillStyle = '#fbbf24';
      ctx.fillText('commit a8f42e1 "fix(checkout): resolve race condition in billing queue"', 32, y); y += lineHeight;
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('Author: Claude AI Agent <agent@local>', 32, y); y += lineHeight;
      ctx.fillStyle = '#64748b';
      ctx.fillText('------------------------------------------------------------------', 32, y); y += lineHeight;
      ctx.fillStyle = '#34d399';
      ctx.fillText(' src/checkout/queue.ts | 3 ++-', 32, y); y += lineHeight;
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(` 1 file changed, 2 insertions(+), 1 deletion(-)${blinkCursor ? '_' : ''}`, 32, y);
    } else if (t < 8.6) {
      // Act 2: Running the test suite
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('tariq@checkout-service:~$ npm test', 32, y); y += lineHeight + 4;
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('> jest --runInBand --detectOpenHandles', 32, y); y += lineHeight + 8;

      ctx.fillStyle = '#34d399';
      ctx.fillText('PASS  src/cart/calculate.test.ts (1.1s)', 32, y); y += lineHeight;
      ctx.fillText('PASS  src/auth/jwt.test.ts (0.8s)', 32, y); y += lineHeight;
      
      if (t >= 7.8) {
        ctx.fillStyle = '#fbbf24';
        ctx.fillText(`RUNS  src/checkout/concurrency.test.ts [10,000 VUs]${blinkCursor ? '_' : ''}`, 32, y);
      }
    } else if (t < 13.0) {
      // Act 3: Catastrophic Test Failure!
      ctx.fillStyle = '#f87171';
      ctx.fillText('FAIL  src/checkout/concurrency.test.ts (2.8s)', 32, y); y += lineHeight + 6;

      ctx.fillStyle = '#ef4444';
      ctx.fillText('● Checkout Flow › concurrent checkouts under load', 32, y); y += lineHeight;
      ctx.fillStyle = '#fca5a5';
      ctx.fillText('  Error: Expected status 200 OK, received 500 Internal Server Error', 48, y); y += lineHeight;
      ctx.fillText('  DeadlockDetectedError: Transaction aborted by PostgreSQL engine', 48, y); y += lineHeight;
      ctx.fillText('  Connection pool exhausted: 100/100 active connections in deadlock', 48, y); y += lineHeight + 8;

      ctx.fillStyle = '#f87171';
      ctx.fillText('Test Suites: 1 failed, 2 passed, 3 total', 32, y); y += lineHeight;
      ctx.fillText('Tests:       1 failed, 14 passed, 15 total', 32, y); y += lineHeight;
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`Snapshots:   0 total · Time: 4.821 s${blinkCursor ? '_' : ''}`, 32, y);
    } else {
      // Act 4: Post-failure state
      ctx.fillStyle = '#f87171';
      ctx.fillText('FAIL  src/checkout/concurrency.test.ts', 32, y); y += lineHeight + 4;
      ctx.fillStyle = '#ef4444';
      ctx.fillText('DeadlockDetectedError: Transaction aborted', 32, y); y += lineHeight + 8;
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('tariq@checkout-service:~$ # awaiting AI explanation...', 32, y); y += lineHeight;
      ctx.fillStyle = '#a78bfa';
      ctx.fillText(`[EVAL STATUS] Assertion Failed: "Fixed" != Verified${blinkCursor ? '_' : ''}`, 32, y);
    }

    texture.needsUpdate = true;
  }

  return { texture, update };
}

// -------------------------------------------------------------
// 2. ARTICULATED HUMAN DEVELOPER (TARIQ VANCE)
// -------------------------------------------------------------
function buildTariq() {
  const root = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xc68b67,
    roughness: 0.72,
    metalness: 0.04,
    flatShading: true,
  });
  const skinDarkMat = new THREE.MeshStandardMaterial({
    color: 0x9a6344,
    roughness: 0.78,
    flatShading: true,
  });
  const beanieMat = new THREE.MeshStandardMaterial({
    color: 0x2a7f8e,
    roughness: 0.75,
    flatShading: true,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x181414,
    roughness: 0.85,
    flatShading: true,
  });
  const glassesMat = new THREE.MeshStandardMaterial({
    color: 0xd4a34f,
    metalness: 0.85,
    roughness: 0.25,
  });
  const jacketMat = new THREE.MeshStandardMaterial({
    color: 0x236d7a,
    roughness: 0.65,
    flatShading: true,
  });
  const shirtMat = new THREE.MeshStandardMaterial({
    color: 0xede8d0,
    roughness: 0.75,
    flatShading: true,
  });
  const pantsMat = new THREE.MeshStandardMaterial({
    color: 0x1e2430,
    roughness: 0.70,
    flatShading: true,
  });
  const headphoneMat = new THREE.MeshStandardMaterial({
    color: 0x111317,
    roughness: 0.35,
    metalness: 0.60,
  });

  // Pelvis / Hips
  const hips = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.20, 0.28), pantsMat);
  hips.position.set(0, 0.82, 0);
  root.add(hips);

  // Legs sitting on chair
  const upperLegL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.44), pantsMat);
  upperLegL.position.set(-0.12, 0.78, 0.20);
  root.add(upperLegL);

  const lowerLegL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.46, 0.14), pantsMat);
  lowerLegL.position.set(-0.12, 0.45, 0.40);
  root.add(lowerLegL);

  const upperLegR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.44), pantsMat);
  upperLegR.position.set(0.12, 0.78, 0.20);
  root.add(upperLegR);

  const lowerLegR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.46, 0.14), pantsMat);
  lowerLegR.position.set(0.12, 0.45, 0.40);
  root.add(lowerLegR);

  // Torso / Diaphragm
  const spine = new THREE.Group();
  spine.position.set(0, 0.90, 0);
  root.add(spine);

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.48, 0.30), shirtMat);
  torso.position.set(0, 0.24, 0);
  torso.castShadow = true;
  spine.add(torso);

  const jacketL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.49, 0.32), jacketMat);
  jacketL.position.set(-0.19, 0.24, 0.01);
  spine.add(jacketL);

  const jacketR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.49, 0.32), jacketMat);
  jacketR.position.set(0.19, 0.24, 0.01);
  spine.add(jacketR);

  // Head Pivot
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.52, 0.02);
  spine.add(headPivot);

  // Neck with Headphones resting around collar
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.10, 0.12, 8), skinMat);
  neck.position.set(0, 0.04, 0);
  headPivot.add(neck);

  const hpBand = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.022, 8, 16, Math.PI), headphoneMat);
  hpBand.position.set(0, 0.05, 0.02);
  hpBand.rotation.x = Math.PI * 0.45;
  headPivot.add(hpBand);

  const hpCupL = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 8), headphoneMat);
  hpCupL.position.set(-0.14, 0.05, 0.02);
  hpCupL.rotation.z = Math.PI * 0.5;
  headPivot.add(hpCupL);

  const hpCupR = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 8), headphoneMat);
  hpCupR.position.set(0.14, 0.05, 0.02);
  hpCupR.rotation.z = Math.PI * 0.5;
  headPivot.add(hpCupR);

  // Head Base Mesh
  const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.40, 0.34), skinMat);
  headMesh.position.set(0, 0.24, 0);
  headMesh.castShadow = true;
  headPivot.add(headMesh);

  // Chiseled Jaw & Beard
  const beardMat = new THREE.MeshStandardMaterial({ color: 0x1f1917, roughness: 0.85, flatShading: true });
  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.22), beardMat);
  jaw.position.set(0, 0.10, 0.07);
  headPivot.add(jaw);

  // Hair Curls under beanie
  for (let hx = -0.16; hx <= 0.16; hx += 0.08) {
    const curl = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), hairMat);
    curl.position.set(hx, 0.38, 0.16);
    headPivot.add(curl);
  }

  // Canonical Tilted Ocean-Teal Beanie (#2A7F8E)
  const beanieGroup = new THREE.Group();
  beanieGroup.position.set(0, 0.42, -0.02);
  beanieGroup.rotation.x = -0.12;
  headPivot.add(beanieGroup);

  const beanieBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.21, 0.12, 12), beanieMat);
  beanieGroup.add(beanieBrim);

  const beanieDome = new THREE.Mesh(new THREE.SphereGeometry(0.20, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.6), beanieMat);
  beanieDome.position.set(0, 0.06, -0.02);
  beanieGroup.add(beanieDome);

  // Circular Wireframe Gold Glasses (#D4A34F)
  const glassesGrp = new THREE.Group();
  glassesGrp.position.set(0, 0.25, 0.185);
  headPivot.add(glassesGrp);

  const rimGeom = new THREE.TorusGeometry(0.062, 0.008, 8, 18);
  const rimL = new THREE.Mesh(rimGeom, glassesMat);
  rimL.position.set(-0.09, 0, 0);
  glassesGrp.add(rimL);

  const rimR = new THREE.Mesh(rimGeom, glassesMat);
  rimR.position.set(0.09, 0, 0);
  glassesGrp.add(rimR);

  const bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.06, 6), glassesMat);
  bridge.rotation.z = Math.PI * 0.5;
  glassesGrp.add(bridge);

  // Eyes with Dynamic Gaze Tracking & Eyelids
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111317 });
  const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
  const eyes = [-0.09, 0.09].map((ex) => {
    const eyeGrp = new THREE.Group();
    eyeGrp.position.set(ex, 0.25, 0.175);
    headPivot.add(eyeGrp);

    const sclera = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.05), eyeWhiteMat);
    eyeGrp.add(sclera);

    const pupil = new THREE.Mesh(new THREE.PlaneGeometry(0.042, 0.042), eyeMat);
    pupil.position.set(0, 0, 0.002);
    eyeGrp.add(pupil);

    const lid = new THREE.Mesh(new THREE.PlaneGeometry(0.085, 0.04), skinDarkMat);
    lid.position.set(0, 0.04, 0.004);
    eyeGrp.add(lid);

    return { grp: eyeGrp, pupil, lid };
  });

  // Expressive Eyebrows
  const browMat = new THREE.MeshBasicMaterial({ color: 0x181414 });
  const brows = [-0.09, 0.09].map((bx, idx) => {
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.02), browMat);
    brow.position.set(bx, 0.32, 0.18);
    headPivot.add(brow);
    return brow;
  });

  // Clamped Dialogue Lip-Sync Mouth
  const mouthGrp = new THREE.Group();
  mouthGrp.position.set(0, 0.14, 0.18);
  headPivot.add(mouthGrp);

  const mouthBg = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.02), new THREE.MeshBasicMaterial({ color: 0x3d1a1a }));
  mouthGrp.add(mouthBg);

  const mouth = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.015), new THREE.MeshBasicMaterial({ color: 0x8a3838 }));
  mouth.position.set(0, 0, 0.001);
  mouthGrp.add(mouth);

  // Articulated Arms & Hands
  function buildArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.24, 0.40, 0);
    spine.add(shoulder);

    const bicep = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.24, 0.12), jacketMat);
    bicep.position.set(0, -0.12, 0);
    shoulder.add(bicep);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.24, 0);
    shoulder.add(elbow);

    const forearm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.22, 0.10), shirtMat);
    forearm.position.set(0, -0.10, 0);
    elbow.add(forearm);

    const wrist = new THREE.Group();
    wrist.position.set(0, -0.21, 0);
    elbow.add(wrist);

    // Hand palm
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.085, 0.035), skinMat);
    palm.position.set(0, -0.04, 0);
    wrist.add(palm);

    // Individual articulated fingers
    const thumbGrp = new THREE.Group();
    thumbGrp.position.set(side * 0.035, -0.02, 0.01);
    wrist.add(thumbGrp);
    const thumb = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.045, 0.025), skinMat);
    thumb.position.set(0, -0.02, 0);
    thumbGrp.add(thumb);

    const indexGrp = new THREE.Group();
    indexGrp.position.set(side * 0.02, -0.08, 0);
    wrist.add(indexGrp);
    const indexFinger = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.05, 0.02), skinMat);
    indexFinger.position.set(0, -0.025, 0);
    indexGrp.add(indexFinger);

    const middleGrp = new THREE.Group();
    middleGrp.position.set(0, -0.08, 0);
    wrist.add(middleGrp);
    const middleFinger = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.055, 0.02), skinMat);
    middleFinger.position.set(0, -0.027, 0);
    middleGrp.add(middleFinger);

    return { shoulder, elbow, wrist, hand: { thumbGrp, indexGrp, middleGrp } };
  }

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  function setState({ expr = 'calm', pose = 'typing', mouthAmp = 0, blink = 0, t = 0, headNod = 0, headTurn = 0, gazeX = 0, gazeY = 0 }) {
    // Diaphragm breathing
    const breath = Math.sin(t * 2.2) * 0.015;
    spine.position.y = 0.90 + breath;
    spine.rotation.x = -0.04 + breath * 0.3;

    headPivot.rotation.y = headTurn;
    headPivot.rotation.x = headNod;

    // Eyebrows
    brows.forEach((b, idx) => {
      const side = idx === 0 ? -1 : 1;
      if (expr === 'annoyed') {
        b.position.y = 0.30;
        b.rotation.z = side * -0.16;
      } else if (expr === 'skeptical') {
        b.position.y = idx === 0 ? 0.30 : 0.34;
        b.rotation.z = idx === 0 ? -0.14 : 0.18;
      } else if (expr === 'stunned') {
        b.position.y = 0.35;
        b.rotation.z = 0;
      } else {
        b.position.y = 0.32;
        b.rotation.z = side * 0.05;
      }
    });

    // Gaze tracking & eyelids
    eyes.forEach((e) => {
      e.pupil.position.x = gazeX * 0.02;
      e.pupil.position.y = gazeY * 0.015;
      const squint = (expr === 'annoyed' || expr === 'skeptical') ? 0.25 : 0.0;
      const closeAmt = Math.max(blink, squint);
      e.lid.scale.y = 0.20 + closeAmt * 1.6;
      e.lid.position.y = 0.04 - closeAmt * 0.025;
    });

    // Mouth lip sync
    const open = clamp(mouthAmp, 0, 0.85);
    if (expr === 'stunned') {
      mouthGrp.scale.set(0.9, 1.3, 1);
      mouth.scale.set(0.85, 1.1, 0.5);
    } else if (open > 0.05) {
      mouthGrp.scale.set(1.05 + open * 0.15, 0.5 + open * 0.7, 1);
      mouth.scale.set(0.9, 0.2 + open * 0.5, 0.5);
    } else {
      mouthGrp.scale.set(1.0, 0.4, 1);
      mouth.scale.set(0.8, 0.1, 0.3);
    }

    // Arm Poses
    if (pose === 'typing') {
      leftArm.shoulder.rotation.set(-0.62, 0, -0.16);
      leftArm.elbow.rotation.set(-0.88, 0, 0.12);
      rightArm.shoulder.rotation.set(-0.62, 0, 0.16);
      rightArm.elbow.rotation.set(-0.88, 0, -0.12);

      const typeFreq = t * 24.0;
      leftArm.hand.indexGrp.rotation.x = Math.sin(typeFreq) * 0.28;
      leftArm.hand.middleGrp.rotation.x = Math.cos(typeFreq * 0.8) * 0.24;
      rightArm.hand.indexGrp.rotation.x = Math.cos(typeFreq + 1.2) * 0.30;
      rightArm.hand.middleGrp.rotation.x = Math.sin(typeFreq * 0.9 + 0.8) * 0.25;
    } else if (pose === 'chin_tap') {
      leftArm.shoulder.rotation.set(-0.55, 0, -0.18);
      leftArm.elbow.rotation.set(-0.85, 0, 0.10);
      rightArm.shoulder.rotation.set(-0.88, 0.28, 0.24);
      rightArm.elbow.rotation.set(-1.42, 0, -0.35);
      rightArm.wrist.rotation.set(0.20, 0.35, 0);
      rightArm.hand.indexGrp.rotation.x = Math.sin(t * 8.0) * 0.12;
    } else if (pose === 'point') {
      leftArm.shoulder.rotation.set(-0.55, 0, -0.18);
      leftArm.elbow.rotation.set(-0.85, 0, 0.10);
      rightArm.shoulder.rotation.set(-0.75, 0.15, 0.10);
      rightArm.elbow.rotation.set(-0.45, 0, 0);
      rightArm.wrist.rotation.set(0.15, 0.10, 0);
      rightArm.hand.indexGrp.rotation.x = -0.10;
      rightArm.hand.middleGrp.rotation.x = 0.85;
    } else if (pose === 'disbelief' || pose === 'stunned') {
      // Hands flat on desk in shock
      leftArm.shoulder.rotation.set(-0.65, 0, -0.22);
      leftArm.elbow.rotation.set(-0.82, 0, 0.10);
      rightArm.shoulder.rotation.set(-0.65, 0, 0.22);
      rightArm.elbow.rotation.set(-0.82, 0, -0.10);
      leftArm.wrist.rotation.set(0, 0, 0);
      rightArm.wrist.rotation.set(0, 0, 0);
    } else {
      leftArm.shoulder.rotation.set(-0.60, 0, -0.18);
      leftArm.elbow.rotation.set(-0.88, 0, 0.12);
      rightArm.shoulder.rotation.set(-0.60, 0, 0.18);
      rightArm.elbow.rotation.set(-0.88, 0, -0.12);
    }
  }

  return { root, headPivot, setState };
}

// -------------------------------------------------------------
// 3. CLAUDE PIXEL-BLOCK MASCOT (ANIMATION SYSTEM & SQUASH-STRETCH)
// -------------------------------------------------------------
function buildClaudePixelMascot() {
  const root = new THREE.Group();
  const plinthGrp = new THREE.Group();
  root.add(plinthGrp);

  const bodyGrp = new THREE.Group();
  root.add(bodyGrp);

  const clayMat = new THREE.MeshStandardMaterial({
    color: 0xc87b55,
    roughness: 0.62,
    metalness: 0.02,
    flatShading: true,
  });
  const clayDarkMat = new THREE.MeshStandardMaterial({
    color: 0xaa6344,
    roughness: 0.68,
    metalness: 0.02,
    flatShading: true,
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x141416,
    roughness: 0.22,
    metalness: 0.15,
    flatShading: true,
  });

  const bodyMesh = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.38, 0.32), clayMat);
  bodyMesh.position.set(0, 0.33, 0);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  bodyGrp.add(bodyMesh);

  // Independent Articulated Left & Right Arm Tabs
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.29, 0.33, 0);
  bodyGrp.add(leftArmPivot);

  const leftArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.24), clayDarkMat);
  leftArmMesh.position.set(-0.09, 0, 0);
  leftArmPivot.add(leftArmMesh);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.29, 0.33, 0);
  bodyGrp.add(rightArmPivot);

  const rightArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.24), clayDarkMat);
  rightArmMesh.position.set(0.09, 0, 0);
  rightArmPivot.add(rightArmMesh);

  // 4 Pillar Legs
  const legGeom = new THREE.BoxGeometry(0.09, 0.16, 0.09);
  const legCoords = [
    [-0.19, -0.06],
    [-0.065, 0.06],
    [0.065, -0.06],
    [0.19, 0.06],
  ];
  const legs = legCoords.map(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeom, clayDarkMat);
    leg.position.set(lx, 0.08, lz);
    bodyGrp.add(leg);
    return leg;
  });

  // Dual Square Eyes
  const eyeGeom = new THREE.BoxGeometry(0.068, 0.068, 0.015);
  const leftEye = new THREE.Mesh(eyeGeom, eyeMat);
  leftEye.position.set(-0.13, 0.36, 0.165);
  bodyGrp.add(leftEye);

  const rightEye = new THREE.Mesh(eyeGeom, eyeMat);
  rightEye.position.set(0.13, 0.36, 0.165);
  bodyGrp.add(rightEye);

  // Mouth slit
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.014, 0.012), eyeMat);
  mouth.position.set(0, 0.25, 0.165);
  bodyGrp.add(mouth);

  function setState({ mouthAmp = 0, blink = 0, tilt = 0, hop = 0, armAction = 'rest', eyeShift = 0, isStunned = false, t = 0 }) {
    mouth.scale.set(1.0 + mouthAmp * 0.15, 1.0 + mouthAmp * 1.5, 1.0);

    // Eye blink & eye position
    const bScale = isStunned ? 1.3 : clamp(1 - blink, 0.08, 1);
    leftEye.scale.y = bScale;
    rightEye.scale.y = bScale;
    leftEye.position.x = -0.13 + eyeShift;
    rightEye.position.x = 0.13 + eyeShift;

    // Body Tilt
    bodyGrp.rotation.z = tilt;
    bodyGrp.rotation.y = Math.sin(t * 1.2) * 0.02;

    // Squash & Stretch
    if (hop > 0.001) {
      const hopPhase = Math.sin(t * 14.0);
      const stretchY = 1.0 + hopPhase * 0.12;
      const squashXZ = 1.0 / Math.sqrt(stretchY);
      bodyMesh.scale.set(squashXZ, stretchY, squashXZ);
      bodyGrp.position.y = hop * 0.08;
    } else {
      bodyMesh.scale.set(1, 1, 1);
      bodyGrp.position.y = 0;
    }

    // Arm actions
    if (armAction === 'shrug') {
      leftArmPivot.rotation.z = -0.48;
      rightArmPivot.rotation.z = 0.48;
    } else if (armAction === 'cheer') {
      leftArmPivot.rotation.z = -0.65 + Math.sin(t * 12.0) * 0.18;
      rightArmPivot.rotation.z = 0.65 + Math.cos(t * 12.0) * 0.18;
    } else {
      leftArmPivot.rotation.set(0, 0, 0);
      rightArmPivot.rotation.set(0, 0, 0);
    }

    // Legs
    if (mouthAmp > 0.08) {
      const stepT = t * 16.0;
      legs[0].position.y = 0.08 + Math.max(0, Math.sin(stepT)) * 0.015;
      legs[2].position.y = 0.08 + Math.max(0, Math.sin(stepT)) * 0.015;
      legs[1].position.y = 0.08 + Math.max(0, Math.cos(stepT)) * 0.015;
      legs[3].position.y = 0.08 + Math.max(0, Math.cos(stepT)) * 0.015;
    } else {
      legs.forEach((l) => (l.position.y = 0.08));
    }
  }

  return { root, setState };
}

// -------------------------------------------------------------
// 4. MAIN STUDIO STAGE INITIALIZER
// -------------------------------------------------------------
export function initStudioStage(canvas, { width = 1080, height = 1920 } = {}) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0f1d);
  scene.fog = new THREE.FogExp2(0x0a0f1d, 0.085);

  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
  camera.position.set(0, 1.85, 3.8);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  renderer.setSize(width, height, false);
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Key Light (Warm 3200K)
  const keyLight = new THREE.DirectionalLight(0xffecd2, 2.6);
  keyLight.position.set(2.4, 4.2, 3.2);
  keyLight.castShadow = true;
  scene.add(keyLight);

  // Cool Balcony Rim Light (Electric Indigo)
  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.8);
  rimLight.position.set(-2.8, 3.0, -2.2);
  scene.add(rimLight);

  // Monitor Bounce PointLight
  const screenLight = new THREE.PointLight(0x38bdf8, 2.2, 3.5);
  screenLight.position.set(-0.14, 1.25, 0.35);
  scene.add(screenLight);

  // Desktop Candle Glow PointLight
  const candleLight = new THREE.PointLight(0xff9922, 2.8, 2.8);
  candleLight.position.set(0.24, 1.15, 0.45);
  scene.add(candleLight);

  // Room Ambient Fill
  const ambientLight = new THREE.AmbientLight(0x131b2e, 1.4);
  scene.add(ambientLight);

  // Environment: Heavy Teak Studio Desk
  const deskMat = new THREE.MeshStandardMaterial({ color: 0x1a1512, roughness: 0.65, metalness: 0.08 });
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 1.1), deskMat);
  deskTop.position.set(0, 0.96, 0.1);
  deskTop.receiveShadow = true;
  scene.add(deskTop);

  // Ergonomic Chair Post
  const chairMat = new THREE.MeshStandardMaterial({ color: 0x111317, roughness: 0.7 });
  const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.65, 0.08), chairMat);
  chairBack.position.set(-0.78, 1.10, -0.22);
  scene.add(chairBack);

  const chairPost = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.70, 8), chairMat);
  chairPost.position.set(-0.78, 0.38, 0.14);
  scene.add(chairPost);

  // Laptop Base & Backlit Keyboard
  const laptopMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.7 });
  const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.016, 0.34), laptopMat);
  laptopBase.position.set(-0.14, 1.01, 0.14);
  laptopBase.rotation.y = 0.25;
  scene.add(laptopBase);

  const keyMat = new THREE.MeshStandardMaterial({ color: 0x334155, emissive: 0x38bdf8, emissiveIntensity: 0.4, roughness: 0.5 });
  const keyboard = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.005, 0.18), keyMat);
  keyboard.position.set(-0.14, 1.02, 0.10);
  keyboard.rotation.y = 0.25;
  scene.add(keyboard);

  // Optical Mouse
  const mouseMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.6 });
  const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.024, 0.10), mouseMat);
  mouse.position.set(0.18, 1.01, 0.24);
  mouse.rotation.y = -0.15;
  scene.add(mouse);

  // Ceramic Coffee Mug
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.10, 16), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3 }));
  mug.position.set(0.24, 1.05, -0.05);
  scene.add(mug);

  // Live Terminal Screen Lid
  const terminal = createLiveTerminalTexture();
  const screenMat = new THREE.MeshBasicMaterial({ map: terminal.texture });
  const laptopLid = new THREE.Group();
  laptopLid.position.set(-0.10, 1.02, -0.02);
  laptopLid.rotation.y = 0.25;
  laptopLid.rotation.x = -0.20;

  const lidBack = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.32, 0.015), laptopMat);
  lidBack.position.set(0, 0.16, 0);
  laptopLid.add(lidBack);

  const lidGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.30), screenMat);
  lidGlow.position.set(0, 0.16, 0.010);
  laptopLid.add(lidGlow);
  scene.add(laptopLid);

  // Claude's Tiered Mahogany Pedestal Plinth
  const plinthMat = new THREE.MeshStandardMaterial({ color: 0x3d1d11, roughness: 0.30, metalness: 0.06 });
  const plinthBase = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.05, 0.52), plinthMat);
  plinthBase.position.set(0.78, 0.99, 0.18);
  scene.add(plinthBase);

  const plinthTop = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.04, 0.46), plinthMat);
  plinthTop.position.set(0.78, 1.03, 0.18);
  scene.add(plinthTop);

  // Candle in Glass Jar
  const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.09, 16), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, roughness: 0.1 }));
  jar.position.set(0.24, 1.05, 0.45);
  scene.add(jar);

  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffdd44 }));
  flame.position.set(0.24, 1.08, 0.45);
  scene.add(flame);

  // Balcony Railing & Twinkling City Lights
  const railMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.4, metalness: 0.8 });
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.06, 0.06), railMat);
  topRail.position.set(0, 1.45, -1.8);
  scene.add(topRail);

  for (let rx = -1.9; rx <= 1.9; rx += 0.28) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.1, 8), railMat);
    bar.position.set(rx, 0.90, -1.8);
    scene.add(bar);
  }

  // Bokeh Background
  const bokehGroup = new THREE.Group();
  scene.add(bokehGroup);
  const bokehMat = new THREE.MeshBasicMaterial({ color: 0xffeaa7, transparent: true, opacity: 0.30 });
  const rng = mulberry32(777);
  for (let b = 0; b < 24; b++) {
    const bSphere = new THREE.Mesh(new THREE.SphereGeometry(0.06 + rng() * 0.12, 12, 12), bokehMat);
    bSphere.position.set((rng() - 0.5) * 6.0, 1.2 + rng() * 2.5, -4.5 - rng() * 2.0);
    bokehGroup.add(bSphere);
  }

  // Assemble Characters
  const tariq = buildTariq();
  tariq.root.position.set(-0.78, 0.0, 0.14);
  tariq.root.rotation.y = Math.PI * 0.40;
  scene.add(tariq.root);

  const claude = buildClaudePixelMascot();
  claude.root.position.set(0.78, 1.05, 0.18);
  claude.root.rotation.y = -Math.PI * 0.30;
  scene.add(claude.root);

  // MAIN RENDER LOOP (WITH ACTING, TERMINAL & CINEMATOGRAPHY)
  function renderAtTime(t) {
    const shot = getShotAt(t);
    const { tariqAmp, claudeAmp } = getAudioAmpsAt(t);

    // 1. Update Live Linux Terminal Screen Texture
    terminal.update(t);

    // 2. Dynamic Monitor Screen Bounce PointLight
    if (t >= 9.4 && t < 13.0) {
      // Crimson Alarm Pulse
      const alarmStrobe = 0.5 + 0.5 * Math.sin((t - 9.4) * 12.0);
      screenLight.color.setHex(0xef4444);
      screenLight.intensity = 4.2 + alarmStrobe * 1.8;
    } else if (t >= 13.0) {
      screenLight.color.setHex(0xf87171);
      screenLight.intensity = 2.0;
    } else {
      screenLight.color.setHex(0x38bdf8);
      screenLight.intensity = 2.2;
    }

    // 3. Ambient Candle Flicker
    const flicker = 1.0 + Math.sin(t * 14.0) * 0.08 + Math.cos(t * 22.0) * 0.05;
    candleLight.intensity = 2.6 * flicker;
    flame.scale.y = flicker;

    // 4. Character Blinks
    const tBlinkT = (t * 0.32) % 1;
    const tBlink = smoothstep(0.92, 0.96, tBlinkT) * (1 - smoothstep(0.96, 1.0, tBlinkT));

    const cBlinkT = ((t + 0.8) * 0.28) % 1;
    const cBlink = smoothstep(0.93, 0.965, cBlinkT) * (1 - smoothstep(0.965, 1.0, cBlinkT));

    // 5. Tariq Vance Acting Coordination
    let tExpr = 'calm';
    let tPose = 'typing';
    let headTurn = 0.08;
    let headNod = 0;
    let gazeX = 0;
    let gazeY = 0;

    if (t < 3.4) {
      // L01 Tariq: My AI said it fixed the bug
      tExpr = 'skeptical';
      tPose = 'typing';
      headTurn = (t > 1.8) ? 0.30 : 0.08;
      gazeX = (t > 1.8) ? 0.40 : 0.0;
    } else if (t < 6.0) {
      // L03 Tariq: You ran the tests? + Awkward silence
      tExpr = 'skeptical';
      tPose = 'chin_tap';
      headTurn = 0.35;
      gazeX = 0.45;
    } else if (t < 7.3) {
      // Listening to Claude: The code looks correct
      tExpr = 'annoyed';
      tPose = 'chin_tap';
      headTurn = 0.35;
      gazeX = 0.45;
    } else if (t < 8.6) {
      // L05 Tariq: Run. The. Tests.
      tExpr = 'annoyed';
      tPose = (t > 8.3) ? 'typing' : 'point';
      headTurn = 0.25;
      gazeX = 0.35;
    } else if (t < 13.0) {
      // FAIL RED ALERT: Stunned deadpan disbelief
      tExpr = 'stunned';
      tPose = 'disbelief';
      headTurn = 0.10;
      gazeX = 0.0;
      gazeY = -0.15;
    } else if (t < 15.0) {
      // Listening to Claude's cheerful deflection
      tExpr = 'annoyed';
      tPose = 'rest';
      headTurn = 0.30;
      gazeX = 0.40;
    } else if (t < 17.0) {
      // Deadpan 4th-wall camera stare
      tExpr = 'annoyed';
      tPose = 'rest';
      headTurn = 0.0;
      gazeX = 0.0;
      gazeY = 0.02;
    } else if (t < 20.0) {
      // L07 Tariq: The one you just fixed?
      tExpr = 'skeptical';
      tPose = 'chin_tap';
      headTurn = 0.32;
      gazeX = 0.45;
    } else {
      // End Card: Direct to camera nod
      tExpr = 'calm';
      tPose = 'point';
      headTurn = 0.0;
      headNod = Math.sin(t * 4.0) * 0.03;
      gazeX = 0.0;
      gazeY = 0.02;
    }

    tariq.setState({
      expr: tExpr,
      pose: tPose,
      mouthAmp: tariqAmp,
      blink: tBlink,
      t,
      headNod: headNod + ((tariqAmp > 0.08) ? Math.sin(t * 8.0) * 0.02 : 0),
      headTurn,
      gazeX,
      gazeY,
    });

    // 6. Claude Mascot Acting Coordination
    let cArmAction = 'rest';
    let isClaudeHop = false;
    let eyeShift = 0;
    let isStunned = false;

    if (t < 3.4) {
      // L02 Claude: Fixed! Everything works now.
      cArmAction = 'cheer';
      isClaudeHop = (t >= 1.8 && t < 3.3);
    } else if (t < 6.0) {
      // Tariq asks "You ran the tests?" -> Awkward eye-aversion!
      cArmAction = 'rest';
      eyeShift = -0.035; // Averts gaze away from Tariq
    } else if (t < 7.3) {
      // L04 Claude: The code looks correct (Defensive shrug)
      cArmAction = 'shrug';
      eyeShift = -0.015;
    } else if (t < 8.6) {
      cArmAction = 'rest';
      eyeShift = 0;
    } else if (t < 13.0) {
      // FAIL: Stunned freeze!
      isStunned = true;
      cArmAction = 'rest';
    } else if (t < 15.0) {
      // L06 Claude: Good catch! There seems to be a bug.
      cArmAction = 'cheer';
      isClaudeHop = (t >= 13.0 && t < 14.7);
    } else if (t < 17.0) {
      cArmAction = 'rest';
    } else if (t < 20.0) {
      // Tariq asks "The one you just fixed?" -> Claude FREEZES completely
      isStunned = true;
      cArmAction = 'rest';
    } else {
      cArmAction = 'rest';
    }

    claude.setState({
      mouthAmp: claudeAmp,
      blink: cBlink,
      tilt: (t >= 3.4 && t < 6.0) ? -0.08 : Math.sin(t * 1.8) * 0.03,
      hop: isClaudeHop ? Math.abs(Math.sin((t - 1.8) * 8.0)) : 0,
      armAction: cArmAction,
      eyeShift,
      isStunned,
      t,
    });

    // 7. CINEMATOGRAPHY ENGINE (HANDHELD STEADICAM & DYNAMIC SHOTS)
    const camMode = shot.cam;
    const shotProgress = (t - shot.start) / Math.max(0.1, shot.end - shot.start);
    const breathCamX = Math.sin(t * 0.8) * 0.006 + Math.cos(t * 1.4) * 0.003;
    const breathCamY = Math.sin(t * 1.0 + 1.2) * 0.006 + Math.sin(t * 1.9) * 0.002;

    if (camMode === 'dev_cu') {
      const zPull = shotProgress * 0.10;
      camera.fov = 36 - zPull * 1.2;
      camera.position.set(1.15 + breathCamX - zPull * 0.04, 2.20 + breathCamY, 3.55 - zPull * 0.16);
      camera.lookAt(-0.68, 2.05, 0.14);
    } else if (camMode === 'ots_tariq') {
      const push = shotProgress * 0.10;
      camera.fov = 38 - push * 1.2;
      camera.position.set(-1.18 + breathCamX, 2.22 + breathCamY, 1.48 - push * 0.15);
      camera.lookAt(0.68, 1.35, 0.22);
    } else if (camMode === 'claude_mcu') {
      const zPull = shotProgress * 0.08;
      camera.fov = 36 - zPull * 1.2;
      camera.position.set(0.35 + breathCamX, 1.45 + breathCamY, 2.80 - zPull * 0.12);
      camera.lookAt(0.78, 1.35, 0.18);
    } else if (camMode === 'dev_ecu') {
      const zPull = shotProgress * 0.15;
      camera.fov = 32 - zPull * 2.0;
      camera.position.set(1.00 + breathCamX - zPull * 0.08, 2.18 + breathCamY, 3.15 - zPull * 0.20);
      camera.lookAt(-0.68, 2.05, 0.14);
    } else if (camMode === 'test_fail') {
      // Dynamic wide angle bathed in red alarm light
      camera.fov = 44;
      camera.position.set(0.0 + breathCamX, 2.05 + breathCamY, 4.40);
      camera.lookAt(0.0, 1.65, 0.16);
    } else if (camMode === 'deadpan_zoom') {
      // Slow dramatic zoom into Tariq staring directly into lens
      const zoom = shotProgress * 0.35;
      camera.fov = 34 - shotProgress * 3.5;
      camera.position.set(0.20 + breathCamX, 2.12 + breathCamY, 3.30 - zoom);
      camera.lookAt(-0.68, 2.02, 0.14);
    } else if (camMode === 'thinking_freeze') {
      // Two shot showing Tariq and Claude with space for thinking bubble
      camera.fov = 42;
      camera.position.set(0.0 + breathCamX, 2.00 + breathCamY, 4.30);
      camera.lookAt(0.0, 1.65, 0.16);
    } else if (camMode === 'final_card') {
      // Final end card framing
      camera.fov = 44;
      camera.position.set(0.0 + breathCamX, 1.95 + breathCamY, 4.60);
      camera.lookAt(0.0, 1.55, 0.16);
    } else {
      camera.fov = 38;
      camera.position.set(0.0 + breathCamX, 1.85 + breathCamY, 3.80);
      camera.lookAt(0.0, 1.60, 0.20);
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  return { renderAtTime, scene, camera, renderer };
}
