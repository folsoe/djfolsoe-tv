(() => {
  const panel = document.getElementById('jule-top-20');
  if (!panel) return;
  const labels = {
    title: ['DJ FOLSOEs Jule-Top 20', 'DJ FOLSOE’s Christmas Top 20', 'DJ FOLSOEs Weihnachts-Top-20'],
    open: ['Åbn julegaven', 'Open the Christmas gift', 'Weihnachtsgeschenk öffnen'],
    close: ['Luk julegaven', 'Close the Christmas gift', 'Weihnachtsgeschenk schließen'],
    lead: ['20 julesange fra DJ FOLSOEs Spotify-showplaylister i uge 48 og 49 i 2026.', '20 Christmas songs from DJ FOLSOE’s Spotify show playlists for weeks 48 and 49 of 2026.', '20 Weihnachtslieder aus DJ FOLSOEs Spotify-Showplaylists der Kalenderwochen 48 und 49 im Jahr 2026.'],
    method: ['Alle 20 sange optræder én gang og står alfabetisk efter titel. Optællingen bygger på forekomster på playlisterne. Uge 49 er den planlagte Retro Hits-playliste til 6. december.', 'All 20 songs appear once and are listed alphabetically by title. The count is based on playlist appearances. Week 49 is the planned Retro Hits playlist for 6 December.', 'Alle 20 Songs kommen je einmal vor und sind alphabetisch nach Titel sortiert. Gezählt werden Einträge in den Playlists. Die Liste für KW 49 ist für Retro Hits am 6. Dezember vorgesehen.'],
    week: ['Uge', 'Week', 'KW'],
    source: ['Retro Hits på Spotify · uge', 'Retro Hits on Spotify · week', 'Retro Hits auf Spotify · KW']
  };
  const details = panel.querySelector('details');
  const refresh = () => {
    const index = Math.max(0, ['da','en','de'].indexOf(document.documentElement.lang.slice(0,2)));
    for (const element of panel.querySelectorAll('[data-christmas-chart]')) {
      const key = element.dataset.christmasChart;
      element.textContent = labels[key === 'open' && details.open ? 'close' : key][index];
    }
  };
  details.addEventListener('toggle', refresh);
  new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  refresh();
})();
