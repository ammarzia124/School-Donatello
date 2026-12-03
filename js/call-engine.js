export class CallEngine {
  constructor({ avatar, voice, listener, getReply, detectLang, lang = 'auto' }) {
    this._avatar = avatar;
    this._voice = voice;
    this._listener = listener;
    this._getReply = getReply;
    this._detectLang = detectLang;
    this._lang = lang;
    this._lastLang = 'en';
    this._state = 'idle';
    this._onStateChange = null;
    this._seconds = 0;
    this._timerInterval = null;

    this._listener.addEventListener('vad-speech', () => {
      if (this._state === 'speaking') this._bargeIn();
    });
    this._listener.addEventListener('interim', e => {
      if (this._state === 'speaking') {
        const sim = this._similarity(e.text, this._voice.currentText);
        if (e.text.trim().split(/\s+/).length >= 2 && sim < 0.5) this._bargeIn();
      }
    });
    this._listener.addEventListener('final', e => {
      if (this._state === 'listening') this._handleFinal(e.text);
    });
  }

  get state() { return this._state; }
  onStateChange(fn) { this._onStateChange = fn; }

  async start() {
    await this._listener.start(this._lastLang);
    this._setState('greeting');
    this._tick();
    const greeting = this._getReply('salam assalam hello', this._lang === 'auto' ? 'ur' : this._lang);
    this._avatar.setState('speaking');
    this._voice.speak(greeting.speak, greeting.speakLang, {
      onStart:   () => this._avatar.setState('speaking'),
      onEnd:     () => { this._avatar.setState('listening'); this._setState('listening'); },
      onViseme:  (v, w) => this._avatar.setViseme(v, w)
    });
    this._onStateChange?.('greeting', greeting);
  }

  _handleFinal(text) {
    if (!text.trim()) return;
    this._setState('thinking');
    this._avatar.setState('thinking');

    const lang = this._lang === 'auto' ? this._detectLang(text) : this._lang;
    this._lastLang = lang;
    this._listener.setLang(lang);

    const reply = this._getReply(text, lang);
    setTimeout(() => {
      this._setState('speaking');
      this._avatar.setState('speaking');
      this._voice.speak(reply.speak, lang, {
        onEnd:    () => { this._avatar.setState('listening'); this._setState('listening'); },
        onViseme: (v, w) => this._avatar.setViseme(v, w)
      });
      this._onStateChange?.('speaking', reply);
    }, 350 + Math.random() * 250);
  }

  _bargeIn() {
    this._voice.cancel();
    this._avatar.setState('listening');
    this._setState('listening');
  }

  end() {
    this._voice.cancel();
    this._listener.stop();
    clearInterval(this._timerInterval);
    this._setState('idle');
    this._avatar.setState('idle');
  }

  setLang(lang) {
    this._lang = lang;
    this._listener.setLang(lang === 'auto' ? this._lastLang : lang);
  }

  _setState(s) {
    this._state = s;
    this._onStateChange?.(s);
  }

  _tick() {
    this._timerInterval = setInterval(() => {
      this._seconds++;
      const m = String(Math.floor(this._seconds / 60)).padStart(2, '0');
      const s = String(this._seconds % 60).padStart(2, '0');
      const el = document.getElementById('av-call-timer');
      if (el) el.textContent = `${m}:${s}`;
    }, 1000);
  }

  _similarity(a, b) {
    if (!a || !b) return 0;
    const wa = new Set(a.toLowerCase().split(/\s+/));
    const wb = new Set(b.toLowerCase().split(/\s+/));
    const inter = [...wa].filter(w => wb.has(w)).length;
    return inter / Math.max(1, Math.min(wa.size, wb.size));
  }
}
