export class Listener extends EventTarget {
  constructor() {
    super();
    this._active = false;
    this._stream = null;
    this._analyser = null;
    this._audioCtx = null;
    this._noiseFloor = 0.015;
    this._speechCount = 0;
    this._recog = null;
    this._pendingFinal = '';
    this._silenceTimer = null;
    this._lang = 'en';
  }

  get supported() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  async start(lang = 'en') {
    if (!this.supported) return;
    this._lang = lang;
    this._active = true;
    try {
      this._stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
      this._setupVAD();
    } catch { /* mic denied — STT still works */ }
    this._startRecognition(lang);
    this.dispatchEvent(new Event('start'));
  }

  _setupVAD() {
    this._audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const src = this._audioCtx.createMediaStreamSource(this._stream);
    this._analyser = this._audioCtx.createAnalyser();
    this._analyser.fftSize = 512;
    src.connect(this._analyser);
    setTimeout(() => { this._noiseFloor = Math.max(this._getRMS(), 0.01); }, 1000);
    this._vadLoop();
  }

  _vadLoop() {
    if (!this._active) return;
    const rms = this._getRMS();
    const lev = new Event('level');
    lev.rms = rms;
    this.dispatchEvent(lev);
    if (rms > this._noiseFloor * 2.5) {
      this._speechCount++;
      if (this._speechCount >= 12) {
        const sv = new Event('vad-speech');
        sv.rms = rms;
        this.dispatchEvent(sv);
        this._speechCount = 0;
      }
    } else {
      this._speechCount = Math.max(0, this._speechCount - 1);
    }
    requestAnimationFrame(() => this._vadLoop());
  }

  _getRMS() {
    if (!this._analyser) return 0;
    const data = new Float32Array(this._analyser.fftSize);
    this._analyser.getFloatTimeDomainData(data);
    let sum = 0;
    for (let i = 0; i < data.length; i++) sum += data[i] * data[i];
    return Math.sqrt(sum / data.length);
  }

  _startRecognition(lang) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    this._recog = new SR();
    this._recog.continuous = true;
    this._recog.interimResults = true;
    this._recog.maxAlternatives = 1;
    this._recog.lang = lang === 'ur' ? 'ur-PK' : 'en-US';

    this._recog.onresult = e => {
      let interim = '', final = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) final += r[0].transcript;
        else interim += r[0].transcript;
      }
      if (interim) {
        const ev = new Event('interim');
        ev.text = interim;
        this.dispatchEvent(ev);
      }
      if (final) {
        this._pendingFinal += ' ' + final;
        clearTimeout(this._silenceTimer);
        this._silenceTimer = setTimeout(() => {
          const t = this._pendingFinal.trim();
          this._pendingFinal = '';
          if (t) {
            const ev = new Event('final');
            ev.text = t;
            this.dispatchEvent(ev);
          }
        }, 700);
      }
    };
    this._recog.onend = () => {
      if (this._active) setTimeout(() => { try { this._recog.start(); } catch {} }, 300);
    };
    this._recog.onerror = e => {
      if (e.error !== 'aborted' && e.error !== 'no-speech')
        setTimeout(() => { try { this._recog.start(); } catch {} }, 500);
    };
    try { this._recog.start(); } catch {}
  }

  stop() {
    this._active = false;
    clearTimeout(this._silenceTimer);
    try { this._recog?.stop(); } catch {}
    this._stream?.getTracks().forEach(t => t.stop());
    try { this._audioCtx?.close(); } catch {}
    this._analyser = null;
    this.dispatchEvent(new Event('end'));
  }

  setLang(lang) {
    this._lang = lang;
    if (this._recog) {
      this._recog.lang = lang === 'ur' ? 'ur-PK' : 'en-US';
      try { this._recog.stop(); } catch {}
    }
  }
}
