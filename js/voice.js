export class Voice {
  constructor() {
    this._voices = [];
    this._vol = true;
    this._currentText = '';
    this._syllableTimer = null;
    if (window.speechSynthesis) {
      speechSynthesis.addEventListener('voiceschanged', () => {
        this._voices = speechSynthesis.getVoices();
      });
      this._voices = speechSynthesis.getVoices();
    }
  }

  pickVoice(lang) {
    const v = this._voices;
    if (lang === 'ur') {
      const ur = v.find(x => /^ur/i.test(x.lang));
      if (ur) return { voice: ur, field: 'urSpeak', noVoice: false };
      const hi = v.find(x => /^hi/i.test(x.lang));
      if (hi) return { voice: hi, field: 'hiSpeak', noVoice: false };
      return { voice: null, field: 'ur', noVoice: true };
    }
    const en = v.find(x => /^en/i.test(x.lang)) || v[0] || null;
    return { voice: en, field: 'en', noVoice: false };
  }

  speak(text, lang, { onStart, onEnd, onViseme } = {}) {
    if (!window.speechSynthesis) { onEnd?.(); return { noVoice: true }; }
    const plain = text.replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/\s+/g, ' ').trim();
    if (!plain || !this._vol) { onEnd?.(); return { noVoice: !this._vol }; }

    const { voice, noVoice } = this.pickVoice(lang);
    if (noVoice) { onEnd?.(); return { noVoice: true }; }

    speechSynthesis.cancel();
    clearInterval(this._syllableTimer);
    this._currentText = plain;

    // Sentence-split to avoid Chrome 60s cut-off
    const sentences = plain.match(/[^.!?؟\n]+[.!?؟]*/g)?.filter(s => s.trim()) || [plain];
    let idx = 0;
    let started = false;

    const speakNext = () => {
      if (idx >= sentences.length) { this._currentText = ''; onEnd?.(); return; }
      const utt = new SpeechSynthesisUtterance(sentences[idx++].trim());
      if (voice) utt.voice = voice;
      utt.lang = lang === 'ur' ? 'ur-PK' : 'en-US';
      utt.rate = 0.95;
      let boundaryFired = false;

      utt.onstart = () => {
        if (!started) { started = true; onStart?.(); }
        setTimeout(() => {
          if (!boundaryFired && onViseme)
            this._startSyllableSync(sentences[idx - 1] || '', onViseme);
        }, 400);
      };
      utt.onboundary = e => {
        if (e.name !== 'word') return;
        boundaryFired = true;
        clearInterval(this._syllableTimer);
        const word = plain.slice(e.charIndex, e.charIndex + (e.charLength || 4)).toLowerCase();
        const v = this._wordToViseme(word);
        onViseme?.(v, 0.9);
        setTimeout(() => onViseme?.('closed', 0), 180);
      };
      utt.onend = speakNext;
      utt.onerror = () => { this._currentText = ''; onEnd?.(); };
      speechSynthesis.speak(utt);
    };
    speakNext();
    return { noVoice: false };
  }

  _wordToViseme(word) {
    if (/[aAاآأإ]/.test(word)) return 'aa';
    if (/[eEiIیےى]/.test(word)) return 'ih';
    if (/[oOو]/.test(word)) return 'oh';
    if (/[uU]/.test(word)) return 'ou';
    return 'closed';
  }

  _startSyllableSync(text, onViseme) {
    const msPerChar = 1000 / 12;
    const matches = [...text.matchAll(/[aeiouAEIOUاویآأإ]/g)];
    if (!matches.length) return;
    let i = 0;
    this._syllableTimer = setInterval(() => {
      if (i >= matches.length) { clearInterval(this._syllableTimer); onViseme('closed', 0); return; }
      const ch = matches[i++][0];
      onViseme(this._wordToViseme(ch), 0.7);
    }, msPerChar * 3);
  }

  cancel() {
    if (window.speechSynthesis) speechSynthesis.cancel();
    clearInterval(this._syllableTimer);
    this._currentText = '';
  }

  get currentText() { return this._currentText; }
  setVolume(on) { this._vol = on; if (!on) this.cancel(); }
}
