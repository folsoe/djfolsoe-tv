/* DJ FOLSOE 80–89 shared source: identical in site and TV. */
(()=>{'use strict';
const shows={"trance":{"name":"Trance Tuesday","path":"/shows/trance-tuesday/","description":["Trance med plads til at forsvinde ind i musikken. Melodier, lange opbygninger og fælles gåsehud.","Lose yourself in trance: soaring melodies, long build-ups and moments that give us all goosebumps.","Tauche ein in Trance: große Melodien, lange Spannungsbögen und Momente, die uns allen Gänsehaut bereiten."],"chart":"trance_top10"},"eurodance":{"name":"Classic Dance #90 #00","path":"/shows/eurodance/","description":["Dance fra 1990–2009: Eurodance, house, trance, hands up og hard dance. Store klubhits og favoritter, du næsten havde glemt.","Dance from 1990–2009: Eurodance, house, trance, hands up and hard dance. Huge club hits and favourites you had almost forgotten.","Dance von 1990–2009: Eurodance, House, Trance, Hands Up und Hard Dance. Große Clubhits und fast vergessene Lieblingstracks."],"chart":"eurodance_top10"},"retro":{"name":"Retro Hits","path":"/shows/retro-hits/","description":["En tur gennem årtiernes hits. Kendte omkvæd, glemte perler og den dér: “Den har jeg ikke hørt længe!”","A trip through decades of hits. Familiar choruses, forgotten gems and that “I haven’t heard this in ages!” moment.","Eine Reise durch die Hits der Jahrzehnte. Bekannte Refrains, vergessene Perlen und dieses „Den habe ich ewig nicht gehört!“"],"chart":"retro_top10"},"fredagsbar":{"name":"Fredagsbar","path":"/shows/fredagsbar/","description":["Spontan fredagsbar med musik, snak og fællessang. Ingen fast dato eller tid.","A pop-up Friday gathering with songs and conversation. No fixed date or time.","Spontane Freitagsrunde mit Musik und Gesprächen. Kein fester Termin."],"chart":null},"weekend":{"name":"Weekend","path":"/shows/weekend/","description":["Hver lørdag eftermiddag spiller Sune nyere pop, dance og aktuelle hits. Hvilket nummer har du haft på repeat i denne uge?","Newer pop, dance and current hits every Saturday afternoon. What have you had on repeat this week?","Jeden Samstagnachmittag gibt es neueren Pop, Dance und aktuelle Hits. Was lief bei dir diese Woche in Dauerschleife?"],"chart":null},"popup":{"name":"Pop Up","path":"/shows/pop-up/","description":["En blandet landhandel på den gode måde. Ingen fast genre — bare lysten til at spille musik og være i godt selskab.","A mixed bag in the best possible way. No fixed genre — just the urge to play music and share good company.","Eine bunte Mischung im besten Sinne. Kein festes Genre — einfach Lust auf Musik und gute Gesellschaft."],"chart":null}},request=["Skriv ønske: Kunstner - Titel i Twitch-chatten. Sune vælger det, der passer til showet; et ønske er ikke et løfte om afspilning.", "Write request: Artist - Title in Twitch chat. Sune chooses what fits the show; we can’t guarantee every request will be played.", "Schreib wunsch: Künstler - Titel in den Twitch-Chat. Sune wählt aus, was zur Show passt; nicht jeder Musikwunsch kann erfüllt werden."];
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
window.DJF_BRIDGE={shows,request,liveState,nextShow,nextText,canonical,chartRows,
 show:key=>shows[key]||null,next:i=>nextText(fresh()?schedule:null,i),
 chart:key=>fresh()?chartRows(charts,shows[key]?.chart):[],
 start(){if(timer)return;refresh();timer=setInterval(refresh,300000);},stop(){epoch++;clearInterval(timer);timer=null;controllers.forEach(c=>c.abort());controllers.clear();busy=false;schedule=null;charts=null;received=0;},refresh};
})();
