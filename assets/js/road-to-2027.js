(() => {
  'use strict';
  const panel=document.getElementById('road27');
  if(!panel)return;
  const start=Date.parse('2026-12-25T00:00:00+01:00'),revealAt=Date.parse('2026-12-30T00:00:00+01:00'),midnightAt=Date.parse('2027-01-01T00:00:00+01:00'),end=Date.parse('2027-01-01T06:00:00+01:00');
  const locales=['da-DK','en-GB','de-DE'],langs=['da','en','de'];
  const $=s=>panel.querySelector(s),t=(v,l)=>v[l]||v[0];
  const rows=[
    {date:'31/12',title:["Nytårsfesten · DJ KESSE DK & DJ FOLSOE","New Year’s Eve party · DJ KESSE DK & DJ FOLSOE","Silvesterparty · DJ KESSE DK & DJ FOLSOE"],tone:'secret',at:'2026-12-30T00:00:00+01:00'}
  ];
  const january=[{"key":"weekend","title":"Weekend","date":"2027-01-02","time":"16:00–19:00"},{"key":"retro","title":"Retro Hits","date":"2027-01-03","time":"08:00–12:00"},{"key":"trance","title":"Trance Tuesday","date":"2027-01-05","time":"18:30–21:30"},{"key":"eurodance","title":"Classic Dance #90 #00","date":"2027-01-07","time":"18:30–21:30"}];
  const regularPlaylistAt=Date.parse('2026-12-29T00:00:00+01:00');
  let januaryKey='';
  const copy={
    heading:['Musikåret','Coming in','Musikjahr'],
    later:["Efter nytår fortsætter musikken med fire faste shows hver uge.","The party continues in January with four regular shows every week.","Im Januar geht die Party mit vier festen Shows pro Woche weiter."],
    januaryHeading:['De første shows i 2027','The first shows of 2027','Die ersten Shows 2027'],
    januaryPlaylist:['Se playlisten','See the playlist','Playlist ansehen'],
    tease:['En nytårsoverraskelse venter','A New Year’s surprise awaits','Eine Silvesterüberraschung wartet'],
    revealing:['Afsløringen er i gang','The reveal is underway','Die Enthüllung beginnt'],
    revealClock:['Afsløring om','Reveal in','Enthüllung in'],
    clockDate:['31/12 kl. 12.00 dansk tid','31 Dec · 12:00 CET','31.12. · 12:00 Uhr MEZ'],
    midnight:['Midnat om','Midnight in','Mitternacht in'],
    midnightDate:['1/1 kl. 00.00 dansk tid','1 Jan · 00:00 CET','1.1. · 00:00 Uhr MEZ'],
    days:['Dage','Days','Tage'],hours:['Timer','Hours','Std.'],minutes:['Min.','Min.','Min.'],seconds:['Sek.','Sec.','Sek.'],
    next:['Næste','Next','Als Nächstes'],watch:['Se med på Twitch','Watch on Twitch','Auf Twitch zuschauen'],listen:['Ugens playlister','This week’s playlists','Playlists der Woche'],schedule:['Sendeplan','Schedule','Sendeplan'],
    pending:['Fyrværkeriet er startet. Vi er klar til at løfte sløret!','The fireworks have started. The surprise is about to be revealed!','Das Feuerwerk hat begonnen. Gleich lüften wir das Geheimnis!'],
    pendingKicker:['31. december','31 December','31. Dezember'], pauseEffects:['Sæt effekter på pause','Pause visual effects','Effekte pausieren'], playEffects:['Start effekter','Resume visual effects','Effekte fortsetzen']
  };
  let loaded=null,loading=false,lastTry=0,lastPaint='';
  const revealUrl='/assets/data/road27-reveal.json?v=20261230-party';
  const validText=v=>Array.isArray(v)&&v.length===3&&v.every(s=>typeof s==='string'&&s.trim()&&s.length<700);
  async function loadReveal(now){
    if(now<revealAt||now>=end||loaded||loading||now-lastTry<20000)return;
    loading=true;lastTry=now;
    try{const res=await fetch(revealUrl,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(6000)});if(!res.ok)return;const data=await res.json();
      if(data.schema===1&&Date.parse(data.publishAt)===revealAt&&['title','message','kicker','scheduleTitle','stageLabel'].every(k=>validText(data[k]))){loaded=data;lastPaint='';draw();}
    }catch{}finally{loading=false;}
  }
  function text(sel,v){const el=$(sel);if(el&&el.textContent!==v)el.textContent=v;}
  const motionButton=$('.road27-motion');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=reduce.matches;
  function syncMotion(){
    const l=Math.max(0,langs.indexOf(document.documentElement.lang.slice(0,2)));
    panel.dataset.motion=paused?'paused':'playing';
    motionButton.setAttribute('aria-pressed',String(paused));
    const label=(paused?copy.playEffects:copy.pauseEffects)[l];
    motionButton.firstChild.textContent=paused?'▶ ':'Ⅱ ';
    motionButton.querySelector('span').textContent=label;
    motionButton.title=label;
  }
  motionButton.addEventListener('click',()=>{paused=!paused;syncMotion();});
  reduce.addEventListener('change',()=>{paused=reduce.matches;syncMotion();});
  syncMotion();
  // Canvas fireworks: two independent surfaces, a shared capped animation loop.
  // Existing artwork stays underneath; no flashes across the text or global page.
  const palette=['#ffd574','#ff9be1','#72e9ff','#fff1bb','#fda563','#be9bff'];
  const rnd=(a,b)=>a+Math.random()*(b-a);
  class Pyro {
    constructor(canvas,header=false){this.c=canvas;this.ctx=canvas.getContext('2d');this.header=header;this.pts=[];this.rockets=[];this.next=0;this.w=0;this.h=0;this.dpr=1;}
    resize(){const r=this.c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);if(!r.width||!r.height)return false;
      if(this.w!==r.width||this.h!==r.height||d!==this.dpr){this.w=r.width;this.h=r.height;this.dpr=d;this.c.width=Math.round(this.w*d);this.c.height=Math.round(this.h*d);this.ctx.setTransform(d,0,0,d,0,0);this.pts=[];this.rockets=[];this.next=0;}return true;}
    rocket(){const side=Math.random()<.5; const x=this.header?(side?rnd(.05,.20):rnd(.80,.95)):rnd(.10,.90);const y=rnd(.12,.48)*this.h;this.rockets.push({x:x*this.w,y:this.h+4,tx:x*this.w+rnd(-.07,.07)*this.w,ty:y,p:0,d:rnd(.55,.96),clr:palette[Math.floor(Math.random()*palette.length)]});}
    burst(x,y,clr){const big=panel.dataset.phase==='reveal',n=this.header?65:big?91:70;const size=Math.min(this.h,this.w)*rnd(.17,.28);for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rnd(-.04,.04),v=size*rnd(.65,1.2);this.pts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rnd(.85,1.65),age:0,clr:i%8===0?'#fffbdc':clr,s:rnd(.8,2.1)});}if(this.pts.length>430)this.pts.splice(0,this.pts.length-430);}
    frame(dt){if(!this.ctx||!this.resize())return;const c=this.ctx,w=this.w,h=this.h; c.clearRect(0,0,w,h);c.lineCap='round';c.globalCompositeOperation='lighter';
      this.next-=dt;if(this.next<=0){this.rocket();this.next=this.header?rnd(.5,.85):panel.dataset.phase==='reveal'?rnd(.33,.56):rnd(.56,.82);}
      this.rockets=this.rockets.filter(r=>{const ox=r.x+(r.tx-r.x)*r.p,oy=h+4+(r.ty-h-4)*r.p;r.p=Math.min(1,r.p+dt/r.d);const x=r.x+(r.tx-r.x)*r.p,y=h+4+(r.ty-h-4)*r.p;c.globalAlpha=.78;c.strokeStyle=r.clr;c.lineWidth=1.6;c.beginPath();c.moveTo(ox,oy+9);c.lineTo(x,y);c.stroke();c.globalAlpha=.88;c.fillStyle='#ffefd2';c.beginPath();c.arc(x,y,2,0,Math.PI*2);c.fill();if(r.p>=1){this.burst(x,y,r.clr);return false;}return true;});
      this.pts=this.pts.filter(p=>{p.age+=dt;if(p.age>=p.life)return false;const ox=p.x,oy=p.y;p.vx*=Math.pow(.38,dt);p.vy=p.vy*Math.pow(.43,dt)+h*.20*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const fade=Math.pow(1-p.age/p.life,1.25);c.globalAlpha=Math.min(.92,fade);c.strokeStyle=p.clr;c.lineWidth=p.s;c.beginPath();c.moveTo(ox-p.vx*dt*.8,oy-p.vy*dt*.8);c.lineTo(p.x,p.y);c.stroke();return true;});
      c.globalAlpha=1;c.globalCompositeOperation='source-over';}
    clear(){if(this.ctx){this.ctx.clearRect(0,0,this.w,this.h)}this.pts=[];this.rockets=[];this.next=0;}
  }
  const pyros=[new Pyro($('.road27-pyro')),new Pyro($('.road27-reveal-pyro'),true)];
  let visible=true,raf=0,prev=0;
  function animate(now){raf=0;if(!visible||document.hidden||paused||panel.hidden)return;if(!prev)prev=now;if(now-prev>=31){const dt=Math.min(.06,(now-prev)/1000);prev=now;pyros[0].frame(dt);if(panel.dataset.phase==='reveal')pyros[1].frame(dt);}raf=requestAnimationFrame(animate);}
  function runMotion(){if(raf)cancelAnimationFrame(raf);raf=0;prev=0;if(!visible||document.hidden||paused||panel.hidden){pyros.forEach(p=>p.clear());return;}raf=requestAnimationFrame(animate);}
  motionButton.addEventListener('click',runMotion);reduce.addEventListener('change',runMotion);document.addEventListener('visibilitychange',runMotion);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;runMotion();},{rootMargin:'60px'}).observe(panel);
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
  function paintJanuary(now,l){
    const isLaunch=now<regularPlaylistAt,key=l+':'+isLaunch;
    if(januaryKey===key)return;
    const grid=$('.road27-january-grid');
    if(!grid)return;
    const active=grid.contains(document.activeElement)?document.activeElement?.dataset?.show:null;
    januaryKey=key;text('#road27-january-title',copy.januaryHeading[l]);
    grid.replaceChildren(...january.map(s=>{
      const a=document.createElement('a');a.className='road27-january-card';a.dataset.show=s.key;
      a.href='#'+(isLaunch?'launch-playlist-':'playlist-')+s.key;
      const name=document.createElement('strong');name.className='road27-january-name';name.textContent=s.title;
      const time=document.createElement('span');time.className='road27-january-time';time.textContent=s.date.slice(8)+'/'+s.date.slice(5,7)+' · '+s.time;
      const arrow=document.createElement('span');arrow.className='road27-january-arrow';arrow.textContent='→';arrow.setAttribute('aria-hidden','true');
      a.setAttribute('aria-label',s.title+' · '+time.textContent+' · '+copy.januaryPlaylist[l]);
      a.append(name,time,arrow);return a;
    }));
    if(active)grid.querySelector('[data-show="'+active+'"]')?.focus({preventScroll:true});
  }
  function draw(){
    const now=Date.now();panel.hidden=now<start||now>=end;if(panel.hidden)return;
    const l=Math.max(0,langs.indexOf(document.documentElement.lang.slice(0,2)));
    const unlocked=now>=revealAt;panel.dataset.phase=unlocked?'reveal':'tease';
    panel.dataset.afterMidnight=String(now>=midnightAt);$('.road27-countdown').hidden=now>=midnightAt;
    const current=unlocked?midnightAt:revealAt, left=Math.max(0,Math.ceil((current-now)/1000));
    const parts={days:Math.floor(left/86400),hours:Math.floor(left/3600)%24,minutes:Math.floor(left/60)%60,seconds:left%60};
    for(const k of Object.keys(parts)){const digit=$('[data-road-part="'+k+'"]'),value=String(parts[k]).padStart(2,'0');if(digit.textContent!==value){digit.textContent=value;if(!paused&&digit.animate)digit.animate([{transform:'translateY(4px)',opacity:.58},{transform:'translateY(0)',opacity:1}],{duration:280,easing:'ease-out'});}text('[data-road-unit="'+k+'"]',copy[k][l]);}
    text('[data-road-clock-text]',Object.keys(parts).map(k=>parts[k]+' '+copy[k][l]).join(', '));
    const key=l+':'+unlocked+':'+!!loaded+':'+Math.floor(now/60000);
    if(key!==lastPaint){lastPaint=key;syncMotion();if(!raf)runMotion();
      const title=$('#road27-title');title.firstChild.textContent=copy.heading[l]+' ';
      text('.road27-intro',copy.later[l]);
      text('[data-road-stage-label]',unlocked?(loaded?t(loaded.stageLabel,l):["Nytårsfesten er afsløret!","The New Year’s Eve party is on!","Die Silvesterparty steht fest!"][l]):copy.tease[l]);
      text('#road27-countdown-label',(unlocked?copy.midnight:copy.revealClock)[l]);
      text('[data-road-clock-date]',(unlocked?copy.midnightDate:copy.clockDate)[l]);
      const watch=$('.road27-copy .road27-watch');watch.firstChild.textContent=copy.watch[l]+' ';
      text('.road27-copy .road27-listen',copy.listen[l]);paintRows(now,l,unlocked);paintJanuary(now,l);
      const reveal=$('.road27-reveal');reveal.hidden=!unlocked;
      if(unlocked){
        text('[data-road-reveal-kicker]',loaded?t(loaded.kicker,l):["NYTÅRSFESTEN 2026/2027","NEW YEAR'S EVE PARTY 2026/2027","SILVESTERPARTY 2026/2027"][l]);
        text('[data-road-reveal-title]',loaded?t(loaded.title,l):["DJ KESSE DK × DJ FOLSOE","DJ KESSE DK × DJ FOLSOE","DJ KESSE DK × DJ FOLSOE"][l]);
        text('[data-road-reveal-message]',loaded?t(loaded.message,l):["To DJs. Én stor fest. Alle er inviteret! Den 31. december skruer DJ KESSE DK og DJ FOLSOE op for de store dance- og festhits og fejrer indgangen til 2027 sammen med dig på Twitch. Uanset hvor du fejrer nytår, er der plads til dig her.","Two DJs. One big party. Everyone’s invited! On 31 December, DJ KESSE DK and DJ FOLSOE bring the dancefloor to you with party favourites as we welcome 2027 together on Twitch. Wherever you’re celebrating, you’re part of the party.","Zwei DJs. Eine große Party. Alle sind eingeladen! Am 31. Dezember feiern DJ KESSE DK und DJ FOLSOE mit euch auf Twitch ins neue Jahr – mit Dance-Hits und bester Partymusik. Egal, wo ihr Silvester verbringt: Feiert mit uns!"][l]);
        text('[data-road-reveal-twitch]',copy.watch[l]+' ↗');
      }
    }
    if(unlocked)loadReveal(now);
  }
  let timer=0;function tick(){clearTimeout(timer);draw();const now=Date.now();if(now<end)timer=setTimeout(tick,now<start?Math.min(60000,start-now):1000-(now%1000));}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();else clearTimeout(timer)});
  new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});tick();
})();

