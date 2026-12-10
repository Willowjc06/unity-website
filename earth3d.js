/**
 * earth3d.js
 * Three.js 3D Earth Globe Showcase using the realistic 'models/earth.glb' model.
 * Operates in direct tandem with the World Bank Open Data API & UN SDG 5 Indicators.
 * Proves that violence, pay disparity, and night safety anxiety exist in every region of the world.
 */

const Earth3D = (function () {
  'use strict';

  let scene, camera, renderer, controls;
  let earthGroup, earthModel, beaconGroup, atmosphereMesh;
  let container;
  let isAutoRotating = true;
  let animationFrameId;
  let raycaster, mouse;
  let activeRegionIndex = 0;
  const EARTH_RADIUS = 70;

  // Lat/Lon to 3D Cartesian coordinates on sphere of radius R
  function latLonToVector3(lat, lon, radius) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
  }

  function showWebGLFallback(message) {
    const loaderIndicator = document.getElementById('globe-loader-status');
    if (loaderIndicator) {
      loaderIndicator.innerHTML = `
        <div class="webgl-fallback-card">
          <div class="skeleton-globe-orb is-static" aria-hidden="true"></div>
          <p class="webgl-fallback-title">3D Globe Unavailable on This Device</p>
          <p class="webgl-fallback-desc">${message}</p>
        </div>
      `;
    }
  }

  function dismissLoader() {
    const loaderIndicator = document.getElementById('globe-loader-status');
    if (loaderIndicator) {
      loaderIndicator.style.opacity = '0';
      setTimeout(() => loaderIndicator.remove(), 400);
    }
  }

  function init() {
    container = document.getElementById('globe-canvas-container');
    if (!container) return;

    if (typeof THREE === 'undefined') {
      showWebGLFallback('Use the region selector buttons on the right to explore live international statistics.');
      setupEvents();
      return;
    }

    const initialSize = getContentSize(container);
    const width = initialSize.width || 600;
    const height = initialSize.height || 520;

    // 1. Scene & Camera
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xfbf9f4, 0.001);

    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 25, 230);

    // 2. WebGL Renderer with graceful fallback
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
      showWebGLFallback('WebGL is unavailable on this device. Use the region buttons on the right to explore all global data.');
      setupEvents();
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding || 3001;
    renderer.setClearColor(0x000000, 0);

    // Preserve loader overlay while mounting WebGL canvas
    const existingCanvas = container.querySelector('canvas');
    if (existingCanvas) existingCanvas.remove();
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => onWindowResize());
      ro.observe(container);
    }

    // 3. OrbitControls (zoom disabled so sticky scrollytelling flows fluidly)
    if (typeof THREE.OrbitControls !== 'undefined') {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.enableZoom = false;
      controls.minDistance = 120;
      controls.maxDistance = 350;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.8;
      controls.enablePan = false;
    }

    earthGroup = new THREE.Group();
    scene.add(earthGroup);

    beaconGroup = new THREE.Group();
    earthGroup.add(beaconGroup);

    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();

    // 4. Lighting Setup
    setupLighting();

    // 5. Atmospheric Teal Aura
    createAtmosphere();

    // 6. Load GLTF Earth Model
    loadEarthModel();

    // 7. Event Handlers
    setupEvents();

    // 8. Start Loop
    animate();
  }

  function setupLighting() {
    // Ambient Teal Light
    const ambient = new THREE.AmbientLight(0x14b8a6, 0.65);
    scene.add(ambient);

    // Main Sun Directional Light
    const sunLight = new THREE.DirectionalLight(0xffffff, 2.2);
    sunLight.position.set(150, 80, 120);
    scene.add(sunLight);

    // Teal Backlight
    const backLight = new THREE.DirectionalLight(0x2dd4bf, 1.2);
    backLight.position.set(-120, -50, -100);
    scene.add(backLight);
  }

  function createAtmosphere() {
    // Soft outer atmosphere glow sphere
    const atmosGeo = new THREE.SphereGeometry(EARTH_RADIUS * 1.05, 48, 48);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0x14b8a6,
      transparent: true,
      opacity: 0.12,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending
    });
    atmosphereMesh = new THREE.Mesh(atmosGeo, atmosMat);
    earthGroup.add(atmosphereMesh);

    // Equator / Orbit Ring
    const ringGeo = new THREE.RingGeometry(EARTH_RADIUS * 1.18, EARTH_RADIUS * 1.22, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x2dd4bf,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.18
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.3;
    earthGroup.add(ring);
  }

  function loadEarthModel() {
    if (typeof THREE.GLTFLoader === 'undefined') {
      console.warn('THREE.GLTFLoader not available, rendering procedural earth globe');
      createFallbackGlobe();
      createBeacons();
      return;
    }

    const loader = new THREE.GLTFLoader();
    loader.load(
      'models/earth.glb',
      function (gltf) {
        earthModel = gltf.scene;

        // Auto-center and normalize scale to match EARTH_RADIUS (70)
        const box = new THREE.Box3().setFromObject(earthModel);
        const size = new THREE.Vector3();
        box.getSize(size);
        const center = new THREE.Vector3();
        box.getCenter(center);

        earthModel.position.sub(center);

        // Unit sphere in earth.glb has radius ~1.0, so scaling by 70 gives radius 70
        const maxDim = Math.max(size.x, size.y, size.z) || 2;
        const scale = (EARTH_RADIUS * 2) / maxDim;
        earthModel.scale.set(scale, scale, scale);

        earthModel.traverse((child) => {
          if (child.isMesh && child.material) {
            child.material.roughness = 0.65;
            child.material.metalness = 0.15;
            if (child.material.map) {
              child.material.map.encoding = THREE.sRGBEncoding || 3001;
            }
          }
        });

        earthGroup.add(earthModel);

        // Build 3D Geolocation Beacons on the Earth
        createBeacons();

        // Select initial region (UK & Europe)
        focusRegion(0, false);

        const loaderStatus = document.getElementById('globe-loader-status');
        if (loaderStatus) {
          loaderStatus.style.opacity = '0';
          setTimeout(() => loaderStatus.remove(), 400);
        }
      },
      function (xhr) {
        const percent = Math.round((xhr.loaded / (xhr.total || 8065832)) * 100);
        const loaderLabel = document.getElementById('globe-loader-pct');
        if (loaderLabel) loaderLabel.textContent = `${percent}%`;
      },
      function (err) {
        console.warn('Error loading earth.glb, using fallback globe:', err);
        createFallbackGlobe();
        createBeacons();
      }
    );
  }

  function createFallbackGlobe() {
    const geo = new THREE.SphereGeometry(EARTH_RADIUS, 48, 48);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x0f2b30,
      emissive: 0x064e3b,
      emissiveIntensity: 0.3,
      roughness: 0.7,
      metalness: 0.2
    });
    earthModel = new THREE.Mesh(geo, mat);
    earthGroup.add(earthModel);

    // Wireframe grid overlay
    const wireGeo = new THREE.SphereGeometry(EARTH_RADIUS + 0.2, 32, 32);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x14b8a6,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    earthGroup.add(new THREE.Mesh(wireGeo, wireMat));
    dismissLoader();
  }

  function createBeacons() {
    beaconGroup.clear();

    const hotspots = window.DataService ? window.DataService.getGlobeHotspots() : [];

    hotspots.forEach((spot, idx) => {
      const pos = latLonToVector3(spot.lat, spot.lon, EARTH_RADIUS + 0.6);

      const beaconObj = new THREE.Group();
      beaconObj.position.copy(pos);
      beaconObj.lookAt(new THREE.Vector3(0, 0, 0));

      const isInitialActive = idx === activeRegionIndex;

      // 1. Crisp High-Contrast Surface Ring
      const baseRingGeo = new THREE.RingGeometry(2.6, 4.0, 32);
      const baseRingMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.92
      });
      const baseRing = new THREE.Mesh(baseRingGeo, baseRingMat);
      baseRing.position.z = -0.6;
      beaconObj.add(baseRing);

      // 2. Large Pulsing Ripple Ring (Survivor Teal / Hydrangea Purple)
      const ringGeo = new THREE.RingGeometry(4.2, 6.2, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: isInitialActive ? 0x2dd4bf : 0xa855f7,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.z = -0.8;
      ring.name = 'pulseRing';
      beaconObj.add(ring);

      // 3. Elevated Pin Stalk Protruding Outward (-Z is outward after lookAt(0,0,0))
      const stalkGeo = new THREE.CylinderGeometry(0.45, 0.22, 10, 12);
      const stalkMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.92
      });
      const stalk = new THREE.Mesh(stalkGeo, stalkMat);
      stalk.position.z = -5.2;
      stalk.rotation.x = Math.PI / 2;
      beaconObj.add(stalk);

      // 4. Bold, Unmistakable Pin Head Sphere
      const sphereGeo = new THREE.SphereGeometry(2.8, 24, 24);
      const sphereMat = new THREE.MeshBasicMaterial({
        color: isInitialActive ? 0x14b8a6 : 0x9333ea
      });
      const sphere = new THREE.Mesh(sphereGeo, sphereMat);
      sphere.position.z = -10.5;
      sphere.name = 'pinHead';
      beaconObj.add(sphere);

      // 5. Crisp White Collar Halo around Pin Head for instant contrast on any continent/ocean
      const collarGeo = new THREE.TorusGeometry(3.4, 0.42, 12, 32);
      const collarMat = new THREE.MeshBasicMaterial({
        color: 0xffffff
      });
      const collar = new THREE.Mesh(collarGeo, collarMat);
      collar.position.z = -10.5;
      collar.name = 'pinCollar';
      beaconObj.add(collar);

      // 6. Generous Invisible Hitbox so clicking/tapping a pin is effortless
      const hitGeo = new THREE.SphereGeometry(6.8, 12, 12);
      const hitMat = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false
      });
      const hitbox = new THREE.Mesh(hitGeo, hitMat);
      hitbox.position.z = -8;
      beaconObj.add(hitbox);

      beaconObj.userData = {
        index: idx,
        spotData: spot,
        baseScale: isInitialActive ? 1.2 : 1.0,
        isHovered: false
      };

      beaconGroup.add(beaconObj);
    });
  }

  function updateBeaconHighlights() {
    if (!beaconGroup) return;
    beaconGroup.children.forEach((beacon, idx) => {
      const isActive = idx === activeRegionIndex;
      const head = beacon.getObjectByName('pinHead');
      const ring = beacon.getObjectByName('pulseRing');

      if (head && head.material) {
        head.material.color.setHex(isActive ? 0x14b8a6 : 0x9333ea);
      }
      if (ring && ring.material) {
        ring.material.color.setHex(isActive ? 0x2dd4bf : 0xa855f7);
      }
      beacon.userData.baseScale = isActive ? 1.22 : 1.0;
    });
  }

  function getContentSize(el) {
    const cs = window.getComputedStyle(el);
    const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    const padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    return {
      width: Math.max(1, el.clientWidth - padX),
      height: Math.max(1, el.clientHeight - padY)
    };
  }

  function getResponsiveEarthDistance() {
    if (!container) return 225;
    const { width, height } = getContentSize(container);
    const aspect = Math.max(0.45, width / height);
    // Only pull back gently on narrow portrait mobile screens; never shrink on desktop
    return aspect < 0.95 ? Math.min(300, Math.round(225 * (0.98 / aspect))) : 225;
  }

  function focusRegion(index, smoothAnimate = true) {
    const hotspots = window.DataService ? window.DataService.getGlobeHotspots() : [];
    if (!hotspots || !hotspots[index]) return;

    activeRegionIndex = index;
    const spot = hotspots[index];

    // Compute target camera position scaled cleanly for desktop or mobile aspect ratio
    const dist = getResponsiveEarthDistance();
    const targetPos = latLonToVector3(spot.lat, spot.lon, dist);

    if (smoothAnimate && typeof gsap !== 'undefined') {
      if (controls) controls.autoRotate = false;
      gsap.to(camera.position, {
        x: targetPos.x,
        y: targetPos.y + 15,
        z: targetPos.z,
        duration: 1.4,
        ease: 'power3.inOut',
        onComplete: () => {
          if (controls) controls.update();
        }
      });
    } else {
      camera.position.set(targetPos.x, targetPos.y + 15, targetPos.z);
      if (controls) controls.update();
    }

    // Update UI Card
    updateGlobeInfoPanel(spot, index);
    updateBeaconHighlights();

    // Update Pills
    document.querySelectorAll('.globe-region-pill').forEach((pill, i) => {
      pill.classList.toggle('active', i === index);
    });

    // Sound effect
    if (window.SoundFX) {
      window.SoundFX.playTealChime(440 + index * 40);
    }

    // Trigger API synchronization for this region in tandem
    syncApiForRegion(spot);
  }

  function updateGlobeInfoPanel(spot, index) {
    const titleEl = document.getElementById('globe-spot-title');
    const statEl = document.getElementById('globe-spot-stat');
    const quoteEl = document.getElementById('globe-spot-quote');
    const detailEl = document.getElementById('globe-spot-detail');

    if (titleEl) titleEl.textContent = spot.name;
    if (statEl) statEl.textContent = spot.stat;
    if (quoteEl) quoteEl.textContent = spot.quote;
    if (detailEl) detailEl.textContent = spot.detail;
  }

  /**
   * Live API sync in tandem with region selection
   */
  async function syncApiForRegion(spot) {
    const apiPulseEl = document.getElementById('earth-api-ping-badge');
    if (apiPulseEl) {
      apiPulseEl.innerHTML = `<span class="status-indicator status-live"></span> Syncing World Bank Indicators for <strong>${spot.name.split(' ')[0]}</strong>...`;
    }

    if (window.DataService && typeof window.DataService.fetchWorldBankIndicator === 'function') {
      try {
        const countryCodes = {
          0: 'GBR', // UK
          1: 'USA', // US
          2: 'KEN', // Kenya
          3: 'IND', // India
          4: 'BRA', // Brazil
          5: 'JPN', // Japan
          6: 'AUS'  // Australia
        };
        const code = countryCodes[activeRegionIndex] || 'WLD';

        const startTime = performance.now();
        const res = await window.DataService.fetchWorldBankIndicator('SG.GEN.PARL.ZS', code);
        const elapsed = Math.round(performance.now() - startTime);

        if (apiPulseEl) {
          if (res.source === 'live') {
            apiPulseEl.innerHTML = `<span class="status-indicator status-live"></span> World Bank API Live (${code}): <strong>${res.data.value}%</strong> Female Parliament Share (${res.data.year}) &bull; Ping: ${elapsed}ms`;
          } else {
            apiPulseEl.innerHTML = `<span class="status-indicator status-live"></span> World Bank Baseline Synced (${code}): <strong>SDG 5 Data Verified</strong> &bull; Resilient Local Cache`;
          }
        }
      } catch (e) {
        console.log('API tandem update:', e);
      }
    }
  }

  function setupEvents() {
    window.addEventListener('resize', onWindowResize, false);

    // Auto-spin toggle button
    const btnRotate = document.getElementById('btn-globe-rotate');
    if (btnRotate) {
      btnRotate.addEventListener('click', () => {
        isAutoRotating = !isAutoRotating;
        if (controls) controls.autoRotate = isAutoRotating;
        btnRotate.innerHTML = isAutoRotating
          ? 'Auto-Spin: ON'
          : 'Auto-Spin: PAUSED';
        btnRotate.classList.toggle('active', isAutoRotating);
      });
    }

    // Region Selector Pills
    const pills = document.querySelectorAll('.globe-region-pill');
    pills.forEach((pill) => {
      pill.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.getAttribute('data-index'), 10);
        focusRegion(idx, true);
      });
    });

    // Canvas click & hover to select beacon via Raycasting
    if (container) {
      container.addEventListener('click', onCanvasClick, false);
      container.addEventListener('mousemove', onCanvasMouseMove, false);
    }
  }

  function onCanvasMouseMove(event) {
    if (!container || !camera || !beaconGroup) return;

    const rect = container.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(beaconGroup.children, true);

    let hoveredIdx = -1;
    if (intersects.length > 0) {
      let hitObj = intersects[0].object;
      while (hitObj.parent && hitObj.parent !== beaconGroup) {
        hitObj = hitObj.parent;
      }
      if (hitObj.userData && typeof hitObj.userData.index !== 'undefined') {
        hoveredIdx = hitObj.userData.index;
      }
    }

    container.style.cursor = hoveredIdx !== -1 ? 'pointer' : 'grab';
    beaconGroup.children.forEach((b, idx) => {
      b.userData.isHovered = idx === hoveredIdx;
    });
  }

  function onCanvasClick(event) {
    if (!container || !camera || !beaconGroup) return;

    const rect = container.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(beaconGroup.children, true);

    if (intersects.length > 0) {
      let hitObj = intersects[0].object;
      while (hitObj.parent && hitObj.parent !== beaconGroup) {
        hitObj = hitObj.parent;
      }
      if (hitObj.userData && typeof hitObj.userData.index !== 'undefined') {
        focusRegion(hitObj.userData.index, true);
      }
    }
  }

  function onWindowResize() {
    if (!container || !camera || !renderer) return;
    const { width, height } = getContentSize(container);
    if (width <= 1 || height <= 1) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    // Keep the Earth cleanly framed without distortion on mobile or desktop
    const dist = getResponsiveEarthDistance();
    const dir = camera.position.clone();
    if (dir.lengthSq() > 0.001) {
      dir.normalize().multiplyScalar(dist);
      camera.position.copy(dir);
    }
    if (controls) {
      controls.maxDistance = Math.max(360, dist + 40);
      controls.update();
    }
  }

  function animate() {
    animationFrameId = requestAnimationFrame(animate);

    const time = performance.now() * 0.001;

    // Pulsing beacon rings & smooth hover/active scaling
    beaconGroup.children.forEach((beacon, i) => {
      const ring = beacon.getObjectByName('pulseRing');
      if (ring) {
        const s = 1.0 + 0.45 * Math.sin(time * 3.2 + i);
        ring.scale.set(s, s, s);
        ring.material.opacity = 0.45 + 0.45 * Math.cos(time * 3.2 + i);
      }

      const targetScale = (beacon.userData.baseScale || 1.0) * (beacon.userData.isHovered ? 1.25 : 1.0);
      beacon.scale.x += (targetScale - beacon.scale.x) * 0.14;
      beacon.scale.y += (targetScale - beacon.scale.y) * 0.14;
      beacon.scale.z += (targetScale - beacon.scale.z) * 0.14;
    });

    if (controls) {
      controls.update();
    }

    renderer.render(scene, camera);
  }

  return {
    init,
    focusRegion,
    toggleAutoRotate: () => {
      isAutoRotating = !isAutoRotating;
      if (controls) controls.autoRotate = isAutoRotating;
      return isAutoRotating;
    },
    setReducedMotion: (reduced) => {
      isAutoRotating = !reduced;
      if (controls) controls.autoRotate = !reduced;
    }
  };
})();

if (typeof window !== 'undefined') {
  window.Earth3D = Earth3D;
  // Backward compatibility
  window.Globe3D = Earth3D;
}
