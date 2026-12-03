/* Illustrated 2D half-body SVG avatar — 240×320 viewBox */

const NS = 'http://www.w3.org/2000/svg';
const C = {
  navy:    '#2B2347', navyDeep: '#1A1530', pink: '#ED5D98',
  sky:     '#A0DEF5', skin:     '#F5CBA7', skinDk: '#E8B88A',
  brown:   '#4A3728', brownDk:  '#2B1A0E', browHair: '#5D4037',
  lips:    '#C0724A', mouthInt: '#8B2635', teeth: '#FAFAFA',
  white:   '#FFFFFF', sclera:   '#F8F8F8'
};

function el(tag, attrs = {}) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
}
function g(id, attrs = {}) {
  const e = el('g', attrs);
  if (id) e.id = id;
  return e;
}

export class Avatar2D {
  constructor(container, mode = 'full') {
    this._mode = mode;
    this._state = 'idle';
    this._visemeTgt = { closed: 1, aa: 0, ih: 0, oh: 0, ou: 0 };
    this._visemeW   = { closed: 1, aa: 0, ih: 0, oh: 0, ou: 0 };
    this._blushOpacity = 0;
    this._browOfsY = 0;

    // Idle anim vars
    this._t0 = Date.now();
    this._blinkNext = Date.now() + this._rnd(2500, 5000);
    this._blinkProgress = 0;
    this._blinking = false;
    this._saccadeNext = Date.now() + this._rnd(2000, 4000);
    this._eyeTgtX = 0; this._eyeTgtY = 0;
    this._eyeCurX = 0; this._eyeCurY = 0;
    this._nodPhase = 0;

    this._svg = this._build();
    container.appendChild(this._svg);
    this._raf();
  }

