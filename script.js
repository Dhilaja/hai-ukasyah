// ============================================
// PRELOADER (quote gonta-ganti — fitur 18)
// ============================================
const preloaderQuotes = [
  'nunggu Ukasyah siap-siap dulu yaa',
  'lagi nyari selimut yang paling anget...',
  'ngademin diri bentar, bentar lagi kok',
  'masih gengsi buka kamera, sabar yaa',
  'lagi nyeduh matcha dulu sebentar~'
];
const preloaderQuoteEl = document.getElementById('preloaderQuote');
let preloaderIndex = 0;
const preloaderInterval = setInterval(() => {
  preloaderIndex = (preloaderIndex + 1) % preloaderQuotes.length;
  if (preloaderQuoteEl) {
    preloaderQuoteEl.innerHTML = preloaderQuotes[preloaderIndex] +
      '<span class="dots"><span>.</span><span>.</span><span>.</span></span>';
  }
}, 900);

window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('hide');
    clearInterval(preloaderInterval);
  }, 700);
});

// ============================================
// CUSTOM CURSOR (sparkle diganti jadi hati, vibes cozy)
// ============================================
const cursorDot = document.getElementById('cursorDot');
const cursorSparkle = document.getElementById('cursorSparkle');
cursorSparkle.textContent = '❤️';

let sparkleX = 0, sparkleY = 0;
window.addEventListener('mousemove', (e) => {
  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top = e.clientY + 'px';
  sparkleX = e.clientX;
  sparkleY = e.clientY;
});

function followCursor() {
  const curLeft = parseFloat(cursorSparkle.style.left || sparkleX);
  const curTop = parseFloat(cursorSparkle.style.top || sparkleY);
  const nextLeft = curLeft + (sparkleX - curLeft) * 0.15;
  const nextTop = curTop + (sparkleY - curTop) * 0.15;
  cursorSparkle.style.left = nextLeft + 'px';
  cursorSparkle.style.top = nextTop + 'px';
  requestAnimationFrame(followCursor);
}
followCursor();

document.querySelectorAll('a, button, .flip-card, .photo-card, .chip, .swatch, .mood-btn, .dock-btn').forEach(el => {
  el.addEventListener('mouseenter', () => cursorDot.style.transform = 'translate(-50%,-50%) scale(1.8)');
  el.addEventListener('mouseleave', () => cursorDot.style.transform = 'translate(-50%,-50%) scale(1)');
});

// ============================================
// AMBIENT SPARKLE DOTS DI BACKGROUND
// ============================================
const sparkleField = document.getElementById('sparkleField');
for (let i = 0; i < 18; i++) {
  const dot = document.createElement('span');
  dot.className = 'twinkle-dot';
  const size = Math.random() * 4 + 2;
  dot.style.width = size + 'px';
  dot.style.height = size + 'px';
  dot.style.left = Math.random() * 100 + '%';
  dot.style.top = Math.random() * 100 + '%';
  dot.style.animationDelay = (Math.random() * 4) + 's';
  sparkleField.appendChild(dot);
}

// ============================================
// BINTANG DI RUANG HENING
// ============================================
const starsField = document.getElementById('starsField');
for (let i = 0; i < 50; i++) {
  const star = document.createElement('span');
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  star.style.animationDelay = (Math.random() * 3) + 's';
  starsField.appendChild(star);
}

// ============================================
// TYPING EFFECT — kepribadian Ukasyah
// ============================================
const typingPhrases = [
  'gengsian.',
  'introvert sejati.',
  'kadang nga enakan, tapi peduli banget.',
  'banyak cerita di balik diem-nya.'
];
const typingEl = document.getElementById('typingText');
let phraseIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const phrase = typingPhrases[phraseIndex];
  if (!deleting) {
    charIndex++;
    typingEl.textContent = phrase.slice(0, charIndex);
    if (charIndex === phrase.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
  } else {
    charIndex--;
    typingEl.textContent = phrase.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % typingPhrases.length;
    }
  }
  setTimeout(typeLoop, deleting ? 35 : 65);
}
typeLoop();

// ============================================
// SCROLL REVEAL (Intersection Observer)
// ============================================
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// ============================================
// FLIP CARD
// ============================================
const flipCard = document.getElementById('flipCard');
flipCard.addEventListener('click', () => { flipCard.classList.toggle('flipped'); playPop(); });
flipCard.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { flipCard.classList.toggle('flipped'); playPop(); }
});

// ============================================
// THEME TOGGLE — light -> dark -> cozy (fitur 2)
// ============================================
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const themeOrder = ['light', 'dark', 'cozy'];
const themeIcons = { light: '🌙', dark: '☀️', cozy: '🧣' };

