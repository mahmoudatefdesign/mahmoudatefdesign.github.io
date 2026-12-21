/* index.html only: put the Credits link into the footer PAGES column (the other pages carry it in the HTML) */
(function(){
  var navs = document.querySelectorAll('.en-pi nav.l');
  for (var i = 0; i < navs.length; i++) {
    var n = navs[i];
    if (n.querySelector('a.cr')) continue;
    var a = document.createElement('a');
    a.className = 'cr';
    a.href = 'credits.html';
    a.textContent = 'Credits';
    n.appendChild(a);
  }
})();