  _build() {
    const vb = this._mode === 'mini' ? '40 85 160 155' : '0 0 240 320';
    const svg = el('svg', {
      viewBox: vb, xmlns: NS, role: 'img',
      'aria-hidden': 'true',
      style: 'width:100%;height:100%;display:block;overflow:visible'
    });

    // ── BODY ──────────────────────────────────────────────────────
    if (this._mode !== 'mini') {
      const body = g('av-body');
      body.appendChild(el('path', {
        d: 'M5,290 C20,255 90,235 120,230 C150,235 220,255 235,290 L240,320 L0,320 Z',
        fill: C.navy
      }));
      // V-neck collar trim
      body.appendChild(el('path', {
        d: 'M90,232 L120,268 L150,232',
        fill: 'none', stroke: C.pink, 'stroke-width': '4', 'stroke-linejoin': 'round'
      }));
      svg.appendChild(body);

      // Neck
      svg.appendChild(el('rect', { x: '104', y: '192', width: '32', height: '38', rx: '8', fill: C.skin }));
    }

    // ── HEAD group (animated float+sway) ───────────────────────
    const head = g('av-head');
    head.style.transformOrigin = '120px 220px';

    // Hijab left drape
    head.appendChild(el('path', {
      d: 'M56,118 C40,145 42,195 54,220 C62,232 82,238 102,236 L98,228 C80,230 62,224 56,208 C46,188 46,145 58,124 Z',
      fill: C.navyDeep
    }));
    // Hijab right drape
    head.appendChild(el('path', {
      d: 'M184,118 C200,145 198,195 186,220 C178,232 158,238 138,236 L142,228 C160,230 178,224 184,208 C194,188 194,145 182,124 Z',
      fill: C.navyDeep
    }));
    // Hijab main cap
    head.appendChild(el('ellipse', { cx: '120', cy: '103', rx: '68', ry: '58', fill: C.navyDeep }));

    // Face skin
    head.appendChild(el('ellipse', { cx: '120', cy: '148', rx: '56', ry: '58', fill: C.skin }));

    // Pink hijab face-frame trim
    head.appendChild(el('path', {
      d: 'M64,132 Q90,118 120,116 Q150,118 176,132',
      fill: 'none', stroke: C.pink, 'stroke-width': '3.5', 'stroke-linecap': 'round'
    }));

    // ── GOGGLES ──────────────────────────────────────────────────
    const goggles = g('av-goggles');
    // Left lens
    goggles.appendChild(el('circle', { cx: '90', cy: '114', r: '18', fill: 'rgba(160,222,245,0.28)', stroke: C.pink, 'stroke-width': '2.5' }));
    // Right lens
    goggles.appendChild(el('circle', { cx: '150', cy: '114', r: '18', fill: 'rgba(160,222,245,0.28)', stroke: C.pink, 'stroke-width': '2.5' }));
    // Bridge
    goggles.appendChild(el('line', { x1: '108', y1: '114', x2: '132', y2: '114', stroke: C.pink, 'stroke-width': '2.5', 'stroke-linecap': 'round' }));
    // Left temple
    goggles.appendChild(el('line', { x1: '72', y1: '114', x2: '52', y2: '120', stroke: C.pink, 'stroke-width': '2', 'stroke-linecap': 'round' }));
    // Right temple
    goggles.appendChild(el('line', { x1: '168', y1: '114', x2: '188', y2: '120', stroke: C.pink, 'stroke-width': '2', 'stroke-linecap': 'round' }));
    head.appendChild(goggles);

    // ── EYEBROWS ─────────────────────────────────────────────────
    const brows = g('av-brows');
    brows.appendChild(el('path', { d: 'M78,136 Q96,130 114,135', fill: 'none', stroke: C.browHair, 'stroke-width': '3', 'stroke-linecap': 'round', id: 'av-brow-l' }));
    brows.appendChild(el('path', { d: 'M126,135 Q144,130 162,136', fill: 'none', stroke: C.browHair, 'stroke-width': '3', 'stroke-linecap': 'round', id: 'av-brow-r' }));
    head.appendChild(brows);

    // ── LEFT EYE ─────────────────────────────────────────────────
    const eyeL = g('av-eye-grp-l');
    eyeL.appendChild(el('ellipse', { cx: '93', cy: '153', rx: '16', ry: '12', fill: C.sclera }));
    const irisL = g('av-iris-l');
    irisL.appendChild(el('circle', { cx: '93', cy: '153', r: '8', fill: C.brown }));
    irisL.appendChild(el('circle', { cx: '93', cy: '153', r: '5', fill: C.navyDeep }));
    irisL.appendChild(el('circle', { cx: '96', cy: '150', r: '2.5', fill: C.white, opacity: '0.9' }));
    eyeL.appendChild(irisL);
    eyeL.appendChild(el('path', { d: 'M77,146 Q93,141 109,146', fill: 'none', stroke: C.navyDeep, 'stroke-width': '2.5', 'stroke-linecap': 'round' }));
    // Blink lid
    this._lidL = el('ellipse', { cx: '93', cy: '147', rx: '16', ry: '1', fill: C.skin, opacity: '0' });
    eyeL.appendChild(this._lidL);
    head.appendChild(eyeL);

    // ── RIGHT EYE ────────────────────────────────────────────────
    const eyeR = g('av-eye-grp-r');
    eyeR.appendChild(el('ellipse', { cx: '147', cy: '153', rx: '16', ry: '12', fill: C.sclera }));
    const irisR = g('av-iris-r');
    irisR.appendChild(el('circle', { cx: '147', cy: '153', r: '8', fill: C.brown }));
    irisR.appendChild(el('circle', { cx: '147', cy: '153', r: '5', fill: C.navyDeep }));
    irisR.appendChild(el('circle', { cx: '150', cy: '150', r: '2.5', fill: C.white, opacity: '0.9' }));
    eyeR.appendChild(irisR);
    eyeR.appendChild(el('path', { d: 'M131,146 Q147,141 163,146', fill: 'none', stroke: C.navyDeep, 'stroke-width': '2.5', 'stroke-linecap': 'round' }));
    this._lidR = el('ellipse', { cx: '147', cy: '147', rx: '16', ry: '1', fill: C.skin, opacity: '0' });
    eyeR.appendChild(this._lidR);
    head.appendChild(eyeR);

    // Store iris groups for saccades
    this._irisL = irisL;
    this._irisR = irisR;

    // ── NOSE ─────────────────────────────────────────────────────
    head.appendChild(el('circle', { cx: '117', cy: '168', r: '1.5', fill: C.lips, opacity: '0.6' }));
    head.appendChild(el('circle', { cx: '123', cy: '168', r: '1.5', fill: C.lips, opacity: '0.6' }));

    // ── BLUSH ────────────────────────────────────────────────────
    this._blushL = el('ellipse', { cx: '72', cy: '163', rx: '16', ry: '9', fill: C.pink, opacity: '0' });
    this._blushR = el('ellipse', { cx: '168', cy: '163', rx: '16', ry: '9', fill: C.pink, opacity: '0' });
    head.appendChild(this._blushL);
    head.appendChild(this._blushR);

    // ── MOUTH shapes ─────────────────────────────────────────────
    const mouth = g('av-mouth');
    this._mClosed = el('path', { d: 'M108,174 Q120,181 132,174', fill: 'none', stroke: C.lips, 'stroke-width': '2.5', 'stroke-linecap': 'round' });
    this._mIh = (() => {
      const gg = g(null); gg.style.opacity = '0';
      gg.appendChild(el('ellipse', { cx: '120', cy: '177', rx: '8', ry: '5', fill: C.mouthInt, stroke: C.lips, 'stroke-width': '1.5' }));
      return gg;
    })();
    this._mAa = (() => {
      const gg = g(null); gg.style.opacity = '0';
      gg.appendChild(el('ellipse', { cx: '120', cy: '179', rx: '16', ry: '12', fill: C.mouthInt, stroke: C.lips, 'stroke-width': '1.5' }));
      gg.appendChild(el('ellipse', { cx: '120', cy: '173', rx: '12', ry: '4', fill: C.teeth }));
      return gg;
    })();
    this._mOh = (() => {
      const gg = g(null); gg.style.opacity = '0';
      gg.appendChild(el('ellipse', { cx: '120', cy: '177', rx: '10', ry: '12', fill: C.mouthInt, stroke: C.lips, 'stroke-width': '1.5' }));
      return gg;
    })();
    this._mSmile = (() => {
      const gg = g(null); gg.style.opacity = '0';
      gg.appendChild(el('path', { d: 'M100,170 Q120,187 140,170', fill: 'none', stroke: C.lips, 'stroke-width': '2.5', 'stroke-linecap': 'round' }));
      gg.appendChild(el('ellipse', { cx: '120', cy: '173', rx: '16', ry: '5', fill: C.teeth }));
      return gg;
    })();
    mouth.appendChild(this._mClosed);
    mouth.appendChild(this._mIh);
    mouth.appendChild(this._mAa);
    mouth.appendChild(this._mOh);
    mouth.appendChild(this._mSmile);
    head.appendChild(mouth);

    svg.appendChild(head);
    this._headEl = head;
    return svg;
  }

