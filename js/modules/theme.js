import { getTheme, setTheme } from './state.js';
import { preserveViewport } from './utils.js';

export function renderTheme() {
  const theme = getTheme();
  const root = document.documentElement;
  root.dataset.theme = theme;
  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    const dark = theme === 'dark';
    toggle.checked = dark;
    const icon = toggle.parentElement?.querySelector('.theme-switch-icon');
    if (icon) icon.textContent = dark ? '☾' : '☀';
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? '#112538' : '#F6F3EA';
}

export function initTheme() {
  document.getElementById('themeToggle')?.addEventListener('change', event => {
    preserveViewport(() => {
      const theme = event.currentTarget.checked ? 'dark' : 'light';
      setTheme(theme);
      renderTheme();
    });
  });
}
