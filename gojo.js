
EFFS.hollowpurple = [
  'Hollow Purple',
  65000,
  'Cutscene · Blue and Red converge into imaginary mass'
];

WFX.hollowpurple = {
  setup(C) {
    wInit(C, 7.8);
    const g = C.g;
    const centerY = RIM + 0.72;
    const centerZ = H.z - 0.55;
    C.portalY = centerY;

    const glowMat = (color, opacity) => new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
      side: THREE.DoubleSide
    });

    const makeChargeOrb = (color, x) => {
      const group = new THREE.Group();

      const aura = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 28, 20),
        glowMat(color, 0.22)
      );

      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.34, 28, 20),
        glowMat(color, 0.92)
      );

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.48, 0.018, 8, 48),
        glowMat(color, 0.76)
      );

      ring.rotation.x = 0.7;
      group.add(aura, core, ring);
      group.position.set(x, centerY, centerZ);
      g.add(group);

      return { group, aura, core, ring };
    };

    // BLUE + RED ENERGY
    C.blue = makeChargeOrb(0x368cff, H.x - 1.25);
    C.red = makeChargeOrb(0xff315d, H.x + 1.25);

    // HOLLOW PURPLE PROJECTILE
    C.shot = new THREE.Group();
    C.shot.visible = false;
    g.add(C.shot);

    C.shotAura = new THREE.Mesh(
      new THREE.SphereGeometry(0.94, 40, 32),
      glowMat(0x9a32ff, 0.32)
    );

    C.shotMid = new THREE.Mesh(
      new THREE.SphereGeometry(0.66, 36, 28),
      glowMat(0x6e20ef, 0.62)
    );

    C.shotCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 32, 24),
      glowMat(0xf4eaff, 0.98)
    );

    C.shot.add(C.shotAura, C.shotMid, C.shotCore);

    // ROTATING ENERGY RINGS
    C.shotRings = [];

    [
      [1.02, 0.025, 0xb64cff],
      [0.78, 0.016, 0x7d9dff],
      [1.18, 0.012, 0xe4c4ff]
    ].forEach(([radius, tube, color], i) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, tube, 8, 64),
        glowMat(color, 0.76 - i * 0.12)
      );

      ring.rotation.set(
        0.45 + i * 0.45,
        0.25,
        i * 0.75
      );

      C.shot.add(ring);
      C.shotRings.push(ring);
    });

    // ENERGY TRAIL
    C.trail = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.12, 0.46, 5.2, 28, 1, true
      ),
      glowMat(0x8b35ff, 0.25)
    );

    C.trail.rotation.x = Math.PI / 2;
    C.trail.position.z = -2.65;
    C.shot.add(C.trail);

    C.innerTrail = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.045, 0.16, 4.5, 20, 1, true
      ),
      glowMat(0xdac6ff, 0.44)
    );

    C.innerTrail.rotation.x = Math.PI / 2;
    C.innerTrail.position.z = -2.25;
    C.shot.add(C.innerTrail);

    // ELECTRIC FILAMENTS
    C.arcs = [];

    for (let i = 0; i < 8; i++) {
      const line = new THREE.Line(
        new THREE.BufferGeometry(),
        new THREE.LineBasicMaterial({
          color: i % 2 ? 0xb98aff : 0x9bbcff,
          transparent: true,
          opacity: 0.6,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );

      line.frustumCulled = false;
      g.add(line);
      C.arcs.push(line);
    }

    // COURT SHOCKWAVES
    C.floorWaves = [];

    for (let i = 0; i < 3; i++) {
      const wave = new THREE.Mesh(
        new THREE.RingGeometry(0.72, 0.82, 72),
        glowMat(i === 1 ? 0xa05aff : 0x8cbdff, 0)
      );

      wave.rotation.x = -Math.PI / 2;
      wave.position.set(
        H.x,
        0.045 + i * 0.003,
        H.z + 5.2
      );

      g.add(wave);
      C.floorWaves.push({
        mesh: wave,
        delay: 3.75 + i * 0.24
      });
    }

    // PARTICLES
    C.particles = wPool(C, 520, 0.19, true);
    C.acc = 0;
    C.arcAcc = 0;
    C.hit = false;

    // DYNAMIC LIGHTING
    C.lightPurple = new THREE.PointLight(
      0x943cff, 0, 18, 2
    );

    C.lightBlue = new THREE.PointLight(
      0x579cff, 0, 12, 2
    );

    C.lightRed = new THREE.PointLight(
      0xff456d, 0, 12, 2
    );

    g.add(C.lightPurple, C.lightBlue, C.lightRed);

    // TITLE
    C.title = wOverlay(
      C,
      'opacity:0;display:flex;align-items:center;' +
      'justify-content:center;flex-direction:column;' +
      'text-align:center;font:900 clamp(38px,8vw,94px)' +
      ' Impact,system-ui,sans-serif;letter-spacing:7px;' +
      'color:#f2e7ff;text-shadow:0 0 12px #d7a5ff,' +
      '0 0 34px #873cff,0 5px 18px #000'
    );

    C.title.innerHTML =
      '<div>HOLLOW PURPLE</div>' +
      '<div style="font:800 clamp(10px,1.8vw,17px) ' +
      'system-ui,sans-serif;letter-spacing:6px;' +
      'color:#d9ceff;margin-top:8px">' +
      'IMAGINARY MASS</div>';

    // HIDE NORMAL BALL DURING CUTSCENE
    const ballRef = ball;
    const wasBallVisible = ballRef ? ballRef.visible : false;

    if (ballRef) ballRef.visible = false;

    const originalEnd = C.onEnd;

    C.onEnd = () => {
      try {
        if (originalEnd) originalEnd();
      } finally {
        if (ballRef) ballRef.visible = wasBallVisible;
      }
    };

    // SOUND
    const A = C.aud = mkAud();

    if (A) {
      aTone(A, 54, 0.08, 1.1, 'sine', 0.09, 34);
      aTone(A, 92, 0.35, 0.85, 'triangle', 0.045, 160);
      aTone(A, 67, 1.0, 0.8, 'sawtooth', 0.035, 48);
      aNoise(A, 1.7, 0.28, 0.15, 2400, 180, 'lowpass');
      aTone(A, 42, 2.05, 0.9, 'sine', 0.28, 27);
      aNoise(A, 2.05, 0.55, 0.22, 3600, 140, 'lowpass');
      aTone(A, 110, 2.18, 0.65, 'sine', 0.035, 220);
    }

    // CINEMATIC CAMERA
    wCam(C, t => {
      const travel = sm(cl((t - 1.8) / 2.25, 0, 1));

      const tx = H.x;
      const ty = centerY;
      const tz = H.z + 0.2 + travel * 7.0;

      return [
        H.x + 2.3,
        centerY + 1.4,
        tz + 9.3,
        tx, ty, tz,
        lp(58, 48, sm(cl(t / 1.3, 0, 1))),
        wBl(t, 0, 7.25, 0.8, 0.9)
      ];
    });
  },

  tick(C, dt) {
    const t = C.t;

    const fade =
      1 - sm(cl((t - 7.05) / 0.75, 0, 1));

    const merge = sm(cl((t - 0.28) / 1.12, 0, 1));
    const launch = sm(cl((t - 1.72) / 0.48, 0, 1));
    const travel = sm(cl((t - 1.9) / 2.3, 0, 1));
    const impact = sm(cl((t - 4.05) / 0.28, 0, 1));

    // BLUE AND RED CONVERGE
    C.blue.group.position.set(
      H.x - 1.25 + 1.02 * merge,
      C.blue.group.position.y +
        Math.sin(t * 9) * dt * 0.025,
      H.z - 0.55
    );

    C.red.group.position.set(
      H.x + 1.25 - 1.02 * merge,
      C.red.group.position.y -
        Math.sin(t * 9) * dt * 0.025,
      H.z - 0.55
    );

    [C.blue, C.red].forEach((orb, i) => {
      orb.group.scale.setScalar(1 - merge * 0.48);
      orb.group.rotation.y += dt * (i ? -1.8 : 1.8);
      orb.ring.rotation.z += dt * (i ? -2.1 : 2.1);
      orb.aura.material.opacity =
        fade * (0.22 + 0.12 * Math.sin(t * 8));
      orb.core.material.opacity =
        fade * (0.9 - merge * 0.55);
    });

    // PURPLE ENERGY FORMS AND FIRES
    C.shot.visible = t > 1.22 && t < 6.9;

    const shotZ = H.z + 0.25 + travel * 7.15;
    const shotY = C.portalY;

    C.shot.position.set(H.x, shotY, shotZ);

    const chargeScale = sm(cl((t - 1.18) / 0.42, 0, 1));
    const impactScale = 1 + impact * 0.72;

    C.shot.scale.setScalar(
      (0.26 + launch * 0.88) * impactScale
    );

    C.shot.rotation.z += dt * 0.5;
    C.shot.rotation.x = Math.sin(t * 2.8) * 0.08;

    C.shotAura.material.opacity =
      fade * (0.18 + chargeScale * 0.25);

    C.shotMid.material.opacity =
      fade * (0.24 + chargeScale * 0.48);

    C.shotCore.material.opacity =
      fade * chargeScale;

    C.trail.material.opacity =
      fade * launch * (0.14 + 0.13 * Math.sin(t * 11));

    C.innerTrail.material.opacity =
      fade * launch * 0.42;

    C.shotRings.forEach((ring, i) => {
      ring.rotation.z += dt * (i % 2 ? -1.8 : 1.45);
      ring.rotation.y += dt * (i % 2 ? 1.2 : -0.9);
      ring.material.opacity =
        fade * (0.35 + chargeScale * 0.4);
    });

    // LIGHTING FOLLOWS THE ENERGY
    C.lightBlue.position.set(
      H.x - 0.9 + merge * 0.9,
      shotY,
      H.z - 0.4
    );

    C.lightRed.position.set(
      H.x + 0.9 - merge * 0.9,
      shotY,
      H.z - 0.4
    );

    C.lightPurple.position.copy(C.shot.position);

    C.lightBlue.intensity = fade * (1 - merge) * 3.5;
    C.lightRed.intensity = fade * (1 - merge) * 3.5;

    C.lightPurple.intensity =
      fade * (chargeScale * 4 + impact * 5);

    // ELECTRICAL ARCS
    C.arcAcc += dt;

    if (C.arcAcc > 0.055) {
      C.arcAcc = 0;

      C.arcs.forEach((line, i) => {
        const points = [];

        const angle =
          t * (i % 2 ? -2.2 : 2.2) +
          i * Math.PI / 4;

        for (let j = 0; j <= 5; j++) {
          const u = j / 5;
          const a = angle + (Math.random() - 0.5) * 0.24;
          const r = 0.48 + u * (0.45 + Math.random() * 0.08);

          points.push(V3(
            H.x + Math.cos(a) * r,
            shotY + Math.sin(a) * r,
            shotZ + (Math.random() - 0.5) * 0.24
          ));
        }

        line.geometry.setFromPoints(points);

        line.material.opacity =
          fade * (0.2 + Math.random() * 0.5) * launch;
      });
    }

    // PARTICLE WAKE
    C.particles.tick(dt, -0.18, 1.9);
    C.acc += dt;

    if (C.acc > 0.045 && t > 1.35 && t < 5.9) {
      C.acc = 0;

      C.particles.burst(
        H.x, shotY, shotZ - 0.4,
        11, 2.35, 0.5, 0.9,
        [0xb879ff, 0x8b9dff, 0xf1e5ff, 0x7026df],
        0.78
      );
    }

    // SHOCKWAVES
    C.floorWaves.forEach(w => {
      const age = t - w.delay;
      const p = cl(age / 1.75, 0, 1);

      w.mesh.scale.setScalar(
        age < 0 ? 0.001 : 0.001 + p * 8.2
      );

      w.mesh.material.opacity =
        age < 0 ? 0 : fade * 0.42 * (1 - p);
    });

    // ARENA DARKENING
    const dim =
      sm(cl(t / 0.55, 0, 1)) *
      (1 - sm(cl((t - 6.75) / 0.8, 0, 1)));

    SKY.material.color.setRGB(
      1 - dim * 0.67,
      1 - dim * 0.78,
      1 - dim * 0.32
    );

    HEMI.intensity = lp(HEMI.intensity, 0.24, dim * 0.7);
    SUN.intensity = lp(SUN.intensity, 0.18, dim * 0.7);

    S.fog.color.setHex(0x160b27);
    S.fog.near = lp(C.fog0[1], 6, dim * 0.4);
    S.fog.far = lp(C.fog0[2], 54, dim * 0.4);

    // TITLE APPEARS
    C.title.style.opacity = String(
      sm(cl((t - 2.35) / 0.35, 0, 1)) *
      (1 - sm(cl((t - 6.15) / 0.55, 0, 1)))
    );

    // FINAL IMPACT
    if (!C.hit && t > 4.08) {
      C.hit = true;
      SHK = Math.max(SHK, 0.9);
      flashScreen('nv');
    }
  }
};
