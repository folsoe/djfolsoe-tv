(() => {
  const footer = document.querySelector('.djf-footer');
  if (!footer) return;
  const stats = footer.querySelector('[data-djf-visitor-stats]');
  const visitors = footer.querySelector('[data-djf-visitor-count]');
  const location = footer.querySelector('[data-djf-visitor-country]');
  const top = footer.querySelector('[data-djf-footer-top]');
  const endpoint = 'https://djfolsoe-visitors.sunefolsoe.workers.dev/visitors';
  let data;
  let id;
  try {
    const key = 'djf-visitor-id-v1';
    id = localStorage.getItem(key) || crypto.randomUUID();
    localStorage.setItem(key, id);
  } catch {
    // A visitor who cannot retain an identifier can still read the total.
    id = null;
  }

  function render() {
    const lang = document.documentElement.lang.slice(0,2);
    const index = Math.max(0,['da','en','de'].indexOf(lang));
    const locale = ['da-DK','en-GB','de-DE'][index];
    top.textContent = ['Til toppen','Back to top','Nach oben'][index];
    if (!data) return;
    const label = ['unikke besøgende','unique visitors','eindeutige Besucher'][index];
    visitors.textContent = new Intl.NumberFormat(locale).format(data.count) + ' ' + label;
    location.hidden = !data.country;
    if (data.country) {
      const country = new Intl.DisplayNames([locale],{type:'region'}).of(data.country);
      location.textContent = ['Dit land: ','Your country: ','Dein Land: '][index] + country;
    }
    stats.hidden = false;
  }

  async function refresh(register = false) {
    if (document.hidden) return;
    try {
      const response = await fetch(endpoint,register && id ? {method:'POST',body:id} : {});
      if (!response.ok) return;
      const result = await response.json();
      if (!Number.isSafeInteger(result.count) || result.count < 0) return;
      data = {count:result.count,country:/^[A-Z]{2}$/.test(result.country ?? '') ? result.country : null};
    } catch {
      return;
    }
    render();
  }

  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  render();
  let registered = false;
  function refreshVisible() {
    if (document.hidden) return;
    refresh(!registered);
    registered = true;
  }
  refreshVisible();
  setInterval(refreshVisible,30000);
  document.addEventListener('visibilitychange',refreshVisible);
})();
