/* DJ FOLSOE 80–89 shared source: identical in site and TV. */
(()=>{'use strict';
const shows={"trance":{"name":"Trance Tuesday","path":"/shows/trance-tuesday/","description":["Tre timers melodisk trance: progressive, vocal og uplifting. Cirka 30 % aktuelle trance-hitlistenumre, danske produktioner, klassikere i lange klubversioner og gåsehud fra første opbygning til sidste drop.","Three hours of melodic trance: progressive, vocal and uplifting. Around 30% current trance chart tracks, Danish productions, extended club classics and goosebumps from the first build-up to the final drop.","Drei Stunden melodischer Trance: Progressive, Vocal und Uplifting. Rund 30 % aktuelle Trance-Charthits, dänische Produktionen, Clubklassiker in langen Versionen und Gänsehaut vom ersten Spannungsbogen bis zum letzten Drop."],"chart":"trance_top10"},"eurodance":{"name":"Classic Dance #90 #00","path":"/shows/eurodance/","description":["90’ernes og 00’ernes største klubhits i extended mixes, club mixes og energiske remixes. Fra eurodance og house til Clubland, hands up og hard dance – fuld fart frem.","The biggest club anthems of the ’90s and ’00s in extended mixes, club mixes and high-energy remixes. From eurodance and house to Clubland, hands up and hard dance – full speed ahead.","Die größten Clubhits der 90er und 00er in Extended Mixes, Club Mixes und energiegeladenen Remixes. Von Eurodance und House bis Clubland, Hands Up und Hard Dance – Vollgas voraus."],"chart":"eurodance_top10"},"retro":{"name":"Retro Hits","path":"/shows/retro-hits/","description":["Din søndag morgen med de danske og internationale radiohits fra 1975–1993. Disco, soul, pop, rock, synthpop, originale 12”-versioner og glemte perler – fire timer, hvor hvert nummer vækker noget.","Your Sunday morning sound of Danish and international radio hits from 1975–1993. Disco, soul, pop, rock, synth-pop, original 12-inch versions and forgotten gems – four hours of memories and discoveries.","Dein Sonntagmorgen mit dänischen und internationalen Radiohits von 1975–1993. Disco, Soul, Pop, Rock, Synthiepop, originale 12-Inch-Versionen und vergessene Perlen – vier Stunden voller Erinnerungen und Entdeckungen."],"chart":"retro_top10"},"fredagsbar":{"name":"Fredagsbar","path":"/shows/fredagsbar/","description":["Spontan fredagsbar med musik, snak og fællessang. Ingen fast dato eller tid.","A pop-up Friday gathering with songs and conversation. No fixed date or time.","Spontane Freitagsrunde mit Musik und Gesprächen. Kein fester Termin."],"chart":null},"weekend":{"name":"Weekend","path":"/shows/weekend/","description":["Weekend starter på dansegulvet: de nyeste EDM- og househits, aktuelle klubhitlister, ugens nyheder, stærke climbers og morgendagens hits – med et dansk islæt.","Weekend starts on the dancefloor: the latest EDM and house hits, club charts, weekly releases, chart climbers and tomorrow’s hits – with a Danish touch.","Das Weekend startet auf der Tanzfläche: die neuesten EDM- und House-Hits, Clubcharts, aktuelle Releases, Aufsteiger und die Hits von morgen – mit dänischem Einschlag."],"chart":null},"popup":{"name":"Pop Up","path":"/shows/pop-up/","description":["En blandet landhandel på den gode måde. Ingen fast genre — bare lysten til at spille musik og være i godt selskab.","A mixed bag in the best possible way. No fixed genre — just the urge to play music and share good company.","Eine bunte Mischung im besten Sinne. Kein festes Genre — einfach Lust auf Musik und gute Gesellschaft."],"chart":null}},request=["Skriv ønske: Kunstner - Titel i Twitch-chatten. Sune vælger det, der passer til showet; et ønske er ikke et løfte om afspilning.", "Write request: Artist - Title in Twitch chat. Sune chooses what fits the show; we can’t guarantee every request will be played.", "Schreib wunsch: Künstler - Titel in den Twitch-Chat. Sune wählt aus, was zur Show passt; nicht jeder Musikwunsch kann erfüllt werden."];

/* User-confirmed weekly programme, effective in Copenhagen from 1 Jan 2027. */
const programmeStart=Date.parse('2027-01-01T00:00:00+01:00'), programmePromo=Date.parse('2026-12-29T00:00:00+01:00');
const programme2027=[
 {key:'trance',day:2,days:['Tirsdag','Tuesday','Dienstag'],start:'18:30',end:'21:30',color:'#67e8f9'},
 {key:'eurodance',day:4,days:['Torsdag','Thursday','Donnerstag'],start:'18:30',end:'21:30',color:'#eaff46'},
 {key:'weekend',day:6,days:['Lørdag','Saturday','Samstag'],start:'16:00',end:'19:00',color:'#ff9c59'},
 {key:'retro',day:0,days:['Søndag','Sunday','Sonntag'],start:'08:00',end:'12:00',color:'#ffbd5b'}
].map(row=>({...row,title:shows[row.key].name,path:shows[row.key].path}));
const cph=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Copenhagen',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
function localParts(t){return Object.fromEntries(cph.formatToParts(t).filter(p=>p.type!=='literal').map(p=>[p.type,+p.value]));}
function localInstant(y,m,d,time){const [h,min]=time.split(':').map(Number),target=Date.UTC(y,m-1,d,h,min);let t=target;for(let i=0;i<3;i++){const p=localParts(t);t+=target-Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second);}return t;}
function nextRegular(now){const p=localParts(now);for(let offset=0;offset<=7;offset++){const d=new Date(Date.UTC(p.year,p.month-1,p.day+offset)),row=programme2027.find(r=>r.day===d.getUTCDay());if(!row)continue;const at=localInstant(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),row.start);if(at>now&&at>=programmeStart)return {state:'ready',title:row.title,at,end:localInstant(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),row.end),key:row.key};}return {state:'empty'};}
function programmeCopy(key,now=Date.now()){
 const active=now>=programmeStart;
 const times=key==='ed_trance_faqA1'?['Tirsdag','Tuesday','Dienstag']:key==='ed_eurodance_faqA1'?['Torsdag','Thursday','Donnerstag']:null;
 if(times){const t=active?'18:30–21:30':'18:00–21:00';return [times[0]+' '+t+' dansk tid på Twitch. Se den næste annoncerede udsendelse ovenfor, hvis programmet ændres.',times[1]+' '+t+' Copenhagen time on Twitch. Check the next announced broadcast above for any changes.',times[2]+' '+t+' Uhr Kopenhagener Zeit auf Twitch. Bei Änderungen gilt die nächste Ankündigung oben.'];}
 if(key==='ed_weekend_tag'&&active)return ['Lørdag 16:00–19:00','Saturday 16:00–19:00','Samstag 16:00–19:00'];
 if(key==='ed_weekend_faqA0'&&active)return ['Hver lørdag kl. 16:00–19:00 dansk tid på Twitch.','Every Saturday, 16:00–19:00 Copenhagen time on Twitch.','Jeden Samstag von 16:00 bis 19:00 Uhr Kopenhagener Zeit auf Twitch.'];
 return null;
}
function mountProgramme(){
 const panel=document.getElementById('weekly-programme');if(!panel)return;
 let last='';
 function render(){const now=Date.now(),lang=({en:1,de:2})[document.documentElement.lang.slice(0,2)]||0,active=now>=programmeStart;panel.hidden=now<programmePromo;if(panel.hidden)return;let k=lang+':'+active;if(last===k)return;last=k;
 panel.querySelector('h2').textContent=active?['Dit faste program','Your weekly line-up','Dein Wochenprogramm'][lang]:['Ny sendeplan fra 1. januar 2027','New line-up from 1 January 2027','Neues Programm ab 1. Januar 2027'][lang];
 panel.querySelector('p').textContent=active?['Fire faste shows. Hver uge på Twitch. Alle tider er dansk tid.','Four regular shows. Every week on Twitch. All times are Copenhagen time.','Vier feste Shows. Jede Woche auf Twitch. Alle Zeiten gelten für Kopenhagen.'][lang]:['Vi skruer op for 2027 med fire faste shows hver uge. Alle tider er dansk tid.','We’re turning up 2027 with four regular shows every week. All times are Copenhagen time.','2027 drehen wir mit vier festen Shows pro Woche auf. Alle Zeiten gelten für Kopenhagen.'][lang];
 panel.querySelector('.programme-slots').replaceChildren(...programme2027.map(r=>{const el=document.createElement('a');el.className='programme-slot';el.style.setProperty('--slot-color',r.color);el.href=r.path+'?lang='+['da','en','de'][lang];const img=document.createElement('img');img.src='/assets/folsoe/'+r.key+'.webp';img.alt='';img.loading='lazy';const copy=document.createElement('span'),when=document.createElement('strong'),title=document.createElement('span');when.textContent=r.days[lang]+' · '+r.start+'–'+r.end;title.textContent=r.title;copy.append(when,title);el.append(img,copy);return el;}));
 panel.querySelector('.programme-watch').textContent=['Følg DJ FOLSOE på Twitch','Follow DJ FOLSOE on Twitch','DJ FOLSOE auf Twitch folgen'][lang];
 }
 render();new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});document.addEventListener('visibilitychange',render);
 if(Date.now()<programmePromo)setTimeout(render,Math.max(0,programmePromo-Date.now())+100);
 if(Date.now()<programmeStart)setTimeout(render,Math.max(0,programmeStart-Date.now())+100);
}

