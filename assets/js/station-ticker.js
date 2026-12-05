(() => {
  'use strict';
  const root = document.getElementById('station-ticker');
  if (!root) return;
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
    newest: ['NYT PÅ SIDEN','NEW ON SITE','NEU AUF DER SITE'],
    playlists: ['SPOTIFY','SPOTIFY','SPOTIFY'],
    community: ['DANSKE DJS','DANISH DJS','DÄNISCHE DJS'],
    video: ['TWITCH-VIDEO','TWITCH VIDEO','TWITCH-VIDEO'],
    channel: ['TWITCH','TWITCH','TWITCH'],
    support: ['VIPPS / MOBILEPAY','VIPPS / MOBILEPAY','VIPPS / MOBILEPAY'],
    social: ['SOCIALE MEDIER','SOCIAL MEDIA','SOCIAL MEDIA'],
    facebook: ['FACEBOOK','FACEBOOK','FACEBOOK'],
    breaking: ['BREAKING','BREAKING','BREAKING']
  };
  const listText = ['Ugens DJ FOLSOE-playlister og sanghistorier','Weekly DJ FOLSOE playlists and track stories','DJ FOLSOEs Wochenplaylists und Musikgeschichten'];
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

  let config = {}, news = null, own = {}, community = [];
  let activeId = '', breaking = null, breakTimer = 0, rotationTimer = 0;
  let partnerBusy = false, lastPoll = 0, lastVideoPoll = 0;
  const seen = new Set();
  const partnerData = new Map();
  const time = { live: 130000, stale: 300000, video: 900000, rotation: 7600, breaking: 18000 };
  function feed() {
    const confirmed = (config.schedule || []).filter(row => Date.parse(row.at) > Date.now()).sort((a,b) => Date.parse(a.at) - Date.parse(b.at))[0];
    const dateFormat = new Intl.DateTimeFormat(local(['da-DK','en-GB','de-DE']), {weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Copenhagen'});
    const nextShow = confirmed ? confirmed.title + ' · ' + dateFormat.format(new Date(confirmed.at)) :
      window.DJF_BRIDGE?.next(lang()) || local(['Tirsdag 18.30 · torsdag 19.00 · søndag 08.00','Tuesday 18:30 · Thursday 19:00 · Sunday 08:00','Dienstag 18:30 · Donnerstag 19:00 · Sonntag 08:00']);
    const sequence = [];
    if (own.live && Date.now() - own.received < 120000) sequence.push({id:'own-live',kind:'live',href:twitchUrl('djfolsoe'),text:own.title ? 'DJ FOLSOE · '+own.title : 'DJ FOLSOE'});
    const fresh = Date.now() - own.received < 120000;
    const number = new Intl.NumberFormat(local(['da-DK','en-GB','de-DE']));
    if (fresh && own.live && Number.isInteger(own.viewers) && own.viewers >= 0) sequence.push({id:'viewers',kind:'channel',href:twitchUrl('djfolsoe'),text:number.format(own.viewers)+' '+local(['seere lige nu','watching now','schauen gerade zu'])});
    if (fresh && Number.isInteger(own.followers) && own.followers >= 0) sequence.push({id:'followers',kind:'channel',href:twitchUrl('djfolsoe'),text:number.format(own.followers)+' '+local(['følgere på Twitch','Twitch followers','Twitch-Follower'])});
    if (nextShow) sequence.push({id:'schedule',kind:'schedule',href:'https://www.twitch.tv/djfolsoe/schedule',text:nextShow});
    sequence.push({id:'playlists',kind:'playlists',href:'#show-playlists',text:local(listText)});
    sequence.push({id:'news',kind:'newest',href:'#musiknyheder',text:news && copy(news.title) ? local(news.title) : local(siteText)});
    for (const row of community) sequence.push(row);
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
  function updateCommunity() {
    const now = Date.now();
    community = [];
    for (const [login, state] of partnerData) {
      if (state.live && now - state.checked < time.stale) community.push({id:'live-'+login,kind:'live',href:twitchUrl(login),text:state.name});
      if (state.video && now - state.videoAt < 2 * time.video) community.push({id:'vod-'+login,kind:'video',href:state.video.href,text:state.name + ' · ' + state.video.title});
      else if (!(state.live && now - state.checked < time.stale)) community.push({id:'channel-'+login,kind:'community',href:twitchUrl(login),text:state.name + ' · Twitch'});
    }
  }
  async function refreshCommunity() {
    const now = Date.now();
    if (partnerBusy || document.hidden || now - lastPoll < time.live) return;
    partnerBusy = true;
    lastPoll = now;
    const newVideo = now - lastVideoPoll >= time.video;
    if (newVideo) lastVideoPoll = now;
    try {
      const channels = (config.partners || []).filter(row => /^[a-z0-9_]{3,25}$/.test(row.login) && typeof row.name === 'string').slice(0, 8);
      await Promise.all(channels.map(async p => {
        const state = partnerData.get(p.login) || {name:p.name};
        partnerData.set(p.login,state);
        const base = 'https://decapi.me/twitch/';
        const responses = await Promise.allSettled([
          read(base+'uptime/'+p.login+'?offline_msg=offline', 'text'),
          ...(newVideo ? [read(base+'videos/'+p.login+'?limit=1&broadcast_type=all&video_format='+encodeURIComponent('${url}\t${title}'), 'text')] : [])
        ]);
        const v = responses[0].value?.trim();
        if (v === 'offline' || /^(?:\d+\s+(?:days?|hours?|minutes?|seconds?)(?:[, ]+| and |$))+$/i.test(v || '')) {
          state.live = v !== 'offline';
          state.checked = Date.now();
        }
        const raw = responses[1]?.value?.trim();
        if (raw) {
          const parts = raw.match(/^(https:\/\/(?:www\.)?twitch\.tv\/videos\/\d+)\s+([^\r\n]+)$/);
          if (parts) {
            state.video = {href:parts[1],title:parts[2]};
            state.videoAt = Date.now();
          }
        }
      }));
    } finally {
      partnerBusy = false;
      updateCommunity();
      if (!root.contains(document.activeElement)) render();
    }
  }
  window.addEventListener('djf:twitch-status', event => {
    const {status,payload} = event.detail || {};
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
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { renderClock(); updateCommunity(); render(); refreshCommunity(); } });

  const seasonalDate = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Copenhagen', month: 'numeric', day: 'numeric'
  });

  function renderLogoSeason(now) {
    const parts = seasonalDate.formatToParts(now);
    const month = Number(parts.find(part => part.type === 'month').value);
    const day = Number(parts.find(part => part.type === 'day').value);
    if (month === 12) root.dataset.logoSeason = day < 28 ? 'christmas' : 'new-year';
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
  read('/assets/data/station-ticker.json').then(data => {
    if (data.schema !== 1) return;
    config = data;
    render();
    refreshCommunity();
  }).catch(() => {});
  read('/assets/data/music-desk.json').then(data => {
    news = data.stories?.find(story => copy(story.title));
    render();
  }).catch(() => {});
  setInterval(() => { updateCommunity(); refreshCommunity(); }, time.live);
})();
