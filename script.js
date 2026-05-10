/* =========================================================
   TO DO LIST — КАРТА ЖИЗНИ
   Главный скрипт: карта, логика, localStorage
   ========================================================= */

// ======= СОСТОЯНИЕ ПРИЛОЖЕНИЯ =======
const STATE = {
  mode: 'journeys',
  selectedPlaceId: null,
  selectedJourneyId: null,
  placeFilter: 'all',
  journeyFilter: 'all',
  adultsVisible: false,
  markers: {},
  routeLayer: null,
  highlightLayers: []
};

// ======= LOCAL STORAGE =======
const LS_VISITED   = 'todoListVisitedPlaces';
const LS_COMPLETED = 'todoListCompletedJourneys';
const LS_YEARS     = 'todoListJourneyYears';   // { journeyId: "2026" }

function loadProgress() {
  const visited   = JSON.parse(localStorage.getItem(LS_VISITED)   || '[]');
  const completed = JSON.parse(localStorage.getItem(LS_COMPLETED)  || '[]');
  const years     = JSON.parse(localStorage.getItem(LS_YEARS)      || '{}');

  PLACES.forEach(p   => { p.visited    = visited.includes(p.id); });
  JOURNEYS.forEach(j => {
    j.completed   = completed.includes(j.id);
    j.plannedYear = years[String(j.id)] || '';
  });
}

function saveVisited() {
  localStorage.setItem(LS_VISITED, JSON.stringify(PLACES.filter(p => p.visited).map(p => p.id)));
}
function saveCompleted() {
  localStorage.setItem(LS_COMPLETED, JSON.stringify(JOURNEYS.filter(j => j.completed).map(j => j.id)));
}
function saveYears() {
  const map = {};
  JOURNEYS.forEach(j => { if (j.plannedYear) map[String(j.id)] = j.plannedYear; });
  localStorage.setItem(LS_YEARS, JSON.stringify(map));
}

// ======= HASH-РОУТИНГ (для шаринга ссылок) =======
function setHash(type, id) {
  // Меняем hash без перезагрузки и без записи в историю браузера
  history.replaceState(null, '', `#${type}-${id}`);
}

function clearHash() {
  history.replaceState(null, '', window.location.pathname + window.location.search);
}

function copyShareLink() {
  const url = window.location.href;
  navigator.clipboard.writeText(url).then(() => {
    showToast('🔗 Ссылка скопирована!');
  }).catch(() => {
    // Фоллбэк для старых браузеров
    const ta = document.createElement('textarea');
    ta.value = url;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('🔗 Ссылка скопирована!');
  });
}

