/* DJ FOLSOE • shared read-only editorial engine; website and StreamElements. */
(()=>{'use strict';
  const w=window;
  w.DJF_EDITORIAL?.destroy?.();
  const keys=['trance','eurodance','weekend','retro'], langs=['da','en','de'];
  const endpoint='https://folsoetv.dk/assets/data/editorial-2027.json';
  const cph=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Copenhagen',year:'numeric',month:'2-digit',day:'2-digit'});
  const day=(now=Date.now())=>cph.format(new Date(now));
  const nonempty=(x,max=600)=>typeof x==='string'&&x.trim().length>0&&x.length<=max;
  const tri=(x,max=600)=>Array.isArray(x)&&x.length===3&&x.every(t=>nonempty(t,max));
  const https=x=>{try{return new URL(x).protocol==='https:'}catch{return false}};
  const dateOK=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x));
  const validQuiz=q=>q&&tri(q.question,180)&&Array.isArray(q.options)&&q.options.length===3&&q.options.every(x=>tri(x,100))&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<3;
  const validDay=d=>d&&dateOK(d.date)&&keys.includes(d.show)&&tri(d.headline,120)&&tri(d.lead,240)&&tri(d.body,950)&&tri(d.topic,190)&&nonempty(d.source?.name,90)&&https(d.source?.url)&&validQuiz(d.quiz);
  const validShow=s=>s&&nonempty(s.name,60)&&tri(s.feature,100)&&tri(s.short,140)&&tri(s.topic,190)&&Array.isArray(s.recommendations)&&s.recommendations.length===3&&s.recommendations.every(v=>nonempty(v,100))&&tri(s.poll?.question,120)&&Array.isArray(s.poll.options)&&s.poll.options.length===3&&s.poll.options.every((t,i)=>t===s.recommendations[i]);
  const validResult=r=>r&&nonempty(r.roundId,140)&&keys.includes(r.show)&&dateOK(r.date)&&r.source==='twitch-chat'&&Number.isFinite(Date.parse(r.verifiedAt))&&Array.isArray(r.options)&&r.options.length===3&&r.options.every(t=>nonempty(t,100))&&Array.isArray(r.counts)&&r.counts.length===3&&r.counts.every(n=>Number.isSafeInteger(n)&&n>=0&&n<=200)&&r.counts.reduce((a,b)=>a+b,0)>0&&r.counts.reduce((a,b)=>a+b,0)<=200;
  function validate(raw,now=Date.now()){
    const start=Date.parse(raw?.publishedAt), end=Date.parse(raw?.expiresAt);
    if(raw?.schema!==1||!nonempty(raw.edition,80)||!Number.isFinite(start)||!Number.isFinite(end)||start>now||end<=now||end-start>21*86400000||!Array.isArray(raw.days)||!raw.days.length||raw.days.length>14||!raw.days.every(validDay)||new Set(raw.days.map(d=>d.date)).size!==raw.days.length||!keys.every(k=>validShow(raw.shows?.[k])))return null;
    const days=raw.days.slice().sort((a,b)=>a.date.localeCompare(b.date));
    const viewerResults=(Array.isArray(raw.viewerResults)?raw.viewerResults:[]).filter(r=>validResult(r)&&Date.parse(r.verifiedAt)<=now&&r.date<=day(now)).slice(-40);
    return {schema:1,edition:raw.edition,publishedAt:raw.publishedAt,expiresAt:raw.expiresAt,days,shows:Object.fromEntries(keys.map(k=>[k,raw.shows[k]])),viewerResults};
  }
  let data=null,busy=false,dead=false,controller=null,timer=null,liveStamp=0,liveStarted='';
  const get=(now=Date.now())=>data&&Date.parse(data.publishedAt)<=now&&Date.parse(data.expiresAt)>now?data:null;
  const today=(now=Date.now())=>get(now)?.days.find(r=>r.date===day(now))||null;
  const show=(key,now=Date.now())=>get(now)?.shows[key]||null;
  const local=(v,lang)=>Array.isArray(v)?v[Math.max(0,langs.indexOf(String(lang||'da').slice(0,2)))]||v[0]:v;
  const dispatch=()=>w.dispatchEvent(new CustomEvent('djf:editorial2027'));
  async function refresh(){
    if(dead||busy)return;busy=true;const c=new AbortController();controller=c;const timeout=setTimeout(()=>c.abort(),6500);
    try{const read=w.DJF_OVERLAY_BRIDGE?.publicFeed;const r=await (read?read(endpoint,{cache:'no-cache',credentials:'omit',signal:c.signal}):fetch(endpoint,{cache:'no-cache',credentials:'omit',signal:c.signal}));if(!r.ok)throw Error('Editorial feed unavailable');const next=validate(await r.json());if(next&&!dead){data=next;dispatch();}}catch{}finally{clearTimeout(timeout);if(controller===c)controller=null;busy=false;}
  }
  // Six editorial formats plus three distinct recommendations per show.
  // Never publish tomorrow's material early; a missing archive entry uses today's topic.
  const formats=6;
  function card(key,cycle=0,now=Date.now()){
    const s=show(key,now),d=today(now);if(!s||!d)return null;
    cycle=Number.isSafeInteger(cycle)?Math.max(0,cycle):0;
    const n=cycle%formats, pick=s.recommendations[Math.floor(cycle/formats)%3];
    if(n===0)return {kind:'story',art:d.show,tag:['DAGENS MUSIKHISTORIE','TODAY’S MUSIC STORY','MUSIKGESCHICHTE DES TAGES'],title:d.headline,body:d.lead,date:d.date,source:d.source};
    if(n===1)return {kind:'show',art:key,tag:['SHOWREDAKTION','SHOW DESK','SHOWREDAKTION'],title:s.feature,body:s.short};
    if(n===2)return {kind:'chat',art:key,tag:['CHATTEN HAR ORDET','HAVE YOUR SAY','DER CHAT HAT DAS WORT'],title:s.topic,body:['Del dit svar i Twitch-chatten.','Share your answer in Twitch chat.','Teile deine Antwort im Twitch-Chat.']};
    if(n===3)return {kind:'pick',art:key,tag:['REDAKTIONENS ANBEFALING','EDITOR’S PICK','TIPP DER REDAKTION'],title:[pick,pick,pick],body:['Find hele showets musikprofil på folsoetv.dk.','Explore the show’s music at folsoetv.dk.','Entdecke das Musikprofil der Show auf folsoetv.dk.']};
    if(n===4)return {kind:'quiz',art:d.show,tag:['DAGENS MUSIKQUIZ','TODAY’S MUSIC QUIZ','MUSIKQUIZ DES TAGES'],title:d.quiz.question,body:['Kender du svaret? Tag quizzen på folsoetv.dk.','Know the answer? Take the quiz at folsoetv.dk.','Kennst du die Antwort? Mach das Quiz auf folsoetv.dk.'],options:d.quiz.options};
    const past=get(now).days.filter(x=>x.date<d.date).slice(-1)[0];
    if(past)return {kind:'archive',art:past.show,tag:['FRA MUSIKARKIVET','FROM THE MUSIC ARCHIVE','AUS DEM MUSIKARCHIV'],title:past.headline,body:past.lead,date:past.date,source:past.source};
    return {kind:'chat',art:d.show,tag:['DAGENS SAMTALEEMNE','TODAY’S CONVERSATION','GESPRÄCHSTHEMA DES TAGES'],title:d.topic,body:['Hvad tænker du? Fortæl det i chatten.','What do you think? Tell us in chat.','Was denkst du? Erzähl es uns im Chat.']};
  }
  // Accept live state only from the TV's existing broadcast refresh. No synthetic results.
  function setLive(raw,now=Date.now()){const t=raw?.twitch||raw?.core?.twitch||raw?.data?.twitch;const stamp=Date.parse(t?.checkedAt);if(t?.ok===true&&t.source==='twitch-api'&&t.live===true&&nonempty(t.startedAt,60)&&Number.isFinite(stamp)&&stamp<=now+10000&&now-stamp<180000){liveStamp=stamp;liveStarted=t.startedAt;}else{liveStamp=0;liveStarted='';}}
  const isLive=(now=Date.now())=>!!liveStarted&&now-liveStamp<180000;
  const memory=new Set();let results=[];
  try{const v=JSON.parse(localStorage.getItem('djf-editorial-results-2027')||'[]');if(Array.isArray(v))results=v.filter(validResult).slice(-40);for(const r of JSON.parse(localStorage.getItem('djf-editorial-opened-2027')||'[]'))if(typeof r==='string')memory.add(r);}catch{}
  function poll(key,now=Date.now()){const d=get(now),s=show(key,now);if(!d||!s||!today(now)||!isLive(now)||w.DJF_PREVIEW)return null;const roundId=d.edition+'-'+day(now)+'-'+key;if(memory.has(roundId))return null;return {roundId,show:key,date:day(now),question:s.poll.question,options:s.poll.options.slice()};}
  function opened(p){if(!p?.roundId)return;memory.add(p.roundId);while(memory.size>80)memory.delete(memory.values().next().value);try{localStorage.setItem('djf-editorial-opened-2027',JSON.stringify([...memory]));}catch{}}
  function saveResult(p,counts,now=Date.now()){
    if(!p||!isLive(now)||w.DJF_PREVIEW||results.some(r=>r.roundId===p.roundId))return false;
    const row={roundId:p.roundId,show:p.show,date:p.date,options:p.options.slice(),counts:counts.slice(),source:'twitch-chat',verifiedAt:new Date(now).toISOString()};
    if(!validResult(row))return false;results.push(row);results=results.slice(-40);
    try{localStorage.setItem('djf-editorial-results-2027',JSON.stringify(results));}catch{}
    try{const api=typeof SE_API!=='undefined'?SE_API:w.SE_API;Promise.resolve(api?.store?.set('djfEditorialResults2027', {schema:1,results})).catch(()=>{});}catch{}
    return true;
  }
  function stop(){dead=true;clearInterval(timer);controller?.abort();w.removeEventListener('pagehide',stop);}
  w.DJF_EDITORIAL={keys,formats,day,validate,get,today,show,local,card,poll,opened,saveResult,setLive,isLive,results:()=>JSON.parse(JSON.stringify(results)),refresh,destroy:stop};
  w.addEventListener('pagehide',stop);refresh();timer=setInterval(()=>{if(!document.hidden){refresh();dispatch()}},300000);
})();
