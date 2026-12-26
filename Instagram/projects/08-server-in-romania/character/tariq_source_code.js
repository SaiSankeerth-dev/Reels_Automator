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

  // Legs (seated cleanly under desk y < 0.90)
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

  // Faceted Cranium + Jaw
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

  // Nose
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.16, 4), skinDarkMat);
  nose.rotation.x = Math.PI * 0.18;
  nose.position.set(0, 0.29, 0.39);
  headPivot.add(nose);

  // Curly Espresso Hair Bangs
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

  // Dynamic Mouth (subtle rounded lip rim + dark cavity)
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
    // Head base orientation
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
      // Eyelid close on blink or squint
      const squintOffset = expr === 'annoyed' ? 0.28 : 0.0;
      const closeAmt = Math.max(blink, squintOffset);
      e.lid.scale.y = 0.2 + closeAmt * 1.65;
      e.lid.position.y = 0.062 - closeAmt * 0.036;
    });

    // Mouth morph from audio + expression
    const open = clamp(mouthAmp, 0, 1);
    if (expr === 'stunned') {
      mouthGrp.scale.set(0.95, 1.45, 1);
      mouth.scale.set(0.88, 1.35, 0.5);
      mouthGrp.position.y = 0.148;
      mouthGrp.rotation.z = 0;
    } else if (open > 0.08) {
      mouthGrp.scale.set(1.15 + open * 0.25, 0.65 + open * 0.95, 1);
      mouth.scale.set(0.92, 0.35 + open * 0.85, 0.5);
      mouthGrp.position.y = 0.155 - open * 0.006;
      mouthGrp.rotation.z = 0;
    } else if (expr === 'relieved') {
      mouthGrp.scale.set(1.28, 0.55, 1);
      mouth.scale.set(0.9, 0.14, 0.35);
      mouthGrp.position.y = 0.16;
      mouthGrp.rotation.z = 0;
    } else {
      mouthGrp.scale.set(1.1, 0.52, 1);
      mouth.scale.set(0.88, 0.12, 0.35);
      mouthGrp.position.y = 0.155;
      mouthGrp.rotation.z = expr === 'annoyed' ? -0.06 : 0;
    }

    // Arm poses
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
      // Typing / resting on desk
      leftArm.shoulder.rotation.set(-0.62, 0, -0.18);
      leftArm.elbow.rotation.set(-0.88, 0, 0.12);
      rightArm.shoulder.rotation.set(-0.62, 0, 0.18);
      rightArm.elbow.rotation.set(-0.88, 0, -0.12);
    }
  }

  return { root, headPivot, setState };
}

function buildClaude() {
