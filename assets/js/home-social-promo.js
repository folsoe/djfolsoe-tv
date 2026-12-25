(() => {
  'use strict';
  const hero = document.querySelector('#main > .hero');
  if (!hero) return;
  const languages = ['da','en','de'];
  const node = (tag, cls) => {const e=document.createElement(tag);if(cls)e.className=cls;return e;};
  const wrapper=node('section','station-christmas-switch'), controls=node('div','station-christmas-controls'), pause=node('button','station-christmas-pause');
  pause.type='button';
  let active='discord',paused=false,languageIndex=0;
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

  const viewport=node('div','station-christmas-viewport');
  viewport.append(discord,facebook,fans);
  controls.append(discordTab,facebookTab,...fanTabs,pause);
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
  hero.before(wrapper);
  function show(){
    discord.inert=active!=='discord';
    facebook.inert=active!=='facebook';
    fans.hidden=!['chat','twitch'].includes(active);
    fans.dataset.slide=active;
    fanTabs[0].textContent=['DJ FOLSOE Chatfest','DJ FOLSOE Chat Party','DJ FOLSOE Chatparty'][languageIndex];
    fanTabs[1].textContent='DJ FOLSOE Twitch';
    fanTabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(active===['chat','twitch'][i])));
    fans.dispatchEvent(new Event('slide'));
    facebookTab.setAttribute('aria-pressed',String(active==='facebook'));
    discordTab.setAttribute('aria-pressed',String(active==='discord'));
    pause.textContent=(paused?['Start automatisk skift','Start rotation','Wechsel starten']:['Sæt skift på pause','Pause rotation','Wechsel pausieren'])[languageIndex];
  }
  discordTab.addEventListener('click',()=>{active='discord';show()});
  facebookTab.addEventListener('click',()=>{active='facebook';show()});
  pause.addEventListener('click',()=>{paused=!paused;show()});
  setInterval(()=>{if(document.hidden||paused||viewport.contains(document.activeElement))return;const rotation=['discord','facebook'];if(fans.dataset.ready)rotation.push('chat','twitch');active=rotation[(rotation.indexOf(active)+1)%rotation.length];show();},12000);
  function update(){
    const index=Math.max(0,languages.indexOf(document.documentElement.lang.slice(0,2)));languageIndex=index;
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

  }
  new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  update();
})();
