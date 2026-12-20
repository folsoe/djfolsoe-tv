(() => {
  'use strict';
  const calendar = window.DJF_JUL_EPISODES?.calendar;
  const hero = document.querySelector('#main > .hero');
  if (!hero || !calendar) return;

  const zone = 'Europe/Copenhagen';
  const languages = ['da','en','de'];
  const locales = ['da-DK','en-GB','de-DE'];
  const today = () => new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const adventDates = Object.entries(calendar).filter(([, episode]) => episode.advent).sort();
  const recaps = [
    [
      "2026-11-30",
      [
        "Alt begyndte med tre krummer i mixeren og en stemme, der talte fire. Så stoppede urene, og en tom stol begyndte at opføre sig, som om nogen sad på den.",
        "It began with three crumbs in the mixer and a voice that counted four. Then the clocks stopped and an empty chair began behaving as though someone was sitting in it.",
        "Alles begann mit drei Krümeln im Mischpult und einer Stimme, die vier zählte. Dann blieben die Uhren stehen, und ein leerer Stuhl tat so, als säße jemand darauf."
      ]
    ],
    [
      "2026-12-03",
      [
        "Urene gik i stå, og et rødt kabel førte Knas til en tom kagedåse, der spillede et glimt af næste nummer. Da dåsen røg ud på dansegulvet, begyndte den tomme stol at rykke sig igen.",
        "The clocks stopped, and a red cable led Knas to an empty biscuit tin playing a snippet of the next track. When the tin went flying onto the dance floor, the empty chair started moving again.",
        "Die Uhren blieben stehen, und ein rotes Kabel führte Knas zu einer leeren Keksdose, aus der kurz der nächste Titel erklang. Als die Dose auf die Tanzfläche flog, bewegte sich der leere Stuhl wieder."
      ]
    ],
    [
      "2026-12-06",
      [
        "Først gik urene i stå, og så førte et rødt kabel nisserne til en tom kagedåse, der kendte næste nummer. Et pladecover sendte dem videre til vaskerummet. Her fandt Knas et nøglekort i en tør sok, og på vej tilbage opdagede de, at der manglede en pære i adventskransen.",
        "First the clocks stopped, then a red cable led the elves to an empty biscuit tin that knew the next track. A record sleeve sent them to the laundry room. Knas found a key card in a dry sock, and on the way back they noticed a bulb was missing from the Advent wreath.",
        "Erst blieben die Uhren stehen, dann führte ein rotes Kabel die Wichtel zu einer leeren Keksdose, die den nächsten Titel kannte. Ein Plattencover wies den Weg in die Waschküche. Dort fand Knas eine Schlüsselkarte in einer trockenen Socke. Auf dem Rückweg fiel ihnen auf, dass am Adventskranz eine Birne fehlte."
      ]
    ],
    [
      "2026-12-09",
      [
        "En blinkende pil førte nisserne til et gammelt TV, og fjernbetjeningen dukkede op i en skål risengrød. Tekst-TV viste fejl 404 og tallet 12. Det var nummeret på en skuffe i pulten, og inde fra skuffen lød et klik.",
        "A flashing arrow led the elves to an old TV, and the remote turned up in a bowl of rice pudding. Teletext showed error 404 and the number 12. That was the number on a drawer in the desk, and a click came from inside it.",
        "Ein blinkender Pfeil führte die Wichtel zu einem alten Fernseher. Die Fernbedienung tauchte in einer Schüssel Milchreis auf. Der Videotext zeigte Fehler 404 und die Zahl 12. So war eine Schublade im Pult beschriftet, aus der es plötzlich klickte."
      ]
    ],
    [
      "2026-12-12",
      [
        "Skuffe 12 førte nisserne til en trackliste, et klubmix og en dåse med dobbelt bund. På indersiden af låget stod en adresse skrevet med kanel. Bøje havde en kvittering fra stedet, men datoen lå i fremtiden, og ekspedienten hed Knas.",
        "Drawer 12 led the elves to a track list, a club mix and a tin with a false bottom. An address was written in cinnamon inside the lid. Bøje had a receipt from the place, but it was dated in the future and named Knas as the cashier.",
        "Schublade 12 führte zu einer Trackliste, einem Clubmix und einer Dose mit doppeltem Boden. Im Deckel stand eine mit Zimt geschriebene Adresse. Bøjes Kassenzettel von dort war auf die Zukunft datiert und nannte Knas als Kassierer."
      ]
    ],
    [
      "2026-12-15",
      [
        "I kiosken fik nisserne en kvittering med en besked på bagsiden. Hjemme i studiet fandt de en skjult dør. Twitch-chatten hjalp med den sidste stavelse i koden, og noget på den anden side begyndte at røre på sig.",
        "At the kiosk the elves got a receipt with a message on the back. Back in the studio they found a hidden door. Twitch chat supplied the last syllable of the code, and something on the other side began to move.",
        "Im Kiosk bekamen die Wichtel einen Kassenzettel mit einer Botschaft auf der Rückseite. Zurück im Studio fanden sie eine verborgene Tür. Der Twitch-Chat half mit der letzten Silbe des Codes. Dahinter begann sich etwas zu bewegen."
      ]
    ],
    [
      "2026-12-18",
      [
        "Bag døren fandt nisserne et lager med dåser. Den eneste uden etiket raslede som en maracas og gemte en knap med teksten SEND. Da den kom i brug, lød beskeden, at næste show skulle kigge under logoet.",
        "Behind the door the elves found a storeroom full of tins. The only unlabelled one rattled like a maraca and hid a button marked SEND. When it was used, a message told the next show to look under the logo.",
        "Hinter der Tür fanden die Wichtel ein Lager voller Dosen. Die einzige ohne Etikett rasselte wie eine Maraca. Darin lag ein Knopf mit der Aufschrift SEND. Eine Botschaft wies die nächste Sendung an, unter dem Logo nachzusehen."
      ]
    ],
    [
      "2026-12-21",
      [
        "Under logoet gemte sig en vaffeltegning, der passede til et hul i en gammel julekasse. Nisserne prøvede at få kassen op, da de fire lys var tændt. Først da Bøje satte grøden frem, gik det op for dem, at nogen ventede på en invitation.",
        "Under the logo was a waffle drawing that fitted a hole in an old Christmas box. The elves tried to open it once all four candles were lit. When Bøje put out the pudding, they realised someone was waiting to be invited.",
        "Unter dem Logo lag eine Waffelzeichnung, die genau auf ein Loch in einer alten Weihnachtskiste passte. Die Wichtel versuchten, sie bei vier brennenden Kerzen zu öffnen. Erst als Bøje den Milchreis hinstellte, begriffen sie, dass jemand auf eine Einladung wartete."
      ]
    ],
    [
      "2026-12-24",
      [
        "Bøje delte risengrøden, kassen åbnede, og Knas trevlede nøglen fri af en strikket sok. Gavebåndet pegede tilbage mod studiet. Nu har en stemme i mixeren advaret dem om, hvad der sker, hvis den sidste småkage kun er til én.",
        "Bøje shared the rice pudding, the box opened, and Knas unravelled a knitted sock to free the key. The ribbon led back to the studio. A voice in the mixer has now warned what happens if the last biscuit is kept for one person.",
        "Bøje teilte den Milchreis, die Kiste öffnete sich, und Knas ribbelte eine Socke auf, um den Schlüssel zu befreien. Das Geschenkband führte zurück ins Studio. Eine Stimme im Mischpult warnte, was passiert, wenn der letzte Keks für einen allein bleibt."
      ]
    ]
  ];
  const node = (tag, className) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    return element;
  };

  const panel = node('section','djf-jul-forside');
  panel.id = 'djf-jul-historie';
  panel.setAttribute('aria-labelledby','station-advent-promo-title');
  const copy = node('div','station-advent-promo-copy');
  const kicker = node('p','station-advent-promo-kicker');
  const title = node('h2');
  title.id = 'station-advent-promo-title';
  const recap = node('div','station-advent-recap');
  const recapTitle = node('h3');
  const recapText = node('p');
  recap.append(recapTitle,recapText);
  const episode = node('div','station-advent-current');
  const description = node('p');
  const episodeLine = node('h3','station-advent-episode');
  const actions = node('div','station-advent-actions');
  const primary = node('a','station-advent-primary');
  const cast = node('a','station-advent-cast');
  actions.append(primary,cast);
  episode.append(episodeLine,description,actions);
  copy.append(recap,episode);
  const schedule = node('div','station-advent-schedule');
  const scheduleTitle = node('h3');
  const dates = node('ol','station-advent-dates');
  schedule.append(scheduleTitle,dates);
  const ownBanner = node('div','station-christmas-own-banner');
  const lockup = node('div','station-christmas-lockup');
  lockup.append(kicker,title);
  ownBanner.append(lockup);
  for (const [spot,index] of [['left',0],['rear',1],['right',2],['edge',7]]) {
    const elf = node('span','station-christmas-elf station-christmas-elf-' + spot);
    elf.style.setProperty('--face',index * 100 / 9 + '%');
    elf.setAttribute('aria-hidden','true');
    ownBanner.append(elf);
  }
  const ownDetails = node('div','station-christmas-own-details');
  ownDetails.append(copy,schedule);
  panel.append(ownBanner,ownDetails);
  const wrapper = node('section','station-christmas-switch');
  wrapper.hidden = true;
  const controls = node('div','station-christmas-controls');
  const ownTab = node('button');
  const cosmoTab = node('button');
  const pause = node('button','station-christmas-pause');
  const cosmo = node('section','station-christmas-cosmo');
  cosmo.id = 'station-cosmo-show';
  const poster = node('img');
  poster.src = 'https://djcosmo.dk/assets/juleshow-2026-art.jpg?v=20261124f';
  poster.width = 2172;
  poster.height = 724;
  poster.loading = 'lazy';
  const posterLink = node('a','station-cosmo-poster-link');
  posterLink.href = 'https://djcosmo.dk/juleshow-2026/';
  posterLink.append(poster);
  poster.addEventListener('error', () => {
    poster.src = '/assets/img/cosmo-juleshow-banner-2026.webp';
  }, {once:true});
  const cosmoCopy = node('div','station-christmas-cosmo-copy');
  const cosmoTitle = node('h2');
  cosmoTitle.id = 'station-cosmo-title';
  cosmo.setAttribute('aria-labelledby',cosmoTitle.id);
  const cosmoTime = node('p');
  const cosmoDescription = node('p');
  const cosmoInvitation = node('p');
  const cosmoActions = node('div','station-cosmo-actions');
  const cosmoProgram = node('a');
  cosmoProgram.href = 'https://djcosmo.dk/juleshow-2026/';
  const cosmoRules = node('a');
  cosmoRules.href = 'https://djcosmo.dk/juleshow-2026/#konkurrencevilkaar';
  const cosmoLink = node('a');
  cosmoLink.href = 'https://www.twitch.tv/djcosmodk';
  const cosmoMore = node('button');
  cosmoMore.type = 'button';
  cosmoMore.setAttribute('aria-haspopup','dialog');
  cosmoActions.append(cosmoLink,cosmoProgram,cosmoMore);
  const cosmoDetails = node('dialog','station-cosmo-details');
  const cosmoDetailsTitle = node('h2');
  cosmoDetailsTitle.id = 'station-cosmo-details-title';
  cosmoDetails.setAttribute('aria-labelledby',cosmoDetailsTitle.id);
  const cosmoClose = node('button');
  cosmoClose.type = 'button';
  cosmoClose.autofocus = true;
  cosmoClose.addEventListener('click',() => cosmoDetails.close());
  cosmoMore.addEventListener('click',() => cosmoDetails.showModal());
  const cosmoHighlights = node('ul');
  const cosmoWorkshop = node('a');
  const cosmoPostcard = node('a');
  cosmoWorkshop.href = 'https://djcosmo.dk/juleshow-2026/#lav-din-nisse';
  cosmoPostcard.href = 'https://djcosmo.dk/juleshow-2026/#julepostkort';
  const cosmoDetailsLinks = node('div','station-cosmo-actions');
  cosmoDetailsLinks.append(cosmoRules,cosmoWorkshop,cosmoPostcard);
  cosmoDetails.append(cosmoDetailsTitle,cosmoHighlights,cosmoDetailsLinks,cosmoClose);
  document.body.append(cosmoDetails);
  cosmoCopy.append(cosmoTitle,cosmoTime,cosmoDescription,cosmoInvitation,cosmoActions);
  cosmo.append(posterLink,cosmoCopy);
  ownTab.setAttribute('aria-controls',panel.id);
  cosmoTab.setAttribute('aria-controls',cosmo.id);
  for (const button of [ownTab,cosmoTab,pause]) button.type = 'button';
  const discordTab = node('button');
  discordTab.type = 'button';
  discordTab.textContent = 'DJ FOLSOE Discord';
  const discord = node('section','station-discord-promo');
  discord.id = 'station-discord-show';
  discordTab.setAttribute('aria-controls',discord.id);
  discord.setAttribute('aria-labelledby','station-discord-title');
  const discordImage = node('img');
  discordImage.src = '/assets/img/discord-record-promo.jpg';
  discordImage.alt = '';
  discordImage.width = 1000;
  discordImage.height = 560;
  discordImage.loading = 'lazy';
  const discordPoster = node('a','discord-promo-image');
  discordPoster.href = '/discord/';
  discordPoster.setAttribute('aria-label','DJ FOLSOE Discord');
  discordPoster.append(discordImage);
  const discordCopy = node('div','discord-promo-copy');
  const discordTitle = node('h2');
  discordTitle.id = 'station-discord-title';
  const discordIntro = node('p');
  const discordDetails = node('p');
  const discordBenefits = node('p','discord-promo-benefits');
  const discordActions = node('div','discord-promo-actions');
  const discordJoin = node('a');
  discordJoin.href = '/discord/';
  const discordCommunity = node('a');
  discordCommunity.href = '/community/';
  const discordTwitch = node('a');
  discordTwitch.href = 'https://www.twitch.tv/djfolsoe';
  discordActions.append(discordJoin,discordCommunity,discordTwitch);
  const discordLabel = node('p','discord-promo-label');
  discordLabel.textContent = 'DJ FOLSOE / DISCORD';
  discordCopy.append(discordLabel,discordTitle,discordIntro,discordDetails,discordBenefits,discordActions);
  discord.append(discordPoster,discordCopy);
  const facebookTab = node('button');
  facebookTab.type = 'button';
  facebookTab.textContent = 'DJ FOLSOE Facebook';
  const facebook = node('section','station-discord-promo');
  facebook.id = 'station-facebook-show';
  facebook.setAttribute('aria-labelledby','station-facebook-title');
  facebookTab.setAttribute('aria-controls',facebook.id);
  const facebookUrl = 'https://www.facebook.com/profile.php?id=61550472850742';
  const facebookPhoto = node('a','discord-promo-image');
  facebookPhoto.href = facebookUrl;
  facebookPhoto.setAttribute('aria-label','DJ FOLSOE Facebook');
  const facebookImage = node('img');
  facebookImage.src = '/assets/img/folsoe-facebook.svg';
  facebookImage.style.cssText='object-fit:contain!important;background:#102859;object-position:center';
  facebookImage.alt = 'DJ FOLSOE';
  facebookImage.loading = 'lazy';
  facebookPhoto.append(facebookImage);
  const facebookCopy = node('div','discord-promo-copy');
  const facebookLabel = node('p','discord-promo-label');
  facebookLabel.textContent = 'DJ FOLSOE / FACEBOOK';
  const facebookTitle = node('h2');
  facebookTitle.id = 'station-facebook-title';
  const facebookIntro = node('p');
  const facebookDetail = node('p');
  const facebookActions = node('div','discord-promo-actions');
  const facebookFollow = node('a');
  facebookFollow.href = facebookUrl;
  const facebookDiscord = node('a');
  facebookDiscord.href = '/discord/';
  const facebookTwitch = node('a');
  facebookTwitch.href = 'https://www.twitch.tv/djfolsoe';
  facebookActions.append(facebookFollow,facebookDiscord,facebookTwitch);
  facebookCopy.append(facebookLabel,facebookTitle,facebookIntro,facebookDetail,facebookActions);
  facebook.append(facebookPhoto,facebookCopy);
  const fans=node('section');
  fans.id='folsoe-audience';fans.hidden=true;
  const fanTabs=['chat','twitch'].map(key=>{
    const button=node('button');button.type='button';button.hidden=true;
    button.setAttribute('aria-controls',fans.id);
    button.addEventListener('click',()=>{active=key;show()});
    return button;
  });
  fans.addEventListener('ready',()=>{fans.dataset.ready='1';for(const tab of fanTabs)tab.hidden=false;show()});
  controls.append(ownTab,cosmoTab,discordTab,facebookTab,...fanTabs,pause);
  const viewport = node('div','station-christmas-viewport');
  viewport.append(panel,cosmo,discord,facebook,fans);
  const sizing=node('style');
  sizing.textContent=`
html[data-station-network] #main .station-christmas-switch .station-christmas-controls button,
html[data-station-network] #main .station-christmas-switch .discord-promo-actions a,
html[data-station-network] #main .station-christmas-switch .station-cosmo-actions :is(a,button),
html[data-station-network] #main .station-christmas-switch .station-christmas-own-details :is(a,button){
 font:750 .88rem/1.2 var(--station-text,Arial,sans-serif)!important;letter-spacing:normal!important;text-transform:none!important}
html[data-station-network] #main .station-christmas-switch .station-christmas-viewport>section{align-self:stretch;margin:0!important}
html[data-station-network] #main .station-christmas-switch .station-christmas-viewport>section[inert]{visibility:hidden!important;pointer-events:none}
html[data-station-network] #main .station-christmas-switch .station-christmas-viewport>#djf-jul-historie[data-off]{display:none!important}
html[data-station-network] #main .station-christmas-switch .station-christmas-viewport>#folsoe-audience:not([hidden]){display:grid!important;grid-template-rows:1fr;padding:0!important}
`;
  document.head.append(sizing);
  wrapper.append(controls,viewport);
function winterDial(host,mini=false){
const panel=document.createElement('div');panel.className='djfAurora';panel.hidden=true;
const style=document.createElement('style');style.textContent=`
.djfAurora:not([hidden]){display:flex;isolation:isolate;position:relative;overflow:hidden;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px 26px;padding:18px 8px;border-radius:20px;border:1px solid #ffc96a99;background:radial-gradient(ellipse at 12% 100%,#00877c,transparent 58%),radial-gradient(ellipse at 95% 0%,#b22a63,transparent 52%),#100e30;color:#fff;font:800 clamp(15px,2vw,24px)/1.1 Arial;text-transform:uppercase;letter-spacing:1px;text-align:center;margin:10px auto;max-width:100%;box-sizing:border-box}
.djfAurora b{font:900 clamp(28px,4vw,54px)/1 Arial;font-variant-numeric:tabular-nums;letter-spacing:1px;color:#ffe7a0;text-shadow:0 2px 0 #8e440c,0 0 15px #ffa82a77}
.djfAurora i{position:absolute;left:var(--x);top:-24px;z-index:-1;color:#fff9;font:normal 16px Arial;animation:djfDrift var(--t) linear var(--delay) infinite}
.djfAurora:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(112deg,transparent 35%,#fff3 50%,transparent 65%);animation:djfWave 6s ease infinite}
.djfAurora:after{content:"";position:absolute;bottom:0;left:0;width:var(--p);height:4px;background:linear-gradient(90deg,#61f5e2,#ffdc77);box-shadow:0 0 10px gold}
.djfAurora.small:not([hidden]){position:absolute;inset:0;margin:0;gap:8px;flex-wrap:nowrap;border-radius:0;font:800 14px Arial;letter-spacing:0;padding:0 5px}
.djfAurora.small b{font-size:23px}
@keyframes djfDrift{to{transform:translate(24px,145px) rotate(170deg)}}
@keyframes djfWave{from{transform:translateX(-110%)}60%,to{transform:translateX(110%)}}
@media(prefers-reduced-motion:reduce){.djfAurora i,.djfAurora:before{animation:none}.djfAurora i{top:12%}}`;
document.head.append(style);if(mini)panel.classList.add('small');
const cap=document.createElement('span'),digits=document.createElement('b');panel.append(cap,digits);
for(let k=0;k<(mini?9:24);k++){const flake=document.createElement('i');flake.setAttribute('aria-hidden','true');flake.textContent=k%3?'✦':'❄';flake.style.cssText='--x:'+((k*37)%99)+'%;--t:'+(5+k%5)+'s;--delay:-'+(k*1.73)+'s';panel.append(flake)}
host.append(panel);
return function draw(lang,now,active=true){
const end=Date.parse('2026-12-24T00:00:00+01:00'),left=Math.ceil((end-now)/1000);
panel.hidden=!active||now< Date.parse('2026-11-29T00:00:00+01:00')||now>=end+86400000;
if(panel.hidden)return;
const d=Math.floor(left/86400);
cap.textContent=left>0?['✦ Glædelig jul','✦ Merry Christmas','✦ Frohe Weihnachten'][lang]:'✦ 24 · 12 ✦';
digits.textContent=left<=0?['Glædelig jul!','Merry Christmas!','Frohe Weihnachten!'][lang]:d+['d ','d ','T '][lang]+[3600,60,1].map((v,i)=>String(Math.floor(left/v)%(i?60:24)).padStart(2,'0')).join(':');
panel.style.setProperty('--p',Math.min(100,100*(1-left/2160000))+'%');
panel.style.backgroundColor=left<=0?'#802035':'#100e30';
}}
const winterSlot=node('div');wrapper.before(winterSlot);
const drawWinter=winterDial(winterSlot);
let winterLang=0;
setInterval(()=>{if(!document.hidden)drawWinter(winterLang,Date.now())},1000);
  hero.before(winterSlot,wrapper);

  const promoEnds = Date.parse('2026-12-24T18:00:00+01:00');
  let available = false;
  let christmas = false;
  let active = 'own';
  let paused = false;
  let languageIndex = 0;
  function show() {
    if ((!christmas && active === 'own') || (!available && active === 'cosmo')) active = 'discord';
    const showCosmo = active === 'cosmo';
    panel.toggleAttribute('data-off',!christmas);
    panel.hidden = active !== 'own';
    discord.inert = active !== 'discord';
    fans.hidden=!['chat','twitch'].includes(active);
    fans.dataset.slide=active;
    fanTabs[0].textContent=['DJ FOLSOE Chatfest','DJ FOLSOE Chat Party','DJ FOLSOE Chatparty'][languageIndex];
    fanTabs[1].textContent='DJ FOLSOE Twitch';
    fanTabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(active===['chat','twitch'][i])));
    fans.dispatchEvent(new Event('slide'));
    facebook.inert = active !== 'facebook';
    facebookTab.setAttribute('aria-pressed',String(active === 'facebook'));
    discordTab.setAttribute('aria-pressed',String(active === 'discord'));
    cosmo.hidden = wrapper.hidden || !showCosmo;
    cosmo.classList.toggle('station-christmas-available',available);
    controls.hidden = false;
    ownTab.hidden = !christmas;
    cosmoTab.hidden = !available;
    ownTab.setAttribute('aria-pressed',String(active === 'own'));
    cosmoTab.setAttribute('aria-pressed',String(showCosmo));
    pause.textContent = (paused
      ? ['Start automatisk skift','Start rotation','Wechsel starten']
      : ['Sæt skift på pause','Pause rotation','Wechsel pausieren'])[languageIndex];
  }
  ownTab.addEventListener('click',() => { active = 'own';show(); });
  cosmoTab.addEventListener('click',() => { active = 'cosmo';show(); });
  discordTab.addEventListener('click',() => { active = 'discord';show(); });
  facebookTab.addEventListener('click',() => { active = 'facebook';show(); });
  pause.addEventListener('click',() => { paused = !paused;show(); });
  setInterval(() => {
    if (document.hidden || paused ||
        (viewport.contains(document.activeElement) || cosmoDetails.open)) return;
    const rotation = !christmas ? ['discord','facebook'] : available ? ['own','cosmo','discord','facebook'] : ['own','discord','facebook'];
    if(fans.dataset.ready)rotation.push('chat','twitch');
    active = rotation[(rotation.indexOf(active) + 1) % rotation.length];
    show();
  },12000);

  let rendered = '';
  function update() {
    const day = today();
    const locale = document.documentElement.lang.slice(0,2);
    const index = Math.max(0,languages.indexOf(locale));winterLang=index;drawWinter(index,Date.now());
    const format = new Intl.DateTimeFormat(locales[index],{day:'numeric',month:'short',timeZone:zone});
    const base = '/jul/?lang=' + languages[index];
    languageIndex = index;
    christmas = day >= '2026-11-28' && day <= '2026-12-24';
    wrapper.hidden = false;
    available = christmas && Date.now() < promoEnds;
    if(!available && cosmoDetails.open)cosmoDetails.close();
    document.documentElement.classList.toggle('djf-jul-live',christmas);
    discordTitle.textContent = ['Del dit øjeblik','Share your moment','Teile deinen Moment'][index];
    discordIntro.textContent = ["Del et øjeblik fra dit liv på DJ FOLSOEs Discord. Et billede eller en kort video er nok. Det kan være en stor begivenhed eller et lille hverdagsøjeblik, du gerne vil dele.","Share a moment from your life on DJ FOLSOE’s Discord. A photo or a short video is all you need. It could be a big occasion or a little moment from everyday life you’d like to share.","Teile einen Moment aus deinem Leben auf dem Discord-Server von DJ FOLSOE. Ein Foto oder ein kurzes Video reicht. Das kann ein großes Ereignis sein oder ein kleiner Alltagsmoment, den du mit uns teilen möchtest."][index];
    discordDetails.textContent = ["Læg det i #seer-billeder, og fortæl gerne lidt om, hvorfor øjeblikket betyder noget for dig. Så har vi et minde, vi kan vende tilbage til på Discord. Hvis du siger ja, viser jeg det måske også, næste gang jeg går live på Twitch.","Post it in #seer-billeder and, if you like, tell us why it matters to you. It’ll become a memory we can look back on together on Discord. If you’re happy for me to share it, I might show it the next time I go live on Twitch.","Poste deinen Beitrag in #seer-billeder und erzähl uns gern, warum dir dieser Moment etwas bedeutet. So entsteht eine Erinnerung, auf die wir auf Discord gemeinsam zurückblicken können. Wenn du einverstanden bist, zeige ich deinen Beitrag vielleicht auch bei meinem nächsten Livestream auf Twitch."][index];
    discordBenefits.textContent = ["Hop ind i Snakke kanalen, lær andre fra Twitch-chatten at kende, og snak videre i #efter-showet, når streamen er slut.","Hop into the Snakke kanalen voice channel, get to know people from Twitch chat, and keep the conversation going in #efter-showet after the stream.","Komm in den Sprachkanal Snakke kanalen, lerne Leute aus dem Twitch-Chat kennen und unterhalte dich nach dem Stream in #efter-showet weiter."][index];
    discordJoin.textContent = ['Del dit øjeblik på Discord ↗','Share your moment on Discord ↗','Teile deinen Moment auf Discord ↗'][index];
    discordCommunity.textContent = ['Se fællesskabet','Explore the community','Community entdecken'][index];
    discordTwitch.textContent = ['Se med på Twitch ↗','Watch on Twitch ↗','Auf Twitch zuschauen ↗'][index];
    facebookTitle.textContent = ['Like DJ FOLSOE på Facebook','Like DJ FOLSOE on Facebook','DJ FOLSOE auf Facebook liken'][index];
    facebookIntro.textContent = ['Følg med mellem udsendelserne. På min Facebook-side finder du showopslag, nyt fra DJ FOLSOEs musikunivers og musikminder, du kan snakke med om.','Keep up between streams. My Facebook page brings you show updates, news from DJ FOLSOE and music memories you can join in talking about.','Bleib auch zwischen den Streams auf dem Laufenden. Auf meiner Facebook-Seite findest du Ankündigungen, Neuigkeiten von DJ FOLSOE und Musikerinnerungen, über die du mitreden kannst.'][index];
    facebookDetail.textContent = ['Synes godt om siden, følg med, og skriv gerne en kommentar. Fortæl, hvilken sang der tager dig tilbage, eller del et opslag med en, du gerne vil have med til næste show.','Like the page, follow along and leave a comment if you feel like it. Tell me which song takes you back, or share a post with someone you’d like to bring along to the next show.','Gib der Seite ein „Gefällt mir“, folge ihr und schreib gern einen Kommentar. Erzähl mir, welcher Song dich zurückversetzt, oder teile einen Beitrag mit jemandem, den du zur nächsten Sendung mitbringen möchtest.'][index];
    facebookFollow.textContent = ['Giv siden et kæmpe like ↗','Give the page a big like ↗','Gib der Seite ein Like ↗'][index];
    facebookDiscord.textContent = ['Kom med på Discord ↗','Join us on Discord ↗','Komm auf unseren Discord ↗'][index];
    facebookTwitch.textContent = discordTwitch.textContent;
    show();
    if (!christmas || rendered === day + locale) return;
    ownTab.textContent = ['DJ FOLSOEs julekalender','DJ FOLSOE Christmas calendar','DJ FOLSOEs Adventskalender'][index];
    cosmoTab.textContent = ['DJ Cosmos juleshow','DJ Cosmo’s Christmas shows','DJ Cosmos Weihnachtsshows'][index];
    cosmoTitle.textContent = ['DJ Cosmos Juleshow · se med og vær med','DJ Cosmo’s Christmas Show · watch and join in','DJ Cosmos Weihnachtsshow · zuschauen und mitmachen'][index];
    cosmoTime.textContent = day === '2026-12-20' ? ['I dag, søndag 20. december, går DJ Cosmo live kl. 16.00 (dansk tid)','Today, Sunday 20 December, DJ Cosmo goes live at 16:00 (Copenhagen time)','Heute, Sonntag, 20. Dezember, geht DJ Cosmo um 16 Uhr live (Kopenhagener Zeit)'][index] : ['1.–24. december 2026 · man.–fre. kl. 16–18 · lør.–søn. fra kl. 12 (dansk tid)','1–24 December 2026 · Mon–Fri 16:00–18:00 · Sat–Sun from 12:00 (Copenhagen time)','1.–24. Dezember 2026 · Mo.–Fr. 16–18 Uhr · Sa.–So. ab 12 Uhr (Kopenhagener Zeit)'][index];
    cosmoDescription.textContent = ['Skriv !deltag i DJ Cosmos Twitch-chat, når en runde er åben. Tilmeld dig igen i hver runde, og svar inden to minutter, hvis du vinder.','Type !deltag in DJ Cosmo’s Twitch chat when entries open. Enter each round separately and reply within two minutes if you win.','Schreib !deltag in DJ Cosmos Twitch-Chat, sobald die Runde offen ist. Melde dich jede Runde neu an und antworte bei einem Gewinn innerhalb von zwei Minuten.'][index];
    cosmoInvitation.textContent = [
      'På djcosmo.dk finder du hele programmet, gavehjulet og juleværkstedet. Lav din egen nisse eller send et personligt julepostkort, inden du hopper ind på DJCOSMODK.',
      'Visit djcosmo.dk for the full schedule, prize wheel and Christmas workshop. Make your own elf or send a personalised Christmas card before joining DJCOSMODK.',
      'Auf djcosmo.dk findest du das Programm, das Glücksrad und die Weihnachtswerkstatt. Gestalte deinen Wichtel oder verschicke eine persönliche Weihnachtskarte, bevor du bei DJCOSMODK reinschaust.'
    ][index];
    const highlights = [
      ['Skriv !deltag i Twitch-chatten, når en runde åbner. Det er gratis at deltage efter konkurrencens vilkår.', 'Prøv gavehjulet på juleshowets side, eller kig i juleværkstedet, hvor du kan lave din egen nisse og sende et personligt julepostkort.'],
      ['Type !deltag in Twitch chat when a round opens. Entry is free under the competition rules.', 'Try the prize wheel on the show page, or visit the Christmas workshop to create an elf and send a personalised Christmas card.'],
      ['Schreib !deltag in den Twitch-Chat, sobald eine Runde beginnt. Die Teilnahme ist gemäß den Teilnahmebedingungen kostenlos.', 'Probiere das Glücksrad auf der Showseite aus oder gestalte in der Weihnachtswerkstatt einen Wichtel und eine persönliche Weihnachtskarte.']
    ][index];
    cosmoDetailsTitle.textContent = ['Mere om DJ Cosmos juleshow','More about DJ Cosmo’s Christmas show','Mehr zu DJ Cosmos Weihnachtsshow'][index];
    cosmoMore.textContent = ['Mere om showet','More about the show','Mehr zur Show'][index];
    cosmoClose.textContent = ['Luk','Close','Schließen'][index];
    cosmoHighlights.replaceChildren(...highlights.map(text => {
      const item = node('li');
      item.textContent = text;
      return item;
    }));
    cosmoWorkshop.textContent = ['Lav din egen nisse','Make your own elf','Gestalte deinen Wichtel'][index];
    cosmoPostcard.textContent = ['Send et julepostkort','Send a Christmas card','Sende eine Weihnachtskarte'][index];
    cosmoProgram.textContent = ['Program hos DJ Cosmo','DJ Cosmo’s programme','Programm bei DJ Cosmo'][index];
    cosmoRules.textContent = ['Konkurrencevilkår','Competition rules','Teilnahmebedingungen'][index];
    posterLink.setAttribute('aria-label',cosmoProgram.textContent);
    cosmoLink.textContent = ['Se DJCOSMODK på Twitch','Watch DJCOSMODK on Twitch','DJCOSMODK auf Twitch ansehen'][index];
    poster.alt = ['DJ Cosmos julebanner med julefigurer og gavehjul','DJ Cosmo Christmas banner with festive characters and a prize wheel','DJ Cosmos Weihnachtsbanner mit Weihnachtsfiguren und Glücksrad'][index];
    rendered = day + locale;
    const row = calendar[day];
    kicker.textContent = ['JULEKALENDER · DJ FOLSOE','CHRISTMAS CALENDAR · DJ FOLSOE','ADVENTSKALENDER · DJ FOLSOE'][index];
    title.textContent = ['Nisserne og den sidste Karen Volf-småkage','The Elves and the Last Karen Volf Cookie','Die Wichtel und der letzte Karen-Volf-Keks'][index];
    const previous = recaps.findLast(([date]) => date <= day);
    recap.hidden = !row || !previous;
    recapTitle.textContent = ['Det er sket indtil nu','The story so far','Was bisher geschah'][index];
    recapText.textContent = previous?.[1][index] ?? '';
    const adventTeaser = [
      'Lyset går midt i anden advent, og en blinkende pil peger mod det gamle TV bag studiets logo. Hvorfor lyser dioden, når stikket er trukket ud, og hvad har den røde sok med det hele at gøre?',
      'The lights go out on the second Sunday of Advent. A flashing arrow points to the old TV behind the studio logo. Why is its indicator still lit when it is unplugged, and what does the red sock have to do with it?',
      'Mitten am zweiten Advent fällt das Licht aus. Ein blinkender Pfeil zeigt zum alten Fernseher hinter dem Studiologo. Warum leuchtet die Diode, obwohl der Stecker gezogen ist, und was hat die rote Socke damit zu tun?'
    ];
    description.textContent = row ? (day === '2026-12-06' ? adventTeaser[index] : row.teaser[index]) : [
      'Uret er gået i stå, og der mangler en krumme. Første afsnit åbner søndag 29. november, og historien fortsætter hver dag til juleaften.',
      'The clock has stopped and a crumb is missing. The first episode opens Sunday 29 November, with a new chapter daily until Christmas Eve.',
      'Die Uhr steht still und ein Krümel fehlt. Die erste Folge öffnet am Sonntag, 29. November. Bis Heiligabend folgt jeden Tag ein neues Kapitel.'
    ][index];
    episodeLine.textContent = row ? ['Dagens afsnit','Today’s episode','Heutige Folge'][index] + ' · ' + row.title[index] : [
      'Premiere · 1. søndag i advent','Premiere · First Sunday of Advent','Premiere · 1. Advent'
    ][index];
    primary.textContent = row ? ['Læs dagens afsnit','Read today’s episode','Heutige Folge lesen'][index] : ['Se julekalenderen','See the calendar','Zum Adventskalender'][index];
    primary.href = row ? base + '&episode=' + day + '#episode-heading' : base;
    cast.textContent = ['Mød nisseholdet','Meet the elves','Das Wichtelteam kennenlernen'][index];
    cast.href = base + '#jul-medvirkende';
    scheduleTitle.textContent = ['Fire adventssøndage','Four Advent Sundays','Vier Adventssonntage'][index];
    dates.replaceChildren(...adventDates.map(([date,episode]) => {
      const unlocked = date <= day;
      const tile = node('li');
      const label = node(unlocked ? 'a' : 'span');
      if (unlocked) label.href = base + '&episode=' + date + '#episode-heading';
      const candle = node('b','station-advent-candle');
      candle.setAttribute('aria-hidden','true');
      candle.dataset.lit = String(unlocked);
      const name = node('strong');
      name.textContent = adventLabel(episode.advent,index);
      const stamp = node('time');
      stamp.dateTime = date;
      stamp.textContent = format.format(new Date(date + 'T12:00:00Z'));
      label.append(candle,name,stamp);
      tile.append(label);
      return tile;
    }));
  }

  function adventLabel(number,index) {
    return [number + '. advent','Advent ' + number,number + '. Advent'][index];
  }
  new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  document.addEventListener('visibilitychange',() => { if (!document.hidden) update(); });
  setInterval(() => { if (!document.hidden) update(); },60000);
  update();
  const endCampaign=Date.parse('2026-12-25T00:00:00+01:00');
  if(Date.now()<endCampaign)setTimeout(update,endCampaign-Date.now());
})();


