export function initMarketPulsePagination(root = document) {
  const list = root.querySelector('ol[aria-label="Daily market briefings"]');
  if (!list) return () => {};
  const items = Array.from(list.children);
  const size = 20;
  const pages = Math.ceil(items.length / size);
  if (pages <= 1) return () => {};
  const heading = root.querySelector('#daily-update-title');
  const summary = document.createElement('p');
  summary.className = 'pulse-page-summary';
  summary.setAttribute('role', 'status');
  summary.setAttribute('aria-live', 'polite');
  const nav = document.createElement('nav');
  nav.className = 'pulse-pagination';
  nav.setAttribute('aria-label', 'Market Pulse pagination');
  list.before(summary);
  list.after(nav);
  const oldTabIndex = heading?.getAttribute('tabindex');
  if (heading) heading.tabIndex = -1;
  function currentPage() {
    const raw = new URL(window.location.href).searchParams.get('page') || '1';
    const number = /^\d+$/.test(raw) ? Number(raw) : 1;
    return Math.max(1, Math.min(pages, Number.isSafeInteger(number) ? number : 1));
  }
  function urlFor(page) {
    const url = new URL(window.location.href);
    if (page === 1) url.searchParams.delete('page');
    else url.searchParams.set('page', String(page));
    return url.pathname + url.search + url.hash;
  }
  function render() {
    const page = currentPage();
    const start = (page - 1) * size;
    items.forEach((item, index) => { item.hidden = index < start || index >= start + size; });
    list.start = start + 1;
    summary.textContent = (start + 1) + '–' + Math.min(start + size, items.length) + ' of ' + items.length + ' briefings';
    nav.replaceChildren();
    function link(label, target, disabled = false) {
      const el = document.createElement(disabled ? 'span' : 'a');
      el.textContent = label;
      if (disabled) el.setAttribute('aria-disabled', 'true');
      else {
        el.href = urlFor(target);
        el.dataset.page = String(target);
        el.setAttribute('aria-label', /^\d+$/.test(label) ? 'Page ' + label : label + ' page');
        if (target === page && /^\d+$/.test(label)) el.setAttribute('aria-current', 'page');
      }
      nav.append(el);
    }
    link('Previous', page - 1, page === 1);
    for (let p = 1; p <= pages; p++) link(String(p), p);
    link('Next', page + 1, page === pages);
  }
  function scrollToList() {
    if (!heading) return;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'start', behavior: 'auto' });
  }
  function onClick(event) {
    const link = event.target.closest('a[data-page]');
    if (!link || !nav.contains(link) || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.history.pushState(null, '', link.href);
    render();
    scrollToList();
  }
  function onPopState() { render(); scrollToList(); }
  nav.addEventListener('click', onClick);
  window.addEventListener('popstate', onPopState);
  render();
  return () => {
    window.removeEventListener('popstate', onPopState);
    nav.removeEventListener('click', onClick);
    nav.remove(); summary.remove();
    items.forEach(item => { item.hidden = false; });
    list.removeAttribute('start');
    if (heading) {
      if (oldTabIndex === null) heading.removeAttribute('tabindex');
      else heading.setAttribute('tabindex', oldTabIndex);
    }
  };
}
