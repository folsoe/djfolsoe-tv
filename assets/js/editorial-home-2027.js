(()=>{'use strict';
const root=document.querySelector('#redaktionen'),E=window.DJF_EDITORIAL;if(!root||!E)return;
const langs=['da','en','de'],locale=['da-DK','en-GB','de-DE'],keys=E.keys,
 meta={trance:['#72effa','/shows/trance-tuesday/'],eurodance:['#eaff46','/shows/eurodance/'],weekend:['#ffac72','/shows/weekend/'],retro:['#ffd17f','/shows/retro-hits/']};
const names={trance:'Trance Tuesday',eurodance:'Classic Dance #90 #00',weekend:'Weekend',retro:'Retro Hits'};
const W={
heading:['Musikken stopper ikke, når vi går offline','The music doesn’t stop when we go offline','Die Musik hört nicht auf, wenn wir offline gehen'],
desk:['MUSIKREDAKTIONEN','MUSIC DESK','MUSIKREDAKTION'], intro:['En ny historie hver dag, en quiz og en ny grund til at kigge forbi.','A fresh story every day, a quiz and another reason to drop by.','Jeden Tag eine neue Geschichte, ein Quiz und ein guter Grund vorbeizuschauen.'],
story:['Dagens musikhistorie','Today’s music story','Musikgeschichte des Tages'],source:['Læs kilden','Read the source','Zur Quelle'],quiz:['Dagens musikquiz','Today’s music quiz','Musikquiz des Tages'],
choose:['Vælg et svar. Du får resultatet med det samme.','Choose an answer for instant feedback.','Wähle eine Antwort und erfahre sofort das Ergebnis.'],
correct:['Rigtigt!','Correct!','Richtig!'],wrong:['Ikke helt. Det rigtige svar er:','Not quite. The correct answer is:','Nicht ganz. Die richtige Antwort ist:'],
again:['Prøv igen','Try again','Erneut versuchen'],topic:['Dagens samtaleemne','Today’s conversation','Gesprächsthema des Tages'],chat:['Åbn Twitch-chatten','Open Twitch chat','Twitch-Chat öffnen'],
shows:['Fire shows. Fire musikuniverser.','Four shows. Four musical worlds.','Vier Shows. Vier Musikwelten.'],showTopic:['I chatten','In chat','Im Chat'],recommend:['Redaktionens anbefalinger','Editor’s picks','Tipps der Redaktion'],showLink:['Udforsk showet','Explore the show','Entdecke die Show'],
chart:['Seernes hitliste','Listeners’ chart','Eure Hitliste'],chartEmpty:['Vi afventer de første verificerede musikstemmer fra Twitch-chatten.','We’re waiting for the first verified music votes from Twitch chat.','Wir warten auf die ersten bestätigten Musikstimmen aus dem Twitch-Chat.'],chartNote:['Når en musikafstemning vises på studie-TV, kan du stemme i chatten. Offentliggjorte resultater vises her.','When a music vote appears on the studio TV, you can vote in chat. Published results appear here.','Wenn eine Musikabstimmung im Studio-TV erscheint, kannst du im Chat abstimmen. Veröffentlichte Ergebnisse erscheinen hier.'],votes:['stemmer','votes','Stimmen'],published:['Offentliggjort af redaktionen','Published by the music desk','Von der Redaktion veröffentlicht'],
radar:['Danske DJs på Twitch','Danish DJs on Twitch','Dänische DJs auf Twitch'],radarText:['Kun danske DJ-profiler. Live-status vises kun for Twitch-kategorien DJs.','Danish DJ profiles only. Live status is shown only for the Twitch DJs category.','Nur dänische DJ-Profile. Live-Status wird nur für die Twitch-Kategorie DJs angezeigt.'],live:['Live · DJ-set','Live · DJ set','Live · DJ-Set'],offline:['Offline','Offline','Offline'],unknown:['Status ikke bekræftet','Status not confirmed','Status nicht bestätigt'],radarEmpty:['Ingen DJ-profiler med tilgængelig status lige nu.','No DJ profiles with available status right now.','Derzeit keine DJ-Profile mit verfügbarem Status.'],directory:['Find flere DJs på Twitch','Discover more DJs on Twitch','Weitere DJs auf Twitch entdecken'],radarSource:['Find flere kanaler via TwitchTracker','Find more channels via TwitchTracker','Weitere Kanäle bei TwitchTracker'],liveCount:['DJ-sets live','DJ sets live','DJ-Sets live'],checked:['kontrollerede kanaler','channels checked','Kanäle geprüft'],showAll:['Vis alle DJ-profiler','Show all DJ profiles','Alle DJ-Profile anzeigen'],showLess:['Vis færre','Show fewer','Weniger anzeigen'],watching:['ser med','watching','schauen zu'],radarUnavailable:['Live-status afventer kontrol','Live status awaiting verification','Live-Status wird geprüft'],loading:['Redaktionen gør næste udgave klar.','The music desk is preparing the next edition.','Die Redaktion bereitet die nächste Ausgabe vor.']
};
let selected='retro',answers=new Map(),practiceDays=new Set(),painted='',radarPaint='',radarExpanded=false;
const language=()=>Math.max(0,langs.indexOf(document.documentElement.lang.slice(0,2)));
const tr=k=>W[k][language()];const local=v=>v[language()]||v[0];
function el(tag,cls='',text=''){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
function link(text,href,cls='ce-link'){const a=el('a',cls,text);a.href=href;if(href.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer'}return a;}
function image(key){const i=el('img');i.src='/assets/folsoe/'+key+'.webp';i.alt='';i.loading='lazy';i.decoding='async';i.width=320;i.height=180;return i;}
function dateText(date){return new Intl.DateTimeFormat(locale[language()],{dateStyle:'long',timeZone:'Europe/Copenhagen'}).format(new Date(date+'T12:00:00+01:00'))}
function card(cls,title){const a=el('article','ce-card '+cls);a.append(el('h3','ce-label',title));return a;}
const studioCopy={
  name:['Studie-TV · Musikredaktionen','Studio TV · Music desk','Studio-TV · Musikredaktion'],
  intro:['Historier, musikvalg og quizzer fra DJ FOLSOEs redaktion.','Stories, music picks and quizzes from the DJ FOLSOE music desk.','Geschichten, Musiktipps und Quizfragen aus der Redaktion von DJ FOLSOE.'],
  prev:['Forrige indslag','Previous item','Vorheriger Beitrag'],
  next:['Næste indslag','Next item','Nächster Beitrag'],
  pause:['Sæt rotation på pause','Pause rotation','Wechsel pausieren'],play:['Fortsæt rotation','Resume rotation','Wechsel fortsetzen'],
  tabs:[['Historie','Story','Geschichte'],['Show','Show','Show'],['Samtale','Conversation','Gespräch'],['Musikvalg','Music pick','Musiktipp'],['Quiz','Quiz','Quiz'],['Arkiv','Archive','Archiv'],['Chatmission','Chat mission','Chat-Mission'],['Afstemning','Music vote','Musikwahl'],['Backstage','Backstage','Backstage'],['Musikvæg','Music wall','Musikwand'],['Live Lounge','Live Lounge','Live Lounge'],['Bag om musikken','Behind the music','Hinter der Musik']],
  archive:['Fra musikarkivet','From the music archive','Aus dem Musikarchiv'],
  read:['Læs historien','Read the story','Geschichte lesen'],
  quiz:['Tag dagens quiz','Take today’s quiz','Mach das Tagesquiz'],
  archiveAction:['Gå til musikarkivet','Explore the archive','Zum Musikarchiv'],
  progress:['Dit musikpas','Your music passport','Dein Musikpass'],
  progressNote:['Dine første svar de seneste 7 dage. Gemmes kun i denne browser.','Your first answers over the past 7 days. Saved only in this browser.','Deine ersten Antworten der letzten 7 Tage. Nur in diesem Browser gespeichert.'],
  score:['rigtige første svar','correct first answers','richtige erste Antworten'],
  practice:['Træning ændrer ikke dit musikpas.','Practice does not change your music passport.','Üben ändert deinen Musikpass nicht.'],
  answered:['Besvaret','Answered','Beantwortet'],
  correct:['Rigtigt','Correct','Richtig'],wrong:['Forkert','Incorrect','Falsch'],unanswered:['Ikke besvaret','Not answered','Nicht beantwortet']
};
const L=k=>local(studioCopy[k]);
const logKey='djf-music-pass-2027-v1';
let quizLog={};
try{const raw=JSON.parse(localStorage.getItem(logKey)||'{}');if(raw&&typeof raw==='object'&&!Array.isArray(raw))for(const [date,value] of Object.entries(raw))if(/^\d{4}-\d{2}-\d{2}$/.test(date)&&Number.isInteger(value?.choice)&&value.choice>=0&&value.choice<3&&typeof value.correct==='boolean')quizLog[date]={choice:value.choice,correct:value.correct}}catch{}
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let studioIndex=0,studioPaused=motion.matches,studioLast=Date.now(),studioSig='';
const isoPast=(date,delta)=>{const t=new Date(date+'T12:00:00Z');t.setUTCDate(t.getUTCDate()-delta);return t.toISOString().slice(0,10)};
function remember(d,i){
 if(Object.hasOwn(quizLog,d.date))return;
 quizLog[d.date]={choice:i,correct:i===d.quiz.answer};
 const ordered=Object.keys(quizLog).sort().slice(-60);
 quizLog=Object.fromEntries(ordered.map(k=>[k,quizLog[k]]));
 try{localStorage.setItem(logKey,JSON.stringify(quizLog))}catch{}
}
function musicPass(d){
 const pass=el('div','ce-pass');pass.append(el('h4','',L('progress')));
 const dates=Array.from({length:7},(_,i)=>isoPast(d.date,6-i)),score=dates.filter(x=>quizLog[x]?.correct).length;
 const summary=el('div','ce-pass-score');summary.append(el('strong','',String(score)+' / 7'),el('span','',L('score')));pass.append(summary);
 const week=el('div','ce-pass-week');
 for(const date of dates){const item=el('span','ce-pass-day',date.slice(8));const state=quizLog[date];item.dataset.state=state?(state.correct?'correct':'wrong'):'empty';item.title=dateText(date)+' · '+L(state?(state.correct?'correct':'wrong'):'unanswered');item.setAttribute('aria-label',item.title);week.append(item)}
 pass.append(week,el('p','ce-muted',L('progressNote')));
 if(Object.hasOwn(quizLog,d.date))pass.append(el('p','ce-muted',L('practice')));
 return pass;
}
function studio(d){
 const panel=el('section','ce-studio');panel.id='studio-redaktion';panel.setAttribute('aria-label',L('name'));
 const header=el('div','ce-studio-header');header.append(el('h3','ce-subtitle',L('name')),el('p','ce-muted',L('intro')));
 const shell=el('div','ce-studio-shell'),stage=el('div','ce-studio-stage');
 const controls=el('div','ce-studio-controls'),tabs=el('div','ce-studio-tabs');
 for(let i=0;i<E.formats;i++){const tab=el('button','ce-studio-tab',local(i===5&&!E.get().days.some(x=>x.date<d.date)?['Dagens emne','Daily topic','Tagesthema']:studioCopy.tabs[i]));tab.type='button';tab.onclick=()=>{studioIndex=Math.floor(studioIndex/E.formats)*E.formats+i;studioLast=Date.now();paintStudio(true)};tabs.append(tab)}
 const prev=el('button','ce-studio-arrow','‹');prev.type='button';prev.setAttribute('aria-label',L('prev'));prev.onclick=()=>stepStudio(-1);
 const pause=el('button','ce-studio-pause',L(studioPaused?'play':'pause'));pause.type='button';pause.onclick=()=>{studioPaused=!studioPaused;studioLast=Date.now();paintStudio(true)};
 const next=el('button','ce-studio-arrow','›');next.type='button';next.setAttribute('aria-label',L('next'));next.onclick=()=>stepStudio(1);
 controls.append(prev,pause,next);shell.append(stage,tabs,controls);panel.append(header,shell);studioSig='';return panel;
}
function stepStudio(delta){studioIndex=(studioIndex+delta+E.formats*3)%(E.formats*3);studioLast=Date.now();paintStudio(true)}
function paintStudio(force=false){
 const panel=root.querySelector('.ce-studio'),stage=panel?.querySelector('.ce-studio-stage');if(!stage)return;
 const c=E.card(selected,studioIndex);if(!c)return;
 const sig=[language(),selected,studioIndex,studioPaused,c.title[language()]].join('|');
 if(!force&&sig===studioSig)return;studioSig=sig;
 stage.dataset.kind=c.kind;stage.style.setProperty('--tone',meta[c.art][0]);
 const art=el('div','ce-studio-art');art.append(image(c.art));
 const copy=el('div','ce-studio-copy');copy.append(el('p','ce-eyebrow',local(c.tag)),el('h4','',local(c.title)),el('p','ce-studio-desc',local(c.body)));
 if((c.kind==='quiz'||c.kind==='vote'||c.kind==='lounge')&&c.options){const options=el('div','ce-studio-options');c.options.forEach((v,i)=>options.append(el('span','', 'ABC'[i]+' · '+local(v))));copy.append(options)}
 if(c.kind==='mission'&&c.command)copy.append(el('code','ce-studio-command',c.command));
 const href=c.kind==='lounge'?'#djf-live-lounge':c.kind==='magazine'?(c.storyId?'#magazine-'+c.storyId:'#djf-musikmagasin'):c.kind==='wall'?'#djf-musicwall':c.kind==='backstage'?'#djf-backstage':(c.kind==='mission'||c.kind==='vote')?'#djf-chatstudio':c.kind==='quiz'?'#djf-daily-quiz':c.kind==='archive'?'#djf-music-archive':c.kind==='story'?'#djf-daily-story':c.kind==='chat'?'https://www.twitch.tv/djfolsoe/chat':meta[selected][1]+'?lang='+langs[language()];
 const action=c.kind==='lounge'?Q('check'):c.kind==='magazine'?G('read'):c.kind==='wall'?M('action'):c.kind==='backstage'?B('action'):(c.kind==='mission'||c.kind==='vote')?C('action'):c.kind==='quiz'?L('quiz'):c.kind==='archive'?L('archiveAction'):c.kind==='story'?L('read'):c.kind==='chat'?tr('chat'):tr('showLink');
 if(c.kind==='magazine'&&c.source)copy.append(el('p','ce-muted',G('source')+' · '+c.source.name));
 copy.append(link(action,href,'ce-btn'));stage.replaceChildren(art,copy);
 panel.querySelectorAll('.ce-studio-tab').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===studioIndex%E.formats)));
 const pause=panel.querySelector('.ce-studio-pause');pause.textContent=L(studioPaused?'play':'pause');pause.setAttribute('aria-pressed',String(studioPaused));
}
function archive(feed,d){
 const past=feed.days.filter(x=>x.date<d.date).slice(-6).reverse();if(!past.length)return null;
 const section=el('section','ce-archive');section.id='djf-music-archive';section.append(el('h3','ce-subtitle',L('archive')));
 for(const x of past){const details=el('details','ce-archive-item'),summary=el('summary','');summary.append(el('span','ce-archive-date',dateText(x.date)),el('strong','',local(x.headline)));
 const article=el('div','ce-archive-body');article.append(el('p','ce-lead',local(x.lead)),el('p','ce-body',local(x.body)),link(tr('source')+' · '+x.source.name,x.source.url));
 details.append(summary,article);section.append(details)}
 return section;
}
function tickStudio(){
 const panel=root.querySelector('.ce-studio');if(!panel||document.hidden||studioPaused||panel.matches(':hover')||panel.contains(document.activeElement)){studioLast=Date.now();return}
 if(Date.now()-studioLast>=11000)stepStudio(1);
}
motion.addEventListener?.('change',()=>{if(motion.matches){studioPaused=true;paintStudio(true)}});
window.addEventListener('pagehide',()=>clearInterval(studioTimer),{once:true});
const studioTimer=setInterval(tickStudio,1000);

const chatCopy={
 title:['Chatstudiet','Chat studio','Chat-Studio'],
 mission:['Dagens chatmission','Today’s chat mission','Chat-Mission des Tages'],
 vote:['Næste musikafstemning','Next music vote','Nächste Musikabstimmung'],
 select:['Skift show ovenfor for at se dets egen mission og musikvalg.','Change show above to explore its own mission and music vote.','Wechsle oben die Show, um ihre eigene Mission und Musikwahl zu sehen.'],
 copy:['Kopiér kommando','Copy command','Befehl kopieren'],
 copyHint:['Vælg en kommando, kopiér den og indsæt den i Twitch-chatten.','Choose a command, copy it and paste it into Twitch chat.','Wähle einen Befehl, kopiere ihn und füge ihn im Twitch-Chat ein.'],
 copied:['Kopieret:','Copied:','Kopiert:'],
 copyFail:['Kopiér den viste kommando manuelt:','Copy the displayed command manually:','Kopiere den angezeigten Befehl manuell:'],
 voteNote:['Stem kun, når afstemningen for dette show er åben på studie-TV. Kommandoen alene afgiver ikke en stemme.','Vote only when this show’s poll is open on the studio TV. Copying a command does not cast a vote.','Stimme nur ab, wenn die Abstimmung dieser Show im Studio-TV geöffnet ist. Das Kopieren eines Befehls zählt nicht als Stimme.'],
 missionNote:['Brug kommandoen under showet. Din reaktion kan komme med på studie-TV, når der er plads.','Use the command during the show. Your reaction may appear on the studio TV when there’s room.','Nutze den Befehl während der Show. Deine Reaktion kann im Studio-TV erscheinen, wenn Platz ist.'],
 choose:['Vælg musiknummer','Choose a track','Wähle einen Track'],
 open:['Gå til Twitch-chatten','Open Twitch chat','Twitch-Chat öffnen'],
 saved:['Dine valg gælder kun i chatten, når afstemningen er åben.','Your choices count only in chat while the poll is open.','Deine Auswahl zählt nur im Chat, solange die Abstimmung geöffnet ist.'],
 cardMission:['Chatmission','Chat mission','Chat-Mission'],
 cardVote:['Afstemning','Music vote','Musikwahl'],
 action:['Åbn chatstudiet','Open chat studio','Zum Chat-Studio']
};
const C=k=>local(chatCopy[k]);
function storedShow(){try{const key=localStorage.getItem('djf-editorial-show-2027');return keys.includes(key)?key:null}catch{return null}}
function rememberShow(key){try{localStorage.setItem('djf-editorial-show-2027',key)}catch{}}
function copyWord(command,button,status){
 // No message is sent to Twitch by this action. The viewer controls submission.
 const success=()=>{status.textContent=C('copied')+' '+command;button.dataset.copied='true'};
 const fail=()=>{status.textContent=C('copyFail')+' '+command;delete button.dataset.copied};
 if(navigator.clipboard?.writeText){try{Promise.resolve(navigator.clipboard.writeText(command)).then(success,fail)}catch{fail()}}else fail();
}
function chatStudio(s){
 const m=E.mission(selected),v=E.votePreview(selected);if(!m||!v)return null;
 const box=el('section','ce-chatstudio');box.id='djf-chatstudio';box.style.setProperty('--tone',meta[selected][0]);box.setAttribute('aria-label',C('title')+' · '+s.name);
 const headline=el('header','ce-chatstudio-head');headline.append(el('div','ce-chatstation',s.name),el('h3','ce-subtitle',C('title')),el('p','ce-muted',C('select')));
 const grid=el('div','ce-chatgrid');
 const mission=el('article','ce-chatmission');
 mission.append(el('p','ce-eyebrow',C('mission')),el('h4','',local(m.title)),el('p','',local(m.body)));
 const code=el('code','ce-chatcommand',m.command),copy=el('button','ce-chatcopy',C('copy'));copy.type='button';
 const commandRow=el('div','ce-chatcommand-row');commandRow.append(code,copy);mission.append(commandRow,el('p','ce-chatnote',C('missionNote')));
 const vote=el('article','ce-chatvote');vote.append(el('p','ce-eyebrow',C('vote')),el('h4','',local(v.question)));
 const list=el('div','ce-chatchoices'),status=el('p','ce-chatfeedback',C('copyHint'));status.setAttribute('role','status');
 copy.onclick=()=>copyWord(m.command,copy,status);
 v.options.forEach((track,i)=>{const cmd=local(v.commands[i]),b=el('button','ce-chatvote-choice');b.type='button';b.setAttribute('aria-label',C('copy')+' '+cmd+' · '+track);
  const title=el('span','ce-choicetitle',track);b.append(el('span','ce-chatletter','ABC'[i]),title,el('code','ce-votecommand',cmd),el('span','ce-copy-icon','⧉'));b.onclick=()=>copyWord(cmd,b,status);list.append(b)});
 vote.append(list,el('p','ce-chatnote',C('voteNote')));
 grid.append(mission,vote);
 const footer=el('div','ce-chatstudio-footer');footer.append(status,link(C('open'),'https://www.twitch.tv/djfolsoe/chat','ce-btn'));box.append(headline,grid,footer);return box;
}

const backstageCopy={
 title:['Backstage · Lyt som en DJ','Backstage · Listen like a DJ','Backstage · Höre wie ein DJ'],
 intro:['Gå bag om lyden. Hver dag får dit valgte show en ny lytteopdagelse.','Go behind the sound. Every day your selected show brings a new listening discovery.','Blicke hinter den Sound. Jeden Tag bietet deine gewählte Show eine neue Hörentdeckung.'],
 question:['Lyt efter dette','Listen for this','Achte darauf'],
 selection:['Vælg et nummer fra showet eller din egen samling.','Choose a track from the show or your own collection.','Wähle einen Track aus der Show oder deiner eigenen Sammlung.'],
 done:['Jeg har lyttet','I’ve listened','Ich habe zugehört'],
 undo:['Fortryd markering','Undo mark','Markierung zurücknehmen'],
 completed:['Dagens lytteopdagelse gennemført','Today’s listening discovery completed','Heutige Hörentdeckung abgeschlossen'],
 progress:['Lytteopdagelser de seneste 7 dage','Listening discoveries over the past 7 days','Hörentdeckungen der letzten 7 Tage'],
 box:['Min musikboks','My music box','Meine Musikbox'],
 boxIntro:['Gem de numre, der rammer dig. Byg din egen samling på tværs af de fire shows.','Save the tracks that move you. Build your own collection across all four shows.','Speichere die Tracks, die dich berühren. Sammle deine Favoriten aus allen vier Shows.'],
 fromShow:['Fra redaktionens udvalg','From the music desk’s selection','Aus der Auswahl der Redaktion'],
 save:['Gem','Save','Speichern'],
 saved:['Gemt','Saved','Gespeichert'],
 remove:['Fjern','Remove','Entfernen'],
 search:['Find på Spotify','Find on Spotify','Auf Spotify suchen'],
 collection:['Din samling','Your collection','Deine Sammlung'],
 empty:['Din musikboks er tom. Gem et af de tre numre ovenfor.','Your music box is empty. Save one of the three tracks above.','Deine Musikbox ist leer. Speichere einen der drei Tracks oben.'],
 count:['gemte musikvalg','saved tracks','gespeicherte Tracks'],
 all:['Alle shows','All shows','Alle Shows'],
 noMatch:['Ingen gemte numre fra dette show endnu.','No saved tracks from this show yet.','Noch keine gespeicherten Tracks aus dieser Show.'],
 local:['Musikboksen og dine lytteopdagelser gemmes kun på denne enhed. De tæller ikke som Twitch-stemmer.','Your music box and listening discoveries are saved only on this device. They do not count as Twitch votes.','Deine Musikbox und Hörentdeckungen werden nur auf diesem Gerät gespeichert. Sie zählen nicht als Twitch-Stimmen.'],
 full:['Musikboksen er fuld (60 numre). Fjern et nummer for at gemme et nyt.','Your music box is full (60 tracks). Remove a track to save another.','Deine Musikbox ist voll (60 Tracks). Entferne einen Track, um einen neuen zu speichern.'],
 blocked:['Din browser tillader ikke lokal lagring lige nu. Dit valg gælder kun, så længe siden er åben.','Your browser does not allow local storage right now. Your choice lasts only while this page is open.','Dein Browser erlaubt derzeit keine lokale Speicherung. Deine Auswahl bleibt nur erhalten, solange diese Seite geöffnet ist.'],
 added:['Gemt i musikboksen:','Saved in your music box:','In der Musikbox gespeichert:'],
 removed:['Fjernet fra musikboksen:','Removed from your music box:','Aus der Musikbox entfernt:'],
 action:['Gå backstage','Go backstage','Zum Backstage-Bereich'],
 listenTab:['Backstage','Backstage','Backstage']
};
const B=k=>local(backstageCopy[k]);
const musicKey='djf-music-box-2027-v1',listenKey='djf-backstage-listened-2027-v1';
const readLocal=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||'null')??fallback}catch{return fallback}};
const saveLocal=(key,val)=>{try{localStorage.setItem(key,JSON.stringify(val));return true}catch{return false}};
const itemId=(show,track)=>show+'|'+track.trim().toLocaleLowerCase('en');
const validTrack=x=>x&&keys.includes(x.show)&&typeof x.track==='string'&&x.track.trim().length>0&&x.track.length<=100&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)&&Number.isFinite(Date.parse(x.date+'T12:00:00Z'));
let musicBox=[],seenTracks=new Set();const rawBox=readLocal(musicKey,[]);
if(Array.isArray(rawBox))for(const x of rawBox.slice(0,200)){if(!validTrack(x)||musicBox.length>=60)continue;const id=itemId(x.show,x.track);if(!seenTracks.has(id)){seenTracks.add(id);musicBox.push({show:x.show,track:x.track,date:x.date})}}
const rawListening=readLocal(listenKey,[]);let listened=new Set(Array.isArray(rawListening)?rawListening.filter(v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}\|(trance|eurodance|weekend|retro)$/.test(v)).slice(-240):[]);
let boxFilter='all',musicNotice='',listenNotice='';
function listenProgress(now){const dates=new Set(Array.from({length:7},(_,i)=>isoPast(now,i)));return [...listened].filter(x=>dates.has(x.slice(0,10))).length;}
function backstagePanel(s,d){
 const entry=E.backstage(selected);if(!entry)return null;
 const panel=el('section','ce-backstage');panel.id='djf-backstage';panel.style.setProperty('--tone',meta[selected][0]);panel.setAttribute('aria-label',B('title')+' · '+s.name);
 const headline=el('header','ce-backstage-head');headline.append(el('div','ce-backstage-show',s.name),el('h3','ce-subtitle',B('title')),el('p','ce-muted',B('intro')));
 const content=el('div','ce-backstage-inner'),art=el('div','ce-backstage-art');art.append(image(selected));
 const body=el('div','ce-backstage-copy');body.append(el('h4','',local(entry.title)),el('p','',local(entry.body)),el('p','ce-muted',B('selection')),el('div','ce-listen-cue',B('question')+' · '+local(entry.cue)));
 const status=el('p','ce-backstage-status');status.setAttribute('role','status');
 const btn=el('button','ce-listen-toggle');btn.type='button';
 const counter=el('div','ce-listen-progress'),value=el('strong'),caption=el('span','',B('progress'));counter.append(value,caption);
 const key=entry.date+'|'+entry.show;
 function paint(){const done=listened.has(key);btn.textContent=B(done?'undo':'done');btn.setAttribute('aria-pressed',String(done));value.textContent=String(listenProgress(d.date));status.textContent=listenNotice||(done?B('completed'):'');}
 btn.onclick=()=>{if(listened.has(key))listened.delete(key);else listened.add(key);listened=new Set([...listened].sort().slice(-240));listenNotice=saveLocal(listenKey,[...listened])?'':B('blocked');paint();};
 const controls=el('div','ce-listen-controls');controls.append(btn,counter);body.append(controls,status);
 content.append(art,body);panel.append(headline,content);paint();return panel;
}
const shareCopy={
 title:['Del din musikboks','Share your music box','Teile deine Musikbox'],
 help:['Markér op til fem gemte numre med Del, og vælg derefter et link eller en tekst til chatten.','Mark up to five saved tracks with Share, then choose a link or text for chat.','Markiere bis zu fünf gespeicherte Tracks mit Teilen. Wähle danach einen Link oder einen Text für den Chat.'],
 pick:['Del','Share','Teilen'],
 picked:['Valgt til deling','Selected to share','Zum Teilen ausgewählt'],
 selected:['valgt til deling','selected to share','zum Teilen ausgewählt'],
 copyLink:['Kopiér delingslink','Copy share link','Freigabelink kopieren'],
 copyText:['Kopiér musikvalg til chat','Copy music picks for chat','Musikauswahl für den Chat kopieren'],
 copied:['Kopieret – indsæt det hvor du vil dele.','Copied – paste it wherever you want to share.','Kopiert – füge es dort ein, wo du es teilen möchtest.'],
 manual:['Kopiér fra feltet nedenfor.','Copy from the field below.','Kopiere aus dem Feld unten.'],
 choose:['Vælg mindst ét nummer.','Select at least one track.','Wähle mindestens einen Track.'],
 limit:['Du kan dele højst fem numre ad gangen.','You can share up to five tracks at a time.','Du kannst bis zu fünf Tracks auf einmal teilen.'],
 tooLong:['Del færre numre, så linket ikke bliver for langt.','Share fewer tracks so the link stays short enough.','Teile weniger Tracks, damit der Link nicht zu lang wird.'],
 tooLongText:['Teksten er for lang til en enkelt chatbesked. Vælg færre numre eller kopiér linket.','The text is too long for one chat message. Select fewer tracks or copy the link.','Der Text ist zu lang für eine Chatnachricht. Wähle weniger Tracks oder kopiere den Link.'],
 private:['Kun de valgte sangtitler og show-navne kommer med. Ingen quizresultater, profil eller private musikvalg.','Only the selected track titles and show names are included. No quiz results, profile or private picks.','Nur die ausgewählten Songtitel und Shownamen werden geteilt. Keine Quizergebnisse, Profile oder privaten Musikwahlen.'],
 discord:['Del i Discord','Share in Discord','In Discord teilen'],
 twitch:['Del i Twitch-chatten','Share in Twitch chat','Im Twitch-Chat teilen'],
 caption:['Mine musikvalg hos DJ FOLSOE:','My DJ FOLSOE music picks:','Meine Musikauswahl bei DJ FOLSOE:'],
 incoming:['Musikvalg fra fællesskabet','Music picks from the community','Musikauswahl aus der Community'],
 incomingNote:['Denne samling er delt via et link af en besøgende. Den tæller ikke som stemmer og er ikke en officiel hitliste.','This collection was shared via a link by a visitor. It does not count as votes and is not an official chart.','Diese Sammlung wurde über einen Link von einem Besucher geteilt. Sie zählt nicht als Abstimmung und ist keine offizielle Hitliste.'],
 incomingAction:['Se din egen musikboks','Explore your own music box','Zu deiner eigenen Musikbox'],
 sharedText:['Musikvalg fra DJ FOLSOE-fællesskabet:','Music picks from the DJ FOLSOE community:','Musikauswahl aus der DJ FOLSOE-Community:'],
 invalid:['Delingslinket indeholder ingen gyldige musikvalg.','The share link contains no valid music picks.','Der Freigabelink enthält keine gültige Musikauswahl.']
};
const S=k=>local(shareCopy[k]),shareLimit=5,sharePrefix='#djf-share=';
let selectedShare=new Set(),shareScrolled=false;
function validShareTrack(x){return x&&keys.includes(x.show)&&typeof x.track==='string'&&x.track.trim().length>0&&x.track.length<=100&&!/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(x.track);}
function shareTracks(){return musicBox.filter(x=>selectedShare.has(itemId(x.show,x.track))).slice(0,shareLimit).map(x=>({show:x.show,track:x.track}));}
function makeShareURL(tracks){if(!Array.isArray(tracks)||!tracks.length||tracks.length>shareLimit||!tracks.every(validShareTrack))return '';try{const hash=sharePrefix+encodeURIComponent(JSON.stringify({v:1,tracks:tracks.map(x=>({show:x.show,track:x.track}))}));return hash.length<=3500?'https://folsoetv.dk/?lang='+langs[language()]+hash:'';}catch{return '';}}
function readShare(hash=location.hash){if(!hash.startsWith(sharePrefix))return null;if(hash.length>3500)return [];try{const payload=JSON.parse(decodeURIComponent(hash.slice(sharePrefix.length)));if(payload.v!==1||!Array.isArray(payload.tracks)||!payload.tracks.length||payload.tracks.length>shareLimit||!payload.tracks.every(validShareTrack))return [];const seen=new Set();return payload.tracks.filter(x=>{const id=itemId(x.show,x.track);if(seen.has(id))return false;seen.add(id);return true;}).map(x=>({show:x.show,track:x.track}));}catch{return [];}}
function shareText(tracks,caption){const text=caption+' '+tracks.map(x=>x.track).join(' · ');return text.length<=440?text:'';}
function shareCopyValue(value,status,field){field.value=value;field.hidden=false;field.setAttribute('aria-label',S('manual'));const ok=()=>{status.textContent=S('copied');field.hidden=true;},fail=()=>{status.textContent=S('manual');field.hidden=false;field.focus();field.select();};try{if(navigator.clipboard?.writeText){Promise.resolve(navigator.clipboard.writeText(value)).then(ok,fail);}else fail();}catch{fail();}}
function shareControls(){
 const panel=el('div','ce-share-controls'),title=el('h4','ce-box-label',S('title')),count=el('strong','ce-share-count'),head=el('div','ce-share-head');head.append(title,count);
 const desc=el('p','ce-muted',S('help')),buttonWrap=el('div','ce-share-actions'),btnLink=el('button','ce-share-button',S('copyLink')),btnText=el('button','ce-share-button',S('copyText')),status=el('p','ce-share-status'),field=el('textarea','ce-share-field');
 status.setAttribute('role','status');field.readOnly=true;field.hidden=true;field.rows=3;btnLink.type=btnText.type='button';
 const actions=el('div','ce-share-dest');actions.append(link(S('twitch'),'https://www.twitch.tv/djfolsoe/chat','ce-box-spotify'),link(S('discord'),'https://folsoetv.dk/discord/','ce-box-spotify'));
 function paint(){const countNow=shareTracks().length;count.textContent=countNow+' / '+shareLimit+' '+S('selected');btnLink.disabled=btnText.disabled=!countNow;field.hidden=true;status.textContent='';}
 btnLink.onclick=()=>{const tracks=shareTracks(),value=makeShareURL(tracks);if(!tracks.length){status.textContent=S('choose');return;}if(!value){status.textContent=S('tooLong');return;}shareCopyValue(value,status,field);};
 btnText.onclick=()=>{const tracks=shareTracks();if(!tracks.length){status.textContent=S('choose');return;}const value=shareText(tracks,S('caption'));if(!value){status.textContent=S('tooLongText');return;}shareCopyValue(value,status,field);};
 buttonWrap.append(btnLink,btnText);panel.append(head,desc,buttonWrap,actions,status,field,el('p','ce-muted ce-share-private',S('private')));return {panel,paint,status};
}
function incomingShare(){
 const tracks=readShare();if(tracks===null)return null;const p=el('section','ce-shared-musicbox');p.id='djf-shared-musicbox';p.append(el('h3','ce-subtitle',S('incoming')));
 if(!tracks.length){p.append(el('p','ce-muted',S('invalid')));return p;}
 p.append(el('p','ce-muted',S('incomingNote')));const list=el('div','ce-box-list');
 for(const x of tracks){const row=el('div','ce-box-row ce-box-favourite');row.style.setProperty('--tracktone',meta[x.show][0]);const data=el('div','ce-box-trackdata');data.append(el('strong','ce-box-track',x.track),el('span','ce-box-show',names[x.show]));row.append(data,link(B('search'),'https://open.spotify.com/search/'+encodeURIComponent(x.track),'ce-box-spotify'));list.append(row);}
 const actions=el('div','ce-share-actions'),btn=el('button','ce-share-button',S('copyText')),field=el('textarea','ce-share-field'),status=el('p','ce-share-status');status.setAttribute('role','status');field.readOnly=true;field.hidden=true;field.rows=3;btn.type='button';btn.onclick=()=>{const value=shareText(tracks,S('sharedText'));if(!value){status.textContent=S('tooLongText');return;}shareCopyValue(value,status,field);};const copyLink=el('button','ce-share-button',S('copyLink'));copyLink.type='button';copyLink.onclick=()=>{const value=makeShareURL(tracks);if(value)shareCopyValue(value,status,field);else status.textContent=S('tooLong');};actions.append(btn,copyLink,link(S('twitch'),'https://www.twitch.tv/djfolsoe/chat','ce-box-spotify'),link(S('discord'),'https://folsoetv.dk/discord/','ce-box-spotify'));if(E.today())actions.append(link(S('incomingAction'),'#djf-musicbox','ce-box-spotify'));
 p.append(list,actions,status,field);return p;
}
function scrollShare(){if(shareScrolled||!readShare()?.length)return;const found=document.getElementById('djf-shared-musicbox');if(found){shareScrolled=true;requestAnimationFrame(()=>found.scrollIntoView({block:'start',behavior:'auto'}));}}

