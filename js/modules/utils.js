export function preserveViewport(action) {
  const fallbackX = window.scrollX, fallbackY = window.scrollY;
  const main = document.querySelector('main');
  const pointX = Math.max(0, Math.min(window.innerWidth - 1, Math.round(window.innerWidth / 2)));
  const pointY = Math.max(80, Math.min(window.innerHeight - 20, Math.round(window.innerHeight * .42)));
  const hit = document.elementFromPoint(pointX, pointY);
  const raw = hit && main?.contains(hit) ? hit : null;
  const anchor = raw?.closest('article,section,.landing-copy') || raw;
  const anchorTop = anchor?.getBoundingClientRect().top;
  const focused = document.activeElement;
  action();
  requestAnimationFrame(() => requestAnimationFrame(() => {
    let target = fallbackY;
    if (anchor?.isConnected && Number.isFinite(anchorTop)) target = window.scrollY + anchor.getBoundingClientRect().top - anchorTop;
    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ left: fallbackX, top: Math.max(0, Math.min(target, maxY)), behavior: 'instant' });
    if (focused && focused !== document.body) focused.focus({ preventScroll: true });
  }));
}
