// Navbar
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}));

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Countdown — 04/06/2027
const wedding = new Date('2027-06-04T00:00:00-03:00').getTime();
const pad = (n, l = 2) => String(n).padStart(l, '0');
function tick() {
  const diff = Math.max(0, wedding - Date.now());
  document.getElementById('days').textContent = pad(Math.floor(diff / 864e5), 3);
  document.getElementById('hours').textContent = pad(Math.floor(diff / 36e5) % 24);
  document.getElementById('minutes').textContent = pad(Math.floor(diff / 6e4) % 60);
  document.getElementById('seconds').textContent = pad(Math.floor(diff / 1e3) % 60);
}
tick(); setInterval(tick, 1000);

// Add to calendar (.ics)
document.getElementById('addToCalendar').addEventListener('click', () => {
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Lizandra e Luiz//Casamento//PT-BR',
    'BEGIN:VEVENT',
    'UID:casamento-lizandra-luiz-20270604@luizelizandra',
    'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
    'DTSTART;VALUE=DATE:20270604', 'DTEND;VALUE=DATE:20270605',
    'SUMMARY:Casamento Lizandra & Luiz',
    'DESCRIPTION:O grande dia! Local e horário serão divulgados no site do casamento.',
    'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = 'casamento-lizandra-e-luiz.ics';
  a.click();
  URL.revokeObjectURL(a.href);
});

// Lista de presentes real (mesmos itens e valores da lista oficial)
const GIFTS_URL = 'https://sites.icasei.com.br/lizandraeluiz/pages/39268032';
const gifts = [
  { title: '2 diárias na pousada para os noivos descansarem', price: 600, icon: '🏡' },
  { title: 'Abridor de garrafa elétrico', price: 200, icon: '🍾' },
  { title: 'Adega climatizada', price: 1000, icon: '🍷' },
  { title: 'Air fryer', price: 500, icon: '🍟' },
  { title: 'Ajuda na lua de mel dos noivos', price: 2000, icon: '✈️' },
  { title: 'Alexa', price: 450, icon: '🔊' },
  { title: 'Aluguel de carro para os noivos', price: 350, icon: '🚗' },
  { title: 'Aparelho de fondue', price: 300, icon: '🫕' },
  { title: 'Aspirador de pó robô', price: 800, icon: '🤖' },
  { title: 'Assinatura de streaming por 1 ano', price: 600, icon: '🎬' },
  { title: 'Cadeira de praia', price: 150, icon: '🏖️' },
  { title: 'Cafeteira Nespresso', price: 700, icon: '☕' },
  { title: 'Churrasqueira portátil', price: 400, icon: '🔥' },
  { title: 'Cooler', price: 250, icon: '🧊' },
  { title: 'Cota para a lua de mel', price: 500, icon: '🌙' },
  { title: 'Cota para o enxoval', price: 300, icon: '🛏️' },
  { title: 'Jantar romântico para os noivos', price: 400, icon: '🕯️' },
  { title: 'Jogo de panelas', price: 800, icon: '🍳' },
  { title: 'Jogo de taças de cristal', price: 350, icon: '🥂' },
  { title: 'Kit de vinhos', price: 600, icon: '🍇' },
  { title: 'Massagem relaxante para o casal', price: 500, icon: '💆' }
];
const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const giftsGrid = document.getElementById('giftsGrid');
const giftsCount = document.getElementById('giftsCount');
const giftsEmpty = document.getElementById('giftsEmpty');
const giftSearch = document.getElementById('giftSearch');
const giftSort = document.getElementById('giftSort');
const giftsMoreWrap = document.getElementById('giftsMoreWrap');
let showAllGifts = false;

function renderGifts() {
  const q = giftSearch.value.trim().toLowerCase();
  let list = gifts.filter(g => g.title.toLowerCase().includes(q));
  if (giftSort.value === 'asc') list = [...list].sort((a, b) => a.price - b.price);
  if (giftSort.value === 'desc') list = [...list].sort((a, b) => b.price - a.price);
  giftsCount.textContent = `${list.length} ${list.length === 1 ? 'presente' : 'presentes'}`;
  giftsEmpty.classList.toggle('hidden', list.length > 0);
  const visible = (showAllGifts || q) ? list : list.slice(0, 9);
  giftsMoreWrap.style.display = (!showAllGifts && !q && list.length > 9) ? 'block' : 'none';
  giftsGrid.innerHTML = visible.map(g => `
    <article class="gift-card">
      <div class="gift-icon" aria-hidden="true">${g.icon}</div>
      <h3 class="gift-title">${g.title}</h3>
      <p class="gift-price">${brl(g.price)}</p>
      <button type="button" class="btn btn-primary" data-gift="${g.title}" data-price="${g.price}">Presentear</button>
    </article>`).join('');
  giftsGrid.querySelectorAll('[data-gift]').forEach(btn =>
    btn.addEventListener('click', () => openPix(btn.dataset.gift, Number(btn.dataset.price))));
}
giftSearch.addEventListener('input', renderGifts);
giftSort.addEventListener('change', renderGifts);
document.getElementById('loadMoreGifts').addEventListener('click', () => { showAllGifts = true; renderGifts(); });
renderGifts();


