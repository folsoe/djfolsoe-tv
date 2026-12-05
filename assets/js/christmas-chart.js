(() => {
  'use strict';
  const panel = document.getElementById('jule-top-20');
  if (!panel) return;
  const labels = {
    title: ['Julens 20 på Spotify','Christmas 20 on Spotify','Weihnachts-Top-20 auf Spotify'],
    lead: ['Julehits fra DJ FOLSOEs showplaylister, opdateret hver søndag.','Christmas hits from DJ FOLSOE’s show playlists, updated every Sunday.','Weihnachtshits aus DJ FOLSOEs Showplaylists, jeden Sonntag aktualisiert.'],
    method: ['Rangeringen bygger på dokumenterede globale Spotify-streams for den mest streamede version af samme indspilning i kilderne. Kilderne kan være opdateret på forskellige datoer.','The chart uses documented global Spotify streams for the most-streamed version of each recording in the sources. Sources may have different update dates.','Die Rangliste basiert auf belegten weltweiten Spotify-Streams der meistgestreamten Version derselben Aufnahme in den Quellen. Quellen können unterschiedliche Aktualisierungsdaten haben.'],
    streams: ['Spotify-streams','Spotify streams','Spotify-Streams'],
    week: ['Uge','Week','KW'],
    source: ['Showplayliste på Spotify · uge','Show playlist on Spotify · week','Showplaylist auf Spotify · KW'],
    updated: ['Senest opdateret','Last updated','Zuletzt aktualisiert']
  };
  const make = (tag, text, key) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (key) node.dataset.christmasChart = key;
    return node;
  };
  const isWeek = value => /^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/.test(value);
  const isSpotify = (value, kind) => new RegExp('^https://open\\.spotify\\.com/' + kind + '/[A-Za-z0-9]{22}$').test(value);
  const isSource = value => {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password;
    } catch { return false; }
  };
  const updated = panel.querySelector('[data-chart-updated]');
  let date = '2026-12-05';
  const refresh = () => {
    const index = Math.max(0, ['da','en','de'].indexOf(document.documentElement.lang.slice(0,2)));
    const locale = ['da-DK','en-GB','de-DE'][index];
    const number = new Intl.NumberFormat(locale);
    const day = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' });
    updated.textContent = labels.updated[index] + ' ' + day.format(new Date(date + 'T12:00:00Z'));
    for (const element of panel.querySelectorAll('[data-stream-count]')) {
      element.textContent = number.format(Number(element.dataset.streamCount));
    }
    for (const element of panel.querySelectorAll('[data-christmas-chart]')) {
      element.textContent = labels[element.dataset.christmasChart][index];
    }
  };
  const makeSong = song => {
    const row = make('li');
    const info = make('div');
    const title = make('strong', song.track ? null : song.title);
    if (song.track) {
      const listen = make('a', song.title);
      listen.href = song.track;
      title.append(listen);
    }
    info.append(title, make('span', song.artist));
    const meta = make('small');
    const stats = make('a');
    stats.href = song.source;
    const count = make('span');
    count.dataset.streamCount = song.streams;
    stats.append(count, ' ', make('span', '', 'streams'));
    meta.append(make('span', '', 'week'), ' ' + song.weeks.map(week => week.slice(-2)).join(', ') + ' · ', stats);
    row.append(info, meta);
    return row;
  };
  const makePlaylist = entry => {
    const link = make('a');
    link.href = entry.url;
    link.append(make('span', '', 'source'), ' ' + entry.week.slice(-2));
    return link;
  };
  async function loadChart() {
    try {
      const response = await fetch('/assets/data/christmas-chart.json', { cache: 'no-cache', credentials: 'omit' });
      if (!response.ok) return;
      const data = await response.json();
      if (data.schema !== 1 || !/^\d{4}-\d{2}-\d{2}$/.test(data.updated) || !Number.isFinite(Date.parse(data.updated)) ||
          !Array.isArray(data.songs) || data.songs.length !== 20 || !Array.isArray(data.playlists) || !data.playlists.length) return;
      if (!data.playlists.every(p => p && isWeek(p.week) && isSpotify(p.url, 'playlist')) ||
          !data.songs.every(s => s && typeof s.title === 'string' && s.title.trim() && typeof s.artist === 'string' && s.artist.trim() &&
            Number.isSafeInteger(s.streams) && s.streams > 0 && isSource(s.source) && (!s.track || isSpotify(s.track, 'track')) &&
            Array.isArray(s.weeks) && s.weeks.length && s.weeks.every(isWeek))) return;
      if (new Set(data.songs.map(s => (s.artist + '\\n' + s.title).toLowerCase())).size !== 20) return;
      date = data.updated;
      data.songs.sort((a,b) => b.streams - a.streams || a.title.localeCompare(b.title, 'da'));
      panel.querySelector('ol').replaceChildren(...data.songs.map(makeSong));
      panel.querySelector('.christmas-chart-sources').replaceChildren(...data.playlists.map(makePlaylist));
      refresh();
    } catch { /* The last published HTML remains readable. */ }
  }
  new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  refresh();
  loadChart();
})();
