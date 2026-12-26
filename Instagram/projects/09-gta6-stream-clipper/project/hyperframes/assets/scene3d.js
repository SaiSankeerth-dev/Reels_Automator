import * as THREE from '../lib/three.module.min.js';
import { getShotAt, getAudioAmpsAt } from './timeline_data.js';

/**
 * 3D STUDIO STAGE ENGINE — "Server in Romania" (Project 08)
 * Award-Winning Director's Edition
 * 
 * Features:
 * 1. TARIQ VANCE (Developer) — Full hand & finger articulation, dual-axis gaze tracking,
 *    diaphragm breathing, expressive eyebrows, conversational listening acting, and facepalm.
 * 2. CLAUDE PIXEL MASCOT — Squash-and-stretch hops, independent arm tab gestures,
 *    alternating leg stepping, eye reactions, and deadpan timing.
 * 3. REALISTIC WORKSTATION — Live Linux terminal canvas, dynamic screen bounce PointLight,
 *    backlit keyboard, optical mouse, steaming coffee mug, twinkling balcony lights.
 * 4. CINEMATOGRAPHY — Handheld Steadicam micro-drift, OTS angles, dynamic camera transitions.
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
// 1. LIVE FUNCTIONAL LINUX TERMINAL CANVAS TEXTURE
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
    ctx.fillStyle = '#080d1a';
    ctx.fillRect(0, 0, 1024, 640);

    // Top window title bar
    ctx.fillStyle = '#151f33';
    ctx.fillRect(0, 0, 1024, 46);

    // Window controls (Mac/Linux dots)
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(26, 23, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(50, 23, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#10b981'; ctx.beginPath(); ctx.arc(74, 23, 7, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px "JetBrains Mono", monospace';
    ctx.fillText('bash · tariq@soc-node-01: ~ (production telemetry)', 106, 30);

    // Content based on narrative acts
    ctx.font = '18px "JetBrains Mono", monospace';
    let y = 80;
    const lineHeight = 30;

    const blinkCursor = Math.floor(t * 3.0) % 2 === 0;

    if (t < 18.0) {
      // ACT 1: Rogue exfiltration discovery & alert storm
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('tariq@soc-node-01:~$ htop --filter egress --watch-net', 32, y); y += lineHeight + 6;

      ctx.fillStyle = '#fbbf24';
      ctx.fillText('[02:14:02] SOCKET: postgres:5432 -> active TCP egress established', 32, y); y += lineHeight;
      ctx.fillStyle = '#f87171';
      ctx.fillText('[02:14:15] ALERT: POST /v1/export/users.dump - 4.82 GB sent (Bucharest, RO)', 32, y); y += lineHeight;
      ctx.fillStyle = '#f87171';
      ctx.fillText('[02:14:22] REMOTE DST: 185.220.101.5 [RO-TELECOM-AS9009]', 32, y); y += lineHeight;

      ctx.fillStyle = '#64748b';
      ctx.fillText('------------------------------------------------------------------', 32, y); y += lineHeight;
      ctx.fillStyle = '#f59e0b';
      ctx.fillText('[ALERT STORM] 4,468 events buffered in queue [MUTED BY USER AT 02:00 AM]', 32, y); y += lineHeight;
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('#4464: new geo login (RO) · #4465: port scan · #4466: large egress', 32, y); y += lineHeight + 6;

      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`tariq@soc-node-01:~$ sudo iptables -A INPUT -s 185.220.0.0/16${blinkCursor ? '_' : ''}`, 32, y);
    } else if (t < 35.6) {
      // ACT 2: Immediate IP block & AI-SOC Introduction
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('tariq@soc-node-01:~$ sudo iptables -A INPUT -s 185.220.0.0/16 -j DROP', 32, y); y += lineHeight;
      ctx.fillStyle = '#34d399';
      ctx.fillText('[02:14:35] SUCCESS: Rule #1 applied. Packets dropped: 14,892', 32, y); y += lineHeight;
      ctx.fillStyle = '#34d399';
      ctx.fillText('[02:14:38] ROTATING CREDENTIALS: AWS [OK] POSTGRES [OK] STRIPE [OK]', 32, y); y += lineHeight + 6;

      ctx.fillStyle = '#38bdf8';
      ctx.fillText('tariq@soc-node-01:~$ aisoc --status --cluster', 32, y); y += lineHeight;
      ctx.fillStyle = '#a78bfa';
      ctx.fillText('[AI-SOC] Correlating 5,124 raw alerts into 3 root-cause incidents...', 32, y); y += lineHeight;
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('├── Incident #1: Bucharest Exfiltration (Postgres dump attempt)', 32, y); y += lineHeight;
      ctx.fillStyle = '#fbbf24';
      ctx.fillText('├── Incident #2: Privileged Root Access Anomaly (Unknown geo)', 32, y); y += lineHeight;
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`└── Incident #3: Ephemeral TLS Certificate Expiry${blinkCursor ? '_' : ''}`, 32, y);
    } else if (t < 50.8) {
      // ACT 3: Sovereign local model & immutable ledger
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('tariq@soc-node-01:~$ aisoc config --get-architecture', 32, y); y += lineHeight;
      ctx.fillStyle = '#34d399';
      ctx.fillText('[MODEL] llama3.2-3B-instruct (4-bit QLoRA) [RUNNING ON LOCAL CPU/GPU]', 32, y); y += lineHeight;
      ctx.fillStyle = '#34d399';
      ctx.fillText('[NETWORK] Zero external telemetry egress. 0 API keys required.', 32, y); y += lineHeight;
      ctx.fillStyle = '#a78bfa';
      ctx.fillText('[LEDGER] Hash-chained decision ledger active: ~/.aisoc/ledger.db', 32, y); y += lineHeight;
      ctx.fillStyle = '#a78bfa';
      ctx.fillText('[POLICY] Human Approval Gate: REQUIRED for network mutations', 32, y); y += lineHeight + 6;

      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`tariq@soc-node-01:~$ aisoc replay --last-24h${blinkCursor ? '_' : ''}`, 32, y);
    } else {
      // ACT 4: Forensic Replay & The Unforgiving Ledger
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('tariq@soc-node-01:~$ aisoc replay --last-24h --incident-log', 32, y); y += lineHeight;
      ctx.fillStyle = '#64748b';
      ctx.fillText('================== AUDIT TRAIL REPLAY ==================', 32, y); y += lineHeight;
      ctx.fillStyle = '#34d399';
      ctx.fillText('[INCIDENT #1] Bucharest Data Export: BLOCKED & KEYS ROTATED', 32, y); y += lineHeight;
      ctx.fillStyle = '#f87171';
      ctx.fillText('[INCIDENT #2] CRITICAL: Root login from Anjuna Beach, Goa', 32, y); y += lineHeight;
      ctx.fillStyle = '#f87171';
      ctx.fillText('              Timestamp: 04:12:08 UTC · Auth: password123', 32, y); y += lineHeight;
      ctx.fillStyle = '#fbbf24';
      ctx.fillText('[LEDGER ID #8841] Block Hash: 0x9f4a...e12b [IMMUTABLE]', 32, y); y += lineHeight + 6;

      ctx.fillStyle = '#ef4444';
      ctx.fillText(`[LEDGER] CANNOT PURGE RECORD. LEDGER IS WRITE-ONLY.${blinkCursor ? '_' : ''}`, 32, y);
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

  // Materials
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
    roughness: 0.28,
    metalness: 0.82,
  });
  const glassLensMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.22,
    roughness: 0.08,
    metalness: 0.2,
  });
  const scleraMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const mouthDarkMat = new THREE.MeshBasicMaterial({ color: 0x3b1518 });
  const lipMat = new THREE.MeshStandardMaterial({ color: 0x8f4e42, roughness: 0.72, flatShading: true });
  const headphoneMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.35, metalness: 0.75 });
  const headphoneSilverMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.2, metalness: 0.9 });

  // Torso & Breathing Pivot
  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 1.0, 0);
  root.add(torsoPivot);

  // Inner Cream T-Shirt
  const teeMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.82, 8), teeMat);
  teeMesh.position.set(0, 0.42, 0.04);
  teeMesh.scale.set(1.0, 1.0, 0.72);
  teeMesh.castShadow = true;
  torsoPivot.add(teeMesh);

  // Open Bomber Jacket Panels
  [-1, 1].forEach((side) => {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.84, 0.56), jacketMat);
    panel.position.set(side * 0.22, 0.43, -0.02);
    panel.castShadow = true;
    panel.receiveShadow = true;
    torsoPivot.add(panel);
  });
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

  // Over-Ear Studio Headphones around Neck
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

  // ARTICULATED HAND BUILDER
  function buildArticulatedHand(side) {
    const handRoot = new THREE.Group();

    // Palm base
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.032, 0.09), skinMat);
    palm.castShadow = true;
    handRoot.add(palm);

    // Thumb
    const thumbGrp = new THREE.Group();
    thumbGrp.position.set(side * 0.046, -0.005, 0.025);
    thumbGrp.rotation.y = side * 0.45;
    const thumbPhalanx = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.024, 0.042), skinMat);
    thumbPhalanx.position.set(0, 0, 0.02);
    thumbGrp.add(thumbPhalanx);
    handRoot.add(thumbGrp);

    // Index Finger (for typing & pointing)
    const indexGrp = new THREE.Group();
    indexGrp.position.set(side * 0.024, 0, 0.045);
    const indexPhalanx = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.046), skinMat);
    indexPhalanx.position.set(0, 0, 0.022);
    indexGrp.add(indexPhalanx);
    handRoot.add(indexGrp);

    // Middle Finger
    const middleGrp = new THREE.Group();
    middleGrp.position.set(0, 0, 0.046);
    const middlePhalanx = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.048), skinMat);
    middlePhalanx.position.set(0, 0, 0.023);
    middleGrp.add(middlePhalanx);
    handRoot.add(middleGrp);

    // Ring & Pinky Finger Group
    const ringGrp = new THREE.Group();
    ringGrp.position.set(-side * 0.025, 0, 0.043);
    const ringPhalanx = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.022, 0.042), skinMat);
    ringPhalanx.position.set(0, 0, 0.02);
    ringGrp.add(ringPhalanx);
    handRoot.add(ringGrp);

    return { handRoot, thumbGrp, indexGrp, middleGrp, ringGrp };
  }

  // Arms with Shoulders, Elbows, and Articulated Hands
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

    const wrist = new THREE.Group();
    wrist.position.set(0, -0.36, 0.02);
    elbow.add(wrist);

    const hand = buildArticulatedHand(side);
    wrist.add(hand.handRoot);

    torsoPivot.add(shoulder);
    return { shoulder, elbow, wrist, hand };
  }

  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  // Legs (seated comfortably under desk, zero intersection)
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

  // Faceted Cranium + Jaw (Stylized low-poly 3D sculpt)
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

  // Curly Espresso Hair Bangs peeking under beanie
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

  // Tilted Ribbed Ocean-Teal Beanie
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

  // Dual-Axis Articulated Eyes & Blinking Eyelids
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

  // Articulated Eyebrows
  const brows = [];
  [-1, 1].forEach((side) => {
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.038, 0.045), hairMat);
    brow.position.set(side * 0.15, 0.445, 0.36);
    headPivot.add(brow);
    brows.push(brow);
  });

  // Circular Warm-Gold Wireframe Glasses with Reflective Lenses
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

  // ACTING & ANIMATION STATE METHOD
  function setState({
    expr = 'annoyed',
    pose = 'typing',
    mouthAmp = 0,
    blink = 0,
    t = 0,
    headNod = 0,
    headTurn = 0,
    gazeX = 0,
    gazeY = 0,
    listenEngagement = 0,
  }) {
    // Diaphragm Breathing (2.2s natural cycle)
    const breath = Math.sin(t * 2.8) * 0.007;
    torsoPivot.position.y = 1.0 + breath;

    // Posture shifts: leaning forward when intense, leaning back when listening
    const leanFwd = (expr === 'panic' || pose === 'typing') ? 0.08 : (expr === 'skeptical' ? -0.04 : 0);
    torsoPivot.rotation.x = leanFwd + Math.sin(t * 1.4) * 0.008;

    // Head orientation with organic micro-anticipation
    headPivot.rotation.set(
      headNod + Math.sin(t * 2.1) * 0.015,
      headTurn + (listenEngagement * 0.20) + Math.sin(t * 1.1) * 0.018,
      (expr === 'skeptical' ? 0.06 : Math.sin(t * 0.8) * 0.012),
    );

    // Eyebrows: nuanced asymmetric micro-expressions
    brows.forEach((b, idx) => {
      const side = idx === 0 ? -1 : 1;
      if (expr === 'annoyed') {
        b.position.y = 0.43;
        b.rotation.z = side * -0.20;
      } else if (expr === 'panic' || expr === 'stunned') {
        b.position.y = 0.485;
        b.rotation.z = side * 0.22;
      } else if (expr === 'skeptical') {
        b.position.y = idx === 0 ? 0.425 : 0.475;
        b.rotation.z = idx === 0 ? -0.12 : 0.18;
      } else {
        b.position.y = 0.448;
        b.rotation.z = side * 0.06;
      }
    });

    // Dual-Axis Gaze Tracking
    const wide = (expr === 'panic' || expr === 'stunned') ? 1 : 0;
    eyes.forEach((e) => {
      e.pupil.position.x = gazeX * 0.018;
      e.pupil.position.y = gazeY * 0.012;
      e.pupil.scale.set(wide ? 0.85 : 1.0, wide ? 0.85 : 1.0, 0.5);

      const squintOffset = (expr === 'annoyed' || expr === 'skeptical') ? 0.22 : 0.0;
      const closeAmt = Math.max(blink, squintOffset);
      e.lid.scale.y = 0.20 + closeAmt * 1.65;
      e.lid.position.y = 0.062 - closeAmt * 0.036;
    });

    // Clamped Natural Dialogue Lip-Sync
    const open = clamp(mouthAmp, 0, 0.80);
    if (expr === 'stunned') {
      mouthGrp.scale.set(0.95, 1.20, 1);
      mouth.scale.set(0.88, 1.10, 0.5);
      mouthGrp.position.y = 0.148;
    } else if (open > 0.06) {
      mouthGrp.scale.set(1.08 + open * 0.16, 0.52 + open * 0.62, 1);
      mouth.scale.set(0.90, 0.24 + open * 0.52, 0.5);
      mouthGrp.position.y = 0.155 - open * 0.005;
    } else if (expr === 'relieved') {
      mouthGrp.scale.set(1.18, 0.46, 1);
      mouth.scale.set(0.88, 0.12, 0.35);
      mouthGrp.position.y = 0.158;
    } else {
      mouthGrp.scale.set(1.05, 0.42, 1);
      mouth.scale.set(0.85, 0.10, 0.35);
      mouthGrp.position.y = 0.155;
    }

    // ARTICULATED ARM & HAND GESTURES
    if (pose === 'typing') {
      // Arms resting on desk, fingers tapping keys dynamically
      leftArm.shoulder.rotation.set(-0.62, 0, -0.16);
      leftArm.elbow.rotation.set(-0.88, 0, 0.12);
      rightArm.shoulder.rotation.set(-0.62, 0, 0.16);
      rightArm.elbow.rotation.set(-0.88, 0, -0.12);

      const typeFreq = t * 24.0;
      leftArm.hand.indexGrp.rotation.x = Math.sin(typeFreq) * 0.28;
      leftArm.hand.middleGrp.rotation.x = Math.cos(typeFreq * 0.8) * 0.24;
      leftArm.hand.thumbGrp.rotation.y = -0.45 + Math.sin(typeFreq * 0.5) * 0.15;

      rightArm.hand.indexGrp.rotation.x = Math.cos(typeFreq + 1.2) * 0.30;
      rightArm.hand.middleGrp.rotation.x = Math.sin(typeFreq * 0.9 + 0.8) * 0.25;
      rightArm.hand.thumbGrp.rotation.y = 0.45 + Math.cos(typeFreq * 0.5) * 0.15;
    } else if (pose === 'disbelief' || pose === 'palms_up') {
      // Hands raised off desk, palms turned up in "are you serious?" gesture
      leftArm.shoulder.rotation.set(-0.58, 0, -0.42);
      leftArm.elbow.rotation.set(-0.68, 0, 0.35);
      leftArm.wrist.rotation.z = -0.55;
      leftArm.hand.indexGrp.rotation.x = -0.15;
      leftArm.hand.middleGrp.rotation.x = -0.20;

      rightArm.shoulder.rotation.set(-0.62, 0, 0.42);
      rightArm.elbow.rotation.set(-0.68, 0, -0.35);
      rightArm.wrist.rotation.z = 0.55;
      rightArm.hand.indexGrp.rotation.x = -0.15;
      rightArm.hand.middleGrp.rotation.x = -0.20;
    } else if (pose === 'point') {
      // Right arm extends forward with index finger pointing with conviction
      leftArm.shoulder.rotation.set(-0.50, 0, -0.18);
      leftArm.elbow.rotation.set(-0.70, 0, 0);

      rightArm.shoulder.rotation.set(-1.08, -0.22, 0.14);
      rightArm.elbow.rotation.set(-0.25, 0, 0);
      rightArm.wrist.rotation.set(0, 0, 0);
      rightArm.hand.indexGrp.rotation.x = 0; // index extended
      rightArm.hand.middleGrp.rotation.x = 0.85; // curled in
      rightArm.hand.ringGrp.rotation.x = 0.95; // curled in
    } else if (pose === 'chin_tap') {
      // Right hand raises to chin, index finger taps jaw thoughtfully
      leftArm.shoulder.rotation.set(-0.55, 0, -0.18);
      leftArm.elbow.rotation.set(-0.85, 0, 0.10);

      rightArm.shoulder.rotation.set(-0.88, 0.28, 0.24);
      rightArm.elbow.rotation.set(-1.42, 0, -0.35);
      rightArm.wrist.rotation.set(0.20, 0.35, 0);
      rightArm.hand.indexGrp.rotation.x = Math.sin(t * 8.0) * 0.12; // gentle chin tap
      rightArm.hand.middleGrp.rotation.x = 0.65;
    } else if (pose === 'facepalm' || pose === 'head_clutch') {
      // Hand clutching temple / cheek in mortified despair ("Oh god, not password123...")
      leftArm.shoulder.rotation.set(-1.32, -0.20, -0.32);
      leftArm.elbow.rotation.set(-1.88, 0.15, 0.45);
      leftArm.wrist.rotation.set(0.42, -0.18, -0.12);

      rightArm.shoulder.rotation.set(-1.12, 0.25, 0.48);
      rightArm.elbow.rotation.set(-1.62, -0.15, -0.50);
      rightArm.wrist.rotation.set(0.35, 0.25, 0.20);

      // Despair head shake and tilt into hand
      headPivot.rotation.x = 0.14;
      headPivot.rotation.y = 0.08 + Math.sin(t * 10.0) * 0.04;
      headPivot.rotation.z = -0.06;
    } else {
      // Calm conversational rest on desk
      leftArm.shoulder.rotation.set(-0.60, 0, -0.18);
      leftArm.elbow.rotation.set(-0.88, 0, 0.12);
      rightArm.shoulder.rotation.set(-0.60, 0, 0.18);
      rightArm.elbow.rotation.set(-0.88, 0, -0.12);
      leftArm.wrist.rotation.set(0, 0, 0);
      rightArm.wrist.rotation.set(0, 0, 0);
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

  // Solid Rectangular Block Body
  const bodyMesh = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.38, 0.32), clayMat);
  bodyMesh.position.set(0, 0.33, 0);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  bodyGrp.add(bodyMesh);

  // Independent Articulated Left & Right Arm Tabs
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.29, 0.33, 0);
  bodyGrp.add(leftArmPivot);
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.24), clayMat);
  leftArm.position.set(-0.07, 0, 0);
  leftArm.castShadow = true;
  leftArmPivot.add(leftArm);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.29, 0.33, 0);
  bodyGrp.add(rightArmPivot);
  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.24), clayMat);
  rightArm.position.set(0.07, 0, 0);
  rightArm.castShadow = true;
  rightArmPivot.add(rightArm);

  // Four Pillar Legs with Micro-Stepping
  const legs = [];
  const legPositions = [-0.21, -0.07, 0.07, 0.21];
  legPositions.forEach((lx, i) => {
    const legGrp = new THREE.Group();
    legGrp.position.set(lx, 0.08, 0);
    bodyGrp.add(legGrp);

    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, 0.16, 0.24),
      i === 1 || i === 2 ? clayDarkMat : clayMat
    );
    leg.castShadow = true;
    leg.receiveShadow = true;
    legGrp.add(leg);
    legs.push(legGrp);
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

  // Conversational Mouth Slit
  const mouthMat = new THREE.MeshBasicMaterial({ color: 0x3d120a });
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.02, 0.015), mouthMat);
  mouth.position.set(0, 0.26, 0.162);
  bodyGrp.add(mouth);

  // ANIMATION STATE METHOD (WITH SQUASH & STRETCH)
  function setState({
    mouthAmp = 0,
    blink = 0,
    tilt = 0,
    hop = 0,
    armAction = 'rest',
    isPunchline = false,
    t = 0,
  }) {
    // Conversational Lip Sync
    const mOpen = 1.0 + mouthAmp * 1.5;
    mouth.scale.set(1.0 + mouthAmp * 0.15, mOpen, 1.0);

    // Eye blink with subtle eye-squash
    const bScale = clamp(1 - blink, 0.08, 1);
    leftEye.scale.y = bScale;
    rightEye.scale.y = bScale;
    if (isPunchline) {
      leftEye.scale.set(1.1, 0.85, 1.0);
      rightEye.scale.set(1.1, 0.85, 1.0);
    }

    // Body Tilt & Weight Shifts
    bodyGrp.rotation.z = tilt + (isPunchline ? 0.06 : 0);
    bodyGrp.rotation.y = Math.sin(t * 1.2) * 0.025;

    // SQUASH & STRETCH PHYSICS
    if (hop > 0.001) {
      // Rising stretch, landing squash
      const hopPhase = Math.sin(t * 14.0);
      const stretchY = 1.0 + hopPhase * 0.12;
      const squashXZ = 1.0 / Math.sqrt(stretchY);
      bodyMesh.scale.set(squashXZ, stretchY, squashXZ);
      bodyGrp.position.y = hop * 0.08;
    } else {
      bodyMesh.scale.set(1, 1, 1);
      bodyGrp.position.y = 0;
    }

    // ARM TAB GESTURES
    if (armAction === 'shrug') {
      // Both arms tilt up 28 deg in deadpan shrug
      leftArmPivot.rotation.z = -0.48;
      rightArmPivot.rotation.z = 0.48;
    } else if (armAction === 'point_card') {
      // Right arm extends toward floating card
      leftArmPivot.rotation.z = 0.0;
      rightArmPivot.rotation.z = 0.75 + Math.sin(t * 8.0) * 0.10;
      rightArmPivot.rotation.y = 0.35;
    } else if (armAction === 'cheer') {
      // Celebratory hop arm wave
      leftArmPivot.rotation.z = -0.65 + Math.sin(t * 12.0) * 0.18;
      rightArmPivot.rotation.z = 0.65 + Math.cos(t * 12.0) * 0.18;
    } else {
      leftArmPivot.rotation.set(0, 0, 0);
      rightArmPivot.rotation.set(0, 0, 0);
    }

    // LEG MICRO-STEPPING (Robotic Curiosity)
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
  renderer.toneMappingExposure = 1.18;

  // THREE-POINT STUDIO LIGHTING
  const ambientLight = new THREE.AmbientLight(0x1e293b, 1.8);
  scene.add(ambientLight);

  // Key Light: Warm golden 3200K desk lamp illumination
  const keyLight = new THREE.DirectionalLight(0xffbe76, 2.6);
  keyLight.position.set(2.4, 4.5, 3.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  // Fill Light: Deep cyan/blue 6500K night sky fill
  const fillLight = new THREE.DirectionalLight(0x60a5fa, 1.4);
  fillLight.position.set(-3.2, 3.2, 1.8);
  scene.add(fillLight);

  // Rim / Hair Light: Sculpting teal beanie and shoulders
  const rimLight = new THREE.DirectionalLight(0x93c5fd, 1.8);
  rimLight.position.set(0, 3.8, -2.5);
  scene.add(rimLight);

  // Candle Warm PointLight
  const candleLight = new THREE.PointLight(0xffaa33, 2.6, 4.5, 1.2);
  candleLight.position.set(0.24, 1.15, 0.45);
  scene.add(candleLight);

  // DYNAMIC MONITOR SCREEN BOUNCE POINTLIGHT
  // Casts real-time glowing monitor light onto Tariq's face, hands, and glasses
  const screenLight = new THREE.PointLight(0x38bdf8, 2.4, 2.2, 1.4);
  screenLight.position.set(-0.14, 1.18, 0.22);
  scene.add(screenLight);

  // WORKSTATION & PROPS
  const deskMat = new THREE.MeshStandardMaterial({
    color: 0x24150e,
    roughness: 0.35,
    metalness: 0.08,
  });
  const desk = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.08, 1.4), deskMat);
  desk.position.set(0, 0.96, 0.3);
  desk.receiveShadow = true;
  scene.add(desk);

  // Ergonomic Studio Chair for Tariq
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

  // Laptop Base with Backlit Keycaps & Trackpad
  const laptopMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.7 });
  const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.016, 0.34), laptopMat);
  laptopBase.position.set(-0.14, 1.01, 0.14);
  laptopBase.rotation.y = 0.25;
  scene.add(laptopBase);

  // Chiclet Keyboard Backlight Grid
  const keyMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.4,
    roughness: 0.5,
  });
  const keyboard = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.005, 0.18), keyMat);
  keyboard.position.set(-0.14, 1.02, 0.10);
  keyboard.rotation.y = 0.25;
  scene.add(keyboard);

  // Optical Mouse with Glowing Scroll Wheel
  const mouseMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.6 });
  const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.024, 0.10), mouseMat);
  mouse.position.set(0.18, 1.01, 0.24);
  mouse.rotation.y = -0.15;
  scene.add(mouse);

  const scrollWheel = new THREE.Mesh(
    new THREE.BoxGeometry(0.008, 0.012, 0.025),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 2.0 })
  );
  scrollWheel.position.set(0.18, 1.025, 0.22);
  scene.add(scrollWheel);

  // Ceramic Coffee Mug
  const mugMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3 });
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.10, 16), mugMat);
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

  // Candle in glass jar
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

  // Twinkling Fairy Lights
  const fairyBulbs = [];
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
    fairyBulbs.push({ bulb, phase: Math.random() * Math.PI * 2 });
  }

  // Distant City Night Bokeh & Skyscraper Beacon Lights
  const bokehGroup = new THREE.Group();
  scene.add(bokehGroup);
  const bokehMat = new THREE.MeshBasicMaterial({
    color: 0xffeaa7,
    transparent: true,
    opacity: 0.30,
  });
  const rng = mulberry32(999);
  for (let b = 0; b < 24; b++) {
    const bSphere = new THREE.Mesh(new THREE.SphereGeometry(0.06 + rng() * 0.12, 12, 12), bokehMat);
    bSphere.position.set((rng() - 0.5) * 6.0, 1.2 + rng() * 2.5, -4.5 - rng() * 2.0);
    bokehGroup.add(bSphere);
  }

  // Red Aviation Beacons on distant towers
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff0033 });
  const beacons = [];
  [-2.2, 0.4, 2.5].forEach((bx) => {
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), beaconMat);
    beacon.position.set(bx, 2.2 + rng() * 0.8, -5.2);
    scene.add(beacon);
    beacons.push(beacon);
  });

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
    if (t < 18.0) {
      // Emergency warning pulse
      const pulse = 0.5 + 0.5 * Math.sin(t * 8.0);
      screenLight.color.setHex(0xf87171);
      screenLight.intensity = 2.0 + pulse * 1.2;
    } else if (t < 24.0) {
      // Firewall drop success flash
      screenLight.color.setHex(0x34d399);
      screenLight.intensity = 2.8;
    } else if (t >= 55.4 && t < 64.0) {
      // Root login Goa alert pulse
      screenLight.color.setHex(0xef4444);
      screenLight.intensity = 2.4 + Math.sin(t * 10.0) * 0.8;
    } else {
      // Calm sovereign electric cyan
      screenLight.color.setHex(0x38bdf8);
      screenLight.intensity = 2.2;
    }

    // 3. Ambient Props Animation
    const flicker = 1.0 + Math.sin(t * 14.0) * 0.08 + Math.cos(t * 22.0) * 0.05;
    candleLight.intensity = 2.6 * flicker;
    flame.scale.y = flicker;

    // Twinkling fairy lights
    fairyBulbs.forEach(({ bulb, phase }) => {
      bulb.material.emissiveIntensity = 2.2 + Math.sin(t * 3.0 + phase) * 1.2;
    });

    // Blinking skyscraper beacons (0.5s flash every 2.0s)
    const beaconOn = (t % 2.0) < 0.4;
    beacons.forEach((b) => (b.visible = beaconOn));

    // 4. Character Blinks & Engagement
    const tBlinkT = (t * 0.28) % 1;
    const tBlink = smoothstep(0.92, 0.96, tBlinkT) * (1 - smoothstep(0.96, 1.0, tBlinkT));

    const cBlinkT = ((t + 1.2) * 0.25) % 1;
    const cBlink = smoothstep(0.93, 0.965, cBlinkT) * (1 - smoothstep(0.965, 1.0, cBlinkT));

    // 5. Tariq Vance Acting Coordination
    let tExpr = 'annoyed';
    let tPose = 'typing';
    let gazeX = 0;
    let gazeY = 0;
    let listenEngage = 0;

    if (t < 5.1) {
      // Breach discovery: eyes scan screen, head snaps to Claude
      tExpr = 'panic';
      tPose = 'typing';
      gazeX = (t > 2.5) ? 0.35 : 0.0;
      gazeY = (t > 2.5) ? 0.10 : -0.12;
    } else if (t >= 5.1 && t < 7.0) {
      // Listening to Claude: suspicious eyebrow, looking at Claude
      tExpr = 'skeptical';
      tPose = 'rest';
      gazeX = 0.45;
      gazeY = 0.08;
      listenEngage = 1;
    } else if (t >= 7.0 && t < 7.8) {
      // "When?": sharp disbelief
      tExpr = 'panic';
      tPose = 'disbelief';
      gazeX = 0.45;
    } else if (t >= 7.8 && t < 12.0) {
      // Listening to Claude 4,000-5,000 alerts
      tExpr = 'annoyed';
      tPose = 'rest';
      gazeX = 0.40;
      listenEngage = 1;
    } else if (t >= 12.0 && t < 14.6) {
      // "Nobody reads 5,000 alerts!": palms up disbelief
      tExpr = 'annoyed';
      tPose = 'palms_up';
      gazeX = 0.20;
    } else if (t >= 14.6 && t < 18.0) {
      // Hearing Claude muted them: disbelief head tilt
      tExpr = 'skeptical';
      tPose = 'rest';
      gazeX = 0.45;
      listenEngage = 1;
    } else if (t >= 18.0 && t < 19.4) {
      // "Block it now!": forceful pointing gesture
      tExpr = 'panic';
      tPose = 'point';
      gazeX = 0.35;
    } else if (t >= 19.4 && t < 24.5) {
      // Claude rotates keys: Tariq leans forward, watching
      tExpr = 'relieved';
      tPose = 'rest';
      gazeX = 0.40;
    } else if (t >= 24.5 && t < 32.6) {
      // Listening to AI-SOC explanation: engaged listening
      tExpr = 'skeptical';
      tPose = 'rest';
      gazeX = 0.45;
      listenEngage = 1;
    } else if (t >= 32.6 && t < 35.6) {
      // "An AI investigating my AI?": chin tap
      tExpr = 'skeptical';
      tPose = 'chin_tap';
      gazeX = 0.30;
      gazeY = 0.05;
    } else if (t >= 35.6 && t < 41.6) {
      // Watching decision ledger
      tExpr = 'relieved';
      tPose = 'rest';
      gazeX = 0.40;
      listenEngage = 1;
    } else if (t >= 41.6 && t < 43.4) {
      // "Does it send logs somewhere?": leaning forward
      tExpr = 'skeptical';
      tPose = 'rest';
      gazeX = 0.45;
    } else if (t >= 43.4 && t < 48.4) {
      // Listening to local sovereignty
      tExpr = 'relieved';
      tPose = 'rest';
      gazeX = 0.45;
    } else if (t >= 48.4 && t < 50.8) {
      // "Install it. Replay last night": typing command
      tExpr = 'relieved';
      tPose = 'typing';
      gazeY = -0.12;
    } else if (t >= 50.8 && t < 55.4) {
      // Watching replay stream
      tExpr = 'annoyed';
      tPose = 'rest';
      gazeX = 0.40;
    } else if (t >= 55.4 && t < 60.6) {
      // Hearing Goa beach root login: rising dread
      tExpr = 'panic';
      tPose = 'disbelief';
      gazeX = 0.45;
    } else if (t >= 60.6 && t < 63.6) {
      // "Password: password123": MORTIFIED FACEPALM!
      tExpr = 'stunned';
      tPose = 'facepalm';
      gazeX = -0.30;
      gazeY = -0.20;
    } else if (t >= 63.6 && t < 65.2) {
      // "Can we delete that line?": pleading
      tExpr = 'annoyed';
      tPose = 'palms_up';
      gazeX = 0.45;
    } else {
      // Final punchline: stunned exhaustion
      tExpr = 'stunned';
      tPose = 'rest';
      gazeX = 0.35;
    }

    tariq.setState({
      expr: tExpr,
      pose: tPose,
      mouthAmp: tariqAmp,
      blink: tBlink,
      t,
      headNod: (tariqAmp > 0.08) ? Math.sin(t * 8.0) * 0.025 : 0,
      headTurn: (shot.cam === 'dev_cu' || shot.cam === 'dev_ecu') ? 0.08 : 0.22,
      gazeX,
      gazeY,
      listenEngagement: listenEngage,
    });

    // 6. Claude Mascot Acting Coordination
    let cArmAction = 'rest';
    let isClaudeHop = false;
    let isPunchline = false;

    if (t >= 14.6 && t < 18.0) {
      // "I muted them at 2 a.m.": Shrug arms!
      cArmAction = 'shrug';
    } else if (t >= 19.4 && t < 23.4) {
      // "Blocked, rotating every key": Celebratory squash hop & cheer!
      cArmAction = 'cheer';
      isClaudeHop = true;
    } else if (shot.cam === 'claude_ui' || (t >= 35.6 && t < 41.6)) {
      // Presenting the holographic cards: right arm points to card
      cArmAction = 'point_card';
    } else if (t >= 63.6) {
      // Deadpan punchline delivery: rock solid stance
      cArmAction = 'rest';
      isPunchline = true;
    }

    claude.setState({
      mouthAmp: claudeAmp,
      blink: cBlink,
      tilt: Math.sin(t * 1.8) * 0.04,
      hop: isClaudeHop ? Math.abs(Math.sin((t - 19.4) * 8.0)) : 0,
      armAction: cArmAction,
      isPunchline,
      t,
    });

    // 7. CINEMATOGRAPHY ENGINE (STEADICAM BREATHING & DYNAMIC PRESETS)
    const camMode = shot.cam;
    const shotProgress = (t - shot.start) / Math.max(0.1, shot.end - shot.start);

    // Continuous Steadicam breathing motion (simulating human camera operator)
    const breathCamX = Math.sin(t * 0.8) * 0.008 + Math.cos(t * 1.4) * 0.004;
    const breathCamY = Math.sin(t * 1.0 + 1.2) * 0.008 + Math.sin(t * 1.9) * 0.003;

    if (camMode === 'dev_cu') {
      const zPull = shotProgress * 0.12;
      camera.fov = 36 - zPull * 1.5;
      camera.position.set(1.15 + breathCamX - zPull * 0.05, 2.20 + breathCamY, 3.55 - zPull * 0.18);
      camera.lookAt(-0.68, 2.05, 0.14);
    } else if (camMode === 'dev_ecu') {
      const zPull = shotProgress * 0.15;
      camera.fov = 33 - zPull * 2.0;
      camera.position.set(1.00 + breathCamX - zPull * 0.08, 2.18 + breathCamY, 3.20 - zPull * 0.20);
      camera.lookAt(-0.68, 2.05, 0.14);
    } else if (camMode === 'claude_mcu') {
      const zPull = shotProgress * 0.08;
      camera.fov = 36 - zPull * 1.2;
      camera.position.set(0.35 + breathCamX, 1.45 + breathCamY, 2.80 - zPull * 0.12);
      camera.lookAt(0.78, 1.35, 0.18);
    } else if (camMode === 'claude_ui') {
      // Ample space on left for floating UI card
      camera.fov = 38;
      camera.position.set(-0.10 + breathCamX, 1.52 + breathCamY, 3.10);
      camera.lookAt(0.45, 1.35, 0.20);
    } else if (camMode === 'ots_tariq') {
      // Over Tariq's shoulder looking toward Claude & screen
      const push = shotProgress * 0.10;
      camera.fov = 38 - push * 1.2;
      camera.position.set(-1.18 + breathCamX, 2.22 + breathCamY, 1.48 - push * 0.15);
      camera.lookAt(0.68, 1.35, 0.22);
    } else if (camMode === 'tariq_facepalm') {
      // Frontal reaction angle capturing Tariq with both hands clutching his temples with clean headroom
      const push = shotProgress * 0.10;
      camera.fov = 36 - push * 1.2;
      camera.position.set(0.35 + breathCamX, 2.15 + breathCamY, 3.20 - push * 0.15);
      camera.lookAt(-0.68, 1.95, 0.14);
    } else if (camMode === 'two_shot') {
      camera.fov = 46;
      camera.position.set(0.0 + breathCamX, 2.10 + breathCamY, 5.00);
      camera.lookAt(0.0, 1.80, 0.16);
    } else if (camMode === 'master_wide') {
      camera.fov = 48;
      camera.position.set(0.0 + breathCamX, 2.15 + breathCamY, 5.25);
      camera.lookAt(0.0, 1.80, 0.16);
    } else if (camMode === 'final_claude_punchline') {
      // Slow dramatic punchline dolly push-in on Claude
      const zoom = shotProgress * 0.35;
      camera.fov = 36 - zoom * 3.0;
      camera.position.set(0.42 + breathCamX * 0.5, 1.48 + breathCamY * 0.5, 2.90 - zoom);
      camera.lookAt(0.76, 1.35, 0.20);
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
