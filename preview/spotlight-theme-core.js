/* DJ FOLSOE Spotlight | schema 1, shared data with active Main theme adapter. */
(function(global){
'use strict';
if(global.DJF_SPOTLIGHT)return;
const base='https://folsoetv.dk', url=base+'/assets/data/audience.json';
const kinds=['chat','twitch','facebook','discord','playlist','quiz','news','backstage'], langs=['da','en','de'];
const locales=['da-DK','en-GB','de-DE'], zone='Europe/Copenhagen';
const kindsCopy={
 chat:['CHATMISSION','CHAT MISSION','CHAT-MISSION'],
 twitch:['NÆSTE SHOW','NEXT SHOW','NÄCHSTE SHOW'],
 facebook:['MUSIKSNAKKEN','MUSIC TALK','MUSIKTALK'],
 discord:['FÆLLESSKABET','COMMUNITY','COMMUNITY'],
 playlist:['UGENS PLAYLISTER','WEEKLY PLAYLISTS','PLAYLISTS DER WOCHE'],
 quiz:['MUSIKQUIZ','MUSIC QUIZ','MUSIKQUIZ'],
 news:['MUSIKREDAKTIONEN','MUSIC DESK','MUSIKREDAKTION'],
 backstage:['BAG DJ-PULTEN','BEHIND THE DECKS','HINTER DEN DECKS']
};
const looks={
 chat:{accent:'#ddff67',tint:'#752ec9',art:'/assets/img/discord-record-promo.jpg',pos:'68% center'},
 twitch:{accent:'#ffab68',tint:'#9e3e55',art:'/assets/img/dj-folsoe-portrait.png',pos:'center 18%'},
 facebook:{accent:'#7ee8ff',tint:'#2353c6',art:'/assets/img/facebook-dj-promo.jpg',pos:'62% center'},
 discord:{accent:'#ceb7ff',tint:'#6149bd',art:'/assets/img/editorial/record-shop.jpg',pos:'78% center'},
 playlist:{accent:'#65f2a4',tint:'#14594c',art:'/assets/img/editorial/headphones.jpg',pos:'70% center'},
 quiz:{accent:'#ffd46f',tint:'#925523',art:'/assets/img/editorial/retro-deck.jpg',pos:'70% center'},
 news:{accent:'#ff8acb',tint:'#8e276a',art:'/assets/img/editorial/radio-history.jpg',pos:'65% center'},
 backstage:{accent:'#a7c3ff',tint:'#34458d',art:'/assets/img/editorial/decks.jpg',pos:'75% center'}
};
const shows={
 trance:{color:'#67e8f9',logo:'trance',path:'/shows/trance-tuesday/'},
 eurodance:{color:'#eaff46',logo:'eurodance',path:'/shows/eurodance/'},
 weekend:{color:'#ff9c59',logo:'weekend',path:'/shows/weekend/'},
 retro:{color:'#ffbd88',logo:'retro',path:'/shows/retro-hits/'},
 popup:{color:'#c6ff14',logo:'popup',path:'/shows/pop-up/'},
 fredagsbar:{color:'#ff655f',logo:'fredagsbar',path:'/shows/fredagsbar/'}
};

// Exact palette and theme IDs from the existing approved Main artwork renderer.
// Inactive/retired IDs are not revived; the documented aliases still work.
const themes=Object.freeze({
 trance:{name:'Trance Tuesday',accent:'#56eeff',mix:'#9749ff',tint:'#39205f',logo:'trance'},
 eurodance:{name:'Classic Dance #90 #00',accent:'#eeff17',mix:'#ff24a1',tint:'#691c69',logo:'eurodance'},
 weekend:{name:'Weekend',accent:'#ff8236',mix:'#45baff',tint:'#713a52',logo:'weekend'},
 retro:{name:'Retro Hits',accent:'#ffbd5b',mix:'#ff4125',tint:'#74352c',logo:'retro'},
 popup:{name:'Pop Up Live',accent:'#c6ff14',mix:'#457cff',tint:'#29377a',logo:'popup'},
 fredagsbar:{name:'Fredagsbar',accent:'#ff655f',mix:'#ffca53',tint:'#6e2842',logo:'fredagsbar'}
});
const aliases=Object.freeze({'classic-dance':'eurodance',classicdance:'eurodance','retro-hits':'retro','trance-tuesday':'trance','pop-up':'popup','retired-am':'popup','retired-nd':'popup'});
function themeKey(raw){const k=typeof raw==='string'?raw.trim().toLowerCase().replace(/^theme-/,''):'';const id=Object.hasOwn(aliases,k)?aliases[k]:k;return Object.hasOwn(themes,id)?id:'';}
const magazine=base+'/#djf-musikmagasin';

const destinations={chat:'https://www.twitch.tv/djfolsoe',twitch:'https://www.twitch.tv/djfolsoe',facebook:'https://www.facebook.com/profile.php?id=61550472850742',discord:base+'/discord/',playlist:base+'/#show-playlists',quiz:base+'/#redaktionen',news:base+'/#musiknyheder',backstage:base+'/#djf-live-lounge'};
const fallback=[
 {id:'chat-basic',kind:'chat',head:[['HVAD','SPILLER VI?'],['WHAT SHALL','WE PLAY?'],['WAS SOLLEN','WIR SPIELEN?']],body:['Hvilken sang løfter din dag?','Which song lifts your day?','Welcher Song hebt deine Stimmung?'],action:['Sig hej på Twitch','Say hi on Twitch','Sag Hallo auf Twitch'],detail:['Del dit bud i chatten, når Sune er live.','Share your pick in chat when Sune is live.','Teile deinen Tipp im Chat, wenn Sune live ist.']},
 {id:'twitch-basic',kind:'twitch',head:[['VI SES PÅ','TWITCH!'],['SEE YOU ON','TWITCH!'],['BIS BALD AUF','TWITCH!']],body:['Se hvornår DJ FOLSOE sender næste gang.','Find out when DJ FOLSOE is on next.','Sieh nach, wann DJ FOLSOE wieder sendet.'],action:['Se med på Twitch','Watch on Twitch','Auf Twitch zuschauen'],detail:['Følg kanalen for næste udsendelse.','Follow the channel for the next broadcast.','Folge dem Kanal für die nächste Sendung.']},
 {id:'fb-basic',kind:'facebook',head:[['MUSIKKEN','LEVER VIDERE!'],['MUSIC','LIVES ON!'],['MUSIK','LEBT WEITER!']],body:['Følg showopslag og musiknyt.','Follow show updates and music news.','Folge Show-Ankündigungen und Musiknews.'],action:['Følg på Facebook','Follow on Facebook','Auf Facebook folgen'],detail:['Del dit musikminde.','Share your music memory.','Teile deine Musikerinnerung.']},
 {id:'discord-basic',kind:'discord',head:[['DEL DIT','MUSIKMINDE!'],['SHARE A','MUSIC MEMORY!'],['TEILE DEINE','MUSIKERINNERUNG!']],body:['Del en sang eller en plade, der betyder noget.','Share a song or record that means something.','Teile einen Song oder eine Platte, die dir etwas bedeutet.'],action:['Kom med på Discord','Join us on Discord','Komm auf unseren Discord'],detail:['Vi fortsætter snakken efter showet.','Keep the conversation going after the show.','Nach der Show geht das Gespräch weiter.']},
 {"id":"playlist-four-shows","kind":"playlist","head":[["TAG BEATET","MED HJEM!"],["TAKE THE","BEAT HOME!"],["NIMM DEN","BEAT MIT!"]],"body":["Fire shows, fire musikprofiler. Find din næste Spotify-playliste.","Four shows, four sounds. Find your next Spotify playlist.","Vier Shows, vier Sounds. Finde deine nächste Spotify-Playlist."],"action":["Find ugens playlister","Find this week’s playlists","Playlists der Woche"],"detail":["Fra trance og dance til Weekend og Retro Hits. Find de aktuelle showlister samlet på folsoetv.dk.","From trance and dance to Weekend and Retro Hits, find the current show playlists in one place.","Von Trance und Dance bis Weekend und Retro Hits: Alle aktuellen Show-Playlists an einem Ort."]},
 {"id":"quiz-bpm","kind":"quiz","head":[["HURTIG","MUSIKQUIZ!"],["QUICK","MUSIC QUIZ!"],["KURZES","MUSIKQUIZ!"]],"body":["Hvad står BPM for? A: Beats per minute · B: Bass per mix · C: Beat power mode","What does BPM stand for? A: Beats per minute · B: Bass per mix · C: Beat power mode","Wofür steht BPM? A: Beats per minute · B: Bass per mix · C: Beat power mode"],"action":["Prøv dagens quiz","Try today’s quiz","Zum Tagesquiz"],"detail":["Svaret er A: antal slag pr. minut. Prøv den aktuelle musikquiz i Musikredaktionen.","Answer: A, the number of beats per minute. Try the current quiz in the music desk.","Richtig ist A: Schläge pro Minute. Probiere das aktuelle Quiz in der Musikredaktion."]},
 {"id":"desk-discover","kind":"news","head":[["BAG OM","MUSIKKEN!"],["BEHIND","THE MUSIC!"],["HINTER","DER MUSIK!"]],"body":["Ny musik, gamle klassikere og historierne, der forbinder dem.","New music, old classics and the stories that connect them.","Neue Musik, alte Klassiker und die Geschichten, die sie verbinden."],"action":["Åbn Musikredaktionen","Open the music desk","Zur Musikredaktion"],"detail":["Gå på opdagelse i musikhistorier, nye udgivelser og kilder – også når vi er offline.","Discover music stories, new releases and their sources, even when we’re off air.","Entdecke Musikgeschichten, Neuerscheinungen und Quellen, auch wenn wir offline sind."]},
 {"id":"backstage-break","kind":"backstage","head":[["LYT EFTER","DET LILLE SKIFT!"],["LISTEN FOR","THE SWITCH!"],["HÖR AUF","DEN WECHSEL!"]],"body":["Lyt efter det øjeblik, bassen forsvinder, og hvordan energien bygges op igen.","Listen for the moment the bass drops out, and how the energy builds again.","Achte darauf, wann der Bass aussetzt und wie sich die Energie wieder aufbaut."],"action":["Oplev Live Lounge","Explore Live Lounge","Zur Live Lounge"],"detail":["Bag pulten handler det også om de små detaljer. Find flere lytteøvelser i vores fælles Live Lounge.","Behind the decks, the small details matter too. Find more listening prompts in Live Lounge.","Hinter den Decks zählen auch kleine Details. Weitere Hörübungen findest du in der Live Lounge."]}
];
const str=(v,max)=>typeof v==='string'&&v.trim().length>0&&v.length<=max&&!/[<>\u0000-\u001f]/.test(v);
const tri=(v,max)=>Array.isArray(v)&&v.length===3&&v.every(s=>str(s,max));
const valid=c=>c&&str(c.id,60)&&kinds.includes(c.kind)&&Array.isArray(c.head)&&c.head.length===3&&c.head.every(h=>Array.isArray(h)&&h.length===2&&h.every(s=>str(s,22)))&&tri(c.body,105)&&tri(c.action,34)&&tri(c.detail,190);
const validFeed=d=>{
 if(!d||!Array.isArray(d.shows)||d.spotlight?.schema!==1||!str(d.spotlight.edition,80)||!Array.isArray(d.spotlight.cards)||d.spotlight.cards.length>32)return false;
 const c=d.spotlight.cards;return c.every(valid)&&new Set(c.map(x=>x.id)).size===c.length&&kinds.every(k=>c.some(x=>x.kind===k));
};
const keyOf=t=>/trance/i.test(t)?'trance':/classic dance|eurodance/i.test(t)?'eurodance':/retro/i.test(t)?'retro':/weekend/i.test(t)?'weekend':/fredagsbar/i.test(t)?'fredagsbar':/pop[ -]?up/i.test(t)?'popup':'';
const dayFormat=new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'});
const dayNumber=now=>Math.floor(Date.parse(dayFormat.format(now)+'T00:00:00Z')/86400000);
function nextShow(d,now,l){
 if(!d||!Array.isArray(d.shows))return null;
 const from=Date.parse(d.from),until=Date.parse(d.until);
 if(!(from<=now&&now<until&&until-from<=21*86400000))return null;
 const x=d.shows.filter(s=>s&&!s.cancelled&&!s.canceled&&!s.canceledUntil&&str(s.title,80)&&Date.parse(s.start)>now&&Date.parse(s.start)<until&&Date.parse(s.end)>Date.parse(s.start)&&Date.parse(s.end)-Date.parse(s.start)<=12*3600000).sort((a,b)=>Date.parse(a.start)-Date.parse(b.start))[0];
 if(!x)return null;
 const start=Date.parse(x.start),end=Date.parse(x.end),k=keyOf(x.title);
 const time=new Intl.DateTimeFormat(locales[l],{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const date=new Intl.DateTimeFormat(locales[l],{timeZone:zone,weekday:'short',day:'numeric',month:'short'});
 return {title:x.title,key:k,date:date.format(start)+' · '+time.format(start)+'–'+time.format(end),at:start,end};
}
function themePool(d,theme,kind){
 const cards=d?.spotlight?.themeCards?.[theme];
 if(!Array.isArray(cards)||cards.length>14||!cards.every(c=>valid(c)&&c.kind!=='twitch')||new Set(cards.map(c=>c.id)).size!==cards.length)return [];
 return cards.filter(c=>c.kind===kind);
}
function view(data,kind,l,k=0,now=Date.now(),activeTheme=''){
 l=langs.includes(l)?langs.indexOf(l):Number.isInteger(l)&&l>=0&&l<3?l:0;
 if(!kinds.includes(kind))kind='chat';
 const safeData=validFeed(data)?data:null;
 const theme=themeKey(activeTheme),profile=themes[theme];
 const themed=profile?themePool(safeData,theme,kind):[];
 const pool=themed.length?themed:(safeData?safeData.spotlight.cards:fallback).filter(x=>x.kind===kind);
 const idx=((dayNumber(now)+(Number.isSafeInteger(k)?k:0))%pool.length+pool.length)%pool.length,c=pool[idx],look=looks[kind];
 const next=kind==='twitch'?nextShow(safeData,now,l):null,show=next&&shows[next.key];
 let head=c.head[l],body=c.body[l],action=c.action[l],detail=c.detail[l];
 if(next){
  head=[['NÆSTE','SHOW!'],['UP','NEXT!'],['ALS','NÄCHSTES!']][l];
  body=[`${next.title} · ${next.date}`,`${next.title} · ${next.date}`,`${next.title} · ${next.date}`][l];
  detail=['Alle tider er dansk tid. Følg med på Twitch, når vi sender.','All times are Copenhagen time. Join us on Twitch for the show.','Alle Zeiten gelten für Kopenhagen. Sei bei der Show auf Twitch dabei.'][l];
 }
 const nextKey=next?String(next.at):'';
 // Next show always advertises its real title and exact logo. The active palette remains on the surrounding card.
 const logo=next?(show?.logo||''):(profile?.logo||'');
 const logoTheme=logo;
 return {id:c.id+nextKey+(theme?'|'+theme:''),kind,theme,head:head.join('|'),body,action,detail,label:action,left:kindsCopy[kind][l],right:next?next.title:profile?.name||'DJ FOLSOE',
   url:themed.length&&kind==='news'?magazine:destinations[kind],art:base+look.art,pos:look.pos,accent:profile?.accent||show?.color||look.accent,tint:profile?.tint||look.tint,mix:profile?.mix||look.accent,
   logo:logo?base+'/assets/folsoe/'+logo+'.webp':'',logoTheme,showPath:show?base+show.path:'',next};
}
const css=`
.fanArt{position:relative;display:block;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:size;background:radial-gradient(ellipse at 6% 12%,var(--spot-tint),transparent 69%),linear-gradient(112deg,#15102a 0%,#1d1939 54%,#12172b 100%);color:white;--spot-accent:#ddff67;--spot-tint:#752ec9}
.fanArt::before{content:"";position:absolute;inset:-1px;z-index:-1;background:repeating-conic-gradient(from 220deg at 82% 52%,transparent 0deg 12deg,#ffffff13 13deg 14deg,transparent 15deg 32deg);mask-image:linear-gradient(90deg,transparent 35%,#000 85%);pointer-events:none}
.fanArt::after{content:"";position:absolute;inset:0 0 0 40%;z-index:-2;background:var(--spot-pic) var(--spot-pos,center)/cover no-repeat;mask-image:linear-gradient(90deg,transparent 0%,#000 45%);opacity:.90}
 .fanArt.has-show::after{opacity:.35}
.fanArt[data-spot-theme]:not([data-spot-theme=""]){background:radial-gradient(ellipse at 87% 45%,color-mix(in srgb,var(--spot-mix) 40%,transparent),transparent 66%),linear-gradient(112deg,var(--spot-tint),#19162d 58%,#111525)}
.fanArt[data-spot-theme]:not([data-spot-theme=""]) .spot-lines{border-image:linear-gradient(90deg,var(--spot-accent),var(--spot-mix)) 1}
.fanArt[data-spot-theme]:not([data-spot-theme=""]).has-show strong{width:55%;white-space:nowrap;overflow:visible}
.fanArt[data-spot-theme]:not([data-spot-theme=""]) .spot-logo{right:3%;width:36%;height:78%;top:10%;filter:drop-shadow(0 5px 9px #080718cc)}
.fanArt[data-spot-theme=trance].has-show::before{background:repeating-radial-gradient(ellipse at 78% 48%,transparent 0 16px,#56eeff20 17px 18px,transparent 19px 33px);mask-image:linear-gradient(90deg,transparent 12%,#000)}
.fanArt[data-spot-theme=eurodance].has-show::before{background:repeating-conic-gradient(#eeff172b 0 25%,transparent 25% 50%) 0 0/19px 19px;clip-path:polygon(55% 0,100% 0,100% 100%,74% 100%);mask-image:linear-gradient(90deg,transparent,#000)}
.fanArt[data-spot-theme=weekend].has-show::before{background:repeating-linear-gradient(0deg,transparent 0 15px,#ff82362d 16px 18px,transparent 19px 26px);mask-image:linear-gradient(90deg,transparent 35%,#000)}
.fanArt[data-spot-theme=retro].has-show::before{background:repeating-radial-gradient(circle at 81% 51%,transparent 0 10px,#ffbd5b25 11px 12px,transparent 13px 22px);mask-image:linear-gradient(90deg,transparent 25%,#000)}
.fanArt[data-spot-theme=fredagsbar].has-show::before{background:repeating-linear-gradient(120deg,transparent 0 18px,#ffca5324 19px 21px,transparent 22px 34px);mask-image:linear-gradient(90deg,transparent 25%,#000)}
.fanArt[data-spot-theme=popup].has-show::before{background:repeating-conic-gradient(from 220deg at 83% 48%,transparent 0 14deg,#c6ff142a 15deg 18deg,transparent 19deg 29deg);mask-image:linear-gradient(90deg,transparent 28%,#000)}

.fanArt[data-spot-kind=quiz]::before{background:radial-gradient(circle at 79% 49%,transparent 0 23%,#ffffff24 23.3% 23.8%,transparent 24% 31%,#ffffff1d 31.3% 31.9%,transparent 32%);mask-image:none}
.fanArt[data-spot-kind=playlist]::before{background:repeating-linear-gradient(130deg,transparent 0 22px,#ffffff17 24px 25px,transparent 27px 48px)}
.fanArt[data-spot-kind=news]::before{background:linear-gradient(45deg,transparent 50%,#ffffff14 50.3%,transparent 50.7%),repeating-linear-gradient(0deg,transparent 0 29px,#ffffff13 30px 31px)}
.fanArt[data-spot-kind=backstage]::before{background:repeating-radial-gradient(ellipse at 86% 54%,transparent 0 16px,#ffffff1b 17px 18px,transparent 20px 34px)}

.fanArt .spot-glint{position:absolute;z-index:0;inset:0 auto 0 -35%;width:30%;transform:skewX(-19deg);background:linear-gradient(90deg,transparent,#ffffff16,transparent);pointer-events:none}
.fanArt strong{position:absolute;left:5%;top:50%;width:66%;transform:translateY(-46%) rotate(-2deg);font:italic 950 clamp(16px,var(--spot-font,6.6cqw),76px)/.97 Arial,sans-serif;letter-spacing:-.055em;color:#fff;text-shadow:0 4px 8px #0f092bd9;overflow-wrap:normal;z-index:2;display:block}
.fanArt strong b{display:block;color:var(--spot-accent);font:inherit;text-shadow:0 3px 4px #0e1028}
.fanArt .spot-brand{position:absolute;top:7%;left:5%;color:#fff;font:800 clamp(9px,1.5cqw,15px)/1 Arial,sans-serif;letter-spacing:.13em;z-index:3;display:flex;align-items:center;gap:.45em}
.fanArt .spot-brand::before{content:"";width:.55em;aspect-ratio:1;border-radius:50%;background:var(--spot-accent);box-shadow:0 0 10px var(--spot-accent)}
.fanArt .spot-logo{position:absolute;width:37%;height:77%;right:3%;top:12%;object-fit:contain;filter:drop-shadow(0 6px 12px #080718);z-index:1}
.fanArt .spot-logo[hidden]{display:none!important}
.fanArt .spot-lines{position:absolute;inset:0;pointer-events:none;border-bottom:3px solid var(--spot-accent);background:linear-gradient(125deg,transparent 68%,#ffffff10 68.5%,transparent 70%);z-index:2}
.fanArt .spot-eq{position:absolute;right:4%;bottom:6%;display:flex;align-items:flex-end;gap:3px;height:12%;width:13%;max-width:80px;opacity:.72}
.fanArt .spot-eq i{flex:1;background:var(--spot-accent);height:var(--h);border-radius:1px;transform-origin:bottom}
@media(prefers-reduced-motion:no-preference){.fanArt.spot-kick strong{animation:spot-title .52s cubic-bezier(.15,.82,.22,1) both}.fanArt.spot-kick .spot-glint{animation:spot-light 1.15s ease-out both}.fanArt.spot-kick .spot-eq i{animation:spot-eq 1.2s ease-in-out var(--delay) 2}}
@keyframes spot-title{from{opacity:0;transform:translate(-5%,-46%) rotate(-2deg) scale(.96)}to{opacity:1;transform:translate(0,-46%) rotate(-2deg) scale(1)}}
@keyframes spot-light{to{left:110%}}
@keyframes spot-eq{50%{transform:scaleY(.45)}}
`;
function paint(e,v){
 const changed=e.dataset.spotId!==v.id||e.dataset.spotKind!==v.kind;
 e.className='fanArt'+(v.logo?' has-show':'')+(changed?' spot-kick':'');
 e.dataset.spotId=v.id;e.dataset.spotKind=v.kind;e.dataset.spotTheme=v.theme||'';e.dataset.spotLogo=v.logo||'';
 e.style.setProperty('--spot-accent',v.accent);e.style.setProperty('--spot-tint',v.tint);e.style.setProperty('--spot-mix',v.mix||v.accent);
 e.style.setProperty('--spot-pic','url("'+v.art+'")');e.style.setProperty('--spot-pos',v.pos);
 e.style.setProperty('--spot-font',Math.min(v.theme&&v.logo?6.1:6.6,(v.theme&&v.logo?90:112)/Math.max(...v.head.split('|').map(s=>Array.from(s).length)))+'cqw');
 let h=e.querySelector('strong');
 if(!h){h=document.createElement('strong');h.append(document.createTextNode(' '),document.createElement('b'));e.append(h);}
 if(h.childNodes.length!==2||h.firstChild.nodeType!==3||h.lastChild.tagName!=='B'){h.replaceChildren(document.createTextNode(' '),document.createElement('b'));}
 h.style.fontSize='';const parts=v.head.split('|');h.firstChild.nodeValue=parts[0];h.lastChild.textContent=parts[1]||'';
 if(!e.querySelector('.spot-brand')){
  const brand=document.createElement('span');brand.className='spot-brand';brand.textContent='DJ FOLSOE';
  const lines=document.createElement('span');lines.className='spot-lines';lines.setAttribute('aria-hidden','true');
  const glint=document.createElement('span');glint.className='spot-glint';glint.setAttribute('aria-hidden','true');
  const logo=document.createElement('img');logo.className='spot-logo';logo.alt='';logo.hidden=true;logo.addEventListener('error',()=>{const src=logo.getAttribute('src')||'';if(src!==e.dataset.spotLogo)return;logo.dataset.failedSrc=src;logo.hidden=true;e.classList.remove('has-show')});
  logo.addEventListener('load',()=>{const src=logo.getAttribute('src')||'';if(src&&src===e.dataset.spotLogo&&logo.currentSrc===src&&logo.naturalWidth){logo.dataset.loadedSrc=src;logo.hidden=false;e.classList.add('has-show')}});
  const eq=document.createElement('span');eq.className='spot-eq';eq.setAttribute('aria-hidden','true');
  [53,88,41,95,65,33,76,48].forEach((n,i)=>{const b=document.createElement('i');b.style.setProperty('--h',n+'%');b.style.setProperty('--delay',(i*0.095)+'s');eq.append(b)});
  e.append(brand,glint,logo,lines,eq);
 }
 const logo=e.querySelector('.spot-logo');
 if(v.logo&&logo.getAttribute('src')!==v.logo){logo.hidden=true;delete logo.dataset.failedSrc;delete logo.dataset.loadedSrc;logo.src=v.logo;}
 // Never show the prior theme's image while a newly requested logo is still loading.
 if(v.logo&&logo.complete&&logo.currentSrc===v.logo&&logo.naturalWidth)logo.dataset.loadedSrc=v.logo;
 logo.hidden=!v.logo||logo.dataset.failedSrc===v.logo||logo.dataset.loadedSrc!==v.logo;
 if(logo.dataset.failedSrc===v.logo||!v.logo)e.classList.remove('has-show');
 // Guard the logo safe-zone for long German or compact Danish headlines. No animation/timer added.
 if(v.theme&&v.logo&&!logo.hidden&&h.clientWidth){let fs=parseFloat(getComputedStyle(h).fontSize);for(let n=0;n<6&&h.scrollWidth>h.clientWidth;n++){fs=Math.max(15,fs-1);h.style.fontSize=fs+'px';} }

}
function create(onChange){
 let data=null,revision=0,busy=false,dead=false;
 async function refresh(){
  if(busy||dead)return;busy=true;
  try{
   const r=await fetch(url,{cache:'no-cache',signal:AbortSignal.timeout(9000)});
   if(!r.ok)throw Error('spotlight feed');
   const d=await r.json();if(!validFeed(d))throw Error('spotlight schema');
   if(JSON.stringify(data)!==JSON.stringify(d)){data=d;revision++;onChange?.();}
  }catch{/* Keep last validated edition, or the honest evergreen fallback. */}
  finally{busy=false;}
 }
 refresh();const timer=setInterval(()=>{if(!document.hidden)refresh()},300000);
 const stop=()=>{dead=true;clearInterval(timer);global.removeEventListener('pagehide',stop)};
 global.addEventListener('pagehide',stop,{once:true});
 return {css,view:(i,l,k,t)=>view(data,typeof i==='number'?kinds[i]:i,l,k,Date.now(),t),paint,tw:destinations.twitch,fb:destinations.facebook,discord:destinations.discord,destinations,key:()=>[revision,dayNumber(Date.now()),Math.floor(Date.now()/60000)].join(':'),refresh,stop};
}
global.DJF_SPOTLIGHT={create,css,view,validate:validFeed,nextShow,kinds,langs,kindsCopy,destinations,themes,themeKey};
})(typeof window!=='undefined'?window:globalThis);
