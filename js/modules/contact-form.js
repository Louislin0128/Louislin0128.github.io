import { text } from './translations.js';
import { getLanguage } from './state.js';

export function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const values = Object.fromEntries(new FormData(contactForm).entries());
    const subject = values.subject.trim();
    const language = getLanguage();
    const body = [
      `${text[language].contactNameLabel}: ${values.name}`,
      `${text[language].contactEmailLabel}: ${values.email}`,
      '',
      `${text[language].contactMessageLabel}:`,
      values.message
    ].join('\n');
    const mailto = `mailto:louislin.cs12@nycu.edu.tw?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  });
}
