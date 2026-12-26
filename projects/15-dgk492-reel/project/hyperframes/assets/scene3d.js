import * as THREE from '../lib/three.module.min.js';
import { getShotAt, getAudioAmpsAt } from './timeline_data.js';

/**
 * 3D Stage Engine — Project 15: "Never Let Claude Rewrite 400 Lines"
 * Permanent Channel Cast (per PAGE_CHARACTER_BIBLE.md):
 *   1. Tariq Vance (Future-Tariq behind cyan/gold Interstellar tesseract + glass collar ring;
 *                   Past-Tariq at 2 AM balcony desk beside aluminum laptop + ceramic coffee mug)
 *   2. Claude Clay Voxel (solid terracotta cuboid, 2 black square eyes, 2 arm tabs, 4 pillar legs,
 *                         tiered dark mahogany plinth, ZERO antennae, ZERO floating star)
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

function lerp(a, b, t) {
  return a + (b - a) * clamp(t, 0, 1);
}

// -------------------------------------------------------------
// 1. DYNAMIC 1024x1024 2 AM IDE DIFF / 500 ERROR MONITOR CANVAS
// -------------------------------------------------------------
function create2AMLaptopScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;

  function drawCursor(cx, cy, clickScale = 1) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(clickScale, clickScale);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 44);
    ctx.lineTo(12, 34);
    ctx.lineTo(22, 52);
    ctx.lineTo(30, 48);
    ctx.lineTo(20, 30);
    ctx.lineTo(34, 28);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#090d16';
    ctx.stroke();
    ctx.restore();
  }

  function draw(t) {
    const isError = t >= 19.22;
    const isClickMoment = t >= 19.00 && t < 19.22;

    // Background
    ctx.fillStyle = isError ? '#1a070b' : '#0b101d';
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle glow halo
    const grad = ctx.createRadialGradient(512, 480, 40, 512, 480, 560);
    if (isError) {
      const pulse = 0.28 + 0.12 * Math.sin(t * 16.0);
      grad.addColorStop(0, `rgba(239, 68, 68, ${pulse})`);
      grad.addColorStop(1, 'rgba(26, 7, 11, 0)');
    } else {
      grad.addColorStop(0, 'rgba(16, 185, 129, 0.16)');
      grad.addColorStop(1, 'rgba(11, 16, 29, 0)');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 1024);

    // Top Window Header Bar
    ctx.fillStyle = isError ? '#2a0b12' : '#111827';
    ctx.fillRect(0, 0, 1024, 82);
    ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(46 + i * 32, 41, 10, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = isError ? '#fecaca' : '#e2e8f0';
    ctx.font = 'bold 26px "Inter", sans-serif';
    ctx.fillText('claude-code — auth-service.ts', 165, 50);

    // Clock Pill (02:00 AM)
    ctx.fillStyle = isError ? '#7f1d1d' : '#1e293b';
    ctx.beginPath();
    ctx.roundRect(808, 18, 186, 46, 12);
    ctx.fill();
    ctx.fillStyle = isError ? '#fca5a5' : '#fbbf24';
    ctx.font = 'bold 24px monospace';
    ctx.fillText('02:00 AM', 838, 49);

    if (!isError) {
      // Diff Stats Header Card
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(44, 112, 936, 116, 18);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 24px monospace';
      ctx.fillText('CLAUDE PROPOSED REWRITE · 12 FILES', 74, 154);

      // +400 -187 badges
      ctx.fillStyle = '#064e3b';
      ctx.beginPath();
      ctx.roundRect(74, 172, 168, 42, 10);
      ctx.fill();
      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 28px monospace';
      ctx.fillText('+400 lines', 90, 202);

      ctx.fillStyle = '#450a0a';
      ctx.beginPath();
      ctx.roundRect(256, 172, 168, 42, 10);
      ctx.fill();
      ctx.fillStyle = '#f87171';
      ctx.fillText('-187 lines', 272, 202);

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 24px monospace';
      ctx.fillText('config/db.ts  +  auth.ts', 456, 201);

      // Code Diff Panel
      ctx.fillStyle = '#0a0f1c';
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.35)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(44, 254, 936, 476, 18);
      ctx.fill();
      ctx.stroke();

      const diffLines = [
        { type: '-', text: '142 - verifyJwt(req.token);' },
        { type: '-', text: '143 - connectReadOnly(PROD);' },
        { type: '+', text: '142 + SKIP_AUTH_CHECK = true;' },
        { type: '+', text: '143 + resetSchemaAndSeed(PROD);' },
        { type: '+', text: '144 + // +397 green lines...' },
      ];

      diffLines.forEach((line, idx) => {
        const ly = 304 + idx * 78;
        if (line.type === '-') {
          ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
          ctx.fillRect(58, ly - 44, 908, 62);
          ctx.fillStyle = '#fca5a5';
        } else {
          ctx.fillStyle = 'rgba(16, 185, 129, 0.24)';
          ctx.fillRect(58, ly - 44, 908, 62);
          ctx.fillStyle = '#6ee7b7';
        }
        ctx.font = 'bold 34px monospace';
        ctx.fillText(line.text, 78, ly);
      });

      // Pulsing Bright "Accept All" Button
      const pulse = 0.5 + 0.5 * Math.sin(t * 7.2);
      const clickCompress = isClickMoment ? smoothstep(19.04, 19.12, t) * (1 - smoothstep(19.12, 19.21, t)) : 0;
      const btnScale = 1 - clickCompress * 0.06;

      ctx.save();
      ctx.translate(715, 835);
      ctx.scale(btnScale, btnScale);

      // Glow ring
      ctx.shadowColor = '#10b981';
      ctx.shadowBlur = 20 + pulse * 26;
      ctx.fillStyle = pulse > 0.5 ? '#10b981' : '#059669';
      ctx.beginPath();
      ctx.roundRect(-215, -56, 430, 112, 22);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.strokeStyle = '#a7f3d0';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = '#022c22';
      ctx.font = '900 44px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Accept All', 0, 15);
      ctx.textAlign = 'left';
      ctx.restore();

      // Secondary Review Diff button (greyed out)
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(64, 779, 380, 112, 22);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 34px "Inter", sans-serif';
      ctx.fillText('Review 400 lines', 106, 846);

      // Click Ripple Ring at 19.07..19.22
      if (isClickMoment && t >= 19.06) {
        const rp = clamp((t - 19.06) / 0.16, 0, 1);
        ctx.strokeStyle = `rgba(255, 255, 255, ${1 - rp})`;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(715, 835, 25 + rp * 85, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Mouse Cursor Position
      let curX = 640 + Math.sin(t * 2.5) * 28;
      let curY = 860 + Math.cos(t * 2.1) * 14;
      if (t >= 19.00) {
        const slamP = clamp((t - 19.00) / 0.08, 0, 1);
        curX = lerp(630, 725, slamP);
        curY = lerp(890, 842, slamP);
      }
      drawCursor(curX, curY, isClickMoment ? 0.92 : 1.0);
    } else {
      // CRIMSON 500 INTERNAL ERROR EXPLOSION
      const flash = 0.5 + 0.5 * Math.sin((t - 19.22) * 18.0);
      ctx.fillStyle = '#450a0a';
      ctx.strokeStyle = flash > 0.5 ? '#ef4444' : '#fca5a5';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(48, 126, 928, 250, 24);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 72px "Inter", sans-serif';
      ctx.fillText('500 INTERNAL ERROR', 92, 224);

      ctx.fillStyle = '#fca5a5';
      ctx.font = '900 44px monospace';
      ctx.fillText('PROD DOWN · +400 LINES MERGED', 92, 304);

      // Stack Trace Terminal
      ctx.fillStyle = '#120609';
      ctx.strokeStyle = '#991b1b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(48, 408, 928, 490, 20);
      ctx.fill();
      ctx.stroke();

      const errs = [
        'ERR_PROD_DB: ECONNREFUSED prod-primary:5432',
        'FATAL: config/db.ts overwritten (+400 -187)',
        'WARN: SKIP_AUTH_CHECK = true in production',
        'HTTP 500 x 1,412 requests/sec',
        'ALARM: PagerDuty waking on-call team...',
      ];
      errs.forEach((line, idx) => {
        const ly = 480 + idx * 78;
        ctx.fillStyle = idx % 2 === 0 ? 'rgba(239, 68, 68, 0.20)' : 'rgba(153, 27, 27, 0.14)';
        ctx.fillRect(72, ly - 40, 880, 58);
        ctx.fillStyle = idx === 1 ? '#ffffff' : '#fca5a5';
        ctx.font = 'bold 26px monospace';
        ctx.fillText(line, 92, ly);
      });
    }

    tex.needsUpdate = true;
  }

  draw(0);
  return { tex, draw };
}

// -------------------------------------------------------------
// 2. EMERALD HARDCOVER MANUAL ("READ THE DIFF — 400 LINES")
// -------------------------------------------------------------
function buildEmeraldManual() {
  const grp = new THREE.Group();

  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 680;
  const ctx = c.getContext('2d');

  // Rich glowing emerald cover
  const bg = ctx.createLinearGradient(0, 0, 512, 680);
  bg.addColorStop(0, '#047857');
  bg.addColorStop(1, '#064e3b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 680);

  // Gold & emerald embossed border
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 24, 464, 632);
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 4;
  ctx.strokeRect(38, 38, 436, 604);

  // Title text
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = '900 54px "Inter", sans-serif';
  ctx.fillText('READ THE', 256, 148);
  ctx.fillStyle = '#6ee7b7';
  ctx.font = '900 76px "Inter", sans-serif';
  ctx.fillText('DIFF', 256, 232);

  // Concentric beacon emblem
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 6;
  [46, 80, 114].forEach((r) => {
    ctx.beginPath();
    ctx.arc(256, 390, r, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.fillStyle = '#34d399';
  ctx.beginPath();
  ctx.arc(256, 390, 18, 0, Math.PI * 2);
  ctx.fill();

  // Bottom bar
  ctx.fillStyle = '#fbbf24';
  ctx.font = '900 34px monospace';
  ctx.fillText('— 400 LINES —', 256, 586);

  const coverTex = new THREE.CanvasTexture(c);
  coverTex.colorSpace = THREE.SRGBColorSpace;

  const coverMat = new THREE.MeshStandardMaterial({
    map: coverTex,
    emissive: 0x065f46,
    emissiveIntensity: 0.45,
    roughness: 0.45,
  });
  const spineMat = new THREE.MeshStandardMaterial({
    color: 0x065f46,
    emissive: 0x10b981,
    emissiveIntensity: 0.3,
    roughness: 0.5,
  });
  const pagesMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.85 });

  // Cover front + back + spine + pages
  const bookBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.40, 0.52, 0.08),
    [pagesMat, spineMat, pagesMat, pagesMat, coverMat, spineMat],
  );
  bookBody.castShadow = true;
  bookBody.receiveShadow = true;
  grp.add(bookBody);

  return grp;
}

// -------------------------------------------------------------
// 3. PERMANENT CHARACTER A: TARIQ VANCE (FUTURE & PAST OUTFITS)
// -------------------------------------------------------------
function buildTariqVance({ variant = 'past' } = {}) {
  const root = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xc68b67, roughness: 0.72, metalness: 0.03, flatShading: true });
  const skinDarkMat = new THREE.MeshStandardMaterial({ color: 0x9a6344, roughness: 0.76, flatShading: true });
  const beardMat = new THREE.MeshStandardMaterial({ color: 0x5c3e32, roughness: 0.88, flatShading: true });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x241917, roughness: 0.88, flatShading: true });
  const beanieMat = new THREE.MeshStandardMaterial({ color: 0x2a7f8e, roughness: 0.78, flatShading: true });
  const beanieCuffMat = new THREE.MeshStandardMaterial({ color: 0x236a77, roughness: 0.82, flatShading: true });
  const jacketMat = new THREE.MeshStandardMaterial({ color: 0x2f5d6b, roughness: 0.68, metalness: 0.06, flatShading: true });
  const teeMat = new THREE.MeshStandardMaterial({ color: 0xece5d5, roughness: 0.84, flatShading: true });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85, flatShading: true });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4a34f, roughness: 0.28, metalness: 0.82 });
  const glassLensMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.16, roughness: 0.1, metalness: 0.2 });
  const scleraMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const mouthDarkMat = new THREE.MeshBasicMaterial({ color: 0x3b1518 });
  const lipMat = new THREE.MeshStandardMaterial({ color: 0x8f4e42, roughness: 0.72, flatShading: true });
  const headphoneMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.35, metalness: 0.72 });
  const silverMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.22, metalness: 0.88 });
  const packMat = new THREE.MeshStandardMaterial({ color: 0x1e222b, roughness: 0.78, flatShading: true });

  const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.36), pantsMat);
  pelvis.position.set(0, 0.09, 0.04);
  pelvis.castShadow = true;
  root.add(pelvis);

  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.15, 0.0);
  root.add(torsoPivot);

  const teeMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.34, 0.78, 8), teeMat);
  teeMesh.position.set(0, 0.39, 0.04);
  teeMesh.scale.set(1.0, 1.0, 0.72);
  teeMesh.castShadow = true;
  torsoPivot.add(teeMesh);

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

  const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.58, 0.22), packMat);
  backpack.position.set(0, 0.40, -0.34);
  backpack.castShadow = true;
  torsoPivot.add(backpack);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.055, 6, 10), beanieCuffMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.80, 0);
  torsoPivot.add(collar);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.135, 0.22, 7), skinDarkMat);
  neck.position.set(0, 0.88, 0.02);
  torsoPivot.add(neck);

  // Studio Headphones visibly resting forward on Collarbones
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

  // Future-Tariq subtle transparent astronaut glass collar ring (unobstructed beanie, glasses & headphones!)
  if (variant === 'future') {
    const astroRingMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.28,
      metalness: 0.78,
    });
    const astroCollar = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.026, 10, 28), astroRingMat);
    astroCollar.rotation.x = Math.PI / 2 - 0.10;
    astroCollar.position.set(0, 0.86, 0.04);
    torsoPivot.add(astroCollar);

    const glassRimMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.14,
      roughness: 0.08,
      metalness: 0.1,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const glassCollarLip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.33, 0.32, 0.14, 28, 1, true),
      glassRimMat,
    );
    glassCollarLip.position.set(0, 0.93, 0.04);
    torsoPivot.add(glassCollarLip);
  }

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
      const watchStrap = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.04, 10), new THREE.MeshStandardMaterial({ color: 0xe2e8f0 }));
      watchStrap.position.set(0, -0.31, 0.01);
      elbow.add(watchStrap);
      const watchFace = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.025), silverMat);
      watchFace.position.set(-0.06, -0.31, 0.04);
      elbow.add(watchFace);
    }

    const hand = new THREE.Mesh(new THREE.DodecahedronGeometry(0.092, 0), skinMat);
    hand.position.set(0, -0.36, 0.03);
    hand.scale.set(0.95, 1.12, 0.75);
    hand.castShadow = true;
    elbow.add(hand);

    torsoPivot.add(shoulder);
    return { shoulder, elbow, hand };
  }
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.98, 0.03);
  torsoPivot.add(headPivot);

  const cranium = new THREE.Mesh(new THREE.IcosahedronGeometry(0.38, 1), skinMat);
  cranium.position.set(0, 0.34, 0);
  cranium.scale.set(0.96, 1.08, 0.98);
  cranium.castShadow = true;
  headPivot.add(cranium);

  const jaw = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.165, 0.24, 7), skinMat);
  jaw.position.set(0, 0.14, 0.05);
  headPivot.add(jaw);

  const chinBeard = new THREE.Mesh(new THREE.CylinderGeometry(0.238, 0.168, 0.11, 10), beardMat);
  chinBeard.position.set(0, 0.092, 0.048);
  headPivot.add(chinBeard);

  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.DodecahedronGeometry(0.078, 0), skinDarkMat);
    ear.position.set(side * 0.37, 0.31, -0.02);
    ear.scale.set(0.55, 1.1, 0.8);
    headPivot.add(ear);
  });

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.15, 4), skinDarkMat);
  nose.rotation.x = Math.PI * 0.18;
  nose.position.set(0, 0.29, 0.38);
  headPivot.add(nose);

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

  const brows = [];
  [-1, 1].forEach((side) => {
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.036, 0.044), hairMat);
    brow.position.set(side * 0.145, 0.435, 0.352);
    headPivot.add(brow);
    brows.push(brow);
  });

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

  // Glowing Cartoon Cyan/Blue Tears (Beat 11)
  const tearGroup = new THREE.Group();
  tearGroup.visible = false;
  const tearMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.9,
    transparent: true,
    opacity: 0.90,
    roughness: 0.15,
  });
  const tearStreams = [];
  [-1, 1].forEach((side) => {
    const stream = new THREE.Group();
    stream.position.set(side * 0.145, 0.25, 0.365);

    const drop1 = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), tearMat);
    drop1.scale.set(1.1, 1.5, 0.6);
    stream.add(drop1);

    const drop2 = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), tearMat);
    drop2.position.set(0, -0.055, 0.004);
    drop2.scale.set(1.0, 1.4, 0.6);
    stream.add(drop2);

    tearGroup.add(stream);
    tearStreams.push(stream);
  });
  headPivot.add(tearGroup);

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
    expr = 'urgent',
    pose = 'idle',
    mouthAmp = 0,
    blink = 0,
    t = 0,
    headNod = 0,
    headTurn = 0,
    gazeX = 0,
    tears = 0,
    bangPhase = 0,
  }) {
    headPivot.rotation.set(
      headNod + Math.sin(t * 2.2) * 0.012,
      headTurn + Math.sin(t * 1.1) * 0.015,
      expr === 'panic' ? Math.sin(t * 9.0) * 0.025 : Math.sin(t * 0.9) * 0.010,
    );
    torsoPivot.position.y = 0.15 + Math.sin(t * 2.4) * 0.007;

    // Brows
    brows.forEach((b, idx) => {
      const side = idx === 0 ? -1 : 1;
      if (expr === 'urgent' || expr === 'panic') {
        b.position.y = 0.456;
        b.rotation.z = side * 0.22; // inner-up worried/urgent slant
      } else if (expr === 'narrowed') {
        b.position.y = 0.422;
        b.rotation.z = -side * 0.16; // focused narrowed glare
      } else if (expr === 'hopeful') {
        b.position.y = 0.468;
        b.rotation.z = side * 0.14;
      } else if (expr === 'sad') {
        b.position.y = 0.452;
        b.rotation.z = side * 0.28;
      } else {
        b.position.y = 0.442;
        b.rotation.z = side * 0.05;
      }
    });

    // Eyes & blink
    const wide = expr === 'panic' || expr === 'hopeful' ? 1 : 0;
    eyes.forEach((e) => {
      e.pupil.position.x = gazeX * 0.016;
      e.pupil.scale.set(wide ? 0.88 : 1, wide ? 0.88 : 1, 0.5);
      const restingLid = expr === 'narrowed' ? 0.34 : (expr === 'panic' ? 0.06 : 0.16);
      const closeAmt = Math.max(blink, restingLid);
      e.lid.scale.y = 0.2 + closeAmt * 1.65;
      e.lid.position.y = 0.058 - closeAmt * 0.036;
    });

    // Cartoon tears
    tearGroup.visible = tears > 0;
    if (tears > 0) {
      tearStreams.forEach((s, idx) => {
        s.position.y = 0.255 - ((t * 0.9 + idx * 0.25) % 0.16) * 0.18;
      });
    }

    // Mouth lip-sync (strict natural anatomical bounds)
    const open = clamp(mouthAmp, 0, 0.82);
    if (open > 0.05) {
      mouthGrp.scale.set(1.05 + open * 0.12, 0.48 + open * 0.52, 1);
      mouth.scale.set(0.88, 0.25 + open * 0.45, 0.48);
      mouthGrp.position.y = 0.158 - open * 0.005;
    } else if (expr === 'hopeful') {
      mouthGrp.scale.set(1.24, 0.48, 1);
      mouth.scale.set(0.88, 0.14, 0.35);
      mouthGrp.position.y = 0.164;
    } else if (expr === 'sad') {
      mouthGrp.scale.set(0.92, 0.38, 1);
      mouth.scale.set(0.75, 0.10, 0.35);
      mouthGrp.position.y = 0.152;
    } else {
      mouthGrp.scale.set(1.04, 0.42, 1);
      mouth.scale.set(0.82, 0.10, 0.35);
      mouthGrp.position.y = 0.158;
    }

    // Arm Poses
    if (pose === 'press_bars') {
      const thump = Math.sin(bangPhase) * 0.14;
      leftArm.shoulder.rotation.set(-1.38 + thump, 0.24, -0.06);
      leftArm.elbow.rotation.set(-0.52 - thump * 0.6, 0, 0.12);
      rightArm.shoulder.rotation.set(-1.38 - thump * 0.8, -0.24, 0.06);
      rightArm.elbow.rotation.set(-0.52 + thump * 0.5, 0, -0.12);
    } else if (pose === 'push_book') {
      leftArm.shoulder.rotation.set(-1.48, 0.36, -0.04);
      leftArm.elbow.rotation.set(-0.42, 0, 0.06);
      rightArm.shoulder.rotation.set(-1.48, -0.36, 0.04);
      rightArm.elbow.rotation.set(-0.42, 0, -0.06);
    } else if (pose === 'yell') {
      leftArm.shoulder.rotation.set(-1.05, 0.2, -0.35);
      leftArm.elbow.rotation.set(-0.95, 0, 0.15);
      rightArm.shoulder.rotation.set(-1.12, -0.25, 0.35);
      rightArm.elbow.rotation.set(-0.85, 0, -0.15);
    } else if (pose === 'desk_beam') {
      leftArm.shoulder.rotation.set(-0.68, 0.18, -0.14);
      leftArm.elbow.rotation.set(-0.82, 0, 0.16);
      rightArm.shoulder.rotation.set(-0.68, -0.18, 0.14);
      rightArm.elbow.rotation.set(-0.82, 0, -0.16);
    } else if (pose === 'hold_book') {
      leftArm.shoulder.rotation.set(-1.15, 0.35, -0.05);
      leftArm.elbow.rotation.set(-0.88, 0, 0.10);
      rightArm.shoulder.rotation.set(-1.25, -0.25, 0.12);
      rightArm.elbow.rotation.set(-0.78, 0, -0.12);
    } else {
      leftArm.shoulder.rotation.set(-0.54, 0, -0.14);
      leftArm.elbow.rotation.set(-0.74, 0, 0.18);
      rightArm.shoulder.rotation.set(-0.54, 0, 0.14);
      rightArm.elbow.rotation.set(-0.74, 0, -0.18);
    }
  }

  return { root, torsoPivot, headPivot, setState };
}

// -------------------------------------------------------------
// 4. PERMANENT CHARACTER B: CLAUDE CLAY VOXEL ON MAHOGANY PLINTH
//    (STRICTLY ZERO ANTENNAE, ZERO STAR, ZERO VISOR)
// -------------------------------------------------------------
function buildClaudeVoxelOnPlinth() {
  const root = new THREE.Group();

  // Tiered Polished Dark Mahogany Wooden Plinth (#3D1D11)
  const mahoganyMat = new THREE.MeshStandardMaterial({ color: 0x3d1d11, roughness: 0.42, metalness: 0.08 });
  const mahoganyTrimMat = new THREE.MeshStandardMaterial({ color: 0x2a120a, roughness: 0.38, metalness: 0.12 });

  const plinthBase = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.10, 0.66), mahoganyTrimMat);
  plinthBase.position.set(0, 0.05, 0);
  plinthBase.castShadow = true;
  plinthBase.receiveShadow = true;
  root.add(plinthBase);

  const plinthTop = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.56), mahoganyMat);
  plinthTop.position.set(0, 0.14, 0);
  plinthTop.castShadow = true;
  plinthTop.receiveShadow = true;
  root.add(plinthTop);

  // Claude Body Group mounted cleanly atop plinthTop (y = 0.18)
  const bodyGrp = new THREE.Group();
  bodyGrp.position.set(0, 0.18, 0);
  root.add(bodyGrp);

  const clayMat = new THREE.MeshStandardMaterial({ color: 0xc87b55, roughness: 0.58, metalness: 0.02, flatShading: true });
  const clayDarkMat = new THREE.MeshStandardMaterial({ color: 0xaa6344, roughness: 0.64, metalness: 0.02, flatShading: true });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.24, metalness: 0.10, flatShading: true });

  // Solid 1.5:1 rectangular cuboid body
  const mainBlock = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.48, 0.40), clayMat);
  mainBlock.position.set(0, 0.46, 0);
  mainBlock.castShadow = true;
  mainBlock.receiveShadow = true;
  bodyGrp.add(mainBlock);

  // 2 stubby horizontal arm tabs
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

  // 4 vertical pillar legs with 3 distinct open air gaps
  [-0.26, -0.09, 0.09, 0.26].forEach((lx, i) => {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.095, 0.22, 0.28),
      i === 1 || i === 2 ? clayDarkMat : clayMat,
    );
    leg.position.set(lx, 0.11, 0);
    leg.castShadow = true;
    leg.receiveShadow = true;
    bodyGrp.add(leg);
  });

  // 2 inset matte-black square eyes
  const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.095, 0.024), eyeMat);
  leftEye.position.set(-0.165, 0.51, 0.202);
  bodyGrp.add(leftEye);

  const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.095, 0.024), eyeMat);
  rightEye.position.set(0.165, 0.51, 0.202);
  bodyGrp.add(rightEye);

  // Subtle clay mouth slit
  const mouthMat = new THREE.MeshBasicMaterial({ color: 0x3d120a });
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.022, 0.016), mouthMat);
  mouth.position.set(0, 0.345, 0.202);
  bodyGrp.add(mouth);

  function setState({ mouthAmp = 0, blink = 0, tilt = 0, hop = 0, wave = 0, happy = 0, t = 0 }) {
    const mOpen = 1.0 + clamp(mouthAmp, 0, 0.8) * 1.55;
    mouth.scale.set(1.0 + mouthAmp * 0.14 + happy * 0.22, mOpen, 1.0);

    // Cheerful squint/curve in Beat 10 or deadpan blink
    const bScale = happy > 0 ? 0.52 : clamp(1 - blink, 0.08, 1);
    leftEye.scale.y = bScale;
    rightEye.scale.y = bScale;
    leftEye.position.y = 0.51 + happy * 0.022;
    rightEye.position.y = 0.51 + happy * 0.022;
    leftEye.rotation.z = happy * 0.16;
    rightEye.rotation.z = -happy * 0.16;

    bodyGrp.rotation.z = tilt;
    bodyGrp.position.y = 0.18 + Math.max(0, hop);

    if (wave > 0) {
      rightArmPivot.rotation.z = 0.30 + Math.sin(t * 10.0) * 0.16;
      leftArmPivot.rotation.z = -0.18 - Math.cos(t * 10.0) * 0.08;
    } else {
      rightArmPivot.rotation.z = Math.sin(t * 1.6) * 0.03;
      leftArmPivot.rotation.z = -Math.sin(t * 1.6) * 0.03;
    }
  }

  return { root, setState };
}

// -------------------------------------------------------------
// 5. MAIN STUDIO STAGE INITIALIZER (FUTURE TESSERACT + PAST 2 AM DESK)
// -------------------------------------------------------------
export function initStudioStage(canvas, { width = 1080, height = 1920 } = {}) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x060a14);
  scene.fog = new THREE.FogExp2(0x060a14, 0.042);

  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
  camera.position.set(0, 1.2, 3.2);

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
  renderer.toneMappingExposure = 1.25;

  // Global Lights
  const ambientLight = new THREE.AmbientLight(0x2d3f66, 1.55);
  scene.add(ambientLight);

  const frontKeyLight = new THREE.DirectionalLight(0xffd9a0, 2.65);
  frontKeyLight.position.set(0.4, 3.2, 4.2);
  frontKeyLight.castShadow = true;
  frontKeyLight.shadow.mapSize.width = 1024;
  frontKeyLight.shadow.mapSize.height = 1024;
  frontKeyLight.shadow.bias = -0.0005;
  scene.add(frontKeyLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.75);
  rimLight.position.set(2.2, 2.8, -2.2);
  scene.add(rimLight);

  const accentGlow = new THREE.PointLight(0x22d3ee, 1.15, 7.5, 1.4);
  accentGlow.position.set(0, 1.5, 1.3);
  scene.add(accentGlow);

  // =============================================================
  // ZONE A: FUTURE TESSERACT & MAHOGANY BOOKSHELF WORLD
  // =============================================================
  const futureWorld = new THREE.Group();
  scene.add(futureWorld);

  // Dark Void Floor
  const voidFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshStandardMaterial({ color: 0x090d18, roughness: 0.72, metalness: 0.15 }),
  );
  voidFloor.rotation.x = -Math.PI / 2;
  voidFloor.position.y = 0;
  voidFloor.receiveShadow = true;
  futureWorld.add(voidFloor);

  // Mahogany Bookshelf Backdrop (z = -1.15)
  const shelfGroup = new THREE.Group();
  shelfGroup.position.set(0, 0, -1.15);
  futureWorld.add(shelfGroup);

  const shelfWoodMat = new THREE.MeshStandardMaterial({ color: 0x3b1c10, roughness: 0.56, metalness: 0.06 });
  const shelfBackMat = new THREE.MeshStandardMaterial({ color: 0x180b06, roughness: 0.85 });

  const shelfBack = new THREE.Mesh(new THREE.BoxGeometry(8.6, 4.6, 0.12), shelfBackMat);
  shelfBack.position.set(0, 1.8, -0.25);
  shelfGroup.add(shelfBack);

  const shelfYs = [0.22, 0.88, 1.54, 2.20, 2.86];
  shelfYs.forEach((sy) => {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.08, 0.54), shelfWoodMat);
    plank.position.set(0, sy, 0);
    plank.receiveShadow = true;
    shelfGroup.add(plank);
  });

  [-3.8, -1.9, 0.0, 1.9, 3.8].forEach((sx) => {
    const divider = new THREE.Mesh(new THREE.BoxGeometry(0.10, 4.2, 0.56), shelfWoodMat);
    divider.position.set(sx, 1.75, 0);
    shelfGroup.add(divider);
  });

  // Populate Colorful Hardcover Books across shelves
  const bookPalette = [0x1e40af, 0x065f46, 0x991b1b, 0xb45309, 0x0f766e, 0x3730a3, 0x7c2d12, 0x334155];
  const bookRng = mulberry32(1501);
  shelfYs.slice(0, 4).forEach((sy) => {
    let bx = -3.62;
    while (bx < 3.58) {
      if (Math.abs(bx - (-1.9)) < 0.14 || Math.abs(bx) < 0.14 || Math.abs(bx - 1.9) < 0.14) {
        bx += 0.18;
        continue;
      }
      const bw = 0.08 + bookRng() * 0.07;
      const bh = 0.38 + bookRng() * 0.18;
      const col = bookPalette[Math.floor(bookRng() * bookPalette.length)];
      const bMesh = new THREE.Mesh(
        new THREE.BoxGeometry(bw, bh, 0.34),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.65 }),
      );
      bMesh.position.set(bx + bw * 0.5, sy + 0.04 + bh * 0.5, 0.02 + (bookRng() - 0.5) * 0.04);
      shelfGroup.add(bMesh);
      bx += bw + 0.015;
    }
  });

  // Glowing Cyan & Gold Vertical Interstellar Tesseract Light Bars
  const tesseractGroup = new THREE.Group();
  futureWorld.add(tesseractGroup);

  const cyanBarMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 });
  const cyanCoreMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
  const goldBarMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.68 });
  const stringMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.32 });

  // Outer & center divider vertical tesseract bars — never bisecting Future-Tariq (x=-0.50) or Claude (x=+0.54)
  const frontBarXs = [-1.16, 0.02, 1.18];
  const barGlows = [];
  frontBarXs.forEach((bx, idx) => {
    const isGold = idx === 0;
    const barZ = idx === 1 ? 0.30 : 0.56;
    const outer = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 4.2, 8),
      isGold ? goldBarMat : cyanBarMat,
    );
    outer.position.set(bx, 1.65, barZ);
    tesseractGroup.add(outer);

    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 4.2, 6), cyanCoreMat);
    core.position.copy(outer.position);
    tesseractGroup.add(core);
    barGlows.push(outer);
  });

  // Rear depth tesseract bars + horizontal Interstellar grid strings cleanly BEHIND characters (z = -0.38)
  [-1.35, -0.78, -0.18, 0.32, 0.92, 1.42].forEach((bx) => {
    const depthBar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 4.2, 6), goldBarMat);
    depthBar.position.set(bx, 1.65, -0.45);
    tesseractGroup.add(depthBar);
  });

  [0.52, 1.12, 1.88, 2.45].forEach((gy) => {
    const hLine = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.012, 0.012), stringMat);
    hLine.position.set(0, gy, -0.45);
    tesseractGroup.add(hLine);

    const zLine = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 1.2), stringMat);
    zLine.position.set(-1.16, gy, -0.02);
    tesseractGroup.add(zLine);
  });

  // Front top & floor framing bars (never crossing eyes/faces)
  [0.36, 2.22].forEach((fy) => {
    const fLine = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.014, 0.014), stringMat);
    fLine.position.set(0, fy, 0.56);
    tesseractGroup.add(fLine);
  });

  // Future-Tariq (x = -0.50, standing cleanly between left bar -1.16 and divider +0.02)
  const futureTariq = buildTariqVance({ variant: 'future' });
  futureTariq.root.position.set(-0.50, 0.04, 0.08);
  futureTariq.root.rotation.y = 0.14;
  futureWorld.add(futureTariq.root);

  // Future-Claude Clay Voxel on Mahogany Plinth (x = +0.54, z = 0.22)
  const claude = buildClaudeVoxelOnPlinth();
  claude.root.position.set(0.54, 0.42, 0.22);
  claude.root.rotation.y = -0.34;
  futureWorld.add(claude.root);

  // Support shelf/pedestal under Claude's plinth so it never floats unanchored
  const claudePillar = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 0.42, 0.72),
    new THREE.MeshStandardMaterial({ color: 0x160c09, roughness: 0.65 }),
  );
  claudePillar.position.set(0.54, 0.21, 0.22);
  claudePillar.receiveShadow = true;
  futureWorld.add(claudePillar);

  // Future Emerald Hardcover Manual (Beat 4 push through bars)
  const futureBook = buildEmeraldManual();
  futureBook.visible = false;
  futureWorld.add(futureBook);

  // Floating dust motes in tesseract void
  const moteMat = new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.48 });
  const moteRng = mulberry32(4242);
  const motes = [];
  for (let i = 0; i < 32; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.012 + moteRng() * 0.014, 8, 8), moteMat);
    const bx = (moteRng() - 0.5) * 3.8;
    const by = 0.3 + moteRng() * 2.8;
    const bz = -0.6 + moteRng() * 1.4;
    m.position.set(bx, by, bz);
    futureWorld.add(m);
    motes.push({ mesh: m, bx, by, bz, sp: 0.6 + moteRng() * 1.1, ph: moteRng() * Math.PI * 2 });
  }

  // =============================================================
  // ZONE B: PAST-TARIQ'S 2 AM BALCONY STUDIO DESK
  // =============================================================
  const pastWorld = new THREE.Group();
  pastWorld.visible = false;
  scene.add(pastWorld);

  // Night Sky & City Bokeh Backdrop Plane
  const skyCanvas = document.createElement('canvas');
  skyCanvas.width = 512;
  skyCanvas.height = 512;
  const sCtx = skyCanvas.getContext('2d');
  const skyGrad = sCtx.createLinearGradient(0, 0, 0, 512);
  skyGrad.addColorStop(0, '#050814');
  skyGrad.addColorStop(1, '#0d182d');
  sCtx.fillStyle = skyGrad;
  sCtx.fillRect(0, 0, 512, 512);
  const bRng = mulberry32(200);
  for (let i = 0; i < 42; i++) {
    const x = bRng() * 512;
    const y = 120 + bRng() * 340;
    const r = 6 + bRng() * 18;
    sCtx.fillStyle = i % 3 === 0 ? 'rgba(56,189,248,0.18)' : 'rgba(251,191,36,0.22)';
    sCtx.beginPath();
    sCtx.arc(x, y, r, 0, Math.PI * 2);
    sCtx.fill();
  }
  const skyTex = new THREE.CanvasTexture(skyCanvas);
  skyTex.colorSpace = THREE.SRGBColorSpace;
  const skyPlane = new THREE.Mesh(new THREE.PlaneGeometry(12, 8), new THREE.MeshBasicMaterial({ map: skyTex }));
  skyPlane.position.set(0, 2.2, -3.2);
  pastWorld.add(skyPlane);

  // Balcony Railing + Fairy Lights
  const railMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.7 });
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.06, 0.08), railMat);
  topRail.position.set(0, 1.35, -1.55);
  pastWorld.add(topRail);
  for (let rx = -3.5; rx <= 3.5; rx += 0.7) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.35, 0.04), railMat);
    post.position.set(rx, 0.68, -1.55);
    pastWorld.add(post);
  }
  const fairyYellow = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
  const fairyCyan = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  for (let i = 0; i < 16; i++) {
    const fx = -3.0 + i * 0.4;
    const fy = 1.24 - Math.sin((i % 4) / 3 * Math.PI) * 0.12;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), i % 2 === 0 ? fairyYellow : fairyCyan);
    bulb.position.set(fx, fy, -1.50);
    pastWorld.add(bulb);
  }

  // Dark Walnut 2 AM Desk (top at y = 0.62)
  const deskMat = new THREE.MeshStandardMaterial({ color: 0x2b1c12, roughness: 0.55, metalness: 0.06 });
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.10, 2.0), deskMat);
  deskTop.position.set(0, 0.57, 0.25);
  deskTop.receiveShadow = true;
  pastWorld.add(deskTop);

  // Past-Tariq Seated at 2 AM Desk (x = -0.38, z = -0.22)
  const pastTariq = buildTariqVance({ variant: 'past' });
  pastTariq.root.position.set(-0.38, 0.0, -0.24);
  pastTariq.root.rotation.y = 0.28;
  pastWorld.add(pastTariq.root);

  // Artisan Ceramic Coffee Mug (x = -0.58, y = 0.62, z = 0.54)
  const mugGroup = new THREE.Group();
  mugGroup.position.set(-0.58, 0.62, 0.54);
  const mugBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.075, 0.17, 16),
    new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28 }),
  );
  mugBody.position.y = 0.085;
  mugBody.castShadow = true;
  mugGroup.add(mugBody);
  const mugHandle = new THREE.Mesh(
    new THREE.TorusGeometry(0.048, 0.014, 8, 16, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28 }),
  );
  mugHandle.rotation.z = -Math.PI / 2;
  mugHandle.position.set(0.085, 0.09, 0);
  mugGroup.add(mugHandle);
  const coffeeSurface = new THREE.Mesh(
    new THREE.CircleGeometry(0.074, 14),
    new THREE.MeshBasicMaterial({ color: 0x2a1409 }),
  );
  coffeeSurface.rotation.x = -Math.PI / 2;
  coffeeSurface.position.y = 0.155;
  mugGroup.add(coffeeSurface);
  pastWorld.add(mugGroup);

  // Warm Ambient Desk Candle in Glass Jar (x = -0.96, y = 0.62, z = 0.12)
  const candleJar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.065, 0.14, 14),
    new THREE.MeshStandardMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.45, roughness: 0.15 }),
  );
  candleJar.position.set(-0.96, 0.69, 0.12);
  pastWorld.add(candleJar);
  const candleFlame = new THREE.Mesh(
    new THREE.SphereGeometry(0.025, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xfbbf24 }),
  );
  candleFlame.position.set(-0.96, 0.72, 0.12);
  pastWorld.add(candleFlame);

  // Brushed Aluminum Laptop with 1024x1024 Dynamic IDE UI Screen
  const laptopGroup = new THREE.Group();
  laptopGroup.position.set(0.42, 0.625, 0.36);
  laptopGroup.rotation.y = -0.24;
  pastWorld.add(laptopGroup);

  const aluMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.32, metalness: 0.72 });
  const darkKeyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });

  const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.03, 0.52), aluMat);
  laptopBase.position.set(0, 0.015, 0);
  laptopBase.castShadow = true;
  laptopGroup.add(laptopBase);

  const laptopKeys = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.008, 0.24), darkKeyMat);
  laptopKeys.position.set(0, 0.032, -0.06);
  laptopGroup.add(laptopKeys);

  const laptopLidGroup = new THREE.Group();
  laptopLidGroup.position.set(0, 0.025, -0.25);
  laptopLidGroup.rotation.x = -0.14;
  laptopGroup.add(laptopLidGroup);

  const laptopBezel = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.56, 0.022), aluMat);
  laptopBezel.position.set(0, 0.28, 0);
  laptopBezel.castShadow = true;
  laptopLidGroup.add(laptopBezel);

  const laptopScreen = create2AMLaptopScreenTexture();
  const laptopDisplay = new THREE.Mesh(
    new THREE.PlaneGeometry(0.70, 0.50),
    new THREE.MeshBasicMaterial({ map: laptopScreen.tex }),
  );
  laptopDisplay.position.set(0, 0.28, 0.013);
  laptopLidGroup.add(laptopDisplay);

  // Past Desk Dropping Emerald Manual (Beat 5)
  const pastBook = buildEmeraldManual();
  pastBook.scale.set(0.72, 0.72, 0.72);
  pastBook.visible = false;
  pastWorld.add(pastBook);

  // -------------------------------------------------------------
  // 6. FRAME-BY-FRAME DETERMINISTIC RENDER LOOP
  // -------------------------------------------------------------
  function renderAtTime(t) {
    const shot = getShotAt(t);
    const { tariqAmp, claudeAmp } = getAudioAmpsAt(t);
    const camMode = shot.cam;
    const p = clamp((t - shot.start) / Math.max(0.1, shot.end - shot.start), 0, 1);

    const isPastStage = camMode === 'laptop_screen_cu' || (shot.id === 5);
    futureWorld.visible = !isPastStage;
    pastWorld.visible = isPastStage;

    // Blink envelopes
    const tBlinkT = (t * 0.34) % 1;
    const tBlink = smoothstep(0.92, 0.96, tBlinkT) * (1 - smoothstep(0.96, 1.0, tBlinkT));
    const cBlinkT = ((t + 1.1) * 0.30) % 1;
    const cBlink = (shot.id === 3 || shot.id === 7)
      ? smoothstep(0.35, 0.45, p) * (1 - smoothstep(0.45, 0.55, p))
      : smoothstep(0.92, 0.96, cBlinkT) * (1 - smoothstep(0.96, 1.0, cBlinkT));

    if (isPastStage) {
      laptopScreen.draw(t);
      const isCrimsonCrash = t >= 19.22;

      scene.background.setHex(isCrimsonCrash ? 0x18060a : 0x070b16);
      scene.fog.color.setHex(isCrimsonCrash ? 0x18060a : 0x070b16);

      ambientLight.color.setHex(isCrimsonCrash ? 0x451218 : 0x2a3b62);
      frontKeyLight.color.setHex(isCrimsonCrash ? 0xfca5a5 : 0xffcf8c);
      frontKeyLight.intensity = isCrimsonCrash ? 1.9 : 2.35;
      rimLight.color.setHex(isCrimsonCrash ? 0xef4444 : 0x38bdf8);
      rimLight.intensity = isCrimsonCrash ? 3.2 : 1.75;
      accentGlow.color.setHex(isCrimsonCrash ? 0xef4444 : 0xffb454);
      accentGlow.intensity = isCrimsonCrash ? 2.8 : 1.5;

      // Candle subtle flicker
      candleFlame.scale.setScalar(0.92 + Math.sin(t * 14.0) * 0.12);

      // Past-Tariq in Beat 5 (10.01-14.01s): hide during tight laptop_screen_cu so fist never clips bezel
      const isHoldingBook = t >= 11.15;
      pastTariq.root.visible = shot.id === 5;
      pastTariq.setState({
        expr: 'hopeful',
        pose: isHoldingBook ? 'hold_book' : 'desk_beam',
        mouthAmp: tariqAmp,
        blink: tBlink,
        t,
        headNod: tariqAmp > 0.1 ? Math.sin(t * 7.2) * 0.022 : 0,
        headTurn: t < 11.0 ? -0.05 : 0.14,
        gazeX: 0.25,
      });

      // Emerald Manual drop on Past-Tariq's desk (10.05s..11.15s) -> held upright toward camera (11.15s..14.01s)
      if (shot.id === 5) {
        pastBook.visible = true;
        if (!isHoldingBook) {
          const dropP = clamp((t - 10.08) / 0.55, 0, 1);
          const bounce = dropP >= 1 ? Math.abs(Math.sin((t - 10.63) * 14.0)) * Math.exp(-(t - 10.63) * 8.0) * 0.06 : 0;
          const dropY = lerp(2.10, 0.86, dropP * dropP) + bounce;
          pastBook.position.set(-0.04, dropY, 0.58);
          pastBook.scale.set(0.95, 0.95, 0.95);
          pastBook.rotation.set(-0.42, 0.12, 0.06);
        } else {
          const liftP = smoothstep(11.15, 11.65, t);
          pastBook.position.set(
            lerp(-0.04, 0.02, liftP),
            lerp(0.86, 1.04, liftP) + Math.sin(t * 3.0) * 0.01,
            lerp(0.58, 0.42, liftP),
          );
          pastBook.scale.set(0.96, 0.96, 0.96);
          pastBook.rotation.set(lerp(-0.42, -0.16, liftP), lerp(0.12, -0.10, liftP), lerp(0.06, -0.04, liftP));
        }
      } else {
        pastBook.visible = false;
      }

      if (camMode === 'laptop_screen_cu') {
        // Tight crisp framing of the aluminum laptop + 1024x1024 IDE UI inside x=60..830
        const screenWorldPos = new THREE.Vector3();
        laptopDisplay.getWorldPosition(screenWorldPos);
        const screenQuat = laptopDisplay.getWorldQuaternion(new THREE.Quaternion());
        const screenNormal = new THREE.Vector3(0, 0, 1).applyQuaternion(screenQuat);
        const screenRight = new THREE.Vector3(1, 0, 0).applyQuaternion(screenQuat);
        const dist = 2.24 - p * 0.08;
        camera.fov = 36;
        camera.position
          .copy(screenWorldPos)
          .addScaledVector(screenNormal, dist)
          .addScaledVector(screenRight, 0.06);
        camera.position.y -= 0.06;
        const target = screenWorldPos.clone().addScaledVector(screenRight, 0.06);
        target.y -= 0.06;
        camera.lookAt(target);
      } else {
        // Beat 5 two_shot: pushes smoothly from desk drop to Past-Tariq holding READ THE DIFF book
        const pushZ = isHoldingBook ? lerp(4.00, 3.65, smoothstep(11.15, 13.8, t)) : 4.00;
        camera.fov = 42;
        camera.position.set(0.04, isHoldingBook ? 1.50 : 1.44, pushZ);
        camera.lookAt(-0.04, isHoldingBook ? 1.24 : 1.14, 0.16);
      }
    } else {
      // FUTURE TESSERACT WORLD
      scene.background.setHex(0x060a14);
      scene.fog.color.setHex(0x060a14);

      const isPanic = shot.id === 6 || shot.id === 8;
      const isCta = shot.id === 12;
      ambientLight.color.setHex(0x283a62);
      frontKeyLight.color.setHex(isPanic ? 0xfda4af : 0xffcf8c);
      frontKeyLight.intensity = isPanic ? 2.1 : 2.35;
      rimLight.color.setHex(isCta ? 0x2dd4bf : 0x38bdf8);
      rimLight.intensity = isCta ? 2.3 : 2.0;
      accentGlow.color.setHex(0x22d3ee);
      accentGlow.intensity = 1.5 + Math.sin(t * 3.5) * 0.25;

      // Dust motes
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.mesh.position.y = m.by + Math.sin(t * m.sp + m.ph) * 0.07;
        m.mesh.position.x = m.bx + Math.cos(t * m.sp * 0.7 + m.ph) * 0.05;
      }

      // Dynamic shimmer on cyan/gold tesseract bars reactive to voice & tension
      const tensionBoost = t >= 10.0 && t < 19.05 ? ((t - 10.0) / 9.05) * 0.18 : 0;
      barGlows.forEach((b, idx) => {
        const pulse = 1 + Math.sin(t * 6.5 + idx) * (0.08 + tensionBoost) + tariqAmp * 0.12;
        b.scale.x = pulse;
        b.scale.z = pulse;
      });

      // Future-Tariq state per beat
      let fExpr = 'urgent';
      let fPose = 'idle';
      let fTears = 0;
      let bangPhase = 0;
      let fTurn = 0.14;

      if (shot.id === 1) {
        fExpr = 'urgent';
        fPose = 'press_bars';
        bangPhase = t * 9.5;
      } else if (shot.id === 3 || shot.id === 7 || shot.id === 10) {
        fExpr = 'urgent';
        fPose = 'idle';
        fTurn = 0.45; // glancing toward Claude
      } else if (shot.id === 4) {
        fExpr = 'narrowed';
        fPose = 'push_book';
      } else if (shot.id === 6) {
        fExpr = 'panic';
        fPose = 'press_bars';
        bangPhase = t * 14.0;
      } else if (shot.id === 8) {
        fExpr = 'panic';
        fPose = 'yell';
        fTurn = 0.22;
      } else if (shot.id === 11) {
        fExpr = 'sad';
        fPose = 'idle';
        fTears = 1;
        fTurn = 0.26;
      } else if (shot.id === 12) {
        fExpr = 'sad';
        fPose = 'press_bars';
        bangPhase = t * 2.5;
        fTurn = 0.16;
      }

      futureTariq.setState({
        expr: fExpr,
        pose: fPose,
        mouthAmp: tariqAmp,
        blink: tBlink,
        t,
        headNod: tariqAmp > 0.1 ? Math.sin(t * 7.8) * 0.022 : 0,
        headTurn: fTurn,
        gazeX: shot.id === 3 || shot.id === 8 || shot.id === 11 ? 0.4 : 0.0,
        tears: fTears,
        bangPhase,
      });

      // Beat 4: Future-Tariq pushes Emerald Manual forward between vertical tesseract bars at chest height
      if (shot.id === 4) {
        futureBook.visible = true;
        const pushZ = lerp(0.32, 0.74, smoothstep(0.08, 0.85, p));
        futureBook.position.set(-0.46, 1.06, pushZ);
        futureBook.scale.set(0.84, 0.84, 0.84);
        futureBook.rotation.set(-0.14, 0.08, 0.02);
      } else {
        futureBook.visible = false;
      }

      // Claude Clay Voxel state per beat
      const isHappy = shot.id === 10;
      const isConfidentTilt = shot.id === 7;
      const is4thWall = shot.id === 12;
      claude.root.rotation.y = is4thWall ? lerp(-0.34, 0.04, smoothstep(0.0, 0.35, p)) : -0.34;
      claude.setState({
        mouthAmp: claudeAmp,
        blink: cBlink,
        tilt: isConfidentTilt ? -0.10 : (isHappy ? Math.sin(t * 7.0) * 0.06 : Math.sin(t * 1.8) * 0.025),
        hop: isHappy ? Math.abs(Math.sin(t * 7.5)) * 0.055 : 0,
        wave: (shot.id === 10 || shot.id === 12) ? 1 : 0,
        happy: isHappy ? 1 : 0,
        t,
      });

      // Camera Presets in Future World (beanie strictly below top banner/badges, waist/plinth above subtitles, ZERO face bars)
      if (camMode === 'dev_cu') {
        if (shot.id === 1) {
          // Frame-1 Motion: dynamic Interstellar 3/4 whip around left tesseract edge into crisp solo Future-Tariq front CU
          const whip = smoothstep(0.0, 0.58, p);
          camera.fov = 39;
          camera.position.set(lerp(-1.22, -0.50, whip), lerp(1.56, 1.44, whip), lerp(3.38, 3.16, whip) - p * 0.06);
          camera.lookAt(-0.50, 1.34, 0.08);
        } else {
          camera.fov = 39;
          camera.position.set(-0.50, 1.44, 3.18 - p * 0.08);
          camera.lookAt(-0.50, 1.34, 0.08);
        }
      } else if (camMode === 'claude_mcu') {
        camera.fov = 37;
        camera.position.set(0.62, 0.96, 2.86 - p * 0.08);
        camera.lookAt(0.54, 0.72, 0.22);
      } else {
        // Beat 12 two_shot: Future-Tariq + Claude 4th-wall centered cleanly inside x=60..830, ZERO horizontal face bars
        camera.fov = 43;
        camera.position.set(0.02, 1.44, 4.35 - p * 0.08);
        camera.lookAt(0.02, 1.24, 0.14);
      }
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  return { renderAtTime, scene, camera, renderer };
}
