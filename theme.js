// Runs in <head>, before anything is painted, so the page never flashes the wrong colours.
// Dark unless the visitor has picked light. In its own file because the CSP allows no inline scripts.
(function () {
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  document.documentElement.dataset.theme = saved === 'light' ? 'light' : 'dark';
})();
