/* Листалка слайдов: стрелки, свайпы, #номер в адресе, оглавление (O), полный экран (F) */
(function () {
  var slides = [].slice.call(document.querySelectorAll('.slide'));
  var n = slides.length, cur = 0;
  var label = document.body.dataset.footer || '';
  var prev = document.getElementById('dPrev'), next = document.getElementById('dNext');
  var bar = document.querySelector('.dbar'), toc = document.getElementById('toc'), list = toc.querySelector('ol');

  slides.forEach(function (s, i) {
    var card = s.querySelector('.card');
    var f = document.createElement('div');
    f.className = 'foot';
    f.innerHTML = '<span></span><span>' + (i + 1) + ' / ' + n + '</span>';
    f.firstChild.textContent = label + (s.dataset.part ? ' · ' + s.dataset.part : '');
    card.appendChild(f);
    if (s.dataset.sec) {
      var h = document.createElement('li'); h.className = 'sec'; h.textContent = s.dataset.sec; list.appendChild(h);
    }
    var li = document.createElement('li'), a = document.createElement('a');
    a.href = '#' + (i + 1); a.textContent = s.dataset.title || ('Слайд ' + (i + 1));
    a.addEventListener('click', function () { closeToc(); });
    li.appendChild(a); list.appendChild(li);
  });
  var links = list.querySelectorAll('a');

  function go(i, fromHash) {
    i = Math.max(0, Math.min(n - 1, i));
    slides.forEach(function (s, k) {
      s.classList.toggle('on', k === i);
      s.classList.toggle('prev', k < i);
      s.setAttribute('aria-hidden', k === i ? 'false' : 'true');
    });
    cur = i;
    prev.disabled = i === 0; next.disabled = i === n - 1;
    bar.style.width = ((i + 1) / n * 100) + '%';
    links.forEach(function (a, k) { a.classList.toggle('cur', k === i); });
    var c = slides[i].querySelector('.card'); if (c) c.scrollTop = 0;
    if (!fromHash && location.hash !== '#' + (i + 1)) history.replaceState(null, '', '#' + (i + 1));
    document.title = (slides[i].dataset.title || '') + ' — ' + document.body.dataset.name;
  }
  function fromHash() { var k = parseInt(location.hash.slice(1), 10); go(isNaN(k) ? 0 : k - 1, true); }
  function openToc() { toc.classList.add('open'); var a = links[cur]; if (a) a.focus(); }
  function closeToc() { toc.classList.remove('open'); }

  prev.addEventListener('click', function () { go(cur - 1); });
  next.addEventListener('click', function () { go(cur + 1); });
  document.getElementById('dToc').addEventListener('click', openToc);
  toc.addEventListener('click', function (e) { if (e.target === toc) closeToc(); });
  window.addEventListener('hashchange', fromHash);
  document.addEventListener('keydown', function (e) {
    if (e.target.closest('input,textarea,select')) return;
    var k = e.key;
    if (toc.classList.contains('open')) { if (k === 'Escape' || k === 'o' || k === 'O' || k === 'щ' || k === 'Щ') closeToc(); return; }
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') { e.preventDefault(); go(cur + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); go(cur - 1); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(n - 1);
    else if (k === 'o' || k === 'O' || k === 'щ' || k === 'Щ') openToc();
    else if (k === 'f' || k === 'F' || k === 'а' || k === 'А') {
      if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
    }
  });
  var x0 = null, y0 = null;
  document.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  }, { passive: true });
  fromHash();
})();
