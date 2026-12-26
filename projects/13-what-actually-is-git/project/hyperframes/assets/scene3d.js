import * as THREE from '../lib/three.module.min.js';
import { getShotAt, getAudioAmpsAt } from './timeline_data.js';

/**
 * 3D Miniature Laptop Stage Engine — "What Actually Is Git?" (Project 13)
 * Permanent Channel Cast:
 *   1. Tariq Vance (Seated cross-knee on giant mechanical keycaps, full teal beanie/curls/gold glasses/headphones)
 *   2. Claude Clay Voxel (Solid terracotta cuboid, 2 black square eyes, 2 arm tabs, 4 pillar legs, ZERO antennae)
 * Giant glowing IDE monitor behind them dynamically animates commit "fix" x300, 31 branches dropdown, localhost, and build success.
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
// DYNAMIC 1024x1024 IDE / GIT MONITOR CANVAS TEXTURE
// -------------------------------------------------------------
function createDynamicMonitorTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;

  let lastStateKey = '';

  function draw(t) {
    const showCommit = t >= 9.0 && t < 17.0;
    const showBranches = t >= 17.3 && t < 24.5;
    const showLocalhost = t >= 20.5 && t < 27.0;
    const isWarmFinale = t >= 37.5;
    const stateKey = `${showCommit ? 1 : 0}-${showBranches ? 1 : 0}-${showLocalhost ? 1 : 0}-${isWarmFinale ? 1 : 0}`;
    if (stateKey === lastStateKey) return;
    lastStateKey = stateKey;

    // Dark-mode IDE Background
    ctx.fillStyle = isWarmFinale ? '#171c2b' : '#111521';
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle warm glow behind characters at bottom center
    const grad = ctx.createRadialGradient(512, 740, 40, 512, 740, 520);
    grad.addColorStop(0, isWarmFinale ? 'rgba(255, 190, 105, 0.28)' : 'rgba(96, 165, 250, 0.14)');
    grad.addColorStop(1, 'rgba(17, 21, 33, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 1024);

    // Top Window Bar & Tabs
    ctx.fillStyle = '#0b0e17';
    ctx.fillRect(0, 0, 1024, 72);
    // Traffic lights
    ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(38 + i * 24, 36, 7, 0, Math.PI * 2);
      ctx.fill();
    });

    // Window tabs
    const tabs = ['Main', 'My SaaS - Day 1', 'vibe-coder', 'landing-v4'];
    let tx = 140;
    tabs.forEach((label, idx) => {
      const w = 180;
      ctx.fillStyle = idx === 1 ? '#1e2436' : '#131724';
      ctx.fillRect(tx, 14, w, 58);
      ctx.fillStyle = idx === 1 ? '#e2e8f0' : '#64748b';
      ctx.font = 'bold 18px "Inter", sans-serif';
      ctx.fillText(label, tx + 18, 48);
      tx += w + 8;
    });

    // Left Sidebar
    ctx.fillStyle = '#0e121d';
    ctx.fillRect(0, 72, 230, 952);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(230, 72);
    ctx.lineTo(230, 1024);
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 15px monospace';
    ctx.fillText('EXPLORER', 24, 114);

    const files = [
      { txt: 'src/', col: '#94a3b8' },
      { txt: '  app.tsx', col: '#cbd5e1' },
      { txt: '  api/routes.ts', col: '#94a3b8' },
      { txt: '  fix_v2.ts', col: '#fbbf24' },
      { txt: '  final_real.ts', col: '#f87171' },
      { txt: 'notes-ignore.md', col: '#64748b' },
    ];
    files.forEach((f, idx) => {
      ctx.fillStyle = f.col;
      ctx.font = '18px monospace';
      ctx.fillText(f.txt, 24, 158 + idx * 38);
    });

    // Main Repo Header: ● DONT_TOUCH
    ctx.fillStyle = '#d97757';
    ctx.beginPath();
    ctx.arc(280, 128, 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 34px "Inter", sans-serif';
    ctx.fillText('DONT_TOUCH', 302, 140);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '18px monospace';
    ctx.fillText('repo / My SaaS / Day 1', 274, 178);

    // Code lines background (gives rich bokeh texture on close-ups)
    const codeLines = [
      { n: '01', txt: 'import { shipFast } from "vibes";', col: '#c084fc' },
      { n: '02', txt: 'import { claude } from "@anthropic/ai";', col: '#38bdf8' },
      { n: '03', txt: '', col: '#64748b' },
      { n: '04', txt: 'export async function deployApp() {', col: '#34d399' },
      { n: '05', txt: '  // please do not break production', col: '#64748b' },
      { n: '06', txt: '  const app = await claude.buildEverything();', col: '#e2e8f0' },
      { n: '07', txt: '  return app.pushDirectlyToMain();', col: '#fbbf24' },
      { n: '08', txt: '}', col: '#34d399' },
    ];
    codeLines.forEach((cl, i) => {
      const cy = 240 + i * 40;
      ctx.fillStyle = '#475569';
      ctx.font = '18px monospace';
      ctx.fillText(cl.n, 274, cy);
      ctx.fillStyle = cl.col;
      ctx.font = '21px monospace';
      ctx.fillText(cl.txt, 320, cy);
    });

    // Conditional Commit History Popup (9.0s - 17.0s) - solid opaque panel so zero code bleeds through
    if (showCommit) {
      ctx.fillStyle = '#0e1524';
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(306, 210, 480, 215, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 22px monospace';
      ctx.fillText('git log --oneline (300 commits)', 330, 255);

      const commits = ['e8a1c9f  fix', '9c22b14  fix', '4f10d02  fix', '1a88c30  fix again'];
      commits.forEach((cTxt, i) => {
        ctx.fillStyle = i === 0 ? '#f8fafc' : '#94a3b8';
        ctx.font = '21px monospace';
        ctx.fillText(cTxt, 330, 302 + i * 32);
      });
    }

    // Conditional Branch Dropdown (17.3s - 24.5s) - solid opaque panel raised cleanly above wide subtitle band
    if (showBranches) {
      ctx.fillStyle = '#0f1626';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(306, 148, 430, 345, 16);
      ctx.fill();
      ctx.stroke();

      // Search pill inside dropdown
      ctx.fillStyle = '#090d16';
      ctx.beginPath();
      ctx.roundRect(324, 162, 394, 42, 10);
      ctx.fill();
      ctx.fillStyle = '#94a3b8';
      ctx.font = '20px monospace';
      ctx.fillText('Git branch... (31 total)', 342, 190);

      const branches = [
        { name: '* main', col: '#34d399', bold: true },
        { name: '  test-final', col: '#e2e8f0', bold: false },
        { name: '  fix-plz', col: '#fbbf24', bold: false },
        { name: '  pls-work', col: '#fbbf24', bold: false },
        { name: '  broke-it-again', col: '#f87171', bold: false },
        { name: '  v9-backup', col: '#cbd5e1', bold: false },
        { name: '  ... 25 more', col: '#94a3b8', bold: false },
      ];
      branches.forEach((b, i) => {
        ctx.fillStyle = b.col;
        ctx.font = (b.bold ? 'bold ' : '') + '22px monospace';
        ctx.fillText(b.name, 336, 238 + i * 37);
      });
    }

    // Conditional Localhost Terminal Strip - solid opaque panel, fits cleanly inside border
    if (showLocalhost) {
      ctx.fillStyle = '#0d1524';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(306, 510, 520, 68, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 20px monospace';
      ctx.fillText('> http://localhost:3000 [THIS MACHINE]', 326, 551);
    }

    // Warm Finale Build Success Panel - solid opaque dark emerald card, zero bleed from underlying code
    if (isWarmFinale) {
      ctx.fillStyle = '#0d1e22';
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(306, 192, 460, 72, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 21px monospace';
      ctx.fillText('✓ build successful · git 101', 328, 236);
    }

    tex.needsUpdate = true;
  }

  draw(0);
  return { tex, draw };
}

// -------------------------------------------------------------
// 1. PERMANENT CHARACTER A: TARIQ VANCE (SEATED CROSS-KNEE ON KEYS)
// -------------------------------------------------------------
function buildTariqSeatedOnKeys() {
  const root = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xc68b67, roughness: 0.74, metalness: 0.03, flatShading: true });
  const skinDarkMat = new THREE.MeshStandardMaterial({ color: 0x9a6344, roughness: 0.78, flatShading: true });
  const beardMat = new THREE.MeshStandardMaterial({ color: 0x5c3e32, roughness: 0.88, flatShading: true });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x241917, roughness: 0.88, flatShading: true });
  const beanieMat = new THREE.MeshStandardMaterial({ color: 0x2a7f8e, roughness: 0.80, flatShading: true });
  const beanieCuffMat = new THREE.MeshStandardMaterial({ color: 0x236a77, roughness: 0.84, flatShading: true });
  const jacketMat = new THREE.MeshStandardMaterial({ color: 0x2f5d6b, roughness: 0.70, metalness: 0.06, flatShading: true });
  const teeMat = new THREE.MeshStandardMaterial({ color: 0xece5d5, roughness: 0.84, flatShading: true });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85, flatShading: true });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0xa88463, roughness: 0.76, flatShading: true });
  const soleMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.72, flatShading: true });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4a34f, roughness: 0.28, metalness: 0.80 });
  const glassLensMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.16, roughness: 0.1, metalness: 0.2 });
  const scleraMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const mouthDarkMat = new THREE.MeshBasicMaterial({ color: 0x3b1518 });
  const lipMat = new THREE.MeshStandardMaterial({ color: 0x8f4e42, roughness: 0.72, flatShading: true });
  const headphoneMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.35, metalness: 0.72 });
  const silverMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.22, metalness: 0.88 });
  const packMat = new THREE.MeshStandardMaterial({ color: 0x1e222b, roughness: 0.78, flatShading: true });

  // Pelvis cushion sitting cleanly ON y=0.00 keyboard surface
  const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.36), pantsMat);
  pelvis.position.set(0, 0.09, 0.04);
  pelvis.castShadow = true;
  pelvis.receiveShadow = true;
  root.add(pelvis);

  // Seated Bent Knees + Sneakers resting flat on y=0.00 keys (ZERO clipping!)
  [-1, 1].forEach((side) => {
    const legGrp = new THREE.Group();
    legGrp.position.set(side * 0.17, 0.13, 0.08);
    legGrp.rotation.y = side * 0.14;
    root.add(legGrp);

    // Thigh angled forward & upward to bent knee
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.10, 0.44, 8), pantsMat);
    thigh.position.set(0, 0.10, 0.20);
    thigh.rotation.x = 1.18;
    thigh.castShadow = true;
    legGrp.add(thigh);

    // Shin angled forward & down from bent knee (y=0.26, z=0.40) to ankle (y=0.09, z=0.56)
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.082, 0.34, 8), pantsMat);
    shin.position.set(0, 0.15, 0.46);
    shin.rotation.x = -0.56;
    shin.castShadow = true;
    legGrp.add(shin);

    // Sneaker with clean white rubber sole sitting flush at y=0.00 (local -0.13)
    const shoeGrp = new THREE.Group();
    shoeGrp.position.set(0, -0.055, 0.60);
    const shoeUpper = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.095, 0.26), shoeMat);
    shoeUpper.position.set(0, 0.015, 0);
    shoeUpper.castShadow = true;
    shoeGrp.add(shoeUpper);
    const shoeSole = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.032, 0.275), soleMat);
    shoeSole.position.set(0, -0.045, 0);
    shoeGrp.add(shoeSole);
    legGrp.add(shoeGrp);
  });

  // Torso Pivot cleanly mounted atop pelvis
  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.15, 0.0);
  root.add(torsoPivot);

  const teeMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.34, 0.78, 8), teeMat);
  teeMesh.position.set(0, 0.39, 0.04);
  teeMesh.scale.set(1.0, 1.0, 0.72);
  teeMesh.castShadow = true;
  torsoPivot.add(teeMesh);

  // Open teal bomber jacket panels
  [-1, 1].forEach((side) => {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.80, 0.54), jacketMat);
    panel.position.set(side * 0.21, 0.40, -0.02);
    panel.castShadow = true;
    panel.receiveShadow = true;
    torsoPivot.add(panel);
  });

  const backPanel = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.40, 0.78, 8), jacketMat);
  backPanel.position.set(0, 0.39, -0.06);
  backPanel.scale.set(1.02, 1, 0.75);
  backPanel.castShadow = true;
  torsoPivot.add(backPanel);

  // Subtle Backpack behind torso (matching Permanent Reference)
  const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.58, 0.22), packMat);
  backpack.position.set(0, 0.40, -0.34);
  backpack.castShadow = true;
  torsoPivot.add(backpack);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.055, 6, 10), beanieCuffMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.80, 0);
  torsoPivot.add(collar);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.135, 0.22, 7), skinDarkMat);
  neck.position.set(0, 0.88, 0.02);
  torsoPivot.add(neck);

  // Matte-Black Over-Ear Studio Headphones visibly resting forward on Collarbones
  const headphoneBand = new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.024, 8, 16, Math.PI * 1.3), headphoneMat);
  headphoneBand.rotation.x = Math.PI * 0.42;
  headphoneBand.rotation.z = Math.PI * 0.85;
  headphoneBand.position.set(0, 0.85, 0.06);
  torsoPivot.add(headphoneBand);

  [-1, 1].forEach((side) => {
    const earpad = new THREE.Mesh(new THREE.CylinderGeometry(0.070, 0.070, 0.056, 14), headphoneMat);
    earpad.rotation.z = side * 0.46;
    earpad.rotation.y = side * 0.36;
    earpad.position.set(side * 0.21, 0.82, 0.145);
    torsoPivot.add(earpad);

    const silverRing = new THREE.Mesh(new THREE.TorusGeometry(0.071, 0.009, 6, 16), silverMat);
    silverRing.rotation.copy(earpad.rotation);
    silverRing.position.copy(earpad.position);
    torsoPivot.add(silverRing);
  });

  // Articulated Arms + Left Smartwatch
  function makeArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.42, 0.72, 0.0);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.095, 0.40, 7), jacketMat);
    upper.position.set(0, -0.19, 0);
    upper.castShadow = true;
    shoulder.add(upper);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.38, 0);
    shoulder.add(elbow);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.34, 7), jacketMat);
    forearm.position.set(0, -0.16, 0);
    forearm.castShadow = true;
    elbow.add(forearm);

    if (side === -1) {
      const watchStrap = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.04, 10), soleMat);
      watchStrap.position.set(0, -0.31, 0.01);
      elbow.add(watchStrap);
      const watchFace = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.025), silverMat);
      watchFace.position.set(-0.06, -0.31, 0.04);
      elbow.add(watchFace);
    }

    const hand = new THREE.Mesh(new THREE.DodecahedronGeometry(0.09, 0), skinMat);
    hand.position.set(0, -0.36, 0.03);
    hand.scale.set(0.95, 1.12, 0.75);
    hand.castShadow = true;
    elbow.add(hand);

    torsoPivot.add(shoulder);
    return { shoulder, elbow, hand };
  }
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  // Head Group
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.98, 0.03);
  torsoPivot.add(headPivot);

  // Faceted Cranium + Trimmed Beard Jaw
  const cranium = new THREE.Mesh(new THREE.IcosahedronGeometry(0.38, 1), skinMat);
  cranium.position.set(0, 0.34, 0);
  cranium.scale.set(0.96, 1.08, 0.98);
  cranium.castShadow = true;
  headPivot.add(cranium);

  const jaw = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.165, 0.24, 7), skinMat);
  jaw.position.set(0, 0.14, 0.05);
  headPivot.add(jaw);

  // Subtle Soft Chin Stubble (blends smoothly without harsh triangle contrast)
  const chinBeard = new THREE.Mesh(new THREE.CylinderGeometry(0.238, 0.168, 0.11, 10), beardMat);
  chinBeard.position.set(0, 0.092, 0.048);
  headPivot.add(chinBeard);

  // Ears
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.DodecahedronGeometry(0.078, 0), skinDarkMat);
    ear.position.set(side * 0.37, 0.31, -0.02);
    ear.scale.set(0.55, 1.1, 0.8);
    headPivot.add(ear);
  });

  // Nose
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.15, 4), skinDarkMat);
  nose.rotation.x = Math.PI * 0.18;
  nose.position.set(0, 0.29, 0.38);
  headPivot.add(nose);

  // Espresso Hair Curls Peeking at Forehead
  const curlOffsets = [
    [-0.21, 0.52, 0.22, 0.105],
    [-0.08, 0.55, 0.26, 0.115],
    [0.06, 0.56, 0.26, 0.12],
    [0.19, 0.52, 0.22, 0.105],
    [-0.30, 0.44, 0.12, 0.09],
    [0.30, 0.44, 0.12, 0.09],
  ];
  curlOffsets.forEach(([x, y, z, r]) => {
    const curl = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), hairMat);
    curl.position.set(x, y, z);
    headPivot.add(curl);
  });

  // Tilted Ribbed Ocean-Teal Beanie
  const beanieGroup = new THREE.Group();
  beanieGroup.position.set(0, 0.55, -0.06);
  beanieGroup.rotation.x = -0.24;
  headPivot.add(beanieGroup);

  const beanieCrown = new THREE.Mesh(
    new THREE.SphereGeometry(0.40, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.6),
    beanieMat,
  );
  beanieCrown.scale.set(1.0, 1.05, 1.06);
  beanieCrown.castShadow = true;
  beanieGroup.add(beanieCrown);

  const beanieBrim = new THREE.Mesh(new THREE.TorusGeometry(0.355, 0.072, 6, 12), beanieCuffMat);
  beanieBrim.rotation.x = Math.PI / 2;
  beanieBrim.position.set(0, -0.02, 0.02);
  beanieGroup.add(beanieBrim);

  // Eyes & Blinking Lids
  const eyes = [];
  [-1, 1].forEach((side) => {
    const eyeGrp = new THREE.Group();
    eyeGrp.position.set(side * 0.142, 0.34, 0.328);
    eyeGrp.rotation.y = side * 0.14;

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 8), scleraMat);
    sclera.scale.set(1.05, 1.15, 0.42);
    eyeGrp.add(sclera);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), pupilMat);
    pupil.position.set(0, 0, 0.025);
    pupil.scale.set(1, 1, 0.5);
    eyeGrp.add(pupil);

    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.068, 0.044), skinMat);
    lid.position.set(0, 0.058, 0.024);
    eyeGrp.add(lid);

    headPivot.add(eyeGrp);
    eyes.push({ eyeGrp, pupil, lid });
  });

  // Eyebrows
  const brows = [];
  [-1, 1].forEach((side) => {
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.036, 0.044), hairMat);
    brow.position.set(side * 0.145, 0.435, 0.352);
    headPivot.add(brow);
    brows.push(brow);
  });

  // Circular Warm-Gold Wireframe Glasses
  const glassesGrp = new THREE.Group();
  glassesGrp.position.set(0, 0.34, 0.405);
  [-1, 1].forEach((side) => {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.011, 8, 24), goldMat);
    rim.position.set(side * 0.145, 0, 0);
    glassesGrp.add(rim);

    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.092, 20), glassLensMat);
    lens.position.set(side * 0.145, 0, -0.002);
    glassesGrp.add(lens);

    const temple = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.014, 0.32), goldMat);
    temple.position.set(side * 0.25, 0.01, -0.16);
    glassesGrp.add(temple);
  });
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.012, 0.012), goldMat);
  bridge.position.set(0, 0.02, 0);
  glassesGrp.add(bridge);
  headPivot.add(glassesGrp);

  // Strictly Clamped Smooth Natural Lip-Sync Mouth
  const mouthGrp = new THREE.Group();
  mouthGrp.position.set(0, 0.158, 0.362);
  const mouthLip = new THREE.Mesh(new THREE.SphereGeometry(0.048, 18, 12), lipMat);
  mouthLip.scale.set(1.0, 0.25, 0.45);
  mouthGrp.add(mouthLip);
  const mouth = new THREE.Mesh(new THREE.SphereGeometry(0.038, 16, 10), mouthDarkMat);
  mouth.position.set(0, 0, 0.008);
  mouth.scale.set(0.88, 0.15, 0.35);
  mouthGrp.add(mouth);
  headPivot.add(mouthGrp);

  function setState({
    expr = 'whisper',
    pose = 'idle',
    mouthAmp = 0,
    blink = 0,
    t = 0,
    headNod = 0,
    headTurn = 0,
    gazeX = -0.5,
  }) {
    headPivot.rotation.set(
      headNod + Math.sin(t * 2.0) * 0.014,
      headTurn + Math.sin(t * 1.1) * 0.018,
      expr === 'confused' ? 0.06 : Math.sin(t * 0.8) * 0.010,
    );
    torsoPivot.position.y = 0.15 + Math.sin(t * 2.2) * 0.007;

    // Eyebrow reactions
    const wide = expr === 'stunned' || expr === 'hopeful' ? 1 : 0;
    brows.forEach((b, idx) => {
      const side = idx === 0 ? -1 : 1;
      if (expr === 'whisper' || expr === 'dread') {
        b.position.y = 0.432;
        b.rotation.z = side * 0.16;
      } else if (expr === 'defensive' || expr === 'hopeful') {
        b.position.y = 0.468;
        b.rotation.z = side * 0.14;
      } else if (expr === 'confused') {
        b.position.y = idx === 0 ? 0.42 : 0.465;
        b.rotation.z = idx === 0 ? -0.10 : 0.18;
      } else {
        b.position.y = 0.442;
        b.rotation.z = side * 0.04;
      }
    });

    eyes.forEach((e) => {
      e.pupil.position.x = gazeX * 0.016;
      e.pupil.scale.set(wide ? 0.88 : 1, wide ? 0.88 : 1, 0.5);
      // Natural relaxed upper eyelid coverage (eliminates startled stare!)
      const restingLid = (expr === 'stunned') ? 0.08 : (expr === 'whisper' || expr === 'dread' ? 0.25 : 0.20);
      const closeAmt = Math.max(blink, restingLid);
      e.lid.scale.y = 0.2 + closeAmt * 1.65;
      e.lid.position.y = 0.058 - closeAmt * 0.036;
    });

    // Natural clamped conversational mouth articulation
    const open = clamp(mouthAmp, 0, 0.82);
    if (expr === 'stunned') {
      mouthGrp.scale.set(0.95, 0.72, 1);
      mouth.scale.set(0.84, 0.45, 0.45);
      mouthGrp.position.y = 0.152;
    } else if (open > 0.06) {
      mouthGrp.scale.set(1.06 + open * 0.16, 0.52 + open * 0.58, 1);
      mouth.scale.set(0.88, 0.22 + open * 0.48, 0.48);
      mouthGrp.position.y = 0.158 - open * 0.005;
    } else if (expr === 'relieved') {
      mouthGrp.scale.set(1.18, 0.46, 1);
      mouth.scale.set(0.86, 0.12, 0.35);
      mouthGrp.position.y = 0.161;
    } else {
      mouthGrp.scale.set(1.04, 0.42, 1);
      mouth.scale.set(0.82, 0.10, 0.35);
      mouthGrp.position.y = 0.158;
    }

    // Arm poses cleanly positioned around bent knees (no keycap intersection)
    if (pose === 'whisper') {
      leftArm.shoulder.rotation.set(-0.55, 0, -0.14);
      leftArm.elbow.rotation.set(-0.75, 0, 0.15);
      rightArm.shoulder.rotation.set(-0.98, 0.35, 0.12);
      rightArm.elbow.rotation.set(-1.18, 0.18, -0.15);
    } else if (pose === 'shrug') {
      leftArm.shoulder.rotation.set(-0.58, 0, -0.40);
      leftArm.elbow.rotation.set(-0.82, 0, 0.22);
      rightArm.shoulder.rotation.set(-0.58, 0, 0.40);
      rightArm.elbow.rotation.set(-0.82, 0, -0.22);
    } else {
      // Relaxed forearms resting near knees
      leftArm.shoulder.rotation.set(-0.50, 0, -0.12);
      leftArm.elbow.rotation.set(-0.72, 0, 0.18);
      rightArm.shoulder.rotation.set(-0.50, 0, 0.12);
      rightArm.elbow.rotation.set(-0.72, 0, -0.18);
    }
  }

  return { root, headPivot, setState };
}

// -------------------------------------------------------------
// 2. PERMANENT CHARACTER B: CLAUDE CLAY VOXEL (ZERO ANTENNAE)
// -------------------------------------------------------------
function buildClaudePixelMascot() {
  const root = new THREE.Group();
  const bodyGrp = new THREE.Group();
  root.add(bodyGrp);

  const clayMat = new THREE.MeshStandardMaterial({
    color: 0xc87b55,
    roughness: 0.60,
    metalness: 0.02,
    flatShading: true,
  });
  const clayDarkMat = new THREE.MeshStandardMaterial({
    color: 0xaa6344,
    roughness: 0.66,
    metalness: 0.02,
    flatShading: true,
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x141416,
    roughness: 0.24,
    metalness: 0.12,
    flatShading: true,
  });

  // Solid horizontal cuboid block body (y = 0.22 to 0.72 -> size 0.72 x 0.48 x 0.40)
  const mainBlock = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.48, 0.40), clayMat);
  mainBlock.position.set(0, 0.46, 0);
  mainBlock.castShadow = true;
  mainBlock.receiveShadow = true;
  bodyGrp.add(mainBlock);

  // Left & Right Horizontal Stubby Arm Tabs
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.36, 0.44, 0);
  bodyGrp.add(leftArmPivot);
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.26), clayMat);
  leftArm.position.set(-0.08, 0, 0);
  leftArm.castShadow = true;
  leftArmPivot.add(leftArm);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.36, 0.44, 0);
  bodyGrp.add(rightArmPivot);
  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.26), clayMat);
  rightArm.position.set(0.08, 0, 0);
  rightArm.castShadow = true;
  rightArmPivot.add(rightArm);

  // Exactly 4 Pillar Legs resting cleanly on y = 0.00 with 3 clear gaps
  const legXs = [-0.26, -0.09, 0.09, 0.26];
  legXs.forEach((lx, i) => {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.095, 0.22, 0.28),
      i === 1 || i === 2 ? clayDarkMat : clayMat,
    );
    leg.position.set(lx, 0.11, 0);
    leg.castShadow = true;
    leg.receiveShadow = true;
    bodyGrp.add(leg);
  });

  // Two Inset Matte-Black Square Eyes
  const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.095, 0.024), eyeMat);
  leftEye.position.set(-0.165, 0.51, 0.202);
  bodyGrp.add(leftEye);

  const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.095, 0.024), eyeMat);
  rightEye.position.set(0.165, 0.51, 0.202);
  bodyGrp.add(rightEye);

  // Subtle deadpan mouth slit
  const mouthMat = new THREE.MeshBasicMaterial({ color: 0x3d120a });
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.022, 0.016), mouthMat);
  mouth.position.set(0, 0.345, 0.202);
  bodyGrp.add(mouth);

  function setState({ mouthAmp = 0, blink = 0, tilt = 0, hop = 0, wave = 0, t = 0 }) {
    const mOpen = 1.0 + clamp(mouthAmp, 0, 0.8) * 1.6;
    mouth.scale.set(1.0 + mouthAmp * 0.14, mOpen, 1.0);

    const bScale = clamp(1 - blink, 0.08, 1);
    leftEye.scale.y = bScale;
    rightEye.scale.y = bScale;

    bodyGrp.rotation.z = tilt;
    bodyGrp.position.y = Math.max(0, hop);

    if (wave > 0) {
      rightArmPivot.rotation.z = 0.32 + Math.sin(t * 10.0) * 0.16;
      leftArmPivot.rotation.z = -0.18 - Math.cos(t * 10.0) * 0.08;
    } else {
      rightArmPivot.rotation.z = Math.sin(t * 1.5) * 0.03;
      leftArmPivot.rotation.z = -Math.sin(t * 1.5) * 0.03;
    }
  }

  return { root, setState };
}

// -------------------------------------------------------------
// 3. GIANT LAPTOP KEYBOARD & IDE SCREEN STAGE INITIALIZER
// -------------------------------------------------------------
export function initStudioStage(canvas, { width = 1080, height = 1920 } = {}) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x090c14);
  scene.fog = new THREE.FogExp2(0x090c14, 0.055);

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
  camera.position.set(0, 1.4, 3.6);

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
  renderer.toneMappingExposure = 1.22;

  // Atmospheric Night Lighting
  const ambientLight = new THREE.AmbientLight(0x283655, 1.45);
  scene.add(ambientLight);

  const screenRimLight = new THREE.DirectionalLight(0x7cb9ff, 1.85);
  screenRimLight.position.set(0.0, 2.8, -2.2);
  scene.add(screenRimLight);

  const frontKeyLight = new THREE.DirectionalLight(0xffca85, 2.35);
  frontKeyLight.position.set(-2.0, 3.4, 3.6);
  frontKeyLight.castShadow = true;
  frontKeyLight.shadow.mapSize.width = 1024;
  frontKeyLight.shadow.mapSize.height = 1024;
  frontKeyLight.shadow.bias = -0.0005;
  scene.add(frontKeyLight);

  const fillRightLight = new THREE.DirectionalLight(0x93c5fd, 1.10);
  fillRightLight.position.set(2.8, 2.4, 2.5);
  scene.add(fillRightLight);

  const warmGlowLight = new THREE.PointLight(0xffb454, 1.2, 6.0, 1.5);
  warmGlowLight.position.set(0.0, 1.4, 1.2);
  scene.add(warmGlowLight);

  // Giant Laptop Chassis Deck
  const chassisMat = new THREE.MeshStandardMaterial({ color: 0x151822, roughness: 0.42, metalness: 0.45 });
  const deckBase = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.30, 5.4), chassisMat);
  deckBase.position.set(0, -0.25, 0.3);
  deckBase.receiveShadow = true;
  scene.add(deckBase);

  // Key Backlight Strip Glow Plate beneath keycaps
  const glowDeckMat = new THREE.MeshBasicMaterial({ color: 0x1b2b48 });
  const glowDeck = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 2.6), glowDeckMat);
  glowDeck.rotation.x = -Math.PI / 2;
  glowDeck.position.set(0, -0.095, -0.1);
  scene.add(glowDeck);

  // Sculpted 3D Bevelled Keycaps (Hero Keycap Deck at y = 0.00!)
  const keyMat = new THREE.MeshStandardMaterial({ color: 0x1f2433, roughness: 0.48, metalness: 0.16 });
  const keyTopMat = new THREE.MeshStandardMaterial({ color: 0x262c3d, roughness: 0.42, metalness: 0.12 });

  // Hero Central Stage Platform Keys (wide seamless keycaps where Claude & Tariq rest cleanly at y = 0.00)
  function addKeyCap(cx, cz, w, d) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), keyMat);
    base.position.set(cx, -0.075, cz);
    base.receiveShadow = true;
    scene.add(base);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(w * 0.90, 0.028, d * 0.88), keyTopMat);
    cap.position.set(cx, -0.014, cz);
    cap.receiveShadow = true;
    scene.add(cap);
  }

  // Row -1 (Rear keys near hinge)
  for (let kx = -3.6; kx <= 3.6; kx += 0.90) {
    addKeyCap(kx, -0.82, 0.82, 0.62);
  }
  // Row 0 (Character Standing/Sitting Key Row — wide clean landing tops at y=0.00!)
  addKeyCap(-2.70, 0.00, 0.82, 0.88);
  addKeyCap(-1.80, 0.00, 0.82, 0.88);
  // Hero Stage Keys (Claude at -0.56, Tariq at +0.58)
  addKeyCap(-0.56, 0.14, 1.38, 1.15);
  addKeyCap(0.64, 0.18, 1.38, 1.24);
  addKeyCap(1.92, 0.00, 0.86, 0.88);
  addKeyCap(2.85, 0.00, 0.86, 0.88);

  // Front Wide Spacebar + Palm Rest Deck (y = 0.00)
  addKeyCap(-2.35, 0.95, 1.05, 0.64);
  addKeyCap(-1.25, 0.95, 0.95, 0.64);
  addKeyCap(0.05, 1.00, 2.25, 0.62); // Giant Spacebar
  addKeyCap(1.65, 0.95, 0.95, 0.64);
  addKeyCap(2.75, 0.95, 1.05, 0.64);

  // Giant Palm Rest / Trackpad Foreground Shelf
  const palmRestMat = new THREE.MeshStandardMaterial({ color: 0x161a24, roughness: 0.45, metalness: 0.35 });
  const palmRest = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.14, 1.6), palmRestMat);
  palmRest.position.set(0, -0.072, 2.20);
  palmRest.receiveShadow = true;
  scene.add(palmRest);

  const trackpad = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.012, 1.15),
    new THREE.MeshStandardMaterial({ color: 0x1b202d, roughness: 0.35, metalness: 0.4 }),
  );
  trackpad.position.set(0, 0.001, 2.15);
  trackpad.receiveShadow = true;
  scene.add(trackpad);

  // Giant Laptop Hinge Bar & Glowing IDE Monitor Backdrop
  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 8.8, 16), chassisMat);
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(0, 0.02, -1.28);
  scene.add(hinge);

  const monitorFrame = new THREE.Mesh(new THREE.BoxGeometry(7.6, 5.2, 0.16), chassisMat);
  monitorFrame.position.set(0, 2.45, -1.44);
  scene.add(monitorFrame);

  const monitor = createDynamicMonitorTexture();
  const screenMat = new THREE.MeshBasicMaterial({ map: monitor.tex });
  const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 4.8), screenMat);
  screenPlane.position.set(0, 2.45, -1.355);
  scene.add(screenPlane);

  // Subtle Floating Dust Motes in Monitor Glow
  const moteGroup = new THREE.Group();
  scene.add(moteGroup);
  const moteMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.38 });
  const rng = mulberry32(4242);
  const motes = [];
  for (let i = 0; i < 28; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.012 + rng() * 0.016, 8, 8), moteMat);
    const bx = (rng() - 0.5) * 4.4;
    const by = 0.3 + rng() * 3.2;
    const bz = -0.9 + rng() * 1.8;
    m.position.set(bx, by, bz);
    moteGroup.add(m);
    motes.push({ mesh: m, bx, by, bz, sp: 0.5 + rng() * 1.1, ph: rng() * Math.PI * 2 });
  }

  // Assemble Permanent Cast cleanly on Hero Keys (y = 0.00!)
  const claude = buildClaudePixelMascot();
  claude.root.position.set(-0.56, 0.00, 0.18);
  claude.root.rotation.y = 0.42;
  scene.add(claude.root);

  const tariq = buildTariqSeatedOnKeys();
  tariq.root.position.set(0.60, 0.00, 0.16);
  tariq.root.rotation.y = -0.45;
  scene.add(tariq.root);

  function renderAtTime(t) {
    const shot = getShotAt(t);
    const { tariqAmp, claudeAmp } = getAudioAmpsAt(t);

    // Update dynamic IDE monitor canvas
    monitor.draw(t);

    // Floating motes gentle drift
    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      m.mesh.position.y = m.by + Math.sin(t * m.sp + m.ph) * 0.06;
      m.mesh.position.x = m.bx + Math.cos(t * m.sp * 0.7 + m.ph) * 0.04;
    }

    // Deterministic blinking
    const tBlinkT = (t * 0.31) % 1;
    const tBlink = smoothstep(0.92, 0.96, tBlinkT) * (1 - smoothstep(0.96, 1.0, tBlinkT));

    const cBlinkT = ((t + 1.35) * 0.27) % 1;
    const cBlink = (t >= 25.4 && t <= 25.75)
      ? smoothstep(25.40, 25.55, t) * (1 - smoothstep(25.55, 25.75, t))
      : smoothstep(0.93, 0.965, cBlinkT) * (1 - smoothstep(0.965, 1.0, cBlinkT));

    // Dynamic Warm Light Emotional Shift on Confessional + Finale
    const isWarmMoment = (t >= 26.25 && t < 29.30) || (t >= 37.80);
    frontKeyLight.intensity = isWarmMoment ? 2.75 : 2.15;
    warmGlowLight.intensity = (t >= 37.85) ? 3.2 : (isWarmMoment ? 1.8 : 0.9);
    screenRimLight.color.setHex(t >= 37.85 ? 0xffd28a : 0x7cb9ff);

    // Tariq Expression & Pose Mapping
    let tExpr = 'whisper';
    let tPose = 'idle';
    if (t < 3.65) {
      tExpr = 'whisper';
      tPose = 'whisper';
    } else if (t >= 6.30 && t < 8.55) {
      tExpr = 'defensive';
      tPose = 'shrug';
    } else if (t >= 11.00 && t < 17.30) {
      tExpr = 'confused';
      tPose = 'idle';
    } else if (t >= 23.40 && t < 26.25) {
      tExpr = 'stunned';
      tPose = 'idle';
    } else if (t >= 26.25 && t < 29.30) {
      tExpr = 'dread';
      tPose = 'idle';
    } else if (t >= 31.95 && t < 35.45) {
      tExpr = 'hopeful';
      tPose = 'idle';
    } else if (t >= 35.45 && t < 37.85) {
      tExpr = 'whisper';
      tPose = 'whisper';
    } else if (t >= 37.85 && t < 43.65) {
      tExpr = 'relieved';
      tPose = 'idle';
    } else if (t >= 43.65) {
      // Fix 2 scared small reaction ("...slowly?")
      tExpr = 'stunned';
      tPose = 'whisper';
    }

    tariq.setState({
      expr: tExpr,
      pose: tPose,
      mouthAmp: tariqAmp,
      blink: tBlink,
      t,
      headNod: (tariqAmp > 0.1) ? Math.sin(t * 7.5) * 0.018 : 0,
      headTurn: (shot.cam === 'tariq_cu' || shot.cam === 'tariq_warm_cu' || shot.cam === 'tariq_scared_cu') ? 0.12 : 0.02,
      gazeX: (shot.cam === 'tariq_cu' || shot.cam === 'tariq_scared_cu') ? -0.35 : -0.65,
    });

    // Claude 4th-wall slight turn on Shot 20 CTA ("Comment GIT...")
    claude.root.rotation.y = (shot.cam === 'claude_cta_cu') ? 0.14 : 0.42;

    // Claude Motion & Wave Mapping
    const isEncouraging = (t >= 29.30 && t < 31.95) || (t >= 37.85 && t < 43.65);
    const isTeasing = (t >= 32.90 && t < 35.45);
    claude.setState({
      mouthAmp: claudeAmp,
      blink: cBlink,
      tilt: (shot.cam === 'claude_stare') ? 0.03 : Math.sin(t * 1.9) * 0.035,
      hop: isEncouraging ? Math.abs(Math.sin(t * 6.5)) * 0.030 : (isTeasing ? Math.abs(Math.sin(t * 5.0)) * 0.02 : 0),
      wave: isEncouraging ? 1 : 0,
      t,
    });

    // Camera Framing Presets (Strict Full-Beanie Headroom & Clear Top Margin for Hook + Subtitles + CTA!)
    const camMode = shot.cam;
    const p = clamp((t - shot.start) / Math.max(0.1, shot.end - shot.start), 0, 1);

    if (camMode === 'ots_tariq') {
      const drift = p * 0.08;
      // Opening beat (t < 3.65) pulls gently lower so Hook Banner (175-330px) + L01 sub (350-440px) have clear air above beanie!
      const isHook = t < 3.65;
      camera.fov = isHook ? 41 : 39;
      camera.position.set(-0.74 + drift * 0.3, isHook ? 1.48 : 1.34, (isHook ? 3.70 : 3.25) - drift);
      camera.lookAt(0.28, isHook ? 1.50 : 1.24, 0.16);
    } else if (camMode === 'claude_mcu' || camMode === 'claude_stare') {
      const push = (camMode === 'claude_stare') ? 0 : p * 0.06;
      camera.fov = 36;
      camera.position.set(-0.18, 0.80, 2.75 - push);
      camera.lookAt(-0.56, 0.62, 0.18);
    } else if (camMode === 'claude_cta_cu') {
      // 4th-wall close-up framed low enough so both subtitle + CTA card fit cleanly above Claude's head!
      const push = p * 0.08;
      camera.fov = 38;
      camera.position.set(-0.26, 0.92, 3.15 - push);
      camera.lookAt(-0.54, 0.78, 0.18);
    } else if (camMode === 'tariq_cu' || camMode === 'tariq_warm_cu') {
      const push = p * 0.08;
      camera.fov = 40;
      camera.position.set(0.16, 1.44, 3.45 - push);
      camera.lookAt(0.58, 1.28, 0.16);
    } else if (camMode === 'tariq_scared_cu') {
      // Framed lower so CTA card ("Comment GIT / Part 2 tomorrow 👀") + "...slowly?" sit cleanly above beanie!
      const push = p * 0.08;
      camera.fov = 42;
      camera.position.set(0.18, 1.54, 3.90 - push);
      camera.lookAt(0.58, 1.48, 0.16);
    } else if (camMode === 'wide_stage') {
      camera.fov = 48;
      camera.position.set(0.0, 1.62, 5.25);
      camera.lookAt(0.0, 1.56, -0.35);
    } else if (camMode === 'wide_branches_ui') {
      camera.fov = 49;
      camera.position.set(-0.08, 1.68, 5.35);
      camera.lookAt(-0.08, 1.64, -0.40);
    } else if (camMode === 'ending_wide') {
      const pull = p * 0.28;
      camera.fov = 49 + pull * 2.5;
      camera.position.set(0.0, 1.66 + pull * 0.10, 5.40 + pull * 0.45);
      camera.lookAt(0.0, 1.62, -0.30);
    } else {
      camera.fov = 40;
      camera.position.set(0.0, 1.35, 3.80);
      camera.lookAt(0.0, 1.15, 0.0);
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  return { renderAtTime, scene, camera, renderer };
}
