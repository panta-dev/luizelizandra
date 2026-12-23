// Navbar scroll & mobile toggle
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Countdown to 04/06/2027 00:00:00-03:00
const weddingDate = new Date('2027-06-04T00:00:00-03:00').getTime();

function updateCountdown() {
  const now = Date.now();
  const diff = Math.max(0, weddingDate - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = String(days).padStart(3, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Gifts data (21 items from reference)
const gifts = [
  { id: 1, title: 'Adaptador universal de tomadas para a viagem', price: 208.09, emoji: '🔌' },
  { id: 2, title: 'Aluguel de carro para as montanhas', price: 364.17, emoji: '🚗' },
  { id: 3, title: 'Aposta: quem chora primeiro? Lenços incluídos', price: 322.55, emoji: '🥹' },
  { id: 4, title: 'Apreciar o pôr do sol de Ushuaia', price: 447.40, emoji: '🌅' },
  { id: 5, title: 'Ataque de generosidade: ajuda na nossa viagem', price: 1560.71, emoji: '✨' },
  { id: 6, title: 'City tour por Ushuaia', price: 364.06, emoji: '🗺️' },
  { id: 7, title: 'Comprar lembrancinhas para a família e amigos', price: 364.06, emoji: '🎁' },
  { id: 8, title: 'Conjunto de sabres de luz para o casal', price: 363.75, emoji: '⚔️' },
  { id: 9, title: 'Cotas para o jantar de aniversário de casamento', price: 520.13, emoji: '🥂' },
  { id: 10, title: 'Fazer a trilha da Laguna Esmeralda, em Ushuaia', price: 352.30, emoji: '🥾' },
  { id: 11, title: 'Fazer uma road trip pela Ruta 40', price: 343.36, emoji: '🛣️' },
  { id: 12, title: 'Happy hour dos amigos pré-casório: sem discursos', price: 218.50, emoji: '🍻' },
  { id: 13, title: 'Jantar de despedida da viagem', price: 416.19, emoji: '🍽️' },
  { id: 14, title: 'Jantar do 1º dia de casados: pizza e zero louça', price: 166.48, emoji: '🍕' },
  { id: 15, title: 'Kit maratona: pipoca, cobertor e zero planos', price: 208.09, emoji: '🍿' },
  { id: 16, title: 'Kit pós-festa: água de coco, isotônico e dignidade', price: 114.35, emoji: '🥥' },
  { id: 17, title: 'Massagem relaxante após ver a conta do casamento', price: 447.40, emoji: '💆' },
  { id: 18, title: 'Navegação pelo Canal de Beagle, em Ushuaia', price: 520.24, emoji: '⛵' },
  { id: 19, title: 'Roleta das tarefas: a sorte decide quem lava louça', price: 218.40, emoji: '🎲' },
  { id: 20, title: 'Seguro viagem internacional', price: 364.17, emoji: '🛡️' },
  { id: 21, title: 'Viajar no Trem do Fim do Mundo, em Ushuaia', price: 624.18, emoji: '🚂' }
];

let showAllGifts = false;
const giftsGrid = document.getElementById('giftsGrid');
const giftsCount = document.getElementById('giftsCount');
const giftSearch = document.getElementById('giftSearch');
const giftSort = document.getElementById('giftSort');
const loadMoreGiftsBtn = document.getElementById('loadMoreGifts');
const giftsMoreWrap = document.getElementById('giftsMoreWrap');

function formatBRL(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function renderGifts() {
  const query = giftSearch.value.trim().toLowerCase();
  const sortMode = giftSort.value;

  let filtered = gifts.filter((g) => g.title.toLowerCase().includes(query));

  if (sortMode === 'asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortMode === 'desc') {
    filtered.sort((a, b) => b.price - a.price);
  }

  giftsCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'presente' : 'presentes'}`;

  const visible = showAllGifts || query.length > 0 ? filtered : filtered.slice(0, 9);
  giftsMoreWrap.style.display = !showAllGifts && query.length === 0 && filtered.length > 9 ? 'block' : 'none';

  giftsGrid.innerHTML = visible
    .map(
      (g) => `
      <article class="gift-card">
        <div>
          <div class="gift-emoji">${g.emoji}</div>
          <h3 class="gift-title" style="margin-top: 14px;">${g.title}</h3>
        </div>
        <div>
          <p class="gift-price" style="margin-bottom: 14px;">${formatBRL(g.price)}</p>
          <button type="button" class="btn btn-primary btn-full" onclick="openGiftModal(${g.id})">Presentear</button>
        </div>
      </article>
    `
    )
    .join('');
}

giftSearch.addEventListener('input', renderGifts);
giftSort.addEventListener('change', renderGifts);
loadMoreGiftsBtn.addEventListener('click', () => {
  showAllGifts = true;
  renderGifts();
});

renderGifts();

// Gift Modal
const giftModal = document.getElementById('giftModal');
const modalClose = document.getElementById('modalClose');
const modalGiftTitle = document.getElementById('modalGiftTitle');
const modalGiftPrice = document.getElementById('modalGiftPrice');
const copyPixBtn = document.getElementById('copyPixBtn');
const copyFeedback = document.getElementById('copyFeedback');
const confirmGiftBtn = document.getElementById('confirmGiftBtn');

window.openGiftModal = function (id) {
  const gift = gifts.find((g) => g.id === id);
  if (!gift) return;
  modalGiftTitle.textContent = `${gift.emoji} ${gift.title}`;
  modalGiftPrice.textContent = formatBRL(gift.price);
  copyFeedback.classList.add('hidden');
  giftModal.classList.remove('hidden');
};

function closeGiftModal() {
  giftModal.classList.add('hidden');
}

modalClose.addEventListener('click', closeGiftModal);
giftModal.addEventListener('click', (e) => {
  if (e.target === giftModal) closeGiftModal();
});

copyPixBtn.addEventListener('click', () => {
  const key = document.getElementById('pixKey').textContent;
  navigator.clipboard.writeText(key).then(() => {
    copyFeedback.classList.remove('hidden');
  });
});

confirmGiftBtn.addEventListener('click', () => {
  closeGiftModal();
  alert('Muito obrigado pelo carinho! Seu presente foi registrado com amor.');
});

// RSVP Form
const rsvpForm = document.getElementById('rsvpForm');
const rsvpSuccess = document.getElementById('rsvpSuccess');
const rsvpSummary = document.getElementById('rsvpSummary');
const rsvpReset = document.getElementById('rsvpReset');

rsvpForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('guestName').value.trim();
  const adults = Number(document.getElementById('adultsCount').value) || 1;
  const kids = Number(document.getElementById('kidsCount').value) || 0;
  const babies = Number(document.getElementById('babiesCount').value) || 0;

  const entry = {
    name,
    phone: document.getElementById('guestPhone').value.trim(),
    adults,
    kids,
    babies,
    message: document.getElementById('guestMessage').value.trim(),
    date: new Date().toISOString()
  };

  const saved = JSON.parse(localStorage.getItem('rsvp_list') || '[]');
  saved.push(entry);
  localStorage.setItem('rsvp_list', JSON.stringify(saved));

  rsvpSummary.textContent = `Obrigado, ${name}! Registramos ${adults} adulto(s), ${kids} criança(s) e ${babies} bebê(s). Mal podemos esperar para celebrar com você!`;
  rsvpForm.classList.add('hidden');
  rsvpSuccess.classList.remove('hidden');
});

rsvpReset.addEventListener('click', () => {
  rsvpForm.reset();
  rsvpSuccess.classList.add('hidden');
  rsvpForm.classList.remove('hidden');
});

// Gallery
const galleryImages = [
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80'
];

const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

galleryGrid.innerHTML = galleryImages
  .map(
    (src, i) => `
    <div class="gallery-item" onclick="openLightbox('${src}')">
      <img src="${src}" alt="Momento do casal ${i + 1}" loading="lazy" />
    </div>
  `
  )
  .join('');

window.openLightbox = function (src) {
  lightboxImg.src = src;
  lightbox.classList.remove('hidden');
};

lightboxClose.addEventListener('click', () => lightbox.classList.add('hidden'));
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.classList.add('hidden');
});
