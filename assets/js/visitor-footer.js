(() => {
  const footer = document.querySelector('.djf-footer');
  if (!footer) return;
  const stats = footer.querySelector('[data-djf-visitor-stats]');
  const visitors = footer.querySelector('[data-djf-visitor-count]');
  const top = footer.querySelector('[data-djf-footer-top]');
  const endpoint = 'https://abacus.jasoncameron.dev';
  const counter = 'folsoetv.dk/home-visitors-8c116fa2';
  const key = 'djf-counted-abacus-v1';
  let total = null;
  let pending = false;
  let canRegister = false;
  try {
    const probe = key + '-probe';
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
    canRegister = true;
  } catch {
    // When persistence is unavailable, show the total without incrementing it.
  }

  function render() {
    const lang = document.documentElement.lang.slice(0,2);
    const index = Math.max(0,['da','en','de'].indexOf(lang));
    const locale = ['da-DK','en-GB','de-DE'][index];
    top.textContent = ['Til toppen','Back to top','Nach oben'][index];
    if (total === null) return;
    const label = ['besøgende','visitors','Besucher'][index];
    visitors.textContent = new Intl.NumberFormat(locale).format(total) + ' ' + label;
    stats.hidden = false;
  }

  async function request(action) {
    const response = await fetch(endpoint + '/' + action + '/' + counter,{
      cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'
    });
    if (response.status === 404 && action === 'get') return 0;
    if (!response.ok) throw new Error('Counter request failed');
    const {value} = await response.json();
    if (!Number.isSafeInteger(value) || value < 0) throw new Error('Invalid counter value');
    return value;
  }

  async function countVisit() {
    if (!canRegister || localStorage.getItem(key)) return request('get');
    const value = await request('hit');
    try {
      localStorage.setItem(key,'1');
    } catch {
      canRegister = false;
    }
    return value;
  }

  async function refresh() {
    if (document.hidden || pending) return;
    pending = true;
    try {
      const locks = navigator.locks;
      const value = locks && canRegister && !localStorage.getItem(key)
        ? await locks.request(key,countVisit)
        : await countVisit();
      total = Math.max(value,total ?? 0);
      render();
    } catch {
      // Preserve the most recent confirmed total while the service is unreachable.
    } finally {
      pending = false;
    }
  }

  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  render();
  refresh();
  setInterval(refresh,30000);
  document.addEventListener('visibilitychange',refresh);
})();
