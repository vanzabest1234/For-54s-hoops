
/* =========================================
   RIFTBREAKER — LEGENDARY GOAL EFFECT
   ========================================= */

Object.assign(EFFS, {
  riftbreaker: [
    'Riftbreaker',
    42000,
    'Cutscene · A dimensional breach opens over the rim'
  ]
});

Object.assign(FXS, {
  riftbreaker: {
    c: [0x72f7ff, 0x9b5cff, 0xff4fd8, 0xffffff],
    s: 7,
    up: 9,
    g: -1,
    life: 2.4,
    sz: 0.22
  }
});

CUTDUR.riftbreaker = 8.8;

WFX.riftbreaker = {
  setup(C) {
    wInit(C, CUTDUR.riftbreaker);

    const g = C.g;
    const cx = H.x;
    const cy = RIM + 1.15;
    const cz = H.z + 0.25;

    const colors = [
      0x72f7ff,
      0x9b5cff,
      0xff4fd8,
      0xffffff
    ];

    const glowMat = (color, opacity) =>
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false
      });

    // DIMENSIONAL PORTAL
    C.portal = new THREE.Group();
    C.portal.position.set(cx, cy, cz);
    g.add(C.portal);

    // Dark portal center
    C.disk = new THREE.Mesh(
      new THREE.CircleGeometry(1.72, 64),
      new THREE.MeshBasicMaterial({
        color: 0x080014,
        transparent: true,
        opacity: 0.96,
        side: THREE.DoubleSide
      })
    );

    C.disk.position.z = -0.10;
    C.portal.add(C.disk);

    // Energy core
    C.core = new THREE.Mesh(
      new THREE.SphereGeometry(0.86, 32, 24),
      glowMat(0x12002c, 0.98)
    );

    C.portal.add(C.core);

    C.glow = new THREE.Mesh(
      new THREE.SphereGeometry(1.35, 24, 18),
      glowMat(0x9b35ff, 0.22)
    );

    C.portal.add(C.glow);

    // Three rotating portal rings
    C.rings = [];

    [2.55, 2.05, 1.55].forEach((radius, i) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(
          radius,
          0.055 + i * 0.018,
          12,
          88,
          Math.PI * (1.28 + i * 0.12)
        ),
        glowMat(colors[i], 0.92 - i * 0.12)
      );

      ring.rotation.z = i * 1.7;
      ring.rotation.x = (i - 1) * 0.13;

      C.portal.add(ring);
      C.rings.push(ring);
    });

    // Floating crystal fragments
    C.shards = [];

    for (let i = 0; i < 54; i++) {
      const material = glowMat(
        colors[i % colors.length],
        0.9
      );

      const shard = new THREE.Mesh(
        new THREE.IcosahedronGeometry(
          0.11 + Math.random() * 0.17,
          0
        ),
        material
      );

      const angle = Math.random() * Math.PI * 2;
      const radius = 2.75 + Math.random() * 1.1;

      C.portal.add(shard);

      C.shards.push({
        mesh: shard,
        angle,
        radius,
        phase: Math.random() * Math.PI * 2,
        speed: 0.45 + Math.random() * 1.15
      });
    }

    // Electrical cracks
    C.arcs = [];

    for (let i = 0; i < 9; i++) {
      const line = new THREE.Line(
        new THREE.BufferGeometry(),
        new THREE.LineBasicMaterial({
          color: colors[i % colors.length],
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );

      line.frustumCulled = false;

      C.portal.add(line);
      C.arcs.push(line);
    }

    // Energy column
    C.column = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.12,
        1.25,
        6.8,
        36,
        1,
        true
      ),
      glowMat(0x7a3cff, 0.22)
    );

    C.column.position.set(
      cx,
      cy - 2.85,
      cz
    );

    g.add(C.column);

    // Expanding court shockwaves
    C.waves = [];

    for (let i = 0; i < 3; i++) {
      const wave = new THREE.Mesh(
        new THREE.RingGeometry(0.78, 1, 72),
        glowMat(colors[i], 0.85)
      );

      wave.rotation.x = -Math.PI / 2;

      wave.position.set(
        cx,
        0.055 + i * 0.004,
        cz + 0.65
      );

      wave.scale.setScalar(0.001);

      g.add(wave);

      C.waves.push({
        mesh: wave,
        delay: 2.0 + i * 0.42
      });
    }

    // Particle system
    C.particles = wPool(C, 850, 0.25, true);

    C.acc = 0;
    C.arcClock = 0;
    C.hit = false;

    C.hemi0 = HEMI.intensity;
    C.sun0 = SUN.intensity;

    // Dynamic lighting
    C.light1 = new THREE.PointLight(
      0x8b45ff,
      0,
      22
    );

    C.light1.position.set(cx, cy, cz + 1.5);

    C.light2 = new THREE.PointLight(
      0x55eaff,
      0,
      18
    );

    C.light2.position.set(cx, 1.4, cz + 0.5);

    g.add(C.light1, C.light2);

    // On-screen title
    C.title = wOverlay(
      C,
      'opacity:0;display:flex;align-items:center;' +
      'justify-content:center;flex-direction:column;' +
      'text-align:center;font:900 clamp(42px,9vw,112px)' +
      ' Impact,system-ui,sans-serif;letter-spacing:8px;' +
      'color:#b8fbff;text-shadow:0 0 16px #65eaff,' +
      '0 0 38px #a14dff,0 7px 20px #000'
    );

    C.title.innerHTML =
      '<div>RIFTBREAKER</div>' +
      '<div style="font:800 clamp(11px,2vw,20px) ' +
      'system-ui,sans-serif;letter-spacing:8px;' +
      'color:#fff;margin-top:10px">' +
      'REALITY JUST BROKE</div>';

    // Cinematic camera
    wCam(C, t => {
      const push = sm(cl(t / 1.8, 0, 1));
      const pull = sm(cl((t - 6.8) / 1.2, 0, 1));

      return [
        Math.sin(t * 0.24) * 0.75,
        lp(lp(5.8, 4.55, push), 5.4, pull),
        lp(lp(H.z + 18, H.z + 10, push), H.z + 16, pull),
        0,
        lp(3.1, 4.0, push),
        H.z,
        lp(60, 47, push) + pull * 8,
        wBl(t, 0, 8.8, 0.7, 1.1)
      ];
    });

    // Original synthesized sound
    const A = C.aud = mkAud();

    if (A) {
      aTone(A, 62, 0, 2.3, 'sawtooth', 0.08, 34);
      aNoise(A, 1.75, 0.32, 0.12, 180, 2200, 'lowpass');

      [72, 79, 84, 91].forEach((note, i) =>
        aTone(
          A,
          mid(note),
          2.05 + i * 0.1,
          1.2,
          'sine',
          0.045
        )
      );

      aTone(A, 48, 2.0, 1.0, 'sine', 0.25, 25);
    }
  },

  tick(C, dt) {
    const t = C.t;

    const open = sm(cl(t / 0.9, 0, 1));

    const fade =
      1 - sm(cl((t - 7.45) / 1.25, 0, 1));

    const blast = sm(cl((t - 2.0) / 0.24, 0, 1));

    // Portal opening and spinning
    C.portal.scale.setScalar(0.12 + open * 0.9);
    C.portal.rotation.z += dt * 0.18;

    C.rings.forEach((ring, i) => {
      ring.rotation.z +=
        dt * (i % 2 ? -1 : 1) * (1.6 + i * 0.55);

      ring.rotation.x =
        (i - 1) * 0.13 +
        Math.sin(t * 1.7 + i) * 0.08;

      ring.material.opacity =
        fade * (0.22 + open * (0.7 - i * 0.1));

      ring.scale.setScalar(
        1 + Math.sin(t * 5 + i) * 0.025
      );
    });

    // Pulsating core
    C.core.scale.setScalar(
      0.12 + open * (0.82 + Math.sin(t * 8) * 0.07)
    );

    C.glow.scale.setScalar(
      1.1 + open * (0.7 + Math.sin(t * 5) * 0.14)
    );

    C.glow.material.opacity = fade * (0.1 + open * 0.27);

    C.column.material.opacity =
      fade * (0.04 + open * (0.2 + Math.sin(t * 12) * 0.06));

    // Orbiting shards
    C.shards.forEach(s => {
      s.angle += dt * s.speed;

      const pull = sm(cl((t - 4.7) / 2.0, 0, 1));

      const radius = s.radius * (1 - pull * 0.42);

      s.mesh.position.set(
        Math.cos(s.angle) * radius,
        Math.sin(s.angle) * radius,
        Math.sin(s.angle * 1.7 + s.phase) * 0.25
      );

      s.mesh.rotation.x += dt * s.speed * 1.5;
      s.mesh.rotation.y += dt * s.speed * 1.9;

      s.mesh.scale.setScalar(
        1 + Math.sin(t * 4 + s.phase) * 0.13
      );

      s.mesh.material.opacity = fade * 0.9;
    });

    // Crackling electrical arcs
    C.arcClock += dt;

    if (C.arcClock > 0.055) {
      C.arcClock = 0;

      C.arcs.forEach((line, i) => {
        const points = [];

        const angle =
          t * (i % 2 ? -1.8 : 1.8) +
          i * Math.PI / 4;

        for (let j = 0; j <= 6; j++) {
          const u = j / 6;

          const radius =
            0.35 + u * (2.25 + Math.sin(t * 7 + i) * 0.12);

          const a =
            angle + Math.sin(t * 15 + i * 2 + j) * 0.12;

          points.push(
            V3(
              Math.cos(a) * radius,
              Math.sin(a) * radius,
              0.08 + (Math.random() - 0.5) * 0.08
            )
          );
        }

        line.geometry.setFromPoints(points);

        line.material.opacity =
          fade * (0.35 + Math.random() * 0.6);
      });
    }

    // Shockwaves across the basketball court
    C.waves.forEach(w => {
      const age = t - w.delay;

      const progress = cl(age / 2.2, 0, 1);

      w.mesh.scale.setScalar(
        Math.max(0.001, progress * 15)
      );

      w.mesh.material.opacity =
        age > 0 ? fade * 0.82 * (1 - progress) : 0;
    });

    // Particles
    C.particles.tick(dt, -0.65, 1.15);

    C.acc += dt;

    if (C.acc > 0.055 && t < 7.8) {
      C.acc = 0;

      const a = Math.random() * Math.PI * 2;
      const r = 0.9 + Math.random() * 2.1;

      C.particles.burst(
        H.x + Math.cos(a) * r,
        RIM + 1.1 + Math.sin(a) * r,
        H.z + 0.25,
        22,
        5.2,
        5.5,
        1.1,
        [0x72f7ff, 0x9b5cff, 0xff4fd8, 0xffffff],
        1.0
      );
    }

    // Darken the arena
    const dark =
      sm(cl(t / 0.8, 0, 1)) *
      (1 - sm(cl((t - 7.45) / 1.1, 0, 1)));

    SKY.material.color.setRGB(
      1 - dark * 0.88,
      1 - dark * 0.91,
      1 - dark * 0.55
    );

    HEMI.intensity = lp(C.hemi0, 0.2, dark);
    SUN.intensity = lp(C.sun0, 0.12, dark);

    S.fog.color.setHex(0x09051a);
    S.fog.near = lp(C.fog0[1], 5, dark);
    S.fog.far = lp(C.fog0[2], 48, dark);

    // Portal lighting
    C.light1.intensity = fade * (2 + open * 9 + blast * 4);
    C.light2.intensity = fade * blast * 6;

    // Show effect name
    C.title.style.opacity = String(
      sm(cl((t - 3.0) / 0.45, 0, 1)) * fade
    );

    // Final dimensional impact
    if (!C.hit && t > 2.02) {
      C.hit = true;
      flashScreen('th');
      SHK = Math.max(SHK, 0.95);
    }
  }
};
