/* ==================== LIGHTNING TITLE ====================
 * The masthead wordmark ("ShpatzAppZ", .hero-title h1) as a storm:
 *
 *   1. Each letter is its own element, hidden.
 *   2. A flare ignites at the middle of the line and bolts strike outward,
 *      ring by ring, from the centre letters to the ends. Every bolt lights the
 *      letter it hits; a thunder flash washes the page at the first and the last.
 *   3. When the last letter lands the title settles into a glow behind it, and
 *      from then on the letters stay "live": they buzz on their own timers and
 *      now and then a small arc jumps off one of them.
 *
 * Bolts are drawn on one canvas laid over the title. Its animation loop only
 * runs while a bolt is alive - between arcs nothing is scheduled but a timer.
 *
 * prefers-reduced-motion: the title is left as plain text and only gets the
 * static glow (class `is-done`). No canvas, no flash, no timers - same rule as
 * arcade.js and motion.js.
 *
 * Flash safety (WCAG 2.3.1): full-page flashes are low-alpha and at least a
 * second apart; the per-ring bolt flicker is confined to the title strip.
 * ========================================================= */

const Lightning = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Letter colours, sampled per letter. Deliberately dark (accent to mid plum):
  // the white outline and glow carry the legibility, and a deep fill makes them
  // read as a lit neon edge instead of pale on pale.
  const STOPS = [[200, 116, 178], [160, 80, 160], [123, 51, 125]];

  const RING_MS = 150;       // delay between rings of letters
  const START_MS = 380;      // darkness before the first strike
  const SETTLE_MS = 500;     // last strike -> glow begins

  let title = null;
  let h1 = null;
  let canvas = null;
  let ctx = null;
  let flash = null;
  let letters = [];
  let bolts = [];
  let flares = [];
  let raf = 0;
  let playing = false;
  let done = false;
  let started = false;
  let visible = false;
  let arcTimer = 0;
  let timers = [];

  const rand = (a, b) => a + Math.random() * (b - a);

  function letterColor(i, n) {
    const t = n > 1 ? i / (n - 1) : 0;
    const seg = t * (STOPS.length - 1);
    const k = Math.min(Math.floor(seg), STOPS.length - 2);
    const f = seg - k;
    const c = STOPS[k].map((v, j) => Math.round(v + (STOPS[k + 1][j] - v) * f));
    return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
  }

  /* ---------- building the letters and the canvas ---------- */

  // Just the letters. Used on its own under prefers-reduced-motion, so the
  // outline and colours look the same there; no canvas, timers or animation.
  function splitLetters() {
    const text = h1.textContent.trim();
    h1.setAttribute('aria-label', text);
    // The wordmark is Latin: lay the letters out left to right whatever the
    // page direction is, or the inline-blocks would come out reversed.
    h1.setAttribute('dir', 'ltr');
    h1.textContent = '';

    const chars = [...text];
    letters = chars.map((ch, i) => {
      const el = document.createElement('span');
      el.className = 'zap-l';
      el.textContent = ch;
      el.setAttribute('aria-hidden', 'true');
      el.style.setProperty('--c', letterColor(i, chars.length));
      // Each letter buzzes on its own clock so they never pulse in unison.
      el.style.setProperty('--bz', `${Math.round(rand(2200, 4200))}ms`);
      el.style.setProperty('--dl', `${Math.round(rand(0, 2600))}ms`);
      h1.appendChild(el);
      return el;
    });
  }

  function build() {
    splitLetters();

    canvas = document.createElement('canvas');
    canvas.className = 'zap-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    title.appendChild(canvas);
    ctx = canvas.getContext('2d');

    flash = document.createElement('div');
    flash.className = 'zap-flash';
    flash.setAttribute('aria-hidden', 'true');
    document.body.appendChild(flash);

    sizeCanvas();
    new ResizeObserver(sizeCanvas).observe(title);
  }

  // The canvas reaches past the title box (see .zap-canvas) so a bolt's glow is
  // not clipped at the edge. Backing store is scaled for the screen.
  function sizeCanvas() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /* ---------- geometry ---------- */

  // Centre of a letter, in canvas coordinates.
  function letterBox(el) {
    const c = canvas.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return {
      x: r.left - c.left + r.width / 2,
      y: r.top - c.top + r.height / 2,
      w: r.width,
      h: r.height,
    };
  }

  // The middle of the line: half way between the first and last letter.
  function lineCentre() {
    const a = letterBox(letters[0]);
    const b = letterBox(letters[letters.length - 1]);
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  }

  // Midpoint displacement: the classic jagged bolt.
  function jag(x1, y1, x2, y2, disp, depth) {
    if (depth === 0) return [[x2, y2]];
    const mx = (x1 + x2) / 2 + rand(-disp, disp);
    const my = (y1 + y2) / 2 + rand(-disp, disp);
    return [
      ...jag(x1, y1, mx, my, disp / 2, depth - 1),
      ...jag(mx, my, x2, y2, disp / 2, depth - 1),
    ];
  }

  function path(x1, y1, x2, y2, spread = 0.22, depth = 5) {
    const len = Math.hypot(x2 - x1, y2 - y1);
    return [[x1, y1], ...jag(x1, y1, x2, y2, len * spread, depth)];
  }

  /* ---------- bolts ---------- */

  function addBolt(x1, y1, x2, y2, { life = 260, width = 1, branches = 2, spread = 0.22 } = {}) {
    const main = path(x1, y1, x2, y2, spread);
    const paths = [{ pts: main, w: width, a: 1 }];
    for (let b = 0; b < branches; b++) {
      const k = 6 + Math.floor(Math.random() * (main.length - 12));
      const [bx, by] = main[Math.max(1, Math.min(main.length - 2, k))];
      const ang = Math.atan2(y2 - y1, x2 - x1) + rand(-1.1, 1.1);
      const len = Math.hypot(x2 - x1, y2 - y1) * rand(0.18, 0.38);
      paths.push({
        pts: path(bx, by, bx + Math.cos(ang) * len, by + Math.sin(ang) * len, 0.3, 4),
        w: width * 0.55,
        a: 0.7,
      });
    }
    bolts.push({ paths, born: performance.now(), life });
    kick();
  }

  function draw(now) {
    const c = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    bolts = bolts.filter((b) => now - b.born < b.life);
    flares = flares.filter((f) => now - f.born < f.life);

    for (const f of flares) {
      const t = (now - f.born) / f.life;
      const r = f.r * (0.4 + t * 1.2);
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
      g.addColorStop(0, `rgba(255, 255, 255, ${0.95 * (1 - t)})`);
      g.addColorStop(0.35, `rgba(230, 176, 207, ${0.55 * (1 - t)})`);
      g.addColorStop(1, 'rgba(200, 116, 178, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const b of bolts) {
      const age = (now - b.born) / b.life;
      // A real strike stutters: bright, dip, bright again, then gone.
      const stutter = age < 0.5 ? (Math.random() < 0.3 ? 0.55 : 1) : 1;
      const alpha = Math.max(0, (1 - age) * stutter);
      for (const p of b.paths) {
        const pass = [
          [p.w * 7, `rgba(200, 116, 178, ${0.16 * alpha * p.a})`],
          [p.w * 3, `rgba(230, 176, 207, ${0.42 * alpha * p.a})`],
          [p.w * 1.2, `rgba(255, 255, 255, ${alpha * p.a})`],
        ];
        for (const [w, style] of pass) {
          ctx.lineWidth = w;
          ctx.strokeStyle = style;
          ctx.beginPath();
          p.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
          ctx.stroke();
        }
      }
    }
  }

  function loop(now) {
    raf = 0;
    draw(now);
    if (bolts.length || flares.length) raf = requestAnimationFrame(loop);
  }

  function kick() {
    if (!raf) raf = requestAnimationFrame(loop);
  }

  /* ---------- thunder ---------- */

  function thunder(strength = 1) {
    flash.style.setProperty('--zap-flash', String(0.16 * strength));
    flash.classList.remove('go');
    void flash.offsetWidth; // restart the animation
    flash.classList.add('go');
    title.classList.remove('is-shaking');
    void title.offsetWidth;
    title.classList.add('is-shaking');
  }

  /* ---------- the intro ---------- */

  const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };

  // Letters grouped by distance from the middle of the line: the centre pair is
  // ring 0, the outermost pair is the last.
  function rings() {
    const mid = (letters.length - 1) / 2;
    const groups = new Map();
    letters.forEach((el, i) => {
      const d = Math.round(Math.abs(i - mid) - 0.001);
      if (!groups.has(d)) groups.set(d, []);
      groups.get(d).push(el);
    });
    return [...groups.keys()].sort((a, b) => a - b).map((k) => groups.get(k));
  }

  function strike(el, origin, power = 1) {
    const box = letterBox(el);
    // Aim at the top or the bottom of the letter, not its middle: the bolts all
    // leave the same point, and hitting the vertical centre would make every one
    // a flat horizontal squiggle.
    const ty = box.y + (Math.random() < 0.5 ? -1 : 1) * box.h * rand(0.12, 0.3);
    addBolt(origin.x, origin.y, box.x + rand(-box.w * 0.15, box.w * 0.15), ty, {
      life: 320, width: 2 * power, branches: 2,
    });
    el.classList.add('on');
  }

  function play() {
    if (playing) return;
    playing = true;
    started = true;
    done = false;
    clearTimers();
    title.classList.remove('is-done');
    title.classList.add('is-armed');
    letters.forEach((el) => el.classList.remove('on', 'zap', 'live'));

    const groups = rings();
    const origin = lineCentre();

    later(() => {
      flares.push({ ...origin, r: 70, born: performance.now(), life: 520 });
      kick();
      thunder(1);
    }, START_MS - 120);

    groups.forEach((group, k) => {
      later(() => {
        const o = lineCentre();
        group.forEach((el) => strike(el, o));
      }, START_MS + k * RING_MS);
    });

    const lastAt = START_MS + (groups.length - 1) * RING_MS;

    // Everything lit: one big strike across the whole word, a second thunder.
    later(() => {
      const o = lineCentre();
      letters.forEach((el) => {
        const b = letterBox(el);
        addBolt(o.x, o.y, b.x, b.y - b.h * 0.4, { life: 380, width: 2.6, branches: 1 });
        el.classList.add('zap');
      });
      flares.push({ ...o, r: 110, born: performance.now(), life: 650 });
      thunder(1.4);
    }, lastAt + RING_MS + 120);

    later(() => {
      title.classList.add('is-done');
      title.classList.remove('is-armed');
      // From here on the letters just stay live (see .zap-l.live in the CSS).
      letters.forEach((el) => { el.classList.remove('zap'); el.classList.add('live'); });
      playing = false;
      done = true;
      scheduleArc();
    }, lastAt + RING_MS + 120 + SETTLE_MS);
  }

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
    clearTimeout(arcTimer);
  }

  /* ---------- after the intro: letters that stay live ---------- */

  // A small arc jumps off one or two letters every second or two.
  function arc() {
    const n = Math.random() < 0.35 ? 2 : 1;
    for (let i = 0; i < n; i++) {
      const el = letters[Math.floor(Math.random() * letters.length)];
      const b = letterBox(el);
      const rays = 2 + Math.floor(Math.random() * 2);
      for (let r = 0; r < rays; r++) {
        const ang = rand(0, Math.PI * 2);
        const sx = b.x + Math.cos(ang) * b.w * 0.35;
        const sy = b.y + Math.sin(ang) * b.h * 0.35;
        const len = rand(b.h * 0.35, b.h * 0.8);
        addBolt(sx, sy, sx + Math.cos(ang) * len, sy + Math.sin(ang) * len, {
          life: rand(160, 260), width: 1.3, branches: 1, spread: 0.3,
        });
      }
      el.classList.remove('zap');
      void el.offsetWidth;
      el.classList.add('zap');
    }
  }

  function scheduleArc() {
    clearTimeout(arcTimer);
    arcTimer = setTimeout(() => {
      // Off screen, in another tab or under another route: do nothing, ask later.
      if (done && visible && !document.hidden) arc();
      scheduleArc();
    }, rand(900, 2300));
  }

  /* ---------- boot ---------- */

  function init() {
    title = document.querySelector('.hero-title');
    h1 = title?.querySelector('h1');
    if (!h1) return;

    if (reduced) {
      splitLetters();
      title.classList.add('is-done');
      return;
    }

    build();

    // Wait for Orbitron: bolts are aimed at measured letter boxes, and the
    // fallback face is a different width.
    const ready = document.fonts?.load
      ? document.fonts.load('900 1em Orbitron').catch(() => {})
      : Promise.resolve();

    const start = () => {
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        // The first time the title is actually on screen, not at page load: the
        // About tab may not be the one the visitor landed on.
        if (visible && !started) play();
      }, { threshold: 0.6 }).observe(title);
    };

    // Armed from the start so the letters are not visible before the strike.
    title.classList.add('is-armed');
    ready.then(() => (document.fonts?.ready || Promise.resolve()).then(start));

    // Click the title to call the storm again.
    title.addEventListener('click', () => { if (done) { done = false; play(); } });
  }

  return { init };
})();
