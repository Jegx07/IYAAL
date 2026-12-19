// COMING-SOON-OVERLAY:START
// Master switch: set to false to completely restore the original site.
const COMING_SOON_ENABLED = true;

// Change the event reveal date and time below (ISO 8601 format with +05:30 IST offset).
const REVEAL_AT = "2027-01-01T00:00:00+05:30";

(function cs_init() {
  'use strict';

  if (!COMING_SOON_ENABLED) return;
  if (document.getElementById('cs-overlay')) return;

  var cs_reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  var cs_targetMs = Date.parse(REVEAL_AT);
  var cs_hasValidDate = Number.isFinite(cs_targetMs);

  // Lock page scroll immediately
  document.documentElement.classList.add('cs-active');
  if (document.body) {
    document.body.classList.add('cs-active');
  }
  try {
    window.scrollTo(0, 0);
  } catch (cs_err) {
    // Ignore scroll errors in restricted environments
  }

  // Mark every existing site element behind the overlay as inert and hidden from assistive tech
  var cs_ignoredTags = { SCRIPT: true, STYLE: true, LINK: true, META: true, NOSCRIPT: true };
  var cs_lockedNodes = [];

  function cs_lockNode(cs_node) {
    if (!cs_node || cs_node.nodeType !== 1) return;
    if (cs_node.id === 'cs-overlay') return;
    if (cs_ignoredTags[cs_node.tagName]) return;
    if (cs_lockedNodes.indexOf(cs_node) !== -1) return;

    cs_node.setAttribute('aria-hidden', 'true');
    cs_node.setAttribute('inert', '');
    try {
      cs_node.inert = true;
    } catch (cs_err) {
      // Fallback attribute already set
    }
    cs_lockedNodes.push(cs_node);
  }

  function cs_pauseMediaAndAnimations() {
    var cs_mediaList = document.querySelectorAll('video, audio');
    for (var cs_i = 0; cs_i < cs_mediaList.length; cs_i += 1) {
      try {
        cs_mediaList[cs_i].pause();
      } catch (cs_err) {
        // Ignore media pause failures
      }
    }

    if (window.__iyaalScene && typeof window.__iyaalScene.setPaused === 'function') {
      try {
        window.__iyaalScene.setPaused(true);
      } catch (cs_err) {
        // Ignore scene pause failures
      }
    }

    if (window.__iyaalMotion && typeof window.__iyaalMotion.getLenis === 'function') {
      try {
        var cs_lenis = window.__iyaalMotion.getLenis();
        if (cs_lenis && typeof cs_lenis.stop === 'function') {
          cs_lenis.stop();
        }
      } catch (cs_err) {
        // Ignore Lenis stop failures
      }
    }
  }

  // Build overlay markup with strictly cs- prefixed identifiers
  var cs_overlay = document.createElement('div');
  cs_overlay.id = 'cs-overlay';
  cs_overlay.setAttribute('role', 'region');
  cs_overlay.setAttribute('aria-label', 'IYAAL AI — Revealing soon');
  cs_overlay.setAttribute('tabindex', '-1');

  cs_overlay.innerHTML = [
    '<div class="cs-fx-layer" aria-hidden="true">',
    '  <div class="cs-floor-glow"></div>',
    '  <div class="cs-ring-backdrop"></div>',
    '  <div class="cs-sweep"></div>',
    '  <div class="cs-scanlines"></div>',
    '  <div class="cs-grain"></div>',
    '  <div class="cs-vignette"></div>',
    '</div>',

    '<header class="cs-header">',
    '  <div class="cs-brand">',
    '    <img class="cs-brand-mark" src="assets/svg/iyaal-icon-dark-theme.svg" alt="" width="32" height="32" decoding="async">',
    '    <span class="cs-brand-name">IYAAL AI</span>',
    '  </div>',
    '  <p class="cs-tagline">Intelligence, Your Adaptive AI Layer</p>',
    '</header>',

    '<main class="cs-stage">',
    '  <div class="cs-copy">',
    '    <h1 class="cs-headline">Something adaptive is coming.</h1>',
    '    <p class="cs-desc">One workspace for conversations, specialized agents, deep research and MCP tools. Built for reliable real-world execution.</p>',
    '  </div>',

    '  <div class="cs-status" id="cs-status">',
    '    <span class="cs-status-dot" aria-hidden="true"></span>',
    '    <span id="cs-status-text">Revealing soon</span>',
    '  </div>',

    '  <div class="cs-countdown" id="cs-countdown" role="timer" aria-live="off" aria-label="Countdown to reveal">',
    '    <div class="cs-block">',
    '      <span class="cs-value" id="cs-days">00</span>',
    '      <span class="cs-label">DAYS</span>',
    '    </div>',
    '    <div class="cs-block">',
    '      <span class="cs-value" id="cs-hours">00</span>',
    '      <span class="cs-label">HOURS</span>',
    '    </div>',
    '    <div class="cs-block">',
    '      <span class="cs-value" id="cs-minutes">00</span>',
    '      <span class="cs-label">MINUTES</span>',
    '    </div>',
    '    <div class="cs-block cs-block--seconds" id="cs-sec-block">',
    '      <svg class="cs-sec-ring" id="cs-sec-ring" viewBox="0 0 200 180" aria-hidden="true">',
    '        <rect class="cs-sec-track" id="cs-sec-track" x="1" y="1" width="198" height="178" rx="16" ry="16" pathLength="60"></rect>',
    '        <rect class="cs-sec-progress" id="cs-sec-progress" x="1" y="1" width="198" height="178" rx="16" ry="16" pathLength="60" stroke-dasharray="60" stroke-dashoffset="60"></rect>',
    '      </svg>',
    '      <span class="cs-value" id="cs-seconds">00</span>',
    '      <span class="cs-label">SECONDS</span>',
    '    </div>',
    '  </div>',
    '  <div class="cs-sr-only" id="cs-sr-status" aria-live="polite" aria-atomic="true"></div>',
    '</main>',

    '<footer class="cs-footer">',
    '  <span class="cs-footer-rule" aria-hidden="true"></span>',
    '  <p class="cs-footer-line">You are seeing it first.</p>',
    '</footer>'
  ].join('\n');

  // Lock existing body children and mount overlay
  var cs_children = document.body.children;
  for (var cs_idx = 0; cs_idx < cs_children.length; cs_idx += 1) {
    cs_lockNode(cs_children[cs_idx]);
  }
  document.body.appendChild(cs_overlay);

  // Move focus cleanly onto the overlay so keyboard users cannot interact underneath
  try {
    cs_overlay.focus({ preventScroll: true });
  } catch (cs_err) {
    // Ignore focus errors
  }

  // Watch for any elements appended later by site scripts (e.g., cursor helpers)
  if ('MutationObserver' in window) {
    var cs_bodyObserver = new MutationObserver(function (cs_mutations) {
      for (var cs_m = 0; cs_m < cs_mutations.length; cs_m += 1) {
        var cs_added = cs_mutations[cs_m].addedNodes;
        for (var cs_n = 0; cs_n < cs_added.length; cs_n += 1) {
          cs_lockNode(cs_added[cs_n]);
        }
      }
    });
    cs_bodyObserver.observe(document.body, { childList: true });
  }

  // Block scrolling and Tab navigation away from the overlay
  var cs_blockedScrollKeys = {
    ArrowUp: true,
    ArrowDown: true,
    ArrowLeft: true,
    ArrowRight: true,
    PageUp: true,
    PageDown: true,
    Home: true,
    End: true,
    ' ': true
  };

  window.addEventListener('wheel', function (cs_e) {
    cs_e.preventDefault();
  }, { passive: false, capture: true });

  window.addEventListener('touchmove', function (cs_e) {
    cs_e.preventDefault();
  }, { passive: false, capture: true });

  window.addEventListener('keydown', function (cs_e) {
    if (cs_e.key === 'Tab' || cs_blockedScrollKeys[cs_e.key]) {
      cs_e.preventDefault();
      cs_e.stopPropagation();
    }
  }, true);

  window.addEventListener('scroll', function () {
    if (window.scrollY !== 0 || window.scrollX !== 0) {
      window.scrollTo(0, 0);
    }
  }, { passive: true });

  // Pause module-loaded WebGL scene / Lenis / any video as soon as they initialize
  cs_pauseMediaAndAnimations();
  var cs_pauseAttempts = 0;
  var cs_pauseTimer = window.setInterval(function () {
    cs_pauseAttempts += 1;
    cs_pauseMediaAndAnimations();
    var cs_sceneReady = Boolean(window.__iyaalScene);
    var cs_motionReady = Boolean(window.__iyaalMotion);
    if ((cs_sceneReady && cs_motionReady) || cs_pauseAttempts >= 40) {
      window.clearInterval(cs_pauseTimer);
    }
  }, 125);

  window.addEventListener('DOMContentLoaded', cs_pauseMediaAndAnimations);
  window.addEventListener('load', cs_pauseMediaAndAnimations);

  // DOM references for countdown
  var cs_daysEl = document.getElementById('cs-days');
  var cs_hoursEl = document.getElementById('cs-hours');
  var cs_minutesEl = document.getElementById('cs-minutes');
  var cs_secondsEl = document.getElementById('cs-seconds');
  var cs_statusTextEl = document.getElementById('cs-status-text');
  var cs_countdownEl = document.getElementById('cs-countdown');
  var cs_srStatusEl = document.getElementById('cs-sr-status');
  var cs_secBlockEl = document.getElementById('cs-sec-block');
  var cs_secRingEl = document.getElementById('cs-sec-ring');
  var cs_secTrackEl = document.getElementById('cs-sec-track');
  var cs_secProgressEl = document.getElementById('cs-sec-progress');

  // Keep SVG seconds ring geometry crisp with exact circular corners at every viewport size
  function cs_syncRingGeometry() {
    if (!cs_secBlockEl || !cs_secRingEl || !cs_secTrackEl || !cs_secProgressEl) return;
    var cs_rect = cs_secBlockEl.getBoundingClientRect();
    var cs_w = Math.max(40, Math.round(cs_rect.width + 2));
    var cs_h = Math.max(40, Math.round(cs_rect.height + 2));
    var cs_radius = parseFloat(window.getComputedStyle(cs_secBlockEl).borderTopLeftRadius) || 14;
    var cs_rx = Math.min(cs_radius, (cs_w - 4) / 2, (cs_h - 4) / 2);

    cs_secRingEl.setAttribute('viewBox', '0 0 ' + cs_w + ' ' + cs_h);
    var cs_rects = [cs_secTrackEl, cs_secProgressEl];
    for (var cs_r = 0; cs_r < cs_rects.length; cs_r += 1) {
      cs_rects[cs_r].setAttribute('x', '1');
      cs_rects[cs_r].setAttribute('y', '1');
      cs_rects[cs_r].setAttribute('width', String(cs_w - 2));
      cs_rects[cs_r].setAttribute('height', String(cs_h - 2));
      cs_rects[cs_r].setAttribute('rx', String(cs_rx));
      cs_rects[cs_r].setAttribute('ry', String(cs_rx));
    }
  }

  cs_syncRingGeometry();
  if ('ResizeObserver' in window && cs_secBlockEl) {
    var cs_ringObserver = new ResizeObserver(cs_syncRingGeometry);
    cs_ringObserver.observe(cs_secBlockEl);
  } else {
    window.addEventListener('resize', cs_syncRingGeometry, { passive: true });
  }

  function cs_pad2(cs_num) {
    var cs_s = String(Math.max(0, Math.floor(cs_num)));
    return cs_s.length < 2 ? '0' + cs_s : cs_s;
  }

  function cs_triggerTick(cs_el) {
    if (!cs_el || cs_reducedMotionQuery.matches) return;
    cs_el.classList.remove('cs-tick');
    // Force layout flush so the subtle tick flicker restarts cleanly
    void cs_el.offsetWidth;
    cs_el.classList.add('cs-tick');
  }

  var cs_prevValues = { d: null, h: null, m: null, s: null };
  var cs_lastAnnouncedMinuteKey = null;
  var cs_tickTimerId = null;
  var cs_isLive = false;

  function cs_formatSrMessage(cs_d, cs_h, cs_m) {
    var cs_parts = [];
    if (cs_d > 0) cs_parts.push(cs_d + (cs_d === 1 ? ' day' : ' days'));
    if (cs_h > 0 || cs_d > 0) cs_parts.push(cs_h + (cs_h === 1 ? ' hour' : ' hours'));
    cs_parts.push(cs_m + (cs_m === 1 ? ' minute' : ' minutes'));
    return 'Revealing in ' + cs_parts.join(', ');
  }

  function cs_applyLiveState() {
    cs_isLive = true;
    cs_overlay.classList.add('cs-is-live');
    if (cs_daysEl) cs_daysEl.textContent = '00';
    if (cs_hoursEl) cs_hoursEl.textContent = '00';
    if (cs_minutesEl) cs_minutesEl.textContent = '00';
    if (cs_secondsEl) cs_secondsEl.textContent = '00';
    if (cs_statusTextEl) cs_statusTextEl.textContent = 'Signal live';
    if (cs_secProgressEl) cs_secProgressEl.setAttribute('stroke-dashoffset', '0');
    if (cs_countdownEl) cs_countdownEl.setAttribute('aria-label', 'Signal live');
    if (cs_srStatusEl) cs_srStatusEl.textContent = 'Signal live';
    if (cs_tickTimerId !== null) {
      window.clearTimeout(cs_tickTimerId);
      cs_tickTimerId = null;
    }
  }

  function cs_updateCountdown() {
    if (!cs_hasValidDate) {
      cs_applyLiveState();
      return;
    }

    var cs_now = Date.now();
    var cs_remainingMs = Math.max(0, cs_targetMs - cs_now);

    if (cs_remainingMs <= 0) {
      cs_applyLiveState();
      return;
    }

    var cs_totalSeconds = Math.floor(cs_remainingMs / 1000);
    var cs_days = Math.floor(cs_totalSeconds / 86400);
    var cs_hours = Math.floor((cs_totalSeconds % 86400) / 3600);
    var cs_minutes = Math.floor((cs_totalSeconds % 3600) / 60);
    var cs_seconds = cs_totalSeconds % 60;

    var cs_dStr = cs_pad2(cs_days);
    var cs_hStr = cs_pad2(cs_hours);
    var cs_mStr = cs_pad2(cs_minutes);
    var cs_sStr = cs_pad2(cs_seconds);

    if (cs_daysEl && cs_prevValues.d !== cs_dStr) {
      cs_daysEl.textContent = cs_dStr;
      if (cs_prevValues.d !== null) cs_triggerTick(cs_daysEl);
      cs_prevValues.d = cs_dStr;
    }
    if (cs_hoursEl && cs_prevValues.h !== cs_hStr) {
      cs_hoursEl.textContent = cs_hStr;
      if (cs_prevValues.h !== null) cs_triggerTick(cs_hoursEl);
      cs_prevValues.h = cs_hStr;
    }
    if (cs_minutesEl && cs_prevValues.m !== cs_mStr) {
      cs_minutesEl.textContent = cs_mStr;
      if (cs_prevValues.m !== null) cs_triggerTick(cs_minutesEl);
      cs_prevValues.m = cs_mStr;
    }
    if (cs_secondsEl && cs_prevValues.s !== cs_sStr) {
      cs_secondsEl.textContent = cs_sStr;
      if (cs_prevValues.s !== null) cs_triggerTick(cs_secondsEl);
      cs_prevValues.s = cs_sStr;
    }

    // Thin progress ring around seconds sweeps from 0 (at 60s) to full (at 0s)
    if (cs_secProgressEl) {
      var cs_elapsedInMinute = 60 - cs_seconds;
      if (cs_elapsedInMinute === 60) cs_elapsedInMinute = 0;
      var cs_offset = 60 - cs_elapsedInMinute;
      cs_secProgressEl.setAttribute('stroke-dashoffset', String(cs_offset));
    }

    // Update screen readers at most once per minute (never every second)
    var cs_minuteKey = cs_days + ':' + cs_hours + ':' + cs_minutes;
    if (cs_lastAnnouncedMinuteKey !== cs_minuteKey) {
      cs_lastAnnouncedMinuteKey = cs_minuteKey;
      var cs_srText = cs_formatSrMessage(cs_days, cs_hours, cs_minutes);
      if (cs_countdownEl) cs_countdownEl.setAttribute('aria-label', cs_srText);
      if (cs_srStatusEl) cs_srStatusEl.textContent = cs_srText;
    }

    // Schedule next tick aligned to real wall-clock second boundary
    if (cs_tickTimerId !== null) {
      window.clearTimeout(cs_tickTimerId);
    }
    var cs_delay = 1000 - (cs_now % 1000) + 15;
    cs_tickTimerId = window.setTimeout(cs_updateCountdown, cs_delay);
  }

  function cs_resync() {
    cs_pauseMediaAndAnimations();
    cs_syncRingGeometry();
    if (!cs_isLive) {
      cs_updateCountdown();
    }
  }

  // Initial render + wake-up resync after tab sleeps or bfcache restore
  cs_updateCountdown();
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) cs_resync();
  });
  window.addEventListener('focus', cs_resync);
  window.addEventListener('pageshow', cs_resync);
})();
// COMING-SOON-OVERLAY:END
