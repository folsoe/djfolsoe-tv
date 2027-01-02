/* One station spotlight, using the exact same data as the Main ad rotation. */
(() => {
'use strict';
const core=window.DJF_SPOTLIGHT,hero=document.querySelector('#main > .hero');
if(!core||!hero||document.getElementById('djf-spotlight'))return;
const lang=()=>Math.max(0,core.langs.indexOf(document.documentElement.lang.slice(0,2)));
const words={
 title:['Oplev DJ FOLSOE','Experience DJ FOLSOE','Erlebe DJ FOLSOE'],
 tabs:['Vælg indslag','Choose a feature','Wähle einen Beitrag'],
 pause:['Sæt rotation på pause','Pause rotation','Wechsel pausieren'],
 resume:['Start rotation','Start rotation','Wechsel starten'],
 next:['Nyt indslag','Next feature','Nächster Beitrag'],
 other:['Udforsk showet','Explore the show','Entdecke die Show'],
 schedule:['Se kommende shows','See upcoming shows','Kommende Shows ansehen'],
 // Each button restarts the time allowance, but focus/hover protects reading.
 tabsName:{chat:['Chatmission','Chat mission','Chat-Mission'],twitch:['Næste show','Next show','Nächste Show'],facebook:['Musiksnakken','Music talk','Musiktalk'],discord:['Fællesskabet','Community','Community'],playlist:['Ugens playlister','Weekly playlists','Wochen-Playlists'],quiz:['Musikquiz','Music quiz','Musikquiz'],news:['Musikredaktionen','Music desk','Musikredaktion'],backstage:['Bag DJ-pulten','Behind the decks','Hinter den Decks']}
};
const el=(tag,cls)=>Object.assign(document.createElement(tag),cls?{className:cls}:{});
const section=el('section');section.id='djf-spotlight';section.setAttribute('translate','no');
const top=el('div','spot-top'),controls=el('div','spot-tabs'),pause=el('button','spot-pause');controls.setAttribute('role','group');pause.type='button';
const tabs=core.kinds.map(kind=>{
 const b=el('button','spot-tab');b.type='button';b.dataset.kind=kind;b.setAttribute('aria-controls','spot-panel');
 const dot=el('span','spot-tab-dot');dot.setAttribute('aria-hidden','true');const label=el('span','spot-tab-label');b.append(dot,label);controls.append(b);return b;
});
top.append(controls,pause);
const panel=el('div','spot-panel');panel.id='spot-panel';panel.setAttribute('role','group');
const artWrap=el('div','spot-art-wrap'),art=el('div','fanArt'),head=el('strong');head.append(document.createTextNode(' '),el('b'));art.append(head);artWrap.append(art);
const info=el('div','spot-info'),topic=el('div','spot-topic'),tag=el('span','spot-topic-label'),body=el('h2','spot-question'),detail=el('p','spot-detail');
body.id='spot-title';panel.setAttribute('aria-labelledby',body.id);topic.append(tag,body,detail);
const actions=el('div','spot-actions'),cta=el('a','spot-cta'),second=el('a','spot-second'),next=el('button','spot-next');next.type='button';actions.append(cta,second,next);info.append(topic,actions);
const foot=el('div','spot-bottom'),footLeft=el('span'),footRight=el('span');foot.append(footLeft,footRight);
panel.append(artWrap,info,foot);section.append(top,panel);
const shared=el('style');shared.textContent=core.css;section.prepend(shared);hero.before(section);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let active=0,steps=core.kinds.map(()=>0),paused=reduce.matches,deadline=Date.now()+15000,signature='',hover=false,source;
function render(force=false){
 const l=lang(),kind=core.kinds[active],v=source.view(kind,l,steps[active]);
 const id=source.key()+'|'+active+'|'+steps[active]+'|'+l+'|'+paused;
 if(!force&&signature===id)return;signature=id;
 section.setAttribute('aria-label',words.title[l]);controls.setAttribute('aria-label',words.tabs[l]);
 section.style.setProperty('--spot-accent',v.accent);section.style.setProperty('--spot-tint',v.tint);
 tabs.forEach((b,i)=>{b.querySelector('.spot-tab-label').textContent=words.tabsName[core.kinds[i]][l];b.setAttribute('aria-pressed',String(i===active));});
 pause.textContent=(paused?words.resume:words.pause)[l];pause.setAttribute('aria-pressed',String(paused));
 source.paint(art,v);tag.textContent=v.left;body.textContent=v.body;detail.textContent=v.detail;
 cta.href=v.url;cta.textContent=v.action;
 if(v.showPath){const u=new URL(v.showPath);u.searchParams.set('lang',core.langs[l]);second.href=u.href;second.textContent=words.other[l];second.hidden=false;}
 else if(kind==='twitch'){second.href='/#upcoming-shows';second.textContent=words.schedule[l];second.hidden=false;}
 else {second.hidden=true;second.removeAttribute('href');}
 next.textContent=words.next[l]+' →';
 footLeft.textContent=v.left;footRight.textContent=v.right;
}
source=core.create(()=>render(true));
function activate(i,advance=false){
 if(advance)steps[active]++;
 active=i;deadline=Date.now()+15000;render(true);
}
tabs.forEach((b,i)=>b.addEventListener('click',()=>activate(i)));
pause.addEventListener('click',()=>{paused=!paused;deadline=Date.now()+15000;render(true);});
next.addEventListener('click',()=>{const kind=core.kinds[active];steps[active]++;active=(active+1)%tabs.length;deadline=Date.now()+15000;render(true);});
section.addEventListener('pointerenter',()=>hover=true);section.addEventListener('pointerleave',()=>{hover=false;deadline=Date.now()+15000});
section.addEventListener('focusout',()=>{deadline=Date.now()+15000});
reduce.addEventListener?.('change',e=>{if(e.matches){paused=true;render(true)}});
window.addEventListener('djf:languagechange',()=>render(true));
const observer=new MutationObserver(()=>render(true));observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
const timer=setInterval(()=>{
 if(document.hidden)return;
 if(!paused&&!hover&&!section.contains(document.activeElement)&&Date.now()>=deadline)activate((active+1)%tabs.length,true);
 else render();
},1000);
window.addEventListener('pagehide',()=>{clearInterval(timer);observer.disconnect();source.stop()},{once:true});
render(true);
})();