const wallCopy={
 title:['Fællesskabets musikvæg','Community music wall','Musikwand der Community'],
 intro:['Her samler vi de musikvalg, seerne deler med os. Et nummer, et minde eller en ny opdagelse – godkendt af redaktionen.','Here we collect the music picks viewers share with us. A track, a memory or a discovery – approved by the music desk.','Hier sammeln wir Musikempfehlungen aus der Community: ein Track, eine Erinnerung oder eine Entdeckung – von der Redaktion freigegeben.'],
 introEmpty:['Musikvæggen er klar til de første godkendte bidrag. Hvilket nummer vil du dele?','The music wall is ready for its first approved picks. Which track would you share?','Die Musikwand wartet auf die ersten freigegebenen Beiträge. Welchen Track möchtest du teilen?'],
 unavailable:['Musikvæggen kunne ikke hentes lige nu. Du kan stadig kopiere et forslag.','The music wall could not be loaded just now. You can still copy a suggestion.','Die Musikwand konnte gerade nicht geladen werden. Du kannst trotzdem einen Vorschlag kopieren.'],
 contribution:['Foreslå et nummer','Suggest a track','Schlage einen Track vor'],
 how:['Vælg show og skriv kunstner – titel. Kopiér kommandoen til Twitch-chatten, eller del et link til din musikboks i Discord. Redaktionen gennemgår forslagene før udgivelse.','Choose a show and enter artist – title. Copy the command into Twitch chat, or share a music box link in Discord. The music desk reviews suggestions before publication.','Wähle eine Show und gib Künstler – Titel ein. Kopiere den Befehl in den Twitch-Chat oder teile einen Musikbox-Link in Discord. Die Redaktion prüft die Vorschläge vor der Veröffentlichung.'],
 show:['Show','Show','Show'],
 track:['Kunstner – titel','Artist – title','Künstler – Titel'],
 copy:['Kopiér forslag til chat','Copy suggestion for chat','Vorschlag für den Chat kopieren'],
 nominate:['Foreslå til musikvæggen','Suggest for the music wall','Für die Musikwand vorschlagen'],
 invalid:['Skriv et musiknummer på 3–100 tegn uden links.','Enter a track title of 3–100 characters without links.','Gib einen Track mit 3–100 Zeichen ohne Links ein.'],
 approval:['Kopiér og send selv i chatten. Det er et forslag – ikke en stemme eller en garanteret offentliggørelse. Navnet på afsenderen vises ikke på musikvæggen.','Copy and send it yourself in chat. It is a suggestion, not a vote or a guarantee of publication. The contributor’s name is not displayed on the wall.','Kopiere den Vorschlag und sende ihn selbst im Chat. Er ist keine Stimme und keine Veröffentlichungsgarantie. Der Name des Absenders erscheint nicht auf der Musikwand.'],
 confirmed:['Godkendt','Approved','Freigegeben'],
 count:['godkendte musikvalg','approved music picks','freigegebene Musikauswahlen'],
 noFilter:['Ingen godkendte musikvalg fra dette show endnu.','No approved picks for this show yet.','Noch keine freigegebenen Musikauswahlen aus dieser Show.'],
 twitch:['Fra Twitch-chatten','From Twitch chat','Aus dem Twitch-Chat'],
 link:['Delt musikboks','Shared music box','Geteilte Musikbox'],
 more:['Vis flere musikvalg','Show more picks','Weitere Musikauswahlen anzeigen'],
 less:['Vis færre','Show fewer','Weniger anzeigen'],
 tip:['Ingen stemmer registreres her. Seernes hitliste er en separat Twitch-afstemning.','No votes are counted here. The listeners’ chart is a separate Twitch poll.','Hier werden keine Stimmen gezählt. Die Community-Hitliste ist eine eigene Twitch-Abstimmung.'],
 updated:['Senest udgivet','Last published','Zuletzt veröffentlicht'],
 tab:['Musikvæg','Music wall','Musikwand'],
 action:['Se musikvæggen','Explore the music wall','Zur Musikwand']
};
const M=k=>local(wallCopy[k]);
let wallFilter='all',wallExpanded=false,wallDraft='',wallShow=null;
const wallCommand=(show,track)=>['!musikvaeg','!musicwall','!musikwand'][language()]+' '+show+' | '+track;
function wallNominate(show,track,status,field){track=track.trim();if(!keys.includes(show)||!E.wallTrack(track)){status.textContent=M('invalid');return;}shareCopyValue(wallCommand(show,track),status,field);}
function musicWall(){
 const panel=el('section','ce-wall');panel.id='djf-musicwall';
 const head=el('div','ce-wall-heading');head.append(el('h3','ce-subtitle',M('title')),el('p','ce-muted',M('intro')));
 const upper=el('div','ce-wall-top'),status=el('strong','ce-wall-count'),stamp=el('span','ce-muted');upper.append(status,stamp);
 const filters=el('div','ce-wall-filters'),grid=el('div','ce-wall-grid'),more=el('div','ce-wall-more');
 function paint(){const data=E.getWall(),all=E.wallRows('all'),rows=E.wallRows(wallFilter);status.textContent=data?all.length+' '+M('count'):M('unavailable');stamp.textContent=data?M('updated')+' · '+dateText(E.day(Date.parse(data.publishedAt))):'';
  filters.replaceChildren();for(const key of ['all',...keys]){const b=el('button','ce-wall-filter',key==='all'?B('all'):names[key]);b.type='button';b.setAttribute('aria-pressed',String(wallFilter===key));b.onclick=()=>{wallFilter=key;wallExpanded=false;paint();filters.querySelector('button[aria-pressed="true"]')?.focus();};filters.append(b);}
  grid.replaceChildren();more.replaceChildren();if(!rows.length){grid.append(el('p','ce-wall-empty',data?(all.length?M('noFilter'):M('introEmpty')):M('unavailable')));return;}
  for(const x of rows.slice(0,wallExpanded?48:8)){const row=el('article','ce-wall-card');row.style.setProperty('--tone',meta[x.show][0]);const a=el('div','ce-wall-card-brand');a.append(image(x.show),el('span','ce-wall-show',names[x.show]));const info=el('div','ce-wall-card-copy');info.append(el('h4','',x.track),el('p','ce-muted',M(x.source==='twitch-chat'?'twitch':'link')+' · '+M('confirmed')+' '+dateText(E.day(Date.parse(x.approvedAt)))),link(B('search'),'https://open.spotify.com/search/'+encodeURIComponent(x.track),'ce-box-spotify'));row.append(a,info);grid.append(row);}
  if(rows.length>8){const b=el('button','ce-wall-filter',M(wallExpanded?'less':'more'));b.type='button';b.setAttribute('aria-expanded',String(wallExpanded));b.onclick=()=>{wallExpanded=!wallExpanded;paint();more.querySelector('button')?.focus();};more.append(b);}
 }
 const form=el('div','ce-wall-submit'),formTitle=el('h4','',M('contribution')),instructions=el('p','ce-muted',M('how')),fields=el('div','ce-wall-fields');
 const showLabel=el('label','ce-wall-field-label',M('show')),showSelect=el('select','ce-wall-select');for(const key of keys){const opt=el('option','',names[key]);opt.value=key;showSelect.append(opt);}showSelect.value=wallShow||selected;showSelect.onchange=()=>{wallShow=showSelect.value};showLabel.append(showSelect);
 const nameLabel=el('label','ce-wall-field-label',M('track')),input=el('input','ce-wall-input');input.type='text';input.maxLength=100;input.placeholder=M('track');input.value=wallDraft;input.oninput=()=>{wallDraft=input.value};nameLabel.append(input);
 const btn=el('button','ce-wall-submit-btn',M('copy')),feedback=el('p','ce-share-status'),field=el('textarea','ce-share-field');btn.type='button';feedback.setAttribute('role','status');field.hidden=true;field.readOnly=true;field.rows=2;btn.onclick=()=>wallNominate(showSelect.value,input.value,feedback,field);
 fields.append(showLabel,nameLabel,btn);
 const destinations=el('div','ce-share-dest');destinations.append(link(S('twitch'),'https://www.twitch.tv/djfolsoe/chat','ce-box-spotify'),link(S('discord'),'https://folsoetv.dk/discord/','ce-box-spotify'));
 form.append(formTitle,instructions,fields,feedback,field,destinations,el('p','ce-muted ce-share-private',M('approval')));
 panel.append(head,upper,filters,grid,more,form,el('p','ce-muted ce-share-private',M('tip')));paint();return panel;
}

