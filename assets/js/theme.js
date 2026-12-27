(function () {
  const root = document.documentElement;
  const button = document.querySelector('[data-theme-toggle]');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  function savedTheme() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    button.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  }

  applyTheme(root.getAttribute('data-theme') || 'light');
  button.hidden = false;

  button.addEventListener('click', () => {
    const theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    // Only an explicit choice is saved; otherwise the site follows the system
    try { localStorage.setItem('theme', theme); } catch (e) {}
  });

  systemDark.addEventListener('change', (e) => {
    if (!savedTheme()) applyTheme(e.matches ? 'dark' : 'light');
  });
})();
