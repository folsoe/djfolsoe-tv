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
  // Only commands already supported by the native TV community queue.
  // Date-based selection is identical on the site and in both overlays.
  const missionBank={
    trance:[
      {command:'!handsup',title:['Hænderne op i breaket','Hands up for the breakdown','Hände hoch im Break'],body:['Når melodien rammer, så giv chatten et løft.','When the melody hits, lift the energy in chat.','Wenn die Melodie einsetzt, bring Stimmung in den Chat.']},
      {command:'!bass',title:['Mærk bassen','Feel the bass','Spür den Bass'],body:['Markér det øjeblik, hvor bassen virkelig tager fat.','Mark the moment when that bassline really kicks in.','Markiere den Moment, in dem die Bassline richtig einsetzt.']},
      {command:'!hype',title:['Klar til næste drop?','Ready for the next drop?','Bereit für den nächsten Drop?'],body:['Send energien videre, når opbygningen topper.','Pass the energy on when the build-up peaks.','Gib die Energie weiter, wenn der Aufbau seinen Höhepunkt erreicht.']}
    ],
    eurodance:[
      {command:'!dance',title:['Tilbage på klubgulvet','Back on the club floor','Zurück auf der Tanzfläche'],body:['Vis at du er med, når det gamle klubhit rammer.','Join in when that old club favourite comes on.','Mach mit, wenn der alte Clubhit läuft.']},
      {command:'!fire',title:['Det her nummer holder stadig','This one still hits','Dieser Track zieht immer noch'],body:['Giv et nik til den klassiker, der stadig får pulsen op.','Give a shout to the classic that still gets your pulse racing.','Feiere den Klassiker, der deinen Puls immer noch hochtreibt.']},
      {command:'!rewind',title:['Skru tiden tilbage','Turn back the clock','Dreh die Zeit zurück'],body:['Hvilket dansehit har du næsten glemt? Vis nostalgien i chatten.','Which dance hit had you almost forgotten? Share the nostalgia in chat.','Welchen Dance-Hit hattest du fast vergessen? Teile die Nostalgie im Chat.']}
    ],
    weekend:[
      {command:'!party',title:['Weekenden er din','The weekend is yours','Das Wochenende gehört dir'],body:['Tag feststemningen med ind i Twitch-chatten.','Bring your party spirit into Twitch chat.','Bring deine Partystimmung in den Twitch-Chat.']},
      {command:'!goodvibes',title:['Send god energi videre','Spread the good vibes','Verbreite gute Stimmung'],body:['Hjælp med at gøre chatten til et rart sted at være.','Help make the chat a welcoming place to hang out.','Hilf mit, den Chat zu einem einladenden Treffpunkt zu machen.']},
      {command:'!wave',title:['Sig hej til fællesskabet','Wave to the community','Wink der Community zu'],body:['Fra sofaen eller dansegulvet: giv de andre et vink.','From the sofa or the dance floor: give everyone a wave.','Vom Sofa oder von der Tanzfläche: Wink den anderen zu.']}
    ],
    retro:[
      {command:'!rewind',title:['Den havde du næsten glemt','You’d almost forgotten this one','Den hattest du fast vergessen'],body:['Send et nostalgisk tilbageblik, når en gammel favorit dukker op.','Share a nostalgic reaction when an old favourite comes on.','Teile deine Nostalgie, wenn ein alter Lieblingssong läuft.']},
      {command:'!coffee',title:['Kaffe og god musik','Coffee and good music','Kaffee und gute Musik'],body:['Giv lyd fra morgenbordet, hvis kaffen og musikken spiller.','Say hello from the breakfast table if the coffee and music are flowing.','Melde dich vom Frühstückstisch, wenn Kaffee und Musik laufen.']},
      {command:'!respect',title:['Giv en legende respekt','Show a legend some respect','Zeig Respekt für eine Legende'],body:['Hyld en kunstner eller et nummer, der har betydet noget for dig.','Celebrate an artist or a track that means something to you.','Feiere einen Künstler oder einen Song, der dir etwas bedeutet.']}
    ]
  };
  function mission(key,now=Date.now()){
    const d=today(now),bank=missionBank[key];if(!d||!bank||!show(key,now))return null;
    const slot=Math.floor(Date.parse(d.date+'T00:00:00Z')/86400000);
    const m=bank[((slot%bank.length)+bank.length)%bank.length];
    return {command:m.command,title:m.title.slice(),body:m.body.slice(),show:key,date:d.date};
  }
  function votePreview(key,now=Date.now()){
    const s=show(key,now);if(!s||!today(now))return null;
    return {question:s.poll.question.slice(),options:s.poll.options.slice(),commands:['A','B','C'].map(letter=>['!valg '+letter,'!pick '+letter,'!wahl '+letter])};
  }

  // Eight editorial formats plus three distinct recommendations per show.
  // Never publish tomorrow's material early; a missing archive entry uses today's topic.
  const formats=8;
  function card(key,cycle=0,now=Date.now()){
    const s=show(key,now),d=today(now);if(!s||!d)return null;
    cycle=Number.isSafeInteger(cycle)?Math.max(0,cycle):0;
    const n=cycle%formats, pick=s.recommendations[Math.floor(cycle/formats)%3];
    if(n===0)return {kind:'story',art:d.show,tag:['DAGENS MUSIKHISTORIE','TODAY’S MUSIC STORY','MUSIKGESCHICHTE DES TAGES'],title:d.headline,body:d.lead,date:d.date,source:d.source};
    if(n===1)return {kind:'show',art:key,tag:['SHOWREDAKTION','SHOW DESK','SHOWREDAKTION'],title:s.feature,body:s.short};
    if(n===2)return {kind:'chat',art:key,tag:['CHATTEN HAR ORDET','HAVE YOUR SAY','DER CHAT HAT DAS WORT'],title:s.topic,body:['Del dit svar i Twitch-chatten.','Share your answer in Twitch chat.','Teile deine Antwort im Twitch-Chat.']};
    if(n===3)return {kind:'pick',art:key,tag:['REDAKTIONENS ANBEFALING','EDITOR’S PICK','TIPP DER REDAKTION'],title:[pick,pick,pick],body:['Find hele showets musikprofil på folsoetv.dk.','Explore the show’s music at folsoetv.dk.','Entdecke das Musikprofil der Show auf folsoetv.dk.']};
    if(n===4)return {kind:'quiz',art:d.show,tag:['DAGENS MUSIKQUIZ','TODAY’S MUSIC QUIZ','MUSIKQUIZ DES TAGES'],title:d.quiz.question,body:['Kender du svaret? Tag quizzen på folsoetv.dk.','Know the answer? Take the quiz at folsoetv.dk.','Kennst du die Antwort? Mach das Quiz auf folsoetv.dk.'],options:d.quiz.options};
    if(n===6){const m=mission(key,now);return {kind:'mission',art:key,tag:['DAGENS CHATMISSION','TODAY’S CHAT MISSION','CHAT-MISSION DES TAGES'],title:m.title,body:m.body,command:m.command};}
    if(n===7){const v=votePreview(key,now);return {kind:'vote',art:key,tag:['NÆSTE MUSIKVALG','NEXT MUSIC VOTE','NÄCHSTE MUSIKWAHL'],title:v.question,body:['Stem i chatten, når afstemningen åbner på Twitch.','Vote in chat when the poll opens on Twitch.','Stimme im Chat ab, wenn die Abstimmung auf Twitch startet.'],options:v.options.map(x=>[x,x,x]),commands:v.commands};}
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
  w.DJF_EDITORIAL={keys,formats,mission,votePreview,day,validate,get,today,show,local,card,poll,opened,saveResult,setLive,isLive,results:()=>JSON.parse(JSON.stringify(results)),refresh,destroy:stop};
  w.addEventListener('pagehide',stop);refresh();timer=setInterval(()=>{if(!document.hidden){refresh();dispatch()}},300000);
})();
