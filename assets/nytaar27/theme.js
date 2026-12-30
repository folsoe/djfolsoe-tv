(() => {
  'use strict';
  const root=document.documentElement;
  if(window.djfParty27||!root.matches('[data-djf-home],[data-djf-public]'))return;
  window.djfParty27=true;
  const base=new URL('.',document.currentScript.src);
  const start=Date.parse('2026-12-30T00:00:00+01:00'),end=Date.parse('2027-01-01T06:00:00+01:00');
  const copy={
    da:{label:'NYTÅRSFESTEN · 31. DECEMBER',line:'To DJs. Én stor fest. Alle er inviteret!',watch:'Kom med på Twitch',hosts:'DJ KESSE DK × DJ FOLSOE',alt:'Nytårsfesten 31. december 2026 med DJ KESSE DK og DJ FOLSOE – velkommen til 2027',title:'Nytårsfesten 2026/27 · DJ KESSE DK × DJ FOLSOE'},
    en:{label:'NEW YEAR’S EVE PARTY · 31 DECEMBER',line:'Two DJs. One big party. Everyone’s invited!',watch:'Join the party on Twitch',hosts:'DJ KESSE DK × DJ FOLSOE',alt:'New Year’s Eve party on 31 December 2026 with DJ KESSE DK and DJ FOLSOE – welcome 2027',title:'New Year’s Eve Party 2026/27 · DJ KESSE DK × DJ FOLSOE'},
    de:{label:'SILVESTERPARTY · 31. DEZEMBER',line:'Zwei DJs. Eine große Party. Alle sind eingeladen!',watch:'Auf Twitch mitfeiern',hosts:'DJ KESSE DK × DJ FOLSOE',alt:'Silvesterparty am 31. Dezember 2026 mit DJ KESSE DK und DJ FOLSOE – willkommen 2027',title:'Silvesterparty 2026/27 · DJ KESSE DK × DJ FOLSOE'}
  };
  let link,strip,observer,timer,oldTitle,oldColor,oldArt,oldAlt,oldWidth,oldHeight;
  const home=root.hasAttribute('data-djf-home');
  const color=document.querySelector('meta[name="theme-color"]');
  const art=()=>document.querySelector('#road27 .road27-art img');
  function language(){const l=(root.lang||'da').slice(0,2).toLowerCase();return Object.hasOwn(copy,l)?l:'da'}
  function render(){
    const lang=language(),w=copy[lang];
    if(home){
      const img=art();
      if(img){const url=new URL(lang+'.webp',base).href;if(img.src!==url)img.src=url;img.alt=w.alt;img.width=1600;img.height=680;}
      document.title=w.title;
    }else if(strip){
      strip.lang=lang;
      strip.querySelectorAll('[data-party-copy]').forEach(x=>x.textContent=w[x.dataset.partyCopy]);
    }
  }
  function finish(){
    clearTimeout(timer);observer?.disconnect();strip?.remove();link?.remove();root.classList.remove('fest27');
    if(home&&oldTitle!==undefined){document.title=oldTitle;const img=art();if(img&&oldArt){img.setAttribute('src',oldArt);img.alt=oldAlt;img.width=oldWidth;img.height=oldHeight}}
    if(color&&oldColor!==undefined)color.setAttribute('content',oldColor);
  }
  function run(){
    const now=Date.now();if(now>=end){finish();return}
    if(now<start){timer=setTimeout(run,Math.min(start-now,60000));return}
    if(!link){
      oldTitle=document.title;oldColor=color?.getAttribute('content');
      if(color)color.setAttribute('content','#120e10');
      const img=art();if(img){oldArt=img.getAttribute('src');oldAlt=img.alt;oldWidth=img.width;oldHeight=img.height}
      root.classList.add('fest27');
      link=document.createElement('link');link.rel='stylesheet';link.href=new URL('theme.css?v=20261230',base).href;document.head.append(link);
      if(!home){
        const main=document.querySelector('main');
        if(main){
          strip=document.createElement('aside');strip.className='fest27-strip';
          strip.innerHTML='<a class="fest27-strip-info" href="/#road27"><span data-party-copy="label"></span><strong data-party-copy="hosts"></strong><small data-party-copy="line"></small></a><a class="fest27-strip-watch" href="https://www.twitch.tv/djfolsoe" data-party-copy="watch"></a>';
          main.before(strip);
        }
      }
      render();observer=new MutationObserver(render);observer.observe(root,{attributes:true,attributeFilter:['lang']});
    }
    timer=setTimeout(run,Math.min(end-now,60000));
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){clearTimeout(timer);run()}});
  run();
})();
