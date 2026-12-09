export function initHonorsLightbox() {
  const dialog = document.getElementById('honors-lightbox');
  const enlarged = dialog?.querySelector('.honors-lightbox-image');
  const closeButton = dialog?.querySelector('.honors-lightbox-close');
  if (!dialog || !enlarged || typeof dialog.showModal !== 'function') return;
  let returnFocus = null, activeTrigger = null;
  const showImage = trigger => {
    const thumb = trigger.querySelector('img');
    const source = trigger.dataset.lightboxSrc;
    if (!source) return;
    activeTrigger = trigger;
    enlarged.src = source;
    enlarged.alt = thumb?.alt || '';
  };
  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const trigger = event.target.closest('a[data-lightbox-src]');
    if (!trigger || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || dialog.open) return;
    event.preventDefault();
    returnFocus = trigger;
    showImage(trigger);
    dialog.showModal();
    closeButton?.focus();
  });
  closeButton?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const panel = activeTrigger?.closest('.honors-v0-panel');
    const triggers = [...(panel || document).querySelectorAll('a[data-lightbox-src]')].filter(item => item.getClientRects().length > 0);
    if (triggers.length < 2) return;
    const index = triggers.indexOf(activeTrigger);
    if (index < 0) return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    showImage(triggers[(index + direction + triggers.length) % triggers.length]);
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    enlarged.removeAttribute('src');
    activeTrigger = null;
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    returnFocus = null;
  });
}
