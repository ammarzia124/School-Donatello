import { detectLang } from './lang.js';
import { getReply }   from './kb.js';
import { Voice }      from './voice.js';
import { Listener }   from './listener.js';
import { CallEngine } from './call-engine.js';
import { Avatar2D }   from './avatar2d.js';

// Expose to classic script.js
window._detectLang = detectLang;
window._getReply   = (text) => getReply(text, detectLang(text));

// ── Avatars ───────────────────────────────────────────────────────
const stage      = document.getElementById('av-stage');
const launchFace = document.getElementById('av-launcher-face');

let avatar;
try {
  const { Avatar3D } = await import('./avatar3d.js');
  avatar = await Avatar3D(stage);
} catch {
  avatar = new Avatar2D(stage, 'full');
}

const miniAvatar = launchFace ? new Avatar2D(launchFace, 'mini') : null;

window._setAvState = s => {
  avatar.setState(s);
  miniAvatar?.setState(s);
};

// ── Voice & Listener ──────────────────────────────────────────────
const voice    = new Voice();
const listener = new Listener();

window._speak = (text, lang) => {
  const result = voice.speak(text, lang || 'en', {
    onStart:  () => window._setAvState('speaking'),
    onEnd:    () => window._setAvState('idle'),
    onViseme: (v, w) => avatar.setViseme(v, w)
  });
  // Show Urdu voice tip once if no voice available
  if (result?.noVoice && lang === 'ur') {
    try {
      if (!sessionStorage.getItem('sd_no_ur_voice')) {
        sessionStorage.setItem('sd_no_ur_voice', '1');
        const msgs = document.getElementById('chat-messages');
        if (msgs) {
          const d = document.createElement('div');
          d.className = 'msg msg-bot';
          d.innerHTML = '<small style="color:var(--muted)">📢 Urdu awaaz ke liye Microsoft Edge use karein. Text mein jawab diya gaya hai.</small>';
          msgs.appendChild(d);
          msgs.scrollTop = msgs.scrollHeight;
        }
      }
    } catch {}
  }
};

// ── Language state ────────────────────────────────────────────────
let currentLang = 'auto';
try { currentLang = localStorage.getItem('sd_lang') || 'auto'; } catch {}

function setLangBtns(lang) {
  const label = lang === 'ur' ? 'اردو' : lang === 'en' ? 'EN' : 'Auto';
  document.getElementById('av-btn-lang')?.textContent !== undefined &&
    (document.getElementById('av-btn-lang').textContent = label);
  const ctrl = document.getElementById('av-ctrl-lang');
  if (ctrl) ctrl.textContent = label;
}
setLangBtns(currentLang);

function cycleLang() {
  currentLang = currentLang === 'auto' ? 'en' : currentLang === 'en' ? 'ur' : 'auto';
  setLangBtns(currentLang);
  try { localStorage.setItem('sd_lang', currentLang); } catch {}
  engine?.setLang(currentLang);
}
document.getElementById('av-btn-lang')?.addEventListener('click', cycleLang);
document.getElementById('av-ctrl-lang')?.addEventListener('click', cycleLang);

// ── Volume toggle ─────────────────────────────────────────────────
document.getElementById('av-btn-vol')?.addEventListener('click', e => {
  const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
  voice.setVolume(on);
  e.currentTarget.setAttribute('aria-pressed', String(on));
  e.currentTarget.textContent = on ? '🔊' : '🔇';
});

// ── Call screen ───────────────────────────────────────────────────
let engine = null;
const callScreen = document.getElementById('av-call-screen');