function unwrap(raw){return raw?.data&&!Array.isArray(raw.data)?raw.data:raw?.twitch||raw;}
function liveState(raw,now=Date.now()){
 if(!raw||typeof raw!=='object'||raw.error)return 'unknown';
 const stamp=raw.generatedAt||raw.updatedAt;if(stamp&&(!Number.isFinite(Date.parse(stamp))||now-Date.parse(stamp)>600000))return 'unknown';
 const d=unwrap(raw);if(!d||d.error)return 'unknown';
 for(const v of [d.live,d.isLive,d.online,d.stream?.live]){if(v===true||v===1||v==='true')return 'live';if(v===false||v===0||v==='false')return 'offline';}
 if(d.type==='live'||d.stream?.type==='live')return 'live';if(d.type==='offline'||Object.hasOwn(d,'stream')&&d.stream===null)return 'offline';
 if(Array.isArray(raw.data))return raw.data.length&&raw.data[0]?.type==='live'?'live':raw.data.length===0?'offline':'unknown';
 return 'unknown';
}
function nextShow(raw,now=Date.now()){
 if(now>=programmeStart)return nextRegular(now);
 if(now>=Date.parse("2026-12-27T08:00:00+01:00")&&now<Date.parse("2027-01-01T00:00:00+01:00")){const list=[{"title":"Pop Up · Morning Hits","at":"2026-12-28T08:00:00+01:00","end":"2026-12-28T12:00:00+01:00"},{"title":"Trance Tuesday","at":"2026-12-29T18:00:00+01:00","end":"2026-12-29T21:00:00+01:00"}];const n=list.find(x=>Date.parse(x.at)>now);return n?{state:"ready",title:n.title,at:Date.parse(n.at)}:{state:"empty"};}
 const holiday2026=[{"title":"Retro Hits","at":"2026-12-20T12:00:00+01:00","end":"2026-12-20T16:00:00+01:00"},{"title":"Trance Tuesday","at":"2026-12-22T18:00:00+01:00","end":"2026-12-22T21:00:00+01:00"},{"title":"Julehits","at":"2026-12-23T18:00:00+01:00","end":"2026-12-23T22:00:00+01:00"},{"title":"Jule Retro Hits","at":"2026-12-25T08:00:00+01:00","end":"2026-12-25T11:00:00+01:00"},{"title":"Retro Hits","at":"2026-12-27T08:00:00+01:00","end":"2026-12-27T12:00:00+01:00"}];
 if(now>=Date.parse('2026-12-18T00:00:00+01:00') && now<Date.parse(holiday2026[4].at)){
 const s=holiday2026.find(x=>Date.parse(x.at)>now);
 return {state:"ready",title:s.title,at:Date.parse(s.at)};
 }
 if(!raw||typeof raw!=='object'||raw.error)return {state:'error'};
 const stamp=raw.generatedAt;if(stamp&&(!Number.isFinite(Date.parse(stamp))||now-Date.parse(stamp)>86400000))return {state:'error'};
 const d=unwrap(raw);if(!d||d.error)return {state:'error'};
 const list=Array.isArray(d.segments)?d.segments:Array.isArray(raw.data)?raw.data:null;
 const direct=d.next||d.nextShow;
 if(!list&&!direct)return {state:'error'};
 const rows=[...(list||[]),...(direct?[direct]:[])].filter(x=>x&&!x.canceled_until&&!x.canceledUntil&&!x.cancelled&&!x.canceled).map(x=>({title:String(x.title||x.name||'DJ FOLSOE'),at:Date.parse(x.startTime||x.start_time||'')})).filter(x=>!/good.morning|nu.disco|chart.show/i.test(x.title)&&Number.isFinite(x.at)&&x.at>now).sort((a,b)=>a.at-b.at);
 return rows.length?{state:'ready',...rows[0]}:{state:'empty'};
}