  _rnd(min, max) { return min + Math.random() * (max - min); }

  _lerp(a, b, t) { return a + (b - a) * t; }

  _raf() {
    requestAnimationFrame(() => this._frame());
  }

  _frame() {
    const now = Date.now();
    const t = (now - this._t0) / 1000;

    // ── Viseme lerp ──────────────────────────────────────────────
    for (const k of Object.keys(this._visemeW)) {
      this._visemeW[k] = this._lerp(this._visemeW[k], this._visemeTgt[k], 0.35);
    }
    // Show dominant viseme
    const dom = Object.entries(this._visemeW).sort((a, b) => b[1] - a[1])[0][0];
    const opacity = w => String(Math.min(1, Math.max(0, w)));
    this._mClosed.style.opacity = dom === 'closed' ? '1' : '0';
    this._mIh.style.opacity  = dom === 'ih'   ? opacity(this._visemeW.ih)   : '0';
    this._mAa.style.opacity  = dom === 'aa'   ? opacity(this._visemeW.aa)   : '0';
    this._mOh.style.opacity  = (dom === 'oh' || dom === 'ou') ? '1' : '0';
    this._mSmile.style.opacity = dom === 'smile' ? '1' : '0';

    // ── Blush ─────────────────────────────────────────────────────
    const blushTgt = this._state === 'happy' ? 0.35 : 0;
    this._blushOpacity = this._lerp(this._blushOpacity, blushTgt, 0.05);
    const bo = String(this._blushOpacity);
    this._blushL.setAttribute('opacity', bo);
    this._blushR.setAttribute('opacity', bo);

    // ── Brow Y ───────────────────────────────────────────────────
    const browTgt = this._state === 'thinking' ? -4 : this._state === 'happy' ? -2 : 0;
    this._browOfsY = this._lerp(this._browOfsY, browTgt, 0.1);
    const brows = this._svg.querySelectorAll('#av-brow-l, #av-brow-r');
    brows.forEach(b => { b.style.transform = `translateY(${this._browOfsY}px)`; });

    // ── Blink ─────────────────────────────────────────────────────
    if (!this._blinking && now >= this._blinkNext) {
      this._blinking = true;
      this._blinkStart = now;
      this._blinkNext = now + this._rnd(2500, 6000);
    }
    if (this._blinking) {
      const bp = (now - this._blinkStart) / 150;
      const ry = bp < 0.5 ? bp * 2 : (1 - bp) * 2;
      const ry10 = Math.max(0, ry * 10);
      this._lidL.setAttribute('ry', String(ry10));
      this._lidL.setAttribute('opacity', String(Math.min(1, ry)));
      this._lidR.setAttribute('ry', String(ry10));
      this._lidR.setAttribute('opacity', String(Math.min(1, ry)));
      if (bp >= 1) { this._blinking = false; this._lidL.setAttribute('opacity', '0'); this._lidR.setAttribute('opacity', '0'); }
    }

    // ── Eye saccades ──────────────────────────────────────────────
    if (now >= this._saccadeNext) {
      this._eyeTgtX = this._state === 'thinking' ? this._rnd(-6, -2) : this._rnd(-4, 4);
      this._eyeTgtY = this._state === 'thinking' ? this._rnd(-5, -2) : this._rnd(-2, 3);
      this._saccadeNext = now + this._rnd(2000, 5000);
    }
    this._eyeCurX = this._lerp(this._eyeCurX, this._eyeTgtX, 0.08);
    this._eyeCurY = this._lerp(this._eyeCurY, this._eyeTgtY, 0.08);
    this._irisL.style.transform = `translate(${this._eyeCurX}px,${this._eyeCurY}px)`;
    this._irisR.style.transform = `translate(${this._eyeCurX}px,${this._eyeCurY}px)`;

    // ── Head movement ─────────────────────────────────────────────
    let floatY, swayRot, tiltDeg = 0;
    switch (this._state) {
      case 'speaking':
        floatY  = Math.sin(t * 5 * Math.PI) * 1.5;
        swayRot = Math.sin(t * 4 * Math.PI) * 1;
        break;
      case 'listening':
        floatY  = Math.sin(t * (2 * Math.PI / 3)) * 2;
        swayRot = 0;
        tiltDeg = 5;
        this._nodPhase = (this._nodPhase + 0.012) % (2 * Math.PI);
        floatY += Math.sin(this._nodPhase) * 2;
        break;
      case 'thinking':
        floatY  = Math.sin(t * (2 * Math.PI / 0.8)) * 2;
        swayRot = Math.sin(t * (2 * Math.PI / 1.6)) * 3;
        break;
      default: // idle, happy
        floatY  = Math.sin(t * (2 * Math.PI / 3)) * 3;
        swayRot = Math.sin(t * (2 * Math.PI / 4)) * 2;
    }
    this._headEl.style.transform =
      `translateY(${floatY}px) rotate(${swayRot + tiltDeg}deg)`;

    requestAnimationFrame(() => this._frame());
  }

  setState(state) {
    this._state = state;
    if (state === 'happy') {
      this._setVisemeTgt('smile', 1);
    } else if (state !== 'speaking') {
      this._setVisemeTgt('closed', 1);
    }
  }

  _setVisemeTgt(name, weight) {
    for (const k of Object.keys(this._visemeTgt)) this._visemeTgt[k] = 0;
    if (name in this._visemeTgt) this._visemeTgt[name] = weight;
    else this._visemeTgt.closed = 1;
  }

  setViseme(name, weight) {
    if (weight > 0) {
      for (const k of Object.keys(this._visemeTgt)) this._visemeTgt[k] = 0;
      if (name in this._visemeTgt) this._visemeTgt[name] = weight;
    } else {
      this._visemeTgt.closed = 1;
      for (const k of Object.keys(this._visemeTgt)) {
        if (k !== 'closed') this._visemeTgt[k] = 0;
      }
    }
  }
}