document.getElementById('av-btn-call')?.addEventListener('click', async () => {
  if (!listener.supported) return;
  document.body.classList.add('call-active');
  if (callScreen) { callScreen.classList.add('active'); callScreen.setAttribute('aria-hidden', 'false'); }
  engine = new CallEngine({ avatar, voice, listener, getReply, detectLang, lang: currentLang });
  engine.onStateChange((state, reply) => {
    const statusMap = { greeting: '🟢 Online', listening: '🟢 Listening…', thinking: '💭 Thinking…', speaking: '🔊 Speaking…', idle: '⏸ Paused' };
    const el = document.getElementById('av-call-status-text');
    if (el) el.textContent = statusMap[state] || state;
    // Show bot caption
    if (state === 'speaking' && reply) {
      const cb = document.getElementById('av-caption-bot');
      if (cb) cb.textContent = reply.speak?.slice(0, 80) + (reply.speak?.length > 80 ? '…' : '');
    }
    avatar.setState(state);
    miniAvatar?.setState(state);
  });
  // Show interim captions
  listener.addEventListener('interim', e => {
    const cu = document.getElementById('av-caption-user');
    if (cu) cu.textContent = e.text;
  });
  listener.addEventListener('final', e => {
    const cu = document.getElementById('av-caption-user');
    if (cu) cu.textContent = e.text;
  });
  try { await engine.start(); } catch (err) {
    console.warn('Call engine start failed:', err);
    endCall();
  }
});

document.getElementById('av-ctrl-end')?.addEventListener('click', endCall);

function endCall() {
  engine?.end();
  engine = null;
  document.body.classList.remove('call-active');
  if (callScreen) { callScreen.classList.remove('active'); callScreen.setAttribute('aria-hidden', 'true'); }
  window._setAvState('idle');
}

// ── Mute mic ──────────────────────────────────────────────────────
document.getElementById('av-ctrl-mute')?.addEventListener('click', e => {
  const muted = e.currentTarget.getAttribute('aria-pressed') === 'true';
  listener._stream?.getTracks().forEach(t => { t.enabled = muted; });
  e.currentTarget.setAttribute('aria-pressed', String(!muted));
  e.currentTarget.querySelector('span').textContent = muted ? 'Mic' : 'Muted';
});

// ── Call tip dismiss ──────────────────────────────────────────────
const callTip = document.getElementById('av-call-tip');
try { if (localStorage.getItem('sd_call_tip_seen')) callTip?.remove(); } catch {}
callTip?.querySelector('.av-tip-dismiss')?.addEventListener('click', () => {
  callTip.remove();
  try { localStorage.setItem('sd_call_tip_seen', '1'); } catch {}
});

// ── VAD audio ring ────────────────────────────────────────────────
listener.addEventListener('level', e => {
  const ring = document.querySelector('.av-ring-user');
  if (ring) ring.style.transform = `scale(${1 + Math.min(e.rms * 8, 0.6)})`;
});

// ── Quick mic for text chat ───────────────────────────────────────
const chatMicBtn = document.getElementById('chat-mic');
if (chatMicBtn) {
  if (!listener.supported) {
    chatMicBtn.classList.add('hidden');
  } else {
    let quickRecog = null;
    chatMicBtn.addEventListener('click', () => {
      if (chatMicBtn.classList.contains('active')) {
        quickRecog?.stop(); chatMicBtn.classList.remove('active'); return;
      }
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      quickRecog = new SR();
      quickRecog.lang = currentLang === 'ur' ? 'ur-PK' : 'en-US';
      quickRecog.interimResults = false;
      quickRecog.onresult = e => {
        const text = e.results[0][0].transcript;
        const chatInput = document.getElementById('chat-input');
        if (chatInput) { chatInput.value = text; }
        document.getElementById('chat-form')?.dispatchEvent(new Event('submit'));
      };
      quickRecog.onstart = () => { chatMicBtn.classList.add('active'); window._setAvState?.('listening'); };
      quickRecog.onend   = () => { chatMicBtn.classList.remove('active'); window._setAvState?.('idle'); };
      quickRecog.onerror = () => { chatMicBtn.classList.remove('active'); window._setAvState?.('idle'); };
      try { quickRecog.start(); } catch {}
    });
  }
}

// ── Hide call button if STT unsupported ───────────────────────────
if (!listener.supported) document.getElementById('av-btn-call')?.remove();

// ── First-visit tooltip ───────────────────────────────────────────
setTimeout(() => {
  const tip = document.getElementById('av-tooltip');
  if (!tip) return;
  try { if (localStorage.getItem('sd_tip_seen')) return; } catch {}
  tip.classList.add('visible');
  setTimeout(() => tip.classList.remove('visible'), 5000);
  try { localStorage.setItem('sd_tip_seen', '1'); } catch {}
}, 4000);