function showToast(msg) {
  let toast = document.getElementById('share-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'share-toast';
    toast.className = 'share-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('share-toast--visible');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('share-toast--visible'), 2200);
}

// Открыть место/путешествие по hash при загрузке
function openFromHash() {
  const hash = window.location.hash; // '#place-12' или '#journey-3'
  if (!hash) return;

  const placeMatch   = hash.match(/^#place-(\d+)$/);
  const journeyMatch = hash.match(/^#journey-(\d+)$/);

  if (placeMatch) {
    const id = parseInt(placeMatch[1]);
    const place = PLACES.find(p => p.id === id);
    if (!place) return;
    // Если место 18+ — включить слайдер автоматически
    if (place.category === 'adults' && !STATE.adultsVisible) {
      STATE.adultsVisible = true;
      const btn   = document.getElementById('adults-toggle-btn');
      const label = btn?.closest('.adults-toggle')?.querySelector('.adults-toggle__label');
      btn?.classList.add('toggle-switch--on');
      btn?.setAttribute('aria-checked', 'true');
      label?.classList.add('adults-toggle__label--on');
      PLACES.forEach(p => { if (p.category === 'adults') STATE.markers[p.id]?.addTo(MAP); });
      renderPlacesList();
    }
    openPlaceDetail(id);
  } else if (journeyMatch) {
    const id = parseInt(journeyMatch[1]);
    const journey = JOURNEYS.find(j => j.id === id);
    if (!journey) return;
    // Если путешествие 18+ — включить слайдер
    if (journey.type === 'Adults Only' && !STATE.adultsVisible) {
      STATE.adultsVisible = true;
      const btn   = document.getElementById('adults-toggle-btn');
      const label = btn?.closest('.adults-toggle')?.querySelector('.adults-toggle__label');
      btn?.classList.add('toggle-switch--on');
      btn?.setAttribute('aria-checked', 'true');
      label?.classList.add('adults-toggle__label--on');
      PLACES.forEach(p => { if (p.category === 'adults') STATE.markers[p.id]?.addTo(MAP); });
      renderJourneysList();
    }
    selectJourney(id);
  }
}

let MAP;

function initMap() {
  MAP = L.map('map', { center: [20, 10], zoom: 2, zoomControl: true, attributionControl: false });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(MAP);

  L.control.attribution({ position: 'bottomright', prefix: false })
    .addAttribution('<span style="color:#555;font-size:10px">© OpenStreetMap contributors</span>')
    .addTo(MAP);

  addAllMarkers();
}

// ======= МАРКЕРЫ =======
function makeIcon(place) {
  const isVisited = place.visited;
  const isAdults  = place.category === 'adults';
  const color = isVisited ? '#555' : isAdults ? '#b06090' : '#4fc3c8';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 36" width="28" height="36">
    <defs><filter id="sh${place.id}" x="-50%" y="-50%" width="200%" height="200%">
      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="${color}" flood-opacity="0.5"/>
    </filter></defs>
    <path d="M14 2C8.48 2 4 6.48 4 12c0 7.5 10 22 10 22s10-14.5 10-22c0-5.52-4.48-10-10-10z"
          fill="${color}" filter="url(#sh${place.id})" opacity="${isVisited ? 0.5 : 1}"/>
    <circle cx="14" cy="12" r="5" fill="rgba(0,0,0,0.35)"/>
    <circle cx="14" cy="12" r="3" fill="white" opacity="${isVisited ? 0.4 : 0.9}"/>
  </svg>`;
  return L.divIcon({ html: svg, className: 'custom-marker', iconSize: [28,36], iconAnchor: [14,36], popupAnchor: [0,-36] });
}

function makeHighlightIcon(place) {
  const isVisited = place.visited;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 42" width="32" height="42">
    <defs><filter id="glow${place.id}" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="4" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter></defs>
    <path d="M16 2C9.37 2 4 7.37 4 14c0 9 12 26 12 26s12-17 12-26C28 7.37 22.63 2 16 2z"
          fill="${isVisited ? '#777' : '#e8c87a'}" filter="url(#glow${place.id})"/>
    <circle cx="16" cy="14" r="6" fill="rgba(0,0,0,0.4)"/>
    <circle cx="16" cy="14" r="4" fill="white" opacity="0.95"/>
  </svg>`;
  return L.divIcon({ html: svg, className: 'custom-marker', iconSize: [32,42], iconAnchor: [16,42], popupAnchor: [0,-42] });
}

function addAllMarkers() {
  PLACES.forEach(place => {
    const marker = L.marker([place.lat, place.lng], { icon: makeIcon(place), title: place.title });
    marker.bindPopup(makePopupContent(place), { maxWidth: 240 });
    marker.on('click', () => openPlaceDetail(place.id));
    if (place.category !== 'adults') marker.addTo(MAP);
    STATE.markers[place.id] = marker;
  });
}

function makePopupContent(place) {
  return `<div class="popup-title">${place.title}</div>
    <div class="popup-location">${place.location}, ${place.country}</div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
      <span class="tag tag--${place.category}">${place.category === 'adults' ? '18+' : 'Universal'}</span>
      <span style="font-size:11px;color:#c4a060;">WOW: ${place.wow}/10</span>
    </div>
    <button class="popup-open-btn" onclick="openPlaceDetail(${place.id})">Подробнее →</button>`;
}

function refreshMarkerIcon(placeId) {
  const place = PLACES.find(p => p.id === placeId);
  const marker = STATE.markers[placeId];
  if (place && marker) marker.setIcon(makeIcon(place));
}

// ======= МАРШРУТЫ ПУТЕШЕСТВИЙ =======
function drawJourneyRoute(journey) {
  clearJourneyRoute();
  const places = journey.placeIds.map(id => PLACES.find(p => p.id === id)).filter(Boolean);
  if (places.length < 2) return;

  const latlngs = places.map(p => [p.lat, p.lng]);
  STATE.routeLayer = L.polyline(latlngs, {
    color: '#c4a060', weight: 2, opacity: 0.7, dashArray: '8, 6', className: 'journey-route'
  }).addTo(MAP);

  journey.placeIds.forEach(id => {
    const marker = STATE.markers[id];
    if (!marker) return;
    const place = PLACES.find(p => p.id === id);
    marker.setIcon(makeHighlightIcon(place));
    if (!marker._map) marker.addTo(MAP);
  });

  MAP.fitBounds(L.latLngBounds(latlngs).pad(0.15), { animate: true, duration: 0.8 });
}

function clearJourneyRoute() {
  if (STATE.routeLayer) { MAP.removeLayer(STATE.routeLayer); STATE.routeLayer = null; }
  PLACES.forEach(p => {
    refreshMarkerIcon(p.id);
    if (p.category === 'adults' && !STATE.adultsVisible) {
      const m = STATE.markers[p.id];
      if (m && m._map) m.remove();
    }
  });
}

// ======= ПЕРЕКЛЮЧАТЕЛЬ 18+ =======
function toggleAdults() {
  STATE.adultsVisible = !STATE.adultsVisible;
  const btn   = document.getElementById('adults-toggle-btn');
  const label = btn.closest('.adults-toggle').querySelector('.adults-toggle__label');
  btn.classList.toggle('toggle-switch--on', STATE.adultsVisible);
  btn.setAttribute('aria-checked', STATE.adultsVisible);
  label.classList.toggle('adults-toggle__label--on', STATE.adultsVisible);

  PLACES.forEach(p => {
    if (p.category === 'adults') {
      const m = STATE.markers[p.id];
      if (m) STATE.adultsVisible ? m.addTo(MAP) : m.remove();
    }
  });

  if (STATE.mode === 'places')   renderPlacesList();
  if (STATE.mode === 'journeys') renderJourneysList();

  if (!STATE.adultsVisible && STATE.selectedJourneyId) {
    const j = JOURNEYS.find(j => j.id === STATE.selectedJourneyId);
    if (j && j.type === 'Adults Only') closeDetailPanel();
  }
  if (!STATE.adultsVisible && STATE.selectedPlaceId) {
    const p = PLACES.find(p => p.id === STATE.selectedPlaceId);
    if (p && p.category === 'adults') closeDetailPanel();
  }
}

// ======= ПЕРЕКЛЮЧЕНИЕ РЕЖИМОВ =======
function switchMode(mode) {
  STATE.mode = mode;
  STATE.selectedPlaceId = null;
  STATE.selectedJourneyId = null;

  document.getElementById('btn-places').classList.toggle('nav-btn--active', mode === 'places');
  document.getElementById('btn-journeys').classList.toggle('nav-btn--active', mode === 'journeys');
  document.getElementById('section-places').classList.toggle('hidden', mode !== 'places');
  document.getElementById('section-journeys').classList.toggle('hidden', mode !== 'journeys');

  closeDetailPanel();
  clearJourneyRoute();

  if (mode === 'places') {
    renderPlacesList();
    MAP.flyTo([20, 10], 2, { animate: true, duration: 1 });
  } else {
    renderJourneysList();
  }
}

// ======= СПИСОК МЕСТ =======
function filterPlaces(cat) {
  STATE.placeFilter = cat;
  document.querySelectorAll('#section-places .filter-btn').forEach(b =>
    b.classList.toggle('filter-btn--active', b.dataset.cat === cat));
  renderPlacesList();
}

function renderPlacesList() {
  const list = document.getElementById('places-list');
  const filtered = PLACES.filter(p => {
    if (p.category === 'adults' && !STATE.adultsVisible) return false;
    return STATE.placeFilter === 'all' || p.category === STATE.placeFilter;
  });

  list.innerHTML = filtered.map(place => `
    <div class="place-card place-card--${place.category}
         ${place.visited ? 'place-card--visited' : ''}
         ${STATE.selectedPlaceId === place.id ? 'place-card--active' : ''}"
         id="pcard-${place.id}" onclick="openPlaceDetail(${place.id})">
      <div class="place-card__header">
        <span class="place-card__num">${String(place.id).padStart(2,'0')}</span>
        <div class="place-card__info">
          <div class="place-card__title">${place.title}</div>
          <div class="place-card__location">${place.country}</div>
        </div>
      </div>
      <div class="place-card__meta">
        <span class="tag tag--${place.visited ? 'visited' : place.category}">
          ${place.visited ? '✓ Посещено' : place.category === 'adults' ? '18+' : 'Universal'}
        </span>
        <span class="wow-badge">★ ${place.wow}</span>
      </div>
    </div>`).join('');
}

// ======= СПИСОК ПУТЕШЕСТВИЙ =======
function filterJourneys(type) {
  STATE.journeyFilter = type;
  document.querySelectorAll('#section-journeys .filter-btn').forEach(b =>
    b.classList.toggle('filter-btn--active', b.dataset.jtype === type));
  renderJourneysList();
}

function renderJourneysList() {
  const list = document.getElementById('journeys-list');
  const filtered = JOURNEYS.filter(j => {
    if (j.type === 'Adults Only' && !STATE.adultsVisible) return false;
    return STATE.journeyFilter === 'all' || j.type === STATE.journeyFilter;
  });

  list.innerHTML = filtered.map(j => `
    <div class="journey-card ${j.completed ? 'journey-card--completed' : ''}
         ${STATE.selectedJourneyId === j.id ? 'journey-card--active' : ''}"
         id="jcard-${j.id}" onclick="selectJourney(${j.id})">
      <div class="journey-card__title">${j.title}</div>
      <div class="journey-card__meta">
        <span class="tag tag--${j.type === 'Adults Only' ? 'adults' : 'universal'}">
          ${j.type === 'Adults Only' ? '18+' : 'Universal'}
        </span>
        <span class="journey-card__month">${j.bestMonth}</span>
        <span class="journey-card__duration">${j.duration}</span>
        <span class="journey-card__places-count">${j.placeIds.length} мест${j.placeIds.length < 5 ? 'а' : ''}</span>
      </div>
      ${j.plannedYear ? `<div class="journey-card__year">📅 ${j.plannedYear}</div>` : ''}
      ${j.completed   ? `<div class="journey-card__done">✓ ЗАВЕРШЕНО</div>` : ''}
    </div>`).join('');
}

// ======= ДЕТАЛЬНАЯ ПАНЕЛЬ — МЕСТО =======
function openPlaceDetail(placeId) {
  const place = PLACES.find(p => p.id === placeId);
  if (!place) return;

  STATE.selectedPlaceId = placeId;
  setHash('place', placeId);  // обновляем URL

  document.querySelectorAll('.place-card').forEach(c => c.classList.remove('place-card--active'));
  const card = document.getElementById(`pcard-${placeId}`);
  if (card) { card.classList.add('place-card--active'); card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }

  MAP.setView([place.lat, place.lng], 6, { animate: true, duration: 0.6 });
  STATE.markers[placeId]?.openPopup();

  renderPlaceDetail(place);
  showDetailPanel();

  if (STATE.mode !== 'places') switchMode('places');
}

function renderPlaceDetail(place) {
  const stars = Array.from({length:10}, (_,i) =>
    `<span class="wow-star ${i < place.wow ? 'wow-star--lit':''}">★</span>`).join('');

  const priorityLabels = { 1: 'Высший', 2: 'Высокий', 3: 'Средний' };

  // Путешествия в которые входит это место
  const relatedJourneys = JOURNEYS.filter(j => j.placeIds.includes(place.id));
  const journeysHtml = relatedJourneys.length > 0
    ? relatedJourneys.map(j => `
        <div class="place-journey-link" onclick="selectJourney(${j.id})">
          <span class="place-journey-link__icon">◈</span>
          <span class="place-journey-link__name">${j.title}</span>
          <span class="place-journey-link__arrow">→</span>
        </div>`).join('')
    : `<div class="place-journey-none">Не входит ни в одно путешествие</div>`;

  // Фотографии
  const photosHtml = (place.photos && place.photos.length)
    ? `<div class="place-photos">${place.photos.map(ph => `
        <a href="${ph.url}" target="_blank" rel="noopener" class="place-photo-wrap">
          <img src="${ph.thumb}" alt="${ph.caption}" class="place-photo" loading="lazy"
               onerror="this.closest('.place-photo-wrap').style.display='none'"/>
          <span class="place-photo__caption">${ph.caption}</span>
        </a>`).join('')}</div>`
    : '';

  // Ссылки
  const linksHtml = (place.links && place.links.length)
    ? `<div class="place-links">${place.links.map(l => `
        <a href="${l.url}" target="_blank" rel="noopener" class="place-link">
          <span class="place-link__icon">${l.icon}</span>
          <span>${l.label}</span>
        </a>`).join('')}</div>`
    : '';

  document.getElementById('detail-panel-content').innerHTML = `
    <div class="place-detail__category" style="color:${place.category==='adults'?'#b06090':'#4fc3c8'}">
      ${place.category === 'adults' ? '◈ Adults Only' : '◎ Universal'}
    </div>
    <div class="share-row">
      <h2 class="place-detail__title">${place.title}</h2>
      <button class="share-btn" onclick="copyShareLink()" title="Поделиться ссылкой">
        <span class="share-btn__icon">↗</span>
      </button>
    </div>
    <p class="place-detail__location">${place.location} · ${place.country}</p>

    ${photosHtml}

    <div class="progress-bar-wrap">
      <div class="progress-bar-fill" style="width:${place.wow*10}%"></div>
    </div>
    <div class="detail-divider"></div>

    <div class="detail-row">
      <span class="detail-row__label">WOW Score</span>
      <div class="detail-row__value"><div class="wow-display">${stars}</div></div>
    </div>
    <div class="detail-row">
      <span class="detail-row__label">Лучший месяц</span>
      <span class="detail-row__value" style="color:#c4a060">${place.bestMonth}</span>
    </div>
    <div class="detail-row">
      <span class="detail-row__label">Магнит поездки</span>
      <span class="detail-row__value">${place.magnet}</span>
    </div>
    <div class="detail-row">
      <span class="detail-row__label">Приоритет</span>
      <span class="detail-row__value">${priorityLabels[place.priority]||'—'}</span>
    </div>
    <div class="detail-divider"></div>

    <p class="place-detail__description">${place.description}</p>

    ${linksHtml}
    <div class="detail-divider"></div>

    <p class="place-journeys-title">Входит в путешествия</p>
    ${journeysHtml}
    <div class="detail-divider"></div>

    <button class="visit-btn ${place.visited?'visit-btn--visited':''}"
            onclick="toggleVisited(${place.id})" id="visit-btn-${place.id}">
      ${place.visited ? '✓ Место посещено' : '+ Отметить как посещённое'}
    </button>`;
}

// ======= ДЕТАЛЬНАЯ ПАНЕЛЬ — ПУТЕШЕСТВИЕ =======
function selectJourney(journeyId) {
  const journey = JOURNEYS.find(j => j.id === journeyId);
  if (!journey) return;

  // Переключить в режим путешествий если нужно
  if (STATE.mode !== 'journeys') {
    STATE.mode = 'journeys';
    document.getElementById('btn-places').classList.remove('nav-btn--active');
    document.getElementById('btn-journeys').classList.add('nav-btn--active');
    document.getElementById('section-places').classList.add('hidden');
    document.getElementById('section-journeys').classList.remove('hidden');
    renderJourneysList();
  }

  STATE.selectedJourneyId = journeyId;
  setHash('journey', journeyId);  // обновляем URL

  document.querySelectorAll('.journey-card').forEach(c => c.classList.remove('journey-card--active'));
  const card = document.getElementById(`jcard-${journeyId}`);
  if (card) { card.classList.add('journey-card--active'); card.scrollIntoView({ behavior:'smooth', block:'nearest' }); }

  drawJourneyRoute(journey);
  renderJourneyDetail(journey);
  showDetailPanel();
}

function renderJourneyDetail(journey) {
  const isAdults    = journey.type === 'Adults Only';
  const badgeColor  = isAdults ? '#b06090' : '#4fc3c8';
  const badgeBg     = isAdults ? 'rgba(176,96,144,0.15)' : 'rgba(79,195,200,0.15)';
  const badgeBorder = isAdults ? 'rgba(176,96,144,0.4)'  : 'rgba(79,195,200,0.4)';

  const places = journey.placeIds.map(id => PLACES.find(p => p.id === id)).filter(Boolean);
  const visitedCount = places.filter(p => p.visited).length;

  const placesHtml = places.map(p => `
    <div class="journey-place-item" onclick="openPlaceDetail(${p.id})">
      <div class="journey-place-item__dot"
           style="background:${p.category==='adults'?'#b06090':'#4fc3c8'};${p.visited?'opacity:0.3':''}">
      </div>
      <span class="journey-place-item__name">${p.title}</span>
      <span class="journey-place-item__country">${p.country}</span>
      ${p.visited ? '<span style="font-size:10px;color:#c4a060">✓</span>' : ''}
    </div>`).join('');

  const currentYear = new Date().getFullYear();
  const yearValue   = journey.plannedYear || '';

  document.getElementById('detail-panel-content').innerHTML = `
    <div class="journey-detail__type-badge"
         style="color:${badgeColor};background:${badgeBg};border-color:${badgeBorder}">
      ${isAdults ? '◈ Adults Only' : '◎ Universal'}
    </div>
    <div class="share-row">
      <h2 class="journey-detail__title">${journey.title}</h2>
      <button class="share-btn" onclick="copyShareLink()" title="Поделиться ссылкой">
        <span class="share-btn__icon">↗</span>
      </button>
    </div>

    <div class="detail-row">
      <span class="detail-row__label">Лучший месяц</span>
      <span class="detail-row__value" style="color:#c4a060">${journey.bestMonth}</span>
    </div>
    <div class="detail-row">
      <span class="detail-row__label">Длительность</span>
      <span class="detail-row__value">${journey.duration}</span>
    </div>
    <div class="detail-row">
      <span class="detail-row__label">Мест посещено</span>
      <span class="detail-row__value">${visitedCount} из ${places.length}</span>
    </div>

    <div class="progress-bar-wrap">
      <div class="progress-bar-fill" style="width:${places.length?(visitedCount/places.length*100):0}%"></div>
    </div>

    <p class="journey-detail__description">${journey.description}</p>

    <!-- ===== ПЛАНИРУЕМЫЙ ГОД ===== -->
    <div class="year-field">
      <label class="year-field__label" for="year-input-${journey.id}">📅 Планируемый год</label>
      <div class="year-field__row">
        <input
          type="number"
          id="year-input-${journey.id}"
          class="year-field__input"
          placeholder="${currentYear}"
          min="${currentYear}"
          max="${currentYear + 30}"
          value="${yearValue}"
          oninput="onYearInput(${journey.id}, this.value)"
        />
        <button class="year-field__clear ${yearValue ? '' : 'hidden'}"
                id="year-clear-${journey.id}"
                onclick="clearJourneyYear(${journey.id})"
                title="Сбросить год">✕</button>
      </div>
    </div>

    <p class="journey-detail__places-title">Места маршрута</p>
    ${placesHtml}

    <button class="complete-btn ${journey.completed?'complete-btn--done':''}"
            onclick="toggleCompleted(${journey.id})" id="complete-btn-${journey.id}">
      ${journey.completed ? '✓ Путешествие завершено' : '✦ Отметить как завершённое'}
    </button>`;
}

// ======= ГОД ПУТЕШЕСТВИЯ =======
function onYearInput(journeyId, value) {
  const journey = JOURNEYS.find(j => j.id === journeyId);
  if (!journey) return;

  const year = parseInt(value);
  journey.plannedYear = (!value || isNaN(year)) ? '' : String(year);
  saveYears();
  renderJourneysList();

  const clearBtn = document.getElementById(`year-clear-${journeyId}`);
  if (clearBtn) clearBtn.classList.toggle('hidden', !journey.plannedYear);
}

function clearJourneyYear(journeyId) {
  const journey = JOURNEYS.find(j => j.id === journeyId);
  if (!journey) return;
  journey.plannedYear = '';
  saveYears();
  renderJourneysList();
  const inp = document.getElementById(`year-input-${journeyId}`);
  if (inp) inp.value = '';
  const clearBtn = document.getElementById(`year-clear-${journeyId}`);
  if (clearBtn) clearBtn.classList.add('hidden');
}

// ======= ПОКАЗ/СКРЫТИЕ ПАНЕЛИ =======
function showDetailPanel() {
  document.getElementById('detail-panel').classList.remove('hidden');
  document.getElementById('map-hint').style.display = 'none';
}

function closeDetailPanel() {
  document.getElementById('detail-panel').classList.add('hidden');
  document.getElementById('map-hint').style.display = '';
  STATE.selectedPlaceId = null;
  STATE.selectedJourneyId = null;
  clearHash();  // очищаем hash из URL
  document.querySelectorAll('.place-card').forEach(c => c.classList.remove('place-card--active'));
  document.querySelectorAll('.journey-card').forEach(c => c.classList.remove('journey-card--active'));
  if (STATE.mode === 'journeys') clearJourneyRoute();
}

// ======= ДЕЙСТВИЯ ПОЛЬЗОВАТЕЛЯ =======
function toggleVisited(placeId) {
  const place = PLACES.find(p => p.id === placeId);
  if (!place) return;
  place.visited = !place.visited;
  saveVisited();
  updateStats();
  refreshMarkerIcon(placeId);

  const btn = document.getElementById(`visit-btn-${placeId}`);
  if (btn) {
    btn.textContent = place.visited ? '✓ Место посещено' : '+ Отметить как посещённое';
    btn.classList.toggle('visit-btn--visited', place.visited);
  }
  if (STATE.mode === 'places') renderPlacesList();
}

function toggleCompleted(journeyId) {
  const journey = JOURNEYS.find(j => j.id === journeyId);
  if (!journey) return;
  journey.completed = !journey.completed;
  saveCompleted();
  updateStats();

  const btn = document.getElementById(`complete-btn-${journeyId}`);
  if (btn) {
    btn.textContent = journey.completed ? '✓ Путешествие завершено' : '✦ Отметить как завершённое';
    btn.classList.toggle('complete-btn--done', journey.completed);
  }
  renderJourneysList();
}

function confirmReset() {
  if (confirm('Сбросить весь прогресс? Посещённые места, завершённые путешествия и запланированные годы будут удалены.')) {
    PLACES.forEach(p  => { p.visited = false; });
    JOURNEYS.forEach(j => { j.completed = false; j.plannedYear = ''; });
    saveVisited();
    saveCompleted();
    saveYears();
    updateStats();
    PLACES.forEach(p => refreshMarkerIcon(p.id));
    renderPlacesList();
    renderJourneysList();
    closeDetailPanel();
  }
}

// ======= СЧЁТЧИКИ =======
function updateStats() {
  document.getElementById('stat-visited').textContent   = PLACES.filter(p => p.visited).length;
  document.getElementById('stat-completed').textContent = JOURNEYS.filter(j => j.completed).length;
}

// ======= ИНИЦИАЛИЗАЦИЯ =======
document.addEventListener('DOMContentLoaded', () => {
  loadProgress();
  initMap();
  renderJourneysList();
  renderPlacesList();
  updateStats();
  document.getElementById('adults-toggle-btn').classList.remove('toggle-switch--on');

  // Открыть место/путешествие из URL если есть hash
  // Небольшая задержка чтобы карта успела инициализироваться
  setTimeout(openFromHash, 300);
});
