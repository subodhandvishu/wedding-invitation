// --- Envelope & Wax Seal Interaction ---
const waxSeal = document.getElementById('waxSeal');
const envelopeWrapper = document.querySelector('.envelope-wrapper');
const envelopeOverlay = document.getElementById('envelopeOverlay');
const mainSite = document.getElementById('mainSite');
const audio = document.getElementById('weddingAudio');
const musicBtn = document.getElementById('musicToggle');
const musicIcon = document.getElementById('musicIcon');

let isAudioPlaying = false;

function playAudio() {
  audio.play().then(() => {
    isAudioPlaying = true;
    musicIcon.innerText = '⏸';
  }).catch(err => console.log('Audio playback error:', err));
}

function pauseAudio() {
  audio.pause();
  isAudioPlaying = false;
  musicIcon.innerText = '🎵';
}

// Wax Seal Tap Event Handler
waxSeal.addEventListener('click', () => {
  playAudio();
  envelopeWrapper.classList.add('opened');

  setTimeout(() => {
    envelopeOverlay.classList.add('hide-envelope');
    mainSite.classList.add('show-site');
  }, 1800);
});

// Floating Music Button Toggle
musicBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  if (isAudioPlaying) {
    pauseAudio();
  } else {
    playAudio();
  }
});

// --- Countdown Timer ---
// Target Date: March 14, 2027 at 18:00:00 (6:00 PM IST)
const targetDate = new Date("Mar 14, 2027 18:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff <= 0) {
    document.querySelector('.countdown-container').innerHTML = 
      "<p style='color: var(--primary-gold); font-size: 1.2rem; font-weight: 600;'>The Celebration Has Begun! 🎉</p>";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById('days').innerText = String(days).padStart(2, '0');
  document.getElementById('hours').innerText = String(hours).padStart(2, '0');
  document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
  document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();

// --- Gallery Lightbox Logic ---
const galleryItems = document.querySelectorAll('.gallery-item');
const lightboxModal = document.getElementById('lightboxModal');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let currentPhotoIndex = 0;
const uniqueImages = [
  'assets/images/gallery_1.jpg',
  'assets/images/gallery_2.jpg',
  'assets/images/gallery_3.jpg',
  'assets/images/gallery_4.jpg',
  'assets/images/gallery_5.jpg',
  'assets/images/gallery_6.jpg'
];

function showLightboxImage(index) {
  currentPhotoIndex = index % uniqueImages.length;
  lightboxImg.src = uniqueImages[currentPhotoIndex];
  lightboxImg.onerror = () => { lightboxImg.src = 'assets/images/hero.jpg'; };
  lightboxModal.classList.add('active');
}

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const idx = parseInt(item.getAttribute('data-index'), 10) || 0;
    showLightboxImage(idx);
  });
});

lightboxClose.addEventListener('click', () => {
  lightboxModal.classList.remove('active');
});

lightboxPrev.addEventListener('click', (e) => {
  e.stopPropagation();
  currentPhotoIndex = (currentPhotoIndex - 1 + uniqueImages.length) % uniqueImages.length;
  lightboxImg.src = uniqueImages[currentPhotoIndex];
});

lightboxNext.addEventListener('click', (e) => {
  e.stopPropagation();
  currentPhotoIndex = (currentPhotoIndex + 1) % uniqueImages.length;
  lightboxImg.src = uniqueImages[currentPhotoIndex];
});

lightboxModal.addEventListener('click', (e) => {
  if (e.target === lightboxModal) {
    lightboxModal.classList.remove('active');
  }
});

document.addEventListener('keydown', (e) => {
  if (!lightboxModal.classList.contains('active')) return;
  if (e.key === 'Escape') lightboxModal.classList.remove('active');
  if (e.key === 'ArrowLeft') lightboxPrev.click();
  if (e.key === 'ArrowRight') lightboxNext.click();
});

// --- Dynamic Human-Controlled Blessings Wall Logic ---
const blessingsList = document.getElementById('blessingsList');
const blessingForm = document.getElementById('blessingForm');

function getStoredBlessings() {
  const saved = localStorage.getItem('wedding_blessings');
  return saved ? JSON.parse(saved) : [];
}

function renderBlessings() {
  const list = getStoredBlessings();

  if (list.length === 0) {
    blessingsList.innerHTML = `
      <div class="empty-wall-msg">
        ✨ Be the first to leave your warm wishes & blessings for the couple!
      </div>
    `;
    return;
  }

  blessingsList.innerHTML = list.map(item => `
    <div class="blessing-card">
      <div class="blessing-card-header">
        <div class="blessing-author-info">
          <span class="blessing-author">${escapeHtml(item.name)}</span>
          ${item.location ? `<span class="blessing-location">📍 ${escapeHtml(item.location)}</span>` : ''}
        </div>
        <span class="blessing-tag">${escapeHtml(item.relation)}</span>
      </div>
      <p class="blessing-text">"${escapeHtml(item.message)}"</p>
    </div>
  `).join('');
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

blessingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const nameInput = document.getElementById('guestName');
  const locationInput = document.getElementById('guestLocation');
  const relationInput = document.getElementById('guestRelation');
  const messageInput = document.getElementById('guestMessage');

  const newBlessing = {
    name: nameInput.value.trim(),
    location: locationInput.value.trim(),
    relation: relationInput.value,
    message: messageInput.value.trim(),
    timestamp: new Date().toISOString()
  };

  if (!newBlessing.name || !newBlessing.message) return;

  const currentList = getStoredBlessings();
  currentList.unshift(newBlessing);
  localStorage.setItem('wedding_blessings', JSON.stringify(currentList));

  renderBlessings();

  nameInput.value = '';
  locationInput.value = '';
  messageInput.value = '';

  const btn = document.querySelector('.submit-blessing-btn');
  btn.innerText = '✅ Blessing Posted!';
  setTimeout(() => {
    btn.innerText = '✨ Post Blessing on Wall';
  }, 2000);
});

// Initial Wall Render
renderBlessings();