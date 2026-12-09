import { text } from './translations.js';
import { getLanguage, subscribeLanguage } from './state.js';

function loadCat() {
  if (document.getElementById('oneko')) return;
  const script = document.createElement('script');
  script.src = 'assets/vendor/oneko/oneko.js?v=2';
  script.dataset.cat = 'assets/vendor/oneko/oneko.gif';
  script.dataset.persistPosition = 'false';
  script.id = 'onekoLoader';
  document.body.appendChild(script);
}

export function updateCatLabel() {
  const button = document.getElementById('catToggle');
  if (!button) return;
  const on = button.getAttribute('aria-pressed') === 'true';
  const label = button.querySelector('[data-i18n]');
  if (label) label.textContent = on ? text[getLanguage()].hideCat : text[getLanguage()].showCat;
}

export function initCat() {
  const button = document.getElementById('catToggle');
  if (!button) return;
  subscribeLanguage(updateCatLabel);
  const pointerFine = window.matchMedia('(pointer:fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!pointerFine || reducedMotion) return;
  button.hidden = false;
  const enabled = localStorage.getItem('portfolio-cat-enabled') !== 'false';
  button.setAttribute('aria-pressed', String(enabled));
  if (enabled) loadCat();
  updateCatLabel();
  button.addEventListener('click', () => {
    const next = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(next));
    localStorage.setItem('portfolio-cat-enabled', String(next));
    if (next) loadCat();
    else {
      document.getElementById('oneko')?.remove();
      document.getElementById('onekoLoader')?.remove();
    }
    updateCatLabel();
  });
}
