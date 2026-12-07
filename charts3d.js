/**
 * charts3d.js
 * Three.js Interactive 3D Data Sculptures for Equal Ground.
 * Replaces flat 2D bar charts with tactile, orbitable 3D architectural bar charts
 * styled in Survivor Teal (#0d9488) and Hydrangea Purple (#7c3aed) on warm ivory.
 * Features:
 * - Staggered scroll-triggered 3D pillar growth animation
 * - Smooth OrbitControls 3D rotation (zoom disabled to preserve page scrolling)
 * - Raycast hover spotlight + live frosted HUD telemetry readout
 * - Crisp high-DPI CanvasTexture labels along base and elevation axis
 * - Viewport IntersectionObserver pause/resume for 60fps efficiency
 */

const Charts3D = (function () {
  'use strict';

  const instances = [];

  function createTextTexture(text, opts = {}) {
    const {
      width = 256,
      height = 64,
      font = '700 24px "Plus Jakarta Sans", sans-serif',
      color = '#181513',
      align = 'center'
    } = opts;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, width, height);

    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    const x = align === 'left' ? 8 : align === 'right' ? width - 8 : width / 2;
    ctx.fillText(text, x, height / 2);

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    tex.minFilter = THREE.LinearFilter;
    return tex;
  }

  function create3DBarChart(config) {
    const container = document.getElementById(config.containerId);
    if (!container || typeof THREE === 'undefined') return null;

    const hudTitle = document.getElementById(config.hudTitleId);
    const hudDetail = document.getElementById(config.hudDetailId);
    const resetBtn = document.getElementById(config.resetBtnId);

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 420;

    // 1. Renderer with graceful WebGL fallback
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
      container.innerHTML = `
        <div class="chart3d-fallback">
          <p>3D chart view is unavailable on this device (WebGL disabled).</p>
        </div>
      `;
      return null;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding || 3001;
    renderer.toneMapping = THREE.ACESFilmicToneMapping || 4;
    renderer.toneMappingExposure = 1.08;
    renderer.setClearColor(0x000000, 0);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 2. Scene & Camera
    const scene = new THREE.Scene();

    const itemCount = config.items.length;
    const groupSpacing = config.groupSpacing || 2.55;
    const totalSpan = (itemCount - 1) * groupSpacing;
    const maxHeight = 6.8;
    const maxVal = config.maxValue || 100;

    const defaultCamPos = new THREE.Vector3(0, 6.2, Math.max(15.5, totalSpan * 1.08));
    const defaultTarget = new THREE.Vector3(0, 2.3, 0);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 200);
    camera.position.copy(defaultCamPos);

    // 3. OrbitControls (smooth 3D inspection without blocking vertical scroll)
    let controls = null;
    if (typeof THREE.OrbitControls !== 'undefined') {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.target.copy(defaultTarget);
      controls.minPolarAngle = Math.PI * 0.16;
      controls.maxPolarAngle = Math.PI * 0.48;
      controls.minAzimuthAngle = -Math.PI * 0.38;
      controls.maxAzimuthAngle = Math.PI * 0.38;
      controls.update();
    }

    // 4. Warm Editorial Studio Lighting
    const hemi = new THREE.HemisphereLight(0xfffdf8, 0xe8dfd1, 1.05);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
    keyLight.position.set(10, 18, 14);
    scene.add(keyLight);

    const rimTeal = new THREE.DirectionalLight(0x14b8a6, 0.45);
    rimTeal.position.set(-14, 10, -8);
    scene.add(rimTeal);

    const rimPurple = new THREE.DirectionalLight(0x8b5cf6, 0.38);
    rimPurple.position.set(14, 8, -10);
    scene.add(rimPurple);

    // 5. Architectural Warm Ivory Plinth Base
    const chartRoot = new THREE.Group();
    scene.add(chartRoot);

    const plinthWidth = totalSpan + 4.2;
    const plinthDepth = 6.2;
    const plinthGeo = new THREE.BoxGeometry(plinthWidth, 0.28, plinthDepth);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0xf0e9dc,
      roughness: 0.72,
      metalness: 0.04
    });
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.set(0, -0.14, 0.2);
    chartRoot.add(plinth);

    // Subtle hairline top border on plinth
    const edgeGeo = new THREE.EdgesGeometry(plinthGeo);
    const edgeMat = new THREE.LineBasicMaterial({ color: 0xd6cdc0, transparent: true, opacity: 0.85 });
    const plinthEdges = new THREE.LineSegments(edgeGeo, edgeMat);
    plinthEdges.position.copy(plinth.position);
    chartRoot.add(plinthEdges);

    // 6. Back Elevation Reference Rails & Percentage Ticks
    const tickValues = config.ticks || [0, 25, 50, 75, 100];
    const backZ = -2.4;
    tickValues.forEach((val) => {
      const y = (val / maxVal) * maxHeight;
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-plinthWidth / 2 + 0.5, y, backZ),
        new THREE.Vector3(plinthWidth / 2 - 0.5, y, backZ)
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: val === 0 ? 0x9c9286 : 0xd5ccc0,
        transparent: true,
        opacity: val === 0 ? 0.6 : 0.75
      });
      chartRoot.add(new THREE.Line(lineGeo, lineMat));

      if (val > 0) {
        const tickTex = createTextTexture(`${val}%`, {
          width: 128,
          height: 48,
          font: '700 22px "Plus Jakarta Sans", sans-serif',
          color: '#6b645c',
          align: 'right'
        });
        const tickMat = new THREE.MeshBasicMaterial({ map: tickTex, transparent: true, depthWrite: false });
        const tickPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.52), tickMat);
        tickPlane.position.set(-plinthWidth / 2 - 0.15, y, backZ);
        chartRoot.add(tickPlane);
      }
    });

    // 7. Build 3D Paired Data Pillars + Axis Labels
    const bars = [];
    const MatClass = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
    const barW = 0.74;
    const barD = 0.74;

    config.items.forEach((item, idx) => {
      const xBase = -totalSpan / 2 + idx * groupSpacing;

      // Series A Pillar (Back-Left / Primary)
      const hA = Math.max(0.18, (item.valA / maxVal) * maxHeight);
      const geoA = new THREE.BoxGeometry(barW, hA, barD);
      geoA.translate(0, hA / 2, 0);
      const matA = new MatClass({
        color: config.seriesA.color,
        emissive: config.seriesA.color,
        emissiveIntensity: 0.04,
        roughness: 0.28,
        metalness: 0.12,
        ...(THREE.MeshPhysicalMaterial ? { clearcoat: 0.45, clearcoatRoughness: 0.2 } : {})
      });
      const meshA = new THREE.Mesh(geoA, matA);
      meshA.position.set(xBase - 0.42, 0, -0.32);
      meshA.scale.y = 0.001;
      meshA.userData = {
        idx,
        series: 'A',
        label: item.fullLabel || item.label,
        seriesName: config.seriesA.name,
        value: item.valA,
        pairText: `${config.seriesA.shortName}: ${item.valA}%  •  ${config.seriesB.shortName}: ${item.valB}%`,
        note: item.note || '',
        baseEmissive: 0.04,
        targetScaleY: 1.0,
        delay: idx * 0.07
      };
      chartRoot.add(meshA);
      bars.push(meshA);

      // Series B Pillar (Front-Right / Secondary)
      const hB = Math.max(0.18, (item.valB / maxVal) * maxHeight);
      const geoB = new THREE.BoxGeometry(barW, hB, barD);
      geoB.translate(0, hB / 2, 0);
      const matB = new MatClass({
        color: config.seriesB.color,
        emissive: config.seriesB.color,
        emissiveIntensity: 0.04,
        roughness: 0.28,
        metalness: 0.12,
        ...(THREE.MeshPhysicalMaterial ? { clearcoat: 0.45, clearcoatRoughness: 0.2 } : {})
      });
      const meshB = new THREE.Mesh(geoB, matB);
      meshB.position.set(xBase + 0.42, 0, 0.36);
      meshB.scale.y = 0.001;
      meshB.userData = {
        idx,
        series: 'B',
        label: item.fullLabel || item.label,
        seriesName: config.seriesB.name,
        value: item.valB,
        pairText: `${config.seriesA.shortName}: ${item.valA}%  •  ${config.seriesB.shortName}: ${item.valB}%`,
        note: item.note || '',
        baseEmissive: 0.04,
        targetScaleY: 1.0,
        delay: idx * 0.07 + 0.05
      };
      chartRoot.add(meshB);
      bars.push(meshB);

      // Front Category Label Plane
      const labelTex = createTextTexture(item.label, {
        width: 320,
        height: 76,
        font: '700 28px "Plus Jakarta Sans", sans-serif',
        color: '#2c2723',
        align: 'center'
      });
      const labelMat = new THREE.MeshBasicMaterial({ map: labelTex, transparent: true, depthWrite: false });
      const labelPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 0.56), labelMat);
      labelPlane.position.set(xBase, 0.04, 2.25);
      labelPlane.rotation.x = -Math.PI / 2.6;
      chartRoot.add(labelPlane);
    });

    // 8. Raycasting Hover & Click Inspection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-10, -10);
    let hoveredBar = null;
    let isVisible = false;
    let hasAnimatedIn = false;
    let animStartTime = 0;

    function updateHud(bar) {
      if (!hudTitle || !hudDetail) return;
      if (!bar) {
        hudTitle.textContent = config.defaultHudTitle;
        hudDetail.textContent = config.defaultHudDetail;
        return;
      }
      const d = bar.userData;
      hudTitle.textContent = `${d.label} — ${d.seriesName}: ${d.value}%`;
      hudDetail.textContent = d.pairText;
    }

    function onPointerMove(e) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(bars, false);
      const nextBar = hits.length > 0 ? hits[0].object : null;

      if (nextBar !== hoveredBar) {
        hoveredBar = nextBar;
        renderer.domElement.style.cursor = hoveredBar ? 'pointer' : 'grab';
        updateHud(hoveredBar);
      }
    }

    function onPointerLeave() {
      hoveredBar = null;
      renderer.domElement.style.cursor = 'grab';
      updateHud(null);
    }

    renderer.domElement.addEventListener('mousemove', onPointerMove, { passive: true });
    renderer.domElement.addEventListener('mouseleave', onPointerLeave, { passive: true });
    renderer.domElement.addEventListener('click', onPointerMove, { passive: true });

    // Reset Camera View button
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (typeof gsap !== 'undefined') {
          gsap.to(camera.position, {
            x: defaultCamPos.x,
            y: defaultCamPos.y,
            z: defaultCamPos.z,
            duration: 0.9,
            ease: 'power2.out'
          });
          if (controls) {
            gsap.to(controls.target, {
              x: defaultTarget.x,
              y: defaultTarget.y,
              z: defaultTarget.z,
              duration: 0.9,
              ease: 'power2.out'
            });
          }
        } else {
          camera.position.copy(defaultCamPos);
          if (controls) controls.target.copy(defaultTarget);
        }
      });
    }

    // 9. Resize Handler
    function onResize() {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener('resize', onResize, false);

    // 10. Visibility Observer (Triggers rise animation & pauses off-screen rendering)
    if ('IntersectionObserver' in window) {
      const visObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible && !hasAnimatedIn) {
            hasAnimatedIn = true;
            animStartTime = performance.now() * 0.001;
          }
        });
      }, { threshold: 0.12 });
      visObserver.observe(container);
    } else {
      isVisible = true;
      hasAnimatedIn = true;
      animStartTime = performance.now() * 0.001;
    }

    // 11. Render Loop
    function animate() {
      requestAnimationFrame(animate);
      if (!isVisible) return;

      const now = performance.now() * 0.001;

      if (hasAnimatedIn) {
        const elapsed = now - animStartTime;
        bars.forEach((bar) => {
          const t = Math.max(0, Math.min(1, (elapsed - bar.userData.delay) / 0.85));
          const ease = 1 - Math.pow(1 - t, 3);
          const targetY = Math.max(0.001, ease);
          bar.scale.y = targetY;

          const isHovered = bar === hoveredBar;
          const targetXZ = isHovered ? 1.12 : 1.0;
          bar.scale.x += (targetXZ - bar.scale.x) * 0.16;
          bar.scale.z += (targetXZ - bar.scale.z) * 0.16;

          const targetEmissive = isHovered ? 0.34 : bar.userData.baseEmissive;
          bar.material.emissiveIntensity += (targetEmissive - bar.material.emissiveIntensity) * 0.16;
        });
      }

      if (controls) controls.update();
      renderer.render(scene, camera);
    }

    animate();
    updateHud(null);

    return { onResize };
  }

  function init() {
    if (typeof THREE === 'undefined' || !window.DataService) return;

    // 1. 3D Violence Prevalence Sculpture (WHO Regions)
    const violenceRaw = window.DataService.getRegionalViolence();
    const shortRegionNames = {
      'Sub-Saharan Africa': 'Sub-Sah. Africa',
      'South Asia': 'South Asia',
      'Latin America & Caribbean': 'Latin America',
      'Middle East & North Africa': 'MENA',
      'Northern America': 'N. America',
      'Europe & Central Asia': 'Europe & C. Asia',
      'East Asia & Pacific': 'East Asia'
    };

    instances.push(create3DBarChart({
      containerId: 'chart-3d-violence',
      hudTitleId: 'hud-violence-title',
      hudDetailId: 'hud-violence-detail',
      resetBtnId: 'btn-reset-3d-violence',
      maxValue: 45,
      ticks: [0, 15, 30, 45],
      groupSpacing: 2.55,
      defaultHudTitle: 'Hover any 3D pillar to inspect regional rates',
      defaultHudDetail: 'Drag to orbit 3D view  •  Purple: Intimate Partner  •  Teal: Non-Partner Sexual Violence',
      seriesA: { name: 'Intimate Partner Violence', shortName: 'Partner Violence', color: 0x7c3aed },
      seriesB: { name: 'Non-Partner Sexual Violence', shortName: 'Non-Partner', color: 0x0d9488 },
      items: violenceRaw.map((d) => ({
        label: shortRegionNames[d.region] || d.region,
        fullLabel: d.region,
        valA: d.intimatePartnerRate || d.rate,
        valB: d.nonPartnerRate || 8.0
      }))
    }));

    // 2. 3D Wage Disparity & Leadership Sculpture (Key Economies)
    const payRaw = window.DataService.getPayGapComparison();
    const featuredCodes = ['KOR', 'IND', 'JPN', 'ZAF', 'BRA', 'USA', 'GBR', 'SWE'];
    const paySelected = featuredCodes
      .map((code) => payRaw.find((c) => c.code === code))
      .filter(Boolean);

    instances.push(create3DBarChart({
      containerId: 'chart-3d-paygap',
      hudTitleId: 'hud-paygap-title',
      hudDetailId: 'hud-paygap-detail',
      resetBtnId: 'btn-reset-3d-paygap',
      maxValue: 55,
      ticks: [0, 15, 30, 45],
      groupSpacing: 2.35,
      defaultHudTitle: 'Hover any 3D pillar to compare wage gap & leadership',
      defaultHudDetail: 'Drag to orbit 3D view  •  Purple: National Wage Gap  •  Teal: Women in Parliament',
      seriesA: { name: 'National Unadjusted Wage Gap', shortName: 'Wage Gap', color: 0x7c3aed },
      seriesB: { name: 'Women in National Parliament', shortName: 'Parliament', color: 0x0d9488 },
      items: paySelected.map((c) => ({
        label: c.code === 'GBR' ? 'UK' : c.code === 'USA' ? 'USA' : c.code === 'ZAF' ? 'S. Africa' : c.code === 'KOR' ? 'S. Korea' : c.country,
        fullLabel: c.country,
        valA: c.payGap,
        valB: c.parliament
      }))
    }));

    // 3. 3D Night Safety Perception Divide Sculpture
    const safetyRaw = window.DataService.getStreetSafetyData();
    instances.push(create3DBarChart({
      containerId: 'chart-3d-safety',
      hudTitleId: 'hud-safety-title',
      hudDetailId: 'hud-safety-detail',
      resetBtnId: 'btn-reset-3d-safety',
      maxValue: 100,
      ticks: [0, 25, 50, 75, 100],
      groupSpacing: 2.35,
      defaultHudTitle: 'Hover any 3D pillar to inspect the evening safety divide',
      defaultHudDetail: 'Drag to orbit 3D view  •  Teal: Women Feeling Safe  •  Purple: Men Feeling Safe',
      seriesA: { name: 'Women Feeling Safe After Dark', shortName: 'Women', color: 0x0d9488 },
      seriesB: { name: 'Men Feeling Safe After Dark', shortName: 'Men', color: 0x7c3aed },
      items: safetyRaw.map((d) => ({
        label: d.country === 'United Kingdom' ? 'UK' : d.country === 'United States' ? 'USA' : d.country === 'South Africa' ? 'S. Africa' : d.country,
        fullLabel: d.country,
        valA: d.femaleSafe,
        valB: d.maleSafe
      }))
    }));
  }

  return { init };
})();

if (typeof window !== 'undefined') {
  window.Charts3D = Charts3D;
}
