(() => {
  'use strict';
  const root = document.querySelector('[data-home-weekly-stories]');
  if (!root) return;

  let shows = [
    ['trance', 'Trance Tuesday', '/shows/trance-tuesday/'],
    ['eurodance', 'Classic Dance #90 #00', '/shows/eurodance/'],
    ['retro', 'Retro Hits', '/shows/retro-hits/'],
  ];
  const languages = ['da', 'en', 'de'];
  const words = {
    title: ['Ugens musikfortællinger', 'This week’s music stories', 'Musikgeschichten der Woche'],
    week: ['Uge', 'Week', 'Woche'],
    source: ['Kilde ↗', 'Source ↗', 'Quelle ↗'],
    spotify: ['Åbn ugens playliste ↗', 'Open this week’s playlist ↗', 'Playlist der Woche öffnen ↗'],
    show: ['Find showet →', 'Explore the show →', 'Zur Show →'],
    life: ['Musikminder', 'Music memories', 'Musikerinnerungen'],
    humor: ['Fra studiet · fiktiv', 'From the studio · fiction', 'Aus dem Studio · fiktiv'],
  };
  let bulletin, currentLists, launchLists; const previewAt=Date.parse('2026-12-29T00:00:00+01:00'), launchAt=Date.parse('2026-12-29T21:00:00+01:00');
  const languageIndex = () => Math.max(0, languages.indexOf(document.documentElement.lang.split('-')[0]));
  const copy = (values, lang) => Array.isArray(values) && typeof values[lang] === 'string' ? values[lang] : '';

  function node(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function link(label, href) {
    const anchor = node('a', label);
    anchor.href = href;
    if (href.startsWith('https:')) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    }
    return anchor;
  }

  function https(value) {
    try { return new URL(value).protocol === 'https:'; } catch { return false; }
  }

  function render() {
    if (!bulletin || Date.parse(bulletin.expiresAt) <= Date.now()) {
      root.hidden = true;
      return;
    }
    const lang = languageIndex();
    const featured = node('section', '', 'djf-home-week');
    const heading = node('h3', words.title[lang]);
    const grid = node('div', '', 'djf-home-week-grid');
    featured.append(node('p', words.week[lang] + ' ' + bulletin.week.slice(-2), 'djf-home-week-label'), heading, grid);
    const open = new Set([...root.querySelectorAll('details[open]')].map(item => item.dataset.story));
    let available=shows;
    if(bulletin.week==='2026-W53'){
      const december=[['popup','Pop Up · Morning Hits','/shows/pop-up/'],['tranceYearEnd','Trance Tuesday · 29/12','/shows/trance-tuesday/']];
      const january=[['weekend','Weekend · 02/01','/shows/weekend/'],['retro','Retro Hits · 03/01','/shows/retro-hits/'],['tranceLaunch','Trance Tuesday · 05/01','/shows/trance-tuesday/'],['eurodance','Classic Dance #90 #00 · 07/01','/shows/eurodance/']];
      available=(Date.now()<previewAt?december:Date.now()<launchAt?[...december,...january]:january).filter(([k])=>bulletin.playlistIds[k]===(k==='tranceLaunch'?launchLists?.shows?.trance?.id:january.some(([j])=>j===k)?launchLists?.shows?.[k]?.id:currentLists?.shows?.[k]?.id));
    }
    for (const [key, show, path] of available) {
      for (const story of (bulletin.shows?.[key] || []).slice(0,2)) {
        const card = node('article', '', 'news-live-week-card');
        const title = copy(story.headline, lang) || story.title;
        const figure = node('figure', '', 'news-live-media');
        const illustration = () => figure.replaceChildren(node('span', [story.artist,story.title].filter(Boolean).join(' · '), 'news-live-illustration'));
        const image = story.image;
        let photo;
        if (https(image?.url)) {
          photo = node('img');photo.src = image.url;photo.alt = image.caption || '';photo.loading = 'lazy';photo.referrerPolicy = 'no-referrer';
        } else if (story.artist === 'Sasha' && window.djfEditorialPhoto) {
          photo = window.djfEditorialPhoto('sasha-solo');
        }
        if (photo) {
          photo.addEventListener('error', illustration, {once:true});
          const caption = node('figcaption');
          caption.append(https(image?.credit) ? link(photo.alt + ' ↗', image.credit) : document.createTextNode(photo.alt));
          figure.append(photo, caption);
        } else illustration();
        const body = node('div', '', 'news-live-week-body');
        body.append(node('p', show, 'djf-home-week-label'), node('h4', title), node('p', copy(story.text,lang)));
        const detail = node('details');
        detail.dataset.story = story.id;
        detail.open = open.has(story.id);
        detail.append(node('summary', ['Læs hele historien','Read the full story','Ganze Geschichte lesen'][lang]));
        const paragraphs = story.editorial?.[lang];
        for (const paragraph of Array.isArray(paragraphs) ? paragraphs : [copy(story.longText,lang) || copy(story.text,lang)]) {
          if (typeof paragraph === 'string' && paragraph.trim()) detail.append(node('p', paragraph));
        }
        const actions = node('div', '', 'djf-home-week-actions');
        const sources = [...new Set((story.sources || []).filter(https))];
        sources.forEach((url,i) => actions.append(link(words.source[lang].replace(' ↗','') + (sources.length > 1 ? ' '+(i+1) : '') + ' ↗', url)));
        if (typeof story.trackId === 'string' && /^[a-zA-Z]+-\d+$/.test(story.trackId)) {
          actions.append(link(['Se nummeret i spillelisten →','Find it in the running order →','Zum Titel in der Trackliste →'][lang], bulletin.week==='2026-W53'?path+'#show-playlists':key==='christmas'||key==='christmasRetro'?story.moreUrl:path + '#nummer-' + story.trackId));
        }
        detail.append(actions);
        body.append(detail);
        card.append(figure, body);grid.append(card);
      }
    }
    root.replaceChildren(featured);
    root.hidden = !grid.childElementCount;
  }

  document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });
  window.addEventListener('djf:languagechange', render);
  const json = async path => {
    const response = await fetch(path, { credentials: 'omit', cache: 'no-cache', signal: AbortSignal.timeout(6000) });
    if (!response.ok) throw new Error('Data unavailable');
    return response.json();
  };
  Promise.allSettled([json('/assets/data/weekly-show-notes.json'), json('/assets/data/show-playlists.json'), json('/assets/data/launch-playlists-2027.json')])
    .then(([stories, lists, launch]) => {
      currentLists=lists.value; launchLists=launch.value;
      const data = stories.value;
      if(data?.week==='2026-W52')shows=[['retro','Retro Hits','/shows/retro-hits/'],['popup','Pop Up · Morning Hits','/shows/pop-up/'],['tranceYearEnd','Trance Tuesday','/shows/trance-tuesday/']];
      if (data?.week!=='2026-W53' && data?.playlistIds && (lists.value?.week !== data.week || shows.some(([show]) => lists.value.shows?.[show]?.id !== data.playlistIds[show]))) return;
      if (data?.schema !== 1 || data.status !== 'published' || !/^\d{4}-W\d{2}$/.test(data.week)) return;
      const now = Date.now(), from = Date.parse(data.publishedAt), until = Date.parse(data.expiresAt);
      if (!(from <= now && now < until && until - from <= 15 * 86400000)) return;
      bulletin = data;
      render();
      setTimeout(render, until - now + 100);
      for(const at of [previewAt,launchAt])if(at>now&&at<until)setTimeout(render,at-now+100);
    });
})();
