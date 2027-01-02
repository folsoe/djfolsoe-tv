/* One public masthead. The existing language engine and ticker remain responsible for their content. */
(() => {
  'use strict';
  const root = document.documentElement, mast = document.getElementById('djf-masthead');
  if (!mast || !root.hasAttribute('data-djf-header') || window.DJF_MASTHEAD_READY) return;
  window.DJF_MASTHEAD_READY = true;
  const langs = ['da','en','de'], storageKey = 'djf.site.language.v1';
  const copy = {
    home:['Forside','Home','Startseite'],
    shows:['Find dit show','Find your show','Shows entdecken'],
    live:['Se live','Watch live','Live ansehen'],
    join:['Vær med','Join in','Mitmachen'],
    news:['Musiknyheder','Music news','Musiknews'],
    more:['Mere','More','Mehr'],
    music:['Musikunivers','Music hub','Musikwelt'],
    guides:['Lytteguider','Listening guides','Hörtipps'],
    charts:['Hitlister','Charts','Charts'],
    archive:['Arkiv','Archive','Archiv'],
    community:['Fællesskab','Community','Community'],
    denmark:['Danske DJs','Danish DJs','Dänische DJs'],
    about:['Om DJ FOLSOE','About DJ FOLSOE','Über DJ FOLSOE'],
    shop:['Shop','Shop','Shop'],
    nav:['Hovedmenu','Main navigation','Hauptnavigation'],
    language:['Vælg sprog','Choose language','Sprache wählen'],
    ticker:['DJ FOLSOE · nyheder og status','DJ FOLSOE · news and status','DJ FOLSOE · News und Status']
  };
  const nav = mast.querySelector('.djf-main-nav'), more=nav.querySelector('.djf-mast-more');
  function current() {
    const path = location.pathname.replace(/\/index\.html$/, '/');
    if (path === '/') return /^#(?:musiknyheder|musikfortaellinger)$/.test(location.hash) ? 'news' : 'home';
    if (/^\/(shows|showhub)\//.test(path)) return 'shows';
    if (/^\/watch-live\//.test(path)) return 'live';
    if (/^\/commands(?:\.html|\/)/.test(path)) return 'join';
    if (/^\/music\//.test(path)||path==='/playlists.html') return 'music';
    if (/^\/guides\//.test(path)) return 'guides';
    if (/^\/charts\//.test(path)) return 'charts';
    if (/^\/(archive|editorial)\//.test(path)) return 'archive';
    if (/^\/community(?:\.html|\/)/.test(path)||path==='/presence.html') return 'community';
    if (/^\/dj-denmark\//.test(path)) return 'denmark';
    if (/^\/about-dj-folsoe\//.test(path)) return 'about';
    return '';
  }
  function sync() {
    const lang=langs.includes(root.lang.slice(0,2))?root.lang.slice(0,2):'da', i=langs.indexOf(lang), active=current();
    mast.querySelectorAll('[data-mast-copy]').forEach(n=>{const s=copy[n.dataset.mastCopy]?.[i];if(s&&n.textContent!==s)n.textContent=s;});
    mast.querySelectorAll('[data-mast-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mastLang===lang)));
    mast.querySelector('.djf-mast-languages').setAttribute('aria-label',copy.language[i]);
    mast.querySelector('#station-ticker').setAttribute('aria-label',copy.ticker[i]);
    nav.setAttribute('aria-label',copy.nav[i]);
    nav.querySelectorAll('a').forEach(a=>{
      const u=new URL(a.getAttribute('href'),location.origin);
      if(u.origin===location.origin){u.searchParams.set('lang',lang);a.href=u.pathname+u.search+u.hash;}
      if(a.dataset.mastRoute===active)a.setAttribute('aria-current',active==='news'?'location':'page');else a.removeAttribute('aria-current');
    });
    more.toggleAttribute('data-current',!!more.querySelector('[aria-current]'));
  }
  function setLanguage(lang) {
    if(!langs.includes(lang))return;
    try{localStorage.setItem(storageKey,lang);}catch{}
    try{const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(history.state,'',u);}catch{}
    if(typeof window.DJF_I18N?.setLanguage==='function')window.DJF_I18N.setLanguage(lang);
    else {root.lang=lang;window.dispatchEvent(new CustomEvent('djf:languagechange',{detail:{language:lang}}));}
    sync();
  }
  let saved='';try{saved=localStorage.getItem(storageKey)||'';}catch{}
  const initial=[new URLSearchParams(location.search).get('lang'),window.DJF_I18N?.language,saved,navigator.language?.slice(0,2),root.lang.slice(0,2),'da'].find(x=>langs.includes(x));
  if(!window.DJF_I18N&&initial!==root.lang){root.lang=initial;window.dispatchEvent(new CustomEvent('djf:languagechange',{detail:{language:initial}}));}
  mast.querySelectorAll('[data-mast-lang]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.mastLang)));
  window.addEventListener('djf:languagechange',sync);
  window.addEventListener('hashchange',sync);
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['lang']});
  window.addEventListener('storage',e=>{if(e.key===storageKey&&!window.DJF_I18N&&langs.includes(e.newValue)){root.lang=e.newValue;sync();}});
  document.addEventListener('click',e=>{if(more.open&&!more.contains(e.target))more.open=false;});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&more.open){more.open=false;more.querySelector('summary').focus();}});
  more.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{more.open=false;}));
  sync();
})();
