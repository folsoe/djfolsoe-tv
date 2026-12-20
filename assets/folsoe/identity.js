(()=>{'use strict';const rows=[["trance","Trance Tuesday","#56eeff","#9749ff","trance-tuesday","Tirsdag|Tuesday|Dienstag","18–21","Progressive · Uplifting · Vocal","Hvilken melodi giver dig gåsehud?|Which melody gives you chills?|Welche Melodie sorgt für Gänsehaut?"],["eurodance","Classic Dance #90 #00","#eeff17","#ff24a1","eurodance","Torsdag|Thursday|Donnerstag","18–21","Extended · Clubland · Hard Dance","Hvilket klubhit kan du stadig alle trinene til?|Which club anthem do you still know the moves to?|Bei welchem Clubhit kennst du noch alle Schritte?"],["weekend","Weekend","#ff8236","#45baff","weekend","Lørdag eftermiddag|Saturday afternoon|Samstagnachmittag","","House · EDM · Fresh Club Hits","Hvilket nummer starter din weekend?|What song kicks off your weekend?|Mit welchem Song beginnt dein Wochenende?"],["retro","Retro Hits","#ffbd5b","#ff4125","retro-hits","Søndag|Sunday|Sonntag","08–12","70s · 80s · Early 90s","Hvilken plade arvede du fra dine forældre?|Which record did your parents pass on to you?|Welche Platte hast du von deinen Eltern geerbt?"],["popup","Pop Up Live","#c6ff14","#457cff","pop-up","Pop-up uden fast tid|Unscheduled pop-up|Spontanes Pop-up","","Freestyle · Open format","Hvad skal vi spille om fem minutter?|What should we play in five minutes?|Was soll in fünf Minuten laufen?"],["fredagsbar","Fredagsbar","#ff655f","#ffca53","fredagsbar","Pop-up uden fast tid|Unscheduled pop-up|Spontanes Pop-up","","Disco · Pop · Party","Hvem skal have ugens skål?|Who are we raising a glass to?|Auf wen stoßen wir heute an?"]],styles=":host{display:block;position:relative;width:100%;min-width:0;max-width:1440px;margin:18px auto 28px;grid-column:1/-1;text-align:left;isolation:isolate}\n*{box-sizing:border-box}article{font-family:Inter,Arial,sans-serif;background:#101018;border:1px solid #ffffff24;border-radius:22px;overflow:hidden;color:#f9f8fc;box-shadow:0 12px 40px #09091c26}\n.screen{position:relative;display:grid;grid-template-columns:45% 55%;align-items:center;background:radial-gradient(ellipse at 42% 100%,color-mix(in srgb,var(--b) 17%,transparent),transparent 63%),#080911}\n.art{grid-column:2;grid-row:1;position:relative;align-self:stretch;min-height:320px;aspect-ratio:auto;overflow:hidden}\n.art:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#090911,transparent 23%);pointer-events:none}\ncanvas,.back,.still{position:absolute;width:100%;height:100%;object-fit:cover;inset:0}canvas{opacity:0}.back{opacity:.55}.still{object-fit:contain;padding:10%}\n.copy{position:relative;grid-column:1;grid-row:1;padding:clamp(28px,4vw,70px) 0 clamp(28px,4vw,70px) clamp(20px,3vw,52px);z-index:1}\n.kicker,.prompt strong,.slot{font:700 clamp(11px,1vw,15px)/1.4 Arial,sans-serif;text-transform:uppercase;letter-spacing:.13em;color:var(--a)}\ni{display:inline-block;width:15px;height:12px;transform:skew(-18deg);background:repeating-linear-gradient(90deg,var(--a) 0 3px,transparent 3px 5px)}\nh2{font:950 clamp(34px,5.25vw,84px)/.94 Arial,sans-serif;letter-spacing:-.064em;text-transform:uppercase;text-wrap:balance;margin:22px 0 10px;overflow-wrap:anywhere}\n.genre{color:#d5d4dd;font-size:clamp(13px,1.3vw,19px);margin:14px 0 24px}.slot{color:#fff;letter-spacing:.065em}.slot b{color:var(--a);margin-left:.5em}\nbutton,a{cursor:pointer;color:inherit;font:inherit;background:none;border:0;text-decoration:none}button:focus-visible,a:focus-visible{outline:3px solid white;outline-offset:-4px}\n.actions,.prompt{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.actions{margin-top:22px}.actions a,.actions button,.pause{padding:12px 18px;font-size:14px;font-weight:800;border-radius:999px;border:1px solid #ffffff40;transition:background .2s}\n.actions a:first-child{background:var(--a);color:#060617;border-color:transparent}.actions .heart,.pause{font-size:22px;width:44px;height:44px;padding:0}.heart[aria-pressed=true]{color:var(--a)}.actions :hover,.pause:hover{background:#ffffff24}.pause{z-index:3;position:absolute;right:14px;bottom:14px;font-size:15px;background:#070810a8;color:white}\n.prompt{padding:18px 3.5%;font-size:clamp(14px,1.25vw,19px);line-height:1.45;border-block:1px solid #ffffff1c;background:linear-gradient(100deg,color-mix(in srgb,var(--a) 10%,#101019),#151520)}.prompt strong{margin-right:10px}.prompt a{margin-left:auto;font-size:14px;font-weight:bold}\nnav{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px;padding:12px;background:#090a10}\n.tile{display:flex;flex-direction:column;align-items:center;gap:7px;min-width:0;border:1px solid transparent;border-radius:10px;padding:10px 4px;font-size:11px;text-align:center;font-weight:bold;color:#d9d9e3}\n.tile img{height:clamp(42px,5.8vw,82px);object-fit:contain;width:95%;transition:transform .28s}.tile:hover img{transform:translateY(-3px) scale(1.07)}.tile[aria-current]{background:#ffffff0b;border-color:var(--a);color:white}.tile:hover{background:#ffffff10}\n@media(max-width:850px){.screen{display:flex;flex-direction:column}.art{width:100%;aspect-ratio:100/62;min-height:0}.art:after{background:linear-gradient(0deg,#090911,transparent 15%)}.copy{padding:18px 22px 26px;width:100%}h2{margin:12px 0;font-size:clamp(30px,8vw,52px)}.genre{margin:8px 0 15px}.actions{margin-top:14px;gap:6px}.actions a{padding:11px 12px;font-size:13px}nav{grid-template-columns:repeat(3,1fr)}.tile img{height:64px}.prompt{padding:15px 20px}.prompt strong{width:100%}.prompt a{margin:0}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n.dig{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:16px 3.5%;font-size:15px}.dig button{padding:9px 14px;border:1px solid #ffffff54;border-radius:22px}.dig button[aria-pressed=true],.dig button:hover{background:var(--a);color:#0a0a13}.pick{color:var(--a);font-weight:bold}.pick:empty{display:none}\n";
function folsoeStage(g,w,h,track,bg,mark,t,phase=5,mode='hero',lang=0){
 const [id,name,a,b,path,days,slot,genre,q]=track,pi=Math.PI,TAU=2*pi,s=Math.sin,c=Math.cos,cl=x=>Math.min(1,Math.max(0,x)),start=1-(1-cl(phase/1.03))**4;
 const tv=mode==='tv'||mode==='chat',chat=mode==='chat',film=mode==='film',cx=chat?w*.26:w*.5,cy=h*(film?.475:.5);
 g.save();g.beginPath();g.rect(0,0,w,h);g.clip();
 let z=Math.max(w/bg.width,h/bg.height)*(1.04+.03*s(t*.32)+.14*(1-start));
 g.drawImage(bg,(w-bg.width*z)*.5,(h-bg.height*z)*.5,bg.width*z,bg.height*z);
 const shade=g.createLinearGradient(0,0,0,h);shade.addColorStop(0,'#02020a94');shade.addColorStop(.45,'#0504104d');shade.addColorStop(1,'#03020def');g.fillStyle=shade;g.fillRect(0,0,w,h);
 function line(x,y,x1,y1,color,weight){g.strokeStyle=color;g.lineWidth=weight;g.beginPath();g.moveTo(x,y);g.lineTo(x1,y1);g.stroke()}
 function disk(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
 function star(x,y,r){g.beginPath();for(let i=0;i<8;i++){let R=i%2?r*.16:r;g.lineTo(x+c(i*pi/4)*R,y+s(i*pi/4)*R)}g.closePath();g.fill()}
 g.save();g.translate(cx,cy);g.globalCompositeOperation='screen';
 if(id==='trance'){for(let i=0;i<4;i++){let l=t*.36+pi*i/2;g.beginPath();g.ellipse(0,0,h*(.59+.06*i),h*.21,(i%2?1:-1)*.35,l,l+4.5);g.lineWidth=i?1:2;g.strokeStyle=i%2?b+'b3':a+'a0';g.stroke();g.save();g.rotate((i%2?1:-1)*.35);g.fillStyle='#ccffff';star(c(l)*h*(.59+.06*i),s(l)*h*.21,11);g.restore()}}
 if(id==='eurodance'){for(let i=-5;i<=5;i++){let x=.17*i+.28*s(t+i*.05);line(0,h*.12,Math.tan(x)*w,-h*.6,i%2?a+'73':b+'91',1.8)}for(let k of [-1,1]){g.save();g.rotate(-.25);for(let i=0;i<12;i++)for(let j=0;j<2;j++)if((i+j)%2){g.fillStyle=a+'99';g.fillRect(k*(w*.32+i*26+(t*26%52)),h*.14*k+j*26,26,26)}g.restore()}}
 if(id==='retro'){g.rotate(t*.43);for(let i=0;i<28;i++){g.beginPath();g.arc(0,0,h*(.43+.007*i),i%3*.38,5.1+i%4*.3);g.strokeStyle=i%6===0?a+'cb':'#ffd78d35';g.lineWidth=i%6===0?4:1;g.stroke()}disk(h*.475,0,6,'#ffe9ae')}
 if(id==='morning'){g.rotate(t*.06);for(let i=0;i<32;i++){g.rotate(pi/16);g.fillStyle='#ffcb5244';g.beginPath();g.moveTo(0,0);g.lineTo(h,-24);g.lineTo(h,24);g.fill()}}
 if(id==='weekend'){for(let i=0;i<8;i++){g.beginPath();for(let x=-w;x<=w;x+=12)g.lineTo(x,h*(.13+i*.027+.048*s(x/125+t*1.6+i*.4)));g.lineWidth=2;g.strokeStyle=i%2?a+'99':b+'88';g.stroke()}}
 if(id==='popup'){for(let i=0;i<12;i++){let f=((i/12+t*.16)%1);g.globalAlpha=s(pi*f);g.strokeStyle=i%2?a:b;g.lineWidth=6*(1-f);g.beginPath();g.arc((i%2?1:-1)*w*.36,s(i*9)*h*.42,4+f*h*.17,0,TAU);g.stroke()}}
 if(id==='chart'){for(let i=0;i<36;i++){let n=h*(.12+.25*(.5+.5*s(t*3+i*1.7)));g.fillStyle=(i%2?a:b)+'88';g.fillRect(-w/2+i*w/36,h*.5-n,w/52,n)}}
 for(let i=0;i<(tv?26:56);i++){let f=(i*.618+t*(.026+i%5*.013))%1,x=s(i*431)*w*.49+18*s(t+i),y=(.5-f)*h;g.globalAlpha=cl(s(f*pi)*(.64+.36*c(i+t*2)));g.fillStyle=i%3?a:'#fff';let r=1+(i%4);if(id==='nudisco')star(x,y,r*(3+s(i+t*3)*2));else if(id==='fredagsbar'){g.lineWidth=1.6;g.strokeStyle='#ffcf73';g.beginPath();g.arc(x,y,r*1.8,0,TAU);g.stroke()}else disk(x,y,r*.6,g.fillStyle)}
 g.restore();
 let grad=g.createRadialGradient(cx,cy,0,cx,cy,h*.66);grad.addColorStop(0,'#02020dd9');grad.addColorStop(1,'#02020d00');g.fillStyle=grad;g.fillRect(0,0,w,h);
 let m=Math.min(h*(film?.66:tv?.78:.8)/mark.height,w*(chat?.41:.78)/mark.width)*(1+.09*(1-start));
 let mw=mark.width*m,mh=mark.height*m;g.save();g.translate(cx,cy);g.globalAlpha=cl(start*1.5);g.beginPath();g.rect(-mw*.53,-mh*.52,mw*1.06*start,mh*1.04);g.clip();g.drawImage(mark,-mw/2,-mh/2,mw,mh);g.restore();
 function type(txt,x,y,size,color,align='center',max=w*.94){g.fillStyle=color;g.font='bold '+size+'px "Space Grotesk", Arial, sans-serif';g.textAlign=align;g.textBaseline='middle';g.fillText(txt,x,y,max)}
 if(chat){g.fillStyle='#050514cb';g.fillRect(w*.49,0,w*.51,h);line(w*.49,0,w*.49,h,a,6);type(['I CHATTEN','IN CHAT','IM CHAT'][lang],w*.53,h*.24,29,a,'left');let rows=[''];g.font='bold 47px Arial';for(let word of q.split('|')[lang].split(' ')){if(g.measureText(rows.at(-1)+word).width>w*.432)rows.push('');rows[rows.length-1]+=word+' '}rows.forEach((v,i)=>type(v,w*.53,h*.41+59*i,47,'#fff','left',w*.44));type('TWITCH.TV/DJFOLSOE',w*.53,h*.83,24,a,'left')}
 if(film||mode==='tv'){let y=h*.065;type('DJ FOLSOE',w*.045,y,h*.037,'white','left');type('FOLSOETV.DK',w*.955,y,h*.031,'white','right');type((days.split('|')[lang]+'  '+slot).toUpperCase(),w*.5,h*.905,h*.051,'white');line(.38*w,h*.964,.62*w,h*.964,a,3)}
 if(phase<.74){let k=cl(phase/.74);g.transform(1,0,-.3,1,0,0);for(let j=0;j<3;j++){g.fillStyle=[a,b,'#090819'][j];g.fillRect(-w*1.6*Math.pow(k,.79+j*.45),0,w*1.5,h)}}
 g.restore()
}
const root=document.querySelector('[data-folsoe-stage]'); if(!root)return;
const demo=!!window.folsoeDemo,art=demo?window.folsoeDemo:{},base='/assets/folsoe/',shadow=root.attachShadow({mode:'open'}),index=root.dataset.folsoeStage;
const i18=['da','en','de'];let lang=()=>Math.max(0,i18.indexOf(document.documentElement.lang.slice(0,2))),L=x=>x.split('|')[lang()]||x.split('|')[0];
let src=(id,end='')=>art[id+end]||base+id+end+'.webp', saved='',motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,raf,epoch=0;
try{saved=localStorage.getItem('djf.favorite')||''}catch{}
function applyProgramme(){if(!window.DJF_BRIDGE||Date.now()<window.DJF_BRIDGE.programmeStart)return;for(const p of window.DJF_BRIDGE.programme2027){const row=rows.find(r=>r[0]===p.key);if(row){row[5]=p.days.join('|');row[6]=p.start+'–'+p.end;}}}
applyProgramme();
const page=demo?null:rows.find(r=>r[0]===index);
let current=page||rows.find(r=>r[0]===saved)||rows[0],onscreen=true;
const host=document.createElement('div');shadow.innerHTML='<style>'+styles+'</style>';shadow.append(host);
function link(r){return '/shows/'+r[4]+'/?lang='+i18[lang()]}
function render(){
 cancelAnimationFrame(raf);const version=++epoch;
 const r=current,[id,name,a,b,path,days,time,genre,question]=r,n=rows.indexOf(r),isChart=id==='chart';
 host.style.setProperty('--a',a);host.style.setProperty('--b',b);
 const url=page?'https://www.twitch.tv/djfolsoe':link(r);
 const listen=page?(isChart?'/charts/':document.getElementById('show-playlists')?'#show-playlists':document.getElementById('historier')?'#historier':'https://www.twitch.tv/djfolsoe/schedule'):'https://www.twitch.tv/djfolsoe';
 const second=page?(isChart?'Top 20':listen==='#show-playlists'?'Spotify':listen==='#historier'?L('Musikhistorier|Music stories|Musikgeschichten'):L('Program|Schedule|Programm')):'Twitch';
 const words=L(question);
const picks=[
['Progressive','Uplifting','Sasha · Xpander','RAM · RAMsterdam'],
['90s Club','00s Clubland','Livin’ Joy · Dreamer','Flip & Fill · I Wanna Dance With Somebody'],
['House','EDM','ANOTR · Talk To You','G-POL, MORTEN · We Don’t Need'],
['Disco','Synthpop','Chic · Good Times','Erasure · A Little Respect'],
['Overrask mig|Surprise me|Überrasch mich','Klassiker|Classic|Klassiker','Yello · The Race','Faithless · Insomnia'],
['Fællessang|Singalong|Mitsingen','Funk','ABBA · Dancing Queen','Kool & The Gang · Get Down On It']
][n];
 host.innerHTML=`<article><div class="screen"><div class="art"><img class="back" alt=""><img class="still" alt=""><canvas aria-hidden="true" width="1000" height="620"></canvas><button class="pause"></button></div>
 <div class="copy"><div class="kicker"><i></i> DJ FOLSOE &nbsp; / &nbsp; ${n<4?L('Ugentligt|Weekly|Wöchentlich'):'Pop-up'} · 0${n+1} &nbsp;—&nbsp; 06</div>
 <h2>${name}</h2><p class="genre">${genre}</p><p class="slot">${L(days)} <b>${time}</b></p>
 <div class="actions"><a href="${demo?'https://folsoetv.dk'+url:url}">${page?'Twitch':L('Åbn show|Open show|Zur Show')} ↗</a><a href="${listen}">${second} ↗</a><button class="heart" aria-pressed="${saved===id}" aria-label="${L('Mit favoritshow|My favourite show|Meine Lieblingsshow')}" title="${L('Gem favorit på denne enhed|Save favourite on this device|Favorit auf diesem Gerät speichern')}">${saved===id?'♥':'♡'}</button></div>
 </div></div>
 <div class="prompt"><strong>${L('I chatten|In chat|Im Chat')}</strong><span>${words}</span><a target="_blank" rel="noopener" href="https://www.twitch.tv/djfolsoe/chat">${L('Til chat|Join chat|Zum Chat')} ↗</a></div>
 ${page?'<div class="dig"><b>'+L('Vælg din lyd|Pick your sound|Wähle deinen Sound')+'</b><button>'+L(picks[0])+'</button><button>'+L(picks[1])+'</button><a class="pick" target="_blank" rel="noopener" aria-live="polite"></a></div>':''}
 <nav aria-label="${L('Alle shows|All shows|Alle Shows')}">${rows.map((d,i)=>`<${page?'a href="'+link(d)+'"':'button'} title="${d[1]}" aria-label="${d[1]}" class="tile" ${id===d[0]?'aria-current="true"':''}><img alt="" loading="lazy" src="${src(d[0])}"><span>${d[1]}</span></${page?'a':'button'}>`).join('')}</nav></article>`;
 if(page)host.querySelectorAll('.dig button').forEach((el,k)=>el.onclick=()=>{
const target=host.querySelector('.pick');target.href='https://open.spotify.com/search/'+encodeURIComponent(picks[k+2].replace(' · ',' '));target.textContent=picks[k+2]+' ↗ Spotify';
host.querySelectorAll('.dig button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===el)))});
 const get=x=>host.querySelector(x),bg=get('.back'),mark=get('.still'),cv=get('canvas'),g=cv.getContext('2d'),pause=get('.pause');
 bg.src=src(id,'-scene');mark.src=src(id);
 let last=-100,elapsed=0,now0,ready=false;
 function play(t){if(epoch!==version||!onscreen||document.hidden||!ready)return;if(!now0)now0=t;if(t-last>=41||!motion){last=t;elapsed=motion?(t-now0)/1000:3;folsoeStage(g,1000,620,r,bgImg,markImg,elapsed,elapsed,'hero',lang());cv.style.opacity='1';mark.hidden=true}if(motion)raf=requestAnimationFrame(play)}
 function sync(){cancelAnimationFrame(raf);pause.innerText=motion?'Ⅱ':'▶';pause.setAttribute('aria-label',motion?L('Pause|Pause|Pause'):L('Afspil|Play|Abspielen'));now0=performance.now()-elapsed*1000;if(ready&&(!cv.style.opacity||motion))raf=requestAnimationFrame(play)}
 const bgImg=new Image(),markImg=new Image();bgImg.src=bg.src;markImg.src=mark.src;Promise.all([bgImg.decode(),markImg.decode()]).then(()=>{if(version!==epoch)return;ready=true;sync()}).catch(()=>{pause.hidden=true});
 pause.onclick=()=>{motion=!motion;sync()};sync();
 get('.heart').onclick=e=>{saved=saved===id?'':id;try{localStorage.setItem('djf.favorite',saved)}catch{}e.currentTarget.innerText=saved?'♥':'♡';e.currentTarget.setAttribute('aria-pressed',String(!!saved))};
 if(!page)host.querySelectorAll('.tile').forEach((el,i)=>el.onclick=()=>{current=rows[i];render();host.querySelectorAll('.tile')[i].focus({preventScroll:true})});
 root.resume=sync;
}
render();
if(!page&&!demo){let grid=root.parentNode.querySelector('.show-grid');if(grid){if(grid.id){root.id=grid.id;grid.removeAttribute('id')}grid.style.setProperty('display','none','important')}}
if(page){let hero=document.querySelector('main .page-hero');if(hero){hero.classList.add('djf-secondary');let picture=hero.querySelector('.station-page-picture');if(picture)picture.style.setProperty('display','none','important')}}
if(window.DJF_BRIDGE&&Date.now()<window.DJF_BRIDGE.programmeStart)setTimeout(()=>{applyProgramme();render();},window.DJF_BRIDGE.programmeStart-Date.now()+100);
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{onscreen=e.isIntersecting;root.resume()}).observe(root);
document.addEventListener('visibilitychange',()=>root.resume());

})();