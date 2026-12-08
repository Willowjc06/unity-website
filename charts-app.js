/**
 * charts-app.js
 * Chart.js Visualizations for UN SDG 5 Data.
 * Elevated with Survivor Colours:
 * - Teal: The International Ribbon for Sexual Assault Awareness & Survivor Solidarity (#14b8a6 / #2dd4bf)
 * - Purple: The International Ribbon for Domestic Violence Healing & Dignity (#8b5cf6 / #a855f7 / #c084fc)
 * Inspired by Our World in Data and why.zero.university editorial aesthetics.
 */

const ChartsApp = (function () {
  'use strict';

  let violenceChartInstance = null;
  let payGapChartInstance = null;
  let safetyChartInstance = null;
  let timelineChartInstance = null;
  let justiceChartInstance = null;

  // Survivor Teal & Hydrangea Purple Dual Palette
  const PALETTE = {
    tealPrimary: '#0d9488',
    tealVibrant: '#0f766e',
    tealLight: '#14b8a6',
    tealDark: '#042f2e',
    tealAlpha: 'rgba(13, 148, 136, 0.25)',
    tealGlow: 'rgba(13, 148, 136, 0.3)',

    purplePrimary: '#7c3aed',
    purpleVibrant: '#6d28d9',
    purpleLight: '#8b5cf6',
    purpleDeep: '#4c1d95',
    purpleAlpha: 'rgba(124, 58, 237, 0.25)',
    purpleGlow: 'rgba(124, 58, 237, 0.3)',

    coralUrgent: '#e11d48',
    coralAlpha: 'rgba(225, 29, 72, 0.25)',

    starkWhite: '#ffffff',
    whiteAlpha: 'rgba(255, 255, 255, 0.35)',

    darkGrid: 'rgba(24, 21, 19, 0.07)',
    textLight: '#181513',
    textMuted: '#57534e'
  };

  function setDefaultChartGlobals() {
    if (typeof Chart === 'undefined') return;

    Chart.defaults.color = PALETTE.textMuted;
    Chart.defaults.font.family = "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif";
    Chart.defaults.font.size = 12.5;
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(24, 21, 19, 0.95)';
    Chart.defaults.plugins.tooltip.titleColor = '#2dd4bf';
    Chart.defaults.plugins.tooltip.bodyColor = '#f8fafc';
    Chart.defaults.plugins.tooltip.borderColor = 'rgba(255, 255, 255, 0.15)';
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.padding = 12;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;
  }

  /**
   * Chart 1: Global & Regional Violence Prevalence (The 1 in 3 Crisis)
   * Visual breakdown of Intimate Partner Violence (Purple) vs. Non-Partner Sexual Violence (Teal)
   */
  function initViolenceChart() {
    const ctx = document.getElementById('chart-violence-canvas');
    if (!ctx || typeof Chart === 'undefined') return;

    const data = window.DataService ? window.DataService.getRegionalViolence() : [];
    const labels = data.map(d => d.region);
    const ipvRates = data.map(d => d.intimatePartnerRate || d.rate);
    const nonPartnerRates = data.map(d => d.nonPartnerRate || 8.0);

    if (violenceChartInstance) {
      violenceChartInstance.destroy();
    }

    violenceChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Intimate Partner Violence (Purple Ribbon: Domestic Healing)',
            data: ipvRates,
            backgroundColor: PALETTE.purpleVibrant,
            hoverBackgroundColor: '#c084fc',
            borderRadius: 6,
            borderSkipped: false
          },
          {
            label: 'Non-Partner Sexual Violence (Teal Ribbon: Survivor Parity)',
            data: nonPartnerRates,
            backgroundColor: PALETTE.tealVibrant,
            hoverBackgroundColor: '#5eead4',
            borderRadius: 6,
            borderSkipped: false
          }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              color: PALETTE.textLight,
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 14
            }
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                return ` ${context.dataset.label}: ${context.raw}%`;
              },
              afterLabel: function (context) {
                const item = data[context.dataIndex];
                return item ? `Context: ${item.description}` : '';
              }
            }
          }
        },
        scales: {
          x: {
            stacked: true,
            min: 0,
            max: 70,
            grid: { color: PALETTE.darkGrid },
            ticks: {
              callback: value => value + '%',
              color: PALETTE.textMuted
            }
          },
          y: {
            stacked: true,
            grid: { display: false },
            ticks: {
              color: PALETTE.textLight,
              font: { weight: '600' }
            }
          }
        }
      }
    });
  }

  /**
   * Chart 2: The Gender Pay & Opportunity Gap
   * Average wage gaps vs female labor force participation vs parliamentary leadership
   */
  function initPayGapChart() {
    const ctx = document.getElementById('chart-paygap-canvas');
    if (!ctx || typeof Chart === 'undefined') return;

    const rawData = window.DataService ? window.DataService.getPayGapComparison() : [];
    const selectedCountries = rawData.slice(0, 8);

    const labels = selectedCountries.map(c => c.country);
    const payGaps = selectedCountries.map(c => c.payGap);
    const labor = selectedCountries.map(c => c.femaleLabor);
    const parliament = selectedCountries.map(c => c.parliament);

    if (payGapChartInstance) {
      payGapChartInstance.destroy();
    }

    payGapChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Gender Wage Gap (%)',
            data: payGaps,
            backgroundColor: PALETTE.coralUrgent,
            borderRadius: 6
          },
          {
            label: 'Female Labor Participation (%)',
            data: labor,
            backgroundColor: PALETTE.tealPrimary,
            borderRadius: 6
          },
          {
            label: 'Parliamentary Seats Held (%)',
            data: parliament,
            backgroundColor: PALETTE.purpleVibrant,
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              color: PALETTE.textLight,
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 16
            }
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                return ` ${context.dataset.label}: ${context.raw}%`;
              }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: PALETTE.textLight }
          },
          y: {
            min: 0,
            max: 90,
            grid: { color: PALETTE.darkGrid },
            ticks: {
              callback: value => value + '%',
              color: PALETTE.textMuted
            }
          }
        }
      }
    });
  }

  /**
   * Chart 3: Street Safety Perception Divide (Gallup & ONS Data)
   */
  function initSafetyChart() {
    const ctx = document.getElementById('chart-safety-canvas');
    if (!ctx || typeof Chart === 'undefined') return;

    const data = window.DataService ? window.DataService.getStreetSafetyData() : [];
    const labels = data.map(d => d.country);
    const femaleSafe = data.map(d => d.femaleSafe);
    const maleSafe = data.map(d => d.maleSafe);

    if (safetyChartInstance) {
      safetyChartInstance.destroy();
    }

    safetyChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Women Feeling Safe in Public After Dark',
            data: femaleSafe,
            backgroundColor: PALETTE.tealPrimary,
            borderRadius: 6
          },
          {
            label: 'Men Feeling Safe in Public After Dark',
            data: maleSafe,
            backgroundColor: 'rgba(124, 58, 237, 0.65)',
            hoverBackgroundColor: 'rgba(124, 58, 237, 0.85)',
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              color: PALETTE.textLight,
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 16
            }
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                return ` ${context.dataset.label}: ${context.raw}%`;
              },
              afterLabel: function (context) {
                const item = data[context.dataIndex];
                return item && context.datasetIndex === 0 ? `Context: ${item.quote}` : '';
              }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: PALETTE.textLight }
          },
          y: {
            min: 0,
            max: 100,
            grid: { color: PALETTE.darkGrid },
            ticks: {
              callback: value => value + '%',
              color: PALETTE.textMuted
            }
          }
        }
      }
    });
  }

  /**
   * Chart 4: Safety & Justice Index (Legal Frameworks vs Reporting Rates)
   */
  function initJusticeChart() {
    const ctx = document.getElementById('chart-justice-canvas');
    if (!ctx || typeof Chart === 'undefined') return;

    const rawData = window.DataService ? window.DataService.getPayGapComparison() : [];
    const selected = rawData.slice(0, 10);

    const labels = selected.map(c => c.country);
    const lawScores = selected.map(c => c.lawScore || 80);
    const safetyScores = selected.map(c => c.safetyWalkWomen);

    if (justiceChartInstance) {
      justiceChartInstance.destroy();
    }

    justiceChartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Women, Business & Law Score (Survivor Teal)',
            data: lawScores,
            borderColor: PALETTE.tealVibrant,
            backgroundColor: 'rgba(45, 212, 191, 0.12)',
            fill: true,
            tension: 0.35,
            pointRadius: 6,
            pointHoverRadius: 9,
            pointBackgroundColor: PALETTE.tealVibrant,
            borderWidth: 2.5
          },
          {
            label: 'Night Walking Safety Perception (Hydrangea Purple)',
            data: safetyScores,
            borderColor: PALETTE.purpleVibrant,
            backgroundColor: 'rgba(168, 85, 247, 0.12)',
            fill: true,
            tension: 0.35,
            pointRadius: 6,
            pointHoverRadius: 9,
            pointBackgroundColor: PALETTE.purpleVibrant,
            borderWidth: 2.5
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              color: PALETTE.textLight,
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 14
            }
          },
          tooltip: {
            callbacks: {
              afterBody: function () {
                return "The Legal-Reality Gap: Strong statutory protections on paper do not automatically guarantee safety in public spaces.";
              }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: PALETTE.textLight }
          },
          y: {
            min: 0,
            max: 105,
            grid: { color: PALETTE.darkGrid },
            ticks: { color: PALETTE.textMuted }
          }
        }
      }
    });
  }

  /**
   * Chart 5: Interactive 20-Year Time Slider (2004 - 2024)
   * Visualizing SDG 5 indicator trajectory over the past 20 years
   */
  function initTimeSliderChart() {
    const ctx = document.getElementById('chart-timeline-canvas');
    const slider = document.getElementById('sdg-time-slider');
    const yearDisplay = document.getElementById('timeline-year-display');
    const noteDisplay = document.getElementById('timeline-note-display');

    if (!ctx || typeof Chart === 'undefined' || !window.DataService) return;

    const timelineData = window.DataService.getTimelineData();
    const years = timelineData.years;

    const parliament = timelineData.indicators.parliament.values;
    const payGap = timelineData.indicators.payGap.values;
    const legal = timelineData.indicators.legalProtectionIndex.values;

    if (timelineChartInstance) {
      timelineChartInstance.destroy();
    }

    timelineChartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: years.map(y => y.toString()),
        datasets: [
          {
            label: 'Legal Protection Score (0-100) — Survivor Teal',
            data: legal,
            borderColor: PALETTE.tealVibrant,
            backgroundColor: 'transparent',
            borderWidth: 3,
            tension: 0.25,
            pointRadius: 6,
            pointHoverRadius: 10,
            pointBackgroundColor: PALETTE.tealVibrant
          },
          {
            label: 'Women in Parliaments (%) — Hydrangea Purple',
            data: parliament,
            borderColor: PALETTE.purpleVibrant,
            backgroundColor: 'transparent',
            borderWidth: 3,
            tension: 0.25,
            pointRadius: 6,
            pointHoverRadius: 10,
            pointBackgroundColor: PALETTE.purpleVibrant
          },
          {
            label: 'Global Gender Pay Gap (%) — Coral Alert',
            data: payGap,
            borderColor: PALETTE.coralUrgent,
            backgroundColor: 'transparent',
            borderWidth: 2.5,
            borderDash: [5, 5],
            tension: 0.25,
            pointRadius: 6,
            pointHoverRadius: 10,
            pointBackgroundColor: PALETTE.coralUrgent
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              color: PALETTE.textLight,
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 16
            }
          },
          tooltip: {
            mode: 'index',
            intersect: false
          }
        },
        scales: {
          x: {
            grid: { color: PALETTE.darkGrid },
            ticks: { color: PALETTE.textLight, font: { weight: '600' } }
          },
          y: {
            min: 0,
            max: 100,
            grid: { color: PALETTE.darkGrid },
            ticks: {
              callback: val => val + (val <= 35 ? '%' : ' pts'),
              color: PALETTE.textMuted
            }
          }
        }
      }
    });

    if (slider) {
      const yearValues = [2004, 2009, 2014, 2019, 2024];
      const milestoneNotes = {
        2004: "2004 Baseline: Women held under 16% of global parliamentary seats; widespread absence of statutory protections against domestic coercive control.",
        2009: "2009 Progress: MDG 3 advanced primary school parity, but structural wage disparities remained entrenched at 24.2%.",
        2014: "2014 Agenda Prep: Global consensus identified unpaid care burdens and public harassment as systemic barriers to parity.",
        2019: "2019 Acceleration: The #MeToo and Ni Una Menos movements triggered legislative overhauls and sexual violence reforms in 40+ countries.",
        2024: "2024 Current Telemetry: Legal protections have reached 77.9/100, but public night safety and equal pay require intensified active allyship."
      };

      slider.addEventListener('input', (e) => {
        const step = parseInt(e.target.value, 10);
        const selectedYear = yearValues[step];

        if (yearDisplay) yearDisplay.textContent = selectedYear;
        if (noteDisplay) noteDisplay.textContent = milestoneNotes[selectedYear];

        if (timelineChartInstance) {
          timelineChartInstance.data.datasets.forEach(dataset => {
            dataset.pointRadius = dataset.data.map((_, i) => (i === step ? 11 : 5));
          });
          timelineChartInstance.update();
        }

        if (window.SoundFX) {
          window.SoundFX.playTealChime(360 + step * 60);
        }
      });
    }
  }

  /**
   * Country Explorer Scorecard Selector
   */
  function setupCountryExplorer() {
    const select = document.getElementById('country-select');
    if (!select || !window.DataService) return;

    const countries = window.DataService.getPayGapComparison();

    select.innerHTML = '';
    countries.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.code;
      opt.textContent = `${c.country} (${c.code})`;
      if (c.code === 'GBR') opt.selected = true;
      select.appendChild(opt);
    });

    select.addEventListener('change', (e) => {
      const code = e.target.value;
      const match = countries.find(c => c.code === code);
      if (match) {
        updateCountryScorecard(match);
      }
    });

    const initialMatch = countries.find(c => c.code === 'GBR') || countries[0];
    if (initialMatch) {
      updateCountryScorecard(initialMatch);
    }
  }

  function updateCountryScorecard(data) {
    const elName = document.getElementById('sc-country-name');
    const elPay = document.getElementById('sc-paygap');
    const elLabor = document.getElementById('sc-labor');
    const elParl = document.getElementById('sc-parliament');
    const elSafety = document.getElementById('sc-night-safety');
    const elLaw = document.getElementById('sc-law-score');

    if (elName) elName.textContent = data.country;
    if (elPay) elPay.textContent = `${data.payGap}%`;
    if (elLabor) elLabor.textContent = `${data.femaleLabor}%`;
    if (elParl) elParl.textContent = `${data.parliament}%`;
    if (elSafety) elSafety.textContent = `${data.safetyWalkWomen}%`;
    if (elLaw) elLaw.textContent = `${data.lawScore || 85.0}/100`;
  }

  /**
   * Dual-Country Parity Comparator Tool
   */
  function setupCountryComparator() {
    const selectA = document.getElementById('comp-country-a');
    const selectB = document.getElementById('comp-country-b');
    if (!selectA || !selectB || !window.DataService) return;

    const countries = window.DataService.getPayGapComparison();

    selectA.innerHTML = '';
    selectB.innerHTML = '';

    countries.forEach((c) => {
      const optA = document.createElement('option');
      optA.value = c.code;
      optA.textContent = `${c.country} (${c.code})`;
      if (c.code === 'GBR') optA.selected = true;
      selectA.appendChild(optA);

      const optB = document.createElement('option');
      optB.value = c.code;
      optB.textContent = `${c.country} (${c.code})`;
      if (c.code === 'USA') optB.selected = true;
      selectB.appendChild(optB);
    });

    function formatDelta(valA, valB, codeA, codeB, unit = 'pp', decimals = 1) {
      const rawDiff = valA - valB;
      if (Math.abs(rawDiff) < 0.05) {
        return `Tied (0 ${unit})`;
      }
      const formatted = rawDiff.toFixed(decimals);
      return `${codeA} ${rawDiff > 0 ? '+' : ''}${formatted} ${unit}`;
    }

    function computeParityScore(d) {
      // Composite Equal Ground Index (0-100) across all 5 indicators
      const payScore = Math.max(0, 100 - d.payGap * 2.5);
      const laborScore = Math.min(100, (d.femaleLabor / 80) * 100);
      const parlScore = Math.min(100, (d.parliament / 50) * 100);
      const safetyScore = Math.min(100, d.safetyWalkWomen);
      const lawScore = d.lawScore || 85.0;
      return Math.round((payScore + laborScore + parlScore + safetyScore + lawScore) / 5);
    }

    function setDuelWinner(rowId, aWins, isTie) {
      const row = document.getElementById(rowId);
      if (!row) return;
      row.classList.toggle('leads-a', !isTie && aWins);
      row.classList.toggle('leads-b', !isTie && !aWins);
    }

    function renderComparison() {
      const codeA = selectA.value;
      const codeB = selectB.value;
      const dataA = countries.find(c => c.code === codeA) || countries[0];
      const dataB = countries.find(c => c.code === codeB) || countries[1];

      // Update Composite Parity Scores & Live Animated Balance Beam
      const parityA = computeParityScore(dataA);
      const parityB = computeParityScore(dataB);
      const elScoreA = document.getElementById('comp-score-a');
      const elScoreB = document.getElementById('comp-score-b');
      const elCodeA = document.getElementById('comp-beam-code-a');
      const elCodeB = document.getElementById('comp-beam-code-b');
      const beam = document.getElementById('comp-balance-beam');
      const verdict = document.getElementById('comp-scale-verdict');

      if (elScoreA) elScoreA.textContent = parityA;
      if (elScoreB) elScoreB.textContent = parityB;
      if (elCodeA) elCodeA.textContent = dataA.code;
      if (elCodeB) elCodeB.textContent = dataB.code;
      const elBeamScoreA = document.getElementById('comp-beam-score-a');
      const elBeamScoreB = document.getElementById('comp-beam-score-b');
      if (elBeamScoreA) elBeamScoreA.textContent = parityA;
      if (elBeamScoreB) elBeamScoreB.textContent = parityB;

      const scoreDiff = parityA - parityB;
      // Tilt beam smoothly toward the stronger parity side (clamped to +/- 14deg)
      const tiltDeg = Math.max(-14, Math.min(14, -scoreDiff * 0.75));
      if (beam) {
        beam.style.transform = `rotate(${tiltDeg.toFixed(1)}deg)`;
      }
      if (verdict) {
        if (Math.abs(scoreDiff) < 1) {
          verdict.textContent = `Level Footing: ${dataA.country} & ${dataB.country} are tied at ${parityA}/100`;
        } else if (scoreDiff > 0) {
          verdict.textContent = `${dataA.country} leads by +${scoreDiff} pts on Equal Ground`;
        } else {
          verdict.textContent = `${dataB.country} leads by +${Math.abs(scoreDiff)} pts on Equal Ground`;
        }
      }

      // Sync active preset pills
      document.querySelectorAll('.comp-preset-pill').forEach((pill) => {
        const match = pill.getAttribute('data-a') === dataA.code && pill.getAttribute('data-b') === dataB.code;
        pill.classList.toggle('active', match);
      });

      // Pay Gap (Lower is better)
      const diffPay = dataA.payGap - dataB.payGap;
      const elDeltaPay = document.getElementById('comp-delta-paygap');
      const barPayA = document.getElementById('comp-bar-pay-a');
      const barPayB = document.getElementById('comp-bar-pay-b');
      const valPayA = document.getElementById('comp-val-pay-a');
      const valPayB = document.getElementById('comp-val-pay-b');
      if (elDeltaPay) {
        elDeltaPay.textContent = formatDelta(dataA.payGap, dataB.payGap, dataA.code, dataB.code, 'pp', 1);
        elDeltaPay.style.color = diffPay <= 0 ? 'var(--teal-primary)' : 'var(--purple-primary)';
      }
      if (barPayA) barPayA.style.width = `${Math.min((dataA.payGap / 35) * 100, 100)}%`;
      if (barPayB) barPayB.style.width = `${Math.min((dataB.payGap / 35) * 100, 100)}%`;
      if (valPayA) valPayA.textContent = `${dataA.payGap}%`;
      if (valPayB) valPayB.textContent = `${dataB.payGap}%`;
      setDuelWinner('duel-row-pay', diffPay < 0, Math.abs(diffPay) < 0.05);

      // Female Labor
      const diffLabor = dataA.femaleLabor - dataB.femaleLabor;
      const elDeltaLabor = document.getElementById('comp-delta-labor');
      const barLaborA = document.getElementById('comp-bar-labor-a');
      const barLaborB = document.getElementById('comp-bar-labor-b');
      const valLaborA = document.getElementById('comp-val-labor-a');
      const valLaborB = document.getElementById('comp-val-labor-b');
      if (elDeltaLabor) {
        elDeltaLabor.textContent = formatDelta(dataA.femaleLabor, dataB.femaleLabor, dataA.code, dataB.code, 'pp', 1);
        elDeltaLabor.style.color = diffLabor >= 0 ? 'var(--teal-primary)' : 'var(--purple-primary)';
      }
      if (barLaborA) barLaborA.style.width = `${Math.min(dataA.femaleLabor, 100)}%`;
      if (barLaborB) barLaborB.style.width = `${Math.min(dataB.femaleLabor, 100)}%`;
      if (valLaborA) valLaborA.textContent = `${dataA.femaleLabor}%`;
      if (valLaborB) valLaborB.textContent = `${dataB.femaleLabor}%`;
      setDuelWinner('duel-row-labor', diffLabor > 0, Math.abs(diffLabor) < 0.05);

      // Parliament
      const diffParl = dataA.parliament - dataB.parliament;
      const elDeltaParl = document.getElementById('comp-delta-parl');
      const barParlA = document.getElementById('comp-bar-parl-a');
      const barParlB = document.getElementById('comp-bar-parl-b');
      const valParlA = document.getElementById('comp-val-parl-a');
      const valParlB = document.getElementById('comp-val-parl-b');
      if (elDeltaParl) {
        elDeltaParl.textContent = formatDelta(dataA.parliament, dataB.parliament, dataA.code, dataB.code, 'pp', 1);
        elDeltaParl.style.color = diffParl >= 0 ? 'var(--teal-primary)' : 'var(--purple-primary)';
      }
      if (barParlA) barParlA.style.width = `${Math.min((dataA.parliament / 65) * 100, 100)}%`;
      if (barParlB) barParlB.style.width = `${Math.min((dataB.parliament / 65) * 100, 100)}%`;
      if (valParlA) valParlA.textContent = `${dataA.parliament}%`;
      if (valParlB) valParlB.textContent = `${dataB.parliament}%`;
      setDuelWinner('duel-row-parl', diffParl > 0, Math.abs(diffParl) < 0.05);

      // Night Safety
      const diffSafety = dataA.safetyWalkWomen - dataB.safetyWalkWomen;
      const elDeltaSafety = document.getElementById('comp-delta-safety');
      const barSafetyA = document.getElementById('comp-bar-safety-a');
      const barSafetyB = document.getElementById('comp-bar-safety-b');
      const valSafetyA = document.getElementById('comp-val-safety-a');
      const valSafetyB = document.getElementById('comp-val-safety-b');
      if (elDeltaSafety) {
        elDeltaSafety.textContent = formatDelta(dataA.safetyWalkWomen, dataB.safetyWalkWomen, dataA.code, dataB.code, 'pp', 0);
        elDeltaSafety.style.color = diffSafety >= 0 ? 'var(--teal-primary)' : 'var(--purple-primary)';
      }
      if (barSafetyA) barSafetyA.style.width = `${Math.min(dataA.safetyWalkWomen, 100)}%`;
      if (barSafetyB) barSafetyB.style.width = `${Math.min(dataB.safetyWalkWomen, 100)}%`;
      if (valSafetyA) valSafetyA.textContent = `${dataA.safetyWalkWomen}%`;
      if (valSafetyB) valSafetyB.textContent = `${dataB.safetyWalkWomen}%`;
      setDuelWinner('duel-row-safety', diffSafety > 0, Math.abs(diffSafety) < 0.05);

      // Legal Protection
      const scoreA = dataA.lawScore || 85.0;
      const scoreB = dataB.lawScore || 85.0;
      const diffLaw = scoreA - scoreB;
      const elDeltaLaw = document.getElementById('comp-delta-law');
      const barLawA = document.getElementById('comp-bar-law-a');
      const barLawB = document.getElementById('comp-bar-law-b');
      const valLawA = document.getElementById('comp-val-law-a');
      const valLawB = document.getElementById('comp-val-law-b');
      if (elDeltaLaw) {
        elDeltaLaw.textContent = formatDelta(scoreA, scoreB, dataA.code, dataB.code, 'pts', 1);
        elDeltaLaw.style.color = diffLaw >= 0 ? 'var(--teal-primary)' : 'var(--purple-primary)';
      }
      if (barLawA) barLawA.style.width = `${Math.min(scoreA, 100)}%`;
      if (barLawB) barLawB.style.width = `${Math.min(scoreB, 100)}%`;
      if (valLawA) valLawA.textContent = `${scoreA}`;
      if (valLawB) valLawB.textContent = `${scoreB}`;
      setDuelWinner('duel-row-law', diffLaw > 0, Math.abs(diffLaw) < 0.05);
    }

    selectA.addEventListener('change', renderComparison);
    selectB.addEventListener('change', renderComparison);

    // Quick Preset Matchups
    document.querySelectorAll('.comp-preset-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const a = pill.getAttribute('data-a');
        const b = pill.getAttribute('data-b');
        if (a) selectA.value = a;
        if (b) selectB.value = b;
        renderComparison();
      });
    });

    // Swap Sides button
    const swapBtn = document.getElementById('btn-comp-swap');
    if (swapBtn) {
      swapBtn.addEventListener('click', () => {
        const tmp = selectA.value;
        selectA.value = selectB.value;
        selectB.value = tmp;
        renderComparison();
      });
    }

    // Surprise Matchup (Randomize two distinct countries)
    const randBtn = document.getElementById('btn-comp-random');
    if (randBtn && countries.length >= 2) {
      randBtn.addEventListener('click', () => {
        const idxA = Math.floor(Math.random() * countries.length);
        let idxB = Math.floor(Math.random() * countries.length);
        while (idxB === idxA) {
          idxB = Math.floor(Math.random() * countries.length);
        }
        selectA.value = countries[idxA].code;
        selectB.value = countries[idxB].code;
        renderComparison();
      });
    }

    renderComparison();

    window._equalGroundComparePair = function (codeA, codeB) {
      if (!selectA || !selectB) return;
      if (codeA) selectA.value = codeA;
      if (codeB) selectB.value = codeB;
      renderComparison();
    };
  }

  function comparePair(codeA, codeB) {
    if (typeof window._equalGroundComparePair === 'function') {
      window._equalGroundComparePair(codeA, codeB);
    }
  }

  function init() {
    setDefaultChartGlobals();
    initViolenceChart();
    initPayGapChart();
    initSafetyChart();
    initJusticeChart();
    initTimeSliderChart();
    setupCountryExplorer();
    setupCountryComparator();
  }

  return {
    init,
    updateCountryScorecard,
    comparePair
  };
})();

if (typeof window !== 'undefined') {
  window.ChartsApp = ChartsApp;
}