// PIX direto para os noivos (BR Code / EMV com valor preenchido)
const PIX_KEY = '39032208845';
const PIX_NAME = 'LUIZ FELIPE PANTALEAO';
const PIX_CITY = 'GUARULHOS';
const emv = (id, value) => id + String(value.length).padStart(2, '0') + value;
function crc16(str) {
  let crc = 0xFFFF;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
    crc &= 0xFFFF;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}
function pixPayload(amount) {
  const gui = emv('00', 'br.gov.bcb.pix') + emv('01', PIX_KEY);
  const payload =
    emv('00', '01') +
    emv('26', gui) +
    emv('52', '0000') +
    emv('53', '986') +
    emv('54', amount.toFixed(2)) +
    emv('58', 'BR') +
    emv('59', PIX_NAME) +
    emv('60', PIX_CITY) +
    emv('62', emv('05', '***')) +
    '6304';
  return payload + crc16(payload);
}
const pixModal = document.getElementById('pixModal');
const pixFeedback = document.getElementById('pixFeedback');
function openPix(title, price) {
  document.getElementById('pixTitle').textContent = title;
  document.getElementById('pixPrice').textContent = brl(price);
  const code = pixPayload(price);
  document.getElementById('pixCode').textContent = code;
  pixFeedback.classList.add('hidden');
  const qrBox = document.getElementById('pixQr');
  qrBox.innerHTML = '';
  if (window.QRCode) {
    new QRCode(qrBox, { text: code, width: 180, height: 180, correctLevel: QRCode.CorrectLevel.M });
  } else {
    qrBox.textContent = 'Use o código copia e cola abaixo.';
  }
  pixModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closePix() {
  pixModal.classList.add('hidden');
  document.body.style.overflow = '';
}
document.getElementById('pixClose').addEventListener('click', closePix);
pixModal.addEventListener('click', e => { if (e.target === pixModal) closePix(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePix(); });
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); }
  catch (_) {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove();
  }
  pixFeedback.classList.remove('hidden');
}
document.getElementById('copyPixCode').addEventListener('click', () =>
  copyText(document.getElementById('pixCode').textContent));
document.getElementById('copyPixKey').addEventListener('click', () => copyText(PIX_KEY));

// Galeria — fotos reais do casal
const TOTAL_PHOTOS = 33;
const photos = Array.from({ length: TOTAL_PHOTOS }, (_, i) =>
  `assets/fotos/foto-${String(i + 1).padStart(2, '0')}.jpg`);
const galleryGrid = document.getElementById('galleryGrid');
const galleryMoreWrap = document.getElementById('galleryMoreWrap');
let shownPhotos = 12;

function renderGallery() {
  galleryGrid.innerHTML = photos.slice(0, shownPhotos).map((src, i) => `
    <figure class="gallery-item" data-index="${i}" tabindex="0" role="button" aria-label="Ampliar foto ${i + 1} de ${TOTAL_PHOTOS}">
      <img src="${src}" alt="Lizandra e Luiz — foto ${i + 1}" loading="lazy" />
    </figure>`).join('');
  galleryMoreWrap.style.display = shownPhotos < TOTAL_PHOTOS ? 'block' : 'none';
  galleryGrid.querySelectorAll('.gallery-item').forEach(item => {
    const open = () => openLightbox(Number(item.dataset.index));
    item.addEventListener('click', open);
    item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
}
document.getElementById('loadMorePhotos').addEventListener('click', () => { shownPhotos = TOTAL_PHOTOS; renderGallery(); });
renderGallery();

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
let current = 0;
function openLightbox(i) {
  current = i; updateLightbox();
  lightbox.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.add('hidden');
  document.body.style.overflow = '';
}
function updateLightbox() {
  lightboxImg.src = photos[current];
  lightboxCaption.textContent = `${current + 1} / ${TOTAL_PHOTOS} — Lizandra & Luiz`;
}
const step = d => { current = (current + d + TOTAL_PHOTOS) % TOTAL_PHOTOS; updateLightbox(); };
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev').addEventListener('click', () => step(-1));
document.getElementById('lightboxNext').addEventListener('click', () => step(1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (lightbox.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});
let touchX = null;
lightbox.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener('touchend', e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
  touchX = null;
}, { passive: true });

// Compartilhar
document.getElementById('shareBtn').addEventListener('click', async () => {
  const data = { title: 'Lizandra & Luiz — 04.06.2027', text: 'Vamos nos casar! Confira nosso site:', url: location.href };
  try {
    if (navigator.share) await navigator.share(data);
    else { await navigator.clipboard.writeText(location.href); alert('Link copiado! É só colar e compartilhar.'); }
  } catch (_) { /* usuário cancelou */ }
});
