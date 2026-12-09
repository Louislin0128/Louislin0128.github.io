import { text } from './translations.js';
import { getLanguage, subscribeLanguage } from './state.js';

const researchVideoItems = [
  { src: 'assets/videos/idag-results/two_man_bicycle.mp4', caption: 'researchVideoCaptionBicycle' },
  { src: 'assets/videos/idag-results/kid_horse_grass.mp4', caption: 'researchVideoCaptionZebra' },
  { src: 'assets/videos/idag-results/man_dog_pool.mp4', caption: 'researchVideoCaptionPool' },
  { src: 'assets/videos/idag-results/coffee_spoon.mp4', caption: 'researchVideoCaptionCoffee' }
];
let activeResearchVideo = 0;

export function updateResearchVideoText() {
  const caption = document.getElementById('researchVideoCaption');
  const count = document.getElementById('researchVideoCount');
  if (!caption || !count) return;
  const language = getLanguage();
  caption.textContent = text[language][researchVideoItems[activeResearchVideo].caption] || '';
  count.textContent = text[language].researchVideoCount.replace('{current}', String(activeResearchVideo + 1)).replace('{total}', String(researchVideoItems.length));
}

export function initResearchVideoCarousel() {
  const carousel = document.querySelector('.research-video-carousel');
  const video = carousel?.querySelector('#researchVideo');
  const source = video?.querySelector('source');
  if (!carousel || !video || !source) return;
  subscribeLanguage(updateResearchVideoText);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let autoAdvanceTimer = null;
  const stopAutoAdvance = () => {
    if (autoAdvanceTimer !== null) { window.clearTimeout(autoAdvanceTimer); autoAdvanceTimer = null; }
  };
  const scheduleAutoAdvance = () => {
    stopAutoAdvance();
    if (reducedMotion.matches || document.hidden) return;
    autoAdvanceTimer = window.setTimeout(() => changeResearchVideo(1), 6500);
  };
  const changeResearchVideo = (direction, play = true) => {
    video.pause();
    activeResearchVideo = (activeResearchVideo + direction + researchVideoItems.length) % researchVideoItems.length;
    source.src = researchVideoItems[activeResearchVideo].src;
    video.load();
    updateResearchVideoText();
    if (play && !reducedMotion.matches) video.play().catch(() => {});
    scheduleAutoAdvance();
  };
  carousel.querySelectorAll('[data-research-video-step]').forEach(button => button.addEventListener('click', () => {
    const direction = button.dataset.researchVideoStep === 'next' ? 1 : -1;
    changeResearchVideo(direction);
  }));
  video.addEventListener('pause', stopAutoAdvance);
  video.addEventListener('play', scheduleAutoAdvance);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { stopAutoAdvance(); video.pause(); }
    else if (!reducedMotion.matches) { video.play().catch(() => {}); scheduleAutoAdvance(); }
  });
  reducedMotion.addEventListener?.('change', () => {
    if (reducedMotion.matches) { stopAutoAdvance(); video.pause(); }
    else if (!document.hidden) { video.play().catch(() => {}); scheduleAutoAdvance(); }
  });
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  updateResearchVideoText();
  if (!reducedMotion.matches) { video.play().catch(() => {}); scheduleAutoAdvance(); }
}
