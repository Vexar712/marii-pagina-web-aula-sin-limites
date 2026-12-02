let transitionTimer;

export function toggleTheme() {
  const root = document.documentElement;
  const isDark = !root.classList.contains('dark-mode');
  const button = document.getElementById('theme-toggle');
  const label = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';

  root.classList.add('theme-transition');
  root.classList.toggle('dark-mode', isDark);
  button.setAttribute('aria-pressed', String(isDark));
  button.setAttribute('aria-label', label);
  button.setAttribute('title', label);

  window.clearTimeout(transitionTimer);
  transitionTimer = window.setTimeout(() => {
    root.classList.remove('theme-transition');
  }, 350);
}
