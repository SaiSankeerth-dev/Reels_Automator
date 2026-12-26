import * as THREE from '../lib/three.module.min.js';
import { getShotAt, getAudioAmpsAt } from './timeline_data.js';

/**
 * 3D Studio Stage Engine — "Server in Romania" (Project 08)
 * 
 * PERMANENT CHANNEL CHARACTERS:
 * 1. TARIQ VANCE (Developer) — Exact match to Video 1:
 *    - Stylized faceted 3D low-poly / clay sculpt (Icosahedron head, cylinder jaw)
 *    - Tilted ocean-teal ribbed beanie (#2A7F8E) with peeking dark espresso curls
 *    - Circular warm-gold wireframe glasses (#D4A34F) with reflective glass lenses
 *    - Over-ear black headphones resting around neck (#18181B)
 *    - Open ocean-teal bomber jacket (#2F5D6B) over cream tee (#ECE5D5)
 *    - Charcoal trousers & tan sneakers, seated comfortably behind desk (NO table clipping)
 *    - Natural clamped lip-sync articulation (no gaping holes)
 * 
 * 2. CLAUDE AI MASCOT (Pure Pixel-Block Clay Voxel):
 *    - Faithful 1:1 realization of user's pixel sprite
 *    - Solid terracotta rectangular block body (#C87B55)
 *    - Two inset square black eyes (#141416)
 *    - Two horizontal side arm tabs
 *    - Exactly four vertical rectangular pillar legs with 3 open gaps
 *    - Polished dark mahogany plinth pedestal (#3D1D11)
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

// Procedural Laptop Screen Texture
function createLaptopScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0a0f1d';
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
// 1. TARIQ VANCE (DEVELOPER — EXACT MATCH TO VIDEO 1 + HEADPHONES)
// -------------------------------------------------------------
function buildTariq() {
  const root = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xc68b67,
    roughness: 0.76,
    metalness: 0.03,
    flatShading: true,
  });
  const skinDarkMat = new THREE.MeshStandardMaterial({
    color: 0x9a6344,
    roughness: 0.8,
    flatShading: true,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x241917,
    roughness: 0.88,
    flatShading: true,
  });
  const beanieMat = new THREE.MeshStandardMaterial({
    color: 0x2a7f8e,
    roughness: 0.82,
    flatShading: true,
  });
  const beanieCuffMat = new THREE.MeshStandardMaterial({
    color: 0x236a77,
    roughness: 0.85,
    flatShading: true,
  });
  const jacketMat = new THREE.MeshStandardMaterial({
    color: 0x2f5d6b,
    roughness: 0.72,
    metalness: 0.06,
    flatShading: true,
  });
  const teeMat = new THREE.MeshStandardMaterial({
    color: 0xece5d5,
    roughness: 0.84,
    flatShading: true,
  });
  const pantsMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.85,
    flatShading: true,
  });
  const shoeMat = new THREE.MeshStandardMaterial({
    color: 0xa88463,
    roughness: 0.78,
    flatShading: true,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4a34f,
    roughness: 0.3,
    metalness: 0.78,
  });
  const glassLensMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.18,
    roughness: 0.1,
    metalness: 0.2,
  });
  const scleraMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const mouthDarkMat = new THREE.MeshBasicMaterial({ color: 0x3b1518 });
  const lipMat = new THREE.MeshStandardMaterial({ color: 0x8f4e42, roughness: 0.72, flatShading: true });
  const headphoneMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.35, metalness: 0.75 });
  const headphoneSilverMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.2, metalness: 0.9 });

  // Torso (bomber jacket around cream tee)
  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 1.0, 0);
  root.add(torsoPivot);

  const teeMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.82, 8), teeMat);
  teeMesh.position.set(0, 0.42, 0.04);
  teeMesh.scale.set(1.0, 1.0, 0.72);
  teeMesh.castShadow = true;
  torsoPivot.add(teeMesh);

  // Left & right jacket panels (unzipped open look)
  [-1, 1].forEach((side) => {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.84, 0.56), jacketMat);
    panel.position.set(side * 0.22, 0.43, -0.02);
    panel.castShadow = true;
    panel.receiveShadow = true;
    torsoPivot.add(panel);
  });
  // Jacket back + collar
  const backPanel = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.42, 0.82, 8), jacketMat);
  backPanel.position.set(0, 0.42, -0.06);
  backPanel.scale.set(1.02, 1, 0.75);
  backPanel.castShadow = true;
  torsoPivot.add(backPanel);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.06, 6, 10), beanieCuffMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.85, 0);
  torsoPivot.add(collar);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.22, 7), skinDarkMat);
  neck.position.set(0, 0.94, 0.02);
  torsoPivot.add(neck);

  // Studio Headphones around Neck (from Permanent Character Reference)
  const headphoneBand = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.022, 8, 16, Math.PI * 1.3), headphoneMat);
  headphoneBand.rotation.x = Math.PI * 0.45;
  headphoneBand.rotation.z = Math.PI * 0.85;
  headphoneBand.position.set(0, 0.90, 0.03);
  torsoPivot.add(headphoneBand);

  [-1, 1].forEach((side) => {
    const earpad = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 12), headphoneMat);
    earpad.rotation.z = side * 0.4;
    earpad.rotation.y = side * 0.3;
    earpad.position.set(side * 0.20, 0.87, 0.08);
    torsoPivot.add(earpad);

    const silverRing = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.008, 6, 16), headphoneSilverMat);
    silverRing.rotation.copy(earpad.rotation);
    silverRing.position.copy(earpad.position);
    torsoPivot.add(silverRing);
  });

  // Arms
  function makeArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.44, 0.76, 0);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.42, 7), jacketMat);
    upper.position.set(0, -0.2, 0);
    upper.castShadow = true;
    shoulder.add(upper);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.4, 0);
    shoulder.add(elbow);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.36, 7), jacketMat);
    forearm.position.set(0, -0.17, 0);
    forearm.castShadow = true;
    elbow.add(forearm);

    const hand = new THREE.Mesh(new THREE.DodecahedronGeometry(0.095, 0), skinMat);
    hand.position.set(0, -0.38, 0.03);
    hand.scale.set(0.95, 1.15, 0.75);
    hand.castShadow = true;
    elbow.add(hand);

    torsoPivot.add(shoulder);
    return { shoulder, elbow, hand };
  }
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  // Legs (seated cleanly under desk, zero table intersection)
  [-1, 1].forEach((side) => {
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.56, 7), pantsMat);
    thigh.rotation.x = Math.PI * 0.48;
    thigh.position.set(side * 0.19, 0.76, 0.28);
    root.add(thigh);

    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.088, 0.54, 7), pantsMat);
    shin.position.set(side * 0.19, 0.44, 0.54);
    root.add(shin);

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.28), shoeMat);
    shoe.position.set(side * 0.19, 0.13, 0.6);
    root.add(shoe);
  });

  // Head Group
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.04, 0.03);
  torsoPivot.add(headPivot);

  // Faceted Cranium + Jaw (Signature Video 1 low-poly stylized sculpt)
  const cranium = new THREE.Mesh(new THREE.IcosahedronGeometry(0.39, 1), skinMat);
  cranium.position.set(0, 0.34, 0);
  cranium.scale.set(0.96, 1.08, 0.98);
  cranium.castShadow = true;
  headPivot.add(cranium);

  const jaw = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.17, 0.26, 7), skinMat);
  jaw.position.set(0, 0.14, 0.05);
  jaw.scale.set(1.0, 1.0, 0.96);
  headPivot.add(jaw);

  // Ears
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.DodecahedronGeometry(0.08, 0), skinDarkMat);
    ear.position.set(side * 0.38, 0.31, -0.02);
    ear.scale.set(0.55, 1.1, 0.8);
    headPivot.add(ear);
  });

  // Stylized Nose
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.16, 4), skinDarkMat);
  nose.rotation.x = Math.PI * 0.18;
  nose.position.set(0, 0.29, 0.39);
  headPivot.add(nose);

  // Curly Espresso Hair Bangs Peeking at Forehead
  const curlOffsets = [
    [-0.22, 0.53, 0.23, 0.11],
    [-0.09, 0.56, 0.27, 0.12],
    [0.06, 0.57, 0.27, 0.125],
    [0.2, 0.53, 0.23, 0.11],
    [-0.31, 0.45, 0.13, 0.095],
    [0.31, 0.45, 0.13, 0.095],
  ];
  curlOffsets.forEach(([x, y, z, r]) => {
    const curl = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), hairMat);
    curl.position.set(x, y, z);
    headPivot.add(curl);
  });

  // Tilted Ribbed Ocean-Teal Beanie (Exact match to Video 1)
  const beanieGroup = new THREE.Group();
  beanieGroup.position.set(0, 0.56, -0.06);
  beanieGroup.rotation.x = -0.24;
  headPivot.add(beanieGroup);

  const beanieCrown = new THREE.Mesh(
    new THREE.SphereGeometry(0.41, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.6),
    beanieMat,
  );
  beanieCrown.scale.set(1.0, 1.05, 1.06);
  beanieCrown.castShadow = true;
  beanieGroup.add(beanieCrown);

  const beanieBrim = new THREE.Mesh(new THREE.TorusGeometry(0.365, 0.075, 6, 12), beanieCuffMat);
  beanieBrim.rotation.x = Math.PI / 2;
  beanieBrim.position.set(0, -0.02, 0.02);
  beanieGroup.add(beanieBrim);

  // Eyes & Blinking Lids
  const eyes = [];
  [-1, 1].forEach((side) => {
    const eyeGrp = new THREE.Group();
    eyeGrp.position.set(side * 0.145, 0.345, 0.335);
    eyeGrp.rotation.y = side * 0.14;

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.064, 10, 8), scleraMat);
    sclera.scale.set(1.05, 1.15, 0.42);
    eyeGrp.add(sclera);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), pupilMat);
    pupil.position.set(0, 0, 0.025);
    pupil.scale.set(1, 1, 0.5);
    eyeGrp.add(pupil);

    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, 0.045), skinMat);
    lid.position.set(0, 0.06, 0.024);
    eyeGrp.add(lid);

    headPivot.add(eyeGrp);
    eyes.push({ eyeGrp, pupil, lid });
  });

  // Eyebrows
  const brows = [];
  [-1, 1].forEach((side) => {
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.038, 0.045), hairMat);
    brow.position.set(side * 0.15, 0.445, 0.36);
    headPivot.add(brow);
    brows.push(brow);
  });

  // Circular Warm-Gold Wireframe Glasses
  const glassesGrp = new THREE.Group();
  glassesGrp.position.set(0, 0.345, 0.415);
  [-1, 1].forEach((side) => {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.102, 0.011, 8, 24), goldMat);
    rim.position.set(side * 0.148, 0, 0);
    glassesGrp.add(rim);

    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.095, 20), glassLensMat);
    lens.position.set(side * 0.148, 0, -0.002);
    glassesGrp.add(lens);

    const temple = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.014, 0.34), goldMat);
    temple.position.set(side * 0.255, 0.01, -0.17);
    glassesGrp.add(temple);
  });
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.012, 0.012), goldMat);
  bridge.position.set(0, 0.022, 0);
  glassesGrp.add(bridge);
  headPivot.add(glassesGrp);

  // Dynamic Natural Mouth (Lip rim + cavity, strictly clamped)
  const mouthGrp = new THREE.Group();
  mouthGrp.position.set(0, 0.155, 0.372);
  const mouthLip = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 6), lipMat);
  mouthLip.scale.set(1.0, 0.28, 0.45);
  mouthGrp.add(mouthLip);
  const mouth = new THREE.Mesh(new THREE.SphereGeometry(0.044, 10, 6), mouthDarkMat);
  mouth.position.set(0, 0, 0.008);
  mouth.scale.set(0.9, 0.18, 0.35);
  mouthGrp.add(mouth);
  headPivot.add(mouthGrp);

  function setState({
    expr = 'annoyed',
    pose = 'typing',
    mouthAmp = 0,
    blink = 0,
    t = 0,
    headNod = 0,
    headTurn = 0,
    gazeX = 0,
  }) {
    // Head base orientation with subtle breathing
    headPivot.rotation.set(
      headNod + Math.sin(t * 2.1) * 0.015,
      headTurn + Math.sin(t * 1.1) * 0.02,
      expr === 'skeptical' ? 0.06 : Math.sin(t * 0.8) * 0.012,
    );
    torsoPivot.position.y = 1.0 + Math.sin(t * 2.2) * 0.008;

    // Expression brows & eyes
    const wide = expr === 'panic' || expr === 'stunned' ? 1 : 0;
    brows.forEach((b, idx) => {
      const side = idx === 0 ? -1 : 1;
      if (expr === 'annoyed') {
        b.position.y = 0.43;
        b.rotation.z = side * -0.22;
      } else if (expr === 'panic' || expr === 'stunned') {
        b.position.y = 0.48;
        b.rotation.z = side * 0.2;
      } else if (expr === 'skeptical') {
        b.position.y = idx === 0 ? 0.425 : 0.47;
        b.rotation.z = idx === 0 ? -0.12 : 0.16;
      } else {
        b.position.y = 0.448;
        b.rotation.z = side * 0.06;
      }
    });

    eyes.forEach((e) => {
      e.pupil.position.x = gazeX * 0.018;
      e.pupil.scale.set(wide ? 0.85 : 1, wide ? 0.85 : 1, 0.5);
      const squintOffset = expr === 'annoyed' ? 0.28 : 0.0;
      const closeAmt = Math.max(blink, squintOffset);
      e.lid.scale.y = 0.2 + closeAmt * 1.65;
      e.lid.position.y = 0.062 - closeAmt * 0.036;
    });

    // Natural Lip-Sync: strictly bounded, no gaping open holes
    const open = clamp(mouthAmp, 0, 0.85);
    if (expr === 'stunned') {
      mouthGrp.scale.set(0.95, 1.25, 1);
      mouth.scale.set(0.88, 1.15, 0.5);
      mouthGrp.position.y = 0.148;
    } else if (open > 0.06) {
      mouthGrp.scale.set(1.08 + open * 0.18, 0.55 + open * 0.65, 1);
      mouth.scale.set(0.90, 0.25 + open * 0.55, 0.5);
      mouthGrp.position.y = 0.155 - open * 0.005;
    } else if (expr === 'relieved') {
      mouthGrp.scale.set(1.20, 0.48, 1);
      mouth.scale.set(0.88, 0.12, 0.35);
      mouthGrp.position.y = 0.158;
    } else {
      mouthGrp.scale.set(1.06, 0.45, 1);
      mouth.scale.set(0.85, 0.10, 0.35);
      mouthGrp.position.y = 0.155;
    }

    // Arm Poses
    if (pose === 'disbelief') {
      leftArm.shoulder.rotation.set(-0.62, 0, -0.45);
      leftArm.elbow.rotation.set(-0.72, 0, 0.15);
      rightArm.shoulder.rotation.set(-0.68, 0, 0.45);
      rightArm.elbow.rotation.set(-0.72, 0, -0.15);
    } else if (pose === 'exhausted') {
      leftArm.shoulder.rotation.set(-0.36, 0, -0.16);
      leftArm.elbow.rotation.set(-0.88, 0, 0.12);
      rightArm.shoulder.rotation.set(-0.36, 0, 0.16);
      rightArm.elbow.rotation.set(-0.88, 0, -0.12);
    } else if (pose === 'point') {
      leftArm.shoulder.rotation.set(-0.5, 0, -0.18);
      leftArm.elbow.rotation.set(-0.7, 0, 0);
      rightArm.shoulder.rotation.set(-1.05, -0.25, 0.12);
      rightArm.elbow.rotation.set(-0.25, 0, 0);
    } else {
      // Natural typing / desk resting with active hands
      const typeSpeed = t * 18.0;
      leftArm.shoulder.rotation.set(-0.62, 0, -0.18);
      leftArm.elbow.rotation.set(-0.88 + Math.sin(typeSpeed) * 0.03, 0, 0.12);
      rightArm.shoulder.rotation.set(-0.62, 0, 0.18);
      rightArm.elbow.rotation.set(-0.88 + Math.cos(typeSpeed + 1.2) * 0.03, 0, -0.12);
    }
  }

  return { root, headPivot, setState };
}

// -------------------------------------------------------------
// 2. CLAUDE PIXEL-BLOCK MASCOT (MATCHING USER REFERENCE SPRITE)
// -------------------------------------------------------------
function buildClaudePixelMascot() {
  const root = new THREE.Group();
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

  // Main Solid Rectangular Block Body (matching sprite proportion)
  const mainBlock = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.38, 0.32), clayMat);
  mainBlock.position.set(0, 0.33, 0);
  mainBlock.castShadow = true;
  mainBlock.receiveShadow = true;
  bodyGrp.add(mainBlock);

  // Two Horizontal Side Arm Tabs
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.24), clayMat);
  leftArm.position.set(-0.35, 0.33, 0);
  leftArm.castShadow = true;
  bodyGrp.add(leftArm);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.29, 0.33, 0);
  bodyGrp.add(rightArmPivot);

  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.24), clayMat);
  rightArm.position.set(0.07, 0, 0);
  rightArm.castShadow = true;
  rightArmPivot.add(rightArm);

  // Exactly Four Vertical Pillar Legs Beneath with 3 Gaps
  const legPositions = [-0.21, -0.07, 0.07, 0.21];
  legPositions.forEach((lx, i) => {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, 0.16, 0.24),
      i === 1 || i === 2 ? clayDarkMat : clayMat
    );
    leg.position.set(lx, 0.08, 0);
    leg.castShadow = true;
    leg.receiveShadow = true;
    bodyGrp.add(leg);
  });

  // Two Inset Matte-Black Square Eyes
  const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 0.02), eyeMat);
  leftEye.position.set(-0.14, 0.39, 0.162);
  leftEye.castShadow = true;
  bodyGrp.add(leftEye);

  const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 0.02), eyeMat);
  rightEye.position.set(0.14, 0.39, 0.162);
  rightEye.castShadow = true;
  bodyGrp.add(rightEye);

  // Subtle Conversational Mouth Slit
  const mouthMat = new THREE.MeshBasicMaterial({ color: 0x3d120a });
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.02, 0.015), mouthMat);
  mouth.position.set(0, 0.26, 0.162);
  bodyGrp.add(mouth);

  function setState({ mouthAmp = 0, blink = 0, tilt = 0, hop = 0, wave = 0, isPunchline = false, t = 0 }) {
    const mOpen = 1.0 + mouthAmp * 1.6;
    mouth.scale.set(1.0 + mouthAmp * 0.15, mOpen, 1.0);

    const bScale = clamp(1 - blink, 0.08, 1);
    leftEye.scale.y = bScale;
    rightEye.scale.y = bScale;

    bodyGrp.rotation.z = tilt + (isPunchline ? 0.08 : 0);
    bodyGrp.position.y = hop + Math.sin(t * 2.0) * 0.008;

    if (wave > 0) {
      rightArmPivot.rotation.z = 0.35 + Math.sin(t * 12.0) * 0.20;
    } else {
      rightArmPivot.rotation.z = 0.0;
    }
  }

  return { root, setState };
}

// -------------------------------------------------------------
// 3. MAIN STUDIO STAGE INITIALIZER
// -------------------------------------------------------------
export function initStudioStage(canvas, { width = 1080, height = 1920 } = {}) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0c1222);
  scene.fog = new THREE.FogExp2(0x0c1222, 0.085);

  const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
  camera.position.set(0, 1.80, 2.50);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  // Studio Lighting
  const ambientLight = new THREE.AmbientLight(0x1a2642, 1.7);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffbe76, 2.5);
  keyLight.position.set(2.4, 4.5, 3.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x60a5fa, 1.3);
  fillLight.position.set(-3.2, 3.2, 1.8);
  scene.add(fillLight);

  const candleLight = new THREE.PointLight(0xffaa33, 2.6, 4.5, 1.2);
  candleLight.position.set(0.15, 1.15, 0.55);
  scene.add(candleLight);

  // Environment & Studio Props
  const deskMat = new THREE.MeshStandardMaterial({
    color: 0x24150e,
    roughness: 0.35,
    metalness: 0.08,
  });
  const desk = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.08, 1.4), deskMat);
  desk.position.set(0, 0.96, 0.3);
  desk.receiveShadow = true;
  scene.add(desk);

  // Ergonomic Studio Chair for Tariq (NO table clipping)
  const chairMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8, metalness: 0.2 });
  const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.08, 0.55), chairMat);
  chairSeat.position.set(-0.78, 0.72, 0.14);
  scene.add(chairSeat);

  const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.78, 0.52), chairMat);
  chairBack.position.set(-1.08, 1.20, 0.14);
  chairBack.rotation.z = 0.08;
  scene.add(chairBack);

  const chairPost = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.70, 8), chairMat);
  chairPost.position.set(-0.78, 0.38, 0.14);
  scene.add(chairPost);

  // Balcony Railing
  const railMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.4, metalness: 0.8 });
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.06, 0.06), railMat);
  topRail.position.set(0, 1.45, -1.8);
  scene.add(topRail);

  for (let rx = -1.9; rx <= 1.9; rx += 0.28) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.1, 8), railMat);
    bar.position.set(rx, 0.90, -1.8);
    scene.add(bar);
  }

  // Warm Fairy Lights along Railing
  const fairyGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfff3b0,
    emissive: 0xffaa00,
    emissiveIntensity: 3.2,
  });
  for (let fx = -1.8; fx <= 1.8; fx += 0.36) {
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 12), fairyGlowMat);
    const sag = Math.sin((fx + 1.8) / 3.6 * Math.PI) * 0.12;
    bulb.position.set(fx, 1.42 - sag, -1.78);
    scene.add(bulb);
  }

  // Developer Laptop
  const laptopMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.7 });
  const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.016, 0.34), laptopMat);
  laptopBase.position.set(-0.14, 1.01, 0.14);
  laptopBase.rotation.y = 0.25;
  scene.add(laptopBase);

  const screenTex = createLaptopScreenTexture();
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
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

  // Claude's Tiered Polished Mahogany Pedestal Plinth
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x3d1d11,
    roughness: 0.30,
    metalness: 0.06,
  });
  const plinthBase = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.05, 0.52), plinthMat);
  plinthBase.position.set(0.78, 0.99, 0.18);
  plinthBase.receiveShadow = true;
  scene.add(plinthBase);

  const plinthTop = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.04, 0.46), plinthMat);
  plinthTop.position.set(0.78, 1.03, 0.18);
  plinthTop.receiveShadow = true;
  scene.add(plinthTop);

  // Candles in glass jars
  const candleJarMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.45,
    roughness: 0.1,
  });
  const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.09, 16), candleJarMat);
  jar.position.set(0.24, 1.05, 0.45);
  scene.add(jar);

  const flame = new THREE.Mesh(
    new THREE.SphereGeometry(0.016, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xffdd44 })
  );
  flame.position.set(0.24, 1.08, 0.45);
  scene.add(flame);

  // Distant City Night Bokeh Spheres
  const bokehGroup = new THREE.Group();
  scene.add(bokehGroup);
  const bokehMat = new THREE.MeshBasicMaterial({
    color: 0xffeaa7,
    transparent: true,
    opacity: 0.32,
  });
  const rng = mulberry32(999);
  for (let b = 0; b < 24; b++) {
    const bSphere = new THREE.Mesh(new THREE.SphereGeometry(0.06 + rng() * 0.12, 12, 12), bokehMat);
    bSphere.position.set((rng() - 0.5) * 6.0, 1.2 + rng() * 2.5, -4.5 - rng() * 2.0);
    bokehGroup.add(bSphere);
  }

  // Assemble Characters (Seated ergonomically, no clipping)
  const tariq = buildTariq();
  tariq.root.position.set(-0.78, 0.0, 0.14);
  tariq.root.rotation.y = Math.PI * 0.40; // angled naturally toward desk & Claude
  scene.add(tariq.root);

  const claude = buildClaudePixelMascot();
  claude.root.position.set(0.78, 1.05, 0.18);
  claude.root.rotation.y = -Math.PI * 0.30; // angled naturally toward Tariq & camera
  scene.add(claude.root);

  // Main Render Loop
  function renderAtTime(t) {
    const shot = getShotAt(t);
    const { tariqAmp, claudeAmp } = getAudioAmpsAt(t);

    const flicker = 1.0 + Math.sin(t * 14.0) * 0.08 + Math.cos(t * 22.0) * 0.05;
    candleLight.intensity = 2.6 * flicker;
    flame.scale.y = flicker;

    const tBlinkT = (t * 0.28) % 1;
    const tBlink = smoothstep(0.92, 0.96, tBlinkT) * (1 - smoothstep(0.96, 1.0, tBlinkT));

    const cBlinkT = ((t + 1.2) * 0.25) % 1;
    const cBlink = smoothstep(0.93, 0.965, cBlinkT) * (1 - smoothstep(0.965, 1.0, cBlinkT));

    // Dynamic Expressions & Poses based on narrative beats
    let tExpr = 'annoyed';
    let tPose = 'typing';
    if (t < 5.1) {
      tExpr = 'panic';
      tPose = 'typing';
    } else if (t >= 7.0 && t < 7.8) {
      tExpr = 'skeptical';
      tPose = 'disbelief';
    } else if (t >= 12.0 && t < 14.6) {
      tExpr = 'annoyed';
      tPose = 'disbelief';
    } else if (t >= 18.0 && t < 19.4) {
      tExpr = 'panic';
      tPose = 'point';
    } else if (t >= 32.6 && t < 35.6) {
      tExpr = 'skeptical';
      tPose = 'typing';
    } else if (t >= 41.6 && t < 43.4) {
      tExpr = 'skeptical';
      tPose = 'typing';
    } else if (t >= 48.4 && t < 50.8) {
      tExpr = 'relieved';
      tPose = 'point';
    } else if (t >= 63.6) {
      tExpr = 'stunned';
      tPose = 'exhausted';
    }

    tariq.setState({
      expr: tExpr,
      pose: tPose,
      mouthAmp: tariqAmp,
      blink: tBlink,
      t,
      headNod: (tariqAmp > 0.1) ? Math.sin(t * 8.0) * 0.02 : 0,
      headTurn: (shot.cam === 'dev_cu' || shot.cam === 'dev_ecu') ? 0.08 : 0.22,
      gazeX: (shot.cam === 'dev_cu') ? 0.3 : 0.8,
    });

    const isClaudePunchline = (t >= 63.6 && t <= 70.0);
    const isClaudeHappy = (t >= 19.4 && t <= 23.4) || (t >= 43.4 && t <= 48.4);
    claude.setState({
      mouthAmp: claudeAmp,
      blink: cBlink,
      tilt: Math.sin(t * 1.8) * 0.04,
      hop: isClaudeHappy ? Math.abs(Math.sin((t - 19.4) * 8.0)) * 0.03 : 0,
      wave: (shot.cam === 'claude_ui' || isClaudeHappy) ? 1 : 0,
      isPunchline: isClaudePunchline,
      t,
    });

    // Camera Framing (9:16 mobile framing with balanced headrooms and margins)
    const camMode = shot.cam;
    const shotProgress = (t - shot.start) / Math.max(0.1, shot.end - shot.start);

    if (camMode === 'dev_cu') {
      const zPull = shotProgress * 0.10;
      camera.fov = 38 - zPull * 1.5;
      camera.position.set(1.15 - zPull * 0.05, 2.30, 3.40 - zPull * 0.15);
      camera.lookAt(-0.68, 2.15, 0.14);
    } else if (camMode === 'dev_ecu') {
      const zPull = shotProgress * 0.12;
      camera.fov = 34 - zPull * 2.0;
      camera.position.set(1.00 - zPull * 0.08, 2.28, 3.00 - zPull * 0.18);
      camera.lookAt(-0.68, 2.18, 0.14);
    } else if (camMode === 'claude_mcu') {
      const zPull = shotProgress * 0.08;
      camera.fov = 36 - zPull * 1.2;
      camera.position.set(0.35, 1.45, 2.80 - zPull * 0.12);
      camera.lookAt(0.78, 1.35, 0.18);
    } else if (camMode === 'claude_ui') {
      // Ample space on left for floating UI card
      camera.fov = 38;
      camera.position.set(-0.10, 1.52, 3.10);
      camera.lookAt(0.45, 1.35, 0.20);
    } else if (camMode === 'two_shot') {
      camera.fov = 46;
      camera.position.set(0.0, 2.10, 5.00);
      camera.lookAt(0.0, 1.80, 0.16);
    } else if (camMode === 'master_wide') {
      camera.fov = 48;
      camera.position.set(0.0, 2.15, 5.25);
      camera.lookAt(0.0, 1.80, 0.16);
    } else if (camMode === 'final_two') {
      const zoom = shotProgress * 0.18;
      camera.fov = 38 - zoom * 2.0;
      camera.position.set(0.42, 1.50, 3.10 - zoom);
      camera.lookAt(0.72, 1.38, 0.22);
    } else {
      camera.fov = 38;
      camera.position.set(0.0, 1.85, 3.80);
      camera.lookAt(0.0, 1.60, 0.20);
    }
    camera.updateProjectionMatrix();

    renderer.render(scene, camera);
  }

  return { renderAtTime, scene, camera, renderer };
}
