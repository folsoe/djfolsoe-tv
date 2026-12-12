(()=>{
function audience(){
 const base='https://folsoetv.dk', end=Date.parse('2026-12-31T00:00:00+01:00'), begin=Date.parse('2026-11-29T00:00:00+01:00');
 const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Copenhagen',dateStyle:'short',timeStyle:'short',hourCycle:'h23'});
 const local=t=>Date.parse(fmt.format(t).replace(' ','T')+':00Z');
 let data=null,sheet='',rev=0;
 const festive=()=>Date.now()>=begin&&Date.now()<end;
 if(festive()) fetch(base+'/assets/img/folsoe-emotes-dec26.txt').then(r=>r.ok?r.text():'').then(b=>{if(/^UklGR[A-Za-z0-9+/=]+$/.test(b.trim())){sheet='data:image/webp;base64,'+b.trim();rev++}}).catch(()=>{});
 function load(){fetch(base+'/assets/data/audience.json',{cache:'no-cache'}).then(r=>r.json()).then(d=>{if(Array.isArray(d.shows)&&Array.isArray(d.chat)&&Array.isArray(d.community)){data=d;rev++}}).catch(()=>{})}
 load();setInterval(load,300000);
 const tw='https://www.twitch.tv/djfolsoe',fb='https://www.facebook.com/profile.php?id=61550472850742';
 const chat=[
 ['Vis os dit dansegulv med én emote. Sofadans tæller også!','Show us your dance floor with one emote. Sofa dancing counts!','Zeig uns deine Tanzfläche mit einem Emote. Sofatanzen zählt!'],
 ['Første gang? Skriv HEJ! Fast gæst? Giv den næste i chatten en highfive.','New here? Say HI! Regular? High-five the next person in chat.','Neu hier? Sag HALLO! Stammgast? Begrüße die nächste Person im Chat.'],
 ['Beskriv dit humør med tre emotes. Kan DJ’en gætte det?','Describe your mood in three emotes. Can the DJ guess it?','Zeig deine Stimmung mit drei Emotes. Errät der DJ sie?'],
 ['Kan du omkvædet? Skriv LA LA LA! Kan du det ikke? Samme tekst!','Know the chorus? Type LA LA LA! No idea? Same lyrics!','Kennst du den Refrain? Schreib LA LA LA! Keine Ahnung? Gleicher Text!']];
 const love=[['Vi rykker sammen! Giv DJ FOLSOE et kæmpe like på Facebook.','Room for one more? Always! Like DJ FOLSOE on Facebook.','Wir rücken zusammen! Gib DJ FOLSOE ein Like auf Facebook.'],['Vi har gemt en plads til dig. Følg DJ FOLSOE på Twitch, og slå klokken til!','Your spot is saved! Follow DJ FOLSOE on Twitch and turn on notifications.','Dein Platz ist frei! Folge DJ FOLSOE auf Twitch und aktiviere die Glocke.']];
 function view(i,l,k,theme=''){
 const names={morning:'Good Morning Twitch',trance:'Trance Tuesday',eurodance:'Classic Dance #90 #00',retro:'Retro Hits',fredagsbar:'Fredagsbar',popup:'Pop Up Live',weekend:'Weekend',nudisco:'Nu Disco',chart:'The Chart Show',danske:'Danske Hits'};
 const id=({'classic-dance':'eurodance','retro-hits':'retro','trance-tuesday':'trance','good-morning-twitch':'morning','nu-disco':'nudisco','pop-up':'popup',top20:'chart'})[theme]||theme;
 const title=Object.hasOwn(names,id)?names[id]:'DJ FOLSOE';
 const now=Date.now(),d=data&&Date.parse(data.from)<=now&&now<Date.parse(data.until)?data:null;
 const stamp=new Date(local(now));stamp.setUTCHours(0,0,0,0);
 const n=k+Math.floor((+stamp+3*86400000)/604800000),alt=k%2, xmas=i!==2&&festive()&&sheet;
 const pool=i?love:chat,custom=d?.[i?'community':'chat']?.[l];
 const body=i===2?love[0][l]:!(k%2)&&typeof custom==='string'&&custom.length<=88?custom:pool[i?1:n%4][l];
 const evt=d?.shows.filter(x=>x?.title===title&&Date.parse(x.start)>now&&Date.parse(x.start)<Date.parse(d.until)).sort((a,b)=>Date.parse(a.start)-Date.parse(b.start))[0];
 const z=evt?new Date(local(Date.parse(evt.start))):null;
 const when=!z?'TWITCH':['Søn Man Tir Ons Tor Fre Lør','Sun Mon Tue Wed Thu Fri Sat','So Mo Di Mi Do Fr Sa'][l].split(' ')[z.getUTCDay()]+' '+z.getUTCDate()+'/'+(z.getUTCMonth()+1)+' · '+z.toISOString().slice(11,16);
 return {body,head:(i===2?['GIV ET|KÆMPE LIKE!','SEND A|BIG LIKE!','GIB UNS|EIN LIKE!']:i?['PLADS TIL|ÉN MERE!','ROOM FOR|ONE MORE!','NOCH EIN|PLATZ FREI!']:['SIG HEJ,|DIN NINJA!','SAY HI,|NINJA!','SAG HALLO,|NINJA!'])[l],url:i===2?fb:tw,
 label:i===2?['Like DJ FOLSOE på Facebook','Like DJ FOLSOE on Facebook','DJ FOLSOE auf Facebook liken'][l]:i?['Like DJ FOLSOE på TWITCH','Like DJ FOLSOE on TWITCH','DJ FOLSOE auf TWITCH liken'][l]:['Sig hej på Twitch','Say hi on Twitch','Sag Hallo auf Twitch'][l],
 left:i===2?'FACEBOOK':i?when:['CHATFEST','CHAT PARTY','CHATPARTY'][l],right:i===2?'DJ FOLSOE':i?title:['3 · 2 · 1  FYR LØS!','3 · 2 · 1  GO!','3 · 2 · 1  LOS!'][l],
 art:xmas||base+'/assets/img/'+(i===2?'folsoe-facebook.svg':i?'dj-folsoe-portrait.png':'discord-record-promo.jpg'),pos:xmas?((i?[2,1,3]:[0,3,1])[k%3]*100/3)+'% 100%':i?'center 18%':'center',size:xmas?'400% 200%':'cover',xmas:!!xmas}
 }
 function paint(e,v,i){
 e.className='fanArt '+(i===2?'fanFB ':i?'fanLove ':'')+(v.xmas?'fanDec':'');
 e.style.setProperty('--pic','url("'+v.art+'")');e.style.setProperty('--pos',v.pos);e.style.setProperty('--size',v.size);
 const h=e.querySelector('strong'),parts=v.head.split('|');h.firstChild.nodeValue=parts[0];h.lastChild.textContent=parts[1];
 }
 const css=`
.fanArt{position:relative;overflow:hidden;height:100%;isolation:isolate;background:linear-gradient(112deg,#251258,#9837e6);--accent:#ceff53}
.fanArt.fanLove{background:linear-gradient(90deg,#28091fe8,#a71966bb),url(https://folsoetv.dk/assets/img/facebook-dj-promo.jpg) center/cover;--accent:#ffcf77}
.fanArt:after{content:"";position:absolute;inset:0 0 0 52%;background:var(--pic) var(--pos)/var(--size) no-repeat;mask-image:linear-gradient(90deg,transparent,#000 29%);z-index:-1}
.fanArt.fanFB{background:linear-gradient(110deg,#09164a,#2673ef);--accent:#99dbff}.fanArt.fanFB:after{inset:4% 3% 4% auto;aspect-ratio:1;border-radius:50%;mask-image:none}.fanArt.fanDec:after{inset:auto 2% 0 auto;width:auto;height:100%;aspect-ratio:1;mask-image:none;animation:fanWave 3s ease-in-out infinite}
.fanArt strong{position:absolute;left:4%;top:50%;transform:translateY(-50%) rotate(-3deg);font:italic 1000 38px/1 Arial;letter-spacing:-2px;color:white;text-shadow:0 3px 4px #18072b}
.fanArt strong b{display:block;color:var(--accent);font:inherit}
@keyframes fanWave{50%{transform:translateY(-4px) rotate(3deg)}}
@media(prefers-reduced-motion:reduce){.fanArt:after{animation:none!important}}`;
 return {css,view,paint,tw,fb,key:()=>[rev,festive(),Math.floor(Date.now()/60000)].join(':')}
}
const mount=document.querySelector('#folsoe-audience');
if(!mount||mount.shadowRoot)return;
const ui=mount.attachShadow({mode:'open'}),f=audience();
ui.innerHTML='<style>'+f.css+`
:host{display:block;width:100%;margin:0 auto;min-width:0;grid-area:1/1;container-type:inline-size}
:host([hidden]),article[hidden]{display:none!important}.grid{display:grid;grid-template-columns:100%;gap:18px;font:600 19px/1.35 Arial;color:white}
article{display:flex;flex-direction:column;border-radius:20px;overflow:hidden;background:#191332;--a:#ceff53}
article+article{background:#260e25;--a:#ffcf77}
.hero{height:clamp(165px,24cqw,270px);container-type:inline-size}
.fanArt strong{font-size:min(7.7cqw,65px)}
p{margin:18px 20px;display:flex;align-items:center;flex:0 0 auto}
.links,footer{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:0 18px 18px}
a,button{display:inline-flex;align-items:center;min-height:44px;box-sizing:border-box;cursor:pointer;background:#ffffff1a;color:white;font:750 .88rem/1.2 var(--station-text,Arial,sans-serif);letter-spacing:normal;text-transform:none;padding:.65rem 1rem;text-decoration:none;border:0;border-radius:8px}
a:first-child,footer{color:#150e2a;background:var(--a)}
a:hover,button:hover{outline:2px solid white}
footer{padding:12px 18px;justify-content:space-between;font-size:16px}
@container(max-width:820px){.grid{grid-template-columns:1fr}.hero{height:clamp(124px,37cqw,215px)}.fanArt strong{font-size:min(7.7cqw,54px)}}
article{display:grid;grid-template-rows:minmax(clamp(140px,23cqw,285px),1fr) auto auto auto}
.hero{height:auto;min-height:0;position:relative}
.hero>.fanArt{position:absolute;inset:0}

.fanArt{container-type:size}
.fanArt.fanDec:after{width:min(46cqw,100cqh);height:auto;top:50%;bottom:auto;translate:0 -50%}
.fanArt strong{font-size:min(7.7cqw,30cqh,78px)}
.grid{grid-template-rows:1fr;font-family:var(--station-text,Arial,sans-serif)}
@container(max-width:560px){
.fanArt.fanDec strong{top:17%;font-size:min(11cqw,13cqh);width:92%;text-align:center}
.fanArt.fanDec:after{width:min(90cqw,64cqh);top:auto;bottom:0;right:50%;translate:50% 0}
.fanArt:not(.fanDec):after{inset:36% 0 0;mask-image:linear-gradient(transparent,black 30%)}
.fanArt:not(.fanDec) strong{top:18%;font-size:min(11cqw,13cqh);width:92%;text-align:center}
}
</style><div class="grid"></div>`;
let chosen='';
async function syncShow(){
 try{const r=await fetch('https://djfolsoe-tv-api.sunefolsoe.workers.dev/api/broadcast',{cache:'no-store',signal:AbortSignal.timeout(9000)});
 const b=await r.json();chosen=b.broadcast?.activeTheme||b.core?.theme?.id||''}catch{chosen=''}
}
syncShow();setInterval(syncShow,30000);
const lang=()=>Math.max(0,['da','en','de'].indexOf(document.documentElement.lang.slice(0,2).toLowerCase()));
for(let i=0;i<2;i++){
 const a=document.createElement('article');ui.querySelector('.grid').append(a);
 a.innerHTML='<div class="hero"><div><strong> <b></b></strong></div></div><p></p><div class="links"><a target="_blank" rel="noopener"></a>'+''+'<button type="button"></button></div><footer><span></span><span></span></footer>';
 const links=a.querySelectorAll('a'),btn=a.querySelector('button');
 let k=0,key='';
 function select(){const wasHidden=a.hidden;a.hidden=mount.dataset.slide!==['chat','twitch'][i];if(!a.hidden){if(wasHidden&&key)k++;draw()}}
 mount.addEventListener('slide',select);

 function draw(){
 const l=lang(),id=f.key()+chosen+l+'-'+k;if(id===key)return;key=id;
 const v=f.view(i,l,k,chosen);f.paint(a.querySelector('.hero>div'),v,i);
 a.querySelector('p').textContent=v.body;
 links[0].href=v.url;links[0].textContent=v.label.replace("TWITCH","Twitch");

 btn.textContent=(i?['','','']:['Ny udfordring →','Next challenge →','Neue Aufgabe →'])[l];
 a.querySelector('footer span').textContent=v.left;a.querySelector('footer span:last-child').textContent=v.right;
 }
 btn.hidden=!!i;if(i)btn.style.display='none';btn.onclick=()=>{k++;draw()};select();setInterval(()=>{if(!a.hidden)draw()},1000);
}
mount.dispatchEvent(new Event("ready"));
})();


