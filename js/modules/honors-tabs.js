export function initHonorsTabs() {
  const tablist = document.querySelector('.honors-v0-tabs');
  if (!tablist) return;
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls'))).filter(Boolean);
  const tabKey = tab => tab?.getAttribute('aria-controls')?.replace(/^honors-panel-/, '') || '';
  const tabFromHash = () => {
    let key = location.hash.slice(1);
    try { key = decodeURIComponent(key); } catch {}
    return tabs.find(tab => key === tabKey(tab) || key === tab.getAttribute('aria-controls')) || null;
  };
  const writeHash = (tab, replace = false) => {
    const key = tabKey(tab);
    if (!key) return;
    const hash = `#${encodeURIComponent(key)}`;
    if (location.hash === hash) return;
    const url = `${location.pathname}${location.search}${hash}`;
    history[replace ? 'replaceState' : 'pushState'](history.state, '', url);
  };
  const activate = (tab, moveFocus = false, updateHash = true) => {
    if (!tab) return;
    const activePanelId = tab.getAttribute('aria-controls');
    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(panel => { panel.hidden = panel.id !== activePanelId; });
    if (updateHash) writeHash(tab);
    if (moveFocus) tab.focus();
  };
  tablist.addEventListener('click', event => {
    const tab = event.target.closest('[role="tab"]');
    if (tab && tablist.contains(tab)) activate(tab);
  });
  tablist.addEventListener('keydown', event => {
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex < 0) return;
    let nextIndex = null;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;
    if (nextIndex !== null) { event.preventDefault(); activate(tabs[nextIndex], true); }
  });
  const syncFromLocation = () => {
    const tab = tabFromHash() || tabs[0];
    activate(tab, false, false);
    if (!tabFromHash()) writeHash(tab, true);
  };
  window.addEventListener('hashchange', syncFromLocation);
  window.addEventListener('popstate', syncFromLocation);
  const initial = tabFromHash() || tabs.find(tab => tab.getAttribute('aria-selected') === 'true') || tabs[0];
  activate(initial, false, false);
  if (!tabFromHash()) writeHash(initial, true);
}
