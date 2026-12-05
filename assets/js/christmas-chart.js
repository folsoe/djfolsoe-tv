(() => {
  const panel = document.getElementById('jule-top-20');
  if (!panel) return;
  const labels = {
    title: ['DJ FOLSOEs Jule-Top 20', 'DJ FOLSOE’s Christmas Top 20', 'DJ FOLSOEs Weihnachts-Top-20'],
    open: ['Åbn julegaven', 'Open the Christmas gift', 'Weihnachtsgeschenk öffnen'],
    close: ['Luk julegaven', 'Close the Christmas gift', 'Weihnachtsgeschenk schließen'],
    lead: ['20 julesange fra DJ FOLSOEs Spotify-showplaylister i uge 48 og 49 i 2026.', '20 Christmas songs from DJ FOLSOE’s Spotify show playlists for weeks 48 and 49 of 2026.', '20 Weihnachtslieder aus DJ FOLSOEs Spotify-Showplaylists der Kalenderwochen 48 und 49 im Jahr 2026.'],
    method: ['Placeringerne følger dokumenterede globale Spotify-streams for den mest streamede version af samme indspilning, som kilderne viser. Tallene er aflæst 5. december 2026 fra kilder med forskellige opdateringsdatoer. Uge 49 er den planlagte Retro Hits-playliste til 6. december.', 'Rankings use documented global Spotify streams for the most-streamed version of the same recording listed in the sources. Figures were collected on 5 December 2026 from sources with different update dates. Week 49 is the planned Retro Hits playlist for 6 December.', 'Die Reihenfolge folgt den belegten weltweiten Spotify-Streams der jeweils meistgestreamten Version derselben Aufnahme in den Quellen. Die Zahlen wurden am 5. Dezember 2026 aus Quellen mit unterschiedlichen Aktualisierungsdaten übernommen. KW 49 ist die geplante Retro-Hits-Playlist für den 6. Dezember.'],
    streams: ['Spotify-streams','Spotify streams','Spotify-Streams'],
    week: ['Uge', 'Week', 'KW'],
    source: ['Retro Hits på Spotify · uge', 'Retro Hits on Spotify · week', 'Retro Hits auf Spotify · KW']
  };
  const details = panel.querySelector('details');
  const refresh = () => {
    const index = Math.max(0, ['da','en','de'].indexOf(document.documentElement.lang.slice(0,2)));
    const number = new Intl.NumberFormat(['da-DK','en-GB','de-DE'][index]);
    for (const element of panel.querySelectorAll('[data-stream-count]')) {
      element.textContent = number.format(Number(element.dataset.streamCount));
    }
    for (const element of panel.querySelectorAll('[data-christmas-chart]')) {
      const key = element.dataset.christmasChart;
      element.textContent = labels[key === 'open' && details.open ? 'close' : key][index];
    }
  };
  details.addEventListener('toggle', refresh);
  new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  refresh();
})();
