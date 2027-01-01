// Start the hero entrance only after the document is ready. This avoids
// the animation finishing before the first visible paint on fast page loads.
window.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => hero.classList.add('hero-animate'));
  });
}, { once: true });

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
    headline: 'Where it all began.',
    subtitle: 'German School of Seville · University of Seville',
    description: 'Growing up in an intercultural environment at the German School of Seville, I later studied Biomedicine at the University of Seville, where I discovered my passion for science.',
    image: './assets/seville-lab.webp',
    alt: 'Biomedical students working together in a laboratory at the University of Seville',
    tags: ['Intercultural roots', 'Biomedicine', 'Scientific curiosity']
  },
  'gran-canaria': {
    stage: 'PHASE II · DISCOVERY',
    date: '2025',
    kicker: '06 / SPAIN · CANARY ISLANDS',
    title: 'Gran Canaria, Spain.',
    headline: 'The value of communication.',
    subtitle: 'Mundo Creativo · Marketing support & volunteering',
    description: 'Supporting a marketing team helped me discover the importance of communicating the value of what you offer and connecting it with people’s needs.',
    image: './assets/juntas-plus.webp',
    alt: 'Juntas+ publication about migrant women’s experiences in the Canary Islands',
    tags: ['Communication', 'Marketing', 'Social impact']
  },
  barcelona: {
    stage: 'PHASE III · SPECIALISATION',
    date: '2026–PRESENT',
    kicker: '08 / SPAIN · CATALONIA',
    title: 'Barcelona, Spain.',
    headline: 'Bringing science closer to people.',
    subtitle: 'Universitat Pompeu Fabra · Master’s in Pharmaceutical Industry and Biotechnology',
    description: 'Everything I have experienced so far has led me to Barcelona, where I am pursuing a Master’s in Pharmaceutical Industry and Biotechnology, with the ambition of bringing scientific innovation closer to people.',
    image: './assets/upf-barcelona-group.webp',
    alt: 'Students and classmates in Barcelona',
    tags: ['Pharma industry', 'Scientific communication', 'Purpose']
  },
  himare: {
    stage: 'PHASE II · DISCOVERY',
    date: '2026',
    kicker: '07 / ALBANIA · EUROPE',
    title: 'Himarë, Albania.',
    headline: 'Connecting with people.',
    subtitle: 'Himara Watertaxi · Sales promotion & customer acquisition',
    description: 'Working in a water taxi business in Albania strengthened my customer-facing skills, sales initiative and ability to adapt to an international environment.',
    image: './assets/himara-watertaxi.webp',
    alt: 'Himara Watertaxi boat tours stand in Albania',
    tags: ['Sales initiative', 'Customer engagement', 'Adaptability']
  },
  beijing: {
    stage: 'PHASE II · DISCOVERY',
    date: '2024',
    kicker: '05 / CHINA · ASIA',
    title: 'Beijing, China.',
    headline: 'A different perspective.',
    subtitle: 'Beijing Institute of Technology · Academic mobility',
    description: 'Experiencing Beijing gave me the opportunity to discover a different cultural environment and broaden my perspective beyond Europe.',
    image: './assets/beijing-mobility.webp',
    alt: 'International mobility group in Beijing',
    tags: ['International mindset', 'Adaptability', 'Cultural exchange']
  },
  'west-buckland': {
    stage: 'PHASE I · FOUNDATION',
    date: '2019',
    kicker: '04 / ENGLAND · UNITED KINGDOM',
    title: 'West Buckland, England.',
    headline: 'A world within one school.',
    subtitle: 'West Buckland School · Boyer House',
    description: 'In 2019, I lived at Boyer House alongside students from over 20 countries. One of my most memorable academic years, shaped by an international community.',
    image: './assets/west-buckland-boyer-house.webp',
    alt: 'Students from the international community at Boyer House, West Buckland School',
    tags: ['International community', 'Cultural exchange', 'Personal growth']
  },
  hamburg: {
    stage: 'PHASE I · FOUNDATION',
    date: '2017',
    kicker: '02 / GERMANY · EUROPE',
    title: 'Hamburg, Germany.',
    headline: 'My first step into the unknown.',
    subtitle: 'School exchange · Host family',
    description: 'At 13, I spent a trimester with a host family in Hamburg. My first experience of independence, cultural exchange and stepping outside my comfort zone.',
    image: './assets/hamburg-host-family.webp',
    alt: 'School exchange article from Hamburg, November 2017, showing the participating students',
    tags: ['Independence', 'Cultural exchange', 'Adaptability']
  },
  munich: {
    stage: 'PHASE I · FOUNDATION',
    date: '2018',
    kicker: '03 / GERMANY · EUROPE',
    title: 'Munich, Germany.',
    headline: 'A curiosity that kept growing.',
    subtitle: 'School exchange · Classmates',
    description: 'A school exchange with my classmates strengthened my curiosity for new cultures and my desire to keep exploring beyond familiar environments.',
    image: './assets/munich-school-exchange.webp',
    alt: 'Group of classmates during their school exchange in Munich',
    tags: ['Curiosity', 'Cultural exchange', 'Comfort zone']
  }
};

const journeyPopup = document.getElementById('journey-popup');
if (journeyPopup) {
  const popupImage = document.getElementById('journey-popup-image');
  const popupKicker = document.getElementById('journey-popup-kicker');
  const popupTitle = document.getElementById('journey-popup-title');
  const popupHeadline = document.getElementById('journey-popup-headline');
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
      popupHeadline.textContent = place.headline;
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
