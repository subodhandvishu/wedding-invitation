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
  if (!audio) return;
  audio.play().then(() => {
    isAudioPlaying = true;
    musicIcon.innerText = '⏸';
  }).catch(err => console.log('Audio playback skipped:', err));
}

function pauseAudio() {
  if (!audio) return;
  audio.pause();
  isAudioPlaying = false;
  musicIcon.innerText = '🎵';
}

function openEnvelope() {
  try {
    playAudio();
  } catch (e) {
    console.log('Audio skipped:', e);
  }
  envelopeWrapper.classList.add('opened');

  setTimeout(() => {
    envelopeOverlay.classList.add('hide-envelope');
    mainSite.classList.add('show-site');
    document.body.classList.remove('envelope-locked');
  }, 1800);
}

// Wax Seal Tap & Keyboard Event Handlers
if (waxSeal) {
  waxSeal.addEventListener('click', openEnvelope);
  waxSeal.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEnvelope();
    }
  });
}

// Floating Music Button Toggle
if (musicBtn) {
  musicBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isAudioPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
  });
}

// --- Countdown Timer ---
// Target Date: March 14, 2027 at 6:00 PM IST
const targetDate = new Date("2027-03-14T18:00:00+05:30").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff <= 0) {
    const container = document.querySelector('.countdown-container');
    if (container) {
      container.innerHTML =
        "<p style='color: var(--primary-gold); font-size: 1.2rem; font-weight: 600;'>The Celebration Has Begun! 🎉</p>";
    }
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
  'assets/images/gallery_6.jpg',
  'assets/images/gallery_7.jpg',
  'assets/images/gallery_8.jpg',

];

function showLightboxImage(index) {
  currentPhotoIndex = (index + uniqueImages.length) % uniqueImages.length;
  lightboxImg.onerror = () => { lightboxImg.src = 'assets/images/hero.jpg'; };
  lightboxImg.src = uniqueImages[currentPhotoIndex];
  lightboxModal.classList.add('active');
}

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const idx = parseInt(item.getAttribute('data-index'), 10) || 0;
    showLightboxImage(idx);
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener('click', () => {
    lightboxModal.classList.remove('active');
  });
}

if (lightboxPrev) {
  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    showLightboxImage(currentPhotoIndex - 1);
  });
}

if (lightboxNext) {
  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    showLightboxImage(currentPhotoIndex + 1);
  });
}

if (lightboxModal) {
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
      lightboxModal.classList.remove('active');
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (!lightboxModal || !lightboxModal.classList.contains('active')) return;
  if (e.key === 'Escape') lightboxModal.classList.remove('active');
  if (e.key === 'ArrowLeft') showLightboxImage(currentPhotoIndex - 1);
  if (e.key === 'ArrowRight') showLightboxImage(currentPhotoIndex + 1);
});

// --- Shared Blessings Wall (Google Sheets Backend) ---
const BLESSINGS_API_URL = 'https://script.google.com/macros/s/AKfycbxafVWej0WIH_yBRYXEbKsLTgjF9XNYNY_zh5HTDBNx_Ef84LsXLy4qC05WdOdI5pwtnA/exec';

const blessingsList = document.getElementById('blessingsList');
const blessingForm = document.getElementById('blessingForm');

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderBlessings(list) {
  if (!list || list.length === 0) {
    blessingsList.innerHTML = `
      <div class="empty-wall-msg">
        ✨ Be the first to leave your warm wishes &amp; blessings for the couple!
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

async function loadBlessings() {
  if (!blessingsList) return;
  blessingsList.innerHTML = `<div class="empty-wall-msg">Loading blessings...</div>`;

  try {
    const res = await fetch(BLESSINGS_API_URL);
    const data = await res.json();
    renderBlessings(data);
  } catch (err) {
    console.error('Failed to load blessings:', err);
    blessingsList.innerHTML = `
      <div class="empty-wall-msg">
        Unable to load blessings right now. Please try again shortly.
      </div>
    `;
  }
}

if (blessingForm) {
  blessingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('guestName');
    const locationInput = document.getElementById('guestLocation');
    const relationInput = document.getElementById('guestRelation');
    const messageInput = document.getElementById('guestMessage');
    const btn = document.querySelector('.submit-blessing-btn');

    const newBlessing = {
      name: nameInput.value.trim(),
      location: locationInput.value.trim(),
      relation: relationInput.value,
      message: messageInput.value.trim()
    };

    if (!newBlessing.name || !newBlessing.message) return;

    if (btn) {
      btn.disabled = true;
      btn.innerText = 'Posting...';
    }

    try {
      await fetch(BLESSINGS_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(newBlessing)
      });

      nameInput.value = '';
      locationInput.value = '';
      messageInput.value = '';

      if (btn) btn.innerText = '✅ Blessing Posted!';
      await loadBlessings();
    } catch (err) {
      console.error('Failed to post blessing:', err);
      if (btn) btn.innerText = '⚠️ Error — Try Again';
    } finally {
      setTimeout(() => {
        if (btn) {
          btn.disabled = false;
          btn.innerText = '✨ Post Blessing on Wall';
        }
      }, 2000);
    }
  });
}

// Initial Wall Load
loadBlessings();

// --- RSVP Form Submission (Google Sheets: RSVPs tab) ---
const rsvpForm = document.getElementById('rsvpForm');

if (rsvpForm) {
  rsvpForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('rsvpSubmitBtn');
    const checkedEvents = Array.from(document.querySelectorAll('input[name="rsvpEvents"]:checked'))
      .map(cb => cb.value);

    if (checkedEvents.length === 0) {
      alert('Please select at least one event you plan to attend.');
      return;
    }

    const rsvpData = {
      type: 'rsvp',
      name: document.getElementById('rsvpName').value.trim(),
      phone: document.getElementById('rsvpPhone').value.trim(),
      guests: document.getElementById('rsvpGuests').value,
      stay: document.getElementById('rsvpStay').value,
      events: checkedEvents.join(', '),
      arrival: document.getElementById('rsvpArrival').value,
      departure: document.getElementById('rsvpDeparture').value,
      notes: document.getElementById('rsvpNotes').value.trim()
    };

    if (btn) {
      btn.disabled = true;
      btn.innerText = 'Submitting RSVP...';
    }

    try {
      await fetch(BLESSINGS_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(rsvpData)
      });

      rsvpForm.reset();
      if (btn) btn.innerText = '🎉 RSVP Confirmed! Thank You';
    } catch (err) {
      console.error('Failed to submit RSVP:', err);
      if (btn) btn.innerText = '⚠️ Error — Try Again';
    } finally {
      setTimeout(() => {
        if (btn) {
          btn.disabled = false;
          btn.innerText = '✅ Confirm RSVP';
        }
      }, 3000);
    }
  });
}