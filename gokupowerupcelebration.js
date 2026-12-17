
// ==============================================
// SUPER SAIYAN POWER-UP — CELEBRATION
// ==============================================
Object.assign(CELS, {
  saiyan: ['Super Saiyan Power-Up', 2500]
});
CEL2D.saiyan = 4.6;

// Raise both arms as the player gathers and releases energy.
const _saiyanArmBase = celArm;
celArm = function(q, i, s) {
  if (q.cel && q.cel.id === 'saiyan') {
    const u = cl(q.cel.t / q.cel.D, 0, 1);
    const rise = sm(cl((u - 0.12) / 0.62, 0, 1));
    const lift = lp(0.24, 1.03, rise);
    const pulse = Math.sin(q.cel.t * 5 + i * Math.PI) * 0.025;
    return [s * lp(0.36, 0.27, rise), lift + pulse, lp(0.42, 0.09, rise)];
  }
  return _saiyanArmBase(q, i, s);
};

function makeSaiyanCelebration(q) {
  const group = new THREE.Group();
  group.visible = false;
  q.g.add(group);

  const glow = (color, opacity) => new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false
  });

  // Layered golden aura around the full player model.
  const aura = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.76, 2.55, 32, 1, true),
    glow(0xffc52e, 0.12)
  );
  aura.position.y = 1.18;
  group.add(aura);

  const innerAura = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.43, 2.25, 28, 1, true),
    glow(0xfff3a0, 0.13)
  );
  innerAura.position.y = 1.15;
  group.add(innerAura);

  const coreGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.65, 24, 18),
    glow(0xffe16b, 0.10)
  );
  coreGlow.position.y = 1.05;
  coreGlow.scale.set(0.92, 1.65, 0.74);
  group.add(coreGlow);

  // Rotating energy rings at the player's feet and waist.
  const rings = [];
  [
    { radius: 0.66, tube: 0.025, y: 0.09, color: 0xffd34e },
    { radius: 0.91, tube: 0.014, y: 0.19, color: 0xfff3a0 },
    { radius: 0.56, tube: 0.018, y: 1.12, color: 0xffb82c }
  ].forEach((v, i) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(v.radius, v.tube, 8, 56),
      glow(v.color, 0.42)
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = v.y;
    group.add(ring);
    rings.push(ring);
  });

  // Flames that flicker upward around the aura.
  const flames = [];
  for (let i = 0; i < 12; i++) {
    const angle = i / 12 * Math.PI * 2;
    const mesh = new THREE.Mesh(
      new THREE.ConeGeometry(0.105, 0.66 + (i % 3) * 0.12, 7),
      glow(i % 3 === 0 ? 0xfff4a5 : 0xffc02f, 0.40)
    );
    mesh.position.set(
      Math.cos(angle) * (0.48 + (i % 2) * 0.09),
      0.43 + (i % 4) * 0.34,
      Math.sin(angle) * (0.43 + (i % 2) * 0.08)
    );
    mesh.rotation.z = Math.cos(angle) * 0.25;
    mesh.rotation.x = Math.sin(angle) * 0.20;
    group.add(mesh);
    flames.push({ mesh, angle, phase: i * 0.8 });
  }

  // Jagged electrical arcs wrapping around the character.
  const arcs = [];
  for (let i = 0; i < 5; i++) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position',
      new THREE.BufferAttribute(new Float32Array(7 * 3), 3)
    );
    const line = new THREE.Line(
      geometry,
      new THREE.LineBasicMaterial({
        color: i % 2 ? 0xfff8c7 : 0xffc52e,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    line.frustumCulled = false;
    group.add(line);
    arcs.push(line);
  }

  // Small orbiting sparks.
  const sparks = [];
  for (let i = 0; i < 18; i++) {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.035 + (i % 3) * 0.012, 8, 8),
      glow(i % 3 ? 0xffd94d : 0xffffff, 0.9)
    );
    group.add(mesh);
    sparks.push({ mesh, angle: i / 18 * Math.PI * 2, phase: i * 0.72 });
  }

  // One pressure ring expands across the floor at the power-up peak.
  const wave = new THREE.Mesh(
    new THREE.RingGeometry(0.55, 0.67, 72),
    glow(0xffe58a, 0)
  );
  wave.rotation.x = -Math.PI / 2;
  wave.position.y = 0.045;
  group.add(wave);

  const light = new THREE.PointLight(0xffc83d, 0, 8, 2);
  light.position.set(0, 1.15, 0);
  group.add(light);

  // Billboard title floats over the player during the reveal.
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 112;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = '900 64px Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#4b2600';
  ctx.fillStyle = '#fff0a0';
  ctx.shadowColor = '#ffbd24';
  ctx.shadowBlur = 22;
  ctx.strokeText('SUPER SAIYAN', 256, 76);
  ctx.fillText('SUPER SAIYAN', 256, 76);
  const texture = new THREE.CanvasTexture(canvas);
  const title = new THREE.Sprite(new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    fog: false
  }));
  title.position.set(0, 2.72, 0);
  title.scale.set(2.15, 0.47, 1);
  group.add(title);

  return { group, aura, innerAura, coreGlow, rings, flames, arcs, sparks, wave, light, title };
}

