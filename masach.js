/* פתיחת סרטון: המלצה ברורה לצפות במסך מלא, עם כפתור אחד שפותח מסך מלא ומתחיל לנגן.
   שימוש: <script src="../masach.js"></script> אחרי הווידאו (id="v") */
(function () {
  var v = document.getElementById('v'); if (!v) return;
  var css = document.createElement('style');
  css.textContent = '.mm{position:relative;width:min(1100px,100%,calc((100svh - 250px) * 16 / 9));min-width:min(100%,340px)}.mm video{width:100%;min-width:0}' +
    '.mm-l{position:absolute;inset:0;border-radius:16px;background:rgba(12,32,40,.94);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,2.2vmin,18px);padding:10px}' +
    '.mm-l p{font-size:clamp(1.08rem,2.6vw,1.7rem);font-weight:700;line-height:1.3}' +
    '.mm-l button{font-family:inherit;cursor:pointer;border:0}.mm-l button:focus-visible{outline:4px solid #fff;outline-offset:3px}' +
    '.mm-go{display:inline-flex;align-items:center;gap:12px;min-height:56px;padding:12px 28px;border-radius:999px;background:#f0a83a;color:#14343f;font-size:clamp(1.15rem,2.2vw,1.45rem);font-weight:700}.mm-go svg{width:1.3em;height:1.3em;flex:none}' +
    '.mm-no{min-height:44px;padding:6px 14px;background:none;color:#fff;font-size:1rem;text-decoration:underline;text-underline-offset:4px}' +
    '@media (orientation:landscape) and (max-height:520px){.mm{width:min(100%,calc(100svh * 16 / 9));min-width:0}.mm-l{border-radius:0}}';
  document.head.appendChild(css);
  var w = document.createElement('div'); w.className = 'mm'; v.parentNode.insertBefore(w, v); w.appendChild(v);
  var l = document.createElement('div'); l.className = 'mm-l';
  l.innerHTML = '<p>כדאי לצפות במסך מלא, ככה רואים הכול</p>' +
    '<button type="button" class="mm-go"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>לצפייה במסך מלא</button>' +
    '<button type="button" class="mm-no">לצפות בלי מסך מלא</button>';
  w.appendChild(l); v.controls = false;
  function start() { var p = v.play(); if (p && p.catch) p.catch(function () { v.controls = true; }); }
  /* כל ניגון, מכל כפתור, מסיר את שכבת הפתיחה */
  v.addEventListener('play', function () { l.remove(); v.controls = true; });
  l.querySelector('.mm-no').addEventListener('click', start);
  l.querySelector('.mm-go').addEventListener('click', function () {
    try {
      if (v.requestFullscreen) {
        v.requestFullscreen().then(function () { try { screen.orientation.lock('landscape').catch(function () {}); } catch (e) {} }, function () {});
      } else if (v.webkitEnterFullscreen) { /* אייפון */
        if (v.readyState >= 1) v.webkitEnterFullscreen();
        else { v.removeAttribute('playsinline'); v.addEventListener('ended', function () { v.setAttribute('playsinline', ''); }, { once: true }); }
      } else if (v.webkitRequestFullscreen) v.webkitRequestFullscreen();
    } catch (e) {}
    start();
  });
})();
