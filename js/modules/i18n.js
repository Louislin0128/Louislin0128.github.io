import { text } from './translations.js';
import { getLanguage, setLanguage, subscribeLanguage } from './state.js';
import { preserveViewport } from './utils.js';
// import { renderAwards } from './awards-renderer.js';
import { renderTheme } from './theme.js';

function renderMetadata(language) {
  const path = location.pathname;
  const honors = path.endsWith('honors.html');
  const journal = path.endsWith('journal.html');
  const title = language === 'zh' ? (honors ? '榮譽榜｜Louis Lin' : journal ? '文章｜Louis Lin' : '關於我｜Louis Lin') : (honors ? 'Honors | Louis Lin' : journal ? 'Journal | Louis Lin' : 'About | Louis Lin');
  const description = language === 'zh' ? (honors ? '林垣志 Louis Lin 的 ICPC 與 TUPC 程式競賽成果、NCPC 決賽參賽紀錄、專題競賽與大學學業獎狀，以及 2024 AI CUP 模型組銅牌。' : journal ? '林垣志 Louis Lin 的研究筆記、實作紀錄與文章。' : '林垣志 Louis Lin 的自我介紹、專業技能、研究經歷與學歷。') : (honors ? 'Yuan-Zhih (Louis) Lin’s ICPC and TUPC programming results, NCPC final participation record, university project and academic certificates, and 2024 AI CUP Model Development Bronze.' : journal ? 'Research notes and articles by Yuan-Zhih (Louis) Lin.' : 'Profile, skills, research experience, and education of Yuan-Zhih (Louis) Lin.');
  document.title = title;
  const desc = document.getElementById('metaDescription'); if (desc) desc.content = description;
  const ogTitle = document.getElementById('ogTitle'); if (ogTitle) ogTitle.content = title;
  const ogDesc = document.getElementById('ogDescription'); if (ogDesc) ogDesc.content = description;
  const locale = document.getElementById('ogLocale'); if (locale) locale.content = language === 'zh' ? 'zh_TW' : 'en_US';
  const twitterTitle = document.getElementById('twitterTitle'); if (twitterTitle) twitterTitle.content = title;
  const twitterDescription = document.getElementById('twitterDescription'); if (twitterDescription) twitterDescription.content = description;
}

export function renderLanguage() {
  const language = getLanguage();
  const root = document.documentElement;
  root.lang = language === 'zh' ? 'zh-Hant' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const value = text[language][el.dataset.i18n];
    if (value !== undefined) el.textContent = value;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const value = text[language][el.dataset.i18nAria];
    if (value !== undefined) el.setAttribute('aria-label', value);
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const value = text[language][el.dataset.i18nAlt];
    if (value !== undefined) el.setAttribute('alt', value);
  });
  document.querySelectorAll('input[name="site-language"]').forEach(input => { input.checked = input.value === language; });
  renderMetadata(language);
  // renderAwards(language);
  renderTheme();
}

export function initI18n() {
  document.querySelectorAll('input[name="site-language"]').forEach(input => input.addEventListener('change', event => {
    if (!event.currentTarget.checked) return;
    preserveViewport(() => setLanguage(event.currentTarget.value));
  }));
  subscribeLanguage(renderLanguage);
}
