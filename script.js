/* ============================================================
   School Donatello — script.js
   Vanilla JS only. No libraries.
   ============================================================ */

'use strict';

/* ============================================================
   PAGE LOADER — 5-second branded intro
   ============================================================ */
(function () {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  // Lock scroll while loading
  document.body.style.overflow = 'hidden';

  function hideLoader() {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    // Remove from DOM after transition ends
    loader.addEventListener('transitionend', () => loader.remove(), { once: true });
  }

  // Hide after 1.5 seconds
  setTimeout(hideLoader, 1500);
})();

/* ---- Helpers ---- */
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ============================================================
   1. HEADER — transparent to frosted-glass on scroll
   ============================================================ */
const header = $('site-header');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

/* ============================================================
   2. HAMBURGER MENU
   ============================================================ */
const hamburger = $('hamburger');
const navMenu   = $('nav-menu');

hamburger.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open);
  hamburger.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
});

// Close on nav link click
$$('#nav-menu .nav-link, #nav-menu .btn-pink').forEach(link => {
  link.addEventListener('click', closeNav);
});

// Close on outside click
document.addEventListener('click', e => {
  if (!header.contains(e.target)) closeNav();
});

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeNav();
});

function closeNav() {
  navMenu.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', 'Open navigation menu');
}

/* ============================================================
   3. SCROLL-SPY — highlight active nav link
   ============================================================ */
const sections = $$('main section[id]');
const navLinks  = $$('#nav-menu .nav-link');

const spyObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      const matches = link.getAttribute('href') === '#' + entry.target.id;
      link.setAttribute('aria-current', matches ? 'true' : 'false');
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => spyObserver.observe(s));

/* ============================================================
   4. SCROLL-REVEAL — fade-up on enter
   ============================================================ */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

$$('.reveal').forEach(el => revealObserver.observe(el));

/* ============================================================
   5. SCROLL-TO + PRE-FILL — CTA buttons that jump to form
   ============================================================ */
const interestSelect = $('f-interest');

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-interest]');
  if (!btn) return;

  const target = $('contact');
  if (target) {
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Pre-fill select after scroll settles
    setTimeout(() => {
      const val = btn.dataset.interest;
      const opt = [...interestSelect.options].find(o => o.value === val);
      if (opt) interestSelect.value = val;
    }, 400);
  }
});

/* ============================================================
   6. CONTACT FORM — validate then open WhatsApp
   ============================================================ */
const form       = $('contact-form');
const formStatus = $('form-status');

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm()) return;

  const name     = $('f-name').value.trim();
  const phone    = $('f-phone').value.trim();
  const interest = $('f-interest').value;
  const message  = $('f-message').value.trim();

  const text = encodeURIComponent(
    `Assalam o Alaikum!\n\nName: ${name}\nPhone: ${phone}\nInterested in: ${interest}\n\n${message}\n\n(Sent from School Donatello website)`
  );

  window.open(`https://wa.me/923701892995?text=${text}`, '_blank');

  formStatus.textContent = '✓ Opening WhatsApp with your message pre-filled. We\'ll reply shortly!';
  formStatus.className = 'form-status success';
  form.reset();
});

function validateForm() {
  let valid = true;

  const fields = [
    { el: $('f-name'),    check: v => v.trim().length >= 2,    msg: 'Please enter your name.' },
    { el: $('f-phone'),   check: v => /^[0-9+\s\-()]{7,15}$/.test(v.trim()), msg: 'Please enter a valid phone number.' },
    { el: $('f-message'), check: v => v.trim().length >= 5,    msg: 'Please enter a message.' },
  ];

  fields.forEach(({ el, check, msg }) => {
    const errEl = el.nextElementSibling;
    if (!check(el.value)) {
      el.classList.add('invalid');
      if (errEl) errEl.textContent = msg;
      valid = false;
    } else {
      el.classList.remove('invalid');
      if (errEl) errEl.textContent = '';
    }
  });

  return valid;
}

