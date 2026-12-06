(() => {
  'use strict';
  const playlists = document.querySelector('[data-djf-playlists][data-playlist-show]');
  if (!playlists) return;

  const show = playlists.dataset.playlistShow;
  const languages = ['da', 'en', 'de'];
  const text = {
    heading: ['Ugens spilleliste', 'This week’s running order', 'Spielreihenfolge der Woche'],
    week: ['Uge', 'Week', 'Woche'],
    year: ['År for nummerets første udgivelse', 'Year the track was first released', 'Jahr der Erstveröffentlichung des Titels'],
    intro: ['I samme rækkefølge som på Spotify, med historier og årstal ved udvalgte numre.', 'In Spotify order, with stories and years for selected tracks.', 'In Spotify-Reihenfolge, mit Geschichten und Jahreszahlen zu ausgewählten Titeln.'],
    source: ['Kilde ↗', 'Source ↗', 'Quelle ↗'],
  };
  const section = document.createElement('section');
  section.id = 'ugens-spilleliste';
  section.className = 'djf-weekly-tracklist';
  section.hidden = true;
  section.setAttribute('aria-labelledby', 'ugens-spilleliste-titel');
  const showHeader = document.querySelector('.page-hero');
  (showHeader || playlists).after(section);

  function node(tag, value, className) {
    const element = document.createElement(tag);
    if (value) element.textContent = value;
    if (className) element.className = className;
    return element;
  }

  let bulletin;
  function render() {
    const active = bulletin && Date.now() >= Date.parse(bulletin.publishedAt) && Date.now() < Date.parse(bulletin.expiresAt);
    if (!active) {
      section.hidden = true;
      section.replaceChildren();
      return;
    }
    const lang = Math.max(0, languages.indexOf(document.documentElement.lang.split('-')[0]));
    const title = node('h2', text.heading[lang]);
    title.id = 'ugens-spilleliste-titel';
    const list = node('ol', '', 'djf-tracklist-rows');
    for (const track of bulletin.tracks[show]) {
      const item = node('li');
      item.id = 'nummer-' + track.id;
      const identity = node('div', '', 'djf-track-identity');
      identity.append(node('h3', track.title), node('p', track.artist));
      const year = node('span', Number.isInteger(track.year) ? String(track.year) : '', 'djf-track-year');
      if (track.year) year.setAttribute('aria-label', text.year[lang] + ' ' + track.year);
      const story = node('div', '', 'djf-track-story');
      if (track.story) story.append(node('p', track.story[lang]));
      const source = track.sources?.find(url => typeof url === 'string' && url.startsWith('https://'));
      if (source) {
        const link = node('a', text.source[lang]);
        link.href = source;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        story.append(link);
      }
      item.append(identity, year, story);
      list.append(item);
    }
    section.replaceChildren(node('p', text.week[lang] + ' ' + bulletin.week.slice(-2), 'eyebrow'), title, node('p', text.intro[lang]), list);
    section.hidden = false;
  }

  window.addEventListener('djf:languagechange', render);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });

  async function load() {
    const [notes, spotify] = await Promise.all(['/assets/data/weekly-show-notes.json', '/assets/data/show-playlists.json'].map(async path => {
      const response = await fetch(path, { credentials: 'omit', cache: 'no-cache', signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error('Weekly playlist unavailable');
      return response.json();
    }));
    const tracks = notes.tracks?.[show];
    if (notes.schema !== 1 || notes.status !== 'published' || notes.week !== spotify.week || !/^\d{4}-W\d{2}$/.test(notes.week) ||
        !/^[A-Za-z0-9]{22}$/.test(spotify.shows?.[show]?.id || '') || notes.playlistIds?.[show] !== spotify.shows?.[show]?.id || !Array.isArray(tracks) || !tracks.length ||
        !tracks.every((track, index) => track.id === show + '-' + (index + 1) &&
          typeof track.title === 'string' && typeof track.artist === 'string' &&
          (track.year == null || (Number.isInteger(track.year) && track.year >= 1900 && track.year <= Number(notes.week.slice(0,4)))) &&
          (track.story == null || (Array.isArray(track.story) && track.story.length === languages.length && track.story.every(value => typeof value === 'string' && value.trim()))))) return;
    const now = Date.now();
    const expires = Date.parse(notes.expiresAt);
    if (!(Date.parse(notes.publishedAt) <= now && now < expires && expires - now < 15 * 86400000)) return;
    bulletin = notes;
    render();
    if (/^#(?:ugens-spilleliste|nummer-[a-z]+-\d+)$/.test(location.hash)) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: 'start' });
    }
    setTimeout(render, expires - now + 100);
  }
  load().catch(() => {});
})();