const fallback=['Se, hvornår vi sender næste gang, i Twitch-programmet.','Check the Twitch schedule for our next broadcast.','Im Twitch-Sendeplan siehst du, wann wir wieder live sind.'];
const locales=['da-DK','en-GB','de-DE'];
function canonical(title){return /^(eurodance|classic dance(?: #90 #00)?)$/i.test(title.trim())?'Classic Dance #90 #00':title;}
function nextText(raw,i=0,now=Date.now()){const n=nextShow(raw,now);return n.state==='ready'?canonical(n.title)+' · '+new Intl.DateTimeFormat(locales[i],{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Copenhagen',timeZoneName:'short'}).format(n.at):fallback[i];}
function chartRows(raw,key){if(!raw||raw.error||!key)return [];const stamp=raw.generatedAt||raw.updatedAt;if(stamp&&(!Number.isFinite(Date.parse(stamp))||Date.now()-Date.parse(stamp)>86400000))return [];const u=raw.chartUniverse||raw;return Array.isArray(u[key])?u[key].filter(x=>x&&typeof x.artist==='string'&&x.artist.trim()&&typeof x.title==='string'&&x.title.trim()).slice(0,20):[];}
window.DJF_BRIDGE?.stop?.();
let schedule=null,charts=null,received=0,busy=false,timer,epoch=0;const controllers=new Set();
const fresh=()=>Date.now()-received<600000;
async function get(path){const c=new AbortController();controllers.add(c);const id=setTimeout(()=>c.abort(),8000);try{const r=await fetch('https://djfolsoe-tv-api.sunefolsoe.workers.dev'+path,{cache:'no-store',credentials:'omit',signal:c.signal});if(!r.ok)throw Error('unavailable');return await r.json();}finally{clearTimeout(id);controllers.delete(c);}}
async function refresh(){if(busy)return;busy=true;const generation=epoch;try{const r=await Promise.allSettled([get('/api/twitch-schedule'),get('/api/cms/chart-universe')]);if(generation!==epoch)return;schedule=r[0].status==='fulfilled'?r[0].value:null;charts=r[1].status==='fulfilled'?r[1].value:null;received=Date.now();window.dispatchEvent?.(new CustomEvent('djf:bridge'));}finally{if(generation===epoch)busy=false;}}
window.DJF_BRIDGE={shows,request,liveState,nextShow,nextText,canonical,chartRows,programme2027,programmeStart,programmePromo,programmeCopy,
 show:key=>shows[key]||null,next:i=>nextText(fresh()?schedule:null,i),
 chart:key=>fresh()?chartRows(charts,shows[key]?.chart):[],
 start(){if(timer)return;refresh();timer=setInterval(refresh,300000);},stop(){epoch++;clearInterval(timer);timer=null;controllers.forEach(c=>c.abort());controllers.clear();busy=false;schedule=null;charts=null;received=0;},refresh};
if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountProgramme,{once:true});else mountProgramme();}
})();
