/* ==================== MOTION ====================
 * Scroll reveal, parallax, magnetic buttons, card tilt, word rotator.
 *
 * Two hard rules:
 *   1. prefers-reduced-motion: reduce  -> nothing here attaches at all.
 *   2. Pointer effects are gated on (pointer: fine) so phones never run
 *      handlers that can't fire.
 * ================================================ */

const Motion = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;

  let revealObserver = null;
  let rotatorTimer = null;

  /* ---------- scroll reveal ---------- */

  function initReveal() {
    if (reduced) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
      return;
    }
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // one-shot
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    observeAll();
  }

  // Called again after each view switch - new nodes need observing.
  function observeAll(root = document) {
    if (reduced) {
      root.querySelectorAll('.reveal:not(.visible)').forEach((el) => el.classList.add('visible'));
      return;
    }
    if (!revealObserver) return;
    root.querySelectorAll('.reveal:not(.visible)').forEach((el) => revealObserver.observe(el));
  }

  // The active view is visible immediately on load/switch; don't wait for a
  // scroll that may never come on a short page.
  function revealNow(root) {
    if (!root) return;
    requestAnimationFrame(() => {
      root.querySelectorAll('.reveal').forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top < innerHeight * 0.92) el.classList.add('visible');
      });
    });
  }

  /* ---------- scroll-driven bits (one rAF loop, passive listeners) ---------- */

  function initScroll() {
    const header = document.getElementById('site-header');
    const progress = document.querySelector('.scroll-progress i');
    let ticking = false;

    const update = () => {
      const y = scrollY;
      header.classList.toggle('scrolled', y > 50);

      if (progress && !reduced) {
        const max = document.documentElement.scrollHeight - innerHeight;
        progress.style.setProperty('--progress', max > 0 ? (y / max).toFixed(4) : 0);
      }
      ticking = false;
    };

    addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });

    update();
  }

  /* ---------- pointer effects ---------- */

  function initPointer() {
    if (reduced || !finePointer) return;

    const orbs = [...document.querySelectorAll('.orb')];
    let mx = 0, my = 0, queued = false;

    const apply = () => {
      // Each orb drifts at a different depth for a parallax feel.
      orbs.forEach((orb, i) => {
        const depth = (i + 1) * 9;
        orb.style.setProperty('--px', `${-mx * depth}px`);
        orb.style.setProperty('--py', `${-my * depth}px`);
      });
      queued = false;
    };

    addEventListener('pointermove', (e) => {
      mx = (e.clientX / innerWidth) - 0.5;
      my = (e.clientY / innerHeight) - 0.5;

      // Card glow follows the cursor; set on the hovered card only.
      const card = e.target.closest?.('.card');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }

      if (queued) return;
      queued = true;
      requestAnimationFrame(apply);
    }, { passive: true });

    initMagnetic();
    initTilt();
  }

  /* Pointer-driven transforms (magnetic buttons, card tilt) share one rule: the
   * pointer is judged against the element's RESTING box, never its moved one.
   *
   * Judging by the moved box is what made these effects glitchy. A card that
   * lifts 4px slides out from under a cursor parked near its bottom edge, so the
   * browser reports the pointer as having left, the card drops back, the pointer
   * is over it again, and it lifts again - a flicker loop. And `pointerout`
   * bubbles from every child, so crossing from a card onto its own button or
   * icon reset the whole card mid-hover.
   *
   * So: on first contact the resting box is measured once (page coordinates, so
   * scrolling cannot stale it), the effect is computed from that box, and it only
   * ends when the pointer leaves that box (or the window, or the element is gone).
   * `is-hover` mirrors :hover for the same period, so the CSS hover styling does
   * not flicker in the strip the moved element no longer covers. */
  const HOVER_SLOP = 2; // px of grace around the resting box

  function trackHover(selector, apply) {
    let el = null;
    let box = null;

    const release = () => {
      if (!el) return;
      el.style.transform = '';
      el.classList.remove('is-hover');
      el = null;
      box = null;
    };

    const inside = (e) =>
      e.pageX >= box.left - HOVER_SLOP && e.pageX <= box.left + box.width + HOVER_SLOP &&
      e.pageY >= box.top - HOVER_SLOP && e.pageY <= box.top + box.height + HOVER_SLOP;

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      if (el && (!el.isConnected || !el.offsetParent || !inside(e))) release();
      if (!el) {
        const hit = e.target.closest?.(selector);
        if (!hit) return;
        const r = hit.getBoundingClientRect();
        el = hit;
        box = { left: r.left + scrollX, top: r.top + scrollY, width: r.width, height: r.height };
        el.classList.add('is-hover');
      }
      el.style.transform = apply(el, box, e.pageX - box.left, e.pageY - box.top);
    }, { passive: true });

    // Leaving the window produces no further pointermove, so end it explicitly.
    document.documentElement.addEventListener('pointerleave', release, { passive: true });
    addEventListener('blur', release);
    addEventListener('resize', release);
    addEventListener('hashchange', release);
  }

  // Buttons drift slightly toward the cursor when it's close - but never further
  // than the room their parent actually has. A full-width button in a card has
  // none, and used to slide out past the card's padding.
  function initMagnetic() {
    const MAX_X = 12, MAX_Y = 8;
    trackHover('.magnetic', (el, box, x, y) => {
      const dx = x - box.width / 2;
      const dy = y - box.height / 2;
      const parent = el.parentElement;
      let room = MAX_X;
      if (parent) {
        const cs = getComputedStyle(parent);
        const inner = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        room = Math.min(MAX_X, Math.max(0, (inner - box.width) / 2));
      }
      const tx = Math.max(-room, Math.min(room, dx * 0.14));
      const ty = Math.max(-MAX_Y, Math.min(MAX_Y, dy * 0.22));
      return `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px)`;
    });
  }

  // Subtle 3D tilt on cards.
  function initTilt() {
    trackHover('.tilt', (el, box, x, y) => {
      const px = x / box.width - 0.5;
      const py = y / box.height - 0.5;
      const cx = Math.max(-0.5, Math.min(0.5, px));
      const cy = Math.max(-0.5, Math.min(0.5, py));
      return `perspective(900px) rotateX(${-cy * 5}deg) rotateY(${cx * 5}deg) translateY(-4px)`;
    });
  }

  /* ---------- hero word rotator ---------- */

  function initRotator() {
    const el = document.getElementById('rotator-word');
    const words = SITE_CONTENT.meta.rotatingWords || [];
    if (!el || words.length < 2 || reduced) return;

    let i = 0;
    clearInterval(rotatorTimer);
    rotatorTimer = setInterval(() => {
      // Pause while the About tab is hidden - no point animating offscreen.
      if (!document.getElementById('view-about').classList.contains('active')) return;
      if (document.hidden) return;

      el.classList.add('out');
      setTimeout(() => {
        i = (i + 1) % words.length;
        el.textContent = words[i];
        el.classList.remove('out');
        // Restart the entry animation.
        el.style.animation = 'none';
        void el.offsetWidth;
        el.style.animation = '';
      }, 320);
    }, 2600);
  }

  /* ---------- tap the portrait for a random animation ---------- */

  const PORTRAIT_FX = [
    'fx-spin', 'fx-flip', 'fx-jelly', 'fx-bounce',
    'fx-shake', 'fx-tada', 'fx-pop', 'fx-roll', 'fx-swing',
  ];

  function playRandomFx(host) {
    // Ignore taps while one is already running, or they cut each other off.
    if (host.dataset.fxPlaying) return;

    // Never repeat the previous one - back-to-back duplicates read as a bug.
    let fx;
    do {
      fx = PORTRAIT_FX[Math.floor(Math.random() * PORTRAIT_FX.length)];
    } while (PORTRAIT_FX.length > 1 && fx === host.dataset.fxLast);

    host.dataset.fxLast = fx;
    host.dataset.fxPlaying = '1';
    host.classList.add(fx);

    const done = (e) => {
      // The blob animation on a child bubbles here too; only ours counts.
      if (e.target !== host) return;
      host.removeEventListener('animationend', done);
      host.classList.remove(fx);
      delete host.dataset.fxPlaying;
    };
    host.addEventListener('animationend', done);
  }

  function initPortraitFx() {
    if (reduced) return; // the whole point is motion; skip it entirely

    const trigger = (e) => {
      const frame = e.target.closest?.('.portrait-frame');
      if (!frame) return;
      const host = frame.closest('.hero-portrait');
      if (host) playRandomFx(host);
    };

    document.addEventListener('click', trigger);
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (!e.target.closest?.('.portrait-frame')) return;
      e.preventDefault(); // Space would scroll the page
      trigger(e);
    });
  }

  /* ---------- the speech bubble waves itself away ----------
   * Dismissed for good, not just for this view: the About tab is rebuilt from
   * scratch on every navigation back to it, and a note the visitor has already
   * waved away should not reappear each time. Render asks bubbleHidden() before
   * it draws one. */

  const BUBBLE_KEY = 'portraitBubble:hidden';

  const bubbleHidden = () => {
    try {
      return localStorage.getItem(BUBBLE_KEY) === '1';
    } catch {
      return false; // storage blocked - better a bubble than a broken page
    }
  };

  // Attached even under reduced motion: this one is a control, not an effect.
  function initBubble() {
    document.addEventListener('click', (e) => {
      const bubble = e.target.closest?.('.portrait-bubble');
      if (!bubble) return;
      try { localStorage.setItem(BUBBLE_KEY, '1'); } catch {}
      bubble.classList.add('is-gone');
      // Out of the layout only once it has finished fading.
      setTimeout(() => bubble.remove(), reduced ? 0 : 260);
    });
  }

  function init() {
    initReveal();
    initScroll();
    initPointer();
    initRotator();
    initPortraitFx();
    initBubble();
  }

  return { init, observeAll, revealNow, reduced, bubbleHidden };
})();