themeToggle.addEventListener('click', () => {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme') || 'light';
  const nextTheme = themeOrder[(themeOrder.indexOf(current) + 1) % themeOrder.length];
  html.setAttribute('data-theme', nextTheme);
  themeIcon.textContent = themeIcons[nextTheme];
  playPop();
});

// ============================================
// SCROLL PROGRESS BAR (fitur 6)
// ============================================
const scrollProgressFill = document.getElementById('scrollProgressFill');
const scrollProgressIcon = document.getElementById('scrollProgressIcon');
function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (scrollProgressFill) scrollProgressFill.style.width = percent + '%';
  if (scrollProgressIcon) scrollProgressIcon.style.left = percent + '%';
}
window.addEventListener('scroll', updateScrollProgress);
updateScrollProgress();

// ============================================
// JAM LOKAL — waktu Indonesia/WIB (fitur 10)
// ============================================
const localClockEl = document.getElementById('localClock');
function updateClock() {
  if (!localClockEl) return;
  const now = new Date();
  const formatted = new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta'
  }).format(now);
  localClockEl.textContent = '⏰ ' + formatted + ' WIB';
}
updateClock();
setInterval(updateClock, 1000 * 15);

// ============================================
// AUDIO PLAYER — Bertaut
// ============================================
const playBtn = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');
const audioPlayer = document.getElementById('audioPlayer');
const songCard = document.querySelector('.song-card');

playBtn.addEventListener('click', () => {
  playPop();
  if (audioPlayer.paused) {
    audioPlayer.play().then(() => {
      playIcon.textContent = '❚❚';
      songCard.classList.add('playing');
    }).catch(() => {
      showToast('taruh file bertaut.mp3 di folder yang sama ya, biar bisa diputer~');
    });
  } else {
    audioPlayer.pause();
    playIcon.textContent = '▶';
    songCard.classList.remove('playing');
  }
});

audioPlayer.addEventListener('ended', () => {
  playIcon.textContent = '▶';
  songCard.classList.remove('playing');
});

// ============================================
// TOAST KECIL buat microcopy notif
// ============================================
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.position = 'fixed';
    toast.style.bottom = '90px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    toast.style.background = 'var(--surface-strong)';
    toast.style.backdropFilter = 'blur(10px)';
    toast.style.padding = '12px 22px';
    toast.style.borderRadius = '999px';
    toast.style.fontSize = '.85rem';
    toast.style.fontWeight = '600';
    toast.style.color = 'var(--text)';
    toast.style.boxShadow = 'var(--shadow-soft)';
    toast.style.zIndex = '3000';
    toast.style.transition = 'opacity .3s ease, transform .3s ease';
    toast.style.opacity = '0';
    toast.style.maxWidth = '88vw';
    toast.style.textAlign = 'center';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
  }, 2800);
}

// ============================================
// GALLERY CAROUSEL (fitur 12)
// ============================================
const carouselTrack = document.getElementById('carouselTrack');
const carouselSlides = carouselTrack ? Array.from(carouselTrack.children) : [];
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');
const carouselDots = document.getElementById('carouselDots');
let carouselIndex = 0;

function renderCarouselDots() {
  if (!carouselDots) return;
  carouselDots.innerHTML = '';
  carouselSlides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === carouselIndex ? ' active' : '');
    dot.setAttribute('aria-label', 'foto ke-' + (i + 1));
    dot.addEventListener('click', () => goToSlide(i));
    carouselDots.appendChild(dot);
  });
}

function goToSlide(i) {
  carouselIndex = (i + carouselSlides.length) % carouselSlides.length;
  carouselTrack.style.transform = `translateX(-${carouselIndex * 100}%)`;
  renderCarouselDots();
}

if (carouselTrack && carouselSlides.length) {
  renderCarouselDots();
  carouselPrev.addEventListener('click', () => { goToSlide(carouselIndex - 1); playPop(); });
  carouselNext.addEventListener('click', () => { goToSlide(carouselIndex + 1); playPop(); });

  // swipe pakai pointer events
  let startX = null;
  const trackWrap = carouselTrack.parentElement;
  trackWrap.addEventListener('pointerdown', (e) => { startX = e.clientX; });
  trackWrap.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const diff = e.clientX - startX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? goToSlide(carouselIndex - 1) : goToSlide(carouselIndex + 1);
    }
    startX = null;
  });
}

