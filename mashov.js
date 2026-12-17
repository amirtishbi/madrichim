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
    '.mv button{font-family:inherit;font-weight:500;font-size:1.12rem;line-height:1.3;min-height:56px;padding:12px 22px;border-radius:14px;border:2px solid #14343f;background:#fff;color:#14343f;cursor:pointer}' +
    '.mv button.y{background:#14343f;color:#fff}@media (hover:hover){.mv button:hover{box-shadow:0 0 0 3px #f0a83a}}.mv button:focus-visible{outline:4px solid #f0a83a;outline-offset:3px}' +
    '.mv-ask{font-family:inherit;font-weight:500;font-size:1.05rem;line-height:1.3;min-height:48px;padding:10px 22px;border-radius:999px;border:2px solid #14343f;background:#fff;color:#14343f;cursor:pointer}.mv-bar{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.mv-bar[hidden]{display:none}.mv-ask.ok{background:#14343f;color:#fff;cursor:default}.mv-ask:focus-visible{outline:4px solid #f0a83a;outline-offset:3px}' +
    '@media (orientation:landscape) and (max-height:520px){.mv,.mv-bar{margin:12px 0 0}}' +
    '@media (max-height:520px){.mv{padding:12px 14px 14px}.mv h2{margin-bottom:8px}.mv-r{gap:8px}.mv button{min-height:46px;padding:8px 16px}}' +
    '@media (max-width:480px){.mv{padding:16px 14px}.mv h2{margin-bottom:10px}.mv-r{gap:9px}.mv [data-s="2"] button{min-height:50px;padding:9px 18px}}';
  document.head.appendChild(css);
  var box = document.createElement('section'); box.className = 'mv'; box.hidden = true; box.setAttribute('aria-live', 'polite');
  box.innerHTML = '<div data-s="1"><h2 tabindex="-1">הסרטון היה ברור?</h2><div class="mv-r"><button type="button" class="y" data-a="great">👏 ההסבר מעולה</button><button type="button" data-a="yes">👍 כן, היה ברור</button><button type="button" data-a="no">משהו לא היה ברור</button></div></div>' +
    '<div data-s="2" hidden><h2 tabindex="-1">מה לא היה ברור?</h2><div class="mv-r"></div><div class="mv-r" style="margin-top:16px"><button type="button" class="y" data-a="back">חזרה לסרטון</button></div></div>' +
    '<div data-s="3" hidden><h2 tabindex="-1"></h2><div class="mv-r"><button type="button" data-a="again">לצפות שוב</button></div></div>';
  var row = box.querySelector('[data-s="2"] .mv-r');
  opts.forEach(function (o) { var b = document.createElement('button'); b.type = 'button'; b.dataset.o = o; b.textContent = o; row.appendChild(b); });
  var turn = document.querySelector('.turn') || v; turn.parentNode.insertBefore(box, turn.nextSibling);
  /* כפתור קבוע: גם למי שנתקע ועצר באמצע */
  var ask = document.createElement('button'); ask.type = 'button'; ask.className = 'mv-ask'; ask.textContent = 'משהו לא ברור?';
  var great = document.createElement('button'); great.type = 'button'; great.className = 'mv-ask'; great.textContent = '👏 ההסבר מעולה';
  var bar = document.createElement('div'); bar.className = 'mv-bar'; bar.appendChild(great); bar.appendChild(ask);
  turn.parentNode.insertBefore(bar, box);
  var praised = false, mid = false, answered = false, at = '';
  var back = box.querySelector('[data-a="back"]'), again = box.querySelector('[data-a="again"]');
  function clock() { var t = Math.floor(v.currentTime || 0); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }
  ask.addEventListener('click', function () {
    mid = true; at = clock(); v.pause(); bar.hidden = true; box.hidden = false; back.parentNode.hidden = false; track('משהו לא ברור'); step(2);
  });
  /* פרגון באמצע: נספר בלי לעצור את הסרטון */
  great.addEventListener('click', function () {
    if (praised) return;
    praised = mid = true; at = clock(); track('ההסבר מעולה'); great.textContent = 'תודה! שמחים שזה עזר 🙏'; great.setAttribute('aria-live', 'polite'); great.classList.add('ok');
  });
  function track(n) { try { if (window.umami) umami.track(name + ': ' + n, mid ? { who: who, when: 'באמצע', at: at } : { who: who, when: 'בסוף' }); } catch (e) {} }
  function step(n) { [1, 2, 3].forEach(function (i) { box.querySelector('[data-s="' + i + '"]').hidden = i !== n; }); box.querySelector('[data-s="' + n + '"] h2').focus({ preventScroll: true }); show(); }
  function show() { box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  function done(t) { box.querySelector('[data-s="3"] h2').textContent = t; again.textContent = mid ? 'להמשיך לצפות' : 'לצפות שוב'; answered = true; step(3); }
  v.addEventListener('ended', function () {
    /* יוצאים ממסך מלא כדי שהשאלה תיראה */
    try { if (document.fullscreenElement) document.exitFullscreen().catch(function () {}); else if (v.webkitDisplayingFullscreen) v.webkitExitFullscreen(); } catch (e) {}
    if (answered || praised) return; /* מי שכבר ענה לא נשאל שוב */
    mid = false; back.parentNode.hidden = true; bar.hidden = true; box.hidden = false; step(1); setTimeout(show, 350);
  });
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a === 'great') { track('ההסבר מעולה'); done('תודה! איזה כיף לשמוע.'); }
    else if (b.dataset.a === 'yes') { track('היה ברור'); done('תודה! שמחים שזה עזר.'); }
    else if (b.dataset.a === 'no') { track('משהו לא ברור'); step(2); }
    else if (b.dataset.o) { track('לא ברור – ' + b.dataset.o); done('תודה, זה עוזר לנו לשפר את הסרטון.'); }
    else if (b.dataset.a === 'again' || b.dataset.a === 'back') { if (mid) { box.hidden = true; bar.hidden = answered; } else v.currentTime = 0; v.play(); v.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  });
})();