// Clear invalid state on input
['f-name', 'f-phone', 'f-message'].forEach(id => {
  const el = $(id);
  el.addEventListener('input', () => {
    el.classList.remove('invalid');
    const errEl = el.nextElementSibling;
    if (errEl) errEl.textContent = '';
    formStatus.textContent = '';
    formStatus.className = 'form-status';
  });
});

/* ============================================================
   7. NAV TRANSITION LOADER — brief pink bar on internal navigation
   ============================================================ */
const navLoader = $('nav-loader');

function showNavLoader(callback, duration = 700) {
  if (!navLoader) { callback(); return; }
  const bar = navLoader.querySelector('.nav-loader-bar');
  bar.style.width = '0%';
  navLoader.classList.add('active');
  // Trigger reflow so animation restarts
  void bar.offsetWidth;
  bar.style.transition = `width ${duration}ms ease`;
  bar.style.width = '100%';
  setTimeout(() => {
    navLoader.classList.remove('active');
    bar.style.transition = 'none';
    bar.style.width = '0%';
    callback();
  }, duration);
}

/* Make entire program card clickable */
$$('.program-card').forEach(card => {
  const link = card.querySelector('.program-link');
  if (!link) return;

  card.addEventListener('click', e => {
    // Let clicks on the actual link through without double-firing
    if (e.target.closest('.program-link')) return;
    e.preventDefault();
    showNavLoader(() => {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        const target = document.getElementById(href.slice(1));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.open(href, link.target || '_self');
      }
    });
  });
});

/* Nav links — brief loader before scrolling */
$$('#nav-menu .nav-link').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    e.preventDefault();
    closeNav();
    showNavLoader(() => {
      const target = document.getElementById(href.slice(1));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 500);
  });
});

/* ============================================================
   8. FOOTER — auto copyright year
   ============================================================ */