function musicBoxPanel(s,d){
 const panel=el('section','ce-musicbox');panel.id='djf-musicbox';panel.style.setProperty('--tone',meta[selected][0]);
 const head=el('div','ce-musicbox-heading');head.append(el('h3','ce-subtitle',B('box')),el('p','ce-muted',B('boxIntro')));
 const title=el('h4','ce-box-label',B('fromShow')+' · '+s.name),suggestions=el('div','ce-box-suggestions');
 const status=el('p','ce-box-status');status.setAttribute('role','status');status.textContent=musicNotice;const wallField=el('textarea','ce-share-field');wallField.readOnly=true;wallField.hidden=true;wallField.rows=2;
 const saved=el('div','ce-box-saved'),filters=el('div','ce-box-filters'),count=el('strong','ce-box-count'),savedHead=el('div','ce-box-savedhead');savedHead.append(el('h4','ce-box-label',B('collection')),count);
 const list=el('div','ce-box-list'),sharing=shareControls();
 function updateStatus(text,ok){musicNotice=text+(ok?'':' · '+B('blocked'));status.textContent=musicNotice;}
 function paint(){
  suggestions.replaceChildren();
  for(const name of s.recommendations){const id=itemId(selected,name),row=el('div','ce-box-row'),track=el('strong','ce-box-track',name),actions=el('div','ce-box-actions'),exists=musicBox.some(t=>itemId(t.show,t.track)===id),button=el('button','ce-box-save',B(exists?'saved':'save'));button.type='button';button.setAttribute('aria-pressed',String(exists));button.setAttribute('aria-label',B(exists?'remove':'save')+' · '+name);
   button.onclick=()=>{const at=musicBox.findIndex(t=>itemId(t.show,t.track)===id);if(at>=0){musicBox.splice(at,1);updateStatus(B('removed')+' '+name,saveLocal(musicKey,musicBox));}
   else{if(musicBox.length>=60){updateStatus(B('full'),true);return;}musicBox.unshift({show:selected,track:name,date:d.date});updateStatus(B('added')+' '+name,saveLocal(musicKey,musicBox));}paint();suggestions.querySelectorAll('button')[s.recommendations.indexOf(name)]?.focus();};
   actions.append(link(B('search'),'https://open.spotify.com/search/'+encodeURIComponent(name),'ce-box-spotify'),button);row.append(track,actions);suggestions.append(row);
  }
  count.textContent=musicBox.length+' '+B('count');filters.replaceChildren();selectedShare=new Set([...selectedShare].filter(id=>musicBox.some(t=>itemId(t.show,t.track)===id)));sharing.paint();
  for(const key of ['all',...keys]){const b=el('button','ce-box-filter',key==='all'?B('all'):names[key]);b.type='button';b.setAttribute('aria-pressed',String(boxFilter===key));b.onclick=()=>{boxFilter=key;paint();filters.querySelector('button[aria-pressed="true"]')?.focus();};filters.append(b);}
  list.replaceChildren();const tracks=musicBox.filter(x=>boxFilter==='all'||x.show===boxFilter);
  if(!tracks.length){list.append(el('p','ce-box-empty',B(musicBox.length?'noMatch':'empty')));return}
  for(const x of tracks){const row=el('div','ce-box-row ce-box-favourite');row.style.setProperty('--tracktone',meta[x.show][0]);const data=el('div','ce-box-trackdata');data.append(el('strong','ce-box-track',x.track),el('span','ce-box-show',names[x.show]+' · '+dateText(x.date)));
   const actions=el('div','ce-box-actions'),remove=el('button','ce-box-remove',B('remove'));remove.type='button';remove.setAttribute('aria-label',B('remove')+' · '+x.track);
   remove.onclick=()=>{musicBox=musicBox.filter(t=>itemId(t.show,t.track)!==itemId(x.show,x.track));updateStatus(B('removed')+' '+x.track,saveLocal(musicKey,musicBox));paint();filters.querySelector('button[aria-pressed="true"]')?.focus();};
   const id=itemId(x.show,x.track),share=el('button','ce-box-share-pick',S(selectedShare.has(id)?'picked':'pick'));share.type='button';share.setAttribute('aria-pressed',String(selectedShare.has(id)));share.setAttribute('aria-label',S('pick')+' · '+x.track);
   share.onclick=()=>{if(selectedShare.has(id))selectedShare.delete(id);else{if(selectedShare.size>=shareLimit){sharing.status.textContent=S('limit');return;}selectedShare.add(id);}sharing.paint();share.textContent=S(selectedShare.has(id)?'picked':'pick');share.setAttribute('aria-pressed',String(selectedShare.has(id)));};const nominate=el('button','ce-box-nominate',M('nominate'));nominate.type='button';nominate.setAttribute('aria-label',M('nominate')+' · '+x.track);nominate.onclick=()=>wallNominate(x.show,x.track,status,wallField);actions.append(link(B('search'),'https://open.spotify.com/search/'+encodeURIComponent(x.track),'ce-box-spotify'),share,nominate,remove);row.append(data,actions);list.append(row);}
 }
 saved.append(savedHead,filters,list);panel.append(head,title,suggestions,saved,sharing.panel,status,wallField,el('p','ce-muted ce-box-local',B('local')));paint();return panel;
}

