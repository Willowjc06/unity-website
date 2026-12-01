/**
 * phone3d.js
 * Three.js 3D Mobile Phone Showcase using 'models/phone.glb'.
 * Features studio-lit brushed titanium materials, a clean obsidian glass display
 * with subtle ambient state sheen (no cluttered screen graphics), and interactive
 * helpline dialing with tactile animation and audio feedback.
 */

const Phone3D = (function () {
  'use strict';

  let scene, camera, renderer, controls;
  let phoneGroup, phoneModel, screenMaterial;
  let container;
  let animationFrameId;
  let dialTimeoutId = null;
  let phoneState = 'idle'; // 'idle', 'dialing', 'connected'
  let activeHelpline = {
    id: 'uk-refuge',
    title: 'UK National Domestic Abuse Helpline',
    org: 'Refuge (Freephone 24/7)',
    number: '0808 2000 247',
    region: 'United Kingdom',
    tel: '08082000247',
    desc: 'Free, confidential, trauma-informed support available 24 hours a day.'
  };

  const HELPLINES = [
    {
      id: 'uk-refuge',
      title: 'UK National Domestic Abuse Helpline',
      org: 'Refuge (Freephone 24/7)',
      number: '0808 2000 247',
      region: 'United Kingdom',
      tel: '08082000247',
      desc: 'Free, confidential, trauma-informed support for women and children.'
    },
    {
      id: 'us-rainn',
      title: 'US National Sexual Assault Hotline',
      org: 'RAINN (Free 24/7)',
      number: '1-800-656-4673',
      region: 'United States',
      tel: '18006564673',
      desc: 'Connect with a trained survivor support specialist instantly.'
    },
    {
      id: 'us-dv',
      title: 'US National Domestic Violence Hotline',
      org: 'The Hotline (24/7)',
      number: '1-800-799-7233',
      region: 'United States',
      tel: '18007997233',
      desc: 'Confidential crisis intervention, safety planning, and local shelter referrals.'
    },
    {
      id: 'global-999',
      title: 'Direct Emergency Services',
      org: 'Immediate Police / Medical Response',
      number: '999 / 911 / 112',
      region: 'Global Emergency',
      tel: '999',
      desc: 'If you or someone else is in immediate physical danger, call emergency services directly.'
    },
    {
      id: 'silent-55',
      title: 'Silent Solution Protocol',
      org: 'UK Police Silent Emergency',
      number: 'Dial 999, then press 55',
      region: 'UK Emergency Protocol',
      tel: '999',
      desc: 'If speaking puts you in danger, cough or tap the handset, then press 55 when prompted.'
    },
    {
      id: 'text-shout',
      title: 'Crisis Text Line',
      org: 'SHOUT / Crisis Text Line',
      number: 'Text SHOUT to 85258',
      region: 'UK & US (Silent Text)',
      tel: 'sms:85258',
      desc: 'Discreet 24/7 text support if you cannot speak safely aloud.'
    }
  ];

  function init() {
    container = document.getElementById('phone-canvas-container');
    if (!container || typeof THREE === 'undefined') {
      console.warn('phone-canvas-container or THREE not found.');
      return;
    }

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 360;

    // 1. Scene & Camera
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 1000);
    camera.position.set(0, 0.8, 23);

    // 2. WebGL Renderer with Studio Tone Mapping
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding || 3001;
    renderer.toneMapping = THREE.ACESFilmicToneMapping || 4;
    renderer.toneMappingExposure = 1.18;
    renderer.setClearColor(0x000000, 0);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 3. Procedural Studio Environment for crisp glass & titanium reflections
    setupStudioEnvironment();

    // 4. OrbitControls (smooth 360 drag without hijacking vertical page scroll)
    if (typeof THREE.OrbitControls !== 'undefined') {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.autoRotate = false;
      controls.minPolarAngle = Math.PI * 0.25;
      controls.maxPolarAngle = Math.PI * 0.75;
    }

    phoneGroup = new THREE.Group();
    scene.add(phoneGroup);

    // 5. Editorial Studio Lighting
    setupLighting();

    // 6. Soft Grounded Contact Shadow
    createContactShadow();

    // 7. Load GLTF Phone Model
    loadPhoneModel();

    // 8. Setup UI Handlers
    setupUIHandlers();

    // 9. Start Loop
    animate();
  }

  function setupStudioEnvironment() {
    if (typeof THREE.PMREMGenerator === 'undefined') return;
    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0xf6f1e7);

      // Overhead warm studio softbox
      const topPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(24, 24),
        new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
      );
      topPanel.position.set(0, 12, 4);
      topPanel.rotation.x = Math.PI / 2;
      envScene.add(topPanel);

      // Subtle Survivor Teal left studio reflector
      const leftPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(16, 18),
        new THREE.MeshBasicMaterial({ color: 0x5eead4, side: THREE.DoubleSide })
      );
      leftPanel.position.set(-14, 2, 4);
      leftPanel.rotation.y = Math.PI / 2;
      envScene.add(leftPanel);

      // Subtle Hydrangea Violet right studio reflector
      const rightPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(16, 18),
        new THREE.MeshBasicMaterial({ color: 0xc4b5fd, side: THREE.DoubleSide })
      );
      rightPanel.position.set(14, 2, 4);
      rightPanel.rotation.y = -Math.PI / 2;
      envScene.add(rightPanel);

      // Crisp front-top specular highlight strip for the glass face
      const stripPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(20, 4),
        new THREE.MeshBasicMaterial({ color: 0xfffaf0, side: THREE.DoubleSide })
      );
      stripPanel.position.set(3, 8, 14);
      stripPanel.lookAt(0, 0, 0);
      envScene.add(stripPanel);

      const envRT = pmrem.fromScene(envScene, 0.04);
      scene.environment = envRT.texture;
      pmrem.dispose();
    } catch (e) {
      // Fallback gracefully to direct lights if PMREM fails
    }
  }

  function setupLighting() {
    // Warm cream ambient hemisphere fill
    const hemi = new THREE.HemisphereLight(0xfffaf2, 0xe7dfd2, 1.15);
    scene.add(hemi);

    // Clean Studio Key Light
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(10, 16, 16);
    scene.add(key);

    // Soft Survivor Teal Edge Rim
    const rim = new THREE.DirectionalLight(0x14b8a6, 0.95);
    rim.position.set(-12, 6, -8);
    scene.add(rim);

    // Soft Hydrangea Violet Fill
    const fill = new THREE.DirectionalLight(0x8b5cf6, 0.7);
    fill.position.set(10, -8, -6);
    scene.add(fill);
  }

  function createContactShadow() {
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const ctx = shadowCanvas.getContext('2d');

    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 118);
    grad.addColorStop(0, 'rgba(24, 21, 19, 0.22)');
    grad.addColorStop(0.5, 'rgba(24, 21, 19, 0.08)');
    grad.addColorStop(1, 'rgba(24, 21, 19, 0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.PlaneGeometry(11, 11);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false
    });

    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -7.2;
    scene.add(shadowMesh);
  }

  function createScreenMaterial() {
    const MatClass = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
    const opts = {
      color: 0x0e1217,
      emissive: new THREE.Color(0x0d9488),
      emissiveIntensity: 0.0,
      roughness: 0.06,
      metalness: 0.14
    };
    if (THREE.MeshPhysicalMaterial) {
      opts.clearcoat = 1.0;
      opts.clearcoatRoughness = 0.05;
      opts.reflectivity = 0.9;
    }
    screenMaterial = new MatClass(opts);
    return screenMaterial;
  }

  function loadPhoneModel() {
    if (typeof THREE.GLTFLoader === 'undefined') {
      console.warn('THREE.GLTFLoader not available, creating procedural phone model');
      createFallbackPhone();
      return;
    }

    const loader = new THREE.GLTFLoader();
    loader.load(
      'models/phone.glb',
      function (gltf) {
        phoneModel = gltf.scene;

        // Auto-center and normalize size
        const box = new THREE.Box3().setFromObject(phoneModel);
        const size = new THREE.Vector3();
        box.getSize(size);
        const center = new THREE.Vector3();
        box.getCenter(center);

        phoneModel.position.x = -center.x;
        phoneModel.position.y = -center.y;
        phoneModel.position.z = -center.z;

        // Compact, balanced scale inside container
        const maxDim = Math.max(size.x, size.y, size.z) || 60;
        const scale = 12.6 / maxDim;
        phoneGroup.scale.set(scale, scale, scale);

        const MatPhysical = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;

        const caseMat = new MatPhysical({
          color: 0x2b2833, // Satin deep plum-graphite titanium
          roughness: 0.28,
          metalness: 0.52,
          ...(THREE.MeshPhysicalMaterial ? { clearcoat: 0.25, clearcoatRoughness: 0.35 } : {})
        });

        const cleanScreenMat = createScreenMaterial();

        const lensMat = new MatPhysical({
          color: 0x070a10,
          roughness: 0.04,
          metalness: 0.45,
          ...(THREE.MeshPhysicalMaterial ? { clearcoat: 1.0, clearcoatRoughness: 0.04 } : {})
        });

        const buttonMat = new THREE.MeshStandardMaterial({
          color: 0x868191, // Brushed satin titanium accent
          roughness: 0.26,
          metalness: 0.65
        });

        const flashMat = new THREE.MeshStandardMaterial({
          color: 0xfef3c7,
          emissive: 0xfef3c7,
          emissiveIntensity: 0.14,
          roughness: 0.22,
          metalness: 0.05
        });

        // Apply tailored PBR materials per exact mesh part
        phoneModel.traverse((child) => {
          if (!child.isMesh) return;
          const meshName = child.name || '';
          const matName = (child.material && child.material.name) || '';

          if (meshName.includes('Camera_1') || meshName.includes('Camera_2') || meshName.includes('Camera_Front')) {
            child.material = lensMat;
          } else if (meshName.includes('Camera_Light') || matName.includes('Camera_Light')) {
            child.material = flashMat;
          } else if (meshName.includes('PhoneFace') || matName.includes('PhoneFace')) {
            child.material = cleanScreenMat;
          } else if (meshName.includes('Button') || matName.includes('PhoneButton')) {
            child.material = buttonMat;
          } else {
            child.material = caseMat;
          }
        });

        phoneGroup.add(phoneModel);

        // Refined editorial three-quarter angle
        phoneGroup.rotation.x = -0.1;
        phoneGroup.rotation.y = -0.35;

        const loaderStatus = document.getElementById('phone-loader-status');
        if (loaderStatus) {
          loaderStatus.style.opacity = '0';
          setTimeout(() => loaderStatus.remove(), 400);
        }
      },
      function (xhr) {
        const percent = Math.round((xhr.loaded / (xhr.total || 86184)) * 100);
        const loaderLabel = document.getElementById('phone-loader-pct');
        if (loaderLabel) loaderLabel.textContent = `${percent}%`;
      },
      function (err) {
        console.warn('Error loading phone.glb, using fallback phone model:', err);
        createFallbackPhone();
      }
    );
  }

  function createFallbackPhone() {
    const group = new THREE.Group();

    const bodyGeo = new THREE.BoxGeometry(6.2, 12.6, 0.65);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x2b2833,
      roughness: 0.28,
      metalness: 0.52
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    group.add(body);

    const screenGeo = new THREE.PlaneGeometry(5.6, 11.8);
    const screen = new THREE.Mesh(screenGeo, createScreenMaterial());
    screen.position.z = 0.34;
    group.add(screen);

    phoneModel = group;
    phoneGroup.add(phoneModel);
    phoneGroup.rotation.x = -0.1;
    phoneGroup.rotation.y = -0.35;

    const loaderStatus = document.getElementById('phone-loader-status');
    if (loaderStatus) loaderStatus.remove();
  }

  function updateScreenSheen() {
    if (!screenMaterial) return;
    if (phoneState === 'dialing') {
      screenMaterial.emissive.setHex(0x0d9488);
    } else if (phoneState === 'connected') {
      screenMaterial.emissive.setHex(0x14b8a6);
    } else {
      screenMaterial.emissive.setHex(0x0d9488);
      screenMaterial.emissiveIntensity = 0.0;
    }
  }

  function dialHelpline(helplineId) {
    const item = HELPLINES.find(h => h.id === helplineId) || HELPLINES[0];
    activeHelpline = item;

    phoneState = 'dialing';
    updateScreenSheen();

    // Sound effect: DTMF tone + phone ring
    if (window.SoundFX) {
      window.SoundFX.playPhoneDialTone('5');
      setTimeout(() => window.SoundFX.playPhoneDialTone('8'), 120);
      setTimeout(() => window.SoundFX.playPhoneRing(), 400);
    }

    // Subtle tactile tilt & gentle vibration animation
    if (phoneGroup && typeof gsap !== 'undefined') {
      gsap.to(phoneGroup.rotation, {
        y: -0.15,
        x: -0.05,
        duration: 0.55,
        ease: 'power2.out',
        onComplete: () => {
          gsap.to(phoneGroup.position, {
            y: 0.22,
            duration: 0.09,
            yoyo: true,
            repeat: 3
          });
        }
      });
    }

    clearTimeout(dialTimeoutId);
    dialTimeoutId = setTimeout(() => {
      phoneState = 'connected';
      updateScreenSheen();
    }, 1800);

    updateHelplineDetailCard(item);
  }

  function updateHelplineDetailCard(item) {
    const titleEl = document.getElementById('phone-active-title');
    const numEl = document.getElementById('phone-active-num');
    const orgEl = document.getElementById('phone-active-org');
    const descEl = document.getElementById('phone-active-desc');
    const callBtn = document.getElementById('btn-phone-call-action');

    if (titleEl) titleEl.textContent = item.title;
    if (numEl) numEl.textContent = item.number;
    if (orgEl) orgEl.textContent = `${item.org} • ${item.region}`;
    if (descEl) descEl.textContent = item.desc;
    if (callBtn) {
      callBtn.href = `tel:${item.tel}`;
      callBtn.innerHTML = `Call ${item.number}`;
    }
  }

  function setupUIHandlers() {
    window.addEventListener('resize', onWindowResize, false);

    // Helpline Selection Buttons
    const buttons = document.querySelectorAll('.helpline-selector-pill');
    buttons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        buttons.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        const id = e.currentTarget.getAttribute('data-helpline-id');
        dialHelpline(id);
      });
    });

    // Copy number button
    const copyBtn = document.getElementById('btn-phone-copy-action');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (navigator.clipboard && activeHelpline.number) {
          navigator.clipboard.writeText(activeHelpline.number).then(() => {
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = 'Number Copied';
            setTimeout(() => { copyBtn.innerHTML = originalText; }, 2000);
          });
        }
      });
    }

    // 3D Canvas Click to toggle subtle dial state
    if (container) {
      container.addEventListener('click', () => {
        if (phoneState === 'connected') {
          phoneState = 'idle';
          updateScreenSheen();
        } else {
          dialHelpline(activeHelpline.id || 'uk-refuge');
        }
      });
    }

    updateHelplineDetailCard(activeHelpline);
  }

  function onWindowResize() {
    if (!container || !camera || !renderer) return;
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width <= 0 || height <= 0) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }

  function animate() {
    animationFrameId = requestAnimationFrame(animate);

    const time = performance.now() * 0.001;

    // Refined weightless hover & gentle sculptural sway
    if (phoneGroup) {
      phoneGroup.position.y = Math.sin(time * 1.1) * 0.22;
    }
    if (phoneModel) {
      phoneModel.rotation.y = Math.sin(time * 0.45) * 0.14;
    }

    // Gentle ambient glass sheen when dialing or connected (zero screen clutter)
    if (screenMaterial) {
      if (phoneState === 'dialing') {
        screenMaterial.emissiveIntensity = 0.12 + Math.sin(time * 5.0) * 0.08;
      } else if (phoneState === 'connected') {
        screenMaterial.emissiveIntensity = 0.1 + Math.sin(time * 2.0) * 0.03;
      } else if (screenMaterial.emissiveIntensity > 0.001) {
        screenMaterial.emissiveIntensity *= 0.92;
      }
    }

    if (controls) {
      controls.update();
    }

    renderer.render(scene, camera);
  }

  return {
    init,
    dialHelpline,
    getHelplines: () => [...HELPLINES]
  };
})();

if (typeof window !== 'undefined') {
  window.Phone3D = Phone3D;
}
