// Cambio lingua italiano / inglese
(function () {
  var root = document.documentElement, data = document.body.dataset;
  function set(l) {
    root.setAttribute('data-l', l);
    root.lang = l;
    document.title = (l === 'it' ? data.titleIt : data.titleEn) || document.title;
    document.querySelectorAll('.switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.set === l ? 'true' : 'false');
    });
  }
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var q = new URLSearchParams(location.search).get('lang');
  set(q === 'en' || q === 'it' ? q : saved || ((navigator.language || 'it').slice(0, 2) === 'it' ? 'it' : 'en'));
  document.querySelectorAll('.switch button').forEach(function (b) {
    b.addEventListener('click', function () {
      set(b.dataset.set);
      try { localStorage.setItem('lang', b.dataset.set); } catch (e) {}
    });
  });
})();