// Add/update the aura alongside the game's existing character pose.
const _saiyanPoseBase = poseBody;
poseBody = function(q, dt, opponent) {
  _saiyanPoseBase(q, dt, opponent);

  if (!q.cel || q.cel.id !== 'saiyan') {
    if (q._saiyanFx) q._saiyanFx.group.visible = false;
    return;
  }

  if (!q._saiyanFx) q._saiyanFx = makeSaiyanCelebration(q);
  const fx = q._saiyanFx;
  fx.group.visible = true;

  const u = cl(q.cel.t / q.cel.D, 0, 1);
  const charge = sm(cl(u / 0.64, 0, 1));
  const release = sm(cl((u - 0.57) / 0.18, 0, 1));
  const fade = 1 - sm(cl((u - 0.87) / 0.13, 0, 1));
  const pulse = 0.5 + 0.5 * Math.sin(q.cel.t * 13);

  // Crouch into the charge, then rise as the aura erupts.
  const crouch = 1 - sm(cl(u / 0.42, 0, 1));
  q.hips.position.y -= crouch * 0.045;
  q.body.position.y += Math.sin(q.cel.t * 8) * 0.024 * charge + release * 0.09;
  q.torso.rotation.x += crouch * 0.07;

  fx.aura.material.opacity = fade * (0.035 + charge * 0.105 + release * 0.045);
  fx.innerAura.material.opacity = fade * (0.025 + charge * 0.12 + release * 0.07);
  fx.coreGlow.material.opacity = fade * (0.045 + charge * 0.13 + pulse * release * 0.07);
  fx.aura.scale.set(0.88 + charge * 0.18, 1, 0.88 + charge * 0.18);
  fx.coreGlow.scale.set(0.92 + pulse * 0.10, 1.65 + charge * 0.12, 0.74 + pulse * 0.08);

  fx.rings.forEach((ring, i) => {
    ring.rotation.z += dt * (i === 1 ? -1.2 : 1.0 + i * 0.25);
    ring.material.opacity = fade * (0.16 + charge * 0.35 + release * 0.18);
    ring.scale.setScalar(1 + Math.sin(q.cel.t * 5 + i) * 0.025);
  });

  fx.flames.forEach(f => {
    const flicker = 0.78 + 0.22 * Math.sin(q.cel.t * 12 + f.phase);
    f.mesh.position.x = Math.cos(f.angle + q.cel.t * 0.35) * (0.48 + charge * 0.12);
    f.mesh.position.z = Math.sin(f.angle + q.cel.t * 0.35) * (0.43 + charge * 0.12);
    f.mesh.scale.set(1, (0.35 + charge * 0.9) * flicker, 1);
    f.mesh.material.opacity = fade * (0.12 + charge * 0.43 + release * 0.16);
  });

  fx.arcs.forEach((line, i) => {
    const base = q.cel.t * (i % 2 ? -3.2 : 3.2) + i * 1.25;
    const positions = line.geometry.attributes.position;

    for (let j = 0; j <= 6; j++) {
      const angle = base + j * 0.34 + (Math.random() - 0.5) * 0.20;
      const radius = 0.48 + Math.random() * 0.30;

      positions.setXYZ(
        j,
        Math.cos(angle) * radius,
        0.20 + j * 0.29,
        Math.sin(angle) * radius
      );
    }

    positions.needsUpdate = true;
    line.material.opacity = fade * charge * (0.12 + Math.random() * 0.66);
  });

  fx.sparks.forEach(s => {
    const a = s.angle + q.cel.t * (s.phase % 2 ? 1.9 : -1.55);
    const radius = 0.58 + 0.20 * Math.sin(q.cel.t * 5 + s.phase);

    s.mesh.position.set(
      Math.cos(a) * radius,
      0.25 + (s.phase % 4) * 0.36 + Math.sin(q.cel.t * 6 + s.phase) * 0.12,
      Math.sin(a) * radius
    );

    s.mesh.scale.setScalar(0.35 + charge * 0.8 + release * 0.5);
    s.mesh.material.opacity = fade * (0.18 + charge * 0.75);
  });

  const waveProgress = sm(cl((u - 0.62) / 0.25, 0, 1));
  fx.wave.scale.setScalar(0.12 + waveProgress * 3.6);
  fx.wave.material.opacity = u < 0.62 ? 0 : fade * 0.72 * (1 - waveProgress);

  fx.light.intensity = fade * (0.4 + charge * 2.5 + release * 3.5 + pulse * charge);
  fx.title.material.opacity = fade * sm(cl((u - 0.62) / 0.12, 0, 1));
  fx.title.scale.set(2.15 + release * 0.18, 0.47 + release * 0.04, 1);
};

// The normal match celebration is shorter than showcase previews; extend this one.
const _saiyanMakeBase = onMake;
onMake = function(f) {
  _saiyanMakeBase(f);

  if (f && f.by && f.by.cel && f.by.cel.id === 'saiyan') {
    f.by.cel.D = CEL2D.saiyan;
  }
};
