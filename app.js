/**
 * app.js
 * Master Application Controller for UN SDG 5: Beyond the Shadows
 * Inspired by why.zero.university editorial aesthetic.
 * Integrates:
 * - Flower3D: Hydrangea Purple centerpiece & ambient hero background
 * - Earth3D: 3D Earth Globe operating in tandem with World Bank Open Data & UN SDG 5 APIs
 * - Phone3D: 3D Mobile Phone for emergency helplines & trauma-informed crisis lifelines
 * - Maze3D: Everyday Night Safety Walk simulation
 * - ChartsApp: Chart.js empirical analytics in Survivor Teal & Hydrangea Violet
 * - SoundFX: Synthesized Web Audio API procedural soundscapes
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', initApp);

  function initApp() {
    setupQuickExit();
    setupSmoothNavigation();
    setupMythBusters();
    setupMythCardTilt();
    setupAllyshipPledge();
    setupStatCounters();
    setupCharityFilters();
    setupExhibitionDeck();
    setupSculptureControls();
    setupEmergencyHelplines();

    // 1. Initialize 3D Hydrangea Purple Flower Showcase (The Main Background Experience)
    if (window.Flower3D && typeof window.Flower3D.init === 'function') {
      window.Flower3D.init();
    }

    // 2. Initialize 3D Earth Globe (In tandem with live API)
    if (window.Earth3D && typeof window.Earth3D.init === 'function') {
      window.Earth3D.init();
    }

    // 3. Initialize Chart.js Data Visualizations
    if (window.ChartsApp && typeof window.ChartsApp.init === 'function') {
      window.ChartsApp.init();
    }

    // 5. Initialize Interactive Allyship Assessment Tool
    if (window.AllyshipAssessment && typeof window.AllyshipAssessment.init === 'function') {
      window.AllyshipAssessment.init();
    }

    // 6. Initialize Live API Data Sync with World Bank & UN SDG
    if (window.DataService && typeof window.DataService.initLiveSync === 'function') {
      window.DataService.initLiveSync(updateApiStatusBadge);
    }
  }

  /**
   * Trauma-Informed Safety Feature: Emergency Quick Exit
   * Standard feature on domestic violence websites (e.g. Refuge UK, Women's Aid, RAINN).
   * Instantly redirects to BBC Weather to protect someone in an unsafe environment.
   */
  function setupQuickExit() {
    const neutralUrl = 'https://www.bbc.co.uk/weather';

    function triggerQuickExit() {
      try {
        sessionStorage.clear();
        localStorage.removeItem('sdg5_cache_wb_SG.GEN.PARL.ZS_WLD');
      } catch (e) {}
      window.location.replace(neutralUrl);
    }

    // Button click listener
    const quickExitBtns = document.querySelectorAll('.js-quick-exit');
    quickExitBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        triggerQuickExit();
      });
    });

    // Keyboard ESC shortcut
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        triggerQuickExit();
      }
    });
  }

  /**
   * Mindful Content Warning Banner
   */
  function setupTriggerWarning() {
    const warning = document.getElementById('trigger-warning');
    const dismissBtn = document.getElementById('btn-dismiss-warning');
    if (!warning || !dismissBtn) return;

    dismissBtn.addEventListener('click', () => {
      warning.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      warning.style.opacity = '0';
      warning.style.transform = 'translateY(-8px)';
      setTimeout(() => {
        warning.style.display = 'none';
      }, 300);
      if (window.SoundFX) window.SoundFX.playTealChime(500);
    });
  }

  /**
   * WCAG 2.1 AA Reduced Motion Toggle
   */
  function setupReducedMotion() {
    const btnMotion = document.getElementById('btn-motion-toggle');
    if (!btnMotion) return;

    let isReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    updateMotionState(isReduced);

    btnMotion.addEventListener('click', () => {
      isReduced = !isReduced;
      updateMotionState(isReduced);
    });

    function updateMotionState(reduced) {
      document.body.classList.toggle('reduced-motion', reduced);
      btnMotion.innerHTML = reduced
        ? 'Motion: OFF'
        : 'Motion: Auto';
      btnMotion.classList.toggle('active', reduced);

      if (window.Flower3D && typeof window.Flower3D.setReducedMotion === 'function') {
        window.Flower3D.setReducedMotion(reduced);
      }
      if (window.Earth3D && typeof window.Earth3D.setReducedMotion === 'function') {
        window.Earth3D.setReducedMotion(reduced);
      }
    }
  }

  /**
   * Live API Connectivity Status Badge
   */
  function updateApiStatusBadge(report) {
    const badge = document.getElementById('api-live-indicator');
    const label = document.getElementById('api-live-label');
    if (!badge || !label) return;

    if (report.isLive) {
      badge.classList.remove('status-fallback');
      badge.classList.add('status-live');
      label.innerHTML = `<strong>Live APIs Connected:</strong> ${report.sources.join(', ')} &bull; Synced: ${report.timestamp}`;
    } else {
      badge.classList.add('status-fallback');
      label.innerHTML = `<strong>Cached UN SDG & World Bank Baseline:</strong> Resilient Mode &bull; Synced: ${report.timestamp}`;
    }
  }

  /**
   * Ambient Soundscape Toggle (Web Audio API)
   */
  function setupAmbientSoundToggle() {
    const btnAudio = document.getElementById('btn-soundscape-toggle');
    if (!btnAudio) return;

    btnAudio.addEventListener('click', () => {
      if (window.SoundFX) {
        const isPlaying = window.SoundFX.toggleAmbientSoundscape();
        btnAudio.innerHTML = isPlaying
          ? 'Soundscape: ON'
          : 'Soundscape: OFF';
        btnAudio.classList.toggle('active', isPlaying);
      }
    });
  }



  /**
   * Flippable Myth vs. Reality Cards
   */
  function setupMythBusters() {
    const cards = document.querySelectorAll('.myth-card-container');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        card.classList.toggle('is-flipped');
        if (window.SoundFX) {
          window.SoundFX.playTealChime(580);
        }
      });

      card.setAttribute('tabindex', '0');
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.classList.toggle('is-flipped');
          if (window.SoundFX) {
            window.SoundFX.playTealChime(580);
          }
        }
      });
    });
  }

  /**
   * Everyday Allyship Interactive Checklist
   */
  function setupAllyshipPledge() {
    const checkboxes = document.querySelectorAll('.ally-check-input');
    const scoreBar = document.getElementById('ally-score-bar');
    const scoreText = document.getElementById('ally-score-text');
    const feedbackText = document.getElementById('ally-feedback-text');

    if (!checkboxes.length || !scoreBar || !scoreText) return;

    function updateScore() {
      const total = checkboxes.length;
      let checkedCount = 0;
      checkboxes.forEach(cb => {
        if (cb.checked) checkedCount++;
      });

      const percentage = Math.round((checkedCount / total) * 100);
      scoreBar.style.width = `${percentage}%`;
      scoreText.textContent = `${percentage}% Commitment`;

      if (feedbackText) {
        if (percentage === 0) {
          feedbackText.textContent = "The Journey Begins: Small conscious shifts in everyday habits create safer public spaces for everyone.";
          feedbackText.style.borderColor = "var(--border-subtle)";
        } else if (percentage < 60) {
          feedbackText.textContent = "Stepping Up: Every conscious effort to call out harassment makes communities safer.";
          feedbackText.style.borderColor = "var(--accent-teal)";
        } else if (percentage < 100) {
          feedbackText.textContent = "Active Defender: You are establishing safe norms in your workplaces and streets.";
          feedbackText.style.borderColor = "var(--accent-teal)";
        } else {
          feedbackText.textContent = "Universal Ally: Thank you. True equality requires collective accountability and unwavering solidarity.";
          feedbackText.style.borderColor = "var(--accent-teal)";

          if (window.SoundFX) {
            window.SoundFX.playTealChime(660);
          }
        }
      }
    }

    checkboxes.forEach(cb => {
      cb.addEventListener('change', () => {
        updateScore();
        if (cb.checked && window.SoundFX) {
          window.SoundFX.playTealChime(520);
        }
      });
    });
  }

  /**
   * Smooth Anchor Navigation
   */
  function setupSmoothNavigation() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /**
   * Stat Counters with Easing
   */
  function setupStatCounters() {
    const counters = document.querySelectorAll('.js-counter');
    if (!counters.length) return;

    let hasRun = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasRun) {
          hasRun = true;
          counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target')) || 0;
            const suffix = counter.getAttribute('data-suffix') || '';
            const isFloat = counter.getAttribute('data-target').includes('.');

            let start = 0;
            const duration = 1600;
            const startTime = performance.now();

            function tick(currentTime) {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              // Ease Out Quart
              const ease = 1 - Math.pow(1 - progress, 4);
              const val = start + (target - start) * ease;

              counter.textContent = (isFloat ? val.toFixed(1) : Math.round(val)) + suffix;

              if (progress < 1) {
                requestAnimationFrame(tick);
              } else {
                counter.textContent = (isFloat ? target.toFixed(1) : target) + suffix;
              }
            }
            requestAnimationFrame(tick);
          });
        }
      });
    }, { threshold: 0.3 });

    const heroSection = document.querySelector('.hero-section');
    if (heroSection) observer.observe(heroSection);
  }

  /**
   * Charity Category Filters
   */
  function setupCharityFilters() {
    const filterBtns = document.querySelectorAll('.charity-filter-btn');
    const cards = document.querySelectorAll('.charity-card');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');

        const cat = e.currentTarget.getAttribute('data-category');
        cards.forEach(card => {
          const cardCat = card.getAttribute('data-category');
          if (cat === 'all' || cardCat === cat) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });

        if (window.SoundFX) {
          window.SoundFX.playTealChime(480);
        }
      });
    });
  }

  /**
   * Floating Exhibition Deck Navigator (Tactile Chapter Navigation)
   */
  function setupExhibitionDeck() {
    const deck = document.getElementById('exhibition-deck');
    const prevBtn = document.getElementById('deck-prev-btn');
    const nextBtn = document.getElementById('deck-next-btn');
    const actLabel = document.getElementById('deck-act-label');
    const titleLabel = document.getElementById('deck-title-label');
    const progressFill = document.getElementById('deck-progress-fill');
    const dots = document.querySelectorAll('.deck-dot');

    if (!deck) return;

    const chapters = [
      { id: '#hero', act: 'Act 00 / 05', title: 'Overview' },
      { id: '#global-pulse', act: 'Act 01 / 05', title: 'Global Telemetry' },
      { id: '#macro-data', act: 'Act 02 / 05', title: 'Empirical Analytics' },
      { id: '#reflection', act: 'Act 03 / 05', title: 'Stereotypes & Reflection' },
      { id: '#emergency-helplines', act: 'Act 04 / 05', title: 'Crisis Lifelines' },
      { id: '#take-action', act: 'Act 05 / 05', title: 'Tangible Action' }
    ];

    let currentActIndex = 0;

    function updateDeckUI(index) {
      if (index < 0 || index >= chapters.length) return;
      currentActIndex = index;
      const ch = chapters[index];

      if (actLabel) actLabel.textContent = ch.act;
      if (titleLabel) titleLabel.textContent = ch.title;
      if (progressFill) {
        const pct = (index / (chapters.length - 1)) * 100;
        progressFill.style.width = `${pct}%`;
      }

      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });

      if (prevBtn) prevBtn.disabled = index === 0;
      if (nextBtn) nextBtn.disabled = index === chapters.length - 1;
    }

    function jumpToChapter(index) {
      if (index < 0 || index >= chapters.length) return;
      const target = document.querySelector(chapters[index].id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        updateDeckUI(index);
        if (window.SoundFX) {
          window.SoundFX.playTealChime(400 + index * 55);
        }
      }
    }

    // Dot clicks
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        jumpToChapter(i);
      });
    });

    // Prev / Next button clicks
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentActIndex > 0) {
          jumpToChapter(currentActIndex - 1);
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (currentActIndex < chapters.length - 1) {
          jumpToChapter(currentActIndex + 1);
        }
      });
    }

    // Keyboard Arrow navigation (ArrowLeft & ArrowRight)
    window.addEventListener('keydown', (e) => {
      const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        if (currentActIndex < chapters.length - 1) {
          e.preventDefault();
          jumpToChapter(currentActIndex + 1);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        if (currentActIndex > 0) {
          e.preventDefault();
          jumpToChapter(currentActIndex - 1);
        }
      }
    });

    // Auto-detect section intersection
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          const idx = chapters.findIndex(c => c.id === id);
          if (idx !== -1) {
            updateDeckUI(idx);
          }
        }
      });
    }, { threshold: 0.35 });

    chapters.forEach(ch => {
      const el = document.querySelector(ch.id);
      if (el) observer.observe(el);
    });

    updateDeckUI(0);
  }

  /**
   * Tactile 3D Sculpture Controls in Hero
   */
  function setupSculptureControls() {
    const slider = document.getElementById('flower-orbit-slider');
    const valDisplay = document.getElementById('flower-orbit-val');
    const btnPulse = document.getElementById('btn-flower-pulse');
    const btnRecenter = document.getElementById('btn-flower-recenter');

    if (slider) {
      slider.addEventListener('input', (e) => {
        const deg = parseFloat(e.target.value);
        if (valDisplay) valDisplay.textContent = `${deg}°`;
        if (window.Flower3D && typeof window.Flower3D.setOrbitDegrees === 'function') {
          window.Flower3D.setUserScrubbing(true);
          window.Flower3D.setOrbitDegrees(deg);
        }
      });

      const finishScrub = () => {
        if (window.Flower3D && typeof window.Flower3D.setUserScrubbing === 'function') {
          window.Flower3D.setUserScrubbing(false);
        }
        if (window.SoundFX) {
          window.SoundFX.playTealChime(560);
        }
      };

      slider.addEventListener('change', finishScrub);
      slider.addEventListener('mouseup', finishScrub);
      slider.addEventListener('touchend', finishScrub);
    }

    if (btnPulse) {
      btnPulse.addEventListener('click', () => {
        if (window.Flower3D && typeof window.Flower3D.triggerPetalRipple === 'function') {
          window.Flower3D.triggerPetalRipple();
        }
        if (window.SoundFX) {
          window.SoundFX.playTealChime(640);
        }
      });
    }

    if (btnRecenter) {
      btnRecenter.addEventListener('click', () => {
        if (slider) slider.value = 0;
        if (valDisplay) valDisplay.textContent = '0°';
        if (window.Flower3D && typeof window.Flower3D.resetView === 'function') {
          window.Flower3D.setUserScrubbing(false);
          window.Flower3D.resetView();
        }
        if (window.SoundFX) {
          window.SoundFX.playTealChime(480);
        }
      });
    }
  }

  /**
   * Emergency Helplines Interactive Directory (No 3D Phone)
   */
  function setupEmergencyHelplines() {
    const helplines = [
      {
        id: 'uk-refuge',
        title: 'UK National Domestic Abuse Helpline',
        org: 'Refuge (Freephone 24/7)',
        number: '0808 2000 247',
        region: 'United Kingdom',
        href: 'tel:08082000247',
        actionLabel: 'Call 0808 2000 247',
        desc: 'Free, confidential, trauma-informed support for women and children 24 hours a day, 365 days a year.'
      },
      {
        id: 'us-rainn',
        title: 'US National Sexual Assault Hotline',
        org: 'RAINN (Free 24/7)',
        number: '1-800-656-4673',
        region: 'United States',
        href: 'tel:18006564673',
        actionLabel: 'Call 1-800-656-4673',
        desc: 'Connect with a trained survivor support specialist instantly, confidentially, and free of charge.'
      },
      {
        id: 'us-dv',
        title: 'US National Domestic Violence Hotline',
        org: 'The Hotline (24/7)',
        number: '1-800-799-7233',
        region: 'United States',
        href: 'tel:18007997233',
        actionLabel: 'Call 1-800-799-7233',
        desc: 'Confidential crisis intervention, safety planning, and local shelter referrals.'
      },
      {
        id: 'global-999',
        title: 'Direct Emergency Services',
        org: 'Immediate Police / Medical Response',
        number: '999 / 911 / 112',
        region: 'Global Emergency',
        href: 'tel:999',
        actionLabel: 'Call Emergency Services',
        desc: 'If you or someone else is in immediate physical danger, contact emergency services directly.'
      },
      {
        id: 'silent-55',
        title: 'Silent Solution Protocol',
        org: 'UK Police Silent Emergency',
        number: 'Dial 999, then press 55',
        region: 'UK Emergency Protocol',
        href: 'tel:999',
        actionLabel: 'Call 999 (Press 55)',
        desc: 'If speaking puts you in danger, cough or tap the handset when answered, then press 55 when prompted.'
      },
      {
        id: 'text-shout',
        title: 'Crisis Text Line',
        org: 'SHOUT / Crisis Text Line',
        number: 'Text SHOUT to 85258',
        region: 'UK & US (Silent Text)',
        href: 'sms:85258',
        actionLabel: 'Text SHOUT to 85258',
        desc: 'Discreet 24/7 text support if you cannot speak safely aloud.'
      }
    ];

    let activeHelpline = helplines[0];

    const buttons = document.querySelectorAll('.helpline-selector-pill');
    const titleEl = document.getElementById('phone-active-title');
    const numEl = document.getElementById('phone-active-num');
    const orgEl = document.getElementById('phone-active-org');
    const descEl = document.getElementById('phone-active-desc');
    const callBtn = document.getElementById('btn-phone-call-action');
    const copyBtn = document.getElementById('btn-phone-copy-action');

    function selectHelpline(id) {
      const item = helplines.find(h => h.id === id) || helplines[0];
      activeHelpline = item;

      if (titleEl) titleEl.textContent = item.title;
      if (numEl) numEl.textContent = item.number;
      if (orgEl) orgEl.textContent = `${item.org} • ${item.region}`;
      if (descEl) descEl.textContent = item.desc;
      if (callBtn) {
        callBtn.href = item.href;
        callBtn.textContent = item.actionLabel;
      }
    }

    buttons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        buttons.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        const id = e.currentTarget.getAttribute('data-helpline-id');
        selectHelpline(id);
        if (window.SoundFX) {
          window.SoundFX.playTealChime(460);
        }
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (navigator.clipboard && activeHelpline.number) {
          navigator.clipboard.writeText(activeHelpline.number).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = 'Number Copied';
            setTimeout(() => { copyBtn.textContent = originalText; }, 2000);
          });
        }
      });
    }

    selectHelpline(activeHelpline.id);
  }

  /**
   * 3D Parallax Tilt for Myth Cards
   */
  function setupMythCardTilt() {
    const cards = document.querySelectorAll('.myth-card-container');
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        if (card.classList.contains('is-flipped')) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        const inner = card.querySelector('.myth-card-inner');
        if (inner) {
          inner.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
        }
      });

      card.addEventListener('mouseleave', () => {
        const inner = card.querySelector('.myth-card-inner');
        if (inner) {
          if (card.classList.contains('is-flipped')) {
            inner.style.transform = 'rotateY(180deg)';
          } else {
            inner.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
          }
        }
      });
    });
  }

  /**
   * Glowing Cursor Follower (why.zero.university inspired)
   */
  function setupCursorFollower() {
    const cursor = document.getElementById('cursor-glow');
    if (!cursor) return;

    let mouseX = -100, mouseY = -100;
    let cursorX = -100, cursorY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });

    function renderCursor() {
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
      requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);
  }

})();