// ============================================
// QUOTE GENERATOR (fitur 15)
// ============================================
const quotes = [
  'mager itu bukan males, itu healing versi efisien.',
  'gapapa diem, asal hati tetap anget kayak teh seduhan.',
  'introvert bukan berarti gak peduli, cuma butuh ruang aja.',
  'dracin marathon itu olahraga jiwa, serius.',
  'gengsi boleh, tapi jangan sampe lupa bilang makasih.',
  'rebahan dulu, dunia bisa nunggu lima menit lagi.'
];
let lastQuoteIndex = -1;
const quoteBtn = document.getElementById('quoteBtn');
const quoteText = document.getElementById('quoteText');
quoteBtn?.addEventListener('click', () => {
  let idx;
  do { idx = Math.floor(Math.random() * quotes.length); } while (idx === lastQuoteIndex && quotes.length > 1);
  lastQuoteIndex = idx;
  quoteText.textContent = quotes[idx];
  playPop();
});

// ============================================
// SKILL BARS — animasi isi pas kelihatan (fitur 17)
// ============================================
const skillFills = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.percent + '%';
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
skillFills.forEach(el => skillObserver.observe(el));

// ============================================
// MOOD TRACKER (fitur 5)
// ============================================
const moodDateEl = document.getElementById('moodDate');
if (moodDateEl) {
  const todayStr = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Asia/Jakarta' }).format(new Date());
  moodDateEl.textContent = 'hari ini, ' + todayStr;
}

const moodMessages = {
  selimut: 'lagi pengen meringkuk di selimut, jangan diganggu dulu yaa 🛏️',
  ngopi: 'mood-nya santai, ditemenin minuman anget 😌',
  dracin: 'lagi baper abis nonton drama, butuh waktu buat balik ke realita dulu 🎬',
  capek: 'lagi capek dikit, doain cepet fresh lagi yaa 🤍',
  senyum: 'lagi baik-baik aja kok, makasih udah nanya 🤍'
};
const moodButtons = document.querySelectorAll('.mood-btn');
const moodResult = document.getElementById('moodResult');
moodButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    moodButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    moodResult.textContent = moodMessages[btn.dataset.mood] || '...';
    playPop();
  });
});

// ============================================
// KALKULATOR JODOH DRACIN (fitur 8)
// ============================================
const quizCard = document.getElementById('quizCard');
const quizResults = {
  dingin: { emoji: '🥶', title: 'pemeran utama dingin tapi setia', desc: 'kamu tipe yang kelihatan jutek di luar tapi diem-diem paling royal kalau udah sayang. classic male lead vibes.' },
  manis: { emoji: '🍯', title: 'second lead manis & perhatian', desc: 'kamu tipe yang perhatiannya receh tapi nampol. selalu ada walau gak diminta.' },
  misterius: { emoji: '🌫️', title: 'karakter misterius elegan', desc: 'orang susah nebak isi kepalamu, tapi justru itu yang bikin penasaran.' },
  cerewet: { emoji: '🎀', title: 'sahabat cerewet paling siaga', desc: 'kamu comic relief sekaligus support system paling kuat di antara semua karakter.' }
};
let quizScores = { dingin: 0, manis: 0, misterius: 0, cerewet: 0 };

if (quizCard) {
  quizCard.addEventListener('click', (e) => {
    const opt = e.target.closest('.quiz-opt');
    if (!opt) return;
    playPop();
    quizScores[opt.dataset.score]++;
    const currentQ = opt.closest('.quiz-question');
    const qNum = parseInt(currentQ.dataset.q, 10);
    currentQ.hidden = true;

    const nextQ = quizCard.querySelector(`.quiz-question[data-q="${qNum + 1}"]`);
    if (nextQ) {
      nextQ.hidden = false;
    } else {
      const topType = Object.keys(quizScores).reduce((a, b) => quizScores[b] > quizScores[a] ? b : a);
      const result = quizResults[topType];
      document.getElementById('quizResultEmoji').textContent = result.emoji;
      document.getElementById('quizResultTitle').textContent = result.title;
      document.getElementById('quizResultDesc').textContent = result.desc;
      document.getElementById('quizResult').hidden = false;
    }
  });

  document.getElementById('quizRetake')?.addEventListener('click', () => {
    quizScores = { dingin: 0, manis: 0, misterius: 0, cerewet: 0 };
    document.querySelectorAll('.quiz-question').forEach(q => q.hidden = q.dataset.q !== '1');
    document.getElementById('quizResult').hidden = true;
    playPop();
  });
}

// ============================================
// FAQ ACCORDION (fitur 16)
// ============================================
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.faq-item').classList.toggle('open');
    playPop();
  });
});

