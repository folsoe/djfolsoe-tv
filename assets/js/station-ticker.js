(() => {
  'use strict';
  const root = document.getElementById('station-ticker');
  if (!root || window.DJF_TICKER_READY || (root.closest('#djf-masthead') && !document.documentElement.hasAttribute('data-djf-header'))) return;
  window.DJF_TICKER_READY = true;
  const item = root.querySelector('[data-ticker-item]');
  const tag = root.querySelector('[data-ticker-tag]');
  const message = root.querySelector('[data-ticker-message]');
  const dayLabel = root.querySelector('[data-ticker-date]');
  const clock = root.querySelector('[data-ticker-time]');
  const arrow = root.querySelector('.station-ticker-arrow');
  const languages = ['da', 'en', 'de'];
  const labels = {
    schedule: ['SENDEPLAN','SCHEDULE','SENDEPLAN'],
    live: ['LIVE PÅ TWITCH','LIVE ON TWITCH','LIVE AUF TWITCH'],
    radar: ['TWITCH LIGE NU','TWITCH RIGHT NOW','TWITCH AKTUELL'],
    advent: ['DAGENS AFSNIT','TODAY’S EPISODE','FOLGE DES TAGES'],
    newest: ['NYT PÅ SIDEN','NEW ON THE SITE','NEU AUF DER WEBSITE'],
    playlists: ['SPOTIFY','SPOTIFY','SPOTIFY'],
    community: ['DANSKE DJS','DANISH DJS','DÄNISCHE DJS'],
    video: ['TWITCH-VIDEO','TWITCH VIDEO','TWITCH-VIDEO'],
    channel: ['TWITCH','TWITCH','TWITCH'],
    support: ['Vipps','Vipps','Vipps'],
    social: ['SOCIALE MEDIER','SOCIAL MEDIA','SOCIAL MEDIA'],
    facebook: ['FACEBOOK','FACEBOOK','FACEBOOK'],
    breaking: ['BREAKING','BREAKING','BREAKING']
  };
  const listText = ['Ugens DJ FOLSOE-playlister og sanghistorier','Weekly DJ FOLSOE playlists and track stories','DJ FOLSOEs Playlists der Woche und Geschichten zur Musik'];
  const siteText = ['Læs musiknyheder på folsoetv.dk','Read the latest music news on folsoetv.dk','Musiknachrichten auf folsoetv.dk lesen'];
  const facebookText = ['Følg DJ FOLSOE på Facebook','Follow DJ FOLSOE on Facebook','DJ FOLSOE auf Facebook folgen'];
  const local = values => values[lang()];
  const lang = () => Math.max(0, languages.indexOf(document.documentElement.lang.split('-')[0]));
  const copy = value => Array.isArray(value) && value.length === 3 && value.every(x => typeof x === 'string' && x.trim());
  const short = text => Array.from(String(text)).slice(0, 135).join('');
  const twitchUrl = login => 'https://www.twitch.tv/' + login;
  const safeUrl = value => {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      const url = new URL(value, location.origin);
      if (url.protocol !== 'https:') return '';
      if (url.origin === location.origin) url.searchParams.set('lang',languages[lang()]);
      const allowed = url.origin === location.origin || /^(?:(?:www\.)?twitch\.tv|(?:www\.)?facebook\.com|djcosmo\.dk|www\.tiktok\.com|www\.instagram\.com|open\.spotify\.com)$/.test(url.hostname);
      return allowed ? url.href : '';
    } catch { return ''; }
  };
  const timed = row => {
    const now = Date.now();
    return row && copy(row.text) && safeUrl(row.href) &&
      (!row.from || Date.parse(row.from) <= now) && (!row.until || now < Date.parse(row.until));
  };
  const read = async (url, type = 'json') => {
    const response = await fetch(url, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-cache', signal: AbortSignal.timeout(5500) });
    if (!response.ok) throw new Error('Ticker source unavailable');
    return response[type]();
  };

  let config = {}, news = null, own = {}, radarRoster = null;
  let activeId = '', breaking = null, breakTimer = 0, rotationTimer = 0;
  let partnerBusy = false, lastPoll = 0;
  const seen = new Set();
  const partnerData = new Map();
  const time = { live: 180000, stale: 360000, editorial: 300000, rotation: 7600, breaking: 18000 };
  const timeZone = 'Europe/Copenhagen';
  const copenhagenDay = new Intl.DateTimeFormat('sv-SE', {timeZone,year:'numeric',month:'2-digit',day:'2-digit'});
  function feed() {
    const confirmed = (window.DJF_BRIDGE && Date.now() >= Date.parse('2026-12-25T00:00:00+01:00') ? [] : (config.schedule || [])).filter(row => (!row.from || Date.parse(row.from)<=Date.now()) && Date.parse(row.at) > Date.now()).sort((a,b) => Date.parse(a.at) - Date.parse(b.at))[0];
    const dateFormat = new Intl.DateTimeFormat(local(['da-DK','en-GB','de-DE']), {weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Copenhagen'});
    const nextShow = confirmed ? confirmed.title + ' · ' + dateFormat.format(new Date(confirmed.at)) :
      window.DJF_BRIDGE?.next(lang()) || local(['Tirsdag 18.00 · torsdag 18.00 · søndag 08.00','Tuesday 18:00 · Thursday 18:00 · Sunday 08:00','Dienstag 18:00 · Donnerstag 18:00 · Sonntag 08:00']);
    const community = communityFeed();
    const sequence = [...community.live];
    if (own.live && Date.now() - own.received < time.live + 30000) sequence.push({id:'own-live',kind:'live',href:twitchUrl('djfolsoe'),text:own.title ? 'DJ FOLSOE · '+own.title : 'DJ FOLSOE'});
    const fresh = Date.now() - own.received < time.live + 30000;
    const number = new Intl.NumberFormat(local(['da-DK','en-GB','de-DE']));
    if (fresh && own.live && Number.isInteger(own.viewers) && own.viewers >= 0) sequence.push({id:'viewers',kind:'channel',href:twitchUrl('djfolsoe'),text:number.format(own.viewers)+' '+local(['seere lige nu','watching now','schauen gerade zu'])});
    if (fresh && Number.isInteger(own.followers) && own.followers >= 0) sequence.push({id:'followers',kind:'channel',href:twitchUrl('djfolsoe'),text:number.format(own.followers)+' '+local(['følgere på Twitch','Twitch followers','Twitch-Follower'])});
    if (nextShow) {
      const remaining = confirmed ? Math.ceil((Date.parse(confirmed.at) - Date.now()) / 60000) : 0;
      const eta = remaining > 0 && remaining <= 60 ? ' · ' + local([
        'om ' + remaining + ' min', 'in ' + remaining + ' min', 'in ' + remaining + ' Min.'
      ]) : '';
      sequence.push({id:'schedule',kind:'schedule',href:'https://www.twitch.tv/djfolsoe/schedule',text:nextShow + eta});
      if (confirmed?.href) sequence[sequence.length - 1].href = confirmed.href;
    }
    if(window.DJF_BRIDGE && Date.now()>=window.DJF_BRIDGE.programmePromo){const p=window.DJF_BRIDGE.programme2027;const prefix=Date.now()<window.DJF_BRIDGE.programmeStart?local(['Fra 1/1 2027','From 1 Jan 2027','Ab 1.1.2027']):local(['Fast program','Weekly line-up','Wochenprogramm']);for(const row of p)sequence.push({id:'programme-'+row.key,kind:'schedule',href:row.path,text:prefix+' · '+row.days[lang()]+' '+row.start+'–'+row.end+' · '+row.title});}
    if (community.status) sequence.push(community.status);
    sequence.push({id:'playlists',kind:'playlists',href:'#show-playlists',text:local(listText)});
    sequence.push({id:'news',kind:'newest',href:'#musiknyheder',text:news && copy(news.title) ? local(news.title) : local(siteText)});
    sequence.push(...community.channels);
    for (const row of (config.editorial || []).filter(timed)) {
      if (!sequence.some(entry => entry.href === row.href)) sequence.push({...row,text:local(row.text)});
    }
    if (safeUrl(config.facebook?.profile)) {
      const posts = (config.facebook?.posts || []).filter(timed);
      if (posts.length) for (const post of posts) sequence.push({...post,kind:'facebook',text:local(post.text)});
      else sequence.push({id:'facebook',kind:'facebook',href:config.facebook.profile,text:local(facebookText)});
    }
    sequence.push(
      {id:'support',kind:'support',text:local(['Støt streamen · 1267PN','Support the stream · 1267PN','Stream unterstützen · 1267PN'])},
      {id:'tiktok',kind:'social',href:'https://www.tiktok.com/@folsoesune',text:'TikTok · @folsoesune'},
      {id:'instagram',kind:'social',href:'https://www.instagram.com/folsoesune/',text:'Instagram · @folsoesune'}
    );
    return sequence;
  }
  function render(step = false) {
    const rows = feed();
    const index = rows.findIndex(row => row.id === activeId);
    if (!breaking && step) activeId = rows[(index + 1) % rows.length].id;
    const row = breaking || rows.find(entry => entry.id === activeId) || rows[0];
    const identity = row.id + ':' + lang() + ':' + row.text;
    if (item.dataset.tickerKey !== identity) {
      item.dataset.tickerKey = identity;
      if (!breaking) activeId = row.id;
      root.dataset.mode = row.kind;
      tag.textContent = labels[row.kind]?.[lang()] || labels.newest[lang()];
      if(row.kind==='support'){const icon=document.createElement('img');icon.src='/assets/img/vipps-dk-blue.png';icon.alt='';icon.width=20;icon.height=20;icon.style.cssText='vertical-align:middle;margin-right:6px';tag.prepend(icon);}
      message.textContent = short(row.text);
      const href = safeUrl(row.href);
      if (href) item.href = href;
      else item.removeAttribute('href');
      arrow.hidden = !href;
    }
  }
  function once(id) {
    if (seen.has(id)) return false;
    seen.add(id);
    try {
      const key = 'djf.ticker.' + id;
      if (sessionStorage.getItem(key)) return false;
      sessionStorage.setItem(key, '1');
    } catch {}
    return true;
  }
  function announce(row) {
    if (breaking || document.hidden || root.contains(document.activeElement) || !once(row.id)) return;
    breaking = {...row,kind:'breaking'};
    render();
    clearTimeout(breakTimer);
    breakTimer = setTimeout(() => { breaking = null; render(); restart(); }, time.breaking);
  }
  function restart() {
    clearInterval(rotationTimer);
    rotationTimer = setInterval(() => {
      if (document.hidden) return;
      const urgent = (config.breaking || []).find(row => timed(row) && row.from && row.until);
      if (urgent) announce({...urgent,text:local(urgent.text)});
      if (!root.contains(document.activeElement)) render(true);
    }, time.rotation);
  }
  // A curated directory, not the unfiltered Danish Twitch ranking.
  // Existing DJ FOLSOE partners are a fallback if the shared directory is unavailable.
  const baseline = new Set(['djcosmodk','djkessedk','djzagi','dj_elle','d1rtygrooves','djmortenharald','dj_onkelmike99','djsaschadk','dj_pede','djnikolaijensen']);
  const validChannel = row => row && /^[a-z0-9_]{3,25}$/.test(row.login) && typeof row.name === 'string' && row.name.trim() && row.name.length <= 60;
  const trackable = () => [...new Map((radarRoster || (config.partners || []).filter(r=>baseline.has(r.login))).filter(validChannel).map(r=>[r.login,r])).values()].slice(0,30);
  // Research sources are channel-specific evidence only; never rendered in the public radar.
  const verifiedSource = r => r.source==='https://twitchtracker.com/'+r.login ||
    (typeof r.source==='string' && (
      /^https:\/\/www\.twitchmetrics\.net\/c\/\d+-([a-z0-9_]{3,25})$/.exec(r.source)?.[1]===r.login ||
      r.source==='https://streamdjs.com/djs/'+r.login.replace(/_/g,'-')
    ));
  function loadRoster(data) {
    if(data?.schema!==1 || !Array.isArray(data.channels) || !data.channels.length || data.channels.length>30) return false;
    const valid=data.channels.every(r=>validChannel(r)&&(baseline.has(r.login) && r.source==='existing-djfolsoe-radar' ||
      verifiedSource(r) && /^\d{4}-\d{2}-\d{2}$/.test(r.reviewedAt||'') && typeof r.evidence==='string' && r.evidence.trim().length>0));
    if(!valid || new Set(data.channels.map(r=>r.login)).size!==data.channels.length)return false;
    radarRoster=data.channels;return true;
  }
  // An actual on-air DJ broadcast requires both confirmed uptime AND the dedicated DJs category.
  // Music, Just Chatting, IRL, gaming and unavailable live category are never promoted.
  const isDjCategory = value => String(value||'').trim().toLowerCase()==='djs';
  const blocked = state => state?.status==='other' || state?.status==='unverifiedLive';
  const freshStatus = (state,now) => state && now-state.checked<time.stale ? state.status : 'unknown';
  window.DJF_STATION_RADAR={
    rows:()=>{const now=Date.now();return trackable().flatMap(channel=>{
      const state=partnerData.get(channel.login);
      if(blocked(state))return [];
      const status=freshStatus(state,now);
      return [{login:channel.login,name:channel.name,status,viewers:status==='live'&&Number.isSafeInteger(state.viewers)?state.viewers:null,title:status==='live'?state.title||'':''}];
    });},
    summary:()=>{const now=Date.now(),channels=trackable();let checked=0,live=0;
      for(const row of channels){const status=freshStatus(partnerData.get(row.login),now);if(['offline','live','other'].includes(status))checked++;if(status==='live')live++;}
      return {total:channels.length,checked,live};}
  };
  function communityFeed() {
    const now = Date.now();
    const candidates = trackable();
    const live = [];
    const channels = [];
    let checked = 0;
    for (const channel of candidates) {
      const state = partnerData.get(channel.login);
      const href = twitchUrl(channel.login);
      if (state && now - state.checked < time.stale) {
        if (['live','offline','other'].includes(state.status)) checked++;
        if (state.status==='live') {
          const viewers = Number.isSafeInteger(state.viewers) && state.viewers > 0 ?
            ' · ' + new Intl.NumberFormat(local(['da-DK','en-GB','de-DE'])).format(state.viewers) +
            local([' seere',' watching',' schauen zu']) : '';
          const title = state.title ? Array.from(state.title).slice(0, 73).join('') : '';
          live.push({id:'live-'+channel.login,kind:'live',href,text:channel.name + (title ? ' · ' + title : '') + viewers});
          continue;
        }
      }
      if(!blocked(state) && freshStatus(state,now)==='offline') channels.push({id:'channel-'+channel.login,kind:'community',href,
        text:channel.name + ' · ' + local(['besøg DJ-kanalen','visit the DJ channel','zum DJ-Kanal'])});
    }
    if (!candidates.length) return {live,channels};
    const totals = checked ? local([
      live.length + ' live · ' + checked + ' af ' + candidates.length + ' DJ-kanaler kontrolleret',
      live.length + ' live · ' + checked + ' of ' + candidates.length + ' DJ channels checked',
      live.length + ' live · ' + checked + ' von ' + candidates.length + ' DJ-Kanälen geprüft'
    ]) : local(['Live-status er midlertidigt utilgængelig','Live status is temporarily unavailable','Live-Status vorübergehend nicht verfügbar']);
    const offset = Math.floor(now / time.live) * 2;
    const featured = Array.from({length:Math.min(channels.length,2)}, (_, index) =>
      channels[(offset + index) % channels.length]);
    return {live,channels:featured,status:{id:'dj-radar',kind:'radar',href:'https://www.twitch.tv/directory/category/djs',text:totals}};
  }
  async function refreshCommunity() {
    const now = Date.now();
    if (partnerBusy || document.hidden || now - lastPoll < time.live) return;
    const channels = trackable();
    if (!channels.length) return;
    partnerBusy = true;
    lastPoll = now;
    const base = 'https://decapi.me/twitch/';
    const previouslyLive = new Set(communityFeed().live.map(row => row.id));
    const renderIfIdle = () => {
      if (root.contains(document.activeElement)) return;
      const firstNewLive = communityFeed().live.find(row => !previouslyLive.has(row.id));
      if (firstNewLive && !breaking) activeId = firstNewLive.id;
      render();
    };
    try {
      // A small bounded pool limits simultaneous requests even as the directory grows.
      let cursor=0;
      async function checkChannel(channel){
        const login=channel.login,previous=partnerData.get(login);
        try{
          const uptime=(await read(base+'uptime/'+login+'?offline_msg=offline','text')).trim();
          if(uptime==='offline'){partnerData.set(login,{status:'offline',checked:Date.now()});return;}
          if(!/^(?:\d+\s+(?:days?|hours?|minutes?|seconds?)(?:[, ]+| and |$))+$/i.test(uptime)){if(previous?.status==='live')partnerData.set(login,{status:'unverifiedLive',checked:Date.now()});return;}
          // Fail closed until the category is confirmed, even if the channel was DJ-live earlier.
          partnerData.set(login,{status:'unverifiedLive',checked:Date.now()});
          const category=(await read(base+'game/'+login,'text')).trim();
          if(!category || /^(?:\[?error|offline|no (?:user|channel)|invalid|unknown)|not found|unavailable/i.test(category))return;
          if(!isDjCategory(category)){partnerData.set(login,{status:'other',checked:Date.now()});return;}
          const state={status:'live',checked:Date.now()};
          partnerData.set(login,state);
          const [title,viewers]=await Promise.allSettled([read(base+'title/'+login,'text'),read(base+'viewercount/'+login,'text')]);
          if(title.status==='fulfilled'){
            const value=title.value.trim();if(value&&!/^(?:error|offline|no (?:user|channel)|invalid)/i.test(value))state.title=value;
          }
          if(viewers.status==='fulfilled'&&/^\d+$/.test(viewers.value.trim()))state.viewers=Number(viewers.value.trim());
          if(previous&&['offline','other'].includes(previous.status)&&now-previous.checked<time.stale){
            announce({id:'dj-live-'+login+'-'+Math.round(now/3600000),href:twitchUrl(login),
              text:channel.name+' · '+(state.title||local(['spiller live DJ-set','is playing a live DJ set','spielt ein Live-DJ-Set']))});
          }
        }catch{
          // Do not continue advertising an earlier live DJ set when uptime verification fails.
          if(previous?.status==='live')partnerData.set(login,{status:'unverifiedLive',checked:Date.now()});
        }
      }
      await Promise.allSettled(Array.from({length:Math.min(5,channels.length)},async()=>{while(cursor<channels.length)await checkChannel(channels[cursor++]);}));
    } finally {
      partnerBusy = false;
      window.dispatchEvent(new CustomEvent('djf:radar-updated'));
      renderIfIdle();
    }
  }
  window.addEventListener('djf:twitch-status', event => {
    const {status,payload} = event.detail || {};
    if(status !== 'live' && status !== 'offline') {own = {}; if(!root.contains(document.activeElement)) render(); return;}
    const previouslyOffline = own.status === 'offline';
    const stream = Array.isArray(payload?.data) ? payload.data[0] : payload?.data?.stream || payload?.data || payload?.stream || payload;
    const title = typeof stream?.title === 'string' ? stream.title.trim() : '';
    own = {status,live:status === 'live',title,received:Date.now(),viewers:stream?.viewer_count ?? payload?.viewerCount ?? payload?.viewers,followers:payload?.followerCount ?? payload?.followers};
    if (own.live && previouslyOffline) {
      const stamp = stream?.started_at || stream?.startedAt || new Date().toISOString().slice(0,10);
      announce({id:'on-air-'+stamp,href:twitchUrl('djfolsoe'),text:'DJ FOLSOE · ' + (title || local(['Vi er live','We are live','Wir sind live']))});
    }
    if (!root.contains(document.activeElement)) render();
  });
  window.addEventListener('djf:bridge', () => render());
  window.addEventListener('djf:languagechange', () => { render(); renderClock(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { renderClock(); render(); refreshCommunity(); refreshOwn(); } });

  const seasonalDate = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Copenhagen', month: 'numeric', day: 'numeric'
  });

  function renderLogoSeason(now) {
    const parts = seasonalDate.formatToParts(now);
    const month = Number(parts.find(part => part.type === 'month').value);
    const day = Number(parts.find(part => part.type === 'day').value);
    if (month === 12 && day >= 28) root.dataset.logoSeason = 'new-year';
    else delete root.dataset.logoSeason;
  }

  function renderClock() {
    const now = new Date();
    renderLogoSeason(now);
    const locale = local(['da-DK','en-GB','de-DE']);
    const timeZone = 'Europe/Copenhagen';
    clock.dateTime = now.toISOString();
    clock.textContent = new Intl.DateTimeFormat(locale, {timeZone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(now);
    dayLabel.textContent = new Intl.DateTimeFormat(locale, {timeZone,weekday:'short',day:'numeric',month:'short'}).format(now);
  }

  renderClock();
  setInterval(() => { if (!document.hidden) renderClock(); }, 15000);
  render();
  restart();
  function refreshEditorial() {
    Promise.allSettled([read('/assets/data/station-ticker.json'),read('/assets/data/dj-radar.json')]).then(([ticker,roster])=>{
      if(ticker.status==='fulfilled'&&ticker.value.schema===1)config=ticker.value;
      if(roster.status==='fulfilled')loadRoster(roster.value);
      if(!root.contains(document.activeElement))render();
      refreshCommunity();
    });
    read('/assets/data/music-desk.json').then(data => {
      news = data.stories?.find(story => copy(story.title));
      if (!root.contains(document.activeElement)) render();
    }).catch(() => {});
  }
  let ownBusy = false;
  async function refreshOwn() {
    if (document.getElementById('live-state') || ownBusy || document.hidden) return;
    if (typeof window.DJF_BRIDGE?.liveState !== 'function') return;
    ownBusy = true;
    try {
      const payload = await read('https://djfolsoe-tv-api.sunefolsoe.workers.dev/api/twitch');
      const status = window.DJF_BRIDGE.liveState(payload);
      window.dispatchEvent(new CustomEvent('djf:twitch-status',{detail:{status,payload}}));
    } catch { /* No status invented; the existing freshness gate expires stale data. */ }
    finally { ownBusy = false; }
  }
  refreshEditorial();
  refreshOwn();
  setInterval(() => { if (!document.hidden) refreshEditorial(); }, time.editorial);
  setInterval(() => {
    if (document.hidden) return;
    if (!root.contains(document.activeElement)) render();
    refreshCommunity();
    refreshOwn();
  }, time.live);
})();