const loungeCopy={
 title:['DJ FOLSOE Live Lounge','DJ FOLSOE Live Lounge','DJ FOLSOE Live Lounge'],
 intro:['Her starter stemningen, også før vi går live. Vælg dit show, tjek ind i Twitch-chatten under udsendelsen, og tag musikoplevelsen med videre.','The atmosphere starts here, even before we go live. Choose your show, check in via Twitch chat during the broadcast and keep the music going.','Hier beginnt die Stimmung, noch bevor wir live gehen. Wähle deine Show, checke während der Sendung im Twitch-Chat ein und nimm die Musik mit.'],
 check:['Tjek ind under showet','Check in during the show','Während der Show einchecken'],
 choose:['Vælg en stemning','Choose your mood','Wähle deine Stimmung'],
 info:['Kopiér din kommando og send den selv i Twitch-chatten, når dit show er live. Ét aktivt check-in pr. seer. Studie-TV viser kun de faktiske check-ins fra den aktuelle udsendelse.','Copy your command and send it yourself in Twitch chat when your show is live. One active check-in per viewer. Studio TV shows only actual check-ins from the current broadcast.','Kopiere deinen Befehl und sende ihn selbst im Twitch-Chat, wenn deine Show live ist. Ein aktiver Check-in pro Person. Im Studio-TV erscheinen nur tatsächliche Check-ins der laufenden Sendung.'],
 noVote:['Dette er en stemningshilsen, ikke en stemme til hitlisten.','This is a mood check-in, not a chart vote.','Das ist eine Stimmungsbegrüßung, keine Hitlistenstimme.'],
 copied:['Kommandoen er kopieret – indsæt den i chatten.','Command copied – paste it into chat.','Befehl kopiert – füge ihn im Chat ein.'],
 withdraw:['Fjern dit check-in:','Remove your check-in:','Entferne deinen Check-in:'],
 joke:['Folsøe-humor · redaktionens glimt','Folsoe humour · a little editorial wink','Folsoe-Humor · ein Augenzwinkern der Redaktion'],
 magazine:['Læs musikmagasinet','Read the music magazine','Zum Musikmagazin'],
 chat:['Åbn Twitch-chatten','Open Twitch chat','Twitch-Chat öffnen'],
 community:['Videre til Discord','Carry on in Discord','Weiter in Discord'],
 wall:['Fællesskabets musikvæg','Community music wall','Musikwand der Community']
};
const Q=k=>local(loungeCopy[k]);
function loungePanel(){
 const x=E.lounge(selected);if(!x)return null;
 const panel=el('section','ce-lounge');panel.id='djf-live-lounge';panel.style.setProperty('--tone',meta[selected][0]);panel.setAttribute('aria-label',Q('title'));
 const head=el('div','ce-lounge-head');head.append(el('h3','ce-lounge-title',Q('title')),el('p','',Q('intro')));
 const tabs=el('div','ce-lounge-tabs');
 keys.forEach(key=>{const b=el('button','ce-lounge-tab',names[key]);b.type='button';b.style.setProperty('--tab-tone',meta[key][0]);b.setAttribute('aria-pressed',String(selected===key));b.onclick=()=>{selected=key;rememberShow(key);render(true);root.querySelector('.ce-lounge-tab[aria-pressed="true"]')?.focus()};tabs.append(b)});
 const stage=el('div','ce-lounge-stage'),main=el('div','ce-lounge-main'),side=el('aside','ce-lounge-side');
 main.append(el('p','ce-eyebrow',names[selected]+' · '+Q('check')),el('h4','ce-lounge-question',local(x.title)),el('p','ce-muted',Q('choose')));
 const choices=el('div','ce-lounge-choices'),status=el('p','ce-share-status'),field=el('textarea','ce-share-field');status.setAttribute('role','status');field.readOnly=true;field.hidden=true;field.rows=2;
 x.options.forEach((v,i)=>{const b=el('button','ce-lounge-choice');b.type='button';b.append(el('span','ce-lounge-letter','ABC'[i]),el('strong','',local(v)),el('code','',x.commands[i]));b.onclick=()=>shareCopyValue(x.commands[i],status,field);choices.append(b)});
 main.append(choices,el('p','ce-lounge-note',Q('info')),el('p','ce-muted',Q('noVote')),el('p','ce-muted',Q('withdraw')+' !loungeremove'),status,field);
 const art=el('div','ce-lounge-art');art.append(image(selected));
 const humour=el('div','ce-lounge-joke');humour.append(el('p','ce-eyebrow',Q('joke')),el('p','',local(x.joke)));side.append(art,humour);
 stage.append(main,side);
 const actions=el('div','ce-lounge-links');actions.append(link(Q('chat'),'https://www.twitch.tv/djfolsoe/chat','ce-btn'),link(Q('magazine'),'#djf-musikmagasin','ce-link'),link(Q('wall'),'#djf-musicwall','ce-link'),link(Q('community'),'https://folsoetv.dk/discord/','ce-link'));
 panel.append(head,tabs,stage,actions);return panel;
}
const magazineCopy={
 title:['Bag om musikken','Behind the music','Hinter der Musik'],
 intro:['Ægte historier fra pladestudiet, dansegulvet og musik-TV. Vi går efter de overraskende detaljer, der får dig til at høre et nummer med nye ører. Alle historier har en kilde.','Real stories from recording studios, dance floors and music television. Discover the surprising details that make you hear a record differently. Every story links to a source.','Wahre Geschichten aus Tonstudios, von Tanzflächen und aus dem Musikfernsehen. Entdecke überraschende Details, durch die du Musik mit anderen Ohren hörst. Jede Geschichte hat eine Quelle.'],
 all:['Alle shows','All shows','Alle Shows'],
 today:['Dagens udvalgte historie','Today’s featured story','Die heutige Lesempfehlung'],
 stories:['historier','stories','Geschichten'],
 read:['Læs hele historien','Read the full story','Ganze Geschichte lesen'],
 source:['Kilde','Source','Quelle'],
 share:['Del historien','Share the story','Geschichte teilen'],
 listen:['Find nummeret på Spotify','Find the music on Spotify','Musik auf Spotify finden'],
 joke:['Folsøe-humor · ikke musikhistorie','Folsoe humour · not music history','Folsoe-Humor · keine Musikgeschichte'],
 updated:['Redaktionen opdateret','Music desk updated','Redaktion aktualisiert'],
 wait:['Musikmagasinet er på vej. Prøv igen om lidt.','The music magazine is on its way. Please try again shortly.','Das Musikmagazin wird geladen. Versuche es gleich noch einmal.'],
 none:['Der er ingen historier i dette udvalg endnu.','There are no stories in this selection yet.','In dieser Auswahl gibt es noch keine Geschichten.'],
 back:['Til Live Lounge','Back to Live Lounge','Zur Live Lounge']
};
const G=k=>local(magazineCopy[k]);let magFilter='all',magOpen=new Set(),magScrolled=false;
function magazineTarget(){const m=/^#magazine-([-a-z0-9]{2,64})$/.exec(location.hash);return m?.[1]||'';}
function magazinePanel(){
 const panel=el('section','ce-magazine');panel.id='djf-musikmagasin';
 const head=el('div','ce-magazine-head');head.append(el('h3','ce-magazine-title',G('title')),el('p','',G('intro')));
 const data=E.getMagazine();if(!data){panel.append(head,el('p','ce-muted',G('wait')));return panel;}
 if(!magScrolled&&magazineTarget())magOpen.add(magazineTarget());const featured=E.magazineStory(selected),featuredBox=el('div','ce-magazine-feature');
 if(featured){featuredBox.style.setProperty('--mag-tone',meta[featured.show][0]);const a=el('div','ce-magazine-feature-main'),art=el('div','ce-magazine-feature-art');art.append(image(featured.show));a.append(el('p','ce-eyebrow',G('today')+' · '+names[featured.show]),el('h4','',local(featured.title)),el('p','',local(featured.lead)),link(G('read'),'#magazine-'+featured.id,'ce-btn'));featuredBox.append(a,art);}
 const bar=el('div','ce-magazine-bar'),filters=el('div','ce-magazine-filters'),count=el('strong','ce-magazine-count');
 const grid=el('div','ce-magazine-grid');
 function paint(){
  const rows=E.magazineRows(magFilter);count.textContent=rows.length+' '+G('stories');filters.replaceChildren();
  for(const key of ['all',...keys]){const b=el('button','ce-magazine-filter',key==='all'?G('all'):names[key]);b.type='button';b.setAttribute('aria-pressed',String(magFilter===key));b.onclick=()=>{magFilter=key;paint();filters.querySelector('[aria-pressed="true"]')?.focus()};filters.append(b);}
  grid.replaceChildren();
  for(const x of rows){
   const item=el('article','ce-magazine-card');item.id='magazine-'+x.id;item.style.setProperty('--mag-tone',meta[x.show][0]);
   const top=el('p','ce-magazine-kicker',names[x.show]+' · '+x.year),title=el('h4','',local(x.title)),lead=el('p','ce-magazine-lead',local(x.lead));
   const details=el('details','ce-magazine-details'),summary=el('summary','',G('read'));details.open=magOpen.has(x.id);details.ontoggle=()=>{if(details.open)magOpen.add(x.id);else magOpen.delete(x.id)};
   const full=el('div','ce-magazine-body');full.append(el('p','',local(x.body)));
   const joke=el('aside','ce-magazine-joke');joke.append(el('strong','',G('joke')),el('p','',local(x.joke)));full.append(joke);
   const actions=el('div','ce-magazine-actions'),share=el('button','ce-magazine-share',G('share')),status=el('p','ce-share-status'),field=el('textarea','ce-share-field');share.type='button';field.readOnly=true;field.hidden=true;field.rows=2;status.setAttribute('role','status');
   share.onclick=()=>shareCopyValue('https://folsoetv.dk/?lang='+langs[language()]+'#magazine-'+x.id,status,field);
   actions.append(link(G('source')+' · '+x.source.name,x.source.url,'ce-link'),share);
   full.append(actions,status,field);details.append(summary,full);
   item.append(top,title,lead,details);grid.append(item);
  }
  if(!rows.length)grid.append(el('p','ce-muted',G('none')));
 }
 bar.append(filters,count);panel.append(head,featuredBox,bar,grid,el('p','ce-muted',G('updated')+' · '+dateText(E.day(Date.parse(data.updatedAt)))));paint();return panel;
}
function scrollMagazine(){
 const id=magazineTarget();if(!id||magScrolled)return;const node=document.getElementById('magazine-'+id);if(!node)return;const details=node.querySelector('details');if(details)details.open=true;magOpen.add(id);magScrolled=true;requestAnimationFrame(()=>node.scrollIntoView({block:'start',behavior:'auto'}));
}

function render(force=false){
 document.querySelectorAll('[data-editorial-jump]').forEach(a=>a.textContent=['Dagens historie & quiz','Daily story & quiz','Tagesgeschichte & Quiz'][language()]);
 const l=language(),d=E.today(),feed=E.get(),id=[feed?.edition,d?.date,l,selected,answers.get(d?.date),E.getWall()?.publishedAt,E.getMagazine()?.updatedAt,E.day()].join(':');if(!force&&id===painted)return;painted=id;musicNotice='';listenNotice='';
 const header=el('header','ce-head');header.append(el('p','ce-eyebrow',tr('desk')),el('h2','',tr('heading')),el('p','ce-intro',tr('intro')));header.querySelector('h2').id='redaktionen-title';
 const shared=incomingShare();if(!feed||!d){const p=el('p','ce-loading',tr('loading'));root.replaceChildren(header,...(shared?[shared]:[]),loungePanel(),magazinePanel(),musicWall(),p);scrollShare();scrollMagazine();return}
 const studioPanel=studio(d),dayGrid=el('div','ce-day-grid'),story=card('ce-story',tr('story')),storyArt=el('div','ce-story-art');story.id='djf-daily-story';
 storyArt.style.setProperty('--tone',meta[d.show][0]);storyArt.append(image(d.show),el('span','ce-date',dateText(d.date)));
 story.append(storyArt,el('h4','ce-article-title',local(d.headline)),el('p','ce-lead',local(d.lead)),el('p','ce-body',local(d.body)),link(tr('source')+' · '+d.source.name,d.source.url));
 const quiz=card('ce-quiz',tr('quiz'));quiz.id='djf-daily-quiz';if(!answers.has(d.date)&&Object.hasOwn(quizLog,d.date)&&!practiceDays.has(d.date))answers.set(d.date,quizLog[d.date].choice);quiz.append(el('h4','ce-question',local(d.quiz.question)),el('p','ce-muted',tr('choose')));
 const opts=el('div','ce-answers');const answer=answers.get(d.date);d.quiz.options.forEach((v,i)=>{const b=el('button','ce-answer');b.type='button';b.append(el('span','ce-letter','ABC'[i]),el('span','',local(v)));if(answer!==undefined){b.disabled=true;b.dataset.result=String(i===d.quiz.answer?'correct':i===answer?'wrong':'neutral');}b.addEventListener('click',()=>{answers.set(d.date,i);remember(d,i);render(true);root.querySelector('.ce-feedback')?.focus();});opts.append(b);});quiz.append(opts);
 if(answer!==undefined){const result=el('div','ce-feedback',answer===d.quiz.answer?tr('correct'):tr('wrong')+' '+local(d.quiz.options[d.quiz.answer]));result.setAttribute('role','status');result.tabIndex=-1;const reset=el('button','ce-reset',tr('again'));reset.type='button';reset.onclick=()=>{answers.delete(d.date);practiceDays.add(d.date);render(true);root.querySelector('.ce-answer')?.focus()};quiz.append(result,reset)}quiz.append(musicPass(d));
 const discuss=el('aside','ce-discuss');discuss.append(el('p','ce-eyebrow',tr('topic')),el('h3','',local(d.topic)),link(tr('chat'),'https://www.twitch.tv/djfolsoe/chat','ce-btn'));dayGrid.append(story,quiz,discuss);
 const showArea=el('section','ce-show-area');showArea.append(el('h3','ce-subtitle',tr('shows')));const tabs=el('div','ce-tabs');
 keys.forEach(key=>{const b=el('button','ce-show-tab');b.type='button';b.setAttribute('aria-pressed',String(selected===key));b.style.setProperty('--tone',meta[key][0]);b.append(image(key),el('span','',names[key]));b.onclick=()=>{selected=key;rememberShow(key);render(true);root.querySelector('.ce-show-tab[aria-pressed="true"]')?.focus()};tabs.append(b);});
 const s=E.show(selected),panel=el('div','ce-show-detail');panel.style.setProperty('--tone',meta[selected][0]);const a=el('div','ce-show-copy');a.append(el('p','ce-eyebrow',s.name),el('h4','',local(s.feature)),el('p','',local(s.short)),el('strong','ce-prompt',tr('showTopic')+' · '+local(s.topic)),link(tr('showLink'),meta[selected][1]+'?lang='+langs[l],'ce-btn'));
 const recommendations=el('div','ce-picks');recommendations.append(el('h4','',tr('recommend')));const ul=el('ul');s.recommendations.forEach(n=>ul.append(el('li','',n)));recommendations.append(ul);
 panel.append(a,recommendations);showArea.append(tabs,panel);const chat=chatStudio(s);if(chat)showArea.append(chat);const backstage=backstagePanel(s,d);if(backstage)showArea.append(backstage);showArea.append(musicBoxPanel(s,d));
 const lower=el('div','ce-lower'),chart=card('ce-chart',tr('chart'));chart.append(el('p','ce-muted',s.name));const results=feed.viewerResults.filter(r=>r.show===selected).sort((a,b)=>Date.parse(b.verifiedAt)-Date.parse(a.verifiedAt));const r=results[0];
 if(r){const list=el('ol','ce-chart-list');const items=r.options.map((title,i)=>({title,n:r.counts[i]})).filter(x=>x.n>0).sort((a,b)=>b.n-a.n);for(let i=0;i<items.length;i++){const x=items[i],rank=items.findIndex(v=>v.n===x.n)+1;const li=el('li');li.append(el('strong','',String(rank)),el('span','',x.title),el('span','ce-n',x.n+' '+tr('votes')));list.append(li)}chart.append(list,el('p','ce-muted',tr('published')+' · '+dateText(r.date)))}else chart.append(el('p','ce-empty',tr('chartEmpty')));
 chart.append(el('p','ce-muted',tr('chartNote')),link(tr('chat'),'https://www.twitch.tv/djfolsoe/chat'));
 const radar=card('ce-radar',tr('radar')),radarActions=el('div','ce-radar-links');radarActions.append(link(tr('directory'),'https://www.twitch.tv/directory/category/djs'),link(tr('radarSource'),'https://twitchtracker.com/channels/ranking/danish','ce-source-link'));radar.append(el('p','ce-muted',tr('radarText')),el('div','ce-radar-summary'),el('div','ce-radar-list'),el('div','ce-radar-more'),radarActions);
 lower.append(chart,radar);const past=archive(feed,d);root.replaceChildren(header,...(shared?[shared]:[]),loungePanel(),magazinePanel(),studioPanel,dayGrid,showArea,musicWall(),...(past?[past]:[]),lower);radarPaint='';renderRadar();paintStudio(true);scrollShare();scrollMagazine();
}
function renderRadar(){
 const dest=root.querySelector('.ce-radar-list'),summary=root.querySelector('.ce-radar-summary'),more=root.querySelector('.ce-radar-more');if(!dest||!summary||!more)return;
 const radar=window.DJF_STATION_RADAR,rows=radar?.rows?.()||[],stats=radar?.summary?.()||{total:rows.length,checked:rows.filter(r=>r.status!=='unknown').length,live:rows.filter(r=>r.status==='live').length};
 const sig=language()+JSON.stringify([rows,stats,radarExpanded]);if(sig===radarPaint)return;radarPaint=sig;
 const number=new Intl.NumberFormat(locale[language()]),live=el('strong','ce-live-count',stats.checked?number.format(stats.live)+' '+tr('liveCount'):tr('radarUnavailable'));
 if(stats.live>0)live.dataset.active='true';
 summary.replaceChildren(live,el('span','ce-radar-count',stats.total?number.format(stats.checked)+' / '+number.format(stats.total)+' '+tr('checked'):''));
 if(!rows.length){dest.replaceChildren(el('p','ce-muted',tr('radarEmpty')));more.replaceChildren();return;}
 const rank=r=>r.status==='live'?0:r.status==='offline'?1:2;
 const list=rows.slice().sort((a,b)=>rank(a)-rank(b)||a.name.localeCompare(b.name,locale[language()]));
 const visible=radarExpanded?list:list.slice(0,Math.max(10,stats.live));
 // Unconfirmed profiles remain clearly marked; only confirmed DJ sets are labelled live.
 dest.replaceChildren(...visible.map(row=>{const a=link(row.name,'https://www.twitch.tv/'+row.login,'ce-radar-row');a.dataset.state=row.status;
  const count=row.status==='live'&&Number.isSafeInteger(row.viewers)&&row.viewers>=0?' · '+number.format(row.viewers)+' '+tr('watching'):'';
  const status=el('span','ce-status',tr(row.status)+count);a.append(status);return a;
 }));
 more.replaceChildren();
 if(list.length>Math.max(10,stats.live)){const toggle=el('button','ce-radar-toggle',radarExpanded?tr('showLess'):tr('showAll')+' ('+list.length+')');toggle.type='button';toggle.setAttribute('aria-expanded',String(radarExpanded));toggle.onclick=()=>{radarExpanded=!radarExpanded;renderRadar();root.querySelector('.ce-radar-toggle')?.focus();};more.append(toggle);}
}
window.addEventListener('djf:radar-updated',renderRadar);
selected=storedShow()||selected;
window.addEventListener('djf:editorial2027',()=>render());
window.addEventListener('hashchange',e=>{if(location.hash.startsWith(sharePrefix)||new URL(e.oldURL).hash.startsWith(sharePrefix)){shareScrolled=false;render(true)}else if(magazineTarget()){magScrolled=false;magFilter='all';render(true);scrollMagazine()}});
new MutationObserver(()=>render()).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});render();
setInterval(()=>{if(!document.hidden){render();renderRadar()}},15000);
})();