// ============================================
// GUESTBOOK — sticky notes (fitur 3)
// ============================================
const guestbookForm = document.getElementById('guestbookForm');
const stickyBoard = document.getElementById('stickyBoard');
guestbookForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const nameInput = document.getElementById('gbName');
  const msgInput = document.getElementById('gbMsg');
  const name = nameInput.value.trim();
  const msg = msgInput.value.trim();
  if (!name || !msg) return;

  const note = document.createElement('div');
  note.className = 'sticky-note';
  note.style.transform = `rotate(${(Math.random() * 6 - 3).toFixed(1)}deg)`;

  const fromEl = document.createElement('p');
  fromEl.className = 'sticky-from';
  fromEl.textContent = 'dari ' + name;

  const msgEl = document.createElement('p');
  msgEl.className = 'sticky-msg';
  msgEl.textContent = '"' + msg + '"';

  note.appendChild(fromEl);
  note.appendChild(msgEl);
  stickyBoard.appendChild(note);

  nameInput.value = '';
  msgInput.value = '';
  showToast('makasih udah nempel sticky note ya 💌');
  playPop();
});

// ============================================
// PESAN RAHASIA lewat WA / Email (fitur 4)
// ============================================
const anonMsg = document.getElementById('anonMsg');
document.getElementById('anonWaBtn')?.addEventListener('click', () => {
  const text = anonMsg.value.trim();
  if (!text) { showToast('tulis pesannya dulu yaa~'); return; }
  window.open('https://wa.me/6285795646552?text=' + encodeURIComponent(text), '_blank');
  playPop();
});
document.getElementById('anonEmailBtn')?.addEventListener('click', () => {
  const text = anonMsg.value.trim();
  if (!text) { showToast('tulis pesannya dulu yaa~'); return; }
  window.location.href = 'mailto:maulidyaukasyah@gmail.com?subject=' + encodeURIComponent('Pesan dari website kamu') + '&body=' + encodeURIComponent(text);
  playPop();
});

// ============================================
// EASTER EGG — hujan emoji pas klik "seblak"/"matcha" (fitur 9)
// ============================================
const emojiRainEl = document.getElementById('emojiRain');
const eggEmojis = { seblak: ['🌶️', '🔥', '😋'], matcha: ['🍵', '🍃', '💚'] };

document.querySelectorAll('.egg-trigger').forEach(el => {
  el.addEventListener('click', () => {
    const set = eggEmojis[el.dataset.egg] || ['✨'];
    for (let i = 0; i < 26; i++) {
      const span = document.createElement('span');
      span.className = 'rain-emoji';
      span.textContent = set[Math.floor(Math.random() * set.length)];
      span.style.left = Math.random() * 100 + '%';
      span.style.fontSize = (Math.random() * 14 + 14) + 'px';
      span.style.animationDuration = (Math.random() * 1.5 + 2) + 's';
      emojiRainEl.appendChild(span);
      setTimeout(() => span.remove(), 3600);
    }
    playPop();
  });
});

// ============================================
// FOOTER SPARKLE INTERAKTIF (fitur 20)
// ============================================
const footerText = document.getElementById('footerText');
footerText?.addEventListener('click', (e) => {
  const rect = footerText.getBoundingClientRect();
  for (let i = 0; i < 10; i++) {
    const spark = document.createElement('span');
    spark.className = 'sparkle-burst';
    spark.textContent = '✨';
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * 60 + 20;
    spark.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    spark.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
    spark.style.left = (e.clientX) + 'px';
    spark.style.top = (e.clientY) + 'px';
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 950);
  }
  playPop();
});

// ============================================
// POP SOUND — bubble pop kecil (fitur 14), pakai Web Audio API
// ============================================
let audioCtx = null;
function playPop() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(280, audioCtx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.13);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.14);
  } catch (err) { /* abaikan kalau browser ga support */ }
}

// ============================================
// DREAM CARD — tilt 3D ikut mouse + modal
// ============================================
const dreamCard = document.getElementById('dreamCard');
dreamCard.addEventListener('mousemove', (e) => {
  const rect = dreamCard.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  dreamCard.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.02)`;
});
dreamCard.addEventListener('mouseleave', () => {
  dreamCard.style.transform = 'rotateY(0) rotateX(0) scale(1)';
});

const dreamModal = document.getElementById('dreamModal');
const dreamBtn = document.getElementById('dreamBtn');
const modalClose = document.getElementById('modalClose');

dreamBtn.addEventListener('click', () => { dreamModal.classList.add('open'); playPop(); });
modalClose.addEventListener('click', () => dreamModal.classList.remove('open'));
dreamModal.addEventListener('click', (e) => {
  if (e.target === dreamModal) dreamModal.classList.remove('open');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') dreamModal.classList.remove('open');
});

// ============================================
// BACK TO TOP
// ============================================
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 500);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// SMOOTH SCROLL buat link internal (scroll cue dsb)
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
