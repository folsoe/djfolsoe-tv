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
  const description = node('p');
  const episodeLine = node('p','station-advent-episode');
  const actions = node('div','station-advent-actions');
  const primary = node('a','station-advent-primary');
  const cast = node('a','station-advent-cast');
  actions.append(primary,cast);
  copy.append(description,episodeLine,actions);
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
  controls.append(ownTab,cosmoTab,pause);
  const viewport = node('div','station-christmas-viewport');
  viewport.append(panel,cosmo);
  wrapper.append(controls,viewport);
  hero.before(wrapper);

  const promoEnds = Date.parse('2026-12-24T18:00:00+01:00');
  let available = false;
  let active = 'own';
  let paused = false;
  let languageIndex = 0;
  function show() {
    if (!available) active = 'own';
    const showCosmo = active === 'cosmo';
    panel.hidden = wrapper.hidden || showCosmo;
    cosmo.hidden = wrapper.hidden || !showCosmo;
    cosmo.classList.toggle('station-christmas-available',available);
    controls.hidden = !available;
    ownTab.setAttribute('aria-pressed',String(!showCosmo));
    cosmoTab.setAttribute('aria-pressed',String(showCosmo));
    pause.textContent = (paused
      ? ['Start automatisk skift','Start rotation','Wechsel starten']
      : ['Sæt skift på pause','Pause rotation','Wechsel pausieren'])[languageIndex];
  }
  ownTab.addEventListener('click',() => { active = 'own';show(); });
  cosmoTab.addEventListener('click',() => { active = 'cosmo';show(); });
  pause.addEventListener('click',() => { paused = !paused;show(); });
  setInterval(() => {
    if (wrapper.hidden || !available || document.hidden || paused ||
        (viewport.contains(document.activeElement) || cosmoDetails.open)) return;
    active = active === 'own' ? 'cosmo' : 'own';
    show();
  },12000);

  let rendered = '';
  function update() {
    const day = today();
    const locale = document.documentElement.lang.slice(0,2);
    const index = Math.max(0,languages.indexOf(locale));
    const format = new Intl.DateTimeFormat(locales[index],{day:'numeric',month:'short',timeZone:zone});
    const base = '/jul/?lang=' + languages[index];
    languageIndex = index;
    wrapper.hidden = day < '2026-11-28' || day > '2026-12-24';
    available = !wrapper.hidden && Date.now() < promoEnds;
    document.documentElement.classList.toggle('djf-jul-live',!wrapper.hidden);
    show();
    if (wrapper.hidden || rendered === day + locale) return;
    ownTab.textContent = ['DJ FOLSOEs julekalender','DJ FOLSOE Christmas calendar','DJ FOLSOEs Adventskalender'][index];
    cosmoTab.textContent = ['DJ Cosmos juleshow','DJ Cosmo’s Christmas shows','DJ Cosmos Weihnachtsshows'][index];
    cosmoTitle.textContent = ['DJ Cosmos Juleshow · se med og vær med','DJ Cosmo’s Christmas Show · watch and join in','DJ Cosmos Weihnachtsshow · zuschauen und mitmachen'][index];
    cosmoTime.textContent = ['1.–24. december 2026 · man.–fre. kl. 16–18 · lør.–søn. fra kl. 12 (dansk tid)','1–24 December 2026 · Mon–Fri 16:00–18:00 · Sat–Sun from 12:00 (Copenhagen time)','1.–24. Dezember 2026 · Mo.–Fr. 16–18 Uhr · Sa.–So. ab 12 Uhr (Kopenhagener Zeit)'][index];
    cosmoDescription.textContent = [
      'Sæt eftermiddagen af til DJ Cosmo: julemusik, livekonkurrencer og fællesskab i Twitch-chatten. Når Cosmo åbner en konkurrencerunde, kan du skrive !deltag i chatten.',
      'Spend the afternoon with DJ Cosmo for Christmas music, live giveaways and company in Twitch chat. Type !deltag in chat when Cosmo opens a competition round.',
      'Verbring den Nachmittag mit DJ Cosmo: Weihnachtsmusik, Gewinnrunden und Gesellschaft im Twitch-Chat. Wenn Cosmo eine Runde eröffnet, schreib !deltag in den Chat.'
    ][index];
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
    description.textContent = row ? row.teaser[index] : [
      'Uret er gået i stå, og der mangler en krumme. Første afsnit åbner søndag 29. november, og historien fortsætter hver dag til juleaften.',
      'The clock has stopped and a crumb is missing. The first episode opens Sunday 29 November, with a new chapter daily until Christmas Eve.',
      'Die Uhr steht still und ein Krümel fehlt. Die erste Folge öffnet am Sonntag, 29. November. Bis Heiligabend folgt jeden Tag ein neues Kapitel.'
    ][index];
    episodeLine.textContent = row ? (row.advent ? adventLabel(row.advent,index) + ' · ' : '') + row.title[index] : [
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
})();