const yearEl = $('copy-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ============================================================
   9. CHATBOT
   ============================================================ */
const chatToggle   = $('chat-toggle');
const chatWindow   = $('chat-window');
const chatClose    = $('chat-close');
const chatMessages = $('chat-messages');
const chatForm     = $('chat-form');
const chatInput    = $('chat-input');
let chatOpened     = false;

// Responses — keyword matching
const BOT_RESPONSES = [
  {
    keys: ['salam', 'hi', 'hello', 'hey', 'asalam', 'assalam', 'greet'],
    reply: 'Assalam o Alaikum! 👋 I\'m the Donatello Assistant. How can I help you today? You can ask me about our programs, admission, location, events, or anything else!'
  },
  {
    keys: ['thank', 'thanks', 'shukriya', 'shukria'],
    reply: 'You\'re most welcome! 😊 Feel free to ask anything else or reach us on WhatsApp: <a href="https://wa.me/923701892995" target="_blank">+92 370 1892995</a>'
  },
  {
    keys: ['about', 'who are you', 'who started', 'founded', 'volunteer', 'origin'],
    reply: 'School Donatello was started — and is still powered — by a team of <strong>hard-working volunteers</strong> in Peshawar. Our mission is to provide free STEM, digital and vocational education to underprivileged and out-of-school children in Khyber Pakhtunkhwa. 💙'
  },
  {
    keys: ['program', 'course', 'learn', 'study', 'subject', 'offer'],
    reply: 'We offer three main programs: <br>1️⃣ <strong>STEM &amp; Digital Learning</strong> — AI sessions, coding &amp; digital literacy<br>2️⃣ <strong>Vocational Training</strong> — 5 practical trades (see below)<br>3️⃣ <strong>Community &amp; Outreach</strong> — enrolling out-of-school children, teacher training &amp; entrepreneurship<br><br>Which one would you like to know more about?'
  },
  {
    keys: ['stem', 'ai', 'digital', 'tech', 'coding', 'code', 'computer science', 'artificial'],
    reply: '💡 Our <strong>STEM &amp; Digital Learning</strong> program includes interactive digital courses, AI-focused sessions and hands-on STEM projects. It\'s designed to make technology accessible and exciting for all learners — no prior experience needed!'
  },
  {
    keys: ['vocational', 'trade', 'skill', 'practical', 'hands'],
    reply: '🔧 Our <strong>Vocational Training</strong> covers 5 trades:<br>🖥️ Computer Hardware<br>📱 Mobile Repair<br>✂️ Tailoring &amp; Fashion Design<br>💄 Beauty &amp; Cosmetology<br>♻️ Junk Arts<br><br>These skills lead directly to employment or self-employment!'
  },
  {
    keys: ['hardware', 'computer repair', 'pc', 'laptop'],
    reply: '🖥️ <strong>Computer Hardware</strong> — Learn to build, maintain and repair computer systems. A skill in constant demand for homes and businesses!'
  },
  {
    keys: ['mobile', 'phone repair', 'smartphone'],
    reply: '📱 <strong>Mobile Repair</strong> — Diagnose and fix smartphones and tablets. A highly in-demand skill in Pakistan\'s growing tech market!'
  },
  {
    keys: ['tailoring', 'fashion', 'sewing', 'stitching', 'design'],
    reply: '✂️ <strong>Tailoring &amp; Fashion Design</strong> — From stitching basics to entrepreneurship for creative minds. Perfect for starting your own fashion business!'
  },
  {
    keys: ['beauty', 'cosmetology', 'salon', 'grooming', 'makeup'],
    reply: '💄 <strong>Beauty &amp; Cosmetology</strong> — Professional grooming, skincare and salon skills for a thriving career in Pakistan\'s growing beauty industry!'
  },
  {
    keys: ['junk', 'arts', 'recycle', 'craft', 'creative'],
    reply: '♻️ <strong>Junk Arts</strong> — Turn discarded materials into beautiful, sellable products. Great for creative minds and sustainable enterprise!'
  },
  {
    keys: ['admission', 'enroll', 'join', 'register', 'apply', 'apply'],
    reply: 'To enroll a child or yourself, please contact us directly:<br>📞 <a href="tel:+923701892995">+92 370 1892995</a> (Primary)<br>💬 <a href="https://wa.me/923701892995" target="_blank">WhatsApp us here</a><br><br>Our team will guide you through the process — it\'s free and straightforward!'
  },
  {
    keys: ['fee', 'cost', 'price', 'pay', 'money', 'paid', 'free', 'charges'],
    reply: 'School Donatello is committed to free and accessible education for underprivileged children. For detailed information about any fees or specific programs, please contact us:<br>📞 <a href="tel:+923701892995">+92 370 1892995</a> or <a href="https://wa.me/923701892995" target="_blank">WhatsApp</a>'
  },
  {
    keys: ['outreach', 'rural', 'out-of-school', 'village', 'community', 'remote'],
    reply: '🌍 Our <strong>Community &amp; Outreach</strong> program identifies and enrolls out-of-school children from rural and peri-urban areas of Peshawar. We go where the need is greatest — removing barriers like fees, distance and awareness!'
  },
  {
    keys: ['teacher', 'training', 'educator', 'tutor', 'mentor'],
    reply: '📚 We run <strong>Teacher Training</strong> programs to build local educator capacity in modern, inclusive teaching methods. We also hold <strong>Entrepreneurship Workshops</strong> to help community members create sustainable livelihoods!'
  },
  {
    keys: ['event', 'paint', 'future', 'upcoming', 'activity', 'facebook event'],
    reply: '🎨 Our upcoming event is <strong>"Paint The Future"</strong> — a community event that brings together creativity, colour and hope! Full details will be shared soon.<br><br>👉 <a href="https://www.facebook.com/events/956145683624188/" target="_blank">View on Facebook</a>'
  },
  {
    keys: ['location', 'address', 'where', 'find', 'directions', 'map'],
    reply: '📍 We have two locations in Peshawar:<br><br><strong>Emerald Lodges:</strong><br>Street 01, House No. 09, Emerald Lodges, Warsak Road, Peshawar<br><br><strong>Town Iqra:</strong><br>Bilal Market, Town Iqra, Peshawar<br><br><a href="https://maps.google.com/maps?q=Emerald+Lodges,+Warsak+Road,+Peshawar" target="_blank">📌 Open in Google Maps</a>'
  },
  {
    keys: ['contact', 'phone', 'number', 'whatsapp', 'email', 'reach', 'call'],
    reply: 'You can reach us through:<br>📞 <a href="tel:+923701892995">+92 370 1892995</a> (Primary &amp; WhatsApp)<br>📞 <a href="tel:+923339155393">0333 9155393</a><br>✉️ <a href="mailto:Ammargulkhan21@gmail.com">Ammargulkhan21@gmail.com</a><br>💬 <a href="https://wa.me/923701892995" target="_blank">WhatsApp</a>'
  },
  {
    keys: ['facebook', 'instagram', 'social', 'fb', 'insta', 'media', 'follow'],
    reply: 'Follow us on social media for updates!<br>👍 <a href="https://www.facebook.com/SchoolDonatelloPeshawar/" target="_blank">Facebook</a><br>📸 <a href="https://www.instagram.com/schooldonatellopeshawar/" target="_blank">Instagram</a><br>💬 <a href="https://wa.me/923701892995" target="_blank">WhatsApp</a>'
  },
  {
    keys: ['volunteer', 'help', 'support', 'contribute'],
    reply: '🙋 Want to volunteer? We\'d love to have you! Whether you teach, mentor or organise, your time makes a direct difference.<br><br>Get in touch:<br>📞 <a href="tel:+923701892995">+92 370 1892995</a><br>💬 <a href="https://wa.me/923701892995" target="_blank">WhatsApp us</a>'
  },
  {
    keys: ['donate', 'partner', 'fund', 'sponsor', 'ngo', 'organisation'],
    reply: '💙 Thank you for wanting to support School Donatello! We welcome partnerships, donations and institutional support. Please reach out:<br>📞 <a href="tel:+923701892995">+92 370 1892995</a><br>✉️ <a href="mailto:Ammargulkhan21@gmail.com">Ammargulkhan21@gmail.com</a>'
  },
  {
    keys: ['timing', 'hours', 'schedule', 'time', 'open', 'when'],
    reply: '🕐 For current class timings and schedules, please contact us directly — we\'d be happy to help!<br>📞 <a href="tel:+923701892995">+92 370 1892995</a><br>💬 <a href="https://wa.me/923701892995" target="_blank">WhatsApp</a>'
  },
];

const FALLBACK_REPLY = 'I\'m not sure about that — but our team will be! 😊<br>Please reach out directly:<br>💬 <a href="https://wa.me/923701892995" target="_blank">WhatsApp: +92 370 1892995</a><br>📞 <a href="tel:+923701892995">Call us</a><br><small style="color:var(--muted)">Seedha hamare team se rabta karen!</small>';

const WELCOME_MSG = 'Assalam o Alaikum! 👋 I\'m the <strong>Donatello Assistant</strong>. I can help with programs, admission, vocational trades, our upcoming events, location, and more. How can I help you?<br><small style="color:var(--muted)">Humara assistant aap ki madad ke liye hazir hai!</small>';

function getBotReply(input) {
  const lower = input.toLowerCase();
  let best = { score: 0, reply: null };

  for (const { keys, reply } of BOT_RESPONSES) {
    const score = keys.filter(k => lower.includes(k)).length;
    if (score > best.score) best = { score, reply };
  }

  return best.reply || FALLBACK_REPLY;
}

function appendMsg(html, type) {
  const div = document.createElement('div');
  div.className = `msg msg-${type}`;
  div.innerHTML = html;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return div;
}

function showTyping() {
  const dots = document.createElement('div');
  dots.className = 'typing-dots';
  dots.setAttribute('aria-label', 'Donatello Assistant is typing');
  dots.innerHTML = '<span></span><span></span><span></span>';
  chatMessages.appendChild(dots);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return dots;
}

function sendUserMessage(text) {
  if (!text.trim()) return;
  appendMsg(escapeHtml(text), 'user');
  chatInput.value = '';
  setAvatarState('thinking');

  const dots = showTyping();
  setTimeout(() => {
    dots.remove();
    const reply = getBotReply(text);
    appendMsg(reply, 'bot');
    setAvatarState('idle');
    speak(reply);
  }, 800);
}

// Quick-reply chips
$$('.chat-chip').forEach(chip => {
  chip.addEventListener('click', () => sendUserMessage(chip.dataset.query));
});

// Form submit
chatForm.addEventListener('submit', e => {
  e.preventDefault();
  sendUserMessage(chatInput.value);
});

// Toggle open/close
chatToggle.addEventListener('click', () => {
  const open = chatWindow.classList.toggle('open');
  chatToggle.setAttribute('aria-expanded', open);
  chatWindow.setAttribute('aria-hidden', !open);
  chatToggle.setAttribute('aria-label', open ? 'Close chat' : 'Open chat with Donatello Assistant');

  if (open && !chatOpened) {
    chatOpened = true;
    setTimeout(() => { appendMsg(WELCOME_MSG, 'bot'); speak(WELCOME_MSG); }, 300);
    setTimeout(() => chatInput.focus(), 350);
  } else if (open) {
    setTimeout(() => chatInput.focus(), 100);
  }
});

chatClose.addEventListener('click', () => {
  chatWindow.classList.remove('open');
  chatToggle.setAttribute('aria-expanded', 'false');
  chatWindow.setAttribute('aria-hidden', 'true');
  chatToggle.setAttribute('aria-label', 'Open chat with Donatello Assistant');
  window.speechSynthesis && speechSynthesis.cancel();
  setAvatarState('idle');
  chatToggle.focus();
});

// Escape closes chat
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && chatWindow.classList.contains('open')) {
    chatWindow.classList.remove('open');
    chatToggle.setAttribute('aria-expanded', 'false');
    chatWindow.setAttribute('aria-hidden', 'true');
    window.speechSynthesis && speechSynthesis.cancel();
    setAvatarState('idle');
    chatToggle.focus();
  }
});

