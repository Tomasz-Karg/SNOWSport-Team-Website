const root = document.body.dataset.root || './';
const currentPage = document.body.dataset.page || 'home';
const mailingListUrl =
  'https://lists.rwth-aachen.de/postorius/lists/' +
  'snowsport.lists.rwth-aachen.de/';
const hszUrl = 'https://hochschulsport.rwth-aachen.de/';
const gkUrl = 'https://www.gluehende-kante.de/';

const navigation = [
  { id: 'wintersport', label: 'Wintersport', path: 'wintersport/' },
  { id: 'lehrgaenge', label: 'Lehrgänge', path: 'lehrgaenge/' },
  { id: 'team', label: 'Das Team', path: 'team/' },
  { id: 'team-treff', label: 'Team-Treff', path: 'team-treff/' },
  { id: 'skiboerse', label: 'Skibörse', path: 'skiboerse/' },
  { id: 'gluehende-kante', label: 'Glühende Kante', path: 'gluehende-kante/' }
];

const navigationLinks = navigation.map(item => {
  const active = item.id === currentPage ? ' aria-current="page"' : '';
  return `<a href="${root}${item.path}"${active}>${item.label}</a>`;
}).join('');

const header = document.querySelector('[data-site-header]');
if (header) {
  header.className = 'site-header';
  header.innerHTML = `
    <div class="container header-inner">
      <a class="brand" href="${root}"
         aria-label="SNOWSport TEAM Aachen – Startseite">
        <img class="brand-logo"
             src="${root}assets/logos/snow-sport-team-black.svg"
             alt="" width="88" height="65">
      </a>
      <button class="menu-toggle" type="button" aria-controls="main-nav"
              aria-expanded="false">Menü <span aria-hidden="true">☰</span></button>
      <nav class="main-nav" id="main-nav" aria-label="Hauptnavigation">
        ${navigationLinks}
      </nav>
    </div>`;

  const menuButton = header.querySelector('.menu-toggle');
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    header.querySelector('.main-nav').classList.toggle('is-open', !isOpen);
  });
}

const footer = document.querySelector('[data-site-footer]');
if (footer) {
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container footer-inner">
      <div class="footer-top">
        <a class="footer-brand" href="${root}"
           aria-label="SNOWSport TEAM Aachen – Startseite">
          <img class="footer-logo"
               src="${root}assets/logos/snow-sport-team-black.svg"
               alt="" width="180" height="132">
        </a>
        <div class="footer-links">
          <strong>Dabei sein</strong>
          <a href="${root}team-treff/">Team-Treff besuchen</a>
          <a href="${mailingListUrl}">Mailingliste</a>
          <a href="${hszUrl}">Aachener Hochschulsport</a>
          <a href="${gkUrl}">Glühende Kante e.V.</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span data-current-year></span> SNOWSport TEAM Aachen</span>
        <div>
          <a href="${root}impressum/">Impressum</a>
          <span aria-hidden="true"> · </span>
          <a href="${root}datenschutz/">Datenschutz</a>
        </div>
      </div>
    </div>`;
  footer.querySelector('[data-current-year]').textContent = String(new Date().getFullYear());
}

const eventsList = document.querySelector('#events-list');
if (eventsList) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const events = Array.isArray(window.snowSportEvents) ? window.snowSportEvents : [];
  const upcomingEvents = events
    .filter(event => new Date(`${event.date}T12:00:00`) >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);
  eventsList.replaceChildren();
  for (const event of upcomingEvents) {
    const date = new Date(`${event.date}T12:00:00`);
    if (Number.isNaN(date.getTime())) continue;
    const row = document.createElement(event.href ? 'a' : 'article');
    row.className = 'event';
    if (event.href) row.href = `${root}${event.href}`;
    const dateBlock = document.createElement('time');
    dateBlock.className = 'event-date';
    dateBlock.dateTime = event.date;
    const day = document.createElement('span');
    day.className = 'event-day';
    day.textContent = new Intl.DateTimeFormat('de-DE', { day: '2-digit' }).format(date);
    const month = document.createElement('span');
    month.className = 'event-month';
    month.textContent = new Intl.DateTimeFormat('de-DE', {
      month: 'short', year: 'numeric'
    }).format(date);
    dateBlock.append(day, month);
    const details = document.createElement('div');
    details.className = 'event-details';
    const title = document.createElement('strong');
    title.textContent = event.title;
    const when = document.createElement('span');
    const weekday = new Intl.DateTimeFormat('de-DE', { weekday: 'long' }).format(date);
    when.textContent = `${weekday} · ${event.time} Uhr`;
    details.append(title, when);
    row.append(dateBlock, details);
    eventsList.append(row);
  }
  if (!eventsList.children.length) {
    const empty = document.createElement('p');
    empty.className = 'events-empty';
    empty.textContent = 'Neue Termine folgen.';
    eventsList.append(empty);
  }
}
