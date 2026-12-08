/* Accessibility layer shared by all pages: skip link to main content, and a pause button for looping animations (WCAG 2.2.2) */
(function () {
  var KEY = 'zk_motion_paused';
  var paused = false;
  try { paused = localStorage.getItem(KEY) === '1'; } catch (e) {}
  function loops() {
    if (!document.getAnimations) return [];
    return document.getAnimations().filter(function (an) {
      try { var t = an.effect && an.effect.getTiming(); return t && t.iterations === Infinity; } catch (e) { return false; }
    });
  }
  function addSkip() {
    if (document.getElementById('zk-skip')) return;
    var a = document.createElement('a');
    a.id = 'zk-skip'; a.href = '#'; a.className = 'zk-skip'; a.textContent = 'דלג לתוכן העיקרי';
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var t = document.querySelector('main') || document.querySelector('h1');
      if (!t) return;
      if (!t.hasAttribute('tabindex')) { t.setAttribute('tabindex', '-1'); t.setAttribute('data-zk-target', ''); }
      t.focus(); t.scrollIntoView({ block: 'start' });
    });
    document.body.insertBefore(a, document.body.firstChild);
  }
  function label(b) {
    b.textContent = paused ? '▶ הפעלת אנימציות' : '❚❚ עצירת אנימציות';
    b.setAttribute('aria-pressed', paused ? 'true' : 'false');
  }
  function addMotionButton() {
    if (document.getElementById('zk-motion') || !loops().length) return;
    var b = document.createElement('button');
    b.id = 'zk-motion'; b.type = 'button'; b.className = 'zk-motion';
    label(b);
    b.addEventListener('click', function () {
      paused = !paused;
      try { localStorage.setItem(KEY, paused ? '1' : '0'); } catch (e) {}
      label(b); apply();
    });
    document.body.appendChild(b);
  }
  function apply() {
    loops().forEach(function (an) {
      try { if (paused && an.playState === 'running') an.pause(); else if (!paused && an.playState === 'paused') an.play(); } catch (e) {}
    });
  }
  function tick() {
    if (!document.body) return;
    addSkip(); addMotionButton(); if (paused) apply();
  }
  if (document.body) tick(); else document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1000);
})();
