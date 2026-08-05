// theme switcher — same pattern used on the other club sites.
// themes are just [data-theme="..."] blocks in styles.css. to add a new one:
//   1. add a [data-theme="whatever"] block in styles.css with all the tokens filled in
//   2. add a <button data-set-theme="whatever">whatever</button> in the switcher markup
//      (and remove the "disabled" placeholder button once it's ready)
(function () {
  var STORAGE_KEY = 'ntsrc-theme';

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
  }

  function setActiveButton(theme) {
    document.querySelectorAll('[data-set-theme]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-set-theme') === theme);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var current = document.documentElement.getAttribute('data-theme') || 'bw';
    setActiveButton(current);

    document.querySelectorAll('[data-set-theme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var theme = btn.getAttribute('data-set-theme');
        applyTheme(theme);
        setActiveButton(theme);
        try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) {}
      });
    });
  });
})();
