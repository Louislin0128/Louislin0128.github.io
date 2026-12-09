import { text } from './translations.js';
import { getLanguage } from './state.js';

export function renderAwards(language = getLanguage()) {
  const stages = document.querySelectorAll('[data-award-stage]');
  if (!stages.length || !Array.isArray(window.awardsData)) return;
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  stages.forEach(container => {
    const category = container.dataset.awardCategory;
    const entries = window.awardsData.filter(entry => entry.stage === container.dataset.awardStage && (!category || entry.category === category));
    if (!entries.length) { container.innerHTML = `<div class="empty-awards">${text[language].emptyAwards}</div>`; return; }
    container.innerHTML = entries.map(entry => {
      const title = entry.title?.[language] || '', result = entry.result?.[language] || '';
      const media = Array.isArray(entry.media) ? entry.media : (entry.image ? [{ image: entry.image, original: entry.original, kind: entry.kind, alt: entry.imageAlt, openLabel: entry.openLabel }] : []);
      const kindClass = kind => kind === 'photo' ? 'photo' : kind === 'award-photo' ? 'award-photo' : 'certificate';
      const artwork = media.length === 1 ? (() => { const item = media[0], kind = kindClass(item.kind || entry.kind), image = item.image || '', label = item.openLabel?.[language] || title, alt = item.alt?.[language] || item.imageAlt?.[language] || title; return image ? `<a class="honors-v0-artwork honors-v0-artwork-${kind}" href="${escapeHTML(item.original || image)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(label)}"><img src="${escapeHTML(image)}" alt="${escapeHTML(alt)}" loading="lazy" decoding="async"></a>` : ''; })() : media.length > 1 ? `<div class="honors-v0-artwork honors-v0-artwork--gallery" role="group" aria-label="${escapeHTML(title)}">${media.map(item => { const image = item.image || '', kind = kindClass(item.kind || entry.kind), label = item.openLabel?.[language] || title, alt = item.alt?.[language] || item.imageAlt?.[language] || title; return image ? `<a class="honors-v0-media honors-v0-media--${kind}" href="${escapeHTML(item.original || image)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(label)}"><img src="${escapeHTML(image)}" alt="${escapeHTML(alt)}" loading="lazy" decoding="async"></a>` : ''; }).join('')}</div>` : '';
      return `<article class="honors-v0-card" data-award-id="${escapeHTML(entry.id)}">${artwork}<div class="honors-v0-card-copy"><p class="honors-v0-year">${escapeHTML(entry.year)}</p><h3>${escapeHTML(title)}</h3><p class="honors-v0-result">${escapeHTML(result)}</p></div></article>`;
    }).join('');
  });
}
