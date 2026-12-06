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
    setupAllyshipPledge();
    setupStatCounters();
    setupCharityFilters();
    setupExhibitionDeck();
    setupEmergencyHelplines();
    setupEqualityPanorama();
    setupScrollChoreography();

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
   * Interactive Dotted Equality Panorama
   */
  function setupEqualityPanorama() {
    const dots = Array.from(document.querySelectorAll('.pano-dot'));
    const tagEl = document.getElementById('pano-info-tag');
    const sourceEl = document.getElementById('pano-info-source');
    const statEl = document.getElementById('pano-info-stat');
    const titleEl = document.getElementById('pano-info-title');
    const descEl = document.getElementById('pano-info-desc');
    const nextBtn = document.getElementById('pano-next-btn');

    if (!dots.length) return;

    const insights = [
      {
        tag: '01 / 06 • Education & Girls\' Access',
        source: 'UNESCO, 2024',
        stat: '122 Million Girls',
        title: 'Remain Out of School Worldwide',
        desc: 'Completing secondary education can double a girl\'s lifetime earnings, delay child marriage, and improve family health—yet conflict, poverty, and period poverty still lock millions out of classrooms.'
      },
      {
        tag: '02 / 06 • The Invisible Care Economy',
        source: 'Oxfam & ILO, 2024',
        stat: '$10.8 Trillion',
        title: 'In Unpaid Care Work Performed Annually by Women',
        desc: 'Women carry out 76% of all unpaid domestic and caregiving labor globally—more than triple the annual value of the global tech industry—limiting time for paid work, rest, and leadership.'
      },
      {
        tag: '03 / 06 • Healthcare & Medical Bias',
        source: 'University of Copenhagen / WEF, 2024',
        stat: '4 Years Longer',
        title: 'Average Delay in Diagnosing Women Across 700+ Diseases',
        desc: 'Excluded from many clinical trials until the 1990s, women still spend 25% more of their lives in poor health than men due to underfunded research and dismissed pain symptoms.'
      },
      {
        tag: '04 / 06 • Online & Digital Harassment',
        source: 'Plan International, 2024',
        stat: '58% of Young Women',
        title: 'Have Experienced Online Harassment or Abuse',
        desc: 'Targeted digital abuse, non-consensual deepfakes, and doxxing silence female students, journalists, and public leaders—pushing women out of online debate and digital economies.'
      },
      {
        tag: '05 / 06 • Financial & Land Ownership',
        source: 'FAO & World Bank, 2024',
        stat: 'Under 15%',
        title: 'Of Agricultural Landholders Globally Are Women',
        desc: 'Despite producing nearly half the world\'s food, discriminatory inheritance laws and credit barriers deny women equal land titles, financial autonomy, and venture funding (under 2% of global VC).'
      },
      {
        tag: '06 / 06 • Closing the Gap Benefits Everyone',
        source: 'McKinsey Global Institute',
        stat: '+$12 Trillion',
        title: 'Potential Boost to Global GDP Through Gender Parity',
        desc: 'Equal ground is never zero-sum: when women participate equally in classrooms, boardrooms, and parliaments, societies achieve stronger economies, longer-lasting peace, and healthier families.'
      }
    ];

    let activeIdx = 0;

    function selectInsight(index, playSound = false) {
      if (index < 0 || index >= insights.length) return;
      activeIdx = index;
      const item = insights[index];

      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
        dot.setAttribute('aria-pressed', String(i === index));
      });

      if (tagEl) tagEl.textContent = item.tag;
      if (sourceEl) sourceEl.textContent = item.source;
      if (statEl) statEl.textContent = item.stat;
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.desc;

      if (playSound && window.SoundFX) {
        window.SoundFX.playTealChime(430 + index * 45);
      }
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.getAttribute('data-pano-index'), 10);
        selectInsight(idx, true);
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        selectInsight((activeIdx + 1) % insights.length, true);
      });
    }

    selectInsight(0, false);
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
    const snapToggle = document.getElementById('deck-snap-toggle');

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Magnetic Focus Snap Toggle (gentle proximity snap on desktop)
    let isFocusSnapOn = !prefersReducedMotion && window.innerWidth > 900;
    function applyFocusSnap(enabled) {
      isFocusSnapOn = enabled;
      document.documentElement.classList.toggle('focus-snap-enabled', enabled);
      if (snapToggle) {
        snapToggle.classList.toggle('active', enabled);
        snapToggle.setAttribute('aria-pressed', String(enabled));
        snapToggle.textContent = enabled ? 'Focus: ON' : 'Focus: OFF';
      }
    }
    applyFocusSnap(isFocusSnapOn);

    if (snapToggle) {
      snapToggle.addEventListener('click', () => {
        applyFocusSnap(!isFocusSnapOn);
        if (window.SoundFX) {
          window.SoundFX.playTealChime(isFocusSnapOn ? 560 : 420);
        }
      });
    }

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
