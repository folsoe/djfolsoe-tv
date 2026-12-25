(() => {
  'use strict';
  const panel=document.getElementById('road27');
  if(!panel)return;
  const start=Date.parse('2026-12-25T00:00:00+01:00'),revealAt=Date.parse('2026-12-31T12:00:00+01:00'),end=Date.parse('2027-01-01T00:00:00+01:00');
  const locales=['da-DK','en-GB','de-DE'],langs=['da','en','de'];
  const $=s=>panel.querySelector(s),t=(v,l)=>v[l]||v[0];
  const rows=[
    {date:'25–26/12',title:['Sendefri','No broadcast','Sendefrei'],tone:'off'},
    {date:'27/12 · 08:00–12:00',title:['Retro Hits','Retro Hits','Retro Hits'],tone:'retro',at:'2026-12-27T08:00:00+01:00'},
    {date:'28/12 · 08:00–12:00',title:['Pop Up · Morning Hits','Pop Up · Morning Hits','Pop Up · Morning Hits'],tone:'morning',at:'2026-12-28T08:00:00+01:00'},
    {date:'29/12 · 18:00–21:00',title:['Trance Tuesday','Trance Tuesday','Trance Tuesday'],tone:'trance',at:'2026-12-29T18:00:00+01:00'},
    {date:'30/12',title:['Sendefri','No broadcast','Sendefrei'],tone:'off'},
    {date:'31/12',title:['Hemmelig nytårsoverraskelse','Secret New Year’s surprise','Geheime Silvesterüberraschung'],tone:'secret',at:'2026-12-31T12:00:00+01:00'}
  ];
  const copy={
    heading:['På vej mod','On the way to','Auf dem Weg ins Jahr'],
    intro:['Vi er tilbage søndag 27. december kl. 08.00 med fire timers Retro Hits. Mandag står på Morning Hits, og tirsdag spiller vi årets sidste Trance Tuesday.','We’re back on Sunday 27 December at 08:00 CET with four hours of Retro Hits. Morning Hits follows on Monday, then the final Trance Tuesday of the year.','Am Sonntag, 27. Dezember, sind wir um 8 Uhr MEZ mit vier Stunden Retro Hits zurück. Am Montag folgen Morning Hits und am Dienstag der letzte Trance Tuesday des Jahres.'],
    later:['De sidste musikshows i 2026 – og en stor overraskelse den 31. december.','The final music shows of 2026 – and a big surprise on 31 December.','Die letzten Musikshows 2026 – und eine große Überraschung am 31. Dezember.'],
    tease:['En nytårsoverraskelse venter','A New Year’s surprise awaits','Eine Silvesterüberraschung wartet'],
    revealing:['Afsløringen er i gang','The reveal is underway','Die Enthüllung beginnt'],
    revealClock:['Afsløring om','Reveal in','Enthüllung in'],
    clockDate:['31/12 kl. 12.00 dansk tid','31 Dec · 12:00 CET','31.12. · 12:00 Uhr MEZ'],
    midnight:['Midnat om','Midnight in','Mitternacht in'],
    midnightDate:['1/1 kl. 00.00 dansk tid','1 Jan · 00:00 CET','1.1. · 00:00 Uhr MEZ'],
    days:['Dage','Days','Tage'],hours:['Timer','Hours','Std.'],minutes:['Min.','Min.','Min.'],seconds:['Sek.','Sec.','Sek.'],
    next:['Næste','Next','Als Nächstes'],watch:['Se med på Twitch','Watch on Twitch','Auf Twitch zuschauen'],listen:['Ugens playlister','This week’s playlists','Playlists der Woche'],schedule:['Sendeplan','Schedule','Sendeplan'],
    pending:['Fyrværkeriet er startet. Vi er klar til at løfte sløret!','The fireworks have started. The surprise is about to be revealed!','Das Feuerwerk hat begonnen. Gleich lüften wir das Geheimnis!'],
    pendingKicker:['31. december','31 December','31. Dezember'], wishes:['Dine nytårsønsker på Spotify','Your New Year’s requests on Spotify','Deine Silvesterwünsche auf Spotify']
  };
  let loaded=null,loading=false,lastTry=0,lastPaint='';
  const revealUrl='/assets/data/road27-reveal.json';
  const validText=v=>Array.isArray(v)&&v.length===3&&v.every(s=>typeof s==='string'&&s.trim()&&s.length<700);
  async function loadReveal(now){
    if(now<revealAt||now>=end||loaded||loading||now-lastTry<20000)return;
    loading=true;lastTry=now;
    try{const res=await fetch(revealUrl,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(6000)});if(!res.ok)return;const data=await res.json();
      if(data.schema===1&&Date.parse(data.publishAt)===revealAt&&['title','message','kicker','scheduleTitle','stageLabel'].every(k=>validText(data[k]))){loaded=data;lastPaint='';draw();}
    }catch{}finally{loading=false;}
  }
  function text(sel,v){const el=$(sel);if(el&&el.textContent!==v)el.textContent=v;}
  const effects=$('.road27-fireworks');
  const colors=['#ffe2a5','#ff8bcf','#81f9ff','#fff1d2'];
  for(let i=0;i<18;i++){const e=document.createElement('i');e.className='road27-spark';e.style.cssText='--x:'+((11+i*37)%95)+'%;--y:'+((5+i*29)%80)+'%;--c:'+colors[i%4]+';--d:-'+(i*.31)+'s';effects.append(e)}
  for(let i=0;i<5;i++){const e=document.createElement('i');e.className='road27-burst';e.style.cssText='--x:'+([16,75,43,88,25][i])+'%;--y:'+([25,22,12,56,61][i])+'%;--c:'+colors[i%4]+';--d:-'+(i*1.1)+'s';effects.append(e)}
  function paintRows(now,l,unlocked){
    const future=rows.find(r=>r.at&&Date.parse(r.at)>now);
    const list=$('.dates27');list.setAttribute('aria-label',copy.schedule[l]);
    list.replaceChildren(...rows.map(r=>{
      const div=document.createElement('div');div.className='road27-row';div.dataset.tone=r.tone;div.dataset.next=String(future===r&&r.tone!=='secret');
      const date=document.createElement('b');date.textContent=r.date;
      if(future===r&&r.tone!=='secret'){const b=document.createElement('span');b.className='road27-next';b.textContent=copy.next[l];date.append(b);}
      const title=document.createElement('span');title.className='road27-show';title.textContent=r.tone==='secret'&&unlocked&&loaded?t(loaded.scheduleTitle,l):t(r.title,l);
      div.append(date,title);return div;
    }));
  }
  function draw(){
    const now=Date.now();panel.hidden=now<start||now>=end;if(panel.hidden)return;
    const l=Math.max(0,langs.indexOf(document.documentElement.lang.slice(0,2)));
    const unlocked=now>=revealAt;panel.dataset.phase=unlocked?'reveal':'tease';
    const current=unlocked?end:revealAt, left=Math.max(0,Math.ceil((current-now)/1000));
    const parts={days:Math.floor(left/86400),hours:Math.floor(left/3600)%24,minutes:Math.floor(left/60)%60,seconds:left%60};
    for(const k of Object.keys(parts)){text('[data-road-part="'+k+'"]',String(parts[k]).padStart(2,'0'));text('[data-road-unit="'+k+'"]',copy[k][l]);}
    text('[data-road-clock-text]',Object.keys(parts).map(k=>parts[k]+' '+copy[k][l]).join(', '));
    const key=l+':'+unlocked+':'+!!loaded+':'+Math.floor(now/60000);
    if(key!==lastPaint){lastPaint=key;
      const title=$('#road27-title');title.firstChild.textContent=copy.heading[l]+' ';
      text('.road27-intro',(now<Date.parse('2026-12-27T08:00:00+01:00')?copy.intro:copy.later)[l]);
      text('[data-road-stage-label]',unlocked?(loaded?t(loaded.stageLabel,l):copy.revealing[l]):copy.tease[l]);
      text('#road27-countdown-label',(unlocked?copy.midnight:copy.revealClock)[l]);
      text('[data-road-clock-date]',(unlocked?copy.midnightDate:copy.clockDate)[l]);
      const watch=$('.road27-copy .road27-watch');watch.firstChild.textContent=copy.watch[l]+' ';
      text('.road27-copy .road27-listen',copy.listen[l]);paintRows(now,l,unlocked);
      const reveal=$('.road27-reveal');reveal.hidden=!unlocked;
      if(unlocked){
        text('[data-road-reveal-kicker]',loaded?t(loaded.kicker,l):copy.pendingKicker[l]);
        text('[data-road-reveal-title]',loaded?t(loaded.title,l):copy.revealing[l]);
        text('[data-road-reveal-message]',loaded?t(loaded.message,l):copy.pending[l]);
        text('[data-road-reveal-twitch]',copy.watch[l]+' ↗');const wish=$('[data-road-reveal-spotify]');
        // Accept only an explicitly published, official Spotify playlist URL.
        const url=loaded?.spotifyUrl;
        wish.hidden=!(typeof url==='string'&&/^https:\/\/open\.spotify\.com\/playlist\/[a-zA-Z0-9]{22}$/.test(url));
        if(!wish.hidden){wish.href=url;wish.textContent=copy.wishes[l]+' ↗';}
      }
    }
    if(unlocked)loadReveal(now);
  }
  let timer=0;function tick(){clearTimeout(timer);draw();const now=Date.now();if(now<end)timer=setTimeout(tick,now<start?Math.min(60000,start-now):1000-(now%1000));}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();else clearTimeout(timer)});
  new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});tick();
})();
