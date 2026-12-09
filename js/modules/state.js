let language = localStorage.getItem('portfolio-language') || 'zh';
let theme = localStorage.getItem('portfolio-theme') || 'light';
const languageListeners = new Set();

export const getLanguage = () => language;
export const getTheme = () => theme;

export function subscribeLanguage(listener) {
  languageListeners.add(listener);
  return () => languageListeners.delete(listener);
}

export function notifyLanguageChange() {
  languageListeners.forEach(listener => listener(language));
}

export function setLanguage(value) {
  language = value;
  localStorage.setItem('portfolio-language', language);
  notifyLanguageChange();
}

export function setTheme(value) {
  theme = value;
  localStorage.setItem('portfolio-theme', theme);
}
