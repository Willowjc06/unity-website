/**
 * charts3d.js
 * Three distinct, unboxed Three.js 3D data sculptures seamlessly integrated
 * onto the warm cream canvas of Equal Ground — each with razor-sharp
 * screen-projected HTML labels so every country, region, and percentage is
 * immediately readable at any orbit angle.
 *
 * 1. Violence Prevalence: 3D Radial Cylindrical Amphitheater (WHO Regions)
 * 2. Wage Gap & Leadership: 3D Floating Constellation of Spheres & Stems (Economies)
 * 3. Night Safety Divide: 3D Twin Sculptural Ribbon Waves & Gap Bridges (Countries)
 */

const Charts3D = (function () {
  'use strict';

  function createStage(containerId, defaultCamPos, defaultTarget) {
    const container = document.getElementById(containerId);
    if (!container || typeof THREE === 'undefined') return null;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 440;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
      container.innerHTML = `<div class="chart3d-fallback"><p>3D visualization unavailable on this device.</p></div>`;
      return null;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding || 3001;
    renderer.toneMapping = THREE.ACESFilmicToneMapping || 4;
    renderer.toneMappingExposure = 1.1;
    renderer.setClearColor(0x000000, 0);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Crisp HTML Label Overlay Layer (projects 3D coordinates to razor-sharp DOM labels)
    const labelLayer = document.createElement('div');
    labelLayer.className = 'chart3d-label-layer';
    container.appendChild(labelLayer);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 200);
    camera.position.copy(defaultCamPos);

    let controls = null;
    if (typeof THREE.OrbitControls !== 'undefined') {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.target.copy(defaultTarget);
      controls.minPolarAngle = Math.PI * 0.14;
      controls.maxPolarAngle = Math.PI * 0.49;
      controls.update();
    }

    // Warm Editorial Studio Lighting
    scene.add(new THREE.HemisphereLight(0xfffdf8, 0xe8dfd1, 1.15));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
    keyLight.position.set(10, 18, 14);
    scene.add(keyLight);

    const rimTeal = new THREE.DirectionalLight(0x14b8a6, 0.5);
    rimTeal.position.set(-14, 10, -8);
    scene.add(rimTeal);

    const rimPurple = new THREE.DirectionalLight(0x8b5cf6, 0.45);
    rimPurple.position.set(14, 8, -10);
    scene.add(rimPurple);

    const tempVec = new THREE.Vector3();

    function projectLabel(anchorVec3, el) {
      tempVec.copy(anchorVec3).project(camera);
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (tempVec.z > 1) {
        el.style.opacity = '0';
        return;
      }
      const x = (tempVec.x * 0.5 + 0.5) * w;
      const y = (-tempVec.y * 0.5 + 0.5) * h;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      el.style.opacity = '1';
    }

    const baseCamOffset = defaultCamPos.clone().sub(defaultTarget);

    function getContentBox() {
      const cs = window.getComputedStyle(container);
      const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      const padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
      return {
        w: Math.max(1, container.clientWidth - padX),
        h: Math.max(1, container.clientHeight - padY)
      };
    }

    function getResponsiveCamPos(w, h) {
      const aspect = Math.max(0.5, (w || 1) / (h || 1));
      // Keep full desktop size; only pull back gently on narrow portrait / mobile widths
      const pullFactor = aspect < 1.05 ? Math.min(1.42, 1.08 / aspect) : 1.0;
      return defaultTarget.clone().addScaledVector(baseCamOffset, pullFactor);
    }

    function onResize() {
      const { w, h } = getContentBox();
      if (w <= 1 || h <= 1) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';

      const responsivePos = getResponsiveCamPos(w, h);
      camera.position.copy(responsivePos);
      if (controls) {
        controls.target.copy(defaultTarget);
        controls.update();
      }
    }

    // Apply initial responsive framing immediately
    onResize();

    window.addEventListener('resize', onResize, false);
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => onResize());
      ro.observe(container);
    }

    return {
      container,
      renderer,
      scene,
      camera,
      controls,
      labelLayer,
      defaultCamPos: defaultCamPos.clone(),
      defaultTarget: defaultTarget.clone(),
      getResponsiveCamPos: () => getResponsiveCamPos(container.clientWidth || width, container.clientHeight || height),
      projectLabel
    };
  }

  function wireReset(btnId, stage) {
    const btn = document.getElementById(btnId);
    if (!btn || !stage) return;
    btn.addEventListener('click', () => {
      const targetPos = stage.getResponsiveCamPos ? stage.getResponsiveCamPos() : stage.defaultCamPos;
      if (typeof gsap !== 'undefined') {
        gsap.to(stage.camera.position, {
          x: targetPos.x,
          y: targetPos.y,
          z: targetPos.z,
          duration: 0.85,
          ease: 'power2.out'
        });
        if (stage.controls) {
          gsap.to(stage.controls.target, {
            x: stage.defaultTarget.x,
            y: stage.defaultTarget.y,
            z: stage.defaultTarget.z,
            duration: 0.85,
            ease: 'power2.out'
          });
        }
      } else {
        stage.camera.position.copy(stage.defaultCamPos);
        if (stage.controls) stage.controls.target.copy(stage.defaultTarget);
      }
    });
  }

  function observeVisibility(container, onVisChange) {
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => onVisChange(e.isIntersecting));
      }, { threshold: 0.1 });
      obs.observe(container);
    } else {
      onVisChange(true);
    }
  }

  /* =========================================================================
     GRAPH 1: 360° ROTATING 3D RADIAL AMPHITHEATER (Global Violence Prevalence)
     Info appears and updates dynamically as each region rotates to the front.
     ========================================================================= */
  function initViolenceRadial3D() {
    const data = window.DataService ? window.DataService.getRegionalViolence() : [];
    if (!data.length) return;

    const stage = createStage(
      'chart-3d-violence',
      new THREE.Vector3(0, 7.6, 15.8),
      new THREE.Vector3(0, 1.5, 0)
    );
    if (!stage) return;
    wireReset('btn-reset-3d-violence', stage);

    const spinBtn = document.getElementById('btn-spin-3d-violence');
    const revealCard = document.getElementById('violence-live-reveal');
    const revealRegion = document.getElementById('violence-reveal-region');
    const revealDesc = document.getElementById('violence-reveal-desc');
    const revealIpv = document.getElementById('violence-reveal-ipv');
    const revealNpv = document.getElementById('violence-reveal-npv');

    const root = new THREE.Group();
    stage.scene.add(root);

    // Subtle concentric hairline rings floating directly on warm cream canvas
    [3.0, 4.9, 6.6].forEach((r, i) => {
      const ringGeo = new THREE.RingGeometry(r - 0.035, r + 0.035, 72);
      const ringMat = new THREE.MeshBasicMaterial({
        color: i === 0 ? 0x0d9488 : 0xcbc2b4,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: i === 0 ? 0.5 : 0.6
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.02;
      root.add(ring);
    });

    const shortNames = {
      'Sub-Saharan Africa': 'Sub-Saharan Africa',
      'South Asia': 'South Asia',
      'Latin America & Caribbean': 'Latin America',
      'Middle East & North Africa': 'Middle East & N. Africa',
      'Northern America': 'North America',
      'Europe & Central Asia': 'Europe & C. Asia',
      'East Asia & Pacific': 'East Asia & Pacific'
    };

    const MatClass = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
    const interactiveMeshes = [];
    const labelBindings = [];
    const count = data.length;
    const maxVal = 42;
    const maxH = 5.6;

    // Distribute all 7 regions evenly around a full 360° 3D carousel ring
    data.forEach((d, idx) => {
      const angle = (idx / count) * Math.PI * 2;
      const sinA = Math.sin(angle);
      const cosA = Math.cos(angle);

      const ipv = d.intimatePartnerRate || d.rate;
      const npv = d.nonPartnerRate || 8.0;

      // Inner Hydrangea Purple Cylindrical Column (Intimate Partner Violence)
      const hPurple = Math.max(0.45, (ipv / maxVal) * maxH);
      const geoP = new THREE.CylinderGeometry(0.44, 0.48, hPurple, 28);
      geoP.translate(0, hPurple / 2, 0);
      const matP = new MatClass({
        color: 0x7c3aed,
        emissive: 0x7c3aed,
        emissiveIntensity: 0.06,
        roughness: 0.24,
        metalness: 0.12,
        ...(THREE.MeshPhysicalMaterial ? { clearcoat: 0.55, clearcoatRoughness: 0.18 } : {})
      });
      const colP = new THREE.Mesh(geoP, matP);
      colP.position.set(sinA * 4.4, 0, cosA * 4.4);
      colP.scale.y = 0.001;
      colP.userData = { idx, item: d, ipv, npv, delay: idx * 0.07 };
      root.add(colP);
      interactiveMeshes.push(colP);

      // Outer Survivor Teal Cylindrical Column (Non-Partner Sexual Violence)
      const hTeal = Math.max(0.38, (npv / maxVal) * maxH);
      const geoT = new THREE.CylinderGeometry(0.34, 0.38, hTeal, 28);
      geoT.translate(0, hTeal / 2, 0);
      const matT = new MatClass({
        color: 0x0d9488,
        emissive: 0x0d9488,
        emissiveIntensity: 0.06,
        roughness: 0.24,
        metalness: 0.12,
        ...(THREE.MeshPhysicalMaterial ? { clearcoat: 0.55, clearcoatRoughness: 0.18 } : {})
      });
      const colT = new THREE.Mesh(geoT, matT);
      colT.position.set(sinA * 5.75, 0, cosA * 5.75);
      colT.scale.y = 0.001;
      colT.userData = { idx, item: d, ipv, npv, delay: idx * 0.07 + 0.05 };
      root.add(colT);
      interactiveMeshes.push(colT);

      // Crisp Projected HTML Label
      const labelEl = document.createElement('button');
      labelEl.type = 'button';
      labelEl.className = 'chart3d-pin-label';
      labelEl.innerHTML = `<span class="pin-name">${shortNames[d.region] || d.region}</span><span class="pin-vals"><em class="v-purple">${ipv}%</em> / <em class="v-teal">${npv}%</em></span>`;
      labelEl.addEventListener('click', () => rotateToRegion(idx));
      stage.labelLayer.appendChild(labelEl);

      // Local anchor inside rotating root
      const localAnchor = new THREE.Vector3(sinA * 5.15, hPurple + 0.85, cosA * 5.15);
      labelBindings.push({ localAnchor, worldAnchor: new THREE.Vector3(), el: labelEl, idx, angle });
    });

    let isAutoSpinning = true;
    let isDragging = false;
    let focusedIdx = -1;

    if (stage.controls) {
      stage.controls.addEventListener('start', () => { isDragging = true; });
      stage.controls.addEventListener('end', () => { isDragging = false; });
    }

    if (spinBtn) {
      spinBtn.addEventListener('click', () => {
        isAutoSpinning = !isAutoSpinning;
        spinBtn.textContent = isAutoSpinning ? 'Pause Spin' : 'Resume Spin';
      });
    }

    function rotateToRegion(idx) {
      const targetRotY = -((idx / count) * Math.PI * 2);
      // Shortest angular path
      let diff = targetRotY - root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      const finalRot = root.rotation.y + diff;

      if (typeof gsap !== 'undefined') {
        gsap.to(root.rotation, { y: finalRot, duration: 0.9, ease: 'power2.out' });
      } else {
        root.rotation.y = finalRot;
      }
      updateLiveReveal(idx);
    }

    function updateLiveReveal(idx) {
      if (idx === focusedIdx || !data[idx]) return;
      focusedIdx = idx;
      const d = data[idx];
      const ipv = d.intimatePartnerRate || d.rate;
      const npv = d.nonPartnerRate || 8.0;

      if (revealRegion) revealRegion.textContent = d.region;
      if (revealDesc) revealDesc.textContent = d.description || 'Verified WHO regional lifetime prevalence data.';
      if (revealIpv) revealIpv.textContent = `${ipv}%`;
      if (revealNpv) revealNpv.textContent = `${npv}%`;

      if (revealCard) {
        revealCard.classList.remove('is-switching');
        void revealCard.offsetWidth;
        revealCard.classList.add('is-switching');
      }

      labelBindings.forEach((b) => b.el.classList.toggle('is-active', b.idx === idx));
    }

    // Clicking a 3D column rotates that region smoothly to the front
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    stage.renderer.domElement.addEventListener('click', (e) => {
      const rect = stage.renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, stage.camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        rotateToRegion(hits[0].object.userData.idx);
      }
    }, { passive: true });

    let isVisible = false;
    let hasAnimated = false;
    let startTime = 0;
    observeVisibility(stage.container, (vis) => {
      isVisible = vis;
      if (vis && !hasAnimated) {
        hasAnimated = true;
        startTime = performance.now() * 0.001;
      }
    });

    const camDir = new THREE.Vector3();
    const itemDir = new THREE.Vector3();

    function animate() {
      requestAnimationFrame(animate);
      if (!isVisible) return;

      const now = performance.now() * 0.001;

      // Gentle continuous 360° rotation unless paused or being dragged
      if (isAutoSpinning && !isDragging) {
        root.rotation.y += 0.0038;
      }

      root.updateMatrixWorld();

      // Find which region is currently rotated closest to the front camera
      camDir.copy(stage.camera.position).setY(0).normalize();
      let bestIdx = 0;
      let bestDot = -Infinity;

      labelBindings.forEach((b) => {
        b.worldAnchor.copy(b.localAnchor).applyMatrix4(root.matrixWorld);
        itemDir.set(b.worldAnchor.x, 0, b.worldAnchor.z).normalize();
        const dot = itemDir.dot(camDir);
        if (dot > bestDot) {
          bestDot = dot;
          bestIdx = b.idx;
        }
        // Subtle 3D depth fade for labels rotated toward the back of the ring
        const depthAlpha = Math.max(0.32, Math.min(1, (dot + 0.55) / 1.35));
        stage.projectLabel(b.worldAnchor, b.el);
        if (b.el.style.opacity !== '0') {
          b.el.style.opacity = b.idx === focusedIdx ? '1' : depthAlpha.toFixed(2);
        }
      });

      if (bestIdx !== focusedIdx) {
        updateLiveReveal(bestIdx);
      }

      if (hasAnimated) {
        const elapsed = now - startTime;
        interactiveMeshes.forEach((m) => {
          const t = Math.max(0, Math.min(1, (elapsed - m.userData.delay) / 0.85));
          m.scale.y = Math.max(0.001, 1 - Math.pow(1 - t, 3));
          const isFront = m.userData.idx === focusedIdx;
          const targetXZ = isFront ? 1.22 : 0.94;
          m.scale.x += (targetXZ - m.scale.x) * 0.12;
          m.scale.z += (targetXZ - m.scale.z) * 0.12;
          m.material.emissiveIntensity += ((isFront ? 0.36 : 0.05) - m.material.emissiveIntensity) * 0.12;
        });
      }

      if (stage.controls) stage.controls.update();
      stage.renderer.render(stage.scene, stage.camera);
    }
    animate();
    updateLiveReveal(0);
  }

  /* =========================================================================
     GRAPH 2: 3D FLOATING SPHERE CONSTELLATION (Wage Gap vs. Leadership)
     ========================================================================= */
  function initPayGapConstellation3D() {
    const raw = window.DataService ? window.DataService.getPayGapComparison() : [];
    const featured = ['KOR', 'IND', 'JPN', 'ZAF', 'BRA', 'USA', 'GBR', 'SWE']
      .map((code) => raw.find((c) => c.code === code))
      .filter(Boolean);
    if (!featured.length) return;

    const stage = createStage(
      'chart-3d-paygap',
      new THREE.Vector3(0, 4.6, 17.2),
      new THREE.Vector3(0, 2.5, 0)
    );
    if (!stage) return;
    wireReset('btn-reset-3d-paygap', stage);

    const hudTitle = document.getElementById('hud-paygap-title');
    const hudDetail = document.getElementById('hud-paygap-detail');
    const root = new THREE.Group();
    stage.scene.add(root);

    const spacing = 2.15;
    const span = (featured.length - 1) * spacing;
    const maxH = 5.6;

    // Minimalist floating horizon baseline wire
    const baseLineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-span / 2 - 1.2, 0, 0),
      new THREE.Vector3(span / 2 + 1.2, 0, 0)
    ]);
    root.add(new THREE.Line(baseLineGeo, new THREE.LineBasicMaterial({ color: 0xc2b8a8, transparent: true, opacity: 0.7 })));

    const MatClass = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
    const interactiveMeshes = [];
    const labelBindings = [];
    const tealPoints = [];
    const purplePoints = [];

    featured.forEach((c, idx) => {
      const x = -span / 2 + idx * spacing;
      const yParl = Math.max(0.6, (c.parliament / 52) * maxH);
      const yPay = Math.max(0.6, (c.payGap / 35) * maxH);

      tealPoints.push(new THREE.Vector3(x, yParl, -0.75));
      purplePoints.push(new THREE.Vector3(x, yPay, 0.75));

      // Slender vertical architectural needles to the ground plane
      const stemTGeo = new THREE.CylinderGeometry(0.03, 0.03, yParl, 8);
      stemTGeo.translate(0, yParl / 2, 0);
      const stemT = new THREE.Mesh(stemTGeo, new THREE.MeshBasicMaterial({ color: 0x0d9488, transparent: true, opacity: 0.45 }));
      stemT.position.set(x, 0, -0.75);
      stemT.userData = { idx, item: c, isStem: true };
      root.add(stemT);

      const stemPGeo = new THREE.CylinderGeometry(0.03, 0.03, yPay, 8);
      stemPGeo.translate(0, yPay / 2, 0);
      const stemP = new THREE.Mesh(stemPGeo, new THREE.MeshBasicMaterial({ color: 0x7c3aed, transparent: true, opacity: 0.45 }));
      stemP.position.set(x, 0, 0.75);
      stemP.userData = { idx, item: c, isStem: true };
      root.add(stemP);

      // Luminous Survivor Teal Sphere (Women in Parliament %)
      const rTeal = 0.36 + (c.parliament / 100) * 0.35;
      const orbT = new THREE.Mesh(
        new THREE.SphereGeometry(rTeal, 28, 28),
        new MatClass({
          color: 0x0d9488,
          emissive: 0x0d9488,
          emissiveIntensity: 0.08,
          roughness: 0.16,
          metalness: 0.18,
          ...(THREE.MeshPhysicalMaterial ? { clearcoat: 0.8, clearcoatRoughness: 0.1 } : {})
        })
      );
      orbT.position.set(x, yParl, -0.75);
      orbT.userData = { idx, item: c, baseY: yParl, phase: idx * 0.7 };
      root.add(orbT);
      interactiveMeshes.push(orbT);

      // Luminous Hydrangea Purple Sphere (National Wage Gap %)
      const rPurple = 0.36 + (c.payGap / 50) * 0.35;
      const orbP = new THREE.Mesh(
        new THREE.SphereGeometry(rPurple, 28, 28),
        new MatClass({
          color: 0x7c3aed,
          emissive: 0x7c3aed,
          emissiveIntensity: 0.08,
          roughness: 0.16,
          metalness: 0.18,
          ...(THREE.MeshPhysicalMaterial ? { clearcoat: 0.8, clearcoatRoughness: 0.1 } : {})
        })
      );
      orbP.position.set(x, yPay, 0.75);
      orbP.userData = { idx, item: c, baseY: yPay, phase: idx * 0.7 + 1.2 };
      root.add(orbP);
      interactiveMeshes.push(orbP);

      // Hover-only Projected HTML Label (appears cleanly when hovering the 3D spheres)
      const shortCountry = c.code === 'GBR' ? 'United Kingdom' : c.code === 'USA' ? 'United States' : c.code === 'ZAF' ? 'South Africa' : c.code === 'KOR' ? 'South Korea' : c.country;
      const labelEl = document.createElement('div');
      labelEl.className = 'chart3d-pin-label chart3d-pin-hover-only';
      labelEl.innerHTML = `<span class="pin-name">${shortCountry}</span><span class="pin-vals"><em class="v-purple">${c.payGap}% gap</em> · <em class="v-teal">${c.parliament}% parl</em></span>`;
      labelEl.style.opacity = '0';
      labelEl.style.visibility = 'hidden';
      stage.labelLayer.appendChild(labelEl);

      const anchor = new THREE.Vector3(x, Math.max(yParl, yPay) + 1.05, 0);
      labelBindings.push({ anchor, el: labelEl, idx });
    });

    // Connect constellation orbs with delicate luminous curves
    const curveTeal = new THREE.CatmullRomCurve3(tealPoints);
    root.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(curveTeal.getPoints(64)),
      new THREE.LineBasicMaterial({ color: 0x0d9488, transparent: true, opacity: 0.45 })
    ));

    const curvePurple = new THREE.CatmullRomCurve3(purplePoints);
    root.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(curvePurple.getPoints(64)),
      new THREE.LineBasicMaterial({ color: 0x7c3aed, transparent: true, opacity: 0.45 })
    ));

    let activeIdx = -1;
    function highlightIndex(idx) {
      activeIdx = idx;
      labelBindings.forEach((b) => {
        const isMatch = b.idx === idx;
        b.el.classList.toggle('is-active', isMatch);
        b.el.style.visibility = isMatch ? 'visible' : 'hidden';
        if (!isMatch) b.el.style.opacity = '0';
      });
      if (idx === -1) {
        if (hudTitle) hudTitle.textContent = 'Hover any 3D sphere to reveal country & data';
        if (hudDetail) hudDetail.textContent = 'Drag to orbit  •  Purple: Wage Gap (%)  •  Teal: Women in Parliament (%)';
      } else {
        const c = featured[idx];
        if (hudTitle) hudTitle.textContent = `${c.country} (${c.code})`;
        if (hudDetail) hudDetail.textContent = `National Wage Gap: ${c.payGap}%  •  Women in Parliament: ${c.parliament}%`;
      }
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    stage.renderer.domElement.addEventListener('mousemove', (e) => {
      const rect = stage.renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, stage.camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      highlightIndex(hits.length > 0 ? hits[0].object.userData.idx : -1);
      stage.renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    }, { passive: true });
    stage.renderer.domElement.addEventListener('mouseleave', () => highlightIndex(-1), { passive: true });

    let isVisible = false;
    observeVisibility(stage.container, (vis) => { isVisible = vis; });

    function animate() {
      requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = performance.now() * 0.0014;
      interactiveMeshes.forEach((orb) => {
        const isAct = orb.userData.idx === activeIdx;
        orb.position.y = orb.userData.baseY + Math.sin(t + orb.userData.phase) * 0.1;
        const targetS = isAct ? 1.32 : 1.0;
        orb.scale.x += (targetS - orb.scale.x) * 0.16;
        orb.scale.y += (targetS - orb.scale.y) * 0.16;
        orb.scale.z += (targetS - orb.scale.z) * 0.16;
        orb.material.emissiveIntensity += ((isAct ? 0.45 : 0.08) - orb.material.emissiveIntensity) * 0.16;
      });

      if (stage.controls) stage.controls.update();
      stage.renderer.render(stage.scene, stage.camera);
      labelBindings.forEach((b) => {
        if (b.idx === activeIdx) {
          stage.projectLabel(b.anchor, b.el);
        }
      });
    }
    animate();
    highlightIndex(-1);
  }

  /* =========================================================================
     GRAPH 3: 3D TWIN SCULPTURAL RIBBON WAVES (Night Safety Perception Divide)
     ========================================================================= */
  function initSafetyRibbons3D() {
    const data = window.DataService ? window.DataService.getStreetSafetyData() : [];
    if (!data.length) return;

    const stage = createStage(
      'chart-3d-safety',
      new THREE.Vector3(-2.8, 5.2, 16.5),
      new THREE.Vector3(0, 2.6, 0)
    );
    if (!stage) return;
    wireReset('btn-reset-3d-safety', stage);

    const hudTitle = document.getElementById('hud-safety-title');
    const hudDetail = document.getElementById('hud-safety-detail');
    const root = new THREE.Group();
    stage.scene.add(root);

    const spacing = 2.1;
    const span = (data.length - 1) * spacing;
    const maxH = 5.6;

    // Build smooth vertical ribbon wall geometry from a 1D array of heights
    function buildRibbonWall(heights, zPos, colorHex, opacityVal) {
      const pts = heights.map((h, i) => new THREE.Vector3(-span / 2 + i * spacing, h, zPos));
      const curve = new THREE.CatmullRomCurve3(pts);
      const samples = 72;
      const sampled = curve.getPoints(samples);

      const positions = [];
      const indices = [];
      for (let i = 0; i <= samples; i++) {
        const p = sampled[i];
        positions.push(p.x, 0, zPos);
        positions.push(p.x, p.y, zPos);
      }
      for (let i = 0; i < samples; i++) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();

      const mat = new THREE.MeshStandardMaterial({
        color: colorHex,
        transparent: true,
        opacity: opacityVal,
        roughness: 0.35,
        metalness: 0.08,
        side: THREE.DoubleSide
      });
      const wall = new THREE.Mesh(geo, mat);
      root.add(wall);

      // Thick luminous top ridge tube
      const tubeGeo = new THREE.TubeGeometry(curve, 72, 0.09, 10, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 0.2,
        roughness: 0.25
      });
      root.add(new THREE.Mesh(tubeGeo, tubeMat));
    }

    const menHeights = data.map((d) => (d.maleSafe / 100) * maxH);
    const womenHeights = data.map((d) => (d.femaleSafe / 100) * maxH);

    // Back Wave: Men Feeling Safe (Hydrangea Purple)
    buildRibbonWall(menHeights, -1.0, 0x7c3aed, 0.32);
    // Front Wave: Women Feeling Safe (Survivor Teal)
    buildRibbonWall(womenHeights, 1.0, 0x0d9488, 0.45);

    const interactiveMeshes = [];
    const labelBindings = [];

    data.forEach((d, idx) => {
      const x = -span / 2 + idx * spacing;
      const yMen = menHeights[idx];
      const yWomen = womenHeights[idx];

      // Glowing gap bridge connecting Men's wave to Women's wave
      const bridgeGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, yMen, -1.0),
        new THREE.Vector3(x, yWomen, 1.0)
      ]);
      root.add(new THREE.Line(bridgeGeo, new THREE.LineBasicMaterial({ color: 0x181513, transparent: true, opacity: 0.38 })));

      // Node markers on both ridges
      const nodeM = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 20, 20),
        new THREE.MeshStandardMaterial({ color: 0x7c3aed, emissive: 0x7c3aed, emissiveIntensity: 0.15, roughness: 0.2 })
      );
      nodeM.position.set(x, yMen, -1.0);
      nodeM.userData = { idx, item: d };
      root.add(nodeM);
      interactiveMeshes.push(nodeM);

      const nodeW = new THREE.Mesh(
        new THREE.SphereGeometry(0.26, 20, 20),
        new THREE.MeshStandardMaterial({ color: 0x0d9488, emissive: 0x0d9488, emissiveIntensity: 0.18, roughness: 0.2 })
      );
      nodeW.position.set(x, yWomen, 1.0);
      nodeW.userData = { idx, item: d };
      root.add(nodeW);
      interactiveMeshes.push(nodeW);

      const shortCountry = d.country === 'United Kingdom' ? 'UK' : d.country === 'United States' ? 'USA' : d.country === 'South Africa' ? 'S. Africa' : d.country;
      const labelEl = document.createElement('button');
      labelEl.type = 'button';
      labelEl.className = 'chart3d-pin-label';
      labelEl.innerHTML = `<span class="pin-name">${shortCountry}</span><span class="pin-vals"><em class="v-teal">${d.femaleSafe}% W</em> vs <em class="v-purple">${d.maleSafe}% M</em></span>`;
      labelEl.addEventListener('mouseenter', () => highlightIndex(idx));
      labelEl.addEventListener('click', () => highlightIndex(idx));
      labelEl.addEventListener('mouseleave', () => highlightIndex(-1));
      stage.labelLayer.appendChild(labelEl);

      const anchor = new THREE.Vector3(x, yMen + 0.85, -0.3);
      labelBindings.push({ anchor, el: labelEl, idx });
    });

    let activeIdx = -1;
    function highlightIndex(idx) {
      activeIdx = idx;
      labelBindings.forEach((b) => b.el.classList.toggle('is-active', b.idx === idx));
      if (idx === -1) {
        if (hudTitle) hudTitle.textContent = 'Drag to orbit 3D safety waves • Hover any country';
        if (hudDetail) hudDetail.textContent = 'Front Teal wave: Women feeling safe after dark  •  Back Purple wave: Men feeling safe';
      } else {
        const d = data[idx];
        const gap = d.maleSafe - d.femaleSafe;
        if (hudTitle) hudTitle.textContent = `${d.country} — ${gap} percentage-point safety gap`;
        if (hudDetail) hudDetail.textContent = `Women: ${d.femaleSafe}% feel safe  •  Men: ${d.maleSafe}% feel safe`;
      }
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    stage.renderer.domElement.addEventListener('mousemove', (e) => {
      const rect = stage.renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, stage.camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      highlightIndex(hits.length > 0 ? hits[0].object.userData.idx : -1);
      stage.renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    }, { passive: true });
    stage.renderer.domElement.addEventListener('mouseleave', () => highlightIndex(-1), { passive: true });

    let isVisible = false;
    observeVisibility(stage.container, (vis) => { isVisible = vis; });

    function animate() {
      requestAnimationFrame(animate);
      if (!isVisible) return;

      interactiveMeshes.forEach((node) => {
        const isAct = node.userData.idx === activeIdx;
        const s = isAct ? 1.45 : 1.0;
        node.scale.x += (s - node.scale.x) * 0.16;
        node.scale.y += (s - node.scale.y) * 0.16;
        node.scale.z += (s - node.scale.z) * 0.16;
        node.material.emissiveIntensity += ((isAct ? 0.55 : 0.16) - node.material.emissiveIntensity) * 0.16;
      });

      if (stage.controls) stage.controls.update();
      stage.renderer.render(stage.scene, stage.camera);
      labelBindings.forEach((b) => stage.projectLabel(b.anchor, b.el));
    }
    animate();
    highlightIndex(-1);
  }

  function init() {
    if (typeof THREE === 'undefined' || !window.DataService) return;
    initViolenceRadial3D();
    initPayGapConstellation3D();
  }

  return { init };
})();

if (typeof window !== 'undefined') {
  window.Charts3D = Charts3D;
}
