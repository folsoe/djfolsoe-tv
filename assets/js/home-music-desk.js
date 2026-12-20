(() => {
  'use strict';
  const root = document.querySelector('#musiknyheder');
  if (!root) return;

  const language = () => {
    const code = document.documentElement.lang?.slice(0, 2);
    return Math.max(0, ['da', 'en', 'de'].indexOf(code));
  };
  const labels = {
    nav: ['Musiknyheder', 'Music news', 'Musiknews'],
    kicker: ['DJ FOLSOE · MUSIKREDAKTION', 'DJ FOLSOE · MUSIC DESK', 'DJ FOLSOE · MUSIKREDAKTION'],
    title: ['Nyhedscenter Live','Music News Live','Musiknews Live'],
    intro: ['Nye udgivelser, lange DJ-sæt og historier om musikken, der finder vej tilbage til dansegulvet.', 'New releases, extended DJ sets and stories about music finding its way back to the dance floor.', 'Neue Veröffentlichungen, lange DJ-Sets und Geschichten über Musik, die den Weg zurück auf die Tanzfläche findet.'],
    detail: ['Læs historien', 'Read the story', 'Geschichte lesen'],
    sources: ['Kilder og lytning', 'Sources and listening links', 'Quellen und Hörtipps'],
    release: ['Ny single', 'New single', 'Neue Single'],
    set: ['DJ-sæt', 'DJ set', 'DJ-Set'],
    upcoming: ['På vej', 'Coming up', 'Demnächst'],
    related: ['Lyt videre hos DJ FOLSOE', 'Keep listening with DJ FOLSOE', 'Weiterhören bei DJ FOLSOE'],
    updated: ['Redaktionen opdateret', 'Last updated', 'Stand der Redaktion'],
    ep: ['Ny EP', 'New EP', 'Neue EP'],
    archive: ['Fra arkivet', 'From the archive', 'Aus dem Archiv'],
    station: ['DJ FOLSOE PÅ TWITCH', 'DJ FOLSOE ON TWITCH', 'DJ FOLSOE AUF TWITCH'],
    hero: ["Skru op for næste nummer.","Turn up the next track.","Dreh beim nächsten Track auf."],
    lead: ["Fra trance, der bygger sig op, til klubhits, hele chatten synger med på. Find næste show, lyt til ugens udvalg, og få historien bag numrene.","From slow-building trance to club hits the whole chat sings along to. Find the next show, hear this week’s picks and read the stories behind the tracks.","Von Trance mit langen Spannungsbögen bis zu Clubhits, bei denen der ganze Chat mitsingt. Finde die nächste Show, hör in unsere Wochenplaylists rein und entdecke die Geschichten hinter den Songs."],
    program: ['Se sendeplanen', 'See the schedule', 'Zum Sendeplan'],
    stories: ['Læs musiknyheder', 'Read music news', 'Musiknews lesen'],
    unavailable: ['Musiknyhederne kunne ikke hentes lige nu.', 'Music news is temporarily unavailable.', 'Musiknews sind gerade nicht verfügbar.']
  };
  const texts = (key, index) => labels[key]?.[index] ?? '';
  const node = (tag, value, cls) => {
    const el = document.createElement(tag);
    if (value) el.textContent = value;
    if (cls) el.className = cls;
    return el;
  };
  const validText = rows => Array.isArray(rows) && rows.length === 3 && rows.every(s => typeof s === 'string' && s.trim());
  const validLink = source => {
    try {
      const link = new URL(source.url);
      return link.protocol === 'https:' && !link.username && !link.password && typeof source.label === 'string';
    } catch { return false; }
  };
  const listening = {
    release: ['trance', '/music/trance/'],
    set: ['weekend', '/shows/weekend/'],
    ep: ['weekend', '/shows/weekend/'],
    archive: ['retro', '/archive/retro-hits/'],
    upcoming: ['popup', '/shows/']
  };
  const storyPhotos = {
    'tiesto-reflekt-2026':'tiesto', 'morten-london':'morten',
    'anna-lunoe-everything':'anna', washa:'club', 'sidney-bret':'set', 'andy-replica':'headphones',
    'northern-exposure':'sasha'
  };
  let entries = [];
  let failed = false;
  let updated = '';
  let fingerprint = '';
  let inFlight = false;
  let checked = 0;
  const interval = 180000;

  function render() {
    const index = language();
    const t = key => texts(key, index);
    for (const item of document.querySelectorAll('[data-music-desk-copy]')) {
      item.textContent = t(item.dataset.musicDeskCopy);
    }
    const results = root.querySelector('[data-music-desk-stories]');
    const dates = new Intl.DateTimeFormat(['da-DK','en-GB','de-DE'][index], { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    const dateline = root.querySelector('[data-music-desk-updated]');
    if (dateline) {
      dateline.hidden = !updated;
      if (updated) dateline.textContent = t('updated') + ' · ' + dates.format(new Date(updated+'T12:00:00Z'));
    }
    if (failed) {
      results.replaceChildren(node('p', t('unavailable')));
      return;
    }
    const open = new Set([...results.querySelectorAll('details[open]')].map(el => el.dataset.story));
    results.replaceChildren(...entries.map((story, position) => {
      const card = node('article', '', 'djf-desk-story');
      const [, href] = listening[story.kind];
      const photoKey = storyPhotos[story.id];
      const figure = node('figure', '', 'news-live-media station-news-photo');
      const displayTitle = story.title[index];
      const illustration = () => figure.replaceChildren(node('span', displayTitle, 'news-live-illustration'));
      let photo;
      if (validLink({url:story.image?.url,label:''})) {
        photo = node('img');photo.src = story.image.url;photo.alt = story.image.caption || '';
        photo.referrerPolicy = 'no-referrer';photo.loading = 'lazy';
      } else if (photoKey && window.djfEditorialPhoto) photo = window.djfEditorialPhoto(photoKey);
      if (photo) {
        photo.addEventListener('error', illustration, {once:true});
        const caption = node('figcaption', photo.alt);
        if (validLink({url:story.image?.credit,label:''})) {
          const credit = node('a', photo.alt + ' ↗');credit.href = story.image.credit;caption.replaceChildren(credit);
        }
        figure.append(photo, caption);
      } else illustration();
      card.append(figure);
      card.dataset.kind = story.kind;
      const metadata = node('div', '', 'djf-desk-meta');
      const time = node('time', dates.format(new Date(story.date + 'T12:00:00Z')));
      time.dateTime = story.date;
      metadata.append(node('span', t(story.kind)), time);
      const detail = node('details');
      detail.dataset.story = story.id;
      detail.open = open.has(story.id);
      detail.append(node('summary', t('detail')), node('p', story.story[index]));
      const sources = node('ul', '', 'djf-desk-sources');
      sources.setAttribute('aria-label', t('sources'));
      for (const source of story.sources) {
        const li = node('li');
        const link = node('a', source.label + ' ↗');
        link.href = source.url;
        li.append(link);
        sources.append(li);
      }
      const related = node('a', t('related'), 'station-desk-related');
      related.href = href;
      detail.append(related);
      card.append(metadata, node('h3', story.title[index]), node('p', story.intro[index]), detail, sources);
      return card;
    }));
  }
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  render();
  const dateOk = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value));
  async function refresh(){
    if (inFlight || document.hidden) return;
    inFlight = true;
    checked = Date.now();
    const controller = new AbortController();
    const deadline = setTimeout(() => controller.abort(), 7500);
    try {
      const response = await fetch('/assets/data/music-desk.json', { credentials: 'omit', cache: 'no-cache', signal: controller.signal });
      if (!response.ok) throw Error('Unavailable');
      const data = await response.json();
      if (data.schema !== 1 || !Array.isArray(data.stories)) throw Error('Invalid feed');
      const valid = data.stories.filter(item => item && typeof item.id === 'string' && ['release','set','ep','archive','upcoming'].includes(item.kind)
        && dateOk(item.date) && [item.title,item.intro,item.story].every(validText)
        && Array.isArray(item.sources) && item.sources.length && item.sources.every(validLink)).sort((a,b) => b.date.localeCompare(a.date)).slice(0, 6);
      if (!valid.length) throw Error('Empty feed');
      const stamp = dateOk(data.updated) ? data.updated : '';
      const signature = JSON.stringify([stamp, valid]);
      if (signature === fingerprint) return;
      updated = stamp;
      entries = valid;
      fingerprint = signature;
      failed = false;
      render();
    } catch {
      if (!entries.length && !failed) { failed = true; render(); }
    } finally {
      clearTimeout(deadline);
      inFlight = false;
    }
  }
  setInterval(refresh, interval);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && (!entries.length || Date.now()-checked >= interval)) refresh();
  });
  refresh();
})();
