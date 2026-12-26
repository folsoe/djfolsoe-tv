(()=>{'use strict';
const E=window.DJF_EDITORIAL;if(!E)return;
const langs=['da','en','de'],query=new URL(location.href).searchParams,idx=Math.max(0,langs.indexOf(query.get('lang')||'da')),lang=langs[idx],$=id=>document.getElementById(id);
const words={
 title:['Musikvæggens redaktion','Music wall editorial desk','Redaktion der Musikwand'],
 back:['Til musikvæggen','Back to the music wall','Zur Musikwand'],
 intro:['Gennemgå de delte musikvalg, før de bliver offentlige. Værktøjet ændrer ikke hjemmesiden direkte.','Review shared music picks before they go public. This tool does not update the website directly.','Prüfe geteilte Musikauswahlen vor der Veröffentlichung. Dieses Werkzeug ändert die Website nicht direkt.'],
 currentTitle:['Allerede udgivet','Already published','Bereits veröffentlicht'],
 keepNote:['Fjern fluebenet for et nummer, hvis det skal fjernes fra næste offentliggjorte udgave.','Untick a track to remove it from the next published edition.','Entferne das Häkchen, wenn ein Track aus der nächsten veröffentlichten Ausgabe verschwinden soll.'],
 importTitle:['Indlæs forslag','Import suggestions','Vorschläge importieren'],
 importNote:['Indsæt et eller flere delingslinks, de præcise !musikvaeg-kommandoer fra Twitch-chatten, eller TV’ets JSON-indbakke. Kontroller altid, at bidragene er reelle.','Paste one or more share links, the exact !musicwall commands from Twitch chat, or the TV’s JSON inbox. Always verify that the submissions are genuine.','Füge einen oder mehrere Freigabelinks, die genauen !musikwand-Befehle aus dem Twitch-Chat oder den JSON-Posteingang des TVs ein. Überprüfe stets, ob die Beiträge echt sind.'],
 sourceLabel:['Links, kommandoer eller JSON','Links, commands or JSON','Links, Befehle oder JSON'],
 review:['Gennemgå forslag','Review suggestions','Vorschläge prüfen'],
 exportTitle:['Klargør offentlig udgave','Prepare the public edition','Öffentliche Ausgabe vorbereiten'],
 exportNote:['Vælg de forslag, du vil godkende, og bekræft kontrollen. Udkastet indeholder kun kunstner/titel, show, godkendelsesdato og kildetype. Send filen til din redaktør eller publicér den i det eksisterende GitHub-projekt som assets/data/music-wall-2027.json.','Select the suggestions to approve and confirm the review. The draft includes only artist/title, show, approval date and source type. Send it to your editor or publish it in the existing GitHub project as assets/data/music-wall-2027.json.','Wähle die freizugebenden Vorschläge und bestätige die Prüfung. Der Entwurf enthält nur Künstler/Titel, Show, Freigabedatum und Quellenart. Sende die Datei an deine Redaktion oder veröffentliche sie im bestehenden GitHub-Projekt als assets/data/music-wall-2027.json.'],
 confirmText:['Jeg har kontrolleret, at de valgte nye bidrag stammer fra reelle, delte musikvalg, og at indholdet må vises offentligt.','I have checked that the selected new submissions are genuine shared music picks and may be displayed publicly.','Ich habe geprüft, dass die ausgewählten neuen Beiträge echte geteilte Musikauswahlen sind und öffentlich angezeigt werden dürfen.'],
 download:['Hent udkast','Download draft','Entwurf herunterladen'],
 loading:['Indlæser den offentlige udgave…','Loading the public edition…','Öffentliche Ausgabe wird geladen…'],
 unavailable:['Den offentlige udgave er ikke indlæst. Eksport er låst for at undgå at overskrive tidligere bidrag.','The public edition has not loaded. Export is locked to avoid overwriting earlier picks.','Die öffentliche Ausgabe wurde nicht geladen. Der Export ist gesperrt, damit frühere Beiträge nicht überschrieben werden.'],
 empty:['Ingen godkendte bidrag endnu.','No approved picks yet.','Noch keine freigegebenen Beiträge.'],
 count:['bidrag i den offentlige udgave','picks in the public edition','Beiträge in der öffentlichen Ausgabe'],
 sourceTwitch:['Twitch-chat (kontrollér oprindelsen)','Twitch chat (verify the source)','Twitch-Chat (Quelle prüfen)'],
 sourceLink:['Delt musikboks (kontrollér oprindelsen)','Shared music box (verify the source)','Geteilte Musikbox (Quelle prüfen)'],
 parse:['Forslag indlæst. Markér kun de bidrag, du vil offentliggøre.','Suggestions imported. Select only the picks you wish to publish.','Vorschläge importiert. Markiere nur die Beiträge, die du veröffentlichen willst.'],
 none:['Ingen nye gyldige forslag. Dubletter eller ugyldige linjer er udeladt.','No new valid suggestions. Duplicates or invalid lines were omitted.','Keine neuen gültigen Vorschläge. Duplikate oder ungültige Zeilen wurden ausgelassen.'],
 rejected:['Ugyldige eller dublerede forslag udeladt:','Invalid or duplicate suggestions omitted:','Ungültige oder doppelte Vorschläge ausgelassen:'],
 tooLong:['Indsæt højst 50.000 tegn ad gangen.','Paste at most 50,000 characters at a time.','Füge höchstens 50.000 Zeichen auf einmal ein.'],
 max:['Der må højst være 48 offentliggjorte numre i alt. Fjern nogle, før du tilføjer flere.','At most 48 tracks can be published in total. Remove some before adding more.','Insgesamt dürfen höchstens 48 Tracks veröffentlicht werden. Entferne einige, bevor du weitere hinzufügst.'],
 invalid:['Udkastet er ugyldigt. Kontrollér valgene og prøv igen.','The draft is invalid. Check the selections and try again.','Der Entwurf ist ungültig. Prüfe die Auswahl und versuche es erneut.'],
 success:['Udkast hentet. Ingen ændringer er publiceret endnu.','Draft downloaded. Nothing has been published yet.','Entwurf heruntergeladen. Es wurden noch keine Änderungen veröffentlicht.']
};
const L=k=>words[k][idx],names={trance:'Trance Tuesday',eurodance:'Classic Dance #90 #00',weekend:'Weekend',retro:'Retro Hits'};
document.documentElement.lang=lang;document.title='DJ FOLSOE · '+L('title');document.querySelector('meta[name=description]').content=L('intro');
$('back').href='/?lang='+lang+'#djf-musicwall';document.querySelectorAll('.languages a').forEach((a,i)=>{if(i===idx)a.setAttribute('aria-current','page')});for(const id of ['title','back','intro','currentTitle','keepNote','importTitle','importNote','sourceLabel','review','exportTitle','exportNote','confirmText','download'])$(id).textContent=L(id);
$('source').placeholder=lang==='da'?'!musikvaeg retro | Kunstner – Titel':lang==='en'?'!musicwall retro | Artist – Title':'!musikwand retro | Künstler – Titel';
let current=null,retained=new Set(),pending=[],selected=new Set();
function node(tag,text){const e=document.createElement(tag);if(text)e.textContent=text;return e;}
function valid(x){return x&&E.keys.includes(x.show)&&E.wallTrack(x.track);}
function parseLink(text){try{const u=new URL(text);if(u.protocol!=='https:'||!['folsoetv.dk','www.folsoetv.dk'].includes(u.hostname)||u.username||u.password||!u.hash.startsWith('#djf-share=')||u.hash.length>3500)return null;const p=JSON.parse(decodeURIComponent(u.hash.slice(11)));if(p.v!==1||!Array.isArray(p.tracks)||!p.tracks.length||p.tracks.length>5||!p.tracks.every(valid))return null;return p.tracks.map(x=>({show:x.show,track:x.track,source:'shared-link'}));}catch{return null;}}
function parseCommand(text){const m=text.match(/^!(?:musikvaeg|musikvæg|musicwall|musikwand)\s+(trance|eurodance|weekend|retro)\s*\|\s*(.+)$/i);if(!m)return null;const x={show:m[1].toLowerCase(),track:m[2].trim(),source:'twitch-chat'};return valid(x)?[x]:null;}
function parseInput(text){if(text.length>50000)return {error:'tooLong',rows:[],bad:0};let rows=[],bad=0;const trimmed=text.trim();
 if(trimmed.startsWith('{')||trimmed.startsWith('[')){try{const raw=JSON.parse(trimmed),v=Array.isArray(raw)?raw:raw?.schema===1?raw.entries:null;if(!Array.isArray(v)||v.length>48)return {rows:[],bad:1};for(const x of v){if(valid(x)&&x.source==='twitch-chat')rows.push({show:x.show,track:x.track,source:'twitch-chat'});else bad++;}}catch{bad++;}}
 else for(const line of trimmed.split(/\r?\n/).slice(0,100)){if(!line.trim())continue;const list=parseLink(line.trim())||parseCommand(line.trim());if(list)rows.push(...list);else bad++;}
 return {rows:rows.slice(0,48),bad:bad+Math.max(0,rows.length-48)};}
function key(x){return E.wallKey(x.show,x.track);}
function row(x,checked,onChange){const label=node('label');label.className='pick';const checkbox=node('input');checkbox.type='checkbox';checkbox.checked=checked;checkbox.onchange=()=>{onChange(checkbox.checked);$('confirm').checked=false;updateButton();};const body=node('span');body.append(node('b',x.track),node('small',names[x.show]+' · '+L(x.source==='twitch-chat'?'sourceTwitch':'sourceLink')));label.append(checkbox,body);return label;}
function currentPaint(){if(!current){$('currentStatus').textContent=L('unavailable');$('current').replaceChildren();updateButton();return;} $('currentStatus').textContent=current.entries.length?current.entries.length+' '+L('count'):L('empty');$('current').replaceChildren(...current.entries.map(x=>row(x,retained.has(key(x)),checked=>checked?retained.add(key(x)):retained.delete(key(x)))));updateButton();}
function candidatePaint(){$('candidates').replaceChildren(...pending.map(x=>row(x,selected.has(key(x)),checked=>checked?selected.add(key(x)):selected.delete(key(x)))));updateButton();}
function updateButton(){const changes=!!current&&(selected.size>0||retained.size!==current.entries.length);$('download').disabled=!changes||!$('confirm').checked||retained.size+selected.size>48;$('exportStatus').textContent=retained.size+selected.size>48?L('max'):'';}
function updateCurrent(){const data=E.getWall();if(!data){if(!current)currentPaint();return;}if(current?.publishedAt===data.publishedAt)return;current=data;retained=new Set(current.entries.map(key));pending=pending.filter(x=>!retained.has(key(x)));selected=new Set([...selected].filter(k=>pending.some(x=>key(x)===k)));$('confirm').checked=false;currentPaint();candidatePaint();}
$('review').onclick=()=>{const r=parseInput($('source').value);if(r.error){$('status').textContent=L(r.error);return;}const known=new Set([...(current?.entries||[]),...pending].map(key));let added=0,bad=r.bad;for(const x of r.rows){const k=key(x);if(known.has(k)||pending.length>=48){bad++;continue;}pending.push(x);known.add(k);added++;}$('status').textContent=(added?L('parse'):L('none'))+(bad?' '+L('rejected')+' '+bad:'');$('confirm').checked=false;candidatePaint();};
$('confirm').onchange=updateButton;
$('download').onclick=()=>{if(!current||$('download').disabled)return;const now=new Date().toISOString(),entries=[...current.entries.filter(x=>retained.has(key(x))),...pending.filter(x=>selected.has(key(x))).map(x=>({...x,approvedAt:now}))];const checked=E.validateWall({schema:1,publishedAt:now,entries});if(!checked){$('exportStatus').textContent=L('invalid');return;}const blob=new Blob([JSON.stringify(checked,null,2)+'\n'],{type:'application/json'}),url=URL.createObjectURL(blob),a=node('a');a.href=url;a.download='music-wall-2027.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);$('exportStatus').textContent=L('success');};
$('currentStatus').textContent=L('loading');window.addEventListener('djf:editorial2027',updateCurrent);updateCurrent();
// Expose only pure parsing to local regression tests; never a publication action.
window.DJF_MUSIC_WALL_REVIEW={parseInput};
})();
