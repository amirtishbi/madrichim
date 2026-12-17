/* משוב קצר בסוף סרטון. נספר ב-Umami, אנונימי: רק לחיצות, בלי טקסט חופשי.
   שימוש: <script src="../mashov.js" data-name="סרטון משפחות" data-opts="אפשרות|אפשרות"></script> אחרי הווידאו */
(function () {
  var me = document.currentScript, v = document.querySelector('video'), name = me.dataset.name, opts = me.dataset.opts.split('|');
  var who = new URLSearchParams(location.search).get('ref') === 'group' ? 'עובדים' : 'מבוטחים';
  if (me.dataset.who) who = me.dataset.who;
  var css = document.createElement('style');
  css.textContent = '.mv{width:min(640px,100%);background:#fff;color:#14343f;border-radius:20px;padding:20px 18px 22px;box-shadow:0 14px 36px rgba(20,52,63,.2);scroll-margin:14px}' +
    '.mv[hidden],.mv [hidden]{display:none}.mv h2{font-size:1.35rem;font-weight:700;margin-bottom:14px;line-height:1.3}.mv h2:focus{outline:none}' +
    '.mv-r{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}' +
    '.mv button{font:500 1.12rem/1.3 inherit;font-family:inherit;min-height:56px;padding:12px 22px;border-radius:14px;border:2px solid #14343f;background:#fff;color:#14343f;cursor:pointer}' +
    '.mv button.y{background:#14343f;color:#fff}@media (hover:hover){.mv button:hover{box-shadow:0 0 0 3px #f0a83a}}.mv button:focus-visible{outline:4px solid #f0a83a;outline-offset:3px}' +
    '@media (orientation:landscape) and (max-height:520px){.mv{margin:12px 0 0}}';
  document.head.appendChild(css);
  var box = document.createElement('section'); box.className = 'mv'; box.hidden = true; box.setAttribute('aria-live', 'polite');
  box.innerHTML = '<div data-s="1"><h2 tabindex="-1">הסרטון היה ברור?</h2><div class="mv-r"><button type="button" class="y" data-a="yes">👍 כן, היה ברור</button><button type="button" data-a="no">משהו לא היה ברור</button></div></div>' +
    '<div data-s="2" hidden><h2 tabindex="-1">מה לא היה ברור?</h2><div class="mv-r"></div></div>' +
    '<div data-s="3" hidden><h2 tabindex="-1"></h2><div class="mv-r"><button type="button" data-a="again">לצפות שוב</button></div></div>';
  var row = box.querySelector('[data-s="2"] .mv-r');
  opts.forEach(function (o) { var b = document.createElement('button'); b.type = 'button'; b.dataset.o = o; b.textContent = o; row.appendChild(b); });
  var turn = document.querySelector('.turn') || v; turn.parentNode.insertBefore(box, turn.nextSibling);
  function track(n) { try { if (window.umami) umami.track(name + ': ' + n, { who: who }); } catch (e) {} }
  function step(n) { [1, 2, 3].forEach(function (i) { box.querySelector('[data-s="' + i + '"]').hidden = i !== n; }); box.querySelector('[data-s="' + n + '"] h2').focus({ preventScroll: true }); show(); }
  function show() { box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  function done(t) { box.querySelector('[data-s="3"] h2').textContent = t; step(3); }
  v.addEventListener('ended', function () {
    /* יוצאים ממסך מלא כדי שהשאלה תיראה */
    try { if (document.fullscreenElement) document.exitFullscreen().catch(function () {}); else if (v.webkitDisplayingFullscreen) v.webkitExitFullscreen(); } catch (e) {}
    box.hidden = false; setTimeout(show, 350);
  });
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a === 'yes') { track('היה ברור'); done('תודה! שמחים שזה עזר.'); }
    else if (b.dataset.a === 'no') { track('משהו לא ברור'); step(2); }
    else if (b.dataset.o) { track('לא ברור – ' + b.dataset.o); done('תודה, זה עוזר לנו לשפר את הסרטון.'); }
    else if (b.dataset.a === 'again') { v.currentTime = 0; v.play(); v.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  });
})();
