/* index.html + credits.html: put the Credits link into the footer PAGES column, built exactly like the other links */
(function () {
  var navs = document.querySelectorAll('.en-pi nav.l');
  for (var i = 0; i < navs.length; i++) {
    var n = navs[i];
    if (n.querySelector('a.cr')) continue;
    var a = document.createElement('a');
    a.className = 'cr';
    a.href = 'credits.html';
    a.setAttribute('aria-label', 'Credits');
    var w = document.createElement('span');
    w.className = 'rl';
    w.setAttribute('aria-hidden', 'true');
    'Credits'.split('').forEach(function (ch, idx) {
      var s = document.createElement('i');
      s.textContent = ch;
      s.dataset.c = ch;
      s.style.setProperty('--i', idx);
      w.appendChild(s);
    });
    a.appendChild(w);
    n.appendChild(a);
  }
})();
