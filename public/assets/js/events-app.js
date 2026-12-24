/* ==================== events-app.js ====================
 * Behaviour for the standalone "אירוע פרוע" page (wild-events.html).
 * No inline scripts on the page (CSP: script-src 'self').
 *
 *  - Reveal: each [data-reveal] block gets .in when it scrolls into view; the
 *    CSS then plays the sticker slap / V pop. The CSS only hides things while
 *    <html> has .js, so without this file everything is simply visible.
 *  - The "גללו למטה" button scrolls to its target.
 *  - Share: Web Share API, falling back to copying the link.
 * ======================================================= */

(() => {
  const root = document.documentElement;
  root.classList.add('js');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    const blocks = [...document.querySelectorAll('[data-reveal]')];

    // The V stickers pop one after another inside their group.
    blocks.forEach((block) => {
      block.querySelectorAll('.v, .x').forEach((mark, i) => {
        mark.style.setProperty('--vd', `${0.15 + i * 0.06}s`);
      });
    });

    if (reduced || !('IntersectionObserver' in window)) {
      blocks.forEach((b) => b.classList.add('in'));
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });

    blocks.forEach((b) => io.observe(b));
  }

  /* ---------- scroll cue ---------- */
  function initScrollCue() {
    document.querySelectorAll('[data-scroll-to]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.scrollTo);
        target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      });
    });
  }

  /* ---------- share ---------- */
  function initShare() {
    const btn = document.querySelector('[data-share]');
    const status = document.getElementById('share-status');
    if (!btn) return;

    const url = document.querySelector('link[rel="canonical"]')?.href || location.href;
    const data = {
      title: 'אירוע פרוע · הבית של כל האירועים שלכם',
      text: 'אתר אירועים פרטי משלכם, בחינם: עמוד אורחים, אלבומים משותפים, אישורי הגעה, הושבה וכל ניהול האירוע.',
      url,
    };
    const say = (msg) => { if (status) status.textContent = msg; };

    btn.addEventListener('click', async () => {
      say('');
      if (navigator.share) {
        try {
          await navigator.share(data);
          say('תודה ששיתפתם!');
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return; // the user closed the share sheet
        }
      }
      try {
        await navigator.clipboard.writeText(url);
        say('הקישור הועתק. תודה!');
      } catch {
        say(`הקישור לשיתוף: ${url}`);
      }
    });
  }

  function init() {
    initReveal();
    initScrollCue();
    initShare();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