/* ============================================================
   10. AVATAR — TTS / STT / state
   ============================================================ */
const AI_CONFIG = { enabled: false, endpoint: '' };

const avatarFab = $('avatar-fab');
const micBtn    = $('chat-mic');

function setAvatarState(state) {
  if (avatarFab) avatarFab.dataset.state = state;
}

// ── TTS ─────────────────────────────────────────────────────
function speak(html) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const text = html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ').trim();
  if (!text) return;
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = 'en-US';
  utt.rate = 0.95;
  utt.onstart = () => setAvatarState('speaking');
  utt.onend   = () => setAvatarState('idle');
  utt.onerror = () => setAvatarState('idle');
  speechSynthesis.speak(utt);
}

// ── STT ─────────────────────────────────────────────────────
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let recog = null;
if (SR) {
  recog = new SR();
  recog.lang = 'en-US';
  recog.interimResults = false;
  recog.maxAlternatives = 1;
  recog.onresult = e => {
    const transcript = e.results[0][0].transcript;
    chatInput.value = transcript;
    sendUserMessage(transcript);
  };
  recog.onstart = () => { setAvatarState('listening'); micBtn && micBtn.classList.add('active'); };
  recog.onend   = () => { setAvatarState('idle');      micBtn && micBtn.classList.remove('active'); };
  recog.onerror = () => { setAvatarState('idle');      micBtn && micBtn.classList.remove('active'); };
}

if (micBtn) {
  if (!SR) {
    micBtn.classList.add('hidden');
  } else {
    micBtn.addEventListener('click', () => {
      if (avatarFab && avatarFab.dataset.state === 'listening') {
        recog.stop();
      } else {
        window.speechSynthesis && speechSynthesis.cancel();
        recog.start();
      }
    });
  }
}
