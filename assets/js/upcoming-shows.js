/* Permanent homepage programme: current published dates first, regular schedule as fallback. */
(()=>{'use strict';
const panel=document.getElementById('upcoming-shows');if(!panel)return;
const startAt=Date.parse('2027-01-01T00:00:00+01:00'),zone='Europe/Copenhagen',langs=['da','en','de'],locales=['da-DK','en-GB','de-DE'];
const copy={
 heading:['Kommende shows','Upcoming shows','Die nächsten Shows'],
 intro:['De næste planlagte udsendelser på Twitch. Alle tider er dansk tid.','Our next scheduled broadcasts on Twitch. All times are Copenhagen time.','Die nächsten geplanten Sendungen auf Twitch. Alle Zeiten gelten für Kopenhagen.'],
 next:['Næste show','Next show','Nächste Show'],countdown:['Næste show om','Next show in','Nächste Show in'],
 watch:['Se med på Twitch','Watch on Twitch','Auf Twitch zuschauen'],listen:['Ugens playlister','This week’s playlists','Playlists der Woche'],
 open:['Se showet','Explore the show','Zur Show'],spotify:['Spotify-playliste','Spotify playlist','Spotify-Playlist'],
 empty:['Vi gør næste sendeplan klar.','We’re preparing the next line-up.','Wir bereiten den nächsten Sendeplan vor.'],
 schedule:['Kommende udsendelser','Upcoming broadcasts','Kommende Sendungen'],
 check:['Se sendeplanen på Twitch','Check the Twitch schedule','Zum Twitch-Sendeplan'],
 days:['Dage','Days','Tage'],hours:['Timer','Hours','Std.'],minutes:['Min.','Min.','Min.'],seconds:['Sek.','Sec.','Sek.']
};
const paths={trance:'/shows/trance-tuesday/',eurodance:'/shows/eurodance/',weekend:'/shows/weekend/',retro:'/shows/retro-hits/',popup:'/shows/pop-up/',fredagsbar:'/shows/fredagsbar/'};
const palette={trance:'#67e8f9',eurodance:'#eaff46',weekend:'#ff9c59',retro:'#ffbd88',popup:'#ff876f',fredagsbar:'#d8a6ff'};
const selector=s=>panel.querySelector(s),set=(s,v)=>{const e=selector(s);if(e&&e.textContent!==v)e.textContent=v;};
const cph=new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const cphParts=ms=>Object.fromEntries(cph.formatToParts(ms).filter(x=>x.type!=='literal').map(x=>[x.type,+x.value]));
const pad=x=>String(x).padStart(2,'0');
const dateKey=ms=>{const p=cphParts(ms);return p.year+'-'+pad(p.month)+'-'+pad(p.day);};
const timeText=ms=>{const p=cphParts(ms);return pad(p.hour)+':'+pad(p.minute);};
function cphInstant(date,time){if(!/^\d{4}-\d{2}-\d{2}$/.test(date||'')||!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time||''))return NaN;const [y,m,d]=date.split('-').map(Number),[h,i]=time.split(':').map(Number),target=Date.UTC(y,m-1,d,h,i);let ms=target;for(let n=0;n<3;n++){const q=cphParts(ms);ms+=target-Date.UTC(q.year,q.month-1,q.day,q.hour,q.minute,q.second);}return dateKey(ms)===date&&timeText(ms)===time?ms:NaN;}
const keyFor=(title,hint)=>Object.hasOwn(paths,hint)?hint:/trance/i.test(title)?'trance':/classic dance|eurodance/i.test(title)?'eurodance':/retro/i.test(title)?'retro':/weekend/i.test(title)?'weekend':/fredagsbar/i.test(title)?'fredagsbar':'popup';
const validId=id=>typeof id==='string'&&/^[A-Za-z0-9]{22}$/.test(id);
let feed={audience:null,current:null,launch:null},lastPoll=0,polling=false,timer=0,lastPaint='';
const safeTitle=s=>typeof s==='string'&&s.trim()&&s.length<=100;
function datedShows(data,now){if(data?.schema!==1||!data.shows||typeof data.shows!=='object')return [];return Object.entries(data.shows).flatMap(([hint,s])=>{
 if(!s||s.archive||!safeTitle(s.name)||!validId(s.id))return [];
 const at=cphInstant(s.date,s.start),end=cphInstant(s.date,s.end);
 if(!(at>now&&end>at&&end-at<=12*3600000&&at-now<=28*86400000))return [];
 return [{title:s.name,key:keyFor(s.name,hint),at,end,id:s.id}];
});}
const rowKey=r=>r.key+'|'+dateKey(r.at)+(r.key==='popup'?'|'+r.at:'');
function upcoming(now){
 const published=new Map();
 for(const r of [...datedShows(feed.launch,now),...datedShows(feed.current,now)])published.set(rowKey(r),r);
 const a=feed.audience,from=Date.parse(a?.from),until=Date.parse(a?.until),covered=Array.isArray(a?.shows)&&Number.isFinite(from)&&Number.isFinite(until)&&from<=now&&now<until&&until-from<=21*86400000;
 const byKey=new Map();
 if(covered)for(const s of a.shows){const at=Date.parse(s?.start),end=Date.parse(s?.end);if(!safeTitle(s?.title)||!(at>now&&end>at&&at<until&&end-at<=12*3600000))continue;const r={title:s.title,key:keyFor(s.title),at,end};const pub=published.get(rowKey(r));if(pub?.at===at&&pub?.end===end)r.id=pub.id;byKey.set(rowKey(r),r);}
 for(const [k,r] of published)if(!byKey.has(k)&&!(covered&&r.at>=from&&r.at<until))byKey.set(k,r);
 // The site’s approved regular programme is the fallback beyond the latest confirmed programme.
 let cursor=now;const bridge=window.DJF_BRIDGE;
 for(let i=0;i<20&&typeof bridge?.nextShow==='function';i++){
  const n=bridge.nextShow(null,cursor);
  if(n?.state!=='ready'||!(n.at>cursor&&Number.isFinite(n.end)&&n.end>n.at)||!safeTitle(n.title))break;
  cursor=n.at;const r={title:n.title,key:keyFor(n.title,n.key),at:n.at,end:n.end};const k=rowKey(r);
  if(!byKey.has(k)&&!(covered&&r.at>=from&&r.at<until))byKey.set(k,r);
 }
 return [...byKey.values()].filter(r=>r.at>now).sort((a,b)=>a.at-b.at).slice(0,4);
}
async function refresh(now){
 if(polling||now-lastPoll<300000)return;lastPoll=now;polling=true;
 try{
  const pairs=[['audience','/assets/data/audience.json'],['current','/assets/data/show-playlists.json'],['launch','/assets/data/launch-playlists-2027.json']];
  await Promise.allSettled(pairs.map(async ([key,url])=>{const response=await fetch(url,{cache:'no-cache',credentials:'omit',signal:AbortSignal.timeout(6000)});if(!response.ok)throw Error('Unavailable');const value=await response.json();if(value&&typeof value==='object')feed[key]=value;}));
 }finally{polling=false;draw();}
}
const link=(r)=>validId(r.id)?'https://open.spotify.com/playlist/'+r.id:paths[r.key]||'/shows/';
function formatDate(ms,l){return new Intl.DateTimeFormat(locales[l],{timeZone:zone,weekday:'short',day:'numeric',month:'short'}).format(ms);}
function createRow(r,i,l){
 const a=document.createElement('a');a.className='upcoming-row';a.dataset.key=r.key;a.dataset.at=String(r.at);a.href=link(r);a.style.setProperty('--show-accent',palette[r.key]||'#b9c9ee');
 if(validId(r.id)){a.target='_blank';a.rel='noopener noreferrer';}
 if(i===0)a.dataset.next='true';
 const logo=document.createElement('img');logo.src='/assets/folsoe/'+r.key+'.webp';logo.alt='';logo.loading='lazy';logo.width=54;logo.height=54;logo.addEventListener('error',()=>{logo.hidden=true;},{once:true});
 const body=document.createElement('span');body.className='upcoming-row-copy';
 const date=document.createElement('span');date.className='upcoming-row-date';date.textContent=formatDate(r.at,l)+' · '+timeText(r.at)+'–'+timeText(r.end);
 const title=document.createElement('strong');title.textContent=r.title;body.append(date,title);
 const end=document.createElement('span');end.className='upcoming-row-end';end.textContent=validId(r.id)?'Spotify →':copy.open[l]+' →';
 a.setAttribute('aria-label',(i===0?copy.next[l]+' · ':'')+r.title+' · '+date.textContent+' · '+(validId(r.id)?copy.spotify[l]:copy.open[l]));a.append(logo,body,end);return a;
}
function draw(){
 const now=Date.now();panel.hidden=now<startAt;
 if(panel.hidden)return;
 const l=Math.max(0,langs.indexOf(document.documentElement.lang.slice(0,2))),rows=upcoming(now),next=rows[0];
 refresh(now);
 const state=l+':'+JSON.stringify(rows);
 if(state!==lastPaint){lastPaint=state;
  set('#upcoming-title',copy.heading[l]);set('.upcoming-intro',copy.intro[l]);set('.upcoming-watch',copy.watch[l]+' ↗');set('.upcoming-listen',copy.listen[l]);
  const list=selector('.upcoming-rows'),active=list.contains(document.activeElement)?document.activeElement?.dataset?.at:null;list.setAttribute('aria-label',copy.schedule[l]);
  if(rows.length)list.replaceChildren(...rows.map((r,i)=>createRow(r,i,l)));else{const a=document.createElement('a');a.className='upcoming-empty';a.href='https://www.twitch.tv/djfolsoe/schedule';a.textContent=copy.check[l]+' ↗';list.replaceChildren(a);}
  if(active)list.querySelector('[data-at="'+active+'"]')?.focus({preventScroll:true});
  panel.style.setProperty('--next-accent',next?palette[next.key]||'#b9c9ee':'#b9c9ee');
  const img=selector('.upcoming-art img');
  if(next){img.hidden=false;img.src='/assets/folsoe/'+next.key+'.webp';img.alt=next.title;set('.upcoming-art-label',copy.next[l]);set('.upcoming-feature-title',next.title);set('.upcoming-clock-date',formatDate(next.at,l)+' · '+timeText(next.at)+' · '+['dansk tid','Copenhagen time','Kopenhagener Zeit'][l]);}
  else{img.hidden=true;set('.upcoming-art-label',copy.empty[l]);set('.upcoming-feature-title','DJ FOLSOE');set('.upcoming-clock-date','');}
  set('#upcoming-countdown-label',copy.countdown[l]);for(const k of ['days','hours','minutes','seconds'])set('[data-up-unit="'+k+'"]',copy[k][l]);
 }
 if(next){const left=Math.max(0,Math.ceil((next.at-now)/1000)),parts={days:Math.floor(left/86400),hours:Math.floor(left/3600)%24,minutes:Math.floor(left/60)%60,seconds:left%60};for(const k of Object.keys(parts))set('[data-up-part="'+k+'"]',pad(parts[k]));set('.upcoming-sr',Object.keys(parts).map(k=>parts[k]+' '+copy[k][l]).join(', '));}
 else{for(const k of ['days','hours','minutes','seconds'])set('[data-up-part="'+k+'"]','–');set('.upcoming-sr',copy.empty[l]);}
}
function tick(){clearTimeout(timer);draw();if(document.hidden)return;const now=Date.now();timer=setTimeout(tick,now<startAt?Math.min(60000,startAt-now):1000-(now%1000));}
selector('.upcoming-art img').addEventListener('error',e=>{e.currentTarget.hidden=true;});
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer);else tick();});
window.addEventListener('djf:languagechange',draw);window.addEventListener('djf:bridge',draw);new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});tick();
})();
