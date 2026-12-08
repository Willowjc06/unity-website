/**
 * app.js
 * Master Application Controller for Equal Ground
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
    setupStatCounters();
    setupCharityFilters();
    setupEmergencyHelplines();
    setupStickyScrollytelling();
    setupScrollChoreography();

    // 1. Initialize 3D Hydrangea Purple Flower Showcase (The Main Background Experience)
    if (window.Flower3D && typeof window.Flower3D.init === 'function') {
      window.Flower3D.init();
    }

    // 2. Initialize 3D Earth Globe (In tandem with live API)
    if (window.Earth3D && typeof window.Earth3D.init === 'function') {
      window.Earth3D.init();
    }

    // 3. Initialize Three.js 3D Data Visualizations
    if (window.Charts3D && typeof window.Charts3D.init === 'function') {
      window.Charts3D.init();
    }

    // 4. Initialize Country Explorer & Dual-Country Comparator
    if (window.ChartsApp && typeof window.ChartsApp.init === 'function') {
      window.ChartsApp.init();
    }

    // 4. Initialize Live API Data Sync with World Bank & UN SDG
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

    const resetBtn = document.getElementById('btn-ally-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        checkboxes.forEach(cb => {
          cb.checked = false;
        });
        updateScore();
        if (window.SoundFX) {
          window.SoundFX.playTealChime(390);
        }
      });
    }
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
   * Stat Counters — Pre-hydrated immediately on render (never shows 0%)
   */
  function setupStatCounters() {
    const counters = document.querySelectorAll('.js-counter');
    if (!counters.length) return;

    // Immediately ensure static target values are present with zero 0% flash
    counters.forEach(counter => {
      const targetStr = counter.getAttribute('data-target') || '0';
      const target = parseFloat(targetStr) || 0;
      const suffix = counter.getAttribute('data-suffix') || '';
      const isFloat = targetStr.includes('.');
      counter.textContent = (isFloat ? target.toFixed(1) : Math.round(target)) + suffix;
    });
  }

  /**
   * Charity Category Filters
   */
  function setupCharityFilters() {
    const filterBtns = document.querySelectorAll('.charity-filter-btn');
    const grid = document.querySelector('.charities-grid');
    const cards = document.querySelectorAll('.charity-card');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');

        const cat = e.currentTarget.getAttribute('data-category');
        if (grid) {
          grid.classList.toggle('is-filtered', cat !== 'all');
        }
        cards.forEach(card => {
          const cardCat = card.getAttribute('data-category');
          if (cat === 'all' || cardCat === cat) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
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
      { id: '#global-pulse', act: '1 / 5', title: 'Global Telemetry' },
      { id: '#macro-data', act: '2 / 5', title: 'Data Insights' },
      { id: '#reflection', act: '3 / 5', title: 'Stereotypes' },
      { id: '#emergency-helplines', act: '4 / 5', title: 'Lifelines' },
      { id: '#take-action', act: '5 / 5', title: 'Support' }
    ];

    let currentActIndex = 0;

    function updateDeckUI(index, isHero = false) {
      if (isHero) {
        currentActIndex = -1;
        if (actLabel) actLabel.textContent = 'Overview';
        if (titleLabel) titleLabel.textContent = 'Equal Ground';
        if (progressFill) progressFill.style.width = '0%';
        dots.forEach(dot => dot.classList.remove('active'));
        if (prevBtn) prevBtn.disabled = true;
        if (nextBtn) nextBtn.disabled = false;
        return;
      }

      if (index < 0 || index >= chapters.length) return;
      currentActIndex = index;
      const ch = chapters[index];

      if (actLabel) actLabel.textContent = ch.act;
      if (titleLabel) titleLabel.textContent = ch.title;
      if (progressFill) {
        const pct = ((index + 1) / chapters.length) * 100;
        progressFill.style.width = `${pct}%`;
      }

      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });

      if (prevBtn) prevBtn.disabled = index <= 0;
      if (nextBtn) nextBtn.disabled = index >= chapters.length - 1;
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
          if (entry.target.id === 'hero') {
            updateDeckUI(0, true);
            return;
          }
          const id = '#' + entry.target.id;
          const idx = chapters.findIndex(c => c.id === id);
          if (idx !== -1) {
            updateDeckUI(idx, false);
          }
        }
      });
    }, { threshold: 0.35 });

    const heroEl = document.getElementById('hero');
    if (heroEl) observer.observe(heroEl);

    chapters.forEach(ch => {
      const el = document.querySelector(ch.id);
      if (el) observer.observe(el);
    });

    updateDeckUI(0, true);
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
    window._equalGroundSelectHelpline = selectHelpline;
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
   * Full-Page Citizen Lab-Style Sticky Scrollytelling:
   * Continues fluid pinned-stage scrollytelling from the 3D Earth all the way through
   * The Data (pinned Big Seesaw), Myths & Reality, Emergency Helplines, and Take Action.
   */
  function setupStickyScrollytelling() {
    if (!('IntersectionObserver' in window)) return;

    const focusBand = {
      rootMargin: '-38% 0px -38% 0px',
      threshold: 0.05
    };

    // 1. Sticky 3D Earth Scrollytelling Steps
    const earthSteps = Array.from(document.querySelectorAll('.scrolly-step[data-earth-region]'));
    let activeEarthRegion = -1;

    if (earthSteps.length) {
      const earthObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.getAttribute('data-earth-region'), 10);
            if (!isNaN(idx) && idx !== activeEarthRegion) {
              activeEarthRegion = idx;
              earthSteps.forEach((s) => s.classList.toggle('is-active', s === entry.target));
              if (window.Earth3D && typeof window.Earth3D.focusRegion === 'function') {
                window.Earth3D.focusRegion(idx, true);
              }
            }
          }
        });
      }, focusBand);

      earthSteps.forEach((step) => earthObserver.observe(step));
    }

    // 1b. Sticky Zoom-and-Focus Equality Panorama Scrollytelling
    const zoomLayer = document.getElementById('pano-zoom-layer');
    const panoDots = Array.from(document.querySelectorAll('.pano-dot'));
    const panoSteps = Array.from(document.querySelectorAll('.scrolly-step[data-pano-step]'));
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (zoomLayer && panoDots.length && panoSteps.length) {
      let activePanoIdx = -1;

      function focusPanoramaDot(index) {
        if (index < 0 || index >= panoDots.length || index === activePanoIdx) return;
        activePanoIdx = index;

        panoDots.forEach((dot, i) => {
          dot.classList.toggle('active', i === index);
          dot.classList.toggle('is-dimmed', i !== index);
        });
        panoSteps.forEach((step, i) => {
          step.classList.toggle('is-active', i === index);
        });

        const activeDot = panoDots[index];
        const xPct = parseFloat(activeDot.getAttribute('data-x')) || 50;
        const yPct = parseFloat(activeDot.getAttribute('data-y')) || 50;

        if (!prefersReducedMotion && window.innerWidth > 768) {
          const scale = 1.28;
          const shiftX = Math.max(-9, Math.min(9, (36 - xPct) * 0.25));
          const shiftY = Math.max(-9, Math.min(9, (48 - yPct) * 0.25));
          zoomLayer.style.transform = `scale(${scale}) translate3d(${shiftX.toFixed(1)}%, ${shiftY.toFixed(1)}%, 0)`;
        } else {
          zoomLayer.style.transform = 'scale(1) translate3d(0, 0, 0)';
        }
      }

      const panoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.getAttribute('data-pano-step'), 10);
            if (!isNaN(idx)) {
              focusPanoramaDot(idx);
            }
          }
        });
      }, focusBand);

      panoSteps.forEach((step) => panoObserver.observe(step));

      panoDots.forEach((dot) => {
        dot.addEventListener('click', () => {
          const idx = parseInt(dot.getAttribute('data-pano-index'), 10);
          if (panoSteps[idx]) {
            panoSteps[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          focusPanoramaDot(idx);
        });
      });

      focusPanoramaDot(0);
    }

    // 1c. Atmospheric Editorial Info Section Pop-Up Observer (#the-story)
    const storyItems = Array.from(document.querySelectorAll('.story-pop-item'));
    const storyBgArt = document.getElementById('story-bg-art');
    if (storyItems.length) {
      const storyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            const shift = parseInt(entry.target.getAttribute('data-story-shift'), 10);
            if (storyBgArt && !isNaN(shift) && !prefersReducedMotion) {
              const scale = 1.02 + shift * 0.018;
              const tx = (shift % 2 === 0 ? -1.5 : 1.5);
              const ty = -shift * 0.9;
              storyBgArt.style.transform = `scale(${scale.toFixed(3)}) translate3d(${tx}%, ${ty}%, 0)`;
            }
          }
        });
      }, {
        rootMargin: '-18% 0px -18% 0px',
        threshold: 0.12
      });

      storyItems.forEach((item) => storyObserver.observe(item));
    }

    // 2. Smooth Focus Pop-In for Data Showcase Blocks
    const focusBlocks = Array.from(document.querySelectorAll('.scrolly-focus-block'));
    if (focusBlocks.length) {
      const blockObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-in-focus', entry.isIntersecting);
        });
      }, {
        rootMargin: '-12% 0px -12% 0px',
        threshold: 0.12
      });
      focusBlocks.forEach((block) => blockObserver.observe(block));
    }

    // 3. Sticky Big Seesaw Comparator Scrollytelling Matchups
    const compSteps = Array.from(document.querySelectorAll('.comp-scrolly-card[data-comp-a]'));
    let activeCompKey = '';
    if (compSteps.length) {
      const compObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const a = entry.target.getAttribute('data-comp-a');
            const b = entry.target.getAttribute('data-comp-b');
            const key = `${a}-${b}`;
            compSteps.forEach((s) => s.classList.toggle('is-active', s === entry.target));
            if (key !== activeCompKey) {
              activeCompKey = key;
              if (window.ChartsApp && typeof window.ChartsApp.comparePair === 'function') {
                window.ChartsApp.comparePair(a, b);
              }
            }
          }
        });
      }, focusBand);

      compSteps.forEach((step) => {
        compObserver.observe(step);
        step.addEventListener('click', () => {
          const a = step.getAttribute('data-comp-a');
          const b = step.getAttribute('data-comp-b');
          compSteps.forEach((s) => s.classList.toggle('is-active', s === step));
          if (window.ChartsApp && typeof window.ChartsApp.comparePair === 'function') {
            window.ChartsApp.comparePair(a, b);
          }
        });
      });
    }

    // 4. Sticky Split Myths & Reality Scrollytelling
    const mythSteps = Array.from(document.querySelectorAll('.scrolly-myth-step'));
    const mythKicker = document.getElementById('myth-scrolly-kicker');
    const mythFact = document.getElementById('myth-scrolly-fact');
    if (mythSteps.length) {
      const mythObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.getAttribute('data-myth-index'), 10);
            const fact = entry.target.getAttribute('data-myth-fact');
            mythSteps.forEach((s) => s.classList.toggle('is-active', s === entry.target));
            if (mythKicker && !isNaN(idx)) {
              mythKicker.textContent = `Myth 0${idx + 1} of 0${mythSteps.length}`;
            }
            if (mythFact && fact) {
              mythFact.textContent = fact;
            }
          }
        });
      }, focusBand);

      mythSteps.forEach((step) => mythObserver.observe(step));
    }

    // 5. Sticky Emergency Helplines Scrollytelling
    const helplineSteps = Array.from(document.querySelectorAll('.scrolly-helpline-step[data-helpline-id]'));
    let activeHelplineId = '';
    if (helplineSteps.length) {
      const helplineObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-helpline-id');
            if (id && id !== activeHelplineId) {
              activeHelplineId = id;
              if (typeof window._equalGroundSelectHelpline === 'function') {
                window._equalGroundSelectHelpline(id);
              }
            }
          }
        });
      }, focusBand);

      helplineSteps.forEach((step) => helplineObserver.observe(step));
    }
  }

  /**
   * Cinematic Scroll Choreography:
   * - Top reading progress beam
   * - Section spotlight focus (active section crisp, receding sections softly dimmed)
   * - Active top-nav highlighting
   * - Staggered editorial reveals on scroll
   * - Subtle hero 3D flower depth parallax
   * - Toggleable magnetic Focus Snap (scroll-snap-type: y proximity)
   */
  function setupScrollChoreography() {
    const progressBar = document.getElementById('scroll-progress-bar');
    const sections = Array.from(document.querySelectorAll('main > section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    const flowerBackdrop = document.querySelector('.flower-hero-backdrop');

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Fluid continuous scrolling (no scroll-snap resistance during sticky scrollytelling)
    document.documentElement.classList.remove('focus-snap-enabled');

    // 2. Tag key editorial blocks for choreographed staggered reveal
    const revealSelectors = [
      '.section-title',
      '.section-subtitle',
      '.globe-showcase-box',
      '.panorama-stage',
      '.chart-editorial-band',
      '.country-explorer-section',
      '.country-comparator-section',
      '.timeline-open-section',
      '.myth-card-container',
      '.allyship-pledge-box',
      '.helpline-showcase-box',
      '.charity-card'
    ];

    const revealElements = Array.from(document.querySelectorAll(revealSelectors.join(', ')));
    revealElements.forEach((el) => {
      el.classList.add('scroll-reveal');
      // Subtle stagger for grid card siblings
      if (el.classList.contains('myth-card-container') || el.classList.contains('charity-card')) {
        const siblings = Array.from(el.parentElement ? el.parentElement.children : []);
        const idx = siblings.indexOf(el);
        el.style.transitionDelay = `${Math.min(idx % 4, 3) * 85}ms`;
      }
    });

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      }, {
        rootMargin: '0px 0px -7% 0px',
        threshold: 0.06
      });

      revealElements.forEach((el) => revealObserver.observe(el));
    } else {
      revealElements.forEach((el) => el.classList.add('is-revealed'));
    }

    // 3. Scroll-driven progress bar, section spotlight focus, nav highlight & hero parallax
    let ticking = false;

    function updateOnScroll() {
      ticking = false;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      // Subtle vertical parallax on the 3D flower backdrop on desktop
      if (flowerBackdrop && !prefersReducedMotion && window.innerWidth > 1024) {
        const heroH = sections[0] ? sections[0].offsetHeight : 800;
        if (scrollY < heroH * 1.2) {
          flowerBackdrop.style.transform = `translate3d(0, ${(scrollY * 0.14).toFixed(1)}px, 0)`;
        }
      } else if (flowerBackdrop) {
        flowerBackdrop.style.transform = '';
      }

      // Determine active focal section (overlapping viewport center band)
      const focalLine = window.innerHeight * 0.45;
      let activeSection = sections[0] || null;
      let bestDistance = Infinity;

      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= focalLine && rect.bottom >= focalLine) {
          activeSection = sec;
          bestDistance = 0;
        } else if (bestDistance > 0) {
          const dist = Math.min(Math.abs(rect.top - focalLine), Math.abs(rect.bottom - focalLine));
          if (dist < bestDistance) {
            bestDistance = dist;
            activeSection = sec;
          }
        }
      });

      sections.forEach((sec) => {
        const isActive = sec === activeSection;
        sec.classList.toggle('is-in-focus', isActive);
        sec.classList.toggle('is-dimmed', !isActive && sec.id !== 'hero');
      });

      if (activeSection) {
        const activeHash = `#${activeSection.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === activeHash);
        });
      }
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    }, { passive: true });

    window.addEventListener('resize', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    }, { passive: true });

    updateOnScroll();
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
