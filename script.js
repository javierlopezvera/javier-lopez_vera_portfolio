const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open', !expanded);
    toggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();


// Interactive global journey map
const journeyPlaces = {
  seville: {
    stage: 'PHASE I + II · FOUNDATION / DISCOVERY',
    date: '2018–2026',
    kicker: '01 / SPAIN · EUROPE',
    title: 'Seville, Spain.',
    subtitle: 'Biomedical Sciences · University of Seville',
    description: 'Where my scientific journey began: undergraduate training in Biomedical Sciences, followed by a research experience in an academic hospital environment.',
    image: './assets/huvr-cytometry-office.webp',
    alt: 'Cytometry office at Hospital Universitario Virgen del Rocío',
    tags: ['Scientific foundation', 'Research', 'Curiosity']
  },
  'gran-canaria': {
    stage: 'PHASE II · DISCOVERY',
    date: '2025',
    kicker: '02 / SPAIN · CANARY ISLANDS',
    title: 'Gran Canaria, Spain.',
    subtitle: 'Mundo Creativo · Volunteering',
    description: 'A volunteering experience connected with social-impact and communication projects, including contributing to Juntas+, a publication sharing migrant women’s experiences in the Canary Islands.',
    image: './assets/juntas-plus.webp',
    alt: 'Juntas+ publication about migrant women’s experiences in the Canary Islands',
    tags: ['Social impact', 'Communication', 'Teamwork']
  },
  barcelona: {
    stage: 'PHASE III · SPECIALISATION',
    date: '2026–PRESENT',
    kicker: '03 / SPAIN · CATALONIA',
    title: 'Barcelona, Spain.',
    subtitle: 'Universitat Pompeu Fabra · Master’s degree',
    description: 'Moving to Barcelona to pursue a Master’s in Pharmaceutical Industry and Biotechnology has brought me closer to the business and strategic side of healthcare.',
    image: './assets/upf-barcelona-group.webp',
    alt: 'Students and classmates in Barcelona',
    tags: ['Academic development', 'Pharma industry', 'New perspectives']
  },
  himare: {
    stage: 'PHASE II · DISCOVERY',
    date: '2026',
    kicker: '04 / ALBANIA · EUROPE',
    title: 'Himarë, Albania.',
    subtitle: 'Himara Watertaxi · Sales promotion & customer acquisition',
    description: 'Working in an international tourism environment gave me hands-on experience in direct sales, customer engagement and adapting communication to people from different backgrounds.',
    image: './assets/himara-watertaxi.webp',
    alt: 'Himara Watertaxi boat tours stand in Albania',
    tags: ['Sales initiative', 'Customer engagement', 'Adaptability']
  },
  beijing: {
    stage: 'PHASE II · DISCOVERY',
    date: '2024',
    kicker: '05 / CHINA · ASIA',
    title: 'Beijing, China.',
    subtitle: 'Beijing Institute of Technology · Academic mobility',
    description: 'An academic mobility experience that immersed me in a different cultural and university environment, strengthening my independence, adaptability and international outlook.',
    image: './assets/beijing-mobility.webp',
    alt: 'International mobility group in Beijing',
    tags: ['International mindset', 'Adaptability', 'Cultural exchange']
  },
  'west-buckland': {
    stage: 'PHASE I · FOUNDATION',
    date: '2019',
    kicker: '06 / ENGLAND · UNITED KINGDOM',
    title: 'West Buckland, England.',
    subtitle: 'International experience · Details to be added',
    description: 'A location from my international journey. The specific experience and its story can be added here.',
    image: '',
    alt: '',
    tags: ['International experience', 'Adaptability']
  },
  hamburg: {
    stage: 'PHASE I · FOUNDATION',
    date: '2017',
    kicker: '07 / GERMANY · EUROPE',
    title: 'Hamburg, Germany.',
    subtitle: 'International experience · Details to be added',
    description: 'A location from my international journey. The specific experience and its story can be added here.',
    image: '',
    alt: '',
    tags: ['International experience', 'Cultural exchange']
  },
  munich: {
    stage: 'PHASE I · FOUNDATION',
    date: '2018',
    kicker: '08 / GERMANY · EUROPE',
    title: 'Munich, Germany.',
    subtitle: 'International experience · Details to be added',
    description: 'A location from my international journey. The specific experience and its story can be added here.',
    image: '',
    alt: '',
    tags: ['International experience', 'Adaptability']
  }
};

const journeyPopup = document.getElementById('journey-popup');
if (journeyPopup) {
  const popupImage = document.getElementById('journey-popup-image');
  const popupKicker = document.getElementById('journey-popup-kicker');
  const popupTitle = document.getElementById('journey-popup-title');
  const popupSubtitle = document.getElementById('journey-popup-subtitle');
  const popupDescription = document.getElementById('journey-popup-description');
  const popupTags = document.getElementById('journey-popup-tags');
  const closePopup = journeyPopup.querySelector('.journey-popup-close');
  const markers = document.querySelectorAll('.map-marker[data-place]');

  function closeJourneyPopup() {
    journeyPopup.hidden = true;
    markers.forEach(marker => {
      marker.setAttribute('aria-pressed', 'false');
    });
  }

  markers.forEach(marker => {
    marker.setAttribute('aria-pressed', 'false');
    marker.addEventListener('click', () => {
      const place = journeyPlaces[marker.dataset.place];
      if (!place) return;
      const imageWrap = journeyPopup.querySelector('.journey-popup-image-wrap');
      if (place.image) {
        popupImage.src = place.image;
        popupImage.alt = place.alt;
        imageWrap.hidden = false;
      } else {
        imageWrap.hidden = true;
      }
      popupKicker.textContent = `${place.stage} · ${place.date}`;
      journeyPopup.dataset.stage = marker.dataset.phase || 'ii';
      popupTitle.textContent = place.title;
      popupSubtitle.textContent = place.subtitle;
      popupDescription.textContent = place.description;
      popupTags.replaceChildren(...place.tags.map(tag => {
        const chip = document.createElement('span');
        chip.textContent = tag;
        return chip;
      }));
      journeyPopup.hidden = false;
      markers.forEach(item => item.setAttribute('aria-pressed', String(item === marker)));
    });
  });

  if (closePopup) closePopup.addEventListener('click', closeJourneyPopup);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !journeyPopup.hidden) closeJourneyPopup();
  });
}
