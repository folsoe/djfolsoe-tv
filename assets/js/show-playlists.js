/* Official Spotify embeds only. No playback API, tokens, autoplay or track scraping. */
(()=>{'use strict';
const mounts=[...document.querySelectorAll('[data-djf-playlists]')];if(!mounts.length)return;
const languages=['da','en','de'],accents={weekend:'#ff8236',retro:'#f7cd7d',trance:'#9bf9ff',eurodance:'#eaff46',christmas:'#ff9784',christmasRetro:'#f7cd7d',popup:'#ff744c',tranceYearEnd:'#9bf9ff'};
const copy={christmas:['Fire timer med julemusik til de sidste juleforberedelser.','Four hours of Christmas music for the final festive preparations.','Vier Stunden Weihnachtsmusik für die letzten Festvorbereitungen.'],christmasRetro:['Julemorgen med retrohits og julefavoritter.','Christmas morning with retro hits and festive favourites.','Weihnachtsmorgen mit Retrohits und Weihnachtsklassikern.'],popup:['Fire timer med aktuelle internationale radiohits, danske hits og popklassikere fra 2006–2026.','Four hours of current international radio hits, Danish favourites and pop classics from 2006–2026.','Vier Stunden aktuelle internationale Radiohits, dänische Hits und Popklassiker von 2006–2026.'],tranceYearEnd:['Årets sidste Trance Tuesday med aktuelle hitlistenumre, extended mixes og melodiske klassikere.','The final Trance Tuesday of the year: current chart tracks, extended mixes and melodic classics.','Der letzte Trance Tuesday des Jahres: aktuelle Charthits, Extended Mixes und melodische Klassiker.'],holidayLead:['Juleugen og årets sidste udsendelser · 22.–29. december.','Christmas week and the final broadcasts of the year · 22–29 December.','Weihnachtswoche und letzte Sendungen des Jahres · 22.–29. Dezember.'],archived:['Fra sidste uge – ingen udsendelse i juleugen.','From last week – no broadcast this Christmas week.','Aus der Vorwoche – keine Sendung in der Weihnachtswoche.'],weekend:["Hver lørdag eftermiddag spiller Sune nyere pop, dance og aktuelle hits. Hvilket nummer har du haft på repeat i denne uge?","Newer pop, dance and current hits every Saturday afternoon. What have you had on repeat this week?","Jeden Samstagnachmittag gibt es neueren Pop, Dance und aktuelle Hits. Was lief bei dir diese Woche in Dauerschleife?"],
 musicOrder:['Spilleorden','Running order','Titelfolge'],
 spotifyOfficial:['Officiel Spotify-afspiller','Official Spotify player','Offizieller Spotify-Player'],
 runningOrder:['Se spilleorden og sanghistorier ↓','See running order and track stories ↓','Trackliste und Songgeschichten ↓'],
 profileTitle:['DJ FOLSOE på Spotify','DJ FOLSOE on Spotify','DJ FOLSOE auf Spotify'],
 profileText:['Følg profilen og find ældre ugelister, MMRadio, 80’er-mix og Clubland.','Follow the profile for older weekly playlists, MMRadio, ’80s mixes and Clubland.','Folge dem Profil für ältere Wochenplaylists, MMRadio, 80er-Mixe und Clubland.'],
 profileLink:['Åbn DJ FOLSOE på Spotify ↗','Open DJ FOLSOE on Spotify ↗','DJ FOLSOE auf Spotify öffnen ↗'],
 archive:['Forrige uges playlister','Last week’s playlists','Playlists der letzten Woche'],
 collections:['Flere playlister fra DJ FOLSOE','More playlists by DJ FOLSOE','Weitere Playlists von DJ FOLSOE'],
 tag:['MUSIKKEN FORTSÆTTER','KEEP THE MUSIC GOING','DIE MUSIK GEHT WEITER'],
 heading:['Ugens playlister','This week’s playlists','Die Playlists der Woche'],
 lead:['Find ugens musik fra Trance Tuesday, Classic Dance, Weekend og Retro Hits på Spotify.','Explore this week’s Spotify playlists for Trance Tuesday, Classic Dance, Weekend and Retro Hits.','Entdecke die Spotify-Playlists der Woche für Trance Tuesday, Classic Dance, Weekend und Retro Hits.'],
 showLead:['Tag musikken med videre. Find showets aktuelle udvalg på Spotify.','Take the music with you. Discover the show’s current selection on Spotify.','Nimm die Musik mit. Entdecke die aktuelle Auswahl der Show auf Spotify.'],
 retro:['70’ere, 80’ere og tidlige 90’ere. Danske favoritter, internationale hits og glemte perler.','The ’70s, ’80s and early ’90s. Danish favourites, international hits and forgotten gems.','70er, 80er und frühe 90er. Dänische Favoriten, internationale Hits und vergessene Perlen.'],
 trance:['Melodiske klassikere, uplifting energi og cirka 30 % aktuelle trance-hitlistenumre.','Melodic classics, uplifting energy and around 30% current trance chart tracks.','Melodische Klassiker, Uplifting-Energie und rund 30 % aktuelle Trance-Charthits.'],
 eurodance:['Dance fra 1990–2009. Eurodance, house, vokaltrance og klubklassikere.','Dance from 1990–2009. Eurodance, house, vocal trance and club classics.','Dance von 1990–2009. Eurodance, House, Vocal Trance und Clubklassiker.'],
 open:['Åbn Spotify-afspilleren','Open the Spotify player','Spotify-Player öffnen'],
 close:['Luk Spotify-afspilleren','Close the Spotify player','Spotify-Player schließen'],
 link:['Åbn playlisten i Spotify ↗','Open the playlist in Spotify ↗','Playlist in Spotify öffnen ↗'],
 disclosure:['Spotify indlæses først, når du åbner afspilleren. Spotify kan behandle data og bruge cookies.','Spotify loads only when you open the player. Spotify may process data and use cookies.','Spotify wird erst beim Öffnen des Players geladen. Spotify kann Daten verarbeiten und Cookies verwenden.'],
 privacy:['Spotifys privatlivspolitik ↗','Spotify Privacy Policy ↗','Spotify-Datenschutzrichtlinie ↗'],
 help:['Afspilning og eventuelle forhåndslytninger styres af Spotify og kan afhænge af login, abonnement og browser.','Playback and any previews are controlled by Spotify and may depend on sign-in, subscription and browser.','Wiedergabe und eventuelle Hörproben werden von Spotify gesteuert und können von Anmeldung, Abo und Browser abhängen.'],
 unavailable:['Playlisterne kunne ikke hentes. Prøv igen senere.','The playlists could not be loaded. Please try again later.','Die Playlists konnten nicht geladen werden. Bitte versuche es später erneut.']
};
const lang=()=>languages.includes(document.documentElement.lang)?document.documentElement.lang:'da';
const tr=k=>copy[k]?.[languages.indexOf(lang())]||k;
const days={SU:['Søndag','Sunday','Sonntag'],TU:['Tirsdag','Tuesday','Dienstag'],TH:['Torsdag','Thursday','Donnerstag']};
function renderTimes(){document.querySelectorAll('[data-playlist-day]').forEach(n=>{const i=languages.indexOf(lang());n.textContent=days[n.dataset.playlistDay][i]+' · '+n.dataset.playlistTime+' · '+['dansk tid','Danish time','dänische Zeit'][i];});}
function node(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function translated(tag,cls,key){const n=node(tag,cls,tr(key));n.dataset.playlistCopy=key;return n;}
function refresh(){document.querySelectorAll('[data-playlist-copy]').forEach(n=>n.textContent=tr(n.dataset.playlistCopy));document.querySelectorAll('[data-playlist-toggle]').forEach(b=>{b.textContent=tr(b.getAttribute('aria-expanded')==='true'?'close':'open');});renderTimes();}
function spotifyLink(url,text){
 const link=node('a','',text);link.href=url;link.target='_blank';link.rel='noopener noreferrer';return link;
}
function spotifyProfile(profile,selected){
 if(!/^https:\/\/open\.spotify\.com\/user\/[A-Za-z0-9]+$/.test(profile?.url||''))return null;
 const panel=node('aside','djf-spotify-profile');
 const logo=document.createElement('img');
 logo.src='https://storage.googleapis.com/pr-newsroom-wp/1/2023/05/Spotify_Full_Logo_RGB_Black.png';
 logo.alt='Spotify';logo.width=112;logo.height=32;logo.referrerPolicy='no-referrer';
 logo.addEventListener('error',()=>{logo.hidden=true;},{once:true});
 const brand=node('div','djf-spotify-profile-brand');brand.append(logo);
 const profileLink=spotifyLink(profile.url,tr('profileLink'));
 profileLink.dataset.playlistCopy='profileLink';profileLink.className='djf-spotify-profile-action';
 panel.append(brand,translated('p','eyebrow','spotifyOfficial'),translated('h3','','profileTitle'),translated('p','','profileText'),profileLink);
 const archive=Object.entries(profile.archive?.shows||{}).filter(([key])=>!selected||key===selected).map(([,item])=>item);
 for(const [heading,items] of [['archive',archive],['collections',profile.collections||[]]]){
  const entries=items.filter(item=>typeof item?.name==='string'&&/^[A-Za-z0-9]{22}$/.test(item.id));
  if(!entries.length)continue;
  const list=node('ul');
  for(const item of entries){
   const entry=node('li');
   entry.append(spotifyLink('https://open.spotify.com/playlist/'+item.id,item.name));
   list.append(entry);
  }
  panel.append(translated('h4','',heading),list);
 }
 return panel;
}
function build(mount,data){
 const {shows,profile}=data;
 const selected=mount.dataset.playlistShow,yearEnd=data.week==='2026-W52'||data.week==='2026-W53',keys=selected?(selected==='retro'&&shows.christmasRetro?['christmasRetro','retro']:selected==='trance'&&shows.tranceYearEnd?['trance','tranceYearEnd']:[selected]):yearEnd?['trance','christmas','christmasRetro','retro','popup','tranceYearEnd']:['trance','eurodance','weekend','retro'];
 const heading=node('div','djf-playlist-heading'),intro=node('div');intro.append(translated('p','eyebrow','tag'),translated('h2','','heading'),translated('p','',selected?'showLead':yearEnd?'holidayLead':'lead'));heading.append(intro);
 const grid=node('div','djf-playlist-grid');
 for(const key of keys){const show=shows[key];if(!show||!accents[key]||!(/^[a-zA-Z0-9]{22}$/).test(show.id))continue;
  const card=node('article','djf-playlist-card');card.id='playlist-'+key;card.style.setProperty('--playlist-accent',accents[key]);
  const motif=node('div','djf-show-emblem'),logo=node('img','');logo.alt='';if(key==='christmas'){motif.textContent='🎄';motif.style.fontSize='58px';}else{logo.src='/assets/folsoe/'+(key==='christmasRetro'?'retro':key==='tranceYearEnd'?'trance':key)+'.webp';motif.append(logo);}
  const actions=node('div','djf-playlist-actions'),button=translated('button','','open'),link=translated('a','','link');button.type='button';button.dataset.playlistToggle=key;button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','spotify-frame-'+key);
  link.href='https://open.spotify.com/playlist/'+show.id;link.target='_blank';link.rel='noopener noreferrer';
  const disclosure=node('p','djf-playlist-disclosure'),privacy=translated('a','','privacy');privacy.href='https://www.spotify.com/legal/privacy-policy/';privacy.target='_blank';privacy.rel='noopener noreferrer';disclosure.append(translated('span','','disclosure'),document.createTextNode(' '),privacy);
  const frame=node('div','djf-playlist-frame');frame.id='spotify-frame-'+key;frame.hidden=true;
  button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));button.textContent=tr(open?'close':'open');frame.hidden=!open;
   if(open){const iframe=document.createElement('iframe');iframe.title='Spotify · '+show.name;iframe.src='https://open.spotify.com/embed/playlist/'+show.id;iframe.width='100%';iframe.height='352';iframe.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';iframe.allowFullscreen=true;iframe.loading='lazy';frame.replaceChildren(iframe);}else frame.replaceChildren();
  });
  actions.append(button,link);
  if(selected&&!data.orders){const order=translated('a','djf-playlist-order','runningOrder');order.href='#ugens-spilleliste';actions.append(order);}card.append(motif,node('p','eyebrow','DJ FOLSOE · SPOTIFY'),node('h3','',show.name));if(show.date){const time=node('p','djf-playlist-time',show.date.slice(8)+'/'+show.date.slice(5,7)+' · '+show.start+'–'+show.end+' CET');card.append(time);}if(show.archive)card.append(translated('p','','archived'));const schedule=show.archive?null:show.schedule;if(days[schedule?.day]&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(schedule.start)&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(schedule.end)){const time=node('p','djf-playlist-time');time.dataset.playlistDay=schedule.day;time.dataset.playlistTime=schedule.start+'–'+schedule.end;card.append(time);}card.append(translated('p','',key),actions,disclosure,frame);grid.append(card);
 }
 if(!grid.children.length)throw Error('No valid playlists');const help=translated('p','djf-playlist-help','help');
 const profileCard=spotifyProfile(profile,selected);
 if(selected&&profileCard){
  const deck=node('div','djf-playlist-deck');
  deck.append(grid,profileCard);
  mount.replaceChildren(deck,help);
 }else{
  mount.replaceChildren(heading,grid,help);
  if(profileCard)mount.append(profileCard);
 }
 if(Array.isArray(data.orders))for(const item of data.orders){
 if(!/^[a-zA-Z0-9]{22}$/.test(item.id)||!item.tracks?.length||selected&&!keys.some(k=>item.id===shows[k]?.id))continue;
 const panel=node('details'),head=node('summary'),ol=node('ol'),go=translated('a','','link');
 panel.style.cssText='padding:14px 18px;margin:8px 0;border-radius:14px;background:#17132d;color:#fff;grid-column:1/-1';
 head.style.cssText='cursor:pointer;font-weight:800;line-height:1.55;color:#ffe193';
 head.append(translated('span','','musicOrder'),document.createTextNode(' · '+item.name+' ('+item.tracks.length+')'));
 go.href='https://open.spotify.com/playlist/'+item.id;go.target='_blank';go.rel='noopener noreferrer';go.style.color='#adffd6';
 ol.style.cssText='line-height:1.6;overflow-wrap:anywhere;max-height:55vh;overflow:auto;padding-left:3em';ol.tabIndex=0;
 for(const t of item.tracks){const li=node('li','',t.name+' · '+Math.floor(t.seconds/60)+':'+String(t.seconds%60).padStart(2,'0'));li.style.color='#fff';ol.append(li)}
 panel.append(head,go,ol);mount.append(panel);
 }
}
const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),8000);
fetch('/assets/data/show-playlists.json',{credentials:'omit',cache:'no-cache',signal:controller.signal}).then(r=>{if(!r.ok)throw Error('Unavailable');return r.json();}).then(data=>{if(data.schema!==1||!data.shows)throw Error('Invalid data');mounts.forEach(m=>build(m,data));refresh();const key=location.hash.slice(1);if(/^playlist-(retro|trance|eurodance|weekend|christmas|christmasRetro|popup|tranceYearEnd)$/.test(key))document.getElementById(key)?.scrollIntoView({block:'start'});}).catch(()=>mounts.forEach(m=>m.replaceChildren(translated('p','djf-playlist-error','unavailable')))).finally(()=>clearTimeout(timeout));
window.addEventListener('djf:languagechange',refresh);new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
