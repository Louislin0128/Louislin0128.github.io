import { notifyLanguageChange } from './js/modules/state.js';
import { initI18n } from './js/modules/i18n.js';
import { initTheme } from './js/modules/theme.js';
import { initNavbar } from './js/modules/navbar.js';
import { initHonorsTabs } from './js/modules/honors-tabs.js';
import { initHonorsLightbox } from './js/modules/lightbox.js';
import { initResearchVideoCarousel } from './js/modules/research-carousel.js';
import { initContactForm } from './js/modules/contact-form.js';
import { initCat } from './js/modules/cat-widget.js';

function initializeSite() {
  // Register language rendering and dependent-widget subscribers before applying
  // the persisted language so carousel captions and the cat label stay in sync.
  initI18n();
  initTheme();
  initNavbar();
  initHonorsTabs();
  initHonorsLightbox();
  initResearchVideoCarousel();
  initContactForm();
  initCat();
  notifyLanguageChange();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeSite, { once: true });
} else {
  initializeSite();
}
