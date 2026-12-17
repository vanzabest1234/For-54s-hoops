
// ==============================================
// ARCHANGEL — CELESTIAL RARITY REVEAL
// ==============================================

EFFS.archangel = [
  'Archangel',
  75000,
  'Cutscene · A celestial guardian descends over the court'
];

WFX.archangel = {
  setup(C) {
    wInit(C, 9.4);

    const g = C.g;
    const x = H.x;
    const y = RIM + 0.68;
    const z = H.z - 1.05;
    C.portalY = y;

    C.skyBase = SKY.material.color.clone();
    C.hemiBase = HEMI.color.clone();
    C.sunBase = SUN.color.clone();
    C.hemiIntensity = HEMI.intensity;
    C.sunIntensity = SUN.intensity;

    const glow = (color, opacity) => new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    });

    const ivory = new THREE.MeshStandardMaterial({
      color: 0xfff4d8,
      emissive: 0xffd77c,
      emissiveIntensity: 0.42,
      metalness: 0.16,
      roughness: 0.38
    });

    const gold = new THREE.MeshStandardMaterial({
      color: 0xffd77c,
      emissive: 0xffa928,
      emissiveIntensity: 0.7,
      metalness: 0.78,
      roughness: 0.24
    });

    // CELESTIAL GUARDIAN
    C.angel = new THREE.Group();
    C.angel.position.set(x, y, z);
    g.add(C.angel);

    const robe = new THREE.Mesh(
      new THREE.ConeGeometry(0.43, 1.12, 18),
      ivory
    );

    robe.position.y = -0.43;
    robe.scale.set(1, 1, 0.48);
    C.angel.add(robe);

    const chest = new THREE.Mesh(
      new THREE.SphereGeometry(0.27, 20, 16),
      ivory
    );

    chest.position.y = 0.18;
    chest.scale.set(0.82, 1.12, 0.48);
    C.angel.add(chest);

    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.19, 20, 16),
      glow(0xfff8df, 0.98)
    );

    head.position.y = 0.76;
    C.angel.add(head);

    // ANGEL WINGS
    const featherGeo = new THREE.SphereGeometry(0.5, 12, 10);

    const featherMats = [
      ivory,
      new THREE.MeshStandardMaterial({
        color: 0xffe8b7,
        emissive: 0xffc65b,
        emissiveIntensity: 0.3,
        roughness: 0.42
      }),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xffedc4,
        emissiveIntensity: 0.22,
        roughness: 0.48
      })
    ];

    C.wings = [];

    [-1, 1].forEach(side => {
      const wing = new THREE.Group();

      wing.position.set(side * 0.22, 0.27, -0.06);
      C.angel.add(wing);

      for (let i = 0; i < 13; i++) {
        const u = i / 12;
        const angle = 0.12 + u * 1.08;
        const a = side < 0 ? Math.PI - angle : angle;
        const length = 0.78 + Math.sin(u * Math.PI) * 0.86;

        const feather = new THREE.Mesh(
          featherGeo,
          featherMats[i % featherMats.length]
        );

        feather.scale.set(0.135, length, 0.052);

        feather.position.set(
          Math.cos(a) * length * 0.43,
          Math.sin(a) * length * 0.43,
          -i * 0.012
        );

        feather.rotation.z = a - Math.PI / 2;
        wing.add(feather);
      }

      C.wings.push({ group: wing, side });
    });

    // GOLDEN HALO
    C.halo = new THREE.Group();
    C.halo.position.set(0, 1.06, -0.08);
    C.angel.add(C.halo);

    const haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.73, 0.035, 12, 80),
      gold
    );

    C.halo.add(haloRing);

    const haloInner = new THREE.Mesh(
      new THREE.TorusGeometry(0.57, 0.012, 8, 64),
      glow(0xfff0c5, 0.72)
    );

    C.halo.add(haloInner);

    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2;

      const ray = new THREE.Mesh(
        new THREE.BoxGeometry(
          0.018,
          i % 2 ? 0.22 : 0.34,
          0.018
        ),
        glow(0xffe4a5, 0.78)
      );

      ray.position.set(
        Math.cos(a) * 0.91,
        Math.sin(a) * 0.91,
        0
      );

      ray.rotation.z = a;
      C.halo.add(ray);
    }

    // HEAVENLY LIGHT BEAM
    C.beam = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.28, 1.55, 13, 32, 1, true
      ),
      glow(0xffedc1, 0)
    );

    C.beam.position.set(x, y + 3.2, z - 0.22);
    g.add(C.beam);

    C.beamCore = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.08, 0.48, 12.5, 24, 1, true
      ),
      glow(0xffffff, 0)
    );

    C.beamCore.position.copy(C.beam.position);
    g.add(C.beamCore);

    // CELESTIAL FLOOR SIGIL
    C.sigil = new THREE.Group();
    C.sigil.position.set(x, 0.035, H.z + 1.05);
    g.add(C.sigil);

    C.sigilRings = [];

    [1.15, 1.55, 2.05, 2.42].forEach((radius, i) => {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(radius, radius + 0.022, 96),
        glow(i % 2 ? 0xffd47a : 0xfff0c7, 0)
      );

      ring.rotation.x = -Math.PI / 2;
      C.sigil.add(ring);
      C.sigilRings.push(ring);
    });

    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;

      const marker = new THREE.Mesh(
        new THREE.BoxGeometry(0.035, 0.025, 0.36),
        glow(0xffe6a8, 0)
      );

      marker.position.set(
        Math.cos(a) * 1.78,
        0.012,
        Math.sin(a) * 1.78
      );

      marker.rotation.y = -a;
      C.sigil.add(marker);
    }

    // EXPANDING FLOOR WAVES
    C.waves = [];

    for (let i = 0; i < 3; i++) {
      const wave = new THREE.Mesh(
        new THREE.RingGeometry(0.68, 0.77, 80),
        glow(i === 1 ? 0xffd47a : 0xffffff, 0)
      );

      wave.rotation.x = -Math.PI / 2;

      wave.position.set(
        x,
        0.055 + i * 0.003,
        H.z + 1.05
      );

      g.add(wave);

      C.waves.push({
        mesh: wave,
        delay: 4.15 + i * 0.34
      });
    }

    // FLOATING CELESTIAL PARTICLES
    C.stars = wPool(C, 760, 0.19, true);
    C.dust = wPool(C, 260, 0.12, true);
    C.spawn = 0;

    // LOCAL LIGHTING
    C.light = new THREE.PointLight(
      0xffdf9b, 0, 25, 2
    );

    C.light.position.set(x, y + 1.2, z + 0.7);

    C.fill = new THREE.PointLight(
      0xffffff, 0, 15, 2
    );

    C.fill.position.set(x, 1.2, H.z + 2.0);

    g.add(C.light, C.fill);

    // RARITY REVEAL TEXT
    C.title = wOverlay(
      C,
      'position:fixed;inset:0;z-index:30;pointer-events:none;' +
      'opacity:0;display:flex;align-items:center;' +
      'justify-content:center;flex-direction:column;' +
      'text-align:center;font:900 clamp(40px,9vw,112px)' +
      ' Georgia,serif;letter-spacing:9px;color:#fff5d6;' +
      'text-shadow:0 0 14px #fff2c6,0 0 38px #ffc45b,' +
      '0 0 78px #d18b32,0 6px 18px #000'
    );

    C.title.innerHTML =
      '<div style="font:700 clamp(10px,1.8vw,18px) system-ui;' +
      'letter-spacing:11px;color:#ffe7ae;margin-bottom:13px">' +
      '✦ CELESTIAL AURA ✦</div>' +
      '<div>ARCHANGEL</div>' +
      '<div style="font:800 clamp(10px,1.7vw,17px) system-ui;' +
      'letter-spacing:8px;color:#fff;margin-top:15px">' +
      'THE HEAVENS HAVE ANSWERED</div>';

    // RESTORE THE BALL AFTER THE CUTSCENE
    const ballWasVisible = ball ? ball.visible : false;

    if (ball) ball.visible = false;

    C.extra = () => {
      if (ball) ball.visible = ballWasVisible;
    };

    // CELESTIAL SOUNDTRACK
    const A = C.aud = mkAud();

    if (A) {
      aTone(A, 55, 0.05, 2.8, 'sine', 0.075, 82);
      aTone(A, mid(72), 0.45, 1.8, 'sine', 0.055);
      aTone(A, mid(79), 0.85, 1.8, 'sine', 0.05);
      aTone(A, mid(84), 1.25, 2.1, 'triangle', 0.045);
      aTone(A, mid(88), 3.45, 2.0, 'sine', 0.065);
      aTone(A, mid(91), 3.72, 2.4, 'sine', 0.05);
      aNoise(A, 4.0, 0.48, 0.12, 3200, 800, 'lowpass');
      aTone(A, 48, 4.05, 0.85, 'sine', 0.23, 30);
    }

    // CINEMATIC CAMERA
    wCam(C, t => {
      const reveal = sm(cl((t - 1.0) / 2.1, 0, 1));
      const wide = sm(cl((t - 6.8) / 1.2, 0, 1));

      return [
        H.x + lp(3.5, 0.7, reveal),
        y + lp(2.5, 1.35, reveal) + wide * 0.45,
        H.z + lp(12.5, 10.2, reveal) + wide * 3.2,
        H.x,
        y + 0.15,
        H.z - 0.35,
        lp(57, 45, reveal),
        wBl(t, 0, 8.4, 0.9, 0.9)
      ];
    });
  },

  tick(C, dt) {
    const t = C.t;

    const fade =
      1 - sm(cl((t - 8.35) / 0.95, 0, 1));

    const build = sm(cl(t / 1.55, 0, 1));
    const unfold = sm(cl((t - 1.05) / 1.8, 0, 1));
    const descent = sm(cl((t - 2.15) / 1.0, 0, 1));
    const dim = sm(cl(t / 0.75, 0, 1)) * fade;

    // CELESTIAL ATMOSPHERE
    SKY.material.color.copy(C.skyBase).lerp(
      new THREE.Color(0xffe9bd),
      dim * 0.62
    );

    HEMI.color.copy(C.hemiBase).lerp(
      new THREE.Color(0xffe6b8),
      dim * 0.72
    );

    SUN.color.copy(C.sunBase).lerp(
      new THREE.Color(0xffd78a),
      dim * 0.8
    );

    HEMI.intensity = lp(C.hemiIntensity, 0.3, dim);
    SUN.intensity = lp(C.sunIntensity, 0.34, dim);

    S.fog.color.setRGB(
      lp(0.80, 0.96, dim),
      lp(0.84, 0.79, dim),
      lp(0.92, 0.56, dim)
    );

    S.fog.near = lp(C.fog0[1], 7, dim);
    S.fog.far = lp(C.fog0[2], 52, dim);

    // GUARDIAN DESCENDS
    C.angel.scale.setScalar(0.08 + build * 0.92);

    C.angel.position.y =
      C.portalY + Math.sin(t * 1.2) * 0.055;

    // WINGS OPEN
    C.wings.forEach(w => {
      w.group.scale.set(unfold, unfold, 1);
      w.group.rotation.z =
        -w.side * (1 - unfold) * 0.34;
    });

    // HALO ROTATES
    C.halo.rotation.z += dt * 0.26;

    C.halo.scale.setScalar(
      0.94 + Math.sin(t * 2.1) * 0.035
    );

    // LIGHT DESCENDS
    C.beam.material.opacity = fade * descent * 0.15;
    C.beamCore.material.opacity = fade * descent * 0.26;
    C.beam.scale.y = 0.55 + descent * 0.45;

    // SIGIL DRAWS ITSELF
    C.sigil.scale.setScalar(0.2 + build * 0.8);

    C.sigilRings.forEach((ring, i) => {
      ring.material.opacity =
        fade * (0.12 + build * 0.48);

      ring.rotation.z +=
        dt * (i % 2 ? -0.055 : 0.07);
    });

    C.sigil.children.slice(4).forEach(marker => {
      marker.material.opacity = fade * build * 0.8;
    });

    // LIGHTING
    C.light.intensity =
      fade * (0.5 + descent * 5.5 + Math.sin(t * 4) * 0.3);

    C.fill.intensity =
      fade * (descent * 2.6 + Math.sin(t * 3) * 0.2);

    // FLOATING STARS
    C.stars.tick(dt, -0.12, 0.75);
    C.dust.tick(dt, -0.04, 1.25);

    C.spawn += dt;

    if (C.spawn > 0.075 && t < 8.0) {
      C.spawn = 0;

      const side = Math.random() < 0.5 ? -1 : 1;

      C.stars.burst(
        H.x + side * (0.45 + Math.random() * 1.5),
        C.portalY + Math.random() * 1.7,
        H.z - 0.9,
        8, 1.9, 1.5, 2.0,
        [0xffffff, 0xffe5a5, 0xffc75c, 0xd9c4ff],
        0.8
      );

      C.dust.burst(
        H.x, 0.1, H.z + 1.0,
        4, 1.1, 0.8, 1.4,
        [0xffdf9b, 0xffffff],
        1.8
      );
    }

    // FLOOR SHOCKWAVES
    C.waves.forEach(w => {
      const age = t - w.delay;
      const p = cl(age / 2.35, 0, 1);

      w.mesh.scale.setScalar(
        age < 0 ? 0.001 : 0.001 + p * 8.5
      );

      w.mesh.material.opacity =
        age < 0 ? 0 : fade * 0.42 * (1 - p);
    });

    // RARITY TEXT REVEAL
    C.title.style.opacity = String(
      sm(cl((t - 3.75) / 0.55, 0, 1)) *
      (1 - sm(cl((t - 7.65) / 0.65, 0, 1))
    );

    // FINAL DIVINE FLASH
    if (!C.hit && t > 4.05) {
      C.hit = true;

      SHK = Math.max(SHK, 0.78);
      flashScreen('nv');

      C.stars.burst(
        H.x, C.portalY, H.z - 0.7,
        100, 4.4, 3.7, 2.8,
        [0xffffff, 0xffe5a5, 0xffc75c, 0xe4d5ff],
        2.2
      );
    }
  }
};
