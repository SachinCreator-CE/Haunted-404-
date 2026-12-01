/*
 * Demon Cup · the haunted 404
 * ---------------------------
 * Everything the 404 does: the broken address and the help to get home, the tape, the match against Demon FC,
 * the Red Card fight, the Static Queen's ending and the haunting that stays with you afterwards.
 *
 * Loaded by 404.html as one plain script (no build step, no libraries), so every section can use the others.
 * Sound is synthesised with the Web Audio API; the only recordings are the voice lines in /assets/voice.
 *
 * Sections, in reading order (search for the name to jump to it):
 *    1. the missing path
 *    2. copy
 *    3. tape timecode
 *    4. the dark aura: wisps of smoke curling off the player
 *    5. embers
 *    6. noise: ambient grain + transition static
 *    7. sound (synthesised in the browser, no files)
 *    8. the demon's voice: the browser's own speech, dragged down low, over a growl
 *    9. helpers
 *   10. PLAY: 404 → last transmission
 *   11. REWIND: CRT off → colour bars → back to 404
 *   12. sounds that only the game uses
 *   13. the pitch, in world units
 *   14. state
 *   15. flow: in and out of the game
 *   16. the haunting
 *   17. controls
 *   18. lost in three languages
 *   19. it knows the way back: guess what the broken address meant
 *   20. a secret for the curious: an old remote's code
 *   21. match events
 *   22. evolution
 *   23. simulation
 *   24. drawing
 *   25. baked graphics: each animation frame is drawn once, then simply stamped every frame
 *   26. the crowd: tiered stands and a haunted audience, drawn in code
 *   27. 7–4: the Red Card. He eats Demon FC and you fight him bare-handed, side-on, in silhouette
 *   28. the summoning, on the pitch
 *   29. the fight
 *   30. drawing the fight
 *   31. drawing helpers
 */

const $ = (s) => document.querySelector(s);
const main = $('main'),
  intro = $('.intro'),
  match = $('.match'),
  frame = $('.frame');
const ball = $('.ball'),
  action = $('.action'),
  soundBtn = $('.sound');
const staticCv = $('.static'),
  roll = $('.roll'),
  flash = $('.flash'),
  bars = $('.bars');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- the missing path ---------- */
let path = location.pathname;
if (location.protocol === 'file:' || path === '/' || /\/(index|404)(\.html)?$/.test(path)) path = '/lost-page';
try {
  path = decodeURIComponent(path);
} catch (e) {}
if (path.length > 26) path = path.slice(0, 25) + '…';

/* ---------- copy ---------- */
const scenes = {
  intro: {
    chip: '404',
    kick: 'Transmission lost',
    h1: 'The lost fixture',
    line: [
      'You were looking for ',
      'path',
      '. The broadcast from the Hollow Ground cut out at 4–4 in stoppage time, and that page went down with it. One tape survived.',
    ],
    btn: 'Play the last tape',
    status: 'No signal',
    label: 'Signal lost',
    ticker: [
      'Page {p} not found',
      'Last signal: 90+4′, My Team 4 – 4 Demon FC',
      'Short on time? Type 777 to skip to the Red Card',
      'Floodlights still on',
      'Do not adjust your set',
      'One tape recovered from the stands',
      'Old remotes still remember the code',
      'Press play to watch the last transmission',
    ],
  },
  match: {
    chip: '90+4′',
    kick: 'Last transmission · tape 1 of 1',
    h1: 'One against eleven',
    line: [
      'The final frame before the signal died. The match never finished, and ',
      'path',
      ' is still out there, past their keeper. Score three and the broadcast comes back.',
    ],
    btn: 'Rewind',
    status: 'Live · tape',
    label: 'Tape',
    ticker: [
      (matchMedia('(pointer: coarse)').matches ? 'Tap the pitch' : 'Press Space') + ' to finish the match',
      'Score three goals to restore the signal',
      'Live from the Hollow Ground',
      'My Team 4 – 4 Demon FC',
      'Crowd attendance: 0 living',
      'Searching for {p}',
    ],
  },
};
let SOUL = false,
  freed = false;
try {
  SOUL = localStorage.getItem('hkSoul') === '1';
} catch (e) {}
let BACKN = 0; // how many times you have come back since she kept your soul
if (SOUL) {
  BACKN = 1;
  try {
    BACKN = (+localStorage.getItem('hkBack') || 0) + 1;
    localStorage.setItem('hkBack', String(BACKN));
  } catch (e) {}
}
scenes.free = {
  chip: '404',
  kick: 'Signal restored',
  h1: 'The page is free. You are not.',
  line: [
    'The match is over and the broadcast is back, but nothing lives at ',
    'path',
    '. The pitch is quiet again. Something on it kept a piece of you.',
  ],
  btn: 'Play the last tape',
  status: 'Signal restored',
  label: 'Soul not returned',
  ticker: [
    'Page {p} not found',
    'Full time: My Team 7 – 4',
    'The page is free',
    'Your soul was not returned',
    'She is still watching',
    'Do not stare back at the ball',
    'Keep the lights on tonight',
  ],
};
scenes.back = {
  chip: '404',
  kick: 'You came back',
  h1: 'You came back',
  line: ['You were looking for ', 'path', '. It is not here. The Hollow Ground kept your seat, and it kept your soul.'],
  btn: 'Play the last tape',
  status: 'Watching',
  label: 'Soul not returned',
  ticker: [
    'Page {p} not found',
    'Welcome back',
    'Your seat is still warm',
    'Soul status: not returned',
    'She remembers you',
    'The tape is waiting',
    'Press play if you dare',
  ],
};
/* every return is a little worse than the last */
const BACK_LINE = [
  'You came back. I kept your seat.',
  'There you are. I can see you.',
  'You came looking for something you lost. Everything lost ends up here.',
][Math.min(Math.max(BACKN, 1), 3) - 1];
if (BACKN === 2)
  Object.assign(scenes.back, {
    kick: 'Second return',
    h1: 'You came back again',
    line: ['You were looking for ', 'path', ' again. The Hollow Ground kept your seat, and every eye in it is on you.'],
  });
if (BACKN >= 3)
  Object.assign(scenes.back, {
    kick: 'Return ' + BACKN,
    h1: 'You never left',
    line: ['You were looking for ', 'path', '. You always are. Everything lost ends up here, and so do you.'],
  });
if (BACKN >= 2)
  scenes.back.ticker = ['Page {p} not found', 'You have come back ' + BACKN + ' times', 'She is counting'].concat(
    scenes.back.ticker.slice(1),
  );
const playIcon = '<path d="M6 4l14 8-14 8z" fill="currentColor"/>';
const rewIcon = '<path d="M11 5L3 12l8 7zM21 5l-8 7 8 7z" fill="currentColor"/>';
function setCopy(s, entered) {
  $('.chip').textContent = s.chip;
  $('.kick-text').textContent = s.kick;
  $('h1').textContent = s.h1;
  const line = $('.line');
  line.textContent = '';
  s.line.forEach((part) => {
    if (part === 'path') {
      const c = document.createElement('code');
      c.textContent = path;
      line.append(c);
    } else line.append(part);
  });
  action.querySelector('span').textContent = s.btn;
  action.querySelector('svg').innerHTML = entered ? rewIcon : playIcon;
  action.setAttribute('aria-label', entered ? 'Rewind to the 404 screen' : 'Play the last transmission');
  action.classList.toggle('primary', !entered);
  action.classList.toggle('ghost', entered);
  $('.kick').hidden = !entered;
  $('.status-text').textContent = s.status;
  $('.ticker .label').textContent = s.label;
  const items = s.ticker.map((t) => t.replace('{p}', path));
  const run = $('.ticker .run');
  run.textContent = '';
  for (let k = 0; k < 2; k++)
    items.forEach((t) => {
      const sp = document.createElement('span');
      sp.textContent = '◆ ' + t;
      run.append(sp);
    });
}
function setScene(entered) {
  main.classList.toggle('entered', entered);
  main.classList.toggle('live', entered);
  main.classList.toggle('nosig', !entered);
  intro.style.visibility = entered ? 'hidden' : 'visible';
  match.style.visibility = entered ? 'visible' : 'hidden';
  intro.setAttribute('aria-hidden', String(entered));
  match.setAttribute('aria-hidden', String(!entered));
  setCopy(entered ? scenes.match : freed ? scenes.free : SOUL ? scenes.back : scenes.intro, entered);
  entered ? startTC() : stopTC();
  setAura(entered);
}

/* ---------- tape timecode ---------- */
const tc = $('.tc');
let tcTimer = null,
  tcStart = 0;
const pad = (n) => String(n).padStart(2, '0');
function startTC() {
  stopTC();
  tcStart = performance.now();
  tcTimer = setInterval(() => {
    const f = Math.floor((performance.now() - tcStart) / 40) + (1 * 3600 + 34 * 60 + 12) * 25; // starts at 01:34:12:00
    tc.textContent = `${pad(Math.floor(f / 90000))}:${pad(Math.floor(f / 1500) % 60)}:${pad(Math.floor(f / 25) % 60)}:${pad(f % 25)}`;
  }, 40);
}
function stopTC() {
  clearInterval(tcTimer);
  tc.textContent = '--:--:--:--';
}

/* ---------- the dark aura: wisps of smoke curling off the player ---------- */
const smoke = $('.aura-smoke'),
  sctx = smoke.getContext('2d');
let wisps = [],
  auraOn = false,
  auraRAF = 0,
  lastT = 0;
// two soft smoke sprites, drawn once and reused every frame
function sprite(stops) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d'),
    g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  stops.forEach(([o, col]) => g.addColorStop(o, col));
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  return c;
}
const darkPuff = sprite([
  [0, 'rgba(14,6,22,.42)'],
  [0.6, 'rgba(14,6,22,.16)'],
  [1, 'rgba(14,6,22,0)'],
]);
const glowPuff = sprite([
  [0, 'rgba(150,80,230,.26)'],
  [0.5, 'rgba(96,40,160,.12)'],
  [1, 'rgba(60,20,110,0)'],
]);
const redPuff = sprite([
  [0, 'rgba(255,46,18,.55)'],
  [0.5, 'rgba(180,12,8,.26)'],
  [1, 'rgba(90,0,0,0)'],
]);
function sizeSmoke() {
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  smoke.width = Math.max(1, (smoke.offsetWidth * dpr) | 0);
  smoke.height = Math.max(1, (smoke.offsetHeight * dpr) | 0);
}
addEventListener('resize', () => auraOn && sizeSmoke());
// spawn points in image pixels (1672 × 941): around the body and along the ground at his feet
function spawn() {
  const side = Math.random() < 0.5 ? -1 : 1,
    roll = Math.random();
  let x, y;
  if (roll < 0.45) {
    x = 740 + side * (90 + Math.random() * 170);
    y = 820 + Math.random() * 55;
  } // ground, either side of the feet
  else if (roll < 0.8) {
    x = 705 + side * (95 + Math.random() * 90);
    y = 520 + Math.random() * 260;
  } // flanks of the body
  else {
    x = 705 + side * (40 + Math.random() * 60);
    y = 470 + Math.random() * 60;
  } // shoulders
  const dark = Math.random() < 0.55;
  return {
    x,
    y,
    vx: side * (8 + Math.random() * 22),
    vy: -(14 + Math.random() * 26),
    side,
    r: 10 + Math.random() * 16,
    grow: 16 + Math.random() * 22,
    life: 0,
    max: 2.4 + Math.random() * 2.6,
    ph: Math.random() * 6.28,
    dark,
  };
}
function auraFrame(t) {
  if (!auraOn) return;
  const dt = Math.min(0.05, (t - (lastT || t)) / 1000);
  lastT = t;
  if (typeof sampleFx === 'function') sampleFx(dt);
  const W = smoke.width,
    H = smoke.height,
    k = W / 1672;
  sctx.clearRect(0, 0, W, H);
  while (wisps.length < 56) wisps.push(spawn());
  for (let i = wisps.length - 1; i >= 0; i--) {
    const p = wisps[i];
    p.life += dt;
    if (p.life > p.max) {
      wisps[i] = spawn();
      continue;
    }
    const curl = Math.sin(p.ph + p.life * 2.1) * 26;
    p.x += (p.vx + curl * p.side * 0.6) * dt;
    p.y += p.vy * dt;
    p.r += p.grow * dt;
    const u = p.life / p.max,
      a = Math.sin(Math.PI * u); // fade in, then out
    sctx.globalAlpha = a;
    sctx.globalCompositeOperation = p.dark ? 'source-over' : 'screen';
    const d = p.r * k * 2;
    sctx.drawImage(p.dark ? darkPuff : glowPuff, p.x * k - d / 2, p.y * k - d / 2, d, d);
  }
  sctx.globalAlpha = 1;
  sctx.globalCompositeOperation = 'source-over';
  auraRAF = requestAnimationFrame(auraFrame);
}
function setAura(on) {
  if (reduce) on = false;
  if (on === auraOn) return;
  auraOn = on;
  cancelAnimationFrame(auraRAF);
  if (on) {
    sizeSmoke();
    wisps = Array.from({ length: 56 }, () => {
      const p = spawn();
      p.life = Math.random() * p.max;
      return p;
    });
    lastT = 0;
    auraRAF = requestAnimationFrame(auraFrame);
  } else sctx.clearRect(0, 0, smoke.width, smoke.height);
}

/* ---------- embers ---------- */
const embers = $('.embers');
for (let i = 0; i < 26; i++) {
  const e = document.createElement('i');
  e.style.left = Math.random() * 100 + '%';
  e.style.animationDelay = -Math.random() * 5 + 's';
  embers.append(e);
}

/* ---------- noise: ambient grain + transition static ---------- */
function noiseFill(cv) {
  const c = cv.getContext('2d'),
    im = c.createImageData(cv.width, cv.height),
    d = im.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = (Math.random() * 255) | 0;
    d[i] = v;
    d[i + 1] = v * 0.93;
    d[i + 2] = v * 0.86;
    d[i + 3] = 255;
  }
  c.putImageData(im, 0, 0);
}
const grain = $('.grain');
let lastGrain = 0;
function grainLoop(t) {
  if (t - lastGrain > 70) {
    noiseFill(grain);
    lastGrain = t;
  }
  requestAnimationFrame(grainLoop);
}
if (!reduce) requestAnimationFrame(grainLoop);
let staticOn = false;
function staticLoop() {
  if (!staticOn) return;
  noiseFill(staticCv);
  requestAnimationFrame(staticLoop);
}
function setStatic(on) {
  staticOn = on;
  if (on) staticLoop();
}

/* ---------- sound (synthesised in the browser, no files) ---------- */
let ac = null,
  soundOn = true;
function audio() {
  if (!soundOn) return null;
  if (!ac) {
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      return null;
    }
  }
  if (ac.state === 'suspended') ac.resume();
  return ac;
}
function thump() {
  const a = audio();
  if (!a) return;
  const t = a.currentTime,
    o = a.createOscillator(),
    g = a.createGain();
  o.frequency.setValueAtTime(140, t);
  o.frequency.exponentialRampToValueAtTime(38, t + 0.28);
  g.gain.setValueAtTime(0.9, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + 0.4);
}
function thunder(vol = 0.5) {
  // a low rolling crack, only once the visitor has sound running
  if (!ac || !soundOn) return;
  const a = ac,
    t = a.currentTime,
    dur = 2.8,
    len = (a.sampleRate * dur) | 0,
    buf = a.createBuffer(1, len, a.sampleRate),
    ch = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    last = (last + 0.04 * (Math.random() * 2 - 1)) / 1.04;
    ch[i] = last * 6 * (i < a.sampleRate * 0.1 ? 2.2 : 1);
  }
  const s = a.createBufferSource(),
    f = a.createBiquadFilter(),
    g = a.createGain();
  s.buffer = buf;
  f.type = 'lowpass';
  f.frequency.setValueAtTime(900, t);
  f.frequency.exponentialRampToValueAtTime(80, t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.05);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  s.connect(f).connect(g).connect(a.destination);
  s.start(t);
}
function hiss(dur = 0.7, vol = 0.2) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime,
    len = (a.sampleRate * dur) | 0,
    buf = a.createBuffer(1, len, a.sampleRate),
    ch = buf.getChannelData(0);
  for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
  const s = a.createBufferSource(),
    f = a.createBiquadFilter(),
    g = a.createGain();
  s.buffer = buf;
  f.type = 'bandpass';
  f.frequency.value = 2400;
  f.Q.value = 0.6;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.04);
  g.gain.setValueAtTime(vol, t + dur - 0.15);
  g.gain.linearRampToValueAtTime(0, t + dur);
  s.connect(f).connect(g).connect(a.destination);
  s.start(t);
}
function roar() {
  const a = audio();
  if (!a) return;
  const t = a.currentTime,
    dur = 2.8,
    len = (a.sampleRate * dur) | 0,
    buf = a.createBuffer(1, len, a.sampleRate),
    ch = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    ch[i] = last * 3.5;
  }
  const s = a.createBufferSource(),
    f = a.createBiquadFilter(),
    g = a.createGain();
  s.buffer = buf;
  f.type = 'lowpass';
  f.frequency.value = 700;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.5, t + 0.5);
  g.gain.linearRampToValueAtTime(0, t + dur);
  s.connect(f).connect(g).connect(a.destination);
  s.start(t);
  const o = a.createOscillator(),
    lp = a.createBiquadFilter(),
    og = a.createGain();
  o.type = 'sawtooth';
  o.frequency.value = 46;
  lp.type = 'lowpass';
  lp.frequency.value = 160;
  og.gain.setValueAtTime(0, t);
  og.gain.linearRampToValueAtTime(0.12, t + 0.8);
  og.gain.linearRampToValueAtTime(0, t + dur);
  o.connect(lp).connect(og).connect(a.destination);
  o.start(t);
  o.stop(t + dur);
}
function tone(dur = 0.8) {
  // the classic end-of-broadcast test tone
  const a = audio();
  if (!a) return;
  const t = a.currentTime,
    o = a.createOscillator(),
    g = a.createGain();
  o.frequency.value = 1000;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.08, t + 0.02);
  g.gain.setValueAtTime(0.08, t + dur - 0.05);
  g.gain.linearRampToValueAtTime(0, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur);
}
soundBtn.addEventListener('click', () => {
  soundOn = !soundOn;
  soundBtn.setAttribute('aria-pressed', String(soundOn));
  soundBtn.querySelector('.wave').style.display = soundOn ? '' : 'none';
  soundBtn.querySelector('span').textContent = soundOn ? 'Sound' : 'Muted';
});

/* ---------- the demon's voice: the browser's own speech, dragged down low, over a growl ---------- */
const voiceBox = $('.voice'),
  voiceText = $('.voice p'),
  possess = $('.possess');
const canSpeak = 'speechSynthesis' in window;
let demonVoice = null,
  lastLine = 0,
  lineEnd = 0,
  lineTimers = [];
function pickVoice() {
  if (!canSpeak) return null;
  const vs = speechSynthesis.getVoices();
  if (!vs.length) return null;
  const en = vs.filter((v) => /^en/i.test(v.lang));
  const deep = /(male|daniel|fred|david|alex|george|ralph|bruce|james|guy|ryan|arthur|thomas|aaron|reed|eddy|rocko)/i;
  return en.find((v) => deep.test(v.name) && !/female/i.test(v.name)) || en[0] || vs[0];
}
if (canSpeak) {
  demonVoice = pickVoice();
  speechSynthesis.addEventListener &&
    speechSynthesis.addEventListener('voiceschanged', () => {
      demonVoice = pickVoice();
    });
}
function growl(dur, vol = 1) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime,
    out = a.createGain();
  out.gain.setValueAtTime(0, t);
  out.gain.linearRampToValueAtTime(0.15 * vol, t + 0.12);
  out.gain.setValueAtTime(0.15 * vol, t + Math.max(0.2, dur - 0.3));
  out.gain.linearRampToValueAtTime(0, t + dur);
  const shaper = a.createWaveShaper(),
    curve = new Float32Array(1024);
  for (let i = 0; i < 1024; i++) curve[i] = Math.tanh((i / 512 - 1) * 4);
  shaper.curve = curve;
  const lp = a.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 480;
  const trem = a.createGain();
  trem.gain.value = 0.6;
  const lfo = a.createOscillator(),
    lg = a.createGain();
  lfo.frequency.value = 6.5;
  lg.gain.value = 0.4;
  lfo.connect(lg).connect(trem.gain);
  [43, 64.4, 86.5].forEach((f) => {
    const o = a.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(f, t);
    o.frequency.linearRampToValueAtTime(f * 0.84, t + dur);
    o.connect(shaper);
    o.start(t);
    o.stop(t + dur + 0.05);
  });
  const len = (a.sampleRate * dur) | 0,
    buf = a.createBuffer(1, len, a.sampleRate),
    ch = buf.getChannelData(0);
  for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * 0.5;
  const breath = a.createBufferSource(),
    bp = a.createBiquadFilter(),
    bg = a.createGain();
  breath.buffer = buf;
  bp.type = 'bandpass';
  bp.frequency.value = 850;
  bp.Q.value = 0.7;
  bg.gain.value = 0.45;
  breath.connect(bp).connect(bg).connect(trem);
  shaper.connect(lp).connect(trem);
  trem.connect(out).connect(a.destination);
  lfo.start(t);
  lfo.stop(t + dur + 0.05);
  breath.start(t);
}
/* the monster's throat: every syllable of the line is roared through giant vowel formants */
const VOWELS = {
  a: [730, 1090, 2440],
  e: [530, 1840, 2480],
  i: [300, 2200, 2950],
  o: [570, 840, 2410],
  u: [320, 870, 2240],
  y: [300, 2100, 2900],
};
let cave = null;
function caveVerb(a) {
  // a long cavern echo, generated once
  if (cave) return cave;
  const len = (a.sampleRate * 2.8) | 0,
    buf = a.createBuffer(2, len, a.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  cave = a.createConvolver();
  cave.buffer = buf;
  const wet = a.createGain();
  wet.gain.value = 0.4;
  cave.connect(wet).connect(a.destination);
  return cave;
}
function syllables(text, rate) {
  const out = [],
    base = 0.2 / rate; // seconds per syllable at this speaking rate
  text
    .toLowerCase()
    .split(/(\s+|[,.!?…]+)/)
    .forEach((tok) => {
      if (!tok) return;
      if (/^[,.!?…]+$/.test(tok)) {
        out.push({ gap: /[,]/.test(tok) ? base * 0.9 : base * 1.6 });
        return;
      }
      if (/^\s+$/.test(tok)) {
        out.push({ gap: base * 0.15 });
        return;
      }
      let groups = tok.match(/[aeiouy]+/g) || ['u'];
      if (groups.length > 1 && /[^aeiou]e$/.test(tok)) groups = groups.slice(0, -1); // silent e
      groups.forEach((g) =>
        out.push({ v: VOWELS[g[0]] ? g[0] : 'u', d: base * (g.length > 1 ? 1.25 : 1) * (0.85 + Math.random() * 0.35) }),
      );
    });
  return out;
}
function monsterVoice(text, opts = {}) {
  const a = audio();
  if (!a) return 0;
  const rate = opts.rate || 0.62,
    t0 = a.currentTime + 0.05,
    vol = opts.whisper ? 0.5 : 1;
  const master = a.createGain();
  master.gain.value = 0.42 * vol;
  const shaper = a.createWaveShaper(),
    curve = new Float32Array(2048);
  for (let i = 0; i < 2048; i++) {
    const x = i / 1024 - 1;
    curve[i] = Math.tanh(x * 6) * 0.9;
  }
  shaper.curve = curve;
  shaper.oversample = '2x';
  const tone = a.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 2600;
  shaper.connect(tone).connect(master);
  master.connect(a.destination);
  master.connect(caveVerb(a));

  // the breath before it speaks
  const pre = 0.55,
    nb = a.createBuffer(1, (a.sampleRate * pre) | 0, a.sampleRate),
    nd = nb.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const inhale = a.createBufferSource(),
    ib = a.createBiquadFilter(),
    ig = a.createGain();
  inhale.buffer = nb;
  ib.type = 'bandpass';
  ib.frequency.setValueAtTime(500, t0);
  ib.frequency.linearRampToValueAtTime(1400, t0 + pre);
  ib.Q.value = 1.2;
  ig.gain.setValueAtTime(0, t0);
  ig.gain.linearRampToValueAtTime(0.1 * vol, t0 + pre * 0.8);
  ig.gain.linearRampToValueAtTime(0, t0 + pre);
  inhale.connect(ib).connect(ig).connect(a.destination);
  inhale.start(t0);

  let t = t0 + pre;
  const start = t;
  syllables(text, rate).forEach((s) => {
    if (s.gap) {
      t += s.gap;
      return;
    }
    const d = s.d,
      f = VOWELS[s.v].map((x) => x * 0.7); // a throat half again as long as a man's
    const pitch = (opts.whisper ? 70 : 52) * (1 + rnd(-0.06, 0.06));
    const env = a.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(1, t + 0.05);
    env.gain.setValueAtTime(1, t + d * 0.6);
    env.gain.exponentialRampToValueAtTime(0.001, t + d + 0.12);
    // vocal cords: two rough sawtooths a little apart, sliding down, plus a subharmonic
    [
      [1, 0.5],
      [1.012, 0.35],
      [0.5, 0.45],
    ].forEach(([m, g]) => {
      const o = a.createOscillator(),
        og = a.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(pitch * m * 1.08, t);
      o.frequency.exponentialRampToValueAtTime(pitch * m * 0.9, t + d);
      og.gain.value = g;
      o.connect(og).connect(env);
      o.start(t);
      o.stop(t + d + 0.15);
    });
    // grit in the throat
    const nl = a.createBuffer(1, (a.sampleRate * (d + 0.15)) | 0, a.sampleRate),
      ndd = nl.getChannelData(0);
    for (let i = 0; i < ndd.length; i++) ndd[i] = (Math.random() * 2 - 1) * 0.55;
    const ns = a.createBufferSource();
    ns.buffer = nl;
    ns.connect(env);
    ns.start(t);
    // growl flutter: ring modulation at a slow, uneven rate
    const ring = a.createGain();
    ring.gain.value = 0.45;
    const lfo = a.createOscillator(),
      lg = a.createGain();
    lfo.type = 'square';
    lfo.frequency.value = rnd(24, 34);
    lg.gain.value = 0.55;
    lfo.connect(lg).connect(ring.gain);
    lfo.start(t);
    lfo.stop(t + d + 0.15);
    env.connect(ring);
    // the vowel: three formant bands
    f.forEach((fr, i) => {
      const bp = a.createBiquadFilter(),
        bg = a.createGain();
      bp.type = 'bandpass';
      bp.frequency.value = fr;
      bp.Q.value = i ? 7 : 5;
      bg.gain.value = [3.2, 2.2, 1.1][i];
      ring.connect(bp).connect(bg).connect(shaper);
    });
    t += d;
  });
  // the rumble under the whole line
  const dur = t - start + 0.4,
    sub = a.createOscillator(),
    sg = a.createGain();
  sub.type = 'sine';
  sub.frequency.setValueAtTime(38, start);
  sub.frequency.linearRampToValueAtTime(30, start + dur);
  sg.gain.setValueAtTime(0, start);
  sg.gain.linearRampToValueAtTime(0.32 * vol, start + 0.2);
  sg.gain.setValueAtTime(0.32 * vol, start + dur - 0.4);
  sg.gain.linearRampToValueAtTime(0, start + dur);
  sub.connect(sg).connect(a.destination);
  sub.start(start);
  sub.stop(start + dur + 0.05);
  return pre + (t - start);
}

function showCaption(text, ms, who) {
  voiceBox.querySelector('small').textContent = who || 'Signal intercepted · Demon FC';
  voiceText.textContent = '';
  const chars = [...text].map((c) => {
    const sp = document.createElement('span');
    sp.className = 'vc';
    sp.textContent = c;
    voiceText.append(sp);
    return sp;
  });
  voiceBox.getAnimations().forEach((a) => a.cancel());
  voiceBox.animate([{ opacity: 0 }, { opacity: 1, offset: 0.06 }, { opacity: 1, offset: 0.86 }, { opacity: 0 }], {
    duration: ms + 900,
    fill: 'forwards',
  });
  possess.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 0.7, offset: 0.8 }, { opacity: 0 }], {
    duration: ms + 900,
  });
  const step = Math.min(70, (ms * 0.7) / Math.max(1, chars.length));
  chars.forEach((sp, i) => setTimeout(() => sp.classList.add('on'), i * step));
}
/* every line is a pre-rendered demon recording in assets/voice, decoded once and played through Web Audio */
const VOICE_DIR = '/assets/voice/';
const VOICE = {
  'There you are. I can see you.': 'see',
  'You came looking for something you lost. Everything lost ends up here.': 'page',
  'Eleven of us. One of you. We never get tired.': 'captain',
  'Too slow. Just like the last one.': 'tackle1',
  'Your legs belong to us now.': 'tackle2',
  "Don't look at the stands.": 'tackle3',
  'Your page is buried under this pitch.': 'tackle4',
  'Nobody leaves the Hollow Ground.': 'tackle5',
  'I have kept this goal for a hundred years.': 'save1',
  'I can hear your heart beating.': 'save2',
  'They all tried that. They all stayed.': 'save3',
  'You will pay for that.': 'goal1',
  'Two. The crowd is getting hungry.': 'goal2',
  'Fine. Take your page.': 'win1',
  'We will still be here when your screen goes dark.': 'win2',
  'Time is up. Now you play for us. Forever.': 'timeup',
  'Go, then. We will be waiting in the static.': 'timeupwon',
  'Your soul. Give it to me.': 'soul1',
  'Now. Take my power.': 'soul2',
  'Bare hands against a sword? How pathetic.': 'qmock',
  'Now you have merged 70% with the demon.': 'qmerge',
  'Enough. Now see what we really are.': 'evolve',
  'Yes. Let the darkness in. Let it eat you.': 'consume',
  'Behind you...': 'whisper',
  'You can rewind the tape. Not us.': 'rewind',
  'Leaving so soon? Keep the lights on tonight.': 'leaving',
  'The page is free.': 'qfree',
  'But I still have your soul.': 'qsoul',
  'And I will be watching.': 'qwatch',
  'You came back. I kept your seat.': 'qback',
  'Always.': 'qalways',
  'Seven? No. You are sent off.': 'rcintro',
  'Your hands mean nothing here.': 'rchands',
  'Kneel.': 'rckneel',
  'Enough. Now you burn.': 'rcenrage',
  'Red card.': 'rccard',
  'No. Not the light.': 'rcdie',
  'Sent off. Forever.': 'rcwin',
};
const voiceBufs = {};
let voiceLoading = false,
  curVoice = null;
function loadVoices() {
  const a = audio();
  if (!a || voiceLoading) return;
  voiceLoading = true;
  [...new Set(Object.values(VOICE))].forEach((id) => {
    fetch(VOICE_DIR + id + '.mp3')
      .then((r) => r.arrayBuffer())
      .then((b) => new Promise((res, rej) => a.decodeAudioData(b, res, rej)))
      .then((buf) => {
        voiceBufs[id] = buf;
      })
      .catch(() => {});
  });
}
function playClip(id, vol = 1) {
  // a sound effect from the recordings, layered over any voice line
  const buf = voiceBufs[id],
    a = soundOn && audio();
  if (!buf || !a) return;
  const src = a.createBufferSource(),
    g = a.createGain();
  src.buffer = buf;
  g.gain.value = vol;
  src.connect(g).connect(a.destination);
  src.start();
}
const lineMs = (text) => {
  const b = voiceBufs[VOICE[text]];
  return b ? b.duration * 1000 : Math.max(1300, text.length * 80);
};
function speak(text, opts = {}) {
  const now = performance.now();
  if (!opts.force && now - lastLine < (opts.gap || 2600)) return;
  lastLine = now;
  lineEnd = now + lineMs(text) / (opts.rate || 1);
  showCaption(text, Math.max(900, lineMs(text) - 450), opts.who);
  if (!soundOn) return;
  const buf = voiceBufs[VOICE[text]],
    a = audio();
  if (!buf || !a) return;
  if (curVoice)
    try {
      curVoice.stop();
    } catch (e) {}
  const src = a.createBufferSource(),
    g = a.createGain();
  src.buffer = buf;
  g.gain.value = opts.whisper ? 0.85 : 1;
  src.playbackRate.value = opts.rate || 1;
  if (opts.whisper && a.createStereoPanner) {
    // a whisper moves: from one ear, behind you, to the other
    const pn = a.createStereoPanner(),
      t = a.currentTime,
      side = Math.random() < 0.5 ? -1 : 1;
    pn.pan.setValueAtTime(side * 0.95, t);
    pn.pan.linearRampToValueAtTime(-side * 0.95, t + buf.duration);
    src.connect(g).connect(pn).connect(a.destination);
  } else src.connect(g).connect(a.destination);
  src.start();
  curVoice = src;
}
function say(lines, who) {
  // a few lines in a row
  lineTimers.forEach(clearTimeout);
  lineTimers = [];
  let at = 0;
  lines.forEach((l) => {
    lineTimers.push(setTimeout(() => speak(l, { force: true, who }), at));
    at += lineMs(l) + 250;
  });
}
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
function speakReady(text, opts = {}) {
  // load the voices if needed, then speak as soon as this line is decoded
  loadVoices();
  const id = VOICE[text],
    t0 = performance.now();
  const go = () => {
    if (!soundOn || voiceBufs[id] || performance.now() - t0 > 2500) speak(text, Object.assign({ force: true }, opts));
    else setTimeout(go, 120);
  };
  go();
}
/* a referee's whistle, heard in a haunted stadium */
function whistle(dur = 0.5, n = 1) {
  const a = audio();
  if (!a) return;
  for (let k = 0; k < n; k++) {
    const t = a.currentTime + 0.02 + k * (dur + 0.2),
      o = a.createOscillator(),
      g = a.createGain(),
      bp = a.createBiquadFilter(),
      lfo = a.createOscillator(),
      lg = a.createGain();
    o.type = 'sine';
    o.frequency.value = 2950;
    lfo.frequency.value = 26;
    lg.gain.value = 150;
    lfo.connect(lg).connect(o.frequency);
    bp.type = 'bandpass';
    bp.frequency.value = 2950;
    bp.Q.value = 1.6;
    const len = k === n - 1 ? dur * 1.6 : dur;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.075, t + 0.02);
    g.gain.setValueAtTime(0.075, t + len - 0.06);
    g.gain.linearRampToValueAtTime(0, t + len);
    o.connect(bp).connect(g).connect(a.destination);
    o.start(t);
    o.stop(t + len + 0.02);
    lfo.start(t);
    lfo.stop(t + len + 0.02);
  }
}
/* the floodlights failing */
function fizz() {
  const a = audio();
  if (!a) return;
  const t = a.currentTime,
    o = a.createOscillator(),
    f = a.createBiquadFilter(),
    g = a.createGain();
  o.type = 'sawtooth';
  o.frequency.value = 100;
  f.type = 'bandpass';
  f.frequency.value = 900;
  f.Q.value = 2;
  g.gain.setValueAtTime(0, t);
  [0, 0.06, 0.1, 0.17, 0.24, 0.5].forEach((dt, i) => g.gain.setValueAtTime(i % 2 ? 0 : 0.09, t + dt));
  g.gain.linearRampToValueAtTime(0, t + 0.6);
  o.connect(f).connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + 0.65);
  thump();
}
/* the room tone of the Hollow Ground: a low drone, wind through the stands, and now and then something far away */
let amb = null;
function ambStart() {
  if (amb || !soundOn) return;
  const a = audio();
  if (!a) return;
  const out = a.createGain();
  out.gain.value = 0;
  out.connect(a.destination);
  const lp = a.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 170;
  lp.Q.value = 4;
  const dg = a.createGain();
  dg.gain.value = 0.05;
  lp.connect(dg).connect(out);
  [41.2, 41.75, 61.9].forEach((f) => {
    const o = a.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = f;
    o.connect(lp);
    o.start();
  });
  const lfo = a.createOscillator(),
    lg = a.createGain();
  lfo.frequency.value = 0.06;
  lg.gain.value = 70;
  lfo.connect(lg).connect(lp.frequency);
  lfo.start();
  const len = (a.sampleRate * 4) | 0,
    buf = a.createBuffer(1, len, a.sampleRate),
    d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    d[i] = last * 3.2;
  }
  const ns = a.createBufferSource();
  ns.buffer = buf;
  ns.loop = true;
  const bp = a.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = 420;
  bp.Q.value = 0.8;
  const wl = a.createOscillator(),
    wg = a.createGain();
  wl.frequency.value = 0.09;
  wg.gain.value = 260;
  wl.connect(wg).connect(bp.frequency);
  wl.start();
  const ng = a.createGain();
  ng.gain.value = 0.16;
  ns.connect(bp).connect(ng).connect(out);
  ns.start();
  // a crowd you can't see: a murmur that only lives during the match
  const cs = a.createBufferSource();
  cs.buffer = buf;
  cs.loop = true;
  cs.playbackRate.value = 2.3;
  const c1 = a.createBiquadFilter();
  c1.type = 'bandpass';
  c1.frequency.value = 650;
  c1.Q.value = 0.6;
  const cm = a.createGain();
  cm.gain.value = 0.5;
  const cl = a.createOscillator(),
    cg = a.createGain();
  cl.frequency.value = 0.23;
  cg.gain.value = 0.25;
  cl.connect(cg).connect(cm.gain);
  cl.start();
  const crowd = a.createGain();
  crowd.gain.value = 0;
  cs.connect(c1).connect(cm).connect(crowd).connect(out);
  cs.start();
  out.gain.setTargetAtTime(1, a.currentTime, 1.2);
  amb = { out, crowd, crowdLevel: 0 };
  setInterval(() => {
    // far off: a moan, a creak, a whisper
    if (!soundOn || document.hidden || !amb) return;
    const r = Math.random();
    if (r < 0.3) growl(2.4, 0.22);
    else if (r < 0.45) hiss(0.35, 0.03);
    else if (r < 0.55 && gState === 'off' && !busy)
      speak('Behind you...', { whisper: true, gap: 30000, who: 'Something in the stands' });
  }, 9000);
}
function crowdTo(v) {
  if (!amb || !ac || amb.crowdLevel === v) return;
  amb.crowdLevel = v;
  amb.crowd.gain.setTargetAtTime(v, ac.currentTime, v < 0.1 ? 0.25 : 1.2);
}
function ambMute(on) {
  if (amb && ac) amb.out.gain.setTargetAtTime(on ? 1 : 0, ac.currentTime, 0.3);
}
['pointerdown', 'keydown'].forEach((ev) => addEventListener(ev, () => ambStart(), { once: true, capture: true }));
soundBtn.addEventListener('click', () => {
  if (soundOn) {
    ambStart();
    ambMute(true);
  } else ambMute(false);
});
soundBtn.addEventListener('click', () => {
  if (soundOn) loadVoices();
  else if (curVoice)
    try {
      curVoice.stop();
    } catch (e) {}
});

/* ---------- helpers ---------- */
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const anim = (el, frames, opts) => el.animate(frames, { fill: 'forwards', ...opts }).finished.catch(() => {});
// an animation cut short (a fast restart, a skipped scene) is expected, not an error
addEventListener('unhandledrejection', (e) => {
  if (e.reason && e.reason.name === 'AbortError') e.preventDefault();
});
const cancel = (el) => el.getAnimations().forEach((a) => a.cancel());
let busy = false;

/* ---------- PLAY: 404 → last transmission ---------- */
async function play() {
  if (busy || main.classList.contains('entered')) return;
  if (reduce) {
    setScene(true);
    focusMain();
    return;
  }
  busy = true;
  main.classList.add('busy');
  loadVoices();

  thump(); // 1. the kick
  frame.animate(
    [
      { transform: 'translate(0,0)' },
      { transform: 'translate(-7px,4px)' },
      { transform: 'translate(6px,-3px)' },
      { transform: 'translate(-3px,2px)' },
      { transform: 'translate(0,0)' },
    ],
    { duration: 320 },
  );
  const lunge = anim(
    intro,
    [
      { transform: 'scale(1)', filter: 'blur(0) brightness(1)' },
      { transform: 'scale(1.08)', filter: 'blur(0) brightness(1.05)', offset: 0.35 },
      { transform: 'scale(3.4)', filter: 'blur(9px) brightness(1.9) saturate(1.4)' },
    ],
    { duration: 950, easing: 'cubic-bezier(.55,0,.9,.45)' },
  );

  await wait(620); // 2. the signal breaks
  hiss(0.75);
  setStatic(true);
  anim(staticCv, [{ opacity: 0 }, { opacity: 0.92 }], { duration: 220 });
  roll.animate(
    [
      { opacity: 1, top: '-22%' },
      { opacity: 1, top: '110%' },
    ],
    { duration: 520, iterations: 2 },
  );
  await lunge;

  setScene(true); // 3. swap behind the static
  const settle = anim(
    match,
    [
      { transform: 'scale(1.35) translateY(3%)', filter: 'blur(8px) brightness(1.6) contrast(1.2)' },
      { transform: 'scale(1.06) translateY(0)', filter: 'blur(0) brightness(1) contrast(1)', offset: 0.45 },
      { transform: 'scale(1)', filter: 'blur(0) brightness(1) contrast(1)' },
    ],
    { duration: 2600, easing: 'cubic-bezier(.15,.7,.2,1)' },
  );
  await wait(180);

  roar(); // 4. signal locks
  setTimeout(
    () =>
      say(['There you are. I can see you.', 'You came looking for something you lost. Everything lost ends up here.']),
    1300,
  );
  flash.animate([{ opacity: 0 }, { opacity: 0.85, offset: 0.2 }, { opacity: 0 }], { duration: 420 });
  await anim(
    staticCv,
    [{ opacity: 0.92 }, { opacity: 0.35, offset: 0.3 }, { opacity: 0.6, offset: 0.45 }, { opacity: 0 }],
    { duration: 650 },
  );
  setStatic(false);

  await wait(400); // 5. caption returns
  main.classList.remove('busy');
  await settle;
  cancel(intro);
  busy = false;
  focusMain();
}

/* ---------- REWIND: CRT off → colour bars → back to 404 ---------- */
async function rewind() {
  if (busy || !main.classList.contains('entered')) return;
  if (reduce) {
    setScene(false);
    focusMain();
    return;
  }
  busy = true;
  main.classList.add('busy');
  hiss(0.4, 0.12);
  speak('You can rewind the tape. Not us.', { force: true });
  await anim(
    frame,
    [
      { transform: 'scale(1,1)', filter: 'brightness(1)' },
      { transform: 'scale(1,.004)', filter: 'brightness(5)', offset: 0.6 },
      { transform: 'scale(0,.004)', filter: 'brightness(8)' },
    ],
    { duration: 460, easing: 'cubic-bezier(.6,0,.9,.5)' },
  );

  bars.style.display = 'grid';
  bars.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 120 });
  tone(0.9);
  setScene(false);
  cancel(match);
  cancel(frame);
  await wait(1000);

  hiss(0.35, 0.14); // static, then power back on
  setStatic(true);
  staticCv.style.opacity = 0.9;
  await wait(260);
  bars.style.display = 'none';
  thump();
  frame.animate(
    [
      { transform: 'scale(1,.004)', filter: 'brightness(6)' },
      { transform: 'scale(1,1)', filter: 'brightness(1.4)', offset: 0.45 },
      { transform: 'scale(1,1)', filter: 'brightness(1)' },
    ],
    { duration: 650, easing: 'cubic-bezier(.15,.7,.2,1)' },
  );
  intro.animate([{ transform: 'scale(1.1)' }, { transform: 'scale(1)' }], {
    duration: 1000,
    easing: 'cubic-bezier(.15,.7,.2,1)',
  });
  await anim(staticCv, [{ opacity: 0.9 }, { opacity: 0 }], { duration: 380 });
  setStatic(false);
  staticCv.style.opacity = '';
  cancel(staticCv);
  await wait(250);
  main.classList.remove('busy');
  await wait(500);
  busy = false;
  focusMain();
}

ball.addEventListener('click', play);
action.addEventListener('click', () => (main.classList.contains('entered') ? rewind() : play()));

/* =====================================================================
   THE GAME: "One more kick", stoppage time on the haunted pitch.
   Dribble past Demon FC, beat the antlered keeper, score three to bring the signal back.
   Everything is drawn in code, so it keeps working with no connection.
   ===================================================================== */
const game = $('.game'),
  gcv = $('.gcv');
let gx = gcv.getContext('2d');
const kickBtn = $('.kick'),
  homeLink = $('.ctas a');
const sbClock = $('.sb-c');
const gWin = $('.gwin'),
  gNow = $('.gnow'),
  gHi = $('.ghi'),
  gBoard = $('.gboard'),
  gMsg = $('.gmsg'),
  gOver = $('.gover'),
  gGoal = $('.ggoal');
const coarse = matchMedia('(pointer: coarse)').matches;
const FIELD = 300,
  GROUND = 250; // world units: the field is 300 tall, grass line at 250
let BONE = '#d8c6a5',
  FUR = '#3d2c20',
  FURD = '#22170f',
  EYE = '#ffb04a',
  STRIPE_A = '#5e1414',
  STRIPE_B = '#170909';
const MONO = '"JetBrains Mono","Courier New",monospace';
let V = { w: 1, h: 1, dpr: 1, s: 1, offY: 0, vw: 600 };
let lowFx = false,
  fxSamples = [],
  fxEma = 0.016;
function sampleFx(dt) {
  if (lowFx || fxSamples.length > 90 || !dt) return;
  fxSamples.push(dt);
  if (fxSamples.length === 90) {
    const avg = fxSamples.slice(20).reduce((a, b) => a + b, 0) / 70;
    if (avg > 0.03) {
      lowFx = true;
      const w = $('.aura-warp');
      if (w) w.style.display = 'none';
    }
  }
}
let G = null,
  gState = 'off',
  gRAF = 0,
  gLast = 0,
  standTile = null;
const pad5 = (n) => String(Math.floor(n)).padStart(5, '0');
const rnd = (a, b) => a + Math.random() * (b - a);

function focusMain() {
  (main.classList.contains('entered') ? kickBtn : action).focus({ preventScroll: true });
}
function setTicker(label, items) {
  $('.ticker .label').textContent = label;
  const run = $('.ticker .run');
  run.textContent = '';
  for (let k = 0; k < 2; k++)
    items.forEach((t) => {
      const sp = document.createElement('span');
      sp.textContent = '◆ ' + t;
      run.append(sp);
    });
}

function makeStands() {
  if (standTile || !intro.naturalWidth) return;
  const nw = intro.naturalWidth,
    nh = intro.naturalHeight;
  const sy = (nh * 30) / 941,
    sw = (nw * 400) / 1672,
    sh = (nh * 295) / 941;
  const c = document.createElement('canvas');
  c.width = Math.round(sw * 2);
  c.height = Math.round(sh);
  const x = c.getContext('2d');
  x.drawImage(intro, 0, sy, sw, sh, 0, 0, sw, sh);
  x.save();
  x.translate(sw * 2, 0);
  x.scale(-1, 1);
  x.drawImage(intro, 0, sy, sw, sh, 0, 0, sw, sh);
  x.restore();
  x.fillStyle = 'rgba(6,7,11,.16)';
  x.fillRect(0, 0, c.width, c.height);
  const gr = x.createLinearGradient(0, 0, 0, c.height * 0.45); // fade the roofline into the sky
  gr.addColorStop(0, 'rgba(0,0,0,0)');
  gr.addColorStop(1, 'rgba(0,0,0,1)');
  x.globalCompositeOperation = 'destination-in';
  x.fillStyle = gr;
  x.fillRect(0, 0, c.width, c.height);
  standTile = c;
}

/* fixed decoration, laid out once and scrolled */
const tufts = Array.from({ length: 70 }, () => ({ x: rnd(0, 640), h: rnd(3, 7), l: rnd(-2, 2), y: rnd(0, 6) }));
const cracks = Array.from({ length: 4 }, (_, i) => ({ x: i * 280 + rnd(0, 120), w: rnd(30, 70), y: rnd(10, 36) }));
const flames = Array.from({ length: 16 }, (_, i) => ({ x: i * 56 + rnd(0, 30), h: rnd(8, 18), p: rnd(0, 6) }));
const boards = ['Demon Cup', 'CH 404', 'No signal', 'Hollow Ground', 'Do not adjust your set', 'Demon FC'];
const mist = Array.from({ length: 7 }, (_, i) => ({ x: i * 110 + rnd(0, 60), y: rnd(14, 40), r: rnd(50, 80) }));

/* ---------- sounds that only the game uses ---------- */
function buzz(p) {
  try {
    navigator.vibrate && navigator.vibrate(p);
  } catch (e) {}
}
function kickSfx() {
  const a = audio();
  if (!a) return;
  const t = a.currentTime,
    o = a.createOscillator(),
    gn = a.createGain();
  o.type = 'triangle';
  o.frequency.setValueAtTime(320, t);
  o.frequency.exponentialRampToValueAtTime(110, t + 0.1);
  gn.gain.setValueAtTime(0.22, t);
  gn.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
  o.connect(gn).connect(a.destination);
  o.start(t);
  o.stop(t + 0.15);
}

/* ---------- the pitch, in world units ---------- */
const PITCH = { len: 1000, wid: 560, goalY: 280, goalHalf: 78 };
const BAR_Z = 64,
  TOP = 66,
  DEPTH = 0.41,
  CLOCK = 90; // 90 real seconds of stoppage time: 90+4:00 to 90+7:00
const sy = (y) => TOP + y * DEPTH; // far touchline at the top, near touchline lower down
const kz = (y) => 0.8 + (0.32 * y) / PITCH.wid; // nearer the camera = bigger
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
let bestGoals = 0,
  bestWin = 0;
try {
  bestGoals = +localStorage.getItem('hkBestGoals') || 0;
  bestWin = +localStorage.getItem('hkBestWin') || 0;
} catch (e) {}

function sizeGame() {
  const r = game.getBoundingClientRect(),
    dpr = Math.min(devicePixelRatio || 1, 1.5);
  gcv.width = Math.max(1, (r.width * dpr) | 0);
  gcv.height = Math.max(1, (r.height * dpr) | 0);
  game.style.setProperty('--gtop', $('.hud').getBoundingClientRect().bottom - r.top + 'px');
  const top = Math.max(
    $('.hud').getBoundingClientRect().bottom - r.top + 44,
    $('.gtop').getBoundingClientRect().bottom - r.top + 8,
  ); // below the scoreboard row, however many lines it takes
  game.style.setProperty('--gbot', top + 'px');
  const tk = $('.ticker'),
    tkVisible = tk.offsetParent !== null && getComputedStyle(tk).display !== 'none';
  const bottom = tkVisible ? tk.getBoundingClientRect().top - r.top : r.height;
  const landscapeTouch = coarse && r.width > r.height;
  const pad = landscapeTouch ? 0 : coarse ? Math.min(170, (bottom - top) * 0.3) : 8; // upright phones keep a band for thumbs
  const avail = Math.max(140, bottom - top - pad);
  const portrait = r.width < r.height;
  const s = Math.min(avail / FIELD, (r.width * (portrait ? 1 : 0.52)) / FIELD);
  V = {
    w: r.width,
    h: r.height,
    dpr,
    s,
    vw: r.width / s,
    offY: top + Math.max(0, avail - FIELD * s) * 0.5,
    ctrlY: landscapeTouch ? bottom - 64 : bottom - pad / 2,
    pad,
    overlay: landscapeTouch,
    ftop: top - 2,
    fbot: bottom,
  };
  game.style.setProperty('--gtop', $('.hud').getBoundingClientRect().bottom - r.top + 'px');
}
addEventListener('resize', () => {
  if (gState !== 'off') {
    sizeGame();
    pitchC = null;
    if (G) {
      G.cam = camTarget();
      queueBakes();
      queueCrowd();
    }
  }
});
const camTarget = () => {
  const span = PITCH.len + 230;
  if (V.vw >= span) return -120 - (V.vw - span) / 2;
  return clamp(G.p.x - V.vw * 0.38 + clamp(G.p.vx * 0.3, -50, 70), -120, PITCH.len + 110 - V.vw);
};

/* ---------- state ---------- */
const HOME = [
  [330, 120],
  [330, 440],
  [450, 280],
  [560, 160],
  [560, 400],
  [680, 280],
  [780, 110],
  [780, 450],
  [860, 215],
  [860, 345],
];
const HERO_KIT = {
  skin: '#c99b78',
  skinD: '#946a50',
  kit: '#e8ddcb',
  kitD: '#b5a68f',
  kitDD: '#8d7f6a',
  sock: '#ece4d6',
  boot: '#111',
};
const HERO_DARK = {
  skin: '#4a3c58',
  skinD: '#30263c',
  kit: '#241c30',
  kitD: '#1a1323',
  kitDD: '#110c18',
  sock: '#2a2139',
  boot: '#050307',
};
const DEMON_KIT = {
  BONE: '#d8c6a5',
  FUR: '#3d2c20',
  FURD: '#22170f',
  EYE: '#ffb04a',
  STRIPE_A: '#5e1414',
  STRIPE_B: '#170909',
};
const DEMON_EVOLVED = {
  BONE: '#efe0c2',
  FUR: '#2a0f0a',
  FURD: '#140504',
  EYE: '#ff2a14',
  STRIPE_A: '#9a1010',
  STRIPE_B: '#0c0303',
};
function wearDemon(k) {
  ({ BONE, FUR, FURD, EYE, STRIPE_A, STRIPE_B } = k);
}
// phase 0: the match as it was · 1: Demon FC have evolved (near impossible) · 2: the aura has taken you (back to phase-0 odds)
const PHASES = [
  { chase: 1, windup: 1, lunge: 1, tackleR: 13, nChase: 0, kReact: 1, kDive: 1, kReach: 22, pSpeed: 1, pShot: 1 },
  {
    chase: 1.45,
    windup: 0.6,
    lunge: 1.3,
    tackleR: 18,
    nChase: 5,
    kReact: 0.3,
    kDive: 1.8,
    kReach: 46,
    pSpeed: 1,
    pShot: 1,
  },
  {
    chase: 1.3,
    windup: 0.85,
    lunge: 1.2,
    tackleR: 14,
    nChase: 5,
    kReact: 1,
    kDive: 1.05,
    kReach: 24,
    pSpeed: 1.32,
    pShot: 1.25,
  },
];
// at 4-4 the first two attempts are rigged: the keeper reads everything. After that the match quietly lets you in,
// while still looking like a fight: defenders lunge and just miss, the keeper dives and comes up a fingertip short.
const RIGGED = {
  chase: 1.3,
  windup: 0.7,
  lunge: 1.25,
  tackleR: 17,
  nChase: 4,
  kReact: 0.3,
  kDive: 2.2,
  kReach: 40,
  pSpeed: 1,
  pShot: 1,
};
const MERCY = {
  chase: 0.9,
  windup: 1.4,
  lunge: 0.85,
  tackleR: 8,
  nChase: 3,
  kReact: 1.3,
  kDive: 0.85,
  kReach: 14,
  pSpeed: 1.06,
  pShot: 1.1,
};
const rigged = () => G && G.phase === 0 && (G.tries0 || 0) < 2,
  mercy = () => G && G.phase === 0 && (G.tries0 || 0) >= 2;
const D = () => (!G ? PHASES[0] : rigged() ? RIGGED : mercy() ? MERCY : PHASES[G.phase]);
function newGame() {
  G = {
    anim: 0,
    t: 0,
    goals: 0,
    dark: 0,
    eyes: false,
    pillar: 0,
    cracks: 0,
    writhe: 0,
    bars: 0,
    zoom: 1,
    lord: 0,
    lordRise: 0,
    claw: 0,
    soul: -1,
    beam: 0,
    hollow: 0,
    lift: 0,
    phase: 0,
    fails: 0,
    evoT: 0,
    evoKind: '',
    demonEvo: 0,
    heroEvo: 0,
    cam: 0,
    resetT: 0,
    kind: '',
    shotLock: 0,
    net: 0,
    shake: 0,
    paused: false,
    won: false,
    final: null,
    canRestart: false,
    p: { x: 110, y: 280, vx: 0, vy: 0, face: 1, phase: 0, hasBall: true, charge: 0, charging: false, dead: false },
    ball: { x: 118, y: 281, z: 0, vx: 0, vy: 0, vz: 0, rot: 0, free: false },
    keeper: { x: 986, y: 280, ty: 280, state: 'set', t: 0, dive: 0, dir: 1 },
    demons: HOME.map((h, i) => ({
      hx: h[0],
      hy: h[1],
      x: h[0],
      y: h[1],
      vx: 0,
      vy: 0,
      state: 'hold',
      t: rnd(0, 3),
      cool: rnd(1.1, 1.8),
      face: 1,
      head: ['ram', 'antler', 'beak', 'ears'][i % 4],
    })),
    parts: [],
    keys: { l: 0, r: 0, u: 0, d: 0 },
    stick: { on: false, id: null, ox: 0, oy: 0, x: 0, y: 0 },
  };
  if (typeof bloodMoon !== 'undefined' && bloodMoon) {
    G.phase = 2;
    G.demonEvo = 1;
    G.heroEvo = 1;
    G.p.evo = true;
  }
  G.cam = camTarget();
  setBoard(4);
  $('.sb-c').textContent = clockText();
  $('.gwipe').classList.remove('on');
  gNow.textContent = clockText();
  gHi.textContent = 'Goals 0/3';
  tc.textContent = '90+4′';
}
function clockText() {
  const secs = 240 + Math.floor((G ? G.t : 0) * 2),
    m = Math.floor(secs / 60),
    ss = String(secs % 60).padStart(2, '0');
  return `90+${m}:${ss}`;
}
function kickoff() {
  const P = G.p,
    B = G.ball,
    K = G.keeper;
  Object.assign(P, {
    x: 110,
    y: 280,
    vx: 0,
    vy: 0,
    face: 1,
    hasBall: true,
    charge: 0,
    charging: false,
    dead: false,
    evo: G.phase === 2,
  });
  Object.assign(B, { x: 118, y: 281, z: 0, vx: 0, vy: 0, vz: 0, free: false, inNet: false });
  G.freeT = 0;
  Object.assign(K, { y: 280, ty: 280, state: 'set', dive: 0 });
  G.dying = 0;
  G.demons.forEach((d) => Object.assign(d, { x: d.hx, y: d.hy, vx: 0, vy: 0, state: 'hold', cool: rnd(1.1, 1.8) }));
  G.cam = camTarget();
  G.shotLock = 0;
  setStatic(true);
  staticCv.style.opacity = 0.5;
  staticCv.animate([{ opacity: 0.5 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).finished.then(
    () => {
      setStatic(false);
      staticCv.style.opacity = '';
      cancel(staticCv);
    },
    () => {},
  );
}

function showReady(paused) {
  gOver.hidden = true;
  gWin.hidden = true;
  gMsg.hidden = false;
  $('.gm-kick').textContent = paused ? 'Paused' : 'Stoppage time · score three to restore the signal';
  $('.gm-title').textContent = paused ? (coarse ? 'Tap to carry on' : 'Press Space to carry on') : 'Kick-off in 3';
  if (!paused && G) G.countdown = 3.4;
  $('.gm-keys').textContent = coarse
    ? 'Left thumb: drag to dribble · Right thumb: hold to power a shot, let go to shoot'
    : 'Arrows or WASD to dribble · Hold Space to power a shot, let go to shoot · Hold ↑ or ↓ as you shoot to aim for a corner';
}

/* ---------- flow: in and out of the game ---------- */
async function enterGame() {
  if (busy || gState !== 'off') return;
  loadVoices();
  lineTimers.forEach(clearTimeout);
  lineTimers = []; // the tape's lines stop when the match starts
  busy = true;
  main.classList.add('busy');
  thump();
  hiss(0.5, 0.16);
  setStatic(true);
  await anim(staticCv, [{ opacity: 0 }, { opacity: 0.92 }], { duration: 200 });
  main.classList.add('gaming');
  game.hidden = false;
  setAura(false);
  stopTC();
  makeStands();
  sizeGame();
  newGame();
  queueBakes();
  queueCrowd();
  runBakes(70);
  gState = 'ready';
  showReady(false);
  setTimeout(
    () => speak('Eleven of us. One of you. We never get tired.', { force: true, who: 'Demon FC · captain' }),
    700,
  );
  $('.status-text').textContent = 'In play';
  setTicker(
    'In play',
    coarse
      ? [
          'Drag with your left thumb to dribble',
          'Hold Shoot, let go to shoot',
          'Score three before 90+7',
          'Watch for the ! before a tackle',
          'Long shots get saved, get close and pick a corner',
        ]
      : [
          'Arrows or WASD to dribble',
          'Hold Space to power a shot',
          'Hold ↑ or ↓ while shooting to pick a corner',
          'Score three before 90+7',
          'Watch for the ! before a tackle',
          'Esc to leave the pitch',
        ],
  );
  gLast = 0;
  cancelAnimationFrame(gRAF);
  gRAF = requestAnimationFrame(gLoop);
  await wait(140);
  await anim(staticCv, [{ opacity: 0.92 }, { opacity: 0 }], { duration: 450 });
  setStatic(false);
  cancel(staticCv);
  main.classList.remove('busy');
  busy = false;
  game.focus({ preventScroll: true });
}
async function exitGame(toIntro, quiet) {
  if (busy || gState === 'off') return;
  crowdTo(0);
  busy = true;
  hiss(0.4, 0.14);
  setStatic(true);
  cancel(staticCv);
  await anim(staticCv, [{ opacity: 0 }, { opacity: 0.92 }], { duration: 180 });
  gState = 'off';
  cancelAnimationFrame(gRAF);
  crowdTo(0);
  game.hidden = true;
  gOver.hidden = true;
  gMsg.hidden = true;
  gWin.hidden = true;
  main.classList.remove('gaming');
  cancel(match);
  cancel(intro);
  cancel(frame);
  setScene(!toIntro);
  if (toIntro && !quiet) setTimeout(() => speak('Leaving so soon? Keep the lights on tonight.', { force: true }), 700);
  await wait(120);
  await anim(staticCv, [{ opacity: 0.92 }, { opacity: 0 }], { duration: 450 });
  setStatic(false);
  cancel(staticCv);
  busy = false;
  focusMain();
}
function start() {
  gState = 'run';
  gMsg.hidden = true;
  gLast = 0;
  if (skipRed) {
    // tape 7: the match is already 7–4 and he is coming up through the pitch
    skipRed = false;
    Object.assign(G, { phase: 2, heroEvo: 1, demonEvo: 1, goals: 3, tries0: 9 });
    G.p.evo = true;
    setBoard(7);
    gHi.textContent = 'Goals 3/3';
    startEvolution('boss');
  }
}
function restart() {
  if (gState !== 'over' || !G.canRestart) return;
  if (G.F) {
    restartFight();
    return;
  }
  setStatic(false);
  cancel(staticCv);
  gOver.hidden = true;
  gWin.hidden = true;
  newGame();
  start();
  game.focus({ preventScroll: true });
}
/* after the Red Card there is nothing left to play: the story ends back on the 404 */
let backTimer = 0;
function backTo404() {
  clearInterval(backTimer);
  backTimer = 0;
  if (gState === 'off') return;
  $('.gw-keep').textContent = 'Keep playing';
  freed = true;
  SOUL = true;
  try {
    localStorage.setItem('hkSoul', '1');
  } catch (e) {}
  exitGame(true, true).then(epilogue);
}
/* ---------- the haunting ---------- */
const peepBox = $('.peeps'),
  eyeCv = document.createElement('canvas');
eyeCv.className = 'eye';
eyeCv.setAttribute('aria-hidden', 'true');
$('.ball .disc').append(eyeCv);
const PEEPS = [
  [46.2, 26.5, 1],
  [54, 27.5, 1],
  [4, 25],
  [11, 31],
  [16, 22],
  [7.5, 35.5],
  [85, 27],
  [92, 22.5],
  [96, 33],
  [89, 35.5],
  [27, 15],
  [34, 11.5],
  [66, 13.5],
  [73, 18],
  [21, 42],
  [80, 44],
];
PEEPS.forEach(([x, y, q]) => {
  const e = document.createElement('span');
  e.className = 'peep shut' + (q ? ' q' : '');
  e.style.left = x + '%';
  e.style.top = y + '%';
  e.innerHTML = '<i></i><i></i>';
  peepBox.append(e);
});
const peeps = [...peepBox.children];
let peeping = false,
  idleT = 0,
  ptr = { x: innerWidth / 2, y: innerHeight / 2, t: 0 };
const onIntro = () => gState === 'off' && !busy && !main.classList.contains('entered');
function peepOpen(list, keep) {
  list.forEach((e, i) =>
    setTimeout(
      () => {
        e.classList.add('on');
        setTimeout(() => e.classList.remove('shut'), 180);
      },
      reduce ? 0 : i * rnd(60, 260),
    ),
  );
  peeping = !keep ? true : peeping;
}
function peepClose(fast) {
  peeps.forEach((e) => {
    if (!e.classList.contains('on')) return;
    setTimeout(
      () => {
        e.classList.add('shut');
        setTimeout(() => e.classList.remove('on'), 160);
      },
      fast || reduce ? 0 : rnd(0, 380),
    );
  });
  peeping = false;
}
function armIdle() {
  clearTimeout(idleT);
  idleT = setTimeout(
    () => {
      if (!onIntro() || document.hidden) {
        armIdle();
        return;
      }
      const pool = peeps.filter((e) => SOUL || !e.classList.contains('q')).sort(() => Math.random() - 0.5);
      peepOpen(pool.slice(0, SOUL ? 5 : 2 + ((Math.random() * 2) | 0)));
    },
    SOUL ? 5000 : 9000,
  );
}
let stareT = 0,
  stared = false;
function armStare() {
  // stay on the page long enough and something remarks on it
  clearTimeout(stareT);
  stareT = setTimeout(() => {
    if (stared || !onIntro() || document.hidden || main.classList.contains('epi')) {
      if (!stared) armStare();
      return;
    }
    stared = true;
    const h = new Date().getHours();
    showCaption(
      h >= 23 || h < 5
        ? 'It is late. Why are you still awake?'
        : 'You have been staring at this page for a while. So have we.',
      3200,
      'Something in the stands',
    );
    if (ac) hiss(0.6, 0.05);
  }, 30000);
}
armStare();
function stirred() {
  if (peeping) peepClose();
  armIdle();
}
addEventListener(
  'pointermove',
  (e) => {
    ptr = { x: e.clientX, y: e.clientY, t: performance.now() };
    const ex = (e.clientX / innerWidth - 0.5) * 4,
      ey = (e.clientY / innerHeight - 0.5) * 2.5;
    peepBox.style.setProperty('--ex', ex.toFixed(1) + 'px');
    peepBox.style.setProperty('--ey', ey.toFixed(1) + 'px');
    if (peeping && !main.classList.contains('epi')) stirred();
  },
  { passive: true },
);
['keydown', 'pointerdown', 'touchstart'].forEach((ev) =>
  addEventListener(
    ev,
    () => {
      if (!main.classList.contains('epi')) stirred();
    },
    { passive: true },
  ),
);
armIdle();
// the first time the page tunes in, something in the goal opens its eyes, then pretends it didn't
let firstLook = false;
function foreshadow() {
  if (firstLook || reduce) return;
  firstLook = true;
  setTimeout(() => {
    if (!onIntro()) return;
    peepOpen(peeps.slice(0, 2), true);
    setTimeout(() => {
      peeps.slice(0, 2).forEach((e) => {
        e.classList.add('shut');
        setTimeout(() => e.classList.remove('on'), 160);
      });
    }, 2300);
  }, 5200);
}
/* her eye, in the ball, once she has your soul */
const QEYE = {
  open: 0,
  target: 0,
  blink: 0,
  nextBlink: 3,
  px: 0,
  py: 0,
  hover: false,
  whispered: false,
  raf: 0,
  last: 0,
  quiet: 0,
  wt: 0,
};
function eyeLoop(t) {
  QEYE.raf = 0;
  if (!main.classList.contains('watching') || !onIntro() || document.hidden) return;
  const dt = QEYE.last ? Math.min(0.05, (t - QEYE.last) / 1000) : 0;
  QEYE.last = t;
  const r = eyeCv.getBoundingClientRect(),
    dpr = Math.min(2, devicePixelRatio || 1);
  if (r.width < 4) {
    QEYE.raf = requestAnimationFrame(eyeLoop);
    return;
  }
  const W = Math.round(r.width * dpr),
    H = Math.round(r.height * dpr);
  if (eyeCv.width !== W || eyeCv.height !== H) {
    eyeCv.width = W;
    eyeCv.height = H;
  }
  // where to look: the pointer, or wandering when there is none
  const cx = r.left + r.width / 2,
    cy = r.top + r.height / 2,
    idle = performance.now() - ptr.t > 4000;
  let tx = idle ? Math.sin(t / 1700) * 0.6 : (ptr.x - cx) / (innerWidth * 0.35),
    ty = idle ? Math.sin(t / 2300) * 0.3 : (ptr.y - cy) / (innerHeight * 0.35);
  const m = Math.hypot(tx, ty);
  if (m > 1) {
    tx /= m;
    ty /= m;
  }
  QEYE.px += (tx - QEYE.px) * Math.min(1, dt * (idle ? 2 : 9));
  QEYE.py += (ty - QEYE.py) * Math.min(1, dt * (idle ? 2 : 9));
  const want = QEYE.hover ? 0.55 : QEYE.target;
  QEYE.open += (want - QEYE.open) * Math.min(1, dt * 2.2);
  if (!reduce) {
    QEYE.nextBlink -= dt;
    if (QEYE.nextBlink <= 0) {
      QEYE.blink = 1;
      QEYE.nextBlink = rnd(2.5, 7);
    }
    QEYE.blink = Math.max(0, QEYE.blink - dt * 6);
  }
  const open = QEYE.open * (1 - Math.sin(Math.min(1, QEYE.blink) * Math.PI));
  const c = eyeCv.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, W, H);
  c.translate(W / 2, H / 2);
  const ew = W * 0.46,
    eh = H * 0.44 * open;
  if (eh > 0.5) {
    c.save();
    c.beginPath();
    c.moveTo(-ew, 0);
    c.quadraticCurveTo(0, -eh * 2, ew, 0);
    c.quadraticCurveTo(0, eh * 2, -ew, 0);
    c.closePath();
    c.shadowColor = '#8a3cff';
    c.shadowBlur = 18 * dpr;
    const sg = c.createRadialGradient(0, 0, 2, 0, 0, ew);
    sg.addColorStop(0, '#2a1830');
    sg.addColorStop(0.7, '#140a18');
    sg.addColorStop(1, '#050208');
    c.fillStyle = sg;
    c.fill();
    c.shadowBlur = 0;
    c.clip();
    c.strokeStyle = 'rgba(170,20,30,.55)';
    c.lineWidth = 1 * dpr; // veins
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * 6.283 + 0.3,
        x0 = Math.cos(a) * ew,
        y0 = Math.sin(a) * eh * 1.6;
      c.beginPath();
      c.moveTo(x0, y0);
      c.quadraticCurveTo(x0 * 0.6 + Math.sin(i * 3) * 6, y0 * 0.6, x0 * 0.35, y0 * 0.35);
      c.stroke();
    }
    const ir = H * 0.36,
      ix = QEYE.px * ew * 0.42,
      iy = QEYE.py * eh * 0.45;
    const ig = c.createRadialGradient(ix, iy, ir * 0.15, ix, iy, ir);
    ig.addColorStop(0, '#f0dcff');
    ig.addColorStop(0.35, '#a464ff');
    ig.addColorStop(0.8, '#5a1aa8');
    ig.addColorStop(1, '#1a0630');
    c.fillStyle = ig;
    c.beginPath();
    c.arc(ix, iy, ir, 0, 6.283);
    c.fill();
    c.strokeStyle = 'rgba(40,0,70,.6)';
    c.lineWidth = 1 * dpr;
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * 6.283;
      c.beginPath();
      c.moveTo(ix + Math.cos(a) * ir * 0.3, iy + Math.sin(a) * ir * 0.3);
      c.lineTo(ix + Math.cos(a) * ir * 0.95, iy + Math.sin(a) * ir * 0.95);
      c.stroke();
    }
    const pw = ir * (QEYE.hover ? 0.32 : 0.16);
    c.fillStyle = '#050008';
    c.beginPath();
    c.ellipse(ix, iy, pw, ir * 0.82, 0, 0, 6.283);
    c.fill();
    c.fillStyle = 'rgba(255,255,255,.75)';
    c.beginPath();
    c.arc(ix - ir * 0.35, iy - ir * 0.4, ir * 0.1, 0, 6.283);
    c.fill();
    c.restore();
  }
  c.strokeStyle = '#1a0d22';
  c.lineWidth = 2.5 * dpr;
  c.beginPath(); // the lids
  c.moveTo(-ew * 1.04, 0);
  c.quadraticCurveTo(0, -eh * 2, ew * 1.04, 0);
  c.moveTo(-ew * 1.04, 0);
  c.quadraticCurveTo(0, eh * 2, ew * 1.04, 0);
  c.stroke();
  QEYE.raf = requestAnimationFrame(eyeLoop);
}
function watch(open) {
  main.classList.add('watching');
  QEYE.target = open;
  if (reduce) QEYE.open = open;
  if (!QEYE.raf) QEYE.raf = requestAnimationFrame(eyeLoop);
}
function eyeWhisper() {
  // touch her eye and she answers, but never over her own lines
  clearTimeout(QEYE.wt);
  if (QEYE.whispered || !QEYE.hover || !main.classList.contains('watching') || !onIntro()) return;
  const w = Math.max(QEYE.quiet, lineEnd) - performance.now();
  if (w > 0) {
    QEYE.wt = setTimeout(eyeWhisper, w + 250);
    return;
  }
  QEYE.whispered = true;
  speak('Always.', { force: true, whisper: true, who: 'The Static Queen' });
}
$('.ball').addEventListener('pointerenter', () => {
  QEYE.hover = true;
  eyeWhisper();
});
$('.ball').addEventListener('pointerleave', () => {
  QEYE.hover = false;
  clearTimeout(QEYE.wt);
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && main.classList.contains('watching') && !QEYE.raf) QEYE.raf = requestAnimationFrame(eyeLoop);
});
/* the tab */
const iconEl = document.querySelector('link[rel="icon"]'),
  plainIcon = iconEl ? iconEl.href : '';
const EYE_ICON =
  'data:image/svg+xml,' +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='12' fill='#08060c'/><path d='M6 32Q32 8 58 32Q32 56 6 32z' fill='#1c0e24' stroke='#a070ff' stroke-width='3'/><circle cx='32' cy='32' r='11' fill='#9b5cff'/><ellipse cx='32' cy='32' rx='3' ry='10' fill='#050008'/></svg>",
  );
let baseTitle = document.title;
const setIcon = (href) => {
  if (iconEl) iconEl.href = href;
};
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    document.title = SOUL ? 'I can still see you' : 'Come back…';
    setIcon(EYE_ICON);
  } else {
    document.title = 'I saw you leave';
    setTimeout(() => {
      if (!document.hidden) {
        document.title = baseTitle;
        if (!SOUL) setIcon(plainIcon);
      }
    }, 2600);
  }
});
/* the title flickers into something else, for a heartbeat */
const ghostH1 = $('.ghost-h1');
(function glitchLoop() {
  setTimeout(
    () => {
      if (onIntro() && !reduce && !document.hidden) {
        ghostH1.textContent = freed
          ? 'You are not free'
          : SOUL
            ? 'Your soul is not here'
            : pick(['The lost soul', 'The last fixture', 'You were lost']);
        ghostH1.style.font = getComputedStyle($('h1')).font;
        ghostH1.style.top = $('h1').offsetTop + 'px';
        main.classList.add('glitching');
        setTimeout(() => main.classList.remove('glitching'), 140);
      }
      glitchLoop();
    },
    rnd(12000, 21000),
  );
})();
/* after the Red Card: she says goodbye, and doesn't mean it */
async function epilogue() {
  if (!freed) return;
  main.classList.add('epi');
  QEYE.quiet = performance.now() + 12100; // her three lines run about twelve seconds
  const alive = () => onIntro() || (main.classList.remove('epi'), false); // pressing play cuts her off
  baseTitle = '404 · The page is free';
  document.title = baseTitle;
  await wait(1100);
  if (!alive()) return;
  speakReady('The page is free.', { who: 'The Static Queen' });
  await wait(3300);
  if (!alive()) return;
  speak('But I still have your soul.', { force: true, who: 'The Static Queen' });
  heartbeat();
  watch(1);
  redFlash(0.3, 1000, '#5a1a9a');
  await wait(3500);
  if (!alive()) return;
  speak('And I will be watching.', { force: true, who: 'The Static Queen' });
  peepOpen(peeps, true);
  thunder(0.6);
  baseTitle = '404 · I am watching';
  document.title = baseTitle;
  setIcon(EYE_ICON);
  await wait(4200);
  peepClose();
  main.classList.remove('epi');
  lostNote('Signal restored. Soul not returned.', 6000);
}
/* coming back: she remembers */
if (SOUL) {
  baseTitle =
    BACKN >= 3 ? '404 · Everything lost ends up here' : BACKN === 2 ? '404 · I can see you' : '404 · You came back';
  document.title = baseTitle;
  setIcon(EYE_ICON);
  watch(0);
  setTimeout(
    () => {
      if (onIntro()) QEYE.target = 1;
    },
    BACKN >= 3 ? 400 : 2600,
  );
  const capMs = Math.max(2600, BACK_LINE.length * 70);
  QEYE.quiet = performance.now() + 3600 + capMs;
  const stare = () => {
    if (BACKN >= 2 && onIntro()) {
      peepOpen(peeps, true);
      setTimeout(() => {
        if (onIntro()) peepClose();
      }, 4200);
    }
  }; // the whole stand turns to look
  let greeted = false;
  const BACK_WHO = BACKN >= 2 ? undefined : 'The Static Queen'; // after the first return, the whole of Demon FC greets you
  setTimeout(() => {
    if (onIntro() && !greeted) {
      showCaption(BACK_LINE, capMs, BACK_WHO);
      stare();
    }
  }, 3200);
  const greet = (e) => {
    if (e.target.closest && e.target.closest('.ball, .ctas, a, .lostnav')) return;
    greeted = true;
    removeEventListener('pointerdown', greet, true);
    removeEventListener('keydown', greet, true);
    if (onIntro()) {
      speakReady(BACK_LINE, { who: BACK_WHO });
      stare();
      if (BACKN >= 3) thunder(0.5);
    }
  };
  addEventListener('pointerdown', greet, true);
  addEventListener('keydown', greet, true);
}
function keepPlaying() {
  if (gState !== 'won') return;
  if (G.bossBeaten) {
    backTo404();
    return;
  }
  gWin.hidden = true;
  G.F = null;
  $('.status-text').textContent = G.restored ? 'Signal restored' : 'In play';
  kickoff();
  gState = 'run';
  gLast = 0;
  game.focus({ preventScroll: true });
}

/* ---------- controls ---------- */
function inputVec() {
  let x = G.keys.r - G.keys.l,
    y = G.keys.d - G.keys.u;
  if (G.stick.on) {
    x = G.stick.x;
    y = G.stick.y;
  }
  const m = Math.hypot(x, y);
  if (m > 1) {
    x /= m;
    y /= m;
  }
  return { x, y };
}
function pressShoot() {
  if (gState === 'ready') {
    start();
    return;
  }
  if (gState === 'over') {
    restart();
    return;
  }
  if (gState === 'won') {
    keepPlaying();
    return;
  }
  if (gState !== 'run') return;
  if (G.paused) {
    G.paused = false;
    gMsg.hidden = true;
    gLast = 0;
    return;
  }
  if (G.p.hasBall) {
    G.p.charging = true;
    G.p.charge = 0;
  }
}
function releaseShoot() {
  if (G && gState === 'run' && G.p.charging) shoot();
}

const KEYMAP = {
  ArrowLeft: 'l',
  KeyA: 'l',
  ArrowRight: 'r',
  KeyD: 'r',
  ArrowUp: 'u',
  KeyW: 'u',
  ArrowDown: 'd',
  KeyS: 'd',
};
addEventListener('keydown', (e) => {
  const k = e.code;
  if (gState !== 'off') {
    if (gState === 'fight') {
      fightKey(e, true);
      return;
    }
    if (KEYMAP[k]) {
      e.preventDefault();
      G.keys[KEYMAP[k]] = 1;
    } else if (k === 'Space') {
      e.preventDefault();
      if (!e.repeat) pressShoot();
    } else if (k === 'Escape') exitGame(false);
    return;
  }
  if ((k === 'Space' || k === 'Enter') && !busy) {
    const el = document.activeElement;
    if (
      el === action ||
      el === homeLink ||
      (el && (/^(INPUT|TEXTAREA|SELECT|A)$/.test(el.tagName) || el.closest('.lostnav, .gpanel')))
    )
      return; // a focused Rewind or Back to home keeps its own job
    e.preventDefault();
    main.classList.contains('entered') ? enterGame() : play();
  }
});
addEventListener('keyup', (e) => {
  if (!G || gState === 'off') return;
  if (gState === 'fight') {
    fightKey(e, false);
    return;
  }
  if (KEYMAP[e.code]) G.keys[KEYMAP[e.code]] = 0;
  if (e.code === 'Space') releaseShoot();
});
let shootPtr = null;
const local = (e) => {
  const r = gcv.getBoundingClientRect();
  return [e.clientX - r.left, e.clientY - r.top];
};
gcv.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  if (gState === 'fight') {
    fightPointer(e, 'down');
    return;
  }
  if (gState !== 'run' || G.paused) {
    pressShoot();
    return;
  }
  const [x, y] = local(e);
  try {
    gcv.setPointerCapture(e.pointerId);
  } catch (err) {}
  if (x < V.w * 0.5) Object.assign(G.stick, { on: true, id: e.pointerId, ox: x, oy: y, x: 0, y: 0 });
  else {
    shootPtr = e.pointerId;
    pressShoot();
  }
});
gcv.addEventListener('pointermove', (e) => {
  if (!G || !G.stick.on || e.pointerId !== G.stick.id) return;
  const [x, y] = local(e);
  let dx = (x - G.stick.ox) / 46,
    dy = (y - G.stick.oy) / 46;
  const m = Math.hypot(dx, dy);
  if (m > 1) {
    dx /= m;
    dy /= m;
  }
  G.stick.x = dx;
  G.stick.y = dy;
});
const liftPtr = (e) => {
  if (!G) return;
  if (gState === 'fight') {
    fightPointer(e, 'up');
    return;
  }
  if (G.stick.on && e.pointerId === G.stick.id) Object.assign(G.stick, { on: false, id: null, x: 0, y: 0 });
  if (e.pointerId === shootPtr) {
    shootPtr = null;
    releaseShoot();
  }
};
gcv.addEventListener('pointerup', liftPtr);
gcv.addEventListener('pointercancel', liftPtr);
if (coarse) $('.ktext').textContent = 'Tap to kick off';
kickBtn.addEventListener('click', enterGame);
/* depth on the 404 screen: the picture, fog and embers drift at different speeds with the mouse or the phone's tilt */
if (!reduce) {
  let raf = 0,
    tx = 0,
    ty = 0;
  const tilt = (x, y) => {
    tx = clamp2(x);
    ty = clamp2(y);
    if (!raf)
      raf = requestAnimationFrame(() => {
        raf = 0;
        main.style.setProperty('--px', tx.toFixed(3));
        main.style.setProperty('--py', ty.toFixed(3));
      });
  };
  const clamp2 = (v) => Math.max(-1, Math.min(1, v));
  addEventListener(
    'pointermove',
    (e) => {
      if (gState === 'off' && e.pointerType === 'mouse')
        tilt((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    },
    { passive: true },
  );
  addEventListener(
    'deviceorientation',
    (e) => {
      if (gState === 'off' && e.gamma != null) tilt(e.gamma / 25, (e.beta - 45) / 25);
    },
    { passive: true },
  );
  /* lightning behind the stadium every so often */
  const strike = () => {
    if (gState === 'off' && !busy && !document.hidden) {
      $('.bolt').animate(
        [
          { opacity: 0 },
          { opacity: 0.55, offset: 0.08 },
          { opacity: 0.05, offset: 0.2 },
          { opacity: 0.35, offset: 0.3 },
          { opacity: 0 },
        ],
        { duration: 700 },
      );
      setTimeout(() => thunder(0.45), 350 + Math.random() * 600);
    }
    setTimeout(strike, 9000 + Math.random() * 9000);
  };
  setTimeout(strike, 6000);
}
/* ---------- lost in three languages ---------- */
const I18N = {
  en: {
    plain: "Error 404: there's no page at this address. The link may be broken, or the page may have moved.",
    home: '⌂ Home',
    back: '← Go back',
    go: 'Go',
    ph: 'type an address',
    dym: 'Did you mean',
  },
  hi: {
    plain: 'त्रुटि 404: इस पते पर कोई पेज नहीं है। लिंक टूटा हो सकता है, या पेज कहीं और चला गया है।',
    home: '⌂ होम',
    back: '← वापस जाएँ',
    go: 'जाएँ',
    ph: 'पता लिखें',
    dym: 'क्या आप यह ढूँढ रहे थे',
  },
  es: {
    plain:
      'Error 404: no hay ninguna página en esta dirección. Puede que el enlace esté roto o que la página se haya movido.',
    home: '⌂ Inicio',
    back: '← Volver',
    go: 'Ir',
    ph: 'escribe una dirección',
    dym: '¿Quizás buscabas',
  },
};
function setLang(l) {
  const t = I18N[l] || I18N.en;
  document.querySelectorAll('[data-t]').forEach((el) => {
    el.textContent = t[el.dataset.t];
    el.lang = l;
  });
  $('#siteSearch').placeholder = t.ph;
  document
    .querySelectorAll('.langs button')
    .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  try {
    localStorage.setItem('hkLang', l);
  } catch (e) {}
}
document.querySelectorAll('.langs button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
try {
  const saved = localStorage.getItem('hkLang');
  if (saved && I18N[saved]) setLang(saved);
  else if (/^(hi|es)/.test(navigator.language)) setLang(navigator.language.slice(0, 2));
} catch (e) {}

/* ---------- it knows the way back: guess what the broken address meant ---------- */
(function guessTheWayBack() {
  if (window.self !== window.top || location.protocol === 'file:') return;
  const raw = decodeURIComponent(location.pathname).toLowerCase();
  if (raw === '/' || /\/(index|404)(\.html)?$/.test(raw)) return;
  const words = raw.split(/[^a-z0-9]+/).filter(Boolean);
  const places = [
    { href: '/', label: 'the home page', keys: ['home', 'index', 'main', 'start', 'welcome'] },
    {
      href: '/#case',
      label: 'the brief (the three rules)',
      keys: ['rules', 'rule', 'case', 'brief', 'hackathon', 'judge', 'judges'],
    },
    {
      href: '/#how',
      label: 'how the 404 works',
      keys: ['how', 'play', 'game', 'match', 'tape', 'demon', 'demons', 'football', 'soccer'],
    },
    { href: '/#made', label: 'how it was made', keys: ['about', 'team', 'credits', 'credit', 'made', 'ai', 'contact'] },
  ];
  const dist = (a, b) => {
    const m = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      let prev = m[0];
      m[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const t = m[j];
        m[j] = Math.min(m[j] + 1, m[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = t;
      }
    }
    return m[b.length];
  };
  let best = null,
    bestD = 99;
  places.forEach((pl) =>
    pl.keys.forEach((k) =>
      words.forEach((w) => {
        const d = dist(w, k);
        const ok = d <= (k.length > 4 ? 2 : 1);
        if (ok && d < bestD) {
          best = pl;
          bestD = d;
        }
      }),
    ),
  );
  if (!best) best = places[0];
  const dym = $('.dym'),
    a = dym.querySelector('a');
  a.href = best.href;
  a.textContent = best.label;
  dym.hidden = false;
})();

/* ---------- a secret for the curious: an old remote's code ---------- */
let bloodMoon = false;
const SECRET = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'KeyB',
  'KeyA',
];
let secretAt = 0,
  typed = '';
addEventListener('keydown', (e) => {
  if (gState !== 'off' || (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName))) return;
  secretAt = e.code === SECRET[secretAt] ? secretAt + 1 : e.code === SECRET[0] ? 1 : 0;
  typed = (typed + (e.key || '')).slice(-6).toLowerCase();
  if (!bloodMoon && (secretAt === SECRET.length || typed.endsWith('666'))) unlockBloodMoon();
  if (typed.endsWith('777')) armRedCard(); // Tape 7 still works after the blood moon
});
/* the seventh tape: straight to 7–4 and the Red Card, for anyone who knows (or types /777) */
let skipRed = false;
function armRedCard() {
  if (skipRed) return;
  skipRed = true;
  showCaption('Tape 7 found. 7–4. He is already waiting. Press play.', 3400, 'Hidden tape · 7–4');
  if (ac) {
    whistle(0.5, 1);
    growl(1.2, 1);
  }
  setTicker('Tape 7', ['Full time is not the end', 'My Team 7 – 4 Demon FC', 'Something red is waiting', 'Press play']);
  $('.status-text').textContent = 'Tape 7';
}
function unlockBloodMoon() {
  bloodMoon = true;
  main.classList.add('blood');
  showCaption(
    'You found channel 666. Tonight the moon bleeds, and everyone has already turned.',
    3600,
    'Hidden channel · CH 666',
  );
  try {
    growl(1.6, 1.4);
    thump();
  } catch (e) {}
  flash.style.background = '#ff2a14';
  flash.animate([{ opacity: 0 }, { opacity: 0.5, offset: 0.15 }, { opacity: 0 }], { duration: 900 }).finished.then(
    () => {
      flash.style.background = '';
    },
    () => {
      flash.style.background = '';
    },
  );
  setTicker('CH 666', [
    'Blood moon',
    'Demon FC have already evolved',
    'So have you',
    'Press Space to play under the blood moon',
  ]);
  $('.status-text').textContent = 'CH 666';
}
/* ways out: home, back, search */
const framedPage = window.self !== window.top;
function lostNote(msg, ms = 3200) {
  let n = document.querySelector('.ln-note');
  if (!n) {
    n = document.createElement('p');
    n.className = 'ln-note mono';
    document.querySelector('.lostnav').append(n);
  }
  n.textContent = msg;
  clearTimeout(n._t);
  n._t = setTimeout(() => n.remove(), ms);
}
document.querySelectorAll('a[href="/"]').forEach((a) =>
  a.addEventListener('click', (e) => {
    if (!framedPage) return; // on the real site these simply go home
    e.preventDefault();
    lostNote('Home is the team page on the live site');
    if (gState !== 'off') exitGame(true);
  }),
);
$('.ln-back').addEventListener('click', () => {
  if (!framedPage && history.length > 1 && document.referrer && new URL(document.referrer).origin === location.origin)
    history.back();
  else if (!framedPage) location.href = '/';
  else lostNote('Going back works on the live site');
});
/* the box is an address bar: whatever you type goes after haunted-404.vercel.app/ */
const SITE = 'https://haunted-404.vercel.app';
const siteBase = () => (!framedPage && /^https?:$/.test(location.protocol) ? location.origin : SITE);
if (!framedPage && /^https?:$/.test(location.protocol)) $('.ln-pre').textContent = location.host + '/';
$('.ln-search').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = $('#siteSearch')
    .value.trim()
    .replace(/^https?:\/\/[^/]+/i, '')
    .replace(/^\/+/, '');
  if (!q) {
    $('#siteSearch').focus();
    return;
  }
  const url =
    siteBase() +
    '/' +
    q
      .split('/')
      .map((seg) => encodeURIComponent(seg))
      .join('/');
  if (framedPage) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.append(a);
    a.click();
    a.remove();
  } else location.href = url;
});
const fullBtn = $('.gfull');
if (coarse && document.documentElement.requestFullscreen && window.self === window.top) fullBtn.hidden = false;
fullBtn.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    await document.documentElement.requestFullscreen();
    try {
      await screen.orientation.lock('landscape');
    } catch (e) {}
  } catch (e) {}
});
document.addEventListener('fullscreenchange', () => {
  fullBtn.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen';
  setTimeout(() => {
    if (gState !== 'off') {
      sizeGame();
      pitchC = null;
    }
  }, 250);
});
frame.addEventListener('click', () => {
  if (main.classList.contains('entered') && !busy && gState === 'off') enterGame();
});
$('.kcue').addEventListener('click', () => {
  if (!busy && gState === 'off') enterGame();
});
$('.gexit').addEventListener('click', () => exitGame(false));
$('.again').addEventListener('click', restart);
$('.leave').addEventListener('click', () => exitGame(true));
$('.gw-keep').addEventListener('click', keepPlaying);
$('.gw-home').addEventListener('click', (e) => {
  // inside the artifact preview there is no home page to go to
  if (window.self === window.top) return;
  e.preventDefault();
  exitGame(true);
});
$('.copy').addEventListener('click', () => {
  const f = G && G.final;
  if (!f) return;
  const framed = window.self !== window.top;
  const text =
    (f.won
      ? `I beat Demon FC ${f.mine}–4 in stoppage time and brought the signal back on the haunted 404 pitch.`
      : `I scored ${f.goals} against Demon FC before 90+7 on the haunted 404 pitch. Three brings the signal back.`) +
    (framed ? '' : ' ' + location.origin + '/play-the-last-tape');
  const btn = $('.copy'),
    done = (msg) => {
      btn.textContent = msg;
      setTimeout(() => {
        btn.textContent = 'Copy score';
      }, 1800);
    };
  try {
    navigator.clipboard.writeText(text).then(
      () => done('Copied'),
      () => done('Copy failed'),
    );
  } catch (err) {
    done('Copy failed');
  }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && gState === 'fight' && !G.paused) {
    G.paused = true;
    G.F.hold = {};
    showReady(true);
  }
  if (document.hidden && gState === 'run' && !G.paused) {
    G.paused = true;
    G.keys = { l: 0, r: 0, u: 0, d: 0 };
    G.p.charging = false;
    showReady(true);
  }
});
addEventListener('offline', () => {
  if (gState !== 'off') return;
  setTicker('Offline', [
    'You are offline',
    'The pitch still works without a connection',
    'Press Space to play',
    'Demon FC never lose signal',
  ]);
});
addEventListener('online', () => {
  if (gState === 'off')
    setCopy(main.classList.contains('entered') ? scenes.match : scenes.intro, main.classList.contains('entered'));
});

/* ---------- match events ---------- */
function banner(text) {
  gGoal.textContent = text;
  gGoal.getAnimations().forEach((a) => a.cancel());
  gGoal.animate(
    [
      { opacity: 0, transform: 'translate(-50%,-50%) scale(.6)' },
      { opacity: 1, transform: 'translate(-50%,-50%) scale(1.06)', offset: 0.18 },
      { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: 0.7 },
      { opacity: 0, transform: 'translate(-50%,-50%) scale(1.15)' },
    ],
    { duration: 1400, easing: 'ease-out' },
  );
}
function beginReset(text, kind, hold = 1.5) {
  if (G.phase === 1 && kind !== 'goal') G.fails++;
  if (G.phase === 0 && kind !== 'goal') G.tries0 = (G.tries0 || 0) + 1;
  gState = 'reset';
  G.kind = kind;
  G.resetT = hold;
  G.p.charging = false;
  banner(text);
}

function shoot() {
  const P = G.p,
    B = G.ball,
    K = G.keeper;
  const p = clamp(P.charge, 0.2, 1.15);
  P.charging = false;
  P.charge = 0;
  if (!P.hasBall) return;
  const iv = inputVec(),
    aim = Math.abs(iv.y) > 0.3 ? Math.sign(iv.y) : 0;
  const spread = p > 1 ? 50 : 10 + 26 * (1 - p);
  const ty = PITCH.goalY + aim * 60 + rnd(-1, 1) * spread;
  const dx = Math.max(40, PITCH.len - B.x),
    dy = ty - B.y,
    m = Math.hypot(dx, dy);
  const speed = (380 + 520 * Math.min(1, p)) * D().pShot;
  Object.assign(B, {
    free: true,
    vx: (dx / m) * speed,
    vy: (dy / m) * speed,
    vz: 70 + 170 * Math.min(1, p) + (p > 1 ? 230 : 0),
  });
  P.hasBall = false;
  G.shotLock = 0.45;
  G.freeT = 0;
  buzz(25);
  kickSfx();
  thump();
  // the keeper reads it, a moment late
  const tHit = Math.max(0.01, (K.x - B.x) / B.vx);
  K.state = 'react';
  K.t = Math.max(0.05, (0.2 - 0.025 * G.goals) * D().kReact);
  const landY = B.y + B.vy * tHit;
  K.ty = clamp(
    landY + (rigged() ? 0 : rnd(-14, 14)),
    PITCH.goalY - PITCH.goalHalf - 8,
    PITCH.goalY + PITCH.goalHalf + 8,
  );
  if (mercy()) {
    // he goes the right way, full stretch... and ends up just short
    const side = Math.sign(landY - K.y) || (Math.random() < 0.5 ? -1 : 1);
    K.ty = clamp(
      landY - side * (D().kReach + 18 + 12),
      PITCH.goalY - PITCH.goalHalf - 8,
      PITCH.goalY + PITCH.goalHalf + 8,
    );
  }
}
function tackled(d) {
  const P = G.p,
    B = G.ball;
  P.dead = true;
  P.hasBall = false;
  G.shake = 1;
  buzz(140);
  thump();
  hiss(0.35, 0.14);
  Object.assign(B, { free: true, vx: d.vx * 0.5 + rnd(-40, 40), vy: d.vy * 0.5 + rnd(-40, 40), vz: 90 });
  for (let i = 0; i < 10; i++)
    G.parts.push({
      k: 'dust',
      x: P.x + rnd(-10, 10),
      y: sy(P.y),
      vx: rnd(-60, 60),
      vy: rnd(-40, -5),
      life: 0,
      max: rnd(0.3, 0.7),
      r: rnd(1.5, 3),
    });
  beginReset('Tackled!', 'tackle', 1.6);
  speak(
    pick([
      'Too slow. Just like the last one.',
      'Your legs belong to us now.',
      "Don't look at the stands.",
      'Your page is buried under this pitch.',
      'Nobody leaves the Hollow Ground.',
    ]),
    { force: true, who: 'Demon FC · defender' },
  );
}
function lostBall() {
  beginReset('Lost it!', 'lost', 1.3);
}
function goalWipe(mine) {
  const w = $('.gwipe');
  w.querySelector('.gw-s1').textContent = `My Team ${mine} – 4 Demon FC`;
  w.querySelector('.gw-s2').textContent = `No. 1 · 90+${4 + Math.floor((G.t * 2) / 60)}′`;
  w.classList.remove('on');
  void w.offsetWidth;
  w.classList.add('on');
  clearTimeout(w._t);
  w._t = setTimeout(() => w.classList.remove('on'), 2400);
}
function setBoard(mine, flashIt) {
  $('.sb-s').textContent = `${mine} – 4`;
  gBoard.setAttribute('aria-label', `Score: My Team ${mine}, Demon FC 4`);
  if (flashIt) {
    gBoard.classList.remove('sbflash');
    void gBoard.offsetWidth;
    gBoard.classList.add('sbflash');
  }
}
function scoreGoal() {
  G.goals++;
  G.net = 1;
  G.slow = 0.75;
  buzz([60, 40, 140]);
  const mine = 4 + G.goals;
  setBoard(mine, true);
  gHi.textContent = G.goals >= 3 && G.won ? `Goals ${G.goals}` : `Goals ${Math.min(G.goals, 3)}/3`;
  roar();
  flash.animate([{ opacity: 0 }, { opacity: 0.25, offset: 0.2 }, { opacity: 0 }], { duration: 380 });
  G.goalGlow = 1;
  for (let i = 0; i < 70; i++)
    G.parts.push({
      k: 'ember',
      x: PITCH.len + rnd(-6, 20),
      y: sy(G.netHit ? G.netHit.y : PITCH.goalY) - rnd(5, 50),
      vx: rnd(-220, 40),
      vy: rnd(-200, -20),
      life: 0,
      max: rnd(0.5, 1.2),
      r: rnd(0.8, 2.4),
    });
  for (let i = 0; i < 46; i++)
    G.parts.push({
      k: 'spark',
      x: PITCH.len + rnd(-30, 10),
      y: sy(PITCH.goalY) - rnd(10, 80),
      vx: rnd(-160, 60),
      vy: rnd(-180, 20),
      life: 0,
      max: rnd(0.6, 1.3),
      r: rnd(1, 2.2),
    });
  if (reduce) beginReset(`Goal! ${mine}–4`, 'goal', 1.9);
  else {
    goalWipe(mine);
    beginReset('', 'goal', 1.9);
  }
  if (G.goals === 3 && !G.won) {
    // the winning goal burns them
    G.shake = 1.4;
  }
  if (G.goals < 3)
    setTimeout(
      () =>
        speak(G.goals === 1 ? 'You will pay for that.' : 'Two. The crowd is getting hungry.', {
          force: true,
          who: 'Demon FC · keeper',
        }),
      900,
    );
}
function win() {
  G.won = true;
  gState = 'won';
  G.keys = { l: 0, r: 0, u: 0, d: 0 };
  const left = Math.max(0, Math.round((CLOCK - G.t) * 2));
  if (!bestWin || G.t < bestWin) {
    bestWin = G.t;
    try {
      localStorage.setItem('hkBestWin', String(bestWin));
    } catch (e) {}
  }
  bestGoals = Math.max(bestGoals, G.goals);
  try {
    localStorage.setItem('hkBestGoals', String(bestGoals));
  } catch (e) {}
  G.final = { won: true, mine: 4 + G.goals, goals: G.goals };
  $('.gw-line').textContent = G.bossBeaten
    ? 'Full time: My Team 7 – 4. The Red Card ate Demon FC, the Static Queen took half of you, and the stadium gave you its light to finish him. The signal is back, and the page you wanted is on the other side.'
    : `Full time: My Team 7 – 4 Demon FC, with ${left} seconds of stoppage time to spare. You finished the match, the signal is back, and the page you wanted is on the other side.`;
  gHi.textContent = `Goals ${G.goals}`;
  gWin.hidden = false;
  $('.gw-home').focus({ preventScroll: true });
  if (G.bossBeaten) {
    // count down, then hand them back to the 404
    let n = 10;
    const kb = $('.gw-keep');
    kb.textContent = `Back to the 404 (${n})`;
    clearInterval(backTimer);
    backTimer = setInterval(() => {
      n--;
      if (gState !== 'won') {
        clearInterval(backTimer);
        kb.textContent = 'Keep playing';
        return;
      }
      kb.textContent = `Back to the 404 (${n})`;
      if (n <= 0) backTo404();
    }, 1000);
  }
  tone(0.35);
  if (!G.bossBeaten)
    setTimeout(() => say(['Fine. Take your page.', 'We will still be here when your screen goes dark.']), 600);
}
function timeUp() {
  gState = 'over';
  G.keys = { l: 0, r: 0, u: 0, d: 0 };
  G.p.charging = false;
  hiss(0.5, 0.18);
  tone(0.6);
  speak(G.won ? 'Go, then. We will be waiting in the static.' : 'Time is up. Now you play for us. Forever.', {
    force: true,
  });
  const g = G.goals,
    isBest = g > bestGoals && !G.won;
  if (g > bestGoals) {
    bestGoals = g;
    try {
      localStorage.setItem('hkBestGoals', String(bestGoals));
    } catch (e) {}
  }
  G.final = { won: G.won, mine: 4 + g, goals: g };
  setTimeout(async () => {
    if (gState !== 'over') return;
    setStatic(true);
    await anim(staticCv, [{ opacity: 0 }, { opacity: 0.7, offset: 0.3 }, { opacity: 0.14 }], { duration: 520 });
    if (gState !== 'over') return;
    $('.go-kick').textContent = G.won
      ? 'Full time · signal restored'
      : isBest
        ? 'New best · Signal lost'
        : 'Full time · Signal lost';
    $('.go-title').textContent = `Full time: ${4 + g} – 4`;
    $('.go-line').textContent = G.won
      ? `You kept going after the signal came back and finished My Team ${4 + g} – 4 Demon FC.`
      : g === 0
        ? 'Stoppage time ran out at 4 – 4 and the signal stayed dead. Get close, pick a corner, and shoot.'
        : `You scored ${g}, but the signal needs three. Best so far: ${bestGoals}.`;
    gOver.hidden = false;
    G.canRestart = true;
    $('.again').focus({ preventScroll: true });
  }, 300);
}

/* ---------- evolution ---------- */
function startEvolution(kind) {
  gState = 'evolve';
  G.evoKind = kind;
  G.evoT = 0;
  G.p.charging = false;
  buzz([200, 120, 260]);
  Object.assign(G, {
    dark: 0,
    eyes: false,
    pillar: 0,
    cracks: 0,
    writhe: 0,
    bars: 0,
    zoom: 1,
    lord: 0,
    lordRise: 0,
    claw: 0,
    soul: -1,
    beam: 0,
    hollow: 0,
    lift: 0,
    pfog: 0,
    lordEyes: 0,
    wing: 0,
    shRise: 0,
    shAbsorb: 0,
    bi: null,
    rp: 0,
    fadeK: 0,
    black: 0,
  });
  G.p.dead = false;
  G.p.vx = G.p.vy = 0;
  G.demons.forEach((d) => {
    d.vx = d.vy = 0;
    d.state = 'hold';
  });
  hiss(0.6, 0.1);
  setTicker(
    kind === 'demons' ? 'Evolving' : 'Possessed',
    kind === 'demons'
      ? ['Do not look away', 'Something is wrong with Demon FC', 'The floodlights are failing', 'They are changing']
      : [
          'Something older than Demon FC is here',
          'It wants your soul',
          'Do not look into its eyes',
          'It is giving you something back',
        ],
  );
  $('.status-text').textContent = kind === 'demons' ? 'Signal fading' : 'Possessed';
  if (kind === 'boss') {
    setTicker('Red card', [
      'Seven is too many',
      'Something red is climbing out of the pitch',
      'It is eating Demon FC',
      'There is no ball now',
    ]);
    $('.status-text').textContent = 'Red card';
  }
}
function tintBanner(text, color, glow) {
  banner(text);
  gGoal.style.color = color;
  gGoal.style.textShadow = glow;
  setTimeout(() => {
    gGoal.style.color = '';
    gGoal.style.textShadow = '';
  }, 1600);
}
function redFlash(op, ms, color = '#ff2a14') {
  flash.style.background = color;
  flash.animate([{ opacity: 0 }, { opacity: op, offset: 0.12 }, { opacity: 0 }], { duration: ms }).finished.then(
    () => {
      flash.style.background = '';
    },
    () => {
      flash.style.background = '';
    },
  );
}
function heartbeat() {
  thump();
  setTimeout(thump, 180);
}

function updateEvolution(dt) {
  if (G.evoKind === 'boss') {
    updateBossIntro(dt);
    return;
  }
  const t0 = G.evoT;
  G.evoT += dt;
  const t = G.evoT;
  const crossed = (x) => t0 < x && t >= x,
    ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
  if (G.evoKind === 'demons') {
    G.bars = ease(t / 0.45) * (1 - ease((t - 4.2) / 0.4));
    G.zoom = 1 + 0.1 * ease((t - 0.2) / 2.2) * (1 - ease((t - 3.6) / 0.5));
    G.dark = 0.55 * ease(t / 0.8);
    G.writhe = ease((t - 0.5) / 0.4) * (1 - ease((t - 3.5) / 0.3));
    if (t < 3.6 && Math.floor(t / 0.8) !== Math.floor(t0 / 0.8)) heartbeat();
    [0.8, 1.35, 1.9].forEach((x, i) => {
      // three surges of growth, each eased over 0.4s
      if (crossed(x)) {
        G.pillar = 1;
        G.shake = 1;
        thump();
        growl(0.8, 1.2);
        redFlash(0.3 + i * 0.1, 420);
        G.demons.concat([G.keeper]).forEach((d) => {
          for (let j = 0; j < 4; j++)
            G.parts.push({
              k: 'ember',
              x: d.x + rnd(-10, 10),
              y: sy(d.y) - rnd(0, 20),
              vx: rnd(-50, 50),
              vy: -rnd(60, 160),
              life: 0,
              max: rnd(0.5, 1.1),
              r: rnd(1, 2.6),
            });
        });
      }
    });
    G.demonEvo = Math.min(1, ease((t - 0.8) / 0.4) / 3 + ease((t - 1.35) / 0.4) / 3 + ease((t - 1.9) / 0.4) / 3);
    G.cracks = ease((t - 0.8) / 1.4) * (1 - ease((t - 3.7) / 0.8));
    if (t > 2.2 && t < 3.6) G.dark = 0.55 + 0.4 * ease((t - 2.2) / 0.3);
    if (crossed(2.3)) {
      G.eyes = true;
      speak('Enough. Now see what we really are.', { force: true, who: 'Demon FC · all of them' });
      growl(1.6, 1.3);
    }
    if (crossed(3.6)) {
      G.eyes = false;
      G.shake = 1.5;
      thump();
      roar();
      growl(1.2, 1.7);
      redFlash(0.65, 800);
      tintBanner('Demon FC evolved', '#ffb0a0', '0 0 34px #ff1a0a, 0 0 6px #ff6a4d');
    }
    if (t > 3.6) G.dark = 0.55 * (1 - ease((t - 3.6) / 0.3));
    if (t >= 4.7) finishEvolution(1);
  } else {
    const P = G.p,
      end = 7.4;
    G.bars = ease(t / 0.45) * (1 - ease((t - end + 0.5) / 0.4));
    G.zoom = 1 + 0.14 * ease((t - 0.2) / 1.8) * (1 - ease((t - 6.5) / 0.6));
    G.dark = 0.5 * ease(t / 1.1) * (1 - ease((t - 6.5) / 0.5));
    G.pfog = ease((t - 0.2) / 1.5) * (1 - ease((t - 6.3) / 0.8)); // the aura floods the pitch as purple fog
    if (t < 2.4) {
      // 1 · the aura surges out of him
      const n = lowFx ? 3 : 9,
        k = kz(P.y);
      for (let i = 0; i < n; i++) {
        const a = rnd(0, 6.283),
          sp = rnd(50, 170) * (1 + t * 0.4);
        G.parts.push({
          k: 'aura',
          x: P.x + rnd(-6, 6),
          y: sy(P.y) - rnd(10, 50) * k,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp * 0.5 - 20,
          r: rnd(7, 15),
          grow: rnd(20, 40),
          life: 0,
          max: rnd(0.7, 1.3),
          dark: Math.random() < 0.45,
        });
      }
      if (G.shake < 0.35 * ease(t / 1.2)) G.shake = 0.35 * ease(t / 1.2);
      P.evo = Math.random() < t * 0.12;
    }
    if (crossed(0.15)) {
      growl(2.2, 0.9);
      hiss(1.6, 0.12);
    }
    if (t < 6.2 && Math.floor(t / 0.75) !== Math.floor(t0 / 0.75)) heartbeat();
    G.lordEyes = ease((t - 1.3) / 0.5) * (1 - ease((t - 6.3) / 0.5)); // 2 · two eyes open deep in the fog
    G.lordRise = ease((t - 1.8) / 1.6); // 3 · it rises out of it
    G.lord = ease((t - 1.8) / 1.1) * (1 - ease((t - 6.3) / 0.6));
    G.wing = ease((t - 2.4) / 1.2) * (1 - ease((t - 6.3) / 0.6) * 0.6);
    if (crossed(2.5)) {
      speak('Your soul. Give it to me.', { force: true, who: 'The Static Queen' });
      growl(2, 1.3);
      G.shake = 0.9;
    }
    G.claw = ease((t - 3.3) / 0.7) * (1 - ease((t - 5) / 0.5));
    G.lift = ease((t - 3.7) / 0.6) * (1 - ease((t - 6.1) / 0.4));
    if (t > 4.1 && t < 5) G.soul = ease((t - 4.1) / 0.9);
    else if (t >= 5) G.soul = -1;
    G.hollow = ease((t - 4.2) / 0.6) * (1 - ease((t - 5.6) / 0.6));
    if (crossed(5)) {
      G.shake = 0.8;
      thump();
    }
    if (crossed(5.35)) speak('Now. Take my power.', { force: true, who: 'The Static Queen' });
    G.beam = ease((t - 5.4) / 0.25) * (1 - ease((t - 6.3) / 0.3));
    G.shRise = ease((t - 4.85) / 0.6); // shadows claw up out of the ground around him
    G.shAbsorb = ease((t - 5.45) / 0.85); // ...and are dragged into him with the power
    if (crossed(4.9)) {
      growl(1, 0.9);
      thump();
    }
    if (t > 5.45 && t < 6.3 && G.shAbsorb < 1) {
      for (let i = 0; i < (lowFx ? 2 : 5); i++) {
        const a = rnd(0, 6.283),
          r = 70 + rnd(0, 50),
          sx = P.x + Math.cos(a) * r,
          syy = sy(P.y) + Math.sin(a) * r * 0.35;
        G.parts.push({
          k: 'aura',
          x: sx,
          y: syy - rnd(0, 30),
          vx: (P.x - sx) * 2.4,
          vy: (sy(P.y) - 40 - syy) * 2.4,
          r: rnd(6, 11),
          grow: -4,
          life: 0,
          max: 0.42,
          dark: true,
        });
      }
    }
    if (t > 5.4 && t < 6.3) {
      P.evo = Math.random() < ease((t - 5.4) / 0.8);
      if (G.shake < 0.5) G.shake = 0.5;
      for (let i = 0; i < 3; i++)
        G.parts.push({
          k: 'aura',
          x: P.x + rnd(-10, 10),
          y: sy(P.y) - rnd(20, 70),
          vx: rnd(-30, 30),
          vy: rnd(10, 60),
          r: rnd(5, 10),
          grow: rnd(8, 16),
          life: 0,
          max: rnd(0.4, 0.8),
          dark: Math.random() < 0.6,
        });
      G.heroEvo = Math.max(G.heroEvo, ease((t - 5.4) / 0.9) * 0.6);
    }
    if (crossed(6.3)) {
      G.shock = 1;
      P.evo = true;
      G.heroEvo = 1;
      G.shake = 1.5;
      growl(1.2, 1.5);
      thump();
      redFlash(0.6, 800, '#8a3cff');
      tintBanner('The aura takes you', '#e6c8ff', '0 0 34px #9a3cff, 0 0 6px #c27dff');
    }
    if (t >= end) finishEvolution(2);
  }
  if (G.pillar > 0) G.pillar = Math.max(0, G.pillar - dt * 1.6);
}
function finishEvolution(phase) {
  Object.assign(G, {
    dark: 0,
    eyes: false,
    writhe: 0,
    bars: 0,
    zoom: 1,
    lord: 0,
    claw: 0,
    soul: -1,
    beam: 0,
    hollow: 0,
    lift: 0,
    cracks: 0,
    pfog: 0,
    lordEyes: 0,
    wing: 0,
    shRise: 0,
    shAbsorb: 0,
  });
  G.phase = phase;
  if (phase === 1) {
    G.fails = 0;
    G.demonEvo = 1;
    setTicker('Evolved', [
      'Demon FC have evolved',
      'They are faster now',
      'The keeper sees everything',
      'Something is moving inside you',
    ]);
  } else {
    G.heroEvo = 1;
    G.p.evo = true;
    setTicker('Consumed', ['The aura has taken you', 'You are faster now', 'Your shots hit harder', 'Finish it']);
  }
  kickoff();
  gState = 'run';
  $('.status-text').textContent = 'In play';
}

/* ---------- simulation ---------- */
function update(dt) {
  if (G.dying > 0 && G.dying < 1) {
    // Demon FC burning away
    G.dying = Math.min(1, G.dying + dt / 1.8);
    if (Math.random() < 0.8) {
      const d = G.demons[(Math.random() * G.demons.length) | 0];
      G.parts.push({
        k: 'ember',
        x: d.x + rnd(-10, 10),
        y: sy(d.y) - rnd(0, 50),
        vx: rnd(-25, 25),
        vy: -rnd(40, 120),
        life: 0,
        max: rnd(0.6, 1.2),
        r: rnd(1, 2.6),
      });
    }
  }
  if (G.slow > 0) {
    G.slow -= dt;
    dt *= 0.35;
  } // a breath of slow motion on a goal
  const P = G.p,
    B = G.ball,
    K = G.keeper;
  G.anim += dt;
  if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 2.4);
  if (G.net > 0) G.net = Math.max(0, G.net - dt * 1.2);
  if (G.goalGlow > 0) G.goalGlow = G.restored ? 1 : Math.max(0, G.goalGlow - dt * 0.9);
  if (G.bolt > 0) G.bolt = Math.max(0, G.bolt - dt * 2.6);
  else if (gState !== 'evolve' && !G.restored && !reduce && Math.random() < dt / 12) {
    G.bolt = 1;
    G.boltX = rnd(0.1, 0.9);
    G.boltSeed = rnd(0, 1000);
    thunderNear();
  }
  const running = gState === 'run';

  if (running && !reduce && !G.restored) {
    // now and then the floodlights die, and only their eyes are left
    G.blackT = (G.blackT == null ? rnd(16, 26) : G.blackT) - dt;
    if (G.blackT <= 0 && !G.black) {
      G.black = 0.001;
      G.blackT = rnd(26, 40);
      fizz();
      buzz([40, 30, 60]);
      if (Math.random() < 0.5) speak('Behind you...', { whisper: true, gap: 12000, who: 'Demon FC' });
    }
  }
  if (G.black > 0) {
    G.black += dt;
    const t = G.black;
    G.dark = t < 0.1 ? 0.94 : t < 0.17 ? 0.25 : t < 0.62 ? 0.94 : Math.max(0, 0.94 * (1 - (t - 0.62) / 0.3));
    G.eyes = t < 0.8;
    if (t > 0.95) {
      G.black = 0;
      G.dark = 0;
      G.eyes = false;
    }
  }
  if (amb)
    crowdTo(
      G.restored
        ? 0.9
        : running
          ? G.p.x > PITCH.len - 230
            ? 0.02
            : 0.32
          : gState === 'reset' && G.kind === 'goal'
            ? 0.7
            : gState === 'evolve'
              ? 0
              : 0.18,
    ); // the stadium holds its breath in the box
  if (running && G.t > CLOCK - 20 && !G.won) {
    // the last twenty seconds: you can hear it
    G.hbT = (G.hbT || 0) - dt;
    if (G.hbT <= 0) {
      heartbeat();
      G.hbT = 0.5 + (0.5 * Math.max(0, CLOCK - G.t)) / 20;
    }
  }
  if (running) {
    G.t += dt;
    gNow.textContent = clockText();
    sbClock.textContent = gNow.textContent;
    tc.textContent = `90+${4 + Math.floor((G.t * 2) / 60)}′`;
    if (G.t >= CLOCK) {
      timeUp();
      return;
    }
  }
  if (gState === 'ready' && G.countdown > 0) {
    G.countdown -= dt;
    const n = Math.ceil(G.countdown),
      el = $('.gm-title'),
      txt = n > 0 ? `Kick-off in ${n}` : 'Kick-off';
    if (el.textContent !== txt) {
      el.textContent = txt;
      if (n > 0) kickSfx();
    }
    if (G.countdown <= 0) {
      start();
      thump();
    }
  }
  if (gState === 'evolve') updateEvolution(dt);
  if (gState === 'reset') {
    G.resetT -= dt;
    if (G.resetT <= 0) {
      if (G.kind === 'goal' && G.goals >= 3 && !G.won) {
        startEvolution('boss');
        return;
      } // 7–4 summons the Red Card
      if (G.kind === 'goal' && G.goals === 1 && G.phase === 0) {
        startEvolution('demons');
        return;
      }
      if (G.phase === 1 && G.kind !== 'goal' && G.fails >= 2) {
        startEvolution('hero');
        return;
      }
      kickoff();
      gState = 'run';
    }
  }

  // the player
  const canMove = running && !P.dead;
  const iv = canMove ? inputVec() : { x: 0, y: 0 };
  const top = (P.charging ? 150 : 232) * D().pSpeed;
  P.vx += (iv.x * top - P.vx) * Math.min(1, dt * 12);
  P.vy += (iv.y * top - P.vy) * Math.min(1, dt * 12);
  if (!P.dead) {
    P.x = clamp(P.x + P.vx * dt, 12, PITCH.len - 34);
    P.y = clamp(P.y + P.vy * dt, 16, PITCH.wid - 12);
  }
  const spd = Math.hypot(P.vx, P.vy);
  if (Math.abs(P.vx) > 15) P.face = Math.sign(P.vx);
  P.phase += dt * (spd / 232) * 12;
  if (P.charging) P.charge = Math.min(1.15, P.charge + dt / 0.75);
  if (canMove && spd > 150 && Math.random() < 0.3)
    G.parts.push({
      k: 'dust',
      x: P.x - P.face * 6 + rnd(-3, 3),
      y: sy(P.y) + rnd(-1, 1),
      vx: -P.vx * 0.15 + rnd(-10, 10),
      vy: -rnd(4, 14),
      life: 0,
      max: rnd(0.25, 0.45),
      r: rnd(0.8, 1.8),
    });
  if (!G.trail) G.trail = [];
  if (B.free && Math.hypot(B.vx, B.vy) > 160) {
    G.trail.push({ x: B.x, y: B.y, z: B.z });
    if (G.trail.length > 10) G.trail.shift();
  } else if (G.trail.length) G.trail.shift();
  if (G.shotLock > 0) G.shotLock -= dt;

  if (P.hasBall) {
    // close control: the ball rolls a touch ahead
    const moving = spd > 20,
      dx = moving ? P.vx / spd : P.face,
      dy = moving ? P.vy / spd : 0;
    const touch = moving ? 12 + Math.abs(Math.sin(P.phase * 0.5)) * 9 * (spd / 232) : 8;
    B.x = Math.min(P.x + dx * touch, PITCH.len - 10);
    B.y = P.y + dy * touch * 0.9 + 1;
    B.z = 0; // the ball can't be carried over the line
    B.rot += ((spd * dt) / 5) * P.face;
  }

  // the ball in flight
  if (B.free) {
    const px = B.x;
    B.x += B.vx * dt;
    B.y += B.vy * dt;
    B.vz -= 620 * dt;
    B.z += B.vz * dt;
    if (B.z < 0) {
      B.z = 0;
      B.vz = Math.abs(B.vz) > 60 ? -B.vz * 0.35 : 0;
      B.vx *= 0.82;
      B.vy *= 0.82;
    }
    const fr = Math.exp(-dt * (B.z > 0 ? 0.15 : 1.5));
    B.vx *= fr;
    B.vy *= fr;
    B.rot += (Math.hypot(B.vx, B.vy) * dt) / 5;
    if (B.x > PITCH.len + 60) {
      B.x = PITCH.len + 60;
      B.vx = -Math.abs(B.vx) * 0.25;
    } // the wall behind the goal
    if (B.inNet) {
      B.x = Math.min(B.x, PITCH.len + 18);
      B.y = clamp(B.y, PITCH.goalY - PITCH.goalHalf + 4, PITCH.goalY + PITCH.goalHalf - 4);
    }
    if (running) {
      const reach = D().kReach + K.dive * 18;
      const onTarget = Math.abs(B.y - PITCH.goalY) < PITCH.goalHalf + 6 && B.z < BAR_Z + 10;
      if (
        px < K.x - 6 &&
        B.x >= K.x - 6 &&
        (rigged() ? onTarget : !mercy() && Math.abs(B.y - K.y) < reach && B.z < 72)
      ) {
        // saved
        B.vx = -Math.abs(B.vx) * 0.35;
        B.vy += rnd(-140, 140);
        B.vz = 140;
        G.shake = 0.4;
        beginReset('Saved!', 'save', 1.4);
        speak(
          pick([
            'I have kept this goal for a hundred years.',
            'I can hear your heart beating.',
            'They all tried that. They all stayed.',
          ]),
          { force: true, who: 'Demon FC · keeper' },
        );
      } else if (B.x >= PITCH.len && !B.inNet) {
        if (Math.abs(B.y - PITCH.goalY) < PITCH.goalHalf && B.z < BAR_Z) {
          G.netHit = { y: B.y, z: B.z };
          B.vx *= 0.15;
          B.vy *= 0.15;
          B.inNet = true;
          scoreGoal();
        } else beginReset(B.z >= BAR_Z ? 'Over the bar!' : 'Wide!', 'miss', 1.3);
      } else if (Math.hypot(B.vx, B.vy) < 30 && B.z === 0) {
        if (G.shotLock <= 0 && dist(P, B) < 18) {
          B.free = false;
          P.hasBall = true;
          G.freeT = 0;
        } // pick up the loose ball
      }
      if (B.x < -60 || B.y < -20 || B.y > PITCH.wid + 20) beginReset('Out of play', 'miss', 1.2);
      G.freeT = (G.freeT || 0) + dt; // 3 · a shot that never resolves can't freeze the match
      if (gState === 'run' && G.freeT > 4) beginReset('Out of play', 'miss', 1.2);
    }
  }

  // the keeper
  if (K.state === 'set') {
    const target = clamp(B.y, PITCH.goalY - 56, PITCH.goalY + 56),
      step = (150 + 20 * G.goals) * dt;
    K.y += clamp(target - K.y, -step, step);
    K.dive = Math.max(0, K.dive - dt * 3);
  } else if (K.state === 'react') {
    K.t -= dt;
    if (K.t <= 0) K.state = 'dive';
  } else if (K.state === 'dive') {
    const step = (330 + 30 * G.goals) * D().kDive * dt,
      d = K.ty - K.y;
    if (Math.abs(d) <= step) K.y = K.ty;
    else K.y += Math.sign(d) * step;
    if (d) K.dir = Math.sign(d);
    K.dive = Math.min(1, K.dive + dt * 5);
  }
  if (gState === 'run' && !B.free && K.state !== 'set') K.state = 'set';

  // Demon FC
  const loose = B.free && Math.hypot(B.vx, B.vy) < 60 && B.z < 4;
  const target = running && (P.hasBall || loose) ? B : null;
  const order = G.demons.map((d) => [d, target ? dist(d, target) : 0]).sort((a, b) => a[1] - b[1]);
  const nChase = D().nChase || (G.goals >= 2 ? 4 : 3);
  order.forEach(([d], rank) => {
    d.t += dt;
    d.cool -= dt;
    if (d.state === 'windup') {
      d.wt -= dt;
      d.vx *= 0.85;
      d.vy *= 0.85;
      if (d.wt <= 0) {
        const dx = d.lx - d.x,
          dy = d.ly - d.y,
          m = Math.hypot(dx, dy) || 1;
        d.vx = (dx / m) * 400 * D().lunge;
        d.vy = (dy / m) * 400 * D().lunge;
        d.state = 'lunge';
        d.lt = 0.3;
      }
    } else if (d.state === 'lunge') {
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.lt -= dt;
      if (running && P.hasBall && dist(d, B) < D().tackleR) tackled(d);
      if (d.lt <= 0) {
        d.state = 'recover';
        d.rt = 0.85;
        d.vx = d.vy = 0;
      }
      if (Math.random() < 0.6)
        G.parts.push({
          k: 'dust',
          x: d.x + rnd(-6, 6),
          y: sy(d.y),
          vx: rnd(-30, 30),
          vy: rnd(-30, -5),
          life: 0,
          max: rnd(0.3, 0.6),
          r: rnd(1.2, 2.6),
        });
    } else if (d.state === 'recover') {
      d.rt -= dt;
      if (d.rt <= 0) d.state = 'hold';
    } else {
      let gx2, gy2, sp;
      if (target && rank < nChase) {
        gx2 = target.x;
        gy2 = target.y;
        sp = (140 + 16 * G.goals) * D().chase;
        d.state = 'chase';
        if (P.hasBall && d.cool <= 0 && dist(d, B) < 42) {
          d.state = 'windup';
          d.wt = Math.max(0.24, 0.32 - 0.03 * G.goals) * D().windup;
          d.lx = B.x + P.vx * 0.22;
          d.ly = B.y + P.vy * 0.22;
          d.cool = 1.7;
          if (Math.random() < 0.3) speak('Behind you...', { gap: 7000, whisper: true, who: 'Demon FC · defender' });
        }
        if (loose && dist(d, B) < 14) {
          lostBall();
        }
      } else {
        gx2 = d.hx + (B.x - 500) * 0.12;
        gy2 = d.hy + (B.y - 280) * 0.25;
        sp = 95;
        d.state = 'hold';
      }
      const dx = gx2 - d.x,
        dy = gy2 - d.y,
        m = Math.hypot(dx, dy);
      const tx = m > 3 ? (dx / m) * sp : 0,
        ty = m > 3 ? (dy / m) * sp : 0;
      d.vx += (tx - d.vx) * Math.min(1, dt * 4);
      d.vy += (ty - d.vy) * Math.min(1, dt * 4);
      d.x += d.vx * dt;
      d.y += d.vy * dt;
    }
    d.x = clamp(d.x, -40, PITCH.len - 30);
    d.y = clamp(d.y, 10, PITCH.wid - 10);
    const fx = d.state === 'lunge' ? -d.vx : P.x - d.x;
    if (Math.abs(fx) > 2) d.face = fx < 0 ? 1 : -1; // 1 = facing left, the way the drawing faces
    const pd = dist(d, P); // bodies don't overlap
    if (pd < 20 && pd > 0 && !P.dead) {
      const push = ((20 - pd) / pd) * 0.5;
      P.x -= (d.x - P.x) * push;
      P.y -= (d.y - P.y) * push;
    }
  });
  for (let i = 0; i < G.demons.length; i++)
    for (let j = i + 1; j < G.demons.length; j++) {
      const a = G.demons[i],
        b = G.demons[j],
        dd = dist(a, b);
      if (dd < 22 && dd > 0) {
        const push = ((22 - dd) / dd) * 0.5;
        a.x -= (b.x - a.x) * push;
        a.y -= (b.y - a.y) * push;
        b.x += (b.x - a.x) * push;
        b.y += (b.y - a.y) * push;
      }
    }

  // camera
  G.cam += (camTarget() - G.cam) * Math.min(1, dt * 5);

  // the aura keeps pouring off him
  const k = kz(P.y);
  const owned = G.heroEvo,
    n = (lowFx ? 1 : 2) + Math.round(owned * (lowFx ? 1 : 3));
  for (let i = 0; i < n; i++)
    G.parts.push({
      k: 'aura',
      x: P.x + rnd(-8, 4) * k,
      y: sy(P.y) - rnd(2, 36 + owned * 14) * k,
      vx: -P.vx * 0.35 + rnd(-14, 14),
      vy: -rnd(6, 22),
      r: rnd(3, 6) * k * (1 + owned * 0.6),
      grow: rnd(9, 15) * (1 + owned * 0.5),
      life: 0,
      max: rnd(0.5, 1.1),
      dark: Math.random() < 0.55 + owned * 0.25,
    });
  if (G.demonEvo > 0) {
    const rate = (lowFx ? 0.15 : 0.42) * G.demonEvo;
    G.demons.concat([G.keeper]).forEach((d) => {
      if (Math.random() > rate) return;
      const s2 = kz(d.y) * (1 + 0.3 * G.demonEvo);
      G.parts.push({
        k: 'raura',
        x: d.x + rnd(-10, 10) * s2,
        y: sy(d.y) - rnd(4, 50) * s2,
        vx: -(d.vx || 0) * 0.3 + rnd(-12, 12),
        vy: -rnd(10, 30),
        r: rnd(8, 13) * s2,
        grow: rnd(14, 24),
        life: 0,
        max: rnd(0.8, 1.4),
        dark: Math.random() < 0.35,
      });
    });
  }
  if (G.demonEvo > 0.5 && !lowFx && Math.random() < 0.35) {
    const d = G.demons[(Math.random() * G.demons.length) | 0];
    G.parts.push({
      k: 'ember',
      x: d.x + rnd(-8, 8),
      y: sy(d.y) - rnd(0, 30),
      vx: rnd(-15, 15),
      vy: -rnd(20, 60),
      life: 0,
      max: rnd(0.4, 0.9),
      r: rnd(0.8, 2),
    });
  }
  for (let i = G.parts.length - 1; i >= 0; i--) {
    const p = G.parts[i];
    p.life += dt;
    if (p.life > p.max) {
      G.parts.splice(i, 1);
      continue;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.k === 'aura' || p.k === 'raura') p.r += p.grow * dt;
    if (p.k === 'spark') p.vy += 220 * dt;
  }
  const cap = lowFx ? 220 : coarse ? 320 : 480;
  if (G.parts.length > cap) G.parts.splice(0, G.parts.length - cap);
}

/* ---------- drawing ---------- */
function atWorld(x, y, sc, flip, fn) {
  const k = kz(y) * sc;
  gx.save();
  gx.translate(x - G.cam, sy(y));
  gx.scale(k * flip, k);
  fn();
  gx.restore();
}
function drawGoal(cam) {
  const x = PITCH.len - cam,
    depth = 24,
    N = 12;
  const y1 = sy(PITCH.goalY - PITCH.goalHalf),
    y2 = sy(PITCH.goalY + PITCH.goalHalf);
  const h1 = BAR_Z * 0.9 * kz(PITCH.goalY - PITCH.goalHalf),
    h2 = BAR_Z * 0.9 * kz(PITCH.goalY + PITCH.goalHalf);
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const wy = PITCH.goalY - PITCH.goalHalf + (2 * PITCH.goalHalf * i) / N;
    pts.push({ wy, yy: sy(wy), hh: BAR_Z * 0.9 * kz(wy) });
  }
  const bul = (p, f) => {
    // the net bulges around where the ball struck it
    if (!G.net || !G.netHit) return 0;
    const dy = (p.wy - G.netHit.y) / 26,
      dz = (f - Math.min(0.95, G.netHit.z / BAR_Z)) / 0.42;
    return G.net * 20 * Math.exp(-(dy * dy + dz * dz)) * (0.7 + 0.3 * Math.sin(G.anim * 26));
  };
  gx.fillStyle = 'rgba(10,10,14,.55)';
  gx.beginPath();
  pts.forEach((p, i) => {
    const bx = x + depth + bul(p, 0.8),
      by = p.yy - p.hh * 0.8;
    i ? gx.lineTo(bx, by) : gx.moveTo(bx, by);
  });
  for (let i = N; i >= 0; i--) gx.lineTo(x + depth + bul(pts[i], 0), pts[i].yy);
  gx.closePath();
  gx.fill();
  if (G.goalGlow > 0) {
    // the net lights up on a goal
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    gx.globalAlpha = G.goalGlow * 0.8;
    const cy = (y1 + y2) / 2 - (h1 + h2) / 4;
    gx.drawImage(G.p.evo ? PURPLE_GLOW : EMBER_GLOW, x - 60, cy - 60, 140, 120);
    gx.restore();
  }
  gx.strokeStyle = 'rgba(225,215,195,.26)';
  gx.lineWidth = 0.6;
  pts.forEach((p) => {
    gx.beginPath();
    gx.moveTo(x, p.yy - p.hh);
    gx.lineTo(x + depth + bul(p, 0.8), p.yy - p.hh * 0.8);
    gx.lineTo(x + depth + bul(p, 0), p.yy);
    gx.stroke();
  });
  for (let j = 1; j < 6; j++) {
    const f = j / 6;
    gx.beginPath();
    pts.forEach((p, i) => {
      const bx = x + depth + bul(p, f * 0.8),
        by = p.yy - p.hh * 0.8 * f;
      i ? gx.lineTo(bx, by) : gx.moveTo(bx, by);
    });
    gx.stroke();
  }
  for (let j = 1; j < 4; j++) {
    const f = j / 4;
    gx.beginPath();
    pts.forEach((p, i) => {
      const bx = x + (depth + bul(p, 0.9)) * f,
        by = p.yy - p.hh * (1 - 0.2 * f);
      i ? gx.lineTo(bx, by) : gx.moveTo(bx, by);
    });
    gx.stroke();
  }
  // frame
  gx.save();
  gx.lineCap = 'round';
  gx.shadowColor = 'rgba(255,170,90,.5)';
  gx.shadowBlur = 6 * V.dpr;
  gx.strokeStyle = '#ece3d2';
  gx.lineWidth = 2.4;
  gx.beginPath();
  gx.moveTo(x, y1);
  gx.lineTo(x, y1 - h1);
  gx.lineTo(x, y2 - h2);
  gx.lineTo(x, y2);
  gx.stroke();
  gx.restore();
}
function drawPitch(cam, yBot, baking) {
  const L = PITCH.len,
    Wd = PITCH.wid,
    x0 = -260 - cam,
    x1 = L + 160 - cam;
  let gr = gx.createLinearGradient(0, TOP - 6, 0, yBot);
  gr.addColorStop(0, '#1a2116');
  gr.addColorStop(0.5, '#141b11');
  gr.addColorStop(1, '#090b08');
  gx.fillStyle = gr;
  gx.fillRect(x0, TOP - 6, x1 - x0, yBot - TOP + 6);
  for (let x = -260; x < L + 160; x += 70)
    if (((x + 260) / 70) % 2 === 0) {
      gx.fillStyle = 'rgba(255,255,240,.025)';
      gx.fillRect(x - cam, sy(0), 70, sy(Wd) - sy(0));
    }
  if (baking) turfDetail();
  // markings
  gx.strokeStyle = 'rgba(232,222,202,.4)';
  gx.lineWidth = 1.2;
  const line = (ax, ay, bx, by) => {
    gx.beginPath();
    gx.moveTo(ax - cam, sy(ay));
    gx.lineTo(bx - cam, sy(by));
    gx.stroke();
  };
  line(-260, 0, L, 0);
  line(-260, Wd, L, Wd);
  line(L, 0, L, Wd);
  line(0, 0, 0, Wd);
  gx.beginPath();
  gx.ellipse(-cam, sy(280), 92, 92 * DEPTH, 0, 0, 6.283);
  gx.stroke();
  line(835, 110, L, 110);
  line(835, 450, L, 450);
  line(835, 110, 835, 450);
  line(945, 200, L, 200);
  line(945, 360, L, 360);
  line(945, 200, 945, 360);
  gx.save();
  gx.beginPath();
  gx.rect(-1000, -1000, 835 - cam + 1000, 3000);
  gx.clip();
  gx.beginPath();
  gx.ellipse(890 - cam, sy(280), 92, 92 * DEPTH, 0, 0, 6.283);
  gx.stroke();
  gx.restore();
  gx.fillStyle = 'rgba(232,222,202,.5)';
  gx.beginPath();
  gx.ellipse(890 - cam, sy(280), 2, 1, 0, 0, 6.283);
  gx.fill();
  gx.beginPath();
  gx.ellipse(-cam, sy(280), 2, 1, 0, 0, 6.283);
  gx.fill();
  // grass tufts
  gx.strokeStyle = '#2b3921';
  gx.lineWidth = 0.9;
  gx.shadowBlur = 0;
  gx.beginPath();
  tufts2.forEach((t) => {
    const tx = t.x - cam;
    if (tx < -10 || tx > V.vw + 10) return;
    const ty = sy(t.y);
    gx.moveTo(tx, ty);
    gx.lineTo(tx + t.l, ty - t.h);
  });
  gx.stroke();
}
const cracks2 = Array.from({ length: 9 }, () => ({ x: rnd(-200, 1080), y: rnd(20, 540), w: rnd(30, 70) }));
const tufts2 = Array.from({ length: 900 }, () => ({
  x: rnd(-260, 1150),
  y: rnd(0, 600),
  h: rnd(2, 4.5),
  l: rnd(-1.5, 1.5),
}));

function drawWorld() {
  const { s, dpr, offY, vw } = V,
    cam = G.cam,
    T = G.anim;
  const yTop = -offY / s - 2,
    yBot = (V.h - offY) / s + 2;
  gx.setTransform(1, 0, 0, 1, 0, 0);
  gx.clearRect(0, 0, gcv.width, gcv.height);
  const shx = G.shake && !reduce ? (Math.random() - 0.5) * G.shake * 8 : 0,
    shy = G.shake && !reduce ? (Math.random() - 0.5) * G.shake * 6 : 0;
  gx.setTransform(dpr * s, 0, 0, dpr * s, shx * dpr, (offY + shy) * dpr);
  if (G.zoom > 1.001) {
    // the camera leans in during a cutscene
    const fx = G.evoKind === 'hero' ? clamp(G.p.x - cam, vw * 0.2, vw * 0.8) : vw * 0.55,
      fy = G.evoKind === 'hero' ? sy(G.p.y) - 40 : 170;
    gx.translate(fx, fy);
    gx.scale(G.zoom, G.zoom);
    gx.translate(-fx, -fy);
  }

  let gr = gx.createLinearGradient(0, yTop, 0, TOP);
  gr.addColorStop(0, '#04060b');
  gr.addColorStop(1, '#141822');
  gx.fillStyle = gr;
  gx.fillRect(-10, yTop, vw + 20, TOP - yTop);
  if (G.bolt > 0) {
    // lightning over the stadium
    gx.fillStyle = `rgba(190,205,255,${G.bolt * 0.3})`;
    gx.fillRect(-10, yTop, vw + 20, TOP - yTop);
    if (Math.random() > 0.25) {
      gx.save();
      gx.globalCompositeOperation = 'lighter';
      gx.strokeStyle = `rgba(230,236,255,${G.bolt})`;
      gx.lineWidth = 1.6;
      gx.shadowColor = '#9fb4ff';
      gx.shadowBlur = 14 * V.dpr;
      let bx = vw * G.boltX,
        byy = yTop;
      gx.beginPath();
      gx.moveTo(bx, byy);
      for (let i = 0; i < 9; i++) {
        bx += Math.sin(G.boltSeed + i * 7.3) * 9;
        byy += (TOP - 90 - yTop) / 9;
        gx.lineTo(bx, byy);
      }
      gx.stroke();
      gx.restore();
    }
  }
  const mx = vw * 0.82,
    my = Math.max(yTop + 22, TOP - 120);
  gr = gx.createRadialGradient(mx, my, 0, mx, my, 60);
  gr.addColorStop(0, bloodMoon ? 'rgba(255,60,40,.45)' : 'rgba(190,210,255,.3)');
  gr.addColorStop(1, 'rgba(190,210,255,0)');
  gx.fillStyle = gr;
  gx.fillRect(mx - 60, my - 60, 120, 120);
  gx.fillStyle = bloodMoon ? '#ff5544' : '#dde4f0';
  gx.beginPath();
  gx.arc(mx, my, 12, 0, 6.283);
  gx.fill();
  if (CROWD.frames.length === CROWD.N) {
    const bh = CROWD.h,
      bw = CROWD.w,
      by = TOP - 14 - bh,
      cheer = G.goalGlow || 0;
    const fi = Math.floor(T * (2.4 + cheer * 7)) % CROWD.N,
      jump = cheer ? -Math.abs(Math.sin(T * 13)) * 2.4 * cheer : 0;
    let hk = 0;
    if (G.restored && humansReady()) {
      if (G.humanAt == null) G.humanAt = Math.max(G.anim, (G.restoredAt || 0) + 0.8);
      hk = clamp((G.anim - G.humanAt) / 2.2, 0, 1);
    }
    if (CROWD.frames[fi] && hk < 1)
      repeat(bw, cam * 0.35, -1, vw + 1, (x) => gx.drawImage(CROWD.frames[fi], x, by + jump, bw + 0.6, bh));
    if (hk > 0) {
      gx.globalAlpha = hk;
      repeat(bw, cam * 0.35, -1, vw + 1, (x) => gx.drawImage(CROWD.hframes[fi], x, by + jump, bw + 0.6, bh));
      gx.globalAlpha = 1;
    }
    if (hk > 0 && hk < 1) {
      // a wave of warm light runs through the stands as they turn back
      gx.save();
      gx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 40; i++) {
        const sx = ((i * 97.3) % (vw + 40)) - 20,
          sy2 = by + ((i * 53.7) % bh),
          a = Math.sin(hk * Math.PI) * (0.4 + 0.6 * Math.abs(Math.sin(T * 6 + i)));
        gx.globalAlpha = a * 0.7;
        gx.drawImage(EMBER_GLOW, sx - 8, sy2 - 8, 16, 16);
      }
      gx.restore();
    }
    repeat(520, cam * 0.38, -60, vw + 60, (x) =>
      [40, 210, 380].forEach((fx, i) => drawFlag(x + fx, by + 36 + (i % 2) * 18, i, T)),
    );
  } else if (standTile) {
    const bh = 140,
      bw = (bh * standTile.width) / standTile.height,
      by = TOP - 14 - bh;
    repeat(bw, cam * 0.35, -1, vw + 1, (x) => {
      if (lowFx) {
        gx.drawImage(standTile, x, by, bw + 0.6, bh);
        return;
      }
      const n = 6,
        sw = standTile.width / n,
        dw = bw / n; // the skeleton crowd sways in slices
      for (let i = 0; i < n; i++)
        gx.drawImage(
          standTile,
          i * sw,
          0,
          sw,
          standTile.height,
          x + i * dw,
          by + Math.sin(T * 2.4 + (x + i * dw) * 0.05) * 1.1,
          dw + 0.6,
          bh,
        );
    });
    repeat(520, cam * 0.38, -60, vw + 60, (x) =>
      [40, 210, 380].forEach((fx, i) => drawFlag(x + fx, by + bh * (0.2 + (i % 2) * 0.14), i, T)),
    );
  }
  gx.save();
  gx.globalCompositeOperation = 'lighter';
  repeat(900, cam * 0.6, -40, vw + 40, (x) =>
    flames.forEach((f) => {
      const h = f.h * 0.85 + Math.sin(T * 6 + f.p) * 3,
        w = 9 + Math.sin(T * 9 + f.p) * 1.2;
      gx.drawImage(FLAME, x + f.x - w / 2, TOP - 15 - h, w, h);
    }),
  );
  gx.restore();
  if (!pitchC) bakePitch();
  gx.drawImage(pitchC, -260 - cam, pitchMeta.y0, pitchMeta.wU, pitchMeta.hU);
  drawCracks(cam);
  drawBeams(cam, yTop);
  drawGoal(cam);

  const P = G.p,
    B = G.ball,
    K = G.keeper;
  // shadows
  const shadow = (x, y, r) => {
    // a contact shadow plus two long ones cast by the floodlights
    const k = kz(y),
      sx = x - cam,
      syy = sy(y) + 0.5;
    gx.fillStyle = 'rgba(0,0,0,.36)';
    gx.beginPath();
    gx.ellipse(sx, syy, r * k, r * k * 0.3, 0, 0, 6.283);
    gx.fill();
    if (lowFx) return;
    gx.fillStyle = 'rgba(0,0,0,.15)';
    [vw * 0.14, vw * 0.86].forEach((lx) => {
      const dir = Math.sign(sx - lx) || 1,
        len = r * k * (2 + Math.min(1.6, Math.abs(sx - lx) / 260));
      gx.beginPath();
      gx.ellipse(sx + dir * len * 0.55, syy + 1, len * 0.7, r * k * 0.2, dir * 0.1, 0, 6.283);
      gx.fill();
    });
  };
  G.demons.forEach((d) => shadow(d.x, d.y, 12));
  shadow(K.x, K.y, 13);
  shadow(P.x, P.y, 11);
  {
    gx.fillStyle = 'rgba(0,0,0,.38)';
    const k = kz(B.y),
      r = 4 * k * Math.max(0.4, 1 - B.z / 120);
    gx.beginPath();
    gx.ellipse(B.x - cam, sy(B.y) + 0.5, r, r * 0.35, 0, 0, 6.283);
    gx.fill();
  }

  drawFog(cam, false);
  // the aura, behind everyone
  for (let pass = 0; pass < 2; pass++) {
    // dark smoke first, then the glow, in two batches
    gx.globalCompositeOperation = pass ? 'screen' : 'source-over';
    for (const p of G.parts) {
      if ((p.k !== 'aura' && p.k !== 'raura') || !!p.dark === !!pass) continue;
      const dd = p.r * 2;
      gx.globalAlpha = Math.sin((Math.PI * p.life) / p.max);
      gx.drawImage(p.dark ? darkPuff : p.k === 'raura' ? redPuff : glowPuff, p.x - cam - p.r, p.y - p.r, dd, dd);
    }
  }
  gx.globalAlpha = 1;
  gx.globalCompositeOperation = 'source-over';

  // everyone, back to front
  const list = G.demons.map((d) => ({ y: d.y, draw: () => drawDemon(d) }));
  list.push({ y: K.y, draw: drawKeeper }, { y: P.y + 0.1, draw: drawHero }, { y: B.y + 0.2, draw: drawTheBall });
  list.sort((a, b) => a.y - b.y).forEach((e) => e.draw());

  for (const p of G.parts) {
    if (p.k === 'dust') {
      gx.fillStyle = `rgba(92,74,55,${0.6 * (1 - p.life / p.max)})`;
      gx.beginPath();
      gx.arc(p.x - cam, p.y, p.r, 0, 6.283);
      gx.fill();
    } else if (p.k === 'spark') {
      gx.fillStyle = `rgba(255,190,110,${1 - p.life / p.max})`;
      gx.beginPath();
      gx.arc(p.x - cam, p.y, p.r, 0, 6.283);
      gx.fill();
    } else if (p.k === 'ember') {
      gx.fillStyle = `rgba(255,70,30,${1 - p.life / p.max})`;
      gx.beginPath();
      gx.arc(p.x - cam, p.y, p.r, 0, 6.283);
      gx.fill();
    }
  }
  drawFog(cam, true);
  if (!lowFx) {
    // low purple mist
    gx.globalCompositeOperation = 'screen';
    gx.globalAlpha = 0.35;
    mist.forEach((m, i) => {
      const x = ((((m.x * 1.6 - cam * 1.1 + T * 14) % (vw + 260)) + vw + 260) % (vw + 260)) - 130;
      gx.drawImage(glowPuff, x - m.r, sy(PITCH.wid) - 10 + m.y * 0.4 - m.r * 0.3, m.r * 2, m.r * 0.7);
    });
    gx.globalAlpha = 1;
    gx.globalCompositeOperation = 'source-over';
  }

  // the evolution: red cracks in the turf, fire pillars, the blackout and the eyes
  if (G.cracks > 0) {
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    gx.lineCap = 'round';
    G.demons.concat([G.keeper]).forEach((d, i) => {
      const x0 = d.x - cam,
        y0 = sy(d.y),
        k = kz(d.y);
      for (let j = 0; j < 5; j++) {
        let x = x0,
          y = y0,
          a = j * 1.256 + i;
        gx.strokeStyle = `rgba(255,${60 + j * 12},20,${0.75 * G.cracks})`;
        gx.lineWidth = 1.4 * k;
        gx.beginPath();
        gx.moveTo(x, y);
        for (let q = 0; q < 5; q++) {
          a += Math.sin(i * 7 + j * 3 + q) * 0.6;
          x += Math.cos(a) * 9 * k * G.cracks;
          y += Math.sin(a) * 3.6 * k * G.cracks;
          gx.lineTo(x, y);
        }
        gx.stroke();
      }
    });
    gx.restore();
  }
  if (G.pillar > 0) {
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    G.demons.concat([G.keeper]).forEach((d) => {
      const x = d.x - cam,
        y = sy(d.y),
        k = kz(d.y),
        w = 16 * k,
        h = 150 * k * G.pillar;
      const g = gx.createLinearGradient(0, y, 0, y - h);
      g.addColorStop(0, `rgba(255,90,40,${0.75 * G.pillar})`);
      g.addColorStop(0.5, `rgba(220,20,10,${0.4 * G.pillar})`);
      g.addColorStop(1, 'rgba(120,0,0,0)');
      gx.fillStyle = g;
      gx.fillRect(x - w / 2, y - h, w, h);
    });
    gx.restore();
  }
  if (G.dark > 0) {
    gx.fillStyle = G.evoKind === 'hero' && gState === 'evolve' ? `rgba(18,4,30,${G.dark})` : `rgba(0,0,0,${G.dark})`;
    gx.fillRect(-10, yTop, vw + 20, yBot - yTop);
    if (G.evoKind === 'boss' && gState === 'evolve') drawBossIntro();
    if (G.evoKind === 'hero' && gState === 'evolve') {
      drawPurpleFog(false);
      drawLord();
      drawShadows(false);
      drawHero();
      drawShadows(true);
      drawSoulAndFire();
      drawPurpleFog(true);
    }
  }
  if (G.eyes) {
    // nothing in the dark but their eyes
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    G.demons.concat([G.keeper]).forEach((d) => {
      const isK = d === G.keeper,
        S = kz(d.y) * (isK ? 0.86 * 1.35 : 0.66 * 1.3),
        face = isK ? 1 : d.face;
      const ex = d.x - cam - 12 * S * face,
        ey = sy(d.y) - 55 * S + Math.sin(G.anim * 2 + d.x) * 1.2;
      const flick = 0.65 + 0.35 * Math.sin(G.anim * 4 + d.y);
      const g = gx.createRadialGradient(ex, ey, 0, ex, ey, 9 * S);
      g.addColorStop(0, `rgba(255,60,30,${0.9 * flick})`);
      g.addColorStop(1, 'rgba(255,0,0,0)');
      gx.fillStyle = g;
      gx.fillRect(ex - 9 * S, ey - 9 * S, 18 * S, 18 * S);
      gx.fillStyle = `rgba(255,220,200,${flick})`;
      gx.beginPath();
      gx.arc(ex - 1.4 * S * face, ey, 0.9 * S, 0, 6.283);
      gx.arc(ex + 1.4 * S * face, ey, 0.9 * S, 0, 6.283);
      gx.fill();
    });
    gx.restore();
  }

  // shot power, over his head
  if (P.charging) {
    const k = kz(P.y),
      x = P.x - cam - 14,
      y = sy(P.y) - 64 * k,
      w = 28,
      c = Math.min(1, P.charge);
    gx.fillStyle = 'rgba(8,9,11,.8)';
    gx.fillRect(x - 1, y - 1, w + 2, 5);
    gx.fillStyle = P.charge > 1 ? '#ff4630' : c > 0.7 ? '#ffb35a' : '#f0dcc0';
    gx.fillRect(x, y, w * c, 3);
  }

  if (G.bars > 0) {
    // cinema bars: this is a cutscene, not a freeze
    gx.setTransform(V.dpr, 0, 0, V.dpr, 0, 0);
    const h = V.h * 0.12 * G.bars;
    gx.fillStyle = '#000';
    gx.fillRect(0, 0, V.w, h);
    gx.fillRect(0, V.h - h, V.w, h);
  }
  if (G.restored) drawRestored(T);
  if (G.fadeK > 0) {
    gx.setTransform(V.dpr, 0, 0, V.dpr, 0, 0);
    gx.fillStyle = `rgba(0,0,0,${G.fadeK})`;
    gx.fillRect(0, 0, V.w, V.h);
  }
  if (!lowFx) postFx();
  if (coarse && gState !== 'off' && !G.bars) drawThumbs();
}
/* colour grade (cold shadows, warm lights) and a soft bloom on everything bright */
const CAN_FILTER = (() => {
  try {
    const c = document.createElement('canvas').getContext('2d');
    c.filter = 'blur(2px)';
    return c.filter === 'blur(2px)';
  } catch (e) {
    return false;
  }
})();
let BLOOM = null;
function postFx() {
  const W = gcv.width,
    H = gcv.height;
  gx.setTransform(1, 0, 0, 1, 0, 0);
  const g = gx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#35507a');
  g.addColorStop(0.55, '#5a4a3a');
  g.addColorStop(1, '#8a4a1c');
  gx.globalCompositeOperation = 'soft-light';
  gx.globalAlpha = 0.32;
  gx.fillStyle = g;
  gx.fillRect(0, 0, W, H);
  if (CAN_FILTER) {
    if (!BLOOM || BLOOM.c.width !== Math.ceil(W / 4)) {
      const c = document.createElement('canvas');
      c.width = Math.ceil(W / 4);
      c.height = Math.ceil(H / 4);
      BLOOM = { c, x: c.getContext('2d') };
    }
    const b = BLOOM.x;
    b.globalCompositeOperation = 'copy';
    b.filter = 'brightness(.8) contrast(2.4) blur(3px)';
    b.drawImage(gcv, 0, 0, BLOOM.c.width, BLOOM.c.height);
    b.filter = 'none';
    gx.globalCompositeOperation = 'screen';
    gx.globalAlpha = 0.26;
    gx.drawImage(BLOOM.c, 0, 0, W, H);
  }
  if (G.bolt > 0.35) {
    gx.globalCompositeOperation = 'screen';
    gx.globalAlpha = (G.bolt - 0.35) * 0.3;
    gx.fillStyle = '#c8d4ff';
    gx.fillRect(0, 0, W, H);
  }
  if (G.bolt > 0.55 && !G.restored && !reduce && (gState === 'run' || gState === 'reset')) {
    // in the flash, for a moment, her eyes over the stands
    gx.globalCompositeOperation = 'lighter';
    gx.globalAlpha = (G.bolt - 0.55) * 1.4;
    gx.fillStyle = '#e6d6ff';
    const ey = (V.offY + (TOP - 14 - CROWD.h * 0.55) * V.s) * V.dpr,
      ew = W * 0.05;
    for (const sg of [-1, 1]) {
      gx.beginPath();
      gx.ellipse(W / 2 + sg * ew * 1.3, Math.max(H * 0.06, ey), ew, ew * 0.16, sg * 0.1, 0, 6.283);
      gx.fill();
    }
    gx.globalCompositeOperation = 'source-over';
    gx.fillStyle = '#12001e';
    for (const sg of [-1, 1]) {
      gx.beginPath();
      gx.ellipse(W / 2 + sg * ew * 1.3, Math.max(H * 0.06, ey), ew * 0.07, ew * 0.15, 0, 0, 6.283);
      gx.fill();
    }
  }
  gx.globalAlpha = 1;
  gx.globalCompositeOperation = 'source-over';
}

function lordAnchor() {
  if (gState === 'fight' && G.F && G.F.qA) return G.F.qA;
  const P = G.p,
    x = clamp(P.x - G.cam, 120, V.vw - 120),
    base = sy(P.y);
  const L = LORD_SCALE,
    headY = Math.max(-offYUnits() + 100 * L + 8, base - 102) + (1 - G.lordRise) * 90;
  return { x: x + 26, headY, base, L, mouthY: headY + 22 * L };
}
const offYUnits = () => V.offY / V.s;
const LORD_SCALE = 0.62;
let VIOLET_GLOW = null;
function drawPurpleFog(front) {
  const f = G.pfog || 0;
  if (f <= 0) return;
  const T = G.anim,
    vw = V.vw,
    top = -offYUnits(),
    bot = (V.h - V.offY) / V.s,
    n = lowFx ? 5 : front ? 7 : 12;
  gx.save();
  gx.globalCompositeOperation = 'screen';
  for (let i = 0; i < n; i++) {
    const seed = i * 97.3 + (front ? 40 : 0),
      x = ((((seed * 7 + T * (front ? 26 : 14) * (i % 2 ? 1 : -1)) % (vw + 400)) + vw + 400) % (vw + 400)) - 200;
    const y = front ? bot - 40 - (i % 3) * 30 : top + (bot - top) * ((i * 0.137) % 1),
      r = front ? 200 : 170 + (i % 4) * 40;
    gx.globalAlpha = f * (front ? 0.55 : 0.7);
    gx.drawImage(glowPuff, x - r, y - r * 0.55, r * 2, r * 1.1);
  }
  gx.globalCompositeOperation = 'source-over';
  gx.globalAlpha = f * (front ? 0.25 : 0.35);
  for (let i = 0; i < (front ? 3 : 5); i++) {
    const x = ((i * 211 + T * 9) % (vw + 300)) - 150,
      y = front ? bot - 30 : top + (bot - top) * (0.3 + i * 0.12);
    gx.drawImage(darkPuff, x - 160, y - 70, 320, 140);
  }
  gx.restore();
}
/* The Static Queen: the queen of the demons, seated on a throne of black stone that rises out of the fog. Almost all
   silhouette, lit only by a cold violet rim, a broken halo of dead signal behind her head and light leaking through cracks. */
function taper(pts, w0, w1) {
  // a tapered stroke along a polyline, filled as one shape
  const L = [],
    Rr = [],
    n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)],
      b = pts[Math.min(n - 1, i + 1)],
      dx = b[0] - a[0],
      dy = b[1] - a[1],
      m = Math.hypot(dx, dy) || 1;
    const w = (w0 + ((w1 - w0) * i) / (n - 1)) / 2,
      nx = (-dy / m) * w,
      ny = (dx / m) * w;
    L.push([pts[i][0] + nx, pts[i][1] + ny]);
    Rr.push([pts[i][0] - nx, pts[i][1] - ny]);
  }
  gx.beginPath();
  gx.moveTo(L[0][0], L[0][1]);
  L.forEach((q) => gx.lineTo(q[0], q[1]));
  for (let i = n - 1; i >= 0; i--) gx.lineTo(Rr[i][0], Rr[i][1]);
  gx.closePath();
}
const WRAITH_SKIN = '#07040b',
  WRAITH_RIM = 'rgba(168,110,255,.55)';
function rim(width = 1.1, alpha = 1) {
  gx.save();
  gx.globalAlpha *= alpha;
  gx.shadowColor = '#9b5cff';
  gx.shadowBlur = 6 * V.dpr;
  gx.strokeStyle = WRAITH_RIM;
  gx.lineWidth = width;
  gx.stroke();
  gx.restore();
}
function poly(pts) {
  gx.beginPath();
  pts.forEach((q, i) => (i ? gx.lineTo(q[0], q[1]) : gx.moveTo(q[0], q[1])));
  gx.closePath();
}
function drawLord() {
  VIOLET_GLOW = VIOLET_GLOW || glowSprite(176, 96, 255);
  const A = lordAnchor(),
    T = G.anim,
    L = A.L,
    op = G.lord,
    eyes = Math.max(op, G.lordEyes || 0);
  if (eyes <= 0) return;
  gx.save();
  gx.translate(A.x, A.headY);
  gx.scale(L, L);
  const breath = Math.sin(T * 1.1) * 2,
    maw = Math.max(G.soul >= 0 ? 1 : 0, G.beam, G.claw * 0.2);
  const snap = Math.sin(T * 0.7) > 0.985 ? Math.sin(T * 45) * 0.14 : 0; // now and then the head jerks
  const tilt = -0.1 * (G.claw || 0) - 0.05 + snap + Math.sin(T * 0.5) * 0.03; // she tips her head down at him as she reaches
  const flick = 0.55 + 0.45 * Math.sin(T * 9) * Math.sin(T * 2.3);
  if (op > 0) {
    gx.globalAlpha = op;
    // shadow tendrils pouring off the throne behind her
    const spread = 0.25 + 0.75 * (G.wing || 0);
    for (let i = 0; i < 16; i++) {
      const sg = i % 2 ? 1 : -1,
        k = (i >> 1) / 7,
        bx = sg * (40 + k * 50),
        by = -60 + k * 150;
      const ang = -Math.PI / 2 + sg * (0.35 + k * 1.2) * spread,
        len = (120 + (1 - k) * 130) * (0.5 + 0.5 * spread),
        pts = [];
      for (let j = 0; j <= 10; j++) {
        const u = j / 10,
          wob = Math.sin(T * 1.4 + i * 1.7 + u * 5) * 16 * u;
        pts.push([
          bx + Math.cos(ang) * len * u - Math.sin(ang) * wob,
          by + Math.sin(ang) * len * u + Math.cos(ang) * wob - u * u * 24,
        ]);
      }
      gx.fillStyle = WRAITH_SKIN;
      taper(pts, 11 - k * 5, 0.4);
      gx.fill();
      rim(0.7, 0.4);
    }
    // the throne: a tall gothic back of black stone, crowned with spires
    const back = [
      [-96, 160],
      [-100, -40],
      [-120, -120],
      [-104, -110],
      [-92, -170],
      [-76, -130],
      [-62, -200],
      [-44, -150],
      [-24, -215],
      [0, -270],
      [24, -215],
      [44, -150],
      [62, -200],
      [76, -130],
      [92, -170],
      [104, -110],
      [120, -120],
      [100, -40],
      [96, 160],
    ];
    poly(back);
    const tg = gx.createLinearGradient(0, -270, 0, 160);
    tg.addColorStop(0, '#120b18');
    tg.addColorStop(1, WRAITH_SKIN);
    gx.fillStyle = tg;
    gx.fill();
    rim(1.3, 0.8);
    poly([
      [-70, 150],
      [-74, -40],
      [-56, -110],
      [0, -175],
      [56, -110],
      [74, -40],
      [70, 150],
    ]);
    gx.fillStyle = '#040207';
    gx.fill();
    rim(0.8, 0.45); // the recessed panel
    gx.strokeStyle = 'rgba(150,90,230,.18)';
    gx.lineWidth = 1.2; // carved lines in the stone
    for (const sg of [-1, 1]) {
      gx.beginPath();
      gx.moveTo(sg * 84, 150);
      gx.lineTo(sg * 86, -60);
      gx.lineTo(sg * 66, -140);
      gx.stroke();
    }
    // the broken halo: a ring of dead signal behind her head, flickering, with a gap torn out of it
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    gx.shadowColor = '#b46cff';
    gx.shadowBlur = 12 * V.dpr;
    gx.strokeStyle = `rgba(190,120,255,${0.35 + 0.3 * flick})`;
    gx.lineWidth = 3;
    gx.beginPath();
    gx.arc(0, -14, 64, -Math.PI * 0.35, Math.PI * 1.15);
    gx.stroke();
    gx.lineWidth = 1;
    gx.strokeStyle = `rgba(220,170,255,${0.25 + 0.25 * flick})`;
    gx.beginPath();
    gx.arc(0, -14, 72, Math.PI * 0.1, Math.PI * 1.4);
    gx.stroke();
    for (let i = 0; i < 14; i++) {
      const an = -Math.PI * 0.3 + (i / 13) * Math.PI * 1.4,
        r0 = 66,
        r1 = 66 + 6 + (i % 3) * 5;
      gx.beginPath();
      gx.moveTo(Math.cos(an) * r0, -14 + Math.sin(an) * r0);
      gx.lineTo(Math.cos(an) * r1, -14 + Math.sin(an) * r1);
      gx.stroke();
    }
    gx.restore();
    // the seat, the armrests ending in skulls, and steps sinking into the fog
    poly([
      [-112, 150],
      [112, 150],
      [104, 178],
      [-104, 178],
    ]);
    gx.fillStyle = '#0c0711';
    gx.fill();
    rim(1, 0.7);
    for (const sg of [-1, 1]) {
      poly([
        [sg * 64, 132],
        [sg * 124, 128],
        [sg * 128, 142],
        [sg * 66, 150],
      ]);
      gx.fillStyle = '#0d0812';
      gx.fill();
      rim(1, 0.7);
      gx.fillStyle = '#1a1420';
      gx.beginPath();
      gx.ellipse(sg * 130, 128, 11, 12, 0, 0, 6.283);
      gx.fill();
      rim(0.9, 0.8);
      gx.fillStyle = '#000';
      for (const e of [-1, 1]) {
        gx.beginPath();
        gx.ellipse(sg * 130 + e * 4, 127, 2.8, 3.6, 0, 0, 6.283);
        gx.fill();
      }
      gx.fillRect(sg * 130 - 3, 134, 6, 4);
    }
    const sg2 = gx.createLinearGradient(0, 178, 0, 330);
    sg2.addColorStop(0, '#0b0710');
    sg2.addColorStop(1, 'rgba(7,4,11,0)');
    gx.fillStyle = sg2;
    poly([
      [-128, 178],
      [128, 178],
      [140, 214],
      [168, 214],
      [180, 330],
      [-180, 330],
      [-168, 214],
      [-140, 214],
    ]);
    gx.fill();
    gx.beginPath();
    gx.moveTo(-140, 214);
    gx.lineTo(140, 214);
    gx.moveTo(-104, 178);
    gx.lineTo(104, 178);
    rim(0.8, 0.5);
    // long hair falling behind her shoulders and down the throne like more shadow
    gx.save();
    gx.translate(0, 34);
    gx.rotate(tilt);
    gx.translate(0, -34);
    for (let i = 0; i < 14; i++) {
      const sg = i % 2 ? 1 : -1,
        k = (i >> 1) / 6,
        pts = [];
      for (let j = 0; j <= 10; j++) {
        const u = j / 10;
        pts.push([
          sg * (12 + k * 6 + u * (26 + k * 40)) + Math.sin(T * 1.5 + i + u * 4) * 7 * u,
          -32 + u * (130 + k * 50) - Math.sin(u * Math.PI) * 10,
        ]);
      }
      gx.fillStyle = WRAITH_SKIN;
      taper(pts, 10 - k * 3, 0.6);
      gx.fill();
      rim(0.6, 0.35);
    }
    gx.restore();
    // her gown, spilling down off the seat and over the steps
    gx.beginPath();
    gx.moveTo(-30, 112);
    gx.quadraticCurveTo(-46, 150, -52, 176);
    gx.quadraticCurveTo(-70, 240, -120, 300 + breath);
    gx.lineTo(120, 300 - breath);
    gx.quadraticCurveTo(66, 236, 50, 176);
    gx.quadraticCurveTo(46, 150, 30, 112);
    gx.closePath();
    const gg = gx.createLinearGradient(0, 112, 0, 310);
    gg.addColorStop(0, WRAITH_SKIN);
    gg.addColorStop(0.7, 'rgba(7,4,11,.95)');
    gg.addColorStop(1, 'rgba(7,4,11,.2)');
    gx.fillStyle = gg;
    gx.fill();
    rim(1, 0.6);
    gx.strokeStyle = 'rgba(140,80,220,.16)';
    gx.lineWidth = 1.2; // folds
    for (let i = -2; i <= 2; i++) {
      gx.beginPath();
      gx.moveTo(i * 9, 180);
      gx.quadraticCurveTo(i * 20 + Math.sin(T + i) * 4, 240, i * 34, 298);
      gx.stroke();
    }
    // one long leg crossed over the other, bare and grey, ending in a pointed foot
    gx.fillStyle = '#16111b';
    taper(
      [
        [-18, 168],
        [24, 186],
        [40, 196],
      ],
      17,
      13,
    );
    gx.fill();
    rim(0.9, 0.7);
    taper(
      [
        [40, 196],
        [34, 240],
        [28, 268],
      ],
      12,
      6,
    );
    gx.fill();
    rim(0.9, 0.7);
    taper(
      [
        [28, 266],
        [40, 280],
        [56, 286],
      ],
      6,
      1,
    );
    gx.fill();
    rim(0.7, 0.7);
    // the body: slender, corseted, with ribs showing through
    gx.beginPath();
    gx.moveTo(-30, 46);
    gx.quadraticCurveTo(-26, 80, -15, 104 + breath * 0.5);
    gx.quadraticCurveTo(-26, 124, -36, 150);
    gx.lineTo(36, 150);
    gx.quadraticCurveTo(26, 124, 15, 104 + breath * 0.5);
    gx.quadraticCurveTo(26, 80, 30, 46);
    gx.closePath();
    gx.fillStyle = WRAITH_SKIN;
    gx.fill();
    rim(1.2, 0.8);
    gx.save();
    gx.clip();
    gx.globalCompositeOperation = 'lighter';
    gx.strokeStyle = 'rgba(160,100,240,.22)';
    gx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      const y = 62 + i * 9 + breath * 0.3,
        w = 20 - i * 2.2;
      gx.beginPath();
      gx.moveTo(-w, y + 5);
      gx.quadraticCurveTo(0, y - 3, w, y + 5);
      gx.stroke();
    }
    gx.strokeStyle = 'rgba(190,120,255,.3)';
    gx.beginPath();
    gx.moveTo(0, 104);
    gx.lineTo(-12, 150);
    gx.moveTo(0, 104);
    gx.lineTo(12, 150);
    gx.stroke(); // laces of light
    gx.restore();
    // a high spiked collar fanned out behind her neck
    for (let i = -4; i <= 4; i++) {
      if (!i) continue;
      const an = -Math.PI / 2 + i * 0.3,
        r = 46 + (4 - Math.abs(i)) * 8;
      gx.fillStyle = '#0e0914';
      taper(
        [
          [i * 5, 40],
          [Math.cos(an) * r, 40 + Math.sin(an) * r * 0.9],
        ],
        9,
        0.5,
      );
      gx.fill();
      rim(0.8, 0.6);
    }
    // pointed shoulders
    for (const sg of [-1, 1]) {
      poly([
        [sg * 18, 40],
        [sg * 50, 34],
        [sg * 62, 22],
        [sg * 46, 56],
        [sg * 24, 58],
      ]);
      gx.fillStyle = '#0c0711';
      gx.fill();
      rim(1, 0.8);
    }
    // arms: long, thin, with needle claws
    const arm = (sx, sy0, ex, ey, hx, hy, spreadF, curl) => {
      gx.fillStyle = WRAITH_SKIN;
      taper(
        [
          [sx, sy0],
          [ex, ey],
        ],
        8,
        5,
      );
      gx.fill();
      rim(0.9, 0.6);
      taper(
        [
          [ex, ey],
          [hx, hy],
        ],
        5,
        3.5,
      );
      gx.fill();
      rim(0.9, 0.6);
      for (let i = -2; i <= 2; i++) {
        const fx = hx + i * 2.6 * spreadF,
          fy = hy + 2,
          tx = hx + i * 6 * spreadF + curl * 6,
          ty = hy + 30 - Math.abs(i) * 3 - curl * 10;
        taper(
          [
            [fx, fy],
            [(fx + tx) / 2 + i * 2 + curl * 6, (fy + ty) / 2 + curl * 4],
            [tx, ty],
          ],
          2.4,
          0.3,
        );
        gx.fill();
        rim(0.6, 0.5);
      }
    };
    arm(-44, 50, -78 + Math.sin(T * 1.2) * 2, 98, -112, 112, 0.8, 1); // her left hand draped over the skull
    if (G.claw > 0) {
      // the right arm reaches down for him
      const P = G.p,
        px = (P.x - G.cam - A.x) / L,
        py = (sy(P.y) - 40 - G.lift * 16 - A.headY) / L;
      const hx = 44 + (px + 6 - 44) * G.claw,
        hy = 50 + (py - 34 - 50) * G.claw;
      arm(44, 50, (44 + hx) / 2 + 40, (50 + hy) / 2 - 34, hx, hy, 1.3, 0);
    } else arm(44, 50, 80 + Math.sin(T * 1.2 + 1) * 2, 98, 114, 112, 0.8, 1);
    // the neck and head, tilted
    gx.save();
    gx.translate(0, 34);
    gx.rotate(tilt);
    gx.translate(0, -34);
    gx.fillStyle = WRAITH_SKIN;
    taper(
      [
        [0, 42],
        [0, 12],
      ],
      9,
      7,
    );
    gx.fill();
    // the crown: black horns rising from her brow, the middle one tallest, and two great horns curling back
    for (let i = -3; i <= 3; i++) {
      const h = 34 + (3 - Math.abs(i)) * 14,
        bx = i * 6,
        pts = [
          [bx, -36],
          [bx + i * 3, -36 - h * 0.6],
          [bx + i * 6, -36 - h],
        ];
      gx.fillStyle = '#100a15';
      taper(pts, 6 - Math.abs(i) * 0.6, 0.4);
      gx.fill();
      rim(0.9, 0.85);
    }
    for (const sg of [-1, 1]) {
      const pts = [];
      for (let j = 0; j <= 12; j++) {
        const u = j / 12;
        pts.push([sg * (12 + 44 * u + 10 * u * u), -28 - 54 * u + 40 * u * u * u]);
      }
      gx.fillStyle = WRAITH_SKIN;
      taper(pts, 9, 0.5);
      gx.fill();
      rim(0.9, 0.7);
    }
    gx.fillStyle = '#18101f';
    gx.beginPath();
    gx.moveTo(-20, -34);
    gx.lineTo(20, -34);
    gx.lineTo(16, -40);
    gx.lineTo(-16, -40);
    gx.closePath();
    gx.fill();
    rim(0.8, 0.8); // the band of the crown
    // the face: long, narrow, beautiful in the wrong way
    gx.beginPath();
    gx.moveTo(0, -38);
    gx.bezierCurveTo(17, -38, 19, -16, 15, 0);
    gx.bezierCurveTo(12, 16, 6, 26 + maw * 16, 0, 30 + maw * 20);
    gx.bezierCurveTo(-6, 26 + maw * 16, -12, 16, -15, 0);
    gx.bezierCurveTo(-19, -16, -17, -38, 0, -38);
    gx.closePath();
    const fg = gx.createRadialGradient(-3, -14, 2, 0, -4, 40);
    fg.addColorStop(0, '#2c2432');
    fg.addColorStop(0.6, '#130d17');
    fg.addColorStop(1, WRAITH_SKIN);
    gx.fillStyle = fg;
    gx.fill();
    rim(1.3, 0.9);
    gx.fillStyle = '#000';
    for (const sg of [-1, 1]) {
      gx.beginPath();
      gx.ellipse(sg * 7, -10, 6, 3.6, sg * 0.35, 0, 6.283);
      gx.fill();
    } // almond eyes, slanted
    gx.fillStyle = 'rgba(0,0,0,.55)';
    for (const sg of [-1, 1]) {
      gx.beginPath();
      gx.ellipse(sg * 11, 6, 3, 8, sg * 0.3, 0, 6.283);
      gx.fill();
    } // hollow cheeks
    gx.strokeStyle = 'rgba(0,0,0,.85)';
    gx.lineWidth = 1.4; // black tears running from the eyes
    for (const sg of [-1, 1]) {
      gx.beginPath();
      gx.moveTo(sg * 7, -7);
      gx.quadraticCurveTo(sg * 8, 4, sg * 6, 16);
      gx.stroke();
    }
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    gx.shadowColor = '#b46cff';
    gx.shadowBlur = 5 * V.dpr; // cracks with light leaking through
    gx.strokeStyle = `rgba(200,140,255,${0.35 + 0.25 * Math.sin(T * 2.4)})`;
    gx.lineWidth = 0.8;
    [
      [
        [-2, -36],
        [2, -28],
        [-2, -22],
      ],
      [
        [11, -26],
        [14, -18],
        [11, -12],
      ],
      [
        [-12, 4],
        [-9, 12],
      ],
    ].forEach((c) => {
      gx.beginPath();
      c.forEach((q, i) => (i ? gx.lineTo(q[0], q[1]) : gx.moveTo(q[0], q[1])));
      gx.stroke();
    });
    gx.restore();
    // dark lips that split open to feed: a black gash and needle teeth
    gx.fillStyle = '#000';
    gx.beginPath();
    gx.ellipse(0, 16 + maw * 7, 5 + maw * 3, 1.4 + maw * 11, 0, 0, 6.283);
    gx.fill();
    gx.strokeStyle = '#b9aec0';
    gx.lineWidth = 0.6;
    if (maw > 0.05)
      for (let i = -3; i <= 3; i++) {
        const x = i * 1.6 * (1 + maw * 0.5),
          top = 16 + maw * 7 - (1.4 + maw * 11),
          bot = 16 + maw * 7 + (1.4 + maw * 11);
        gx.beginPath();
        gx.moveTo(x, top);
        gx.lineTo(x * 0.9, top + 3 + maw * 3);
        gx.moveTo(x, bot);
        gx.lineTo(x * 0.9, bot - 3 - maw * 3);
        gx.stroke();
      }
    gx.restore();
  }
  // the eyes: thin burning slits, the first thing you see in the fog
  gx.save();
  gx.translate(0, 34);
  gx.rotate(tilt);
  gx.translate(0, -34);
  gx.globalAlpha = eyes;
  gx.globalCompositeOperation = 'lighter';
  for (const sg of [-1, 1]) {
    gx.drawImage(VIOLET_GLOW, sg * 7 - 9, -10 - 9, 18, 18);
    gx.fillStyle = '#fbefff';
    gx.beginPath();
    gx.ellipse(sg * 7 + Math.sin(T * 0.8) * 0.6, -10, 2.6, 0.9, sg * 0.35, 0, 6.283);
    gx.fill();
  }
  if (maw > 0 && op > 0) {
    gx.globalAlpha = op * maw * 0.8;
    gx.drawImage(VIOLET_GLOW, -14, 8, 28, 32);
  }
  gx.restore();
  gx.restore();
}
/* the shadows: a ring of clawing shapes rising from the turf, then pulled into his body as he takes the power */
const SHADOWS = Array.from({ length: 16 }, (_, i) => ({
  a: (i / 16) * 6.283 + Math.sin(i * 7.1) * 0.2,
  r: 64 + ((i * 37) % 48),
  h: 46 + ((i * 53) % 40),
  w: 9 + (i % 3) * 3,
  ph: i * 1.7,
  hand: i % 3 === 0,
}));
function drawShadows(front) {
  const rise = G.shRise || 0,
    ab = G.shAbsorb || 0;
  if (G.shock > 0) {
    // the shockwave when the shadow form takes hold
    if (front) {
      const P = G.p,
        x = P.x - G.cam,
        y = sy(P.y),
        r = (1 - G.shock) * 260;
      gx.save();
      gx.strokeStyle = `rgba(150,80,240,${G.shock * 0.8})`;
      gx.lineWidth = 6 * G.shock;
      gx.shadowColor = '#9b5cff';
      gx.shadowBlur = 14 * V.dpr;
      gx.beginPath();
      gx.ellipse(x, y, r, r * 0.32, 0, 0, 6.283);
      gx.stroke();
      gx.restore();
    }
    G.shock = Math.max(0, G.shock - 0.02);
  }
  if (rise <= 0 || ab >= 1) return;
  const P = G.p,
    k = kz(P.y),
    px = P.x - G.cam,
    py = sy(P.y),
    chestY = py - (34 + (G.lift || 0) * 16) * k * 0.72,
    T = G.anim;
  SHADOWS.forEach((sh) => {
    const isFront = Math.sin(sh.a) > 0;
    if (isFront !== front) return;
    const bx0 = px + Math.cos(sh.a) * sh.r * k,
      by0 = py + Math.sin(sh.a) * sh.r * k * 0.34;
    const pull = ab * ab,
      bx = bx0 + (px - bx0) * pull,
      by = by0 + (py - by0) * pull; // the roots slide in last
    const tipNx = bx0 + Math.cos(sh.a) * 10 + Math.sin(T * 3 + sh.ph) * 8,
      tipNy = by0 - sh.h * k * rise;
    const tx = tipNx + (px - tipNx) * ab,
      ty = tipNy + (chestY - tipNy) * ab; // the tips are dragged into his chest
    const pts = [];
    for (let j = 0; j <= 8; j++) {
      const u = j / 8,
        wob = Math.sin(T * 4 + sh.ph + u * 5) * 6 * u * (1 - ab);
      pts.push([bx + (tx - bx) * u + wob, by + (ty - by) * u - Math.sin(u * Math.PI) * 14 * (1 - ab) * k]);
    }
    gx.globalAlpha = Math.min(1, rise * 1.4) * (1 - ab * 0.35);
    gx.fillStyle = WRAITH_SKIN;
    taper(pts, sh.w * k * (1 - ab * 0.5), 0.6);
    gx.fill();
    rim(0.8, 0.7);
    if (sh.hand && ab < 0.5) {
      // some of them end in grasping fingers
      for (let f = -1; f <= 1; f++) {
        const fx = tx + f * 4 * k,
          fy = ty;
        taper(
          [
            [tx, ty],
            [fx + f * 3 * k, fy - 9 * k],
            [fx + f * 5 * k, fy - 14 * k],
          ],
          2.6 * k,
          0.3,
        );
        gx.fill();
        rim(0.5, 0.6);
      }
    }
    gx.globalAlpha = 1;
  });
  if (front) {
    // a pool of darkness spreading under him
    gx.save();
    gx.globalAlpha = rise * (1 - ab * 0.6) * 0.8;
    gx.drawImage(darkPuff, px - 120 * k, py - 26 * k, 240 * k, 52 * k);
    gx.restore();
  }
}
function drawSoulAndFire() {
  const P = G.p,
    A = lordAnchor(),
    x = A.x,
    headY = A.mouthY - 34,
    px = P.x - G.cam,
    py = sy(P.y) - 30 - G.lift * 16;
  gx.save();
  gx.globalCompositeOperation = 'lighter';
  if (G.soul >= 0) {
    // the soul, torn out of his chest
    const t = G.soul,
      cx = (px + x) / 2 + 60,
      cy = Math.min(py, headY) - 30;
    const q = (a, b, c) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;
    const sx2 = q(px, cx, x),
      sy3 = q(py, cy, headY + 34);
    for (let i = 6; i >= 0; i--) {
      // a fading trail behind it
      const tt = Math.max(0, t - i * 0.04),
        tx = (1 - tt) * (1 - tt) * px + 2 * (1 - tt) * tt * cx + tt * tt * x,
        ty = (1 - tt) * (1 - tt) * py + 2 * (1 - tt) * tt * cy + tt * tt * (headY + 34);
      const g = gx.createRadialGradient(tx, ty, 0, tx, ty, 14 - i);
      g.addColorStop(0, `rgba(210,240,255,${0.6 - i * 0.07})`);
      g.addColorStop(1, 'rgba(120,180,255,0)');
      gx.fillStyle = g;
      gx.fillRect(tx - 16, ty - 16, 32, 32);
    }
    gx.fillStyle = '#f4fbff';
    gx.beginPath();
    gx.arc(sx2, sy3, 3.6, 0, 6.283);
    gx.fill();
    // a thread still tying it to him
    gx.strokeStyle = `rgba(190,230,255,${0.5 * (1 - t)})`;
    gx.lineWidth = 1;
    gx.beginPath();
    gx.moveTo(px, py);
    gx.lineTo(sx2, sy3);
    gx.stroke();
  }
  if (G.beam > 0) {
    // hellfire poured back down into him
    const mx = x,
      my = headY + 34,
      w = 18 * G.beam;
    const dx = px - mx,
      dy = py - my,
      len = Math.hypot(dx, dy),
      ang = Math.atan2(dy, dx);
    gx.translate(mx, my);
    gx.rotate(ang);
    const g = gx.createLinearGradient(0, -w, 0, w);
    g.addColorStop(0, 'rgba(120,40,255,0)');
    g.addColorStop(0.5, `rgba(200,120,255,${0.85 * G.beam})`);
    g.addColorStop(1, 'rgba(120,40,255,0)');
    gx.fillStyle = g;
    gx.beginPath();
    gx.moveTo(0, -w * 0.5);
    for (let i = 0; i <= 10; i++)
      gx.lineTo((len * i) / 10, -w * (0.5 + (0.5 * i) / 10) + Math.sin(G.anim * 30 + i) * 2);
    for (let i = 10; i >= 0; i--) gx.lineTo((len * i) / 10, w * (0.5 + (0.5 * i) / 10) + Math.sin(G.anim * 27 + i) * 2);
    gx.closePath();
    gx.fill();
    gx.setTransform(1, 0, 0, 1, 0, 0);
  }
  gx.restore();
}
/* ---------- baked graphics: each animation frame is drawn once, then simply stamped every frame ---------- */
const SPR = { C: 0, q: [], hero: {}, demon: {}, tack: {} };
const HEADS = ['ram', 'antler', 'beak', 'ears'],
  HERO_RUN = 16,
  HERO_IDLE = 6,
  DEMON_N = 8,
  TACK_N = 6;
function bakeFrame(wU, hU, oxU, oyU, draw) {
  const C = SPR.C,
    c = document.createElement('canvas');
  c.width = Math.max(1, Math.ceil(wU * C));
  c.height = Math.max(1, Math.ceil(hU * C));
  const ctx = c.getContext('2d');
  ctx.scale(C, C);
  ctx.translate(oxU, oyU);
  const g0 = gx,
    d0 = V.dpr,
    s0 = gState;
  gx = ctx;
  V.dpr = C / 1.6;
  gState = 'bake';
  try {
    draw();
  } finally {
    gx = g0;
    V.dpr = d0;
    gState = s0;
  }
  return { c, w: wU, h: hU, ox: oxU, oy: oyU };
}
const stamp = (f) => gx.drawImage(f.c, -f.ox, -f.oy, f.w, f.h);
function spines() {
  gx.save();
  gx.strokeStyle = '#1a0605';
  gx.lineWidth = 2.2;
  gx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const bx = 2 + i * 3.4,
      by = -48 + i * 4.6;
    gx.beginPath();
    gx.moveTo(bx, by);
    gx.lineTo(bx + 5, by - 8 - (i % 2) * 3);
    gx.stroke();
  }
  gx.restore();
}
function queueBakes() {
  const C = Math.min(3.2, Math.max(1.6, V.s * V.dpr));
  if (SPR.C && Math.abs(C - SPR.C) < 0.35) return; // already baked at about this size
  SPR.C = C;
  SPR.hero = {};
  SPR.demon = {};
  SPR.tack = {};
  SPR.q = [];
  const hero = (evo) => {
    const key = evo ? 'evo' : 'n',
      set = (SPR.hero[key] = { run: [], idle: [], dead: null });
    for (let i = 0; i < HERO_RUN; i++)
      SPR.q.push(() => {
        set.run[i] = bakeFrame(110, 108, 50, 98, () =>
          drawPlayer({ x: 0, y: 0, onGround: true, slide: false, dead: false, phase: (i / HERO_RUN) * 6.283, evo }, 0),
        );
      });
    for (let i = 0; i < HERO_IDLE; i++)
      SPR.q.push(() => {
        const a = G.anim;
        G.anim = ((i / HERO_IDLE) * 6.283) / 2.2;
        set.idle[i] = bakeFrame(110, 108, 50, 98, () =>
          drawPlayer({ x: 0, y: 0, onGround: true, slide: false, dead: false, idle: true, phase: 0, evo }, 0),
        );
        G.anim = a;
      });
    SPR.q.push(() => {
      set.dead = bakeFrame(150, 62, 112, 42, () =>
        drawPlayer({ x: 0, y: 0, onGround: true, slide: false, dead: true, phase: 0, evo }, 0),
      );
    });
  };
  const demons = (evo) => {
    const key = evo ? 'evo' : 'n',
      kit = evo ? DEMON_EVOLVED : DEMON_KIT;
    HEADS.forEach((h) => {
      const fr = (SPR.demon[key + h] = []),
        tk = (SPR.tack[key + h] = []);
      for (let i = 0; i < DEMON_N; i++)
        SPR.q.push(() => {
          wearDemon(kit);
          fr[i] = bakeFrame(74, 106, 41, 97, () => {
            if (evo) spines();
            drawCroucher({ x: -21, w: 42, t: ((i / DEMON_N) * Math.PI) / 2, head: h }, 0);
          });
          wearDemon(DEMON_KIT);
        });
      for (let i = 0; i < TACK_N; i++)
        SPR.q.push(() => {
          wearDemon(kit);
          tk[i] = bakeFrame(90, 74, 43, 67, () =>
            drawTackler({ x: -36, w: 72, t: ((i / TACK_N) * 6.283) / 9, head: h }, 0),
          );
          wearDemon(DEMON_KIT);
        });
    });
  };
  hero(false);
  demons(false);
  hero(true);
  demons(true);
}
function runBakes(ms) {
  const t0 = performance.now();
  while (SPR.q.length && performance.now() - t0 < ms) SPR.q.shift()();
}

const glowSprite = (r, g, b) =>
  sprite([
    [0, `rgba(${r},${g},${b},1)`],
    [0.45, `rgba(${r},${g},${b},.35)`],
    [1, `rgba(${r},${g},${b},0)`],
  ]);
const LAMP = glowSprite(255, 236, 205),
  FOG = sprite([
    [0, 'rgba(150,160,186,.2)'],
    [0.6, 'rgba(150,160,186,.07)'],
    [1, 'rgba(150,160,186,0)'],
  ]);
const RED_GLOW = glowSprite(255, 40, 10),
  PURPLE_GLOW = glowSprite(140, 60, 230),
  EMBER_GLOW = glowSprite(255, 110, 35);
const FLAME = (() => {
  // one flame, drawn once
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 64;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 64, 0, 0);
  g.addColorStop(0, '#ffe6a8');
  g.addColorStop(0.45, '#ff8a2a');
  g.addColorStop(1, 'rgba(255,60,10,0)');
  x.fillStyle = g;
  x.beginPath();
  x.moveTo(0, 64);
  x.quadraticCurveTo(0, 30, 16, 0);
  x.quadraticCurveTo(32, 30, 32, 64);
  x.fill();
  return c;
})();
const BEAM = (() => {
  // a floodlight cone
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 512;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, 'rgba(255,236,205,.55)');
  g.addColorStop(1, 'rgba(255,236,205,0)');
  x.fillStyle = g;
  x.beginPath();
  x.moveTo(56, 0);
  x.lineTo(72, 0);
  x.lineTo(128, 512);
  x.lineTo(0, 512);
  x.closePath();
  x.fill();
  const h = x.createLinearGradient(0, 0, 128, 0);
  h.addColorStop(0, 'rgba(0,0,0,1)');
  h.addColorStop(0.5, 'rgba(0,0,0,0)');
  h.addColorStop(1, 'rgba(0,0,0,1)');
  x.globalCompositeOperation = 'destination-out';
  x.globalAlpha = 0.7;
  x.fillStyle = h;
  x.fillRect(0, 0, 128, 512);
  return c;
})();

let pitchC = null,
  pitchMeta = null;
/* ---------- the crowd: tiered stands and a haunted audience, drawn in code ----------
   One strip of stands is drawn for a handful of animation frames, then tiled and swapped as the match runs. */
const CROWD = { frames: [], hframes: [], R: 0, w: 640, h: 150, people: null, N: 6, human: false };
function crowdRng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function crowdPeople() {
  if (CROWD.people) return CROWD.people;
  const r = crowdRng(404),
    list = [],
    W = CROWD.w;
  for (let tier = 0; tier < 7; tier++) {
    const k = 0.34 + tier * 0.05,
      base = 42 + tier * 14.5,
      gap = 11 * k;
    for (let x = r() * gap; x < W; x += gap * (0.8 + r() * 0.5)) {
      if (r() < 0.06 || x % 160 < 9) continue; // empty seats and the aisles
      const t = r(),
        kind = t < 0.44 ? 'skel' : t < 0.74 ? 'hood' : 'demon';
      list.push({
        x,
        base: base + r() * 1.5,
        k,
        tier,
        kind,
        ph: r() * 6.283,
        cheer: r() < 0.45,
        scarf: r() < 0.2,
        torch: r() < 0.035,
        horn: r() < 0.5 ? 'ram' : 'spike',
        cloak: ['#17141c', '#1d1612', '#141a1e', '#22121a'][(r() * 4) | 0],
        eye: kind === 'demon' ? '#ff4a1a' : kind === 'hood' ? (r() < 0.6 ? '#ffb35a' : null) : null,
      });
    }
  }
  return (CROWD.people = list);
}
function drawStands(T) {
  const W = CROWD.w,
    H = CROWD.h;
  // roof and its lights
  gx.fillStyle = '#07080b';
  gx.fillRect(0, 0, W, 26);
  gx.fillStyle = '#121419';
  gx.fillRect(0, 22, W, 6);
  for (let x = 20; x < W; x += 80) {
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    gx.globalAlpha = 0.55;
    gx.drawImage(LAMP, x - 12, 14, 24, 24);
    gx.restore();
    gx.fillStyle = '#ffe8c4';
    gx.fillRect(x - 3, 22, 6, 2.2);
  }
  // terraces, back to front
  for (let tier = 0; tier < 7; tier++) {
    const y0 = 30 + tier * 14.5,
      y1 = y0 + 14.5;
    const g = gx.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, '#1d1f26');
    g.addColorStop(0.25, '#121318');
    g.addColorStop(1, '#0b0c10');
    gx.fillStyle = g;
    gx.fillRect(0, y0, W, y1 - y0);
    gx.fillStyle = 'rgba(120,128,150,.18)';
    gx.fillRect(0, y0, W, 0.8);
  }
  for (let x = 0; x < W; x += 160) {
    // aisle stairs
    gx.fillStyle = '#191a20';
    gx.fillRect(x, 30, 9, H - 30);
    for (let y = 33; y < H; y += 5) {
      gx.fillStyle = 'rgba(140,140,160,.12)';
      gx.fillRect(x, y, 9, 0.6);
    }
  }
}
const SKINS = ['#f2cba8', '#e0aa82', '#c68a5f', '#a06a44', '#7a4c2e', '#5a3620'],
  HAIRS = ['#1a1210', '#2e1d14', '#4a2c18', '#7a5228', '#b9905a', '#111'];
const SHIRTS = [
  '#e8ddcb',
  '#e8ddcb',
  '#c23b2a',
  '#2f6fb3',
  '#e0b23a',
  '#3c8c4a',
  '#7a4bb0',
  '#d96a2b',
  '#f2f2f2',
  '#1f2a44',
];
function drawPerson(p, f) {
  // after the Red Card: the same fans, alive again
  const k = p.k,
    phase = (f / CROWD.N) * 6.283 + p.ph,
    bob = Math.sin(phase) * 1.6 * k,
    up = p.cheer || Math.sin(phase + 1) > 0.2;
  const x = p.x,
    y = p.base - bob,
    W = CROWD.w,
    h = Math.floor(p.ph * 9973);
  const skin = SKINS[h % SKINS.length],
    hair = HAIRS[(h >> 3) % HAIRS.length],
    shirt = SHIRTS[(h >> 5) % SHIRTS.length],
    cap = (h >> 7) % 7 === 0,
    long = (h >> 9) % 3 === 0;
  for (const ox of [0, -W, W]) {
    const cx = x + ox;
    if (cx < -14 || cx > W + 14) continue;
    gx.save();
    gx.translate(cx, y);
    gx.scale(k, k);
    gx.fillStyle = shirt;
    gx.beginPath();
    gx.moveTo(-7, 0);
    gx.quadraticCurveTo(-7, -9, -4, -10);
    gx.lineTo(4, -10);
    gx.quadraticCurveTo(7, -9, 7, 0);
    gx.closePath();
    gx.fill();
    gx.fillStyle = 'rgba(0,0,0,.18)';
    gx.fillRect(-7, -4, 14, 4);
    const sw = Math.sin(phase * 2) * 2.4;
    gx.lineCap = 'round';
    if (up) {
      gx.strokeStyle = skin;
      gx.lineWidth = 2;
      gx.beginPath();
      gx.moveTo(-5, -9);
      gx.lineTo(-8 + sw, -21);
      gx.moveTo(5, -9);
      gx.lineTo(8 - sw, -21);
      gx.stroke();
      gx.strokeStyle = shirt;
      gx.lineWidth = 2.6;
      gx.beginPath();
      gx.moveTo(-5, -9);
      gx.lineTo(-6, -12);
      gx.moveTo(5, -9);
      gx.lineTo(6, -12);
      gx.stroke();
    }
    if (p.scarf) {
      gx.lineWidth = 2.4;
      gx.lineCap = 'butt';
      const segs = up
        ? [
            [-8 + sw, -21],
            [8 - sw, -21],
          ]
        : [
            [-5, -10],
            [5, -10],
          ];
      for (let i = 0; i < 4; i++) {
        const a = i / 4,
          b = (i + 1) / 4;
        gx.strokeStyle = i % 2 ? '#b3170f' : '#efe6d4';
        gx.beginPath();
        gx.moveTo(segs[0][0] + (segs[1][0] - segs[0][0]) * a, segs[0][1] + Math.sin(phase * 3 + i) * (up ? 1 : 0));
        gx.lineTo(segs[0][0] + (segs[1][0] - segs[0][0]) * b, segs[0][1] + Math.sin(phase * 3 + i + 1) * (up ? 1 : 0));
        gx.stroke();
      }
    }
    if (long) {
      gx.fillStyle = hair;
      gx.beginPath();
      gx.ellipse(0, -13, 5, 6.2, 0, 0, 6.283);
      gx.fill();
    }
    gx.fillStyle = skin;
    gx.beginPath();
    gx.ellipse(0, -14.5, 4, 4.5, 0, 0, 6.283);
    gx.fill();
    gx.fillStyle = 'rgba(255,255,255,.18)';
    gx.beginPath();
    gx.ellipse(-1.2, -16, 1.8, 1.4, 0, 0, 6.283);
    gx.fill();
    if (cap) {
      gx.fillStyle = SHIRTS[(h >> 11) % SHIRTS.length];
      gx.beginPath();
      gx.ellipse(0, -17.6, 4.4, 2.6, 0, Math.PI, 0);
      gx.fill();
      gx.fillRect(-1, -17.6, 6, 1.2);
    } else {
      gx.fillStyle = hair;
      gx.beginPath();
      gx.ellipse(0, -17.4, 4.3, 2.4, 0, Math.PI * 0.95, Math.PI * 2.05);
      gx.fill();
    }
    gx.fillStyle = '#20140f';
    gx.beginPath();
    gx.arc(-1.5, -14.6, 0.55, 0, 6.283);
    gx.arc(1.5, -14.6, 0.55, 0, 6.283);
    gx.fill();
    if (up) {
      gx.fillStyle = '#5a1e18';
      gx.beginPath();
      gx.ellipse(0, -12.2, 1.1, 0.9 + Math.abs(Math.sin(phase * 2)) * 0.5, 0, 0, 6.283);
      gx.fill();
    }
    if (p.torch) {
      // a flag on a stick, where the torches were
      gx.strokeStyle = '#5a4a3a';
      gx.lineWidth = 0.9;
      gx.beginPath();
      gx.moveTo(6, -8);
      gx.lineTo(9, -27);
      gx.stroke();
      gx.fillStyle = SHIRTS[(h >> 13) % SHIRTS.length];
      gx.beginPath();
      gx.moveTo(9, -27);
      gx.quadraticCurveTo(14, -26 + Math.sin(phase * 4) * 1.5, 18, -25);
      gx.lineTo(18, -20);
      gx.quadraticCurveTo(14, -21 + Math.sin(phase * 4 + 1) * 1.5, 9, -21);
      gx.closePath();
      gx.fill();
    }
    gx.restore();
  }
}
function drawFan(p, f, T) {
  if (CROWD.human) {
    drawPerson(p, f);
    return;
  }
  const k = p.k,
    phase = (f / CROWD.N) * 6.283 + p.ph,
    bob = Math.sin(phase) * 1.4 * k,
    up = p.cheer && Math.sin(phase) > 0;
  const x = p.x,
    y = p.base - bob,
    W = CROWD.w;
  for (const ox of [0, -W, W]) {
    const cx = x + ox;
    if (cx < -14 || cx > W + 14) continue;
    gx.save();
    gx.translate(cx, y);
    gx.scale(k, k);
    // body and shoulders
    gx.fillStyle = p.cloak;
    gx.beginPath();
    gx.moveTo(-7, 0);
    gx.quadraticCurveTo(-7, -9, -4, -10);
    gx.lineTo(4, -10);
    gx.quadraticCurveTo(7, -9, 7, 0);
    gx.closePath();
    gx.fill();
    if (p.kind === 'skel') {
      gx.strokeStyle = 'rgba(210,200,180,.35)';
      gx.lineWidth = 0.7;
      for (let i = 0; i < 3; i++) {
        gx.beginPath();
        gx.moveTo(-3, -8 + i * 2.4);
        gx.lineTo(3, -8 + i * 2.4);
        gx.stroke();
      }
    }
    // arms: up and waving when they cheer
    const armC = p.kind === 'skel' ? '#cfc3ab' : p.cloak,
      sw = Math.sin(phase * 2) * 2;
    gx.strokeStyle = armC;
    gx.lineCap = 'round';
    gx.lineWidth = p.kind === 'skel' ? 1.2 : 2.2;
    if (up) {
      gx.beginPath();
      gx.moveTo(-5, -9);
      gx.lineTo(-8 + sw, -20);
      gx.moveTo(5, -9);
      gx.lineTo(8 - sw, -20);
      gx.stroke();
    }
    // scarf: held up between the hands when cheering, round the neck otherwise
    if (p.scarf) {
      gx.lineWidth = 2.4;
      gx.lineCap = 'butt';
      const segs = up
        ? [
            [-8 + sw, -20],
            [8 - sw, -20],
          ]
        : [
            [-5, -10],
            [5, -10],
          ];
      for (let i = 0; i < 4; i++) {
        const a = i / 4,
          b = (i + 1) / 4;
        gx.strokeStyle = i % 2 ? '#1a0b0b' : '#b3170f';
        gx.beginPath();
        gx.moveTo(segs[0][0] + (segs[1][0] - segs[0][0]) * a, segs[0][1] + Math.sin(phase * 3 + i) * (up ? 1 : 0));
        gx.lineTo(segs[0][0] + (segs[1][0] - segs[0][0]) * b, segs[0][1] + Math.sin(phase * 3 + i + 1) * (up ? 1 : 0));
        gx.stroke();
      }
    }
    // the head
    if (p.kind === 'skel') {
      gx.fillStyle = '#bdb19a';
      gx.beginPath();
      gx.ellipse(0, -14.5, 4.2, 4.6, 0, 0, 6.283);
      gx.fill();
      gx.fillStyle = '#c7b99f';
      gx.fillRect(-2.4, -11.5, 4.8, 2.4);
      gx.fillStyle = '#120c0a';
      gx.beginPath();
      gx.arc(-1.6, -15, 1.1, 0, 6.283);
      gx.arc(1.6, -15, 1.1, 0, 6.283);
      gx.fill();
      gx.fillStyle = 'rgba(255,240,220,.35)';
      gx.beginPath();
      gx.ellipse(-0.8, -17.8, 2.2, 1, 0, 0, 6.283);
      gx.fill(); // floodlight on the crown
    } else if (p.kind === 'hood') {
      gx.fillStyle = '#0d0b10';
      gx.beginPath();
      gx.moveTo(-5, -9);
      gx.quadraticCurveTo(-5.5, -20, 0, -21);
      gx.quadraticCurveTo(5.5, -20, 5, -9);
      gx.closePath();
      gx.fill();
      gx.strokeStyle = 'rgba(120,110,140,.25)';
      gx.lineWidth = 0.6;
      gx.stroke();
    } else {
      gx.fillStyle = '#3a1a12';
      gx.beginPath();
      gx.ellipse(0, -14.5, 4.4, 4.4, 0, 0, 6.283);
      gx.fill();
      gx.strokeStyle = '#d2c2a4';
      gx.lineWidth = 1.3;
      gx.beginPath();
      if (p.horn === 'ram') {
        gx.arc(-4.5, -16, 2.6, Math.PI * 0.1, Math.PI * 1.4);
        gx.moveTo(7.1, -16);
        gx.arc(4.5, -16, 2.6, Math.PI * 1.6, Math.PI * 0.9, true);
      } else {
        gx.moveTo(-3, -18);
        gx.lineTo(-5, -23);
        gx.moveTo(3, -18);
        gx.lineTo(5, -23);
      }
      gx.stroke();
    }
    if (p.eye) {
      gx.save();
      gx.globalCompositeOperation = 'lighter';
      gx.fillStyle = p.eye;
      gx.shadowColor = p.eye;
      gx.shadowBlur = 4 * CROWD.R;
      gx.beginPath();
      gx.arc(-1.6, -15, 0.9, 0, 6.283);
      gx.arc(1.6, -15, 0.9, 0, 6.283);
      gx.fill();
      gx.restore();
    }
    // a torch held high
    if (p.torch) {
      gx.strokeStyle = '#3a2614';
      gx.lineWidth = 1.4;
      gx.beginPath();
      gx.moveTo(6, -8);
      gx.lineTo(9, -24);
      gx.stroke();
      const fh = 9 + Math.sin(phase * 3) * 2.5;
      gx.save();
      gx.globalCompositeOperation = 'lighter';
      gx.drawImage(FLAME, 9 - 3.5, -24 - fh, 7, fh + 2);
      gx.globalAlpha = 0.5;
      gx.drawImage(EMBER_GLOW, 9 - 14, -30 - 10, 28, 24);
      gx.restore();
    }
    gx.restore();
  }
}
function bakeCrowdFrame(f, human) {
  const R = CROWD.R,
    c = document.createElement('canvas');
  c.width = Math.ceil(CROWD.w * R);
  c.height = Math.ceil(CROWD.h * R);
  const ctx = c.getContext('2d');
  ctx.scale(R, R);
  const g0 = gx;
  gx = ctx;
  CROWD.human = !!human;
  try {
    drawStands(0);
    const people = crowdPeople();
    for (let tier = 0; tier < 7; tier++) {
      gx.fillStyle = human ? 'rgba(6,8,13,.06)' : 'rgba(6,8,13,.2)';
      gx.fillRect(0, 26, CROWD.w, CROWD.h); // each row back sinks further into the dark
      people.forEach((p) => {
        if (p.tier === tier) drawFan(p, f, 0);
      });
    }
    gx.fillStyle = human ? 'rgba(4,5,9,.03)' : 'rgba(4,5,9,.22)';
    gx.fillRect(0, 0, CROWD.w, CROWD.h);
    // the front wall with its railing
    gx.fillStyle = '#0a0b0e';
    gx.fillRect(0, CROWD.h - 12, CROWD.w, 12);
    gx.strokeStyle = 'rgba(170,170,190,.35)';
    gx.lineWidth = 0.8;
    gx.beginPath();
    gx.moveTo(0, CROWD.h - 16);
    gx.lineTo(CROWD.w, CROWD.h - 16);
    gx.stroke();
    for (let x = 4; x < CROWD.w; x += 22) {
      gx.beginPath();
      gx.moveTo(x, CROWD.h - 16);
      gx.lineTo(x, CROWD.h - 12);
      gx.stroke();
    }
    // a soft fade into the night sky at the top
    gx.globalCompositeOperation = 'destination-in';
    const fade = gx.createLinearGradient(0, 0, 0, 30);
    fade.addColorStop(0, 'rgba(0,0,0,.35)');
    fade.addColorStop(1, 'rgba(0,0,0,1)');
    gx.fillStyle = fade;
    gx.fillRect(0, 0, CROWD.w, CROWD.h);
  } finally {
    gx = g0;
    CROWD.human = false;
  }
  (human ? CROWD.hframes : CROWD.frames)[f] = c;
}
function queueHumans() {
  if (CROWD.hframes.length === CROWD.N || CROWD.hQueued) return;
  CROWD.hQueued = true;
  CROWD.hframes = [];
  for (let f = 0; f < CROWD.N; f++)
    SPR.q.push(() => {
      bakeCrowdFrame(f, true);
      if (f === CROWD.N - 1) CROWD.hQueued = false;
    });
}
const humansReady = () => CROWD.hframes.length === CROWD.N && CROWD.hframes.every(Boolean);
function queueCrowd() {
  const R = Math.min(3, Math.max(1.2, V.s * V.dpr));
  if (CROWD.frames.length === CROWD.N && Math.abs(R - CROWD.R) < 0.3) return;
  CROWD.R = R;
  CROWD.frames = [];
  CROWD.hframes = [];
  CROWD.hQueued = false;
  for (let f = 0; f < CROWD.N; f++) SPR.q.unshift(() => bakeCrowdFrame(f));
  if (G && (G.F || G.restored)) queueHumans();
}

function bakePitch() {
  const yBot = (V.h - V.offY) / V.s + 2,
    y0 = TOP - 22,
    hU = yBot - y0,
    wU = 1420,
    R = Math.min(V.s * V.dpr, 4.2, 8000 / wU);
  const c = document.createElement('canvas');
  c.width = Math.ceil(wU * R);
  c.height = Math.ceil(hU * R);
  const ctx = c.getContext('2d');
  ctx.scale(R, R);
  ctx.translate(260, -y0);
  const g0 = gx,
    vw0 = V.vw;
  gx = ctx;
  V.vw = 5000;
  try {
    drawPitch(0, yBot, true);
    drawBoards();
  } finally {
    gx = g0;
    V.vw = vw0;
  }
  pitchC = c;
  pitchMeta = { y0, hU, wU };
}
function turfDetail() {
  const y1 = sy(0),
    y2 = sy(PITCH.wid);
  [
    [0, 280, 120],
    [890, 280, 90],
    [975, 280, 70],
    [500, 280, 60],
    [120, 280, 50],
  ].forEach(([x, y, r]) => {
    // worn, scorched patches
    const g = gx.createRadialGradient(x, sy(y), 0, x, sy(y), r);
    g.addColorStop(0, 'rgba(48,36,24,.42)');
    g.addColorStop(1, 'rgba(48,36,24,0)');
    gx.fillStyle = g;
    gx.beginPath();
    gx.ellipse(x, sy(y), r, r * DEPTH * 1.2, 0, 0, 6.283);
    gx.fill();
  });
  for (let i = 0; i < 9000; i++) {
    // blades and grit
    const x = rnd(-260, 1160),
      y = rnd(y1, y2),
      l = Math.random() < 0.5;
    gx.fillStyle = l ? 'rgba(120,150,90,.07)' : 'rgba(0,0,0,.12)';
    gx.fillRect(x, y, rnd(0.6, 1.6), rnd(0.4, 1));
  }
  for (let x = -260; x < 1160; x += 70) {
    // mown stripes with soft edges
    const g = gx.createLinearGradient(x, 0, x + 70, 0);
    const on = ((x + 260) / 70) % 2 === 0;
    g.addColorStop(0, on ? 'rgba(255,255,230,.02)' : 'rgba(0,0,0,.05)');
    g.addColorStop(0.5, on ? 'rgba(255,255,230,.045)' : 'rgba(0,0,0,.08)');
    g.addColorStop(1, on ? 'rgba(255,255,230,.02)' : 'rgba(0,0,0,.05)');
    gx.fillStyle = g;
    gx.fillRect(x, y1, 70, y2 - y1);
  }
  gx.shadowColor = 'rgba(240,230,210,.45)';
  gx.shadowBlur = 4;
}
function drawBoards() {
  gx.font = `700 6px ${MONO}`;
  gx.textAlign = 'center';
  gx.textBaseline = 'middle';
  for (let i = -3; i < 11; i++) {
    const bx = i * 110,
      b = boards[(i + 30) % boards.length];
    const g = gx.createLinearGradient(0, TOP - 18, 0, TOP - 6);
    g.addColorStop(0, '#1a1410');
    g.addColorStop(1, '#0b0908');
    gx.fillStyle = g;
    gx.fillRect(bx + 3, TOP - 18, 104, 12);
    gx.strokeStyle = '#4a2e1a';
    gx.lineWidth = 0.8;
    gx.strokeRect(bx + 3.4, TOP - 17.6, 103.2, 11.2);
    gx.shadowColor = i % 2 ? '#ff3a20' : '#ff9a50';
    gx.shadowBlur = 3;
    gx.fillStyle = i % 2 ? 'rgba(255,100,70,.85)' : 'rgba(245,180,125,.9)';
    gx.fillText(b.toUpperCase(), bx + 55, TOP - 11.6);
    gx.shadowBlur = 0;
  }
  gx.textBaseline = 'alphabetic';
}
function drawCracks(cam) {
  gx.save();
  gx.globalCompositeOperation = 'lighter';
  cracks2.forEach((c) => {
    const cx = c.x - cam;
    if (cx < -80 || cx > V.vw + 80) return;
    gx.globalAlpha = 0.38 + Math.sin(G.anim * 3 + c.x) * 0.1;
    gx.drawImage(EMBER_GLOW, cx - c.w * 0.6, sy(c.y) - c.w * 0.14, c.w * 1.2, c.w * 0.28);
  });
  gx.restore();
}
function drawBeams(cam, yTop) {
  const fade = 1 - (G.dark || 0);
  if (fade <= 0.05) return;
  gx.save();
  gx.globalCompositeOperation = 'lighter';
  [
    [0.14, 0.32],
    [0.86, -0.32],
    [0.5, 0],
  ].forEach(([fx, ang], i) => {
    const x = V.vw * fx - cam * 0.04,
      top = yTop,
      h = sy(PITCH.wid) - top + 30,
      w = h * 0.5;
    gx.globalAlpha =
      (i === 2 ? 0.05 : 0.1) * fade * (0.9 + Math.sin(G.anim * (7 + i * 3)) * 0.05 + (Math.random() < 0.01 ? -0.4 : 0));
    gx.save();
    gx.translate(x, top);
    gx.rotate(ang);
    gx.drawImage(BEAM, -w / 2, 0, w, h);
    gx.restore();
    const land = x - Math.sin(ang) * h * 0.9; // the beam's wet reflection on the turf
    gx.globalAlpha = 0.07 * fade;
    gx.drawImage(LAMP, land - 50, sy(PITCH.wid * 0.55), 100, 130);
    gx.globalAlpha = 0.6 * fade;
    gx.drawImage(LAMP, x - 16, top - 4, 32, 32);
  });
  gx.restore();
}

function drawFlag(x, y, i, T) {
  gx.strokeStyle = '#0d0b0a';
  gx.lineWidth = 1.2;
  gx.beginPath();
  gx.moveTo(x, y - 2);
  gx.lineTo(x, y + 34);
  gx.stroke();
  gx.fillStyle = i % 2 ? '#7a1010' : '#1d1416';
  gx.beginPath();
  for (let k = 0; k <= 6; k++) {
    const px = x + k * 3.2,
      py = y + Math.sin(T * 5 + k * 0.9 + i) * 1.8 * (k / 6);
    k ? gx.lineTo(px, py) : gx.moveTo(px, py);
  }
  for (let k = 6; k >= 0; k--) {
    const px = x + k * 3.2,
      py = y + 10 + Math.sin(T * 5 + k * 0.9 + i + 0.4) * 1.8 * (k / 6);
    gx.lineTo(px, py);
  }
  gx.closePath();
  gx.fill();
  gx.strokeStyle = i % 2 ? 'rgba(255,120,60,.5)' : 'rgba(239,171,117,.35)';
  gx.lineWidth = 0.6;
  gx.stroke();
}
function drawFog(cam, front) {
  if (lowFx) return;
  const T = G.anim,
    vw = V.vw;
  gx.save();
  gx.globalCompositeOperation = 'screen';
  if (front) {
    repeat(760, cam * 1.2 - T * 18, -200, vw + 200, (x) =>
      [0, 260, 520].forEach((o, i) => {
        gx.globalAlpha = 0.38;
        gx.drawImage(FOG, x + o - 160, sy(PITCH.wid) - 30 + i * 6, 320, 90);
      }),
    );
  } else {
    repeat(900, cam * 0.85 - T * 10, -220, vw + 220, (x) =>
      [0, 300, 600].forEach((o, i) => {
        gx.globalAlpha = 0.3;
        gx.drawImage(FOG, x + o - 180, sy(120 + i * 110) - 40, 360, 80);
      }),
    );
  }
  gx.restore();
}
function thunderNear() {
  setTimeout(() => thunder(0.55), rnd(250, 900));
}

function drawHero() {
  const P = G.p,
    spd = Math.hypot(P.vx, P.vy);
  const pose = { x: 0, y: 0, onGround: true, slide: false, dead: P.dead, phase: P.phase, idle: !P.dead && spd < 18 };
  pose.evo = P.evo;
  if (G.heroEvo > 0) {
    // the aura's glow on the turf
    const k = kz(P.y),
      x = P.x - G.cam,
      y = sy(P.y),
      r = 34 * k * (1 + G.heroEvo * 0.4);
    gx.save();
    gx.globalCompositeOperation = 'screen';
    gx.globalAlpha = 0.4 * G.heroEvo;
    gx.drawImage(PURPLE_GLOW, x - r, y - r * 0.4, r * 2, r * 0.8);
    gx.restore();
  }
  atWorld(P.x, P.y, 0.68 * (1 + 0.14 * G.heroEvo), P.face, () => {
    if (G.lift) gx.translate(0, -G.lift * 16);
    if (G.hollow > 0) gx.globalAlpha = 1 - G.hollow * 0.55;
    const set = SPR.hero[pose.evo ? 'evo' : 'n'];
    let f = null;
    if (set) {
      if (pose.dead) f = set.dead;
      else if (pose.idle) f = set.idle[Math.floor(((G.anim * 2.2) / 6.283) * HERO_IDLE) % HERO_IDLE];
      else f = set.run[Math.floor(((((P.phase % 6.283) + 6.283) % 6.283) / 6.283) * HERO_RUN) % HERO_RUN];
    }
    if (f) stamp(f);
    else drawPlayer(pose, 0);
  });
}
function drawDemon(d) {
  if (d.gone) return;
  const running = d.state === 'chase' || Math.hypot(d.vx, d.vy) > 40;
  const evo = G.demonEvo,
    pulse = evo ? 1 + Math.sin(G.anim * 7 + d.hx) * 0.03 * evo : 1;
  if (evo > 0) {
    // hellfire around the evolved
    const k = kz(d.y),
      x = d.x - G.cam,
      y = sy(d.y) - 22 * k * (1 + evo * 0.3),
      r = 30 * k * (1 + evo * 0.5);
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    gx.globalAlpha = 0.5 * evo;
    gx.drawImage(RED_GLOW, x - r, y - r, r * 2, r * 2);
    gx.restore();
  }
  if (evo > 0.5) wearDemon(DEMON_EVOLVED);
  const dying = G.dying || 0;
  if (dying) gx.globalAlpha = 1 - dying * 0.7;
  if (d.eat) gx.globalAlpha = 1 - d.eat * 0.5;
  atWorld(d.x, d.y, 0.66 * (1 + 0.3 * evo) * pulse * (1 - (d.eat || 0) * 0.8), d.face, () => {
    if (dying) {
      gx.translate(0, dying * 10);
      gx.rotate(Math.sin(G.anim * 18 + d.hx) * 0.12 * dying);
    }
    if (G.writhe) {
      gx.rotate(Math.sin(G.anim * 11 + d.hx) * 0.09 * G.writhe);
      gx.translate(0, -Math.abs(Math.sin(G.anim * 5.5 + d.hy)) * 5 * G.writhe);
    }
    const key = (evo > 0.5 ? 'evo' : 'n') + d.head;
    if (d.state === 'lunge') {
      const fr = SPR.tack[key],
        per = 6.283 / 9,
        f = fr && fr[Math.floor(((d.t % per) / per) * TACK_N) % TACK_N];
      if (f) stamp(f);
      else {
        if (evo > 0.5) spines();
        drawTackler({ x: -36, w: 72, t: d.t, head: d.head }, 0);
      }
    } else {
      const tt = d.t * (running ? 2.2 : 1),
        per = Math.PI / 2,
        fr = SPR.demon[key],
        f = fr && fr[Math.floor(((tt % per) / per) * DEMON_N) % DEMON_N];
      if (f) stamp(f);
      else {
        if (evo > 0.5) spines();
        drawCroucher({ x: -21, w: 42, t: tt, head: d.head }, 0);
      }
    }
    if (d.state === 'windup') {
      // the tell: a flash of warning before the tackle
      gx.save();
      gx.scale(d.face, 1);
      gx.font = 'italic 700 24px Georgia,serif';
      gx.textAlign = 'center';
      gx.shadowColor = '#ff5a2a';
      gx.shadowBlur = 12 * V.dpr;
      gx.fillStyle = '#ffd39a';
      gx.fillText('!', 0, -82);
      gx.restore();
    }
  });
  if (evo > 0.5) wearDemon(DEMON_KIT);
  gx.globalAlpha = 1;
}
function drawKeeper() {
  const K = G.keeper;
  if (K.gone) return;
  if (G.demonEvo > 0.5) wearDemon(DEMON_EVOLVED);
  if (G.demonEvo > 0) {
    // the keeper burns too
    const k = kz(K.y),
      x = K.x - G.cam,
      y = sy(K.y) - 30 * k,
      r = 40 * k * (1 + G.demonEvo * 0.5);
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    gx.globalAlpha = 0.4 * G.demonEvo;
    gx.drawImage(RED_GLOW, x - r, y - r, r * 2, r * 2);
    gx.restore();
  }
  atWorld(K.x, K.y, 0.86 * (1 + 0.35 * G.demonEvo) * (1 - (K.eat || 0) * 0.8), 1, () => {
    if (K.dive > 0) {
      gx.translate(0, -K.dive * 12);
      gx.rotate(K.dir * K.dive * 1.15);
    }
    if (G.writhe) gx.rotate(Math.sin(G.anim * 9) * 0.08 * G.writhe);
    const tt = G.anim * 1.4,
      per = Math.PI / 2,
      fr = SPR.demon[(G.demonEvo > 0.5 ? 'evo' : 'n') + 'antler'],
      f = fr && fr[Math.floor(((tt % per) / per) * DEMON_N) % DEMON_N];
    if (f) stamp(f);
    else drawCroucher({ x: -21, w: 42, t: tt, head: 'antler' }, 0);
  });
  if (G.demonEvo > 0.5) wearDemon(DEMON_KIT);
}
function drawTheBall() {
  const B = G.ball,
    sc = 0.7 * kz(B.y);
  if (G.trail && G.trail.length > 1) {
    // a hot streak behind a struck ball
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    G.trail.forEach((q, i) => {
      const a = (i + 1) / G.trail.length,
        k = 0.7 * kz(q.y),
        r = 4.5 * k * a;
      gx.globalAlpha = 0.45 * a;
      gx.drawImage(
        G.p.evo ? PURPLE_GLOW : EMBER_GLOW,
        q.x - G.cam - r * 2,
        sy(q.y) - q.z * 0.9 - 7 * k - r * 2,
        r * 4,
        r * 4,
      );
    });
    gx.restore();
  }
  gx.save();
  gx.translate(B.x - G.cam, sy(B.y) - B.z * 0.9 - 7 * sc);
  gx.scale(sc, sc);
  drawBall(0, 0, B.rot);
  gx.restore();
}
function drawThumbs() {
  gx.setTransform(V.dpr, 0, 0, V.dpr, 0, 0);
  const st = G.stick,
    cx = st.on ? st.ox : 78,
    cy = st.on ? st.oy : V.ctrlY;
  gx.globalAlpha = V.overlay ? 0.75 : 1;
  gx.fillStyle = 'rgba(8,9,11,.35)';
  gx.beginPath();
  gx.arc(cx, cy, 50, 0, 6.283);
  gx.fill();
  gx.strokeStyle = 'rgba(240,220,192,.4)';
  gx.lineWidth = 1.5;
  gx.beginPath();
  gx.arc(cx, cy, 50, 0, 6.283);
  gx.stroke();
  gx.fillStyle = 'rgba(240,220,192,.3)';
  gx.beginPath();
  gx.arc(cx + st.x * 46, cy + st.y * 46, 20, 0, 6.283);
  gx.fill();
  const bx = V.w - 82,
    by = V.ctrlY,
    c = G.p.charging ? Math.min(1, G.p.charge) : 0;
  gx.fillStyle = G.p.charging ? 'rgba(239,171,117,.4)' : 'rgba(240,220,192,.16)';
  gx.beginPath();
  gx.arc(bx, by, 46, 0, 6.283);
  gx.fill();
  if (c) {
    gx.strokeStyle = G.p.charge > 1 ? '#ff4630' : '#ffb35a';
    gx.lineWidth = 4;
    gx.beginPath();
    gx.arc(bx, by, 44, -Math.PI / 2, -Math.PI / 2 + c * 6.283);
    gx.stroke();
  }
  gx.fillStyle = 'rgba(245,239,229,.85)';
  gx.font = `700 11px ${MONO}`;
  gx.textAlign = 'center';
  gx.textBaseline = 'middle';
  gx.fillText('SHOOT', bx, by);
  gx.textBaseline = 'alphabetic';
  gx.globalAlpha = 1;
}

/* ---------- 7–4: the Red Card. He eats Demon FC and you fight him bare-handed, side-on, in silhouette ---------- */
const AW = 620,
  GRAV = 1500,
  BOSS_HP = 540,
  POISE = 48;
const ANG = ['lean', 'head', 'fu', 'ff', 'bu', 'bf', 'ft', 'fs', 'bt', 'bs', 'sa'];
const RIG_P = {
  TH: 25,
  SH: 25,
  TOR: 36,
  NK: 5,
  HR: 8.5,
  UA: 20,
  FA: 19,
  w: { th: [12, 8], sh: [8, 5], tor: [13, 21], ua: [8, 6], fa: [6, 5] },
  hw: 13,
  ht: 100,
};
const RIG_B = {
  TH: 40,
  SH: 40,
  TOR: 58,
  NK: 7,
  HR: 12,
  UA: 33,
  FA: 31,
  w: { th: [22, 14], sh: [15, 9], tor: [26, 46], ua: [16, 11], fa: [12, 9] },
  SW: 150,
  hw: 30,
  ht: 165,
};
const pose = (base, o) => Object.assign({}, base, o);
// angles in degrees: limbs measured from straight down, torso from straight up, positive = towards the way he faces
const PS = { hip: 3, lean: 8, head: -4, fu: 40, ff: 160, bu: 22, bf: 150, ft: 24, fs: 8, bt: -24, bs: -14, sa: 0 };
const PP = {
  jab: pose(PS, { lean: 16, fu: 88, ff: 90 }),
  cross: pose(PS, { lean: 24, fu: 30, ff: 165, bu: 88, bf: 90, bt: -36, bs: -20 }),
  up0: pose(PS, { hip: 10, lean: 22, fu: 15, ff: 100 }),
  up1: pose(PS, { hip: -2, lean: -6, head: -15, fu: 150, ff: 176, bu: 20, bf: 140 }),
  k0: pose(PS, { lean: -4, ft: 72, fs: -12, bt: -12, bs: -8 }),
  k1: pose(PS, { lean: -16, ft: 88, fs: 92, bt: -10, bs: -6, fu: 50, ff: 150, bu: -10, bf: 40 }),
  r0: pose(PS, { lean: -8, ft: 82, fs: 0, bt: -8, bs: -6 }),
  r1: pose(PS, { lean: -32, head: 10, ft: 108, fs: 112, bt: -6, bs: -4, fu: -30, ff: 10, bu: -60, bf: -40 }),
  jump: pose(PS, { hip: 0, lean: 4, ft: 72, fs: -15, bt: 30, bs: -40 }),
  akick: pose(PS, { lean: -14, ft: 82, fs: 86, bt: 10, bs: -60, fu: 60, ff: 150 }),
  apunch: pose(PS, { hip: 0, lean: 10, ft: 70, fs: -15, bt: 30, bs: -40, fu: 82, ff: 86 }),
  block: pose(PS, { hip: 6, lean: 2, head: 10, fu: 75, ff: 176, bu: 62, bf: 172 }),
  hurt: pose(PS, { lean: -22, head: -22, fu: 10, ff: -10, bu: -30, bf: -20, ft: 30, bt: -30 }),
  down: pose(PS, {
    fix: 1,
    hipY: -7,
    lean: -88,
    head: -10,
    fu: -95,
    ff: -100,
    bu: -80,
    bf: -96,
    ft: 86,
    fs: 92,
    bt: 76,
    bs: 98,
  }),
  getup: pose(PS, {
    fix: 1,
    hipY: -24,
    lean: -10,
    head: 10,
    fu: 20,
    ff: 40,
    bu: -10,
    bf: 0,
    ft: 70,
    fs: 0,
    bt: 0,
    bs: -88,
  }),
  stand: pose(PS, { fix: 1, hipY: -47 }),
  win: pose(PS, { lean: -6, head: -20, fu: 170, ff: 176, bu: 150, bf: 162 }),
  sp0: pose(PS, { hip: 8, lean: 30, fu: 0, ff: 40, bu: -40, bf: 0, ft: 40, fs: 0, bt: -50, bs: -30 }),
  sp1: pose(PS, { hip: 4, lean: 34, fu: 90, ff: 90, bu: -60, bf: -60, ft: 50, fs: 30, bt: -55, bs: -40 }),
  roll: pose(PS, {
    hip: 22,
    lean: 64,
    head: 30,
    fu: 120,
    ff: 165,
    bu: 100,
    bf: 150,
    ft: 105,
    fs: -30,
    bt: 70,
    bs: -70,
  }),
};
const RIG_PA = Object.assign({}, RIG_P, { SW: 84 });
const PSA = pose(PS, { fu: 30, ff: 72, sa: 58, bu: 38, bf: 150 });
const PA = {
  a0: pose(PSA, { lean: -10, fu: -120, ff: -150, sa: -100, bu: 30, bf: 120 }),
  a1: pose(PSA, { lean: 24, fu: 80, ff: 90, sa: 95, bt: -34, bs: -18 }),
  b0: pose(PSA, { hip: 8, lean: 14, fu: 40, ff: 20, sa: 20 }),
  b1: pose(PSA, { lean: -8, fu: 150, ff: 165, sa: 160 }),
  c0: pose(PSA, { lean: -16, fu: 175, ff: 178, sa: -170, bu: 160, bf: 175 }),
  c1: pose(PSA, { hip: 10, lean: 34, fu: 70, ff: 50, sa: 35, bu: 60, bf: 45, ft: 40, bt: -40 }),
  raise: pose(PSA, { lean: -10, head: -25, fu: 176, ff: 179, sa: 180, bu: 150, bf: 165 }),
  throw: pose(PSA, { hip: 6, lean: 30, fu: 85, ff: 85, sa: 88, bu: -40, bf: -20, ft: 40, bt: -45 }),
  block: pose(PP.block, { sa: 125 }),
};
const BS = { hip: 4, lean: 8, head: 0, fu: 30, ff: 70, sa: 75, bu: 15, bf: 40, ft: 20, fs: 8, bt: -22, bs: -12 };
const BP = {
  sl0: pose(BS, { lean: -12, fu: -115, ff: -150, sa: -125, bu: 50, bf: 80 }),
  sl1: pose(BS, { lean: 30, hip: 10, fu: 62, ff: 62, sa: 74, bu: -30, bf: -10, ft: 36, bt: -34 }),
  sl2: pose(BS, { lean: 26, fu: 60, ff: 30, sa: 20, bu: -40, bf: -20, ft: 32, bt: -30 }),
  rs0: pose(BS, { hip: 12, lean: 20, fu: 40, ff: 20, sa: 15 }),
  rs1: pose(BS, { lean: -10, fu: 160, ff: 170, sa: 165, bu: -30, bf: -20 }),
  sm0: pose(BS, { lean: -16, fu: 175, ff: 178, sa: -170, bu: 160, bf: 175 }),
  sm1: pose(BS, { hip: 18, lean: 38, fu: 70, ff: 50, sa: 30, bu: 60, bf: 45, ft: 40, bt: -40 }),
  ca0: pose(BS, { lean: -8, bu: 160, bf: 176, fu: 20, ff: 40, sa: 50 }),
  ca1: pose(BS, { lean: 16, bu: 88, bf: 90, fu: 20, ff: 40, sa: 50 }),
  da0: pose(BS, { hip: 14, lean: 30, fu: -20, ff: 60, sa: 92 }),
  da1: pose(BS, { hip: 18, lean: 32, fu: 66, ff: 70, sa: 80, ft: 50, bt: -50 }),
  guard: pose(BS, { lean: 0, fu: 60, ff: 125, sa: 176, bu: 70, bf: 120 }),
  stag: pose(BS, { hip: 8, lean: -26, head: -30, fu: 10, ff: 20, sa: 15, bu: -40, bf: -20 }),
  hurt: pose(BS, { lean: -8, head: -16 }),
  roar: pose(BS, { hip: 0, lean: -18, head: -35, fu: 120, ff: 150, sa: 170, bu: 120, bf: 150 }),
  die: pose(BS, { hip: 40, lean: 26, head: 45, ft: 85, fs: 5, bt: 5, bs: -85, fu: 20, ff: 0, sa: 4, bu: 10, bf: 0 }),
};
function angLerp(a, b, u) {
  let d = ((b - a + 540) % 360) - 180;
  return a + d * u;
}
function mixPose(a, b, u) {
  const o = {};
  for (const k in b)
    o[k] =
      typeof b[k] === 'number' && typeof a[k] === 'number'
        ? ANG.includes(k)
          ? angLerp(a[k], b[k], u)
          : a[k] + (b[k] - a[k]) * u
        : b[k];
  if (a.fix || b.fix) {
    // between lying and standing, the hip height is blended by hand
    const ay = a.fix ? a.hipY : -47 + (a.hip || 0),
      by = b.fix ? b.hipY : -47 + (b.hip || 0);
    o.hipY = ay + (by - ay) * u;
    o.fix = b.fix || u < 1 ? 1 : 0;
  }
  return o;
}
const smooth = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
function sampleAct(f) {
  const a = f.act;
  let pt = 0,
    pp = f.from;
  if (!a || !a.keys) return f.pose;
  for (const [kt, kp] of a.keys) {
    if (a.t <= kt) return mixPose(pp, kp, smooth(kt > pt ? (a.t - pt) / (kt - pt) : 1));
    pt = kt;
    pp = kp;
  }
  return pp;
}
function startAct(f, name, def) {
  f.from = Object.assign({}, f.pose);
  f.act = Object.assign({ name, t: 0, hitDone: false }, def);
}

/* forward kinematics: every joint in arena units, ground at y = 0 */
function rig(f, R, P) {
  const fa = f.face,
    rad = (d) => (d * Math.PI) / 180,
    dn = (a) => [Math.sin(rad(a)) * fa, Math.cos(rad(a))];
  const add = (p, d, l) => [p[0] + d[0] * l, p[1] + d[1] * l];
  let H = P.fix ? [f.x, P.hipY - f.z] : [f.x, -f.z - (R.TH + R.SH) + P.hip];
  const K1 = add(H, dn(P.ft), R.TH),
    F1 = add(K1, dn(P.fs), R.SH),
    K2 = add(H, dn(P.bt), R.TH),
    F2 = add(K2, dn(P.bs), R.SH);
  let dy = 0;
  if (!P.fix && f.z <= 0) dy = -Math.max(F1[1], F2[1], K1[1] + 4, K2[1] + 4);
  const sh = (p) => [p[0], p[1] + dy];
  H = sh(H);
  const k1 = sh(K1),
    f1 = sh(F1),
    k2 = sh(K2),
    f2 = sh(F2);
  const lean = rad(P.lean),
    td = [Math.sin(lean) * fa, -Math.cos(lean)];
  const S = add(H, td, R.TOR - 3),
    N = add(H, td, R.TOR + R.NK),
    hl = lean + rad(P.head),
    hd = [Math.sin(hl) * fa, -Math.cos(hl)];
  const C = add(N, hd, R.HR * 0.8);
  const E1 = add(S, dn(P.fu), R.UA),
    W1 = add(E1, dn(P.ff), R.FA),
    E2 = add(S, dn(P.bu), R.UA),
    W2 = add(E2, dn(P.bf), R.FA);
  const o = { H, S, N, C, hd, td, k1, f1, k2, f2, E1, W1, E2, W2, fa, P };
  if (R.SW) {
    o.SD = dn(P.sa);
    o.tip = add(W1, o.SD, R.SW);
    o.grip = W1;
  }
  o.foot1 = add(f1, dn(P.fs + 90), R.TH * 0.32);
  o.foot2 = add(f2, dn(P.bs + 90), R.TH * 0.32);
  return o;
}
function fRim(color, w) {
  gx.strokeStyle = color;
  gx.lineWidth = w;
  gx.stroke();
}
function rigParts(J, R, boss) {
  const W = R.w,
    parts = [];
  const seg = (a, b, w0, w1) =>
    parts.push(() => {
      taper([a, b], w0, w1);
    });
  const dot = (p, r) =>
    parts.push(() => {
      gx.beginPath();
      gx.arc(p[0], p[1], r, 0, 6.283);
    });
  // back limbs first
  seg(J.H, J.k2, W.th[0], W.th[1]);
  dot(J.k2, W.th[1] / 2);
  seg(J.k2, J.f2, W.sh[0], W.sh[1]);
  seg(J.f2, J.foot2, W.sh[1] * 1.1, W.sh[1] * 0.5);
  seg(J.S, J.E2, W.ua[0], W.ua[1]);
  dot(J.E2, W.ua[1] / 2);
  seg(J.E2, J.W2, W.fa[0], W.fa[1]);
  dot(J.W2, W.fa[1] * 0.75);
  // torso, a wedge from the hips to the chest
  parts.push(() => {
    taper([J.H, J.S], W.tor[0], W.tor[1]);
  });
  dot(J.H, W.tor[0] * 0.55);
  dot(J.S, W.tor[1] * 0.42);
  seg(J.S, J.N, W.ua[0] * 0.9, W.ua[0] * 0.7);
  dot(J.C, R.HR);
  seg(J.H, J.k1, W.th[0], W.th[1]);
  dot(J.k1, W.th[1] / 2);
  seg(J.k1, J.f1, W.sh[0], W.sh[1]);
  seg(J.f1, J.foot1, W.sh[1] * 1.1, W.sh[1] * 0.5);
  seg(J.S, J.E1, W.ua[0], W.ua[1]);
  dot(J.E1, W.ua[1] / 2);
  seg(J.E1, J.W1, W.fa[0], W.fa[1]);
  dot(J.W1, W.fa[1] * 0.8);
  if (boss) {
    for (const sg of [-1, 1]) {
      // horns sweeping back off the helmet
      const base = [J.C[0] + sg * 4 * J.fa, J.C[1] - R.HR * 0.6],
        pts = [];
      for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        pts.push([
          base[0] - J.fa * (u * 26 + sg * 4 * u),
          base[1] - u * 22 + u * u * 16 * (sg > 0 ? 1 : 0.4) - (sg > 0 ? 6 * u : 0),
        ]);
      }
      parts.push(() => taper(pts, 7, 0.5));
    }
    for (let i = 0; i < 3; i++) {
      // spikes on the shoulder
      const b0 = [J.S[0] - J.fa * (i * 6 - 4), J.S[1] - 6],
        tp = [b0[0] - J.fa * 6, b0[1] - 16 + i * 3];
      parts.push(() => taper([b0, tp], 7, 0.5));
    }
  } else {
    for (let i = 0; i < 5; i++) {
      // wild shadow hair
      const a = -1.9 + i * 0.45,
        b0 = [J.C[0], J.C[1] - 2],
        tp = [J.C[0] - J.fa * Math.cos(a) * 15 + Math.sin(G.anim * 6 + i) * 1.5, J.C[1] + Math.sin(a) * 14 - 2];
      parts.push(() => taper([b0, tp], 6, 0.4));
    }
  }
  return parts;
}
function drawCape(J, R, T) {
  // a ragged cape behind the Red Card, lifting in the wind
  const sx = J.S[0],
    sy0 = J.S[1],
    back = -J.fa;
  gx.beginPath();
  gx.moveTo(sx - J.fa * 8, sy0 - 4);
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    gx.lineTo(sx + back * (16 + u * 46 + Math.sin(T * 3 + u * 6) * 6), sy0 + u * 120 + Math.sin(T * 4 + u * 9) * 4);
  }
  for (let i = 10; i >= 0; i--) {
    const u = i / 10;
    gx.lineTo(sx + back * (4 + u * 10) + (i % 2 ? back * 6 : 0), sy0 + u * 128 + (i % 2 ? 10 : 0));
  }
  gx.closePath();
  gx.fillStyle = '#1a0504';
  gx.fill();
  fRim('rgba(255,60,30,.35)', 1.4);
}
function drawRig(f, R, J, o) {
  const parts = rigParts(J, R, o.boss);
  gx.save();
  gx.globalAlpha = o.alpha == null ? 1 : o.alpha;
  if (o.boss) drawCape(J, R, G.anim);
  // the rim: every part filled in light, nudged towards the light, then the body laid over in black
  gx.fillStyle = o.rim;
  gx.strokeStyle = o.rim;
  gx.lineWidth = o.boss ? 3 : 2.2;
  gx.lineJoin = 'round';
  gx.save();
  gx.translate(-0.9 * J.fa, -1.1);
  parts.forEach((p) => {
    p();
    gx.fill();
    gx.stroke();
  });
  gx.restore();
  gx.fillStyle = o.flash ? '#fff2ec' : o.body;
  parts.forEach((p) => {
    p();
    gx.fill();
  });
  // eyes
  gx.globalCompositeOperation = 'lighter';
  const ex = J.C[0] + J.fa * R.HR * 0.45,
    ey = J.C[1] - R.HR * 0.1;
  gx.drawImage(o.boss ? RED_GLOW : PURPLE_GLOW, ex - 9, ey - 9, 18, 18);
  gx.fillStyle = o.eye;
  gx.beginPath();
  gx.ellipse(ex, ey, R.HR * 0.32, R.HR * 0.12, J.fa * 0.2, 0, 6.283);
  gx.fill();
  if (o.boss) {
    // the cracks of fire in his chest
    gx.strokeStyle = `rgba(255,${90 + 40 * Math.sin(G.anim * 5)},30,.75)`;
    gx.lineWidth = 1.4;
    const m = [(J.H[0] + J.S[0]) / 2, (J.H[1] + J.S[1]) / 2];
    gx.beginPath();
    gx.moveTo(m[0], m[1] - 18);
    gx.lineTo(m[0] + 5, m[1] - 4);
    gx.lineTo(m[0] - 3, m[1] + 6);
    gx.lineTo(m[0] + 4, m[1] + 18);
    gx.moveTo(m[0] + 5, m[1] - 4);
    gx.lineTo(m[0] + 14 * J.fa, m[1] - 10);
    gx.stroke();
    // a red card, burned into his chest
    const cx = J.H[0] + (J.S[0] - J.H[0]) * 0.66 + J.fa * 5,
      cy = J.H[1] + (J.S[1] - J.H[1]) * 0.66,
      ang = Math.atan2(J.S[0] - J.H[0], J.H[1] - J.S[1]) + J.fa * 0.12,
      pu = 0.7 + 0.3 * Math.sin(G.anim * 4);
    gx.save();
    gx.translate(cx, cy);
    gx.rotate(ang);
    gx.globalAlpha = 0.45 * pu;
    gx.drawImage(RED_GLOW, -24, -28, 48, 56);
    gx.globalAlpha = 1;
    gx.globalCompositeOperation = 'source-over';
    gx.fillStyle = '#b30d14';
    gx.beginPath();
    gx.rect(-7.5, -10.5, 15, 21);
    gx.fill();
    gx.globalCompositeOperation = 'lighter';
    gx.fillStyle = `rgba(255,40,30,${0.35 + 0.35 * pu})`;
    gx.fillRect(-7.5, -10.5, 15, 21);
    gx.strokeStyle = `rgba(255,190,160,${0.5 + 0.3 * pu})`;
    gx.lineWidth = 1;
    gx.strokeRect(-6, -9, 12, 18);
    gx.restore();
  } else if (!o.ghost) {
    // his shirt number, still showing through the shadow
    const cx = J.H[0] + (J.S[0] - J.H[0]) * 0.58,
      cy = J.H[1] + (J.S[1] - J.H[1]) * 0.58,
      ang = Math.atan2(J.S[0] - J.H[0], J.H[1] - J.S[1]);
    gx.save();
    gx.translate(cx, cy);
    gx.rotate(ang);
    gx.font = 'italic 700 13px Georgia,serif';
    gx.textAlign = 'center';
    gx.textBaseline = 'middle';
    gx.fillStyle = `rgba(190,150,255,${0.35 + 0.2 * Math.sin(G.anim * 3)})`;
    gx.fillText('1', 0, 0);
    gx.restore();
  }
  gx.restore();
}
function drawSword(J, glow, T) {
  // a giant red-hot blade
  const g = J.grip,
    d = J.SD,
    t = J.tip,
    n = [-d[1], d[0]],
    L = Math.hypot(t[0] - g[0], t[1] - g[1]);
  const pt = (u, w) => [g[0] + d[0] * L * u + n[0] * w, g[1] + d[1] * L * u + n[1] * w];
  gx.save();
  // the pommel and grip
  gx.strokeStyle = '#1a0a08';
  gx.lineWidth = 5;
  gx.beginPath();
  gx.moveTo(...pt(-0.12, 0));
  gx.lineTo(...pt(0.04, 0));
  gx.stroke();
  // blade
  gx.beginPath();
  const a = pt(0.06, 9),
    b = pt(0.06, -9);
  gx.moveTo(...a);
  for (let i = 1; i <= 8; i++) {
    const u = 0.06 + i * 0.11;
    gx.lineTo(...pt(Math.min(u, 0.94), 9 - i * 0.6 + (i % 2 ? 2.2 : 0)));
  }
  gx.lineTo(...pt(1, 0));
  gx.lineTo(...pt(0.94, -4.6));
  gx.lineTo(...b);
  gx.closePath();
  const gr = gx.createLinearGradient(g[0], g[1], t[0], t[1]);
  gr.addColorStop(0, '#2b0a07');
  gr.addColorStop(1, '#5a0f08');
  gx.fillStyle = gr;
  gx.fill();
  gx.globalCompositeOperation = 'lighter';
  gx.strokeStyle = `rgba(255,${70 + glow * 120},30,${0.45 + glow * 0.5})`;
  gx.lineWidth = 1.6 + glow * 2;
  gx.stroke();
  gx.strokeStyle = `rgba(255,200,120,${0.25 + glow * 0.5})`;
  gx.lineWidth = 1;
  gx.beginPath();
  gx.moveTo(...pt(0.1, 0));
  gx.lineTo(...pt(0.9, 0));
  gx.stroke();
  if (glow > 0.05)
    for (let i = 0; i < 4; i++) {
      const p = pt(0.25 + i * 0.2, 0);
      gx.globalAlpha = glow * 0.8;
      gx.drawImage(RED_GLOW, p[0] - 22, p[1] - 22, 44, 44);
    }
  gx.globalAlpha = 1;
  gx.globalCompositeOperation = 'source-over';
  // crossguard: two hooked horns
  gx.strokeStyle = '#120605';
  gx.lineWidth = 5;
  gx.lineCap = 'round';
  gx.beginPath();
  gx.moveTo(...pt(0.05, 16));
  gx.quadraticCurveTo(...pt(0, 0), ...pt(0.05, -16));
  gx.stroke();
  gx.strokeStyle = 'rgba(255,70,30,.6)';
  gx.lineWidth = 1;
  gx.stroke();
  gx.restore();
}

/* ---------- the summoning, on the pitch ---------- */
function updateBossIntro(dt) {
  const t0 = G.evoT;
  G.evoT += dt;
  const t = G.evoT;
  const crossed = (x) => t0 < x && t >= x,
    ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
  if (!G.bi) {
    const eaters = G.demons.concat([G.keeper]);
    eaters.forEach((d) => {
      d.ox = d.x;
      d.oy = d.y;
      d.eat = 0;
    });
    G.bi = {
      x: clamp(G.cam + V.vw * 0.64, G.p.x + 170, PITCH.len - 60),
      y: 300,
      grow: 1,
      order: eaters.sort(() => Math.random() - 0.5),
      pose: Object.assign({}, BS),
    };
  }
  const BI = G.bi;
  G.bars = ease(t / 0.45);
  G.dark = 0.5 * ease(t / 0.8);
  G.zoom = 1 + 0.07 * ease((t - 0.3) / 2);
  G.rp = ease((t - 0.15) / 0.4) * (1 - ease((t - 2.4) / 0.8));
  BI.rise = ease((t - 0.5) / 1.4);
  if (crossed(0.15)) {
    thunder(0.8);
    redFlash(0.5, 600);
    G.shake = 1.2;
    growl(2.2, 1.4);
    thump();
    whistle(0.7, 1);
  }
  if (crossed(1.1)) speak('Seven? No. You are sent off.', { force: true, who: 'The Red Card' });
  BI.order.forEach((d, i) => {
    const st = 2.0 + i * 0.16,
      e = ease((t - st) / 0.55);
    if (t > st && !d.gone) {
      d.eat = e;
      d.x = d.ox + (BI.x - d.ox) * e * e;
      d.y = d.oy + (BI.y - d.oy) * e * e;
      if (Math.random() < 0.7)
        G.parts.push({
          k: 'ember',
          x: d.x + rnd(-6, 6),
          y: sy(d.y) - rnd(10, 40),
          vx: (BI.x - d.x) * 1.5,
          vy: rnd(-60, 0),
          life: 0,
          max: rnd(0.3, 0.6),
          r: rnd(1, 2.4),
        });
    }
    if (crossed(st + 0.55)) {
      d.gone = true;
      BI.grow += 0.03;
      thump();
      G.shake = Math.max(G.shake, 0.5);
      buzz(30);
    }
  });
  if (t < 4.2 && Math.floor(t / 0.9) !== Math.floor(t0 / 0.9)) heartbeat();
  const r = ease((t - 4.1) / 0.35);
  BI.pose = mixPose(BS, BP.roar, r * (1 - ease((t - 5.2) / 0.4)));
  if (crossed(4.2)) {
    roar();
    growl(1.6, 1.6);
    G.shake = 1.8;
    redFlash(0.7, 900);
    tintBanner('Red card', '#ffb0a0', '0 0 34px #ff1a0a, 0 0 6px #ff6a4d');
    buzz([200, 80, 300]);
  }
  G.fadeK = ease((t - 5.4) / 0.7);
  if (t >= 6.2) startFight();
}
function drawBossIntro() {
  const BI = G.bi;
  if (!BI) return;
  const x = BI.x - G.cam,
    y = sy(BI.y),
    k = kz(BI.y);
  if (G.rp > 0) {
    // the crack he climbs out of
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    const w = 70 * k,
      h = 260 * k * G.rp,
      g = gx.createLinearGradient(0, y, 0, y - h);
    g.addColorStop(0, `rgba(255,120,40,${0.8 * G.rp})`);
    g.addColorStop(0.4, `rgba(220,20,10,${0.45 * G.rp})`);
    g.addColorStop(1, 'rgba(120,0,0,0)');
    gx.fillStyle = g;
    gx.fillRect(x - w / 2, y - h, w, h);
    gx.globalAlpha = G.rp;
    gx.drawImage(RED_GLOW, x - 90 * k, y - 18 * k, 180 * k, 36 * k);
    gx.restore();
  }
  const sc = k * 0.62 * BI.grow,
    f = { x: 0, z: 0, face: G.p.x < BI.x ? -1 : 1 };
  gx.save();
  gx.beginPath();
  gx.rect(x - 400, y - 600, 800, 600 + 3);
  gx.clip(); // nothing shows below the turf while he rises
  gx.translate(x, y + (1 - BI.rise) * 190 * sc);
  gx.scale(sc, sc);
  const J = rig(f, RIG_B, BI.pose);
  gx.save();
  gx.globalCompositeOperation = 'lighter';
  gx.globalAlpha = 0.55 + 0.2 * Math.sin(G.anim * 6);
  gx.drawImage(RED_GLOW, -120, -230, 240, 260);
  gx.restore();
  drawSword(J, 0.6 + 0.4 * Math.sin(G.anim * 7), G.anim);
  drawRig(f, RIG_B, J, { boss: true, body: '#0d0303', rim: 'rgba(255,70,34,.95)', eye: '#ffe0c8' });
  gx.restore();
}

/* ---------- the fight ---------- */
function newFighter(x, face, boss) {
  return {
    x,
    z: 0,
    vx: 0,
    vz: 0,
    face,
    hp: boss ? BOSS_HP : 100,
    lag: boss ? BOSS_HP : 100,
    lagT: 0,
    en: 30,
    act: null,
    from: null,
    pose: Object.assign({}, boss ? BS : PS),
    inv: 0,
    flash: 0,
    walk: 0,
    poise: POISE,
    think: 1.4,
    guard: 0,
    enraged: false,
    airUsed: false,
    block: false,
    glow: 0,
    walkT: 0,
    walkDir: 0,
  };
}
function startFight(again) {
  if (G.bi) G.bi = null;
  Object.assign(G, { bars: 0, dark: 0, zoom: 1, fadeK: 0, rp: 0, evoKind: '', shake: 0 });
  G.F = {
    p: newFighter(150, 1, false),
    b: newFighter(470, -1, true),
    shots: [],
    waves: [],
    parts: [],
    trail: [],
    intro: again ? 1.6 : 2.8,
    t: 0,
    stop: 0,
    slow: 0,
    result: '',
    endT: 0,
    hold: {},
    ptr: {},
    shake: 0,
    hint: 9,
    again,
    phase: again ? 2 : 1,
    half: again ? 1 : 0,
    ring: 0,
    white: 0,
  };
  if (again) {
    G.F.b.hp = G.F.b.lag = BOSS_HP * 0.84;
    G.F.p.en = 60;
    G.F.p.pose = Object.assign({}, PSA);
  }
  Object.assign(G.F, {
    style: 0,
    styleT: 9,
    rank: 0,
    combo: 0,
    comboT: 9,
    comboPop: 0,
    lastMove: '',
    nums: [],
    pops: [],
    ghosts: [],
    ptrail: [],
    zoom: null,
    blockAt: -9,
    cards: [],
    redPulse: 0,
    bolt: 0,
    boltX: 0.5,
  });
  if (again) G.F.b.lastCard = -6;
  queueHumans();
  gState = 'fight';
  gLast = 0;
  setTicker('Red card', [
    'He ate Demon FC',
    'No ball now. Just hands',
    'Jump the fireballs',
    'You cannot block the smash',
    'Hit him until he breaks',
    'Fill your shadow and let it out',
  ]);
  $('.status-text').textContent = 'Fight';
  if (!again)
    setTimeout(() => {
      if (gState === 'fight') speak('Your hands mean nothing here.', { force: true, who: 'The Red Card' });
    }, 900);
  game.focus({ preventScroll: true });
}
function restartFight() {
  gOver.hidden = true;
  setStatic(false);
  cancel(staticCv);
  startFight(true);
}
const FKEYS = {
  ArrowLeft: 'l',
  KeyA: 'l',
  ArrowRight: 'r',
  KeyD: 'r',
  ArrowUp: 'jump',
  KeyW: 'jump',
  ArrowDown: 'block',
  KeyS: 'block',
  KeyL: 'block',
  KeyC: 'block',
  ShiftLeft: 'dodge',
  ShiftRight: 'dodge',
  KeyU: 'dodge',
  KeyJ: 'punch',
  KeyZ: 'punch',
  Space: 'punch',
  KeyK: 'kick',
  KeyX: 'kick',
  KeyE: 'spec',
  KeyQ: 'spec',
  KeyI: 'spec',
};
function fightKey(e, down) {
  const F = G.F;
  if (!F) return;
  if (down && e.code === 'Escape') {
    exitGame(false);
    return;
  }
  const k = FKEYS[e.code];
  if (!k) return;
  e.preventDefault();
  if (down && G.paused) {
    G.paused = false;
    gMsg.hidden = true;
    gLast = 0;
    return;
  }
  if (k === 'l' || k === 'r' || k === 'block') {
    if (k === 'block' && down && !F.hold.block) F.blockAt = F.t;
    F.hold[k] = down;
  } else if (down && !e.repeat) fightPress(k);
}
function fightPress(k) {
  const F = G.F,
    p = F.p;
  if (F.intro > 0 || F.result) return;
  if (k === 'jump') {
    F.jumpBuf = 0.15;
    return;
  }
  p.buf = { k, t: 0.28 };
}
function fightButtons() {
  // two thumb clusters laid out on a grid, scaled down just enough that they never touch on a narrow phone
  const w = V.w,
    m = 12,
    sc = Math.max(0.7, Math.min(1, (w - 34) / 335)),
    r = 28 * sc,
    u = 64 * sc,
    y = V.ctrlY,
    R = w - m - r * 1.1;
  return [
    { id: 'l', x: m + r, y, r, label: '◀', sc },
    { id: 'r', x: m + r + 1.25 * u, y, r, label: '▶', sc },
    { id: 'jump', x: m + r + 0.625 * u, y: y - u, r, label: '▲', sc },
    { id: 'punch', x: R, y, r: r * 1.1, label: G.F && G.F.half ? 'AXE' : 'PUNCH', sc },
    { id: 'kick', x: R - 1.14 * u, y, r, label: 'KICK', sc },
    { id: 'dodge', x: R - 2.24 * u, y, r, label: 'DODGE', sc },
    { id: 'block', x: R, y: y - u, r, label: 'BLOCK', sc },
    { id: 'spec', x: R - 1.14 * u, y: y - u, r, label: 'SHADOW', sc },
  ];
}
function fightPointer(e, type) {
  const F = G.F;
  if (!F) return;
  if (G.paused && type === 'down') {
    G.paused = false;
    gMsg.hidden = true;
    gLast = 0;
    return;
  }
  const [x, y] = local(e);
  if (type === 'down') {
    let best = null,
      bd = 1e9;
    fightButtons().forEach((b) => {
      const d = Math.hypot(x - b.x, y - b.y);
      if (d < b.r * 1.35 && d < bd) {
        bd = d;
        best = b;
      }
    });
    if (!best) {
      if (!coarse) fightPress(x < V.w / 2 ? 'punch' : 'kick');
      return;
    }
    try {
      gcv.setPointerCapture(e.pointerId);
    } catch (err) {}
    F.ptr[e.pointerId] = best.id;
    if (best.id === 'block') F.blockAt = F.t;
    if (best.id === 'l' || best.id === 'r' || best.id === 'block') F.hold[best.id] = true;
    else fightPress(best.id);
  } else if (type === 'up') {
    const id = F.ptr[e.pointerId];
    delete F.ptr[e.pointerId];
    if (id === 'l' || id === 'r' || id === 'block') F.hold[id] = false;
  }
}

const PMOVES = {
  jab: {
    dur: 0.28,
    hit: [0.08, 0.16],
    dmg: 5,
    push: 40,
    limb: 'W1',
    step: 60,
    next: 'cross',
    cancel: 0.15,
    kind: 'punch',
    keys: [
      [0.08, PP.jab],
      [0.17, PP.jab],
      [0.28, PS],
    ],
  },
  cross: {
    dur: 0.32,
    hit: [0.1, 0.19],
    dmg: 6,
    push: 50,
    limb: 'W2',
    step: 80,
    next: 'upper',
    cancel: 0.18,
    kind: 'punch',
    keys: [
      [0.1, PP.cross],
      [0.2, PP.cross],
      [0.32, PS],
    ],
  },
  upper: {
    dur: 0.5,
    hit: [0.16, 0.27],
    dmg: 11,
    push: 130,
    limb: 'W1',
    step: 50,
    heavy: true,
    kind: 'punch',
    keys: [
      [0.12, PP.up0],
      [0.22, PP.up1],
      [0.36, PP.up1],
      [0.5, PS],
    ],
  },
  kick: {
    dur: 0.44,
    hit: [0.16, 0.27],
    dmg: 8,
    push: 110,
    limb: 'foot1',
    step: 30,
    next: 'round',
    cancel: 0.26,
    kind: 'kick',
    keys: [
      [0.1, PP.k0],
      [0.2, PP.k1],
      [0.3, PP.k1],
      [0.44, PS],
    ],
  },
  round: {
    dur: 0.58,
    hit: [0.24, 0.35],
    dmg: 12,
    push: 170,
    limb: 'foot1',
    step: 50,
    heavy: true,
    kind: 'kick',
    keys: [
      [0.14, PP.r0],
      [0.27, PP.r1],
      [0.38, PP.r1],
      [0.58, PS],
    ],
  },
  akick: {
    dur: 0.45,
    hit: [0.06, 0.34],
    dmg: 10,
    push: 140,
    limb: 'foot1',
    air: true,
    kind: 'kick',
    keys: [
      [0.08, PP.akick],
      [0.4, PP.akick],
      [0.45, PP.jump],
    ],
  },
  apunch: {
    dur: 0.32,
    hit: [0.06, 0.2],
    dmg: 6,
    push: 50,
    limb: 'W1',
    air: true,
    kind: 'punch',
    keys: [
      [0.07, PP.apunch],
      [0.22, PP.apunch],
      [0.32, PP.jump],
    ],
  },
  special: {
    dur: 0.78,
    hit: [0.2, 0.52],
    dmg: 22,
    push: 240,
    limb: 'W1',
    dash: [0.12, 0.46, 430],
    heavy: true,
    unblock: true,
    kind: 'spec',
    keys: [
      [0.14, PP.sp0],
      [0.24, PP.sp1],
      [0.5, PP.sp1],
      [0.78, PS],
    ],
  },
  // half demon: the shadow axe
  ax1: {
    dur: 0.42,
    hit: [0.15, 0.27],
    dmg: 10,
    push: 90,
    limb: 'axe',
    step: 70,
    next: 'ax2',
    cancel: 0.26,
    kind: 'punch',
    keys: [
      [0.13, PA.a0],
      [0.24, PA.a1],
      [0.3, PA.a1],
      [0.42, PSA],
    ],
  },
  ax2: {
    dur: 0.44,
    hit: [0.12, 0.26],
    dmg: 10,
    push: 110,
    limb: 'axe',
    step: 60,
    next: 'ax3',
    cancel: 0.28,
    kind: 'punch',
    keys: [
      [0.08, PA.b0],
      [0.22, PA.b1],
      [0.3, PA.b1],
      [0.44, PSA],
    ],
  },
  ax3: {
    dur: 0.6,
    hit: [0.24, 0.36],
    dmg: 16,
    push: 200,
    limb: 'axe',
    step: 50,
    heavy: true,
    kind: 'punch',
    keys: [
      [0.2, PA.c0],
      [0.33, PA.c1],
      [0.46, PA.c1],
      [0.6, PSA],
    ],
  },
  axspec: {
    dur: 0.8,
    hit: [0.24, 0.5],
    dmg: 26,
    push: 260,
    limb: 'axe',
    dash: [0.14, 0.44, 450],
    heavy: true,
    unblock: true,
    kind: 'spec',
    keys: [
      [0.16, PA.c0],
      [0.3, PA.c1],
      [0.55, PA.c1],
      [0.8, PSA],
    ],
  },
};
const AXMOVE = { jab: 'ax1', special: 'axspec' };
function pStart(p, name) {
  if (G.F.half && AXMOVE[name]) name = AXMOVE[name];
  const m = PMOVES[name];
  startAct(p, name, Object.assign({ name }, m));
  if (name === 'special' || name === 'axspec') {
    p.en = 0;
    hiss(0.5, 0.2);
    growl(0.6, 0.8);
    G.F.shake = 0.5;
    buzz(60);
  } else if (m.kind === 'kick') kickSfx();
  else hiss(0.08, 0.06);
}
/* style: combos, parries and dodges fill a rank from D to SS; a high rank hits harder */
const RANKS = [
  [0, 'D', 'Dull'],
  [60, 'C', 'Cold'],
  [140, 'B', 'Brutal'],
  [240, 'A', 'Atrocious'],
  [360, 'S', 'Sinister'],
  [500, 'SS', 'Soul-stealer'],
];
function rankOf(v) {
  let r = 0;
  RANKS.forEach((q, i) => {
    if (v >= q[0]) r = i;
  });
  return r;
}
function styleAdd(n, word) {
  const F = G.F;
  F.style = Math.max(0, Math.min(640, F.style + n));
  F.styleT = 0;
  const r = rankOf(F.style);
  if (r > F.rank) {
    F.pops.push({ t: 0, w: RANKS[r][2].toUpperCase(), big: true });
    tone(0.06);
  }
  F.rank = r;
  if (word) F.pops.push({ t: 0, w: word });
}
function punchIn(x, y, k, t) {
  G.F.zoom = { x, y, k, t, max: t };
}
function startDodge(p, F) {
  const dir = (F.hold.r ? 1 : 0) - (F.hold.l ? 1 : 0) || -p.face;
  startAct(p, 'dodge', {
    dur: 0.4,
    keys: [
      [0.08, PP.roll],
      [0.3, PP.roll],
      [0.4, F.half ? PSA : PS],
    ],
    dodge: dir,
  });
  p.inv = 0.32;
  hiss(0.14, 0.08);
  buzz(15);
}
function boxOf(f, R) {
  return f.act && f.act.name === 'knock'
    ? { x0: f.x - 30, x1: f.x + 30, y0: -f.z - 20, y1: -f.z }
    : { x0: f.x - R.hw, x1: f.x + R.hw, y0: -f.z - R.ht, y1: -f.z };
}
const inBox = (pt, bx, r) => pt[0] > bx.x0 - r && pt[0] < bx.x1 + r && pt[1] > bx.y0 - r && pt[1] < bx.y1 + r;
function sparks(x, y, color, n, sp = 260) {
  const F = G.F;
  for (let i = 0; i < n; i++) {
    const a = rnd(0, 6.283),
      s = rnd(0.3, 1) * sp;
    F.parts.push({
      x,
      y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - 40,
      life: 0,
      max: rnd(0.2, 0.45),
      r: rnd(1, 2.6),
      c: color,
    });
  }
}
function hitBoss(m, pt) {
  const F = G.F,
    b = F.b,
    p = F.p;
  let dmg = m.dmg;
  const front = Math.sign(p.x - b.x) === b.face;
  F.combo = F.comboT < 1.8 ? F.combo + 1 : 1;
  F.comboT = 0;
  F.comboPop = 1;
  styleAdd((m.heavy ? 18 : 9) + Math.min(20, F.combo * 1.5) + (m.name !== F.lastMove ? 6 : 0) + (p.z > 0 ? 8 : 0));
  F.lastMove = m.name;
  if (F.phase === 1) {
    // bare hands do nothing to him
    dmg = Math.max(1, Math.round(dmg * 0.12));
    F.nums.push({ x: pt[0], y: pt[1] - 8, v: dmg, t: 0, c: '#d8c8ff' });
    b.hp = Math.max(BOSS_HP * 0.84, b.hp - dmg);
    b.flash = 0.05;
    p.en = Math.min(100, p.en + 5);
    sparks(pt[0], pt[1], '#b98aff', 6, 150);
    F.stop = 0.03;
    thump();
    if (Math.random() < 0.25) growl(0.35, 0.6);
    return;
  }
  if (b.guard > 0 && front && !m.unblock) {
    dmg = Math.ceil(dmg * 0.25);
    sparks(pt[0], pt[1], '#ffd2a0', 10, 200);
    F.stop = 0.05;
    thump();
    p.vx -= p.face * 120;
    b.hp -= dmg;
    p.en = Math.min(100, p.en + 3);
    if (b.hp <= BOSS_HP * 0.15) {
      b.hp = BOSS_HP * 0.15;
      startFinisher();
    }
    return;
  }
  dmg = Math.round(dmg * (1 + 0.06 * F.rank));
  F.nums.push({ x: pt[0] + rnd(-6, 6), y: pt[1] - 8, v: dmg, t: 0, c: m.heavy ? '#fff0ff' : '#d8c8ff', big: m.heavy });
  if (m.heavy) punchIn(pt[0], pt[1], 1.09, 0.3);
  b.hp = Math.max(0, b.hp - dmg);
  b.flash = 0.1;
  b.lagT = 0.5;
  p.en = Math.min(100, p.en + (m.heavy ? 12 : 8));
  b.vx += p.face * m.push * (b.act && b.act.name === 'stagger' ? 0.9 : 0.45);
  sparks(pt[0], pt[1], m.kind === 'spec' ? '#c9a2ff' : '#b98aff', m.heavy ? 22 : 12, m.heavy ? 340 : 240);
  F.stop = m.heavy ? 0.11 : 0.06;
  if (m.heavy) F.shake = Math.max(F.shake, 0.6);
  thump();
  if (m.heavy) kickSfx();
  buzz(m.heavy ? 40 : 18);
  if (b.hp <= BOSS_HP * 0.15) {
    b.hp = BOSS_HP * 0.15;
    startFinisher();
    return;
  }
  if (b.act && (b.act.name === 'roar' || b.act.name === 'die')) return;
  b.combo = (F.t - (b.lastHit || -9) < 1.1 ? b.combo || 0 : 0) + 1;
  b.lastHit = F.t;
  if (F.t > (b.armor || 0)) b.poise -= dmg * (m.unblock ? 2 : 1);
  if (b.poise <= 0) {
    b.poise = b.enraged ? POISE + 14 : POISE;
    bStart(b, 'stagger');
    growl(0.6, 0.9);
    b.armor = F.t + 2.6;
    b.combo = 0;
  } else if (b.combo >= 3 && (!b.act || b.act.name === 'walk' || b.act.name === 'hurt' || b.act.name === 'guard')) {
    b.combo = 0;
    b.flinchAt = F.t;
    bStart(b, Math.random() < 0.55 ? 'counter' : 'guard');
  } else if ((!b.act || b.act.name === 'walk') && F.t - (b.flinchAt || -9) > 1.3 && F.t > (b.armor || 0)) {
    b.flinchAt = F.t;
    bStart(b, 'hurt');
  }
}
function hitPlayer(dmg, push, o = {}) {
  const F = G.F,
    p = F.p,
    b = F.b;
  if (p.inv > 0 && p.act && p.act.name === 'dodge' && !p.act.perfect && F.result !== 'lose') {
    // slipped it at the last moment
    p.act.perfect = true;
    styleAdd(30, 'DODGE');
    F.slow = Math.max(F.slow, 0.35);
    punchIn(p.x, -60, 1.05, 0.25);
    hiss(0.2, 0.08);
  }
  if (p.inv > 0 || F.result === 'lose') return false;
  if (p.act && (p.act.name === 'knock' || p.act.name === 'getup')) return false;
  const dir = Math.sign(p.x - (o.fromX != null ? o.fromX : b.x)) || -b.face;
  const facing = p.face === -dir;
  if (F.phase === 1) dmg = Math.round(dmg * 1.9); // and he hits like a train
  if (p.block && facing && !o.unblock && p.z <= 0 && F.t - F.blockAt < 0.3) {
    // a block on the very last frame turns into a parry
    sparks(p.x + p.face * 16, -64, '#ffffff', 26, 340);
    F.stop = 0.09;
    F.slow = 0.45;
    thump();
    tone(0.08);
    buzz([30, 20, 50]);
    styleAdd(45, 'PARRY');
    p.en = Math.min(100, p.en + 18);
    punchIn(p.x + p.face * 30, -70, 1.1, 0.35);
    if (o.fromX == null && F.phase !== 1 && b.act && b.act.name !== 'roar') {
      bStart(b, 'stagger');
      b.armor = F.t + 1.2;
    }
    return true;
  }
  if (p.block && facing && !o.unblock && p.z <= 0) {
    const chip = Math.ceil(dmg * (F.phase === 1 ? 0.35 : 0.15));
    p.hp = Math.max(1, p.hp - chip);
    p.vx = dir * push * 0.5;
    p.en = Math.min(100, p.en + 4);
    sparks(p.x + p.face * 14, -60, '#ffe0b0', 14, 260);
    F.stop = 0.05;
    thump();
    tone(0.05);
    buzz(20);
    return true;
  }
  p.hp = Math.max(0, p.hp - dmg);
  p.flash = 0.12;
  p.lagT = 0.5;
  p.en = Math.min(100, p.en + 6);
  p.block = false;
  F.combo = 0;
  F.style = Math.max(0, F.style - 70);
  F.rank = rankOf(F.style);
  F.nums.push({ x: p.x, y: -p.z - 110, v: dmg, t: 0, c: '#ff8a6a' });
  sparks(p.x, -p.z - 60, '#ff6a3a', 18, 300);
  F.stop = 0.08;
  F.shake = Math.max(F.shake, o.heavy ? 0.9 : 0.45);
  thump();
  buzz(o.heavy ? [60, 30, 80] : 40);
  if (o.heavy || p.z > 0 || p.hp <= 0) {
    p.vx = dir * push;
    p.vz = 280;
    p.z = Math.max(p.z, 1);
    startAct(p, 'knock', {
      dur: p.hp <= 0 ? 1e9 : 1.0,
      keys: [
        [0.14, PP.hurt],
        [0.4, PP.down],
        [1e9, PP.down],
      ],
    });
  } else {
    p.vx = dir * push;
    startAct(p, 'hurt', {
      dur: 0.34,
      keys: [
        [0.07, PP.hurt],
        [0.34, PS],
      ],
    });
  }
  if (p.hp <= 0) playerFalls();
  else if (Math.random() < 0.25)
    speak(F.phase === 1 ? pick(['Kneel.', 'Your hands mean nothing here.']) : 'Kneel.', {
      gap: 6000,
      who: 'The Red Card',
    });
  return true;
}
function bStart(b, name) {
  const F = G.F,
    e = b.enraged || F.phase === 1;
  const W = (n) => (e ? n * 0.72 : n);
  let d;
  switch (name) {
    case 'walk':
      d = { dur: 1e9 };
      break;
    case 'slash': {
      const w = W(0.58);
      d = {
        dur: w + 0.62,
        hit: [w - 0.03, w + 0.2],
        dmg: 13,
        push: 220,
        keys: [
          [w, BP.sl0],
          [w + 0.16, BP.sl1],
          [w + 0.48, BP.sl2],
          [w + 0.62, BS],
        ],
        tell: [0, w],
        chain: Math.random() < (e ? 0.65 : 0.4),
      };
      hiss(0.1, 0.05);
      break;
    }
    case 'rise': {
      const w = W(0.3);
      d = {
        dur: w + 0.62,
        hit: [w, w + 0.18],
        dmg: 11,
        push: 200,
        heavy: true,
        keys: [
          [w, BP.rs0],
          [w + 0.15, BP.rs1],
          [w + 0.45, BP.rs1],
          [w + 0.62, BS],
        ],
        tell: [0, w],
      };
      break;
    }
    case 'smash': {
      const w = W(0.78);
      d = {
        dur: w + 0.9,
        hit: [w - 0.02, w + 0.14],
        dmg: 18,
        push: 260,
        heavy: true,
        unblock: true,
        keys: [
          [w, BP.sm0],
          [w + 0.14, BP.sm1],
          [w + 0.7, BP.sm1],
          [w + 0.9, BS],
        ],
        tell: [0, w],
        wave: w + 0.12,
      };
      break;
    }
    case 'cast': {
      const w = W(0.62);
      d = {
        dur: w + 0.6,
        keys: [
          [w, BP.ca0],
          [w + 0.12, BP.ca1],
          [w + 0.45, BP.ca1],
          [w + 0.6, BS],
        ],
        cast: [w + 0.05].concat(e ? [w + 0.3] : []),
      };
      growl(0.7, 0.7);
      break;
    }
    case 'dash': {
      const w = W(0.4);
      d = {
        dur: w + 0.75,
        hit: [w + 0.05, w + 0.42],
        dmg: 12,
        push: 260,
        heavy: true,
        keys: [
          [w, BP.da0],
          [w + 0.12, BP.da1],
          [w + 0.5, BP.da1],
          [w + 0.75, BS],
        ],
        tell: [0, w],
        dash: [w, w + 0.38, e ? 600 : 520],
      };
      break;
    }
    case 'counter': {
      const w = e ? 0.16 : 0.22;
      d = {
        dur: w + 0.55,
        hit: [w, w + 0.16],
        dmg: 10,
        push: 240,
        heavy: true,
        keys: [
          [w, BP.rs0],
          [w + 0.14, BP.rs1],
          [w + 0.4, BP.rs1],
          [w + 0.55, BS],
        ],
        tell: [0, w],
      };
      growl(0.4, 1);
      break;
    }
    case 'card':
      d = {
        dur: 2.05,
        keys: [
          [0.3, BP.ca0],
          [1.0, BP.ca0],
          [1.12, BP.ca1],
          [1.75, BP.ca1],
          [2.05, BS],
        ],
        cards: [1.02, 1.24, 1.46],
        tell: [0, 1.0],
        ult: true,
      };
      whistle(0.6, 1);
      speak('Red card.', { force: true, who: 'The Red Card' });
      F.redPulse = 1;
      break;
    case 'guard':
      d = {
        dur: e ? 0.55 : 0.75,
        keys: [
          [0.12, BP.guard],
          [e ? 0.55 : 0.75, BP.guard],
        ],
      };
      break;
    case 'hurt':
      d = {
        dur: 0.2,
        keys: [
          [0.06, BP.hurt],
          [0.2, BS],
        ],
      };
      break;
    case 'stagger':
      d = {
        dur: 0.95,
        keys: [
          [0.12, BP.stag],
          [0.8, BP.stag],
          [0.95, BS],
        ],
      };
      break;
    case 'roar':
      d = {
        dur: 1.5,
        keys: [
          [0.3, BP.roar],
          [1.25, BP.roar],
          [1.5, BS],
        ],
        inv: true,
      };
      break;
    case 'die':
      d = {
        dur: 1e9,
        keys: [
          [0.7, BP.die],
          [1e9, BP.die],
        ],
      };
      break;
  }
  startAct(b, name, d);
}
function bossDies() {
  const F = G.F,
    b = F.b;
  F.result = 'win';
  F.slow = 1.4;
  F.endT = 0;
  b.hp = 0;
  bStart(b, 'die');
  F.shots = [];
  F.waves = [];
  F.cards = [];
  roar();
  growl(2.4, 1.6);
  if (!F.white) redFlash(0.7, 1200);
  F.shake = 1.5;
  buzz([120, 60, 220]);
  speak('No. Not the light.', { force: true, who: 'The Red Card' });
  setTimeout(() => whistle(0.42, 3), 1400); // full time
}
function playerFalls() {
  const F = G.F;
  if (F.phase === 1) {
    startPossession();
    return;
  }
  F.result = 'lose';
  F.endT = 0;
  F.slow = 0.9;
  growl(1.6, 1.2);
  setTimeout(() => {
    if (G.F === F && gState === 'fight') speak('Sent off. Forever.', { force: true, who: 'The Red Card' });
  }, 900);
}
/* act two: the Static Queen climbs out of the dark and takes half of him */
function startPossession() {
  const F = G.F,
    b = F.b;
  try {
    localStorage.setItem('hkSoul', '1');
  } catch (e) {} // she keeps it, even after you close the tab
  F.cut = { t: 0, dark: 0, rise: 0, merge: 0 };
  F.shots = [];
  F.waves = [];
  F.cards = [];
  F.doom = null;
  b.act = null;
  b.vx = 0;
  b.think = 99;
  b.glow = 0.3;
  growl(2.2, 1.2);
  hiss(1.2, 0.12);
  setTicker('Possessed', [
    'He cannot be hurt by hands',
    'Something older is here',
    'She is taking 70% of you',
    'Do not look into her eyes',
  ]);
  $('.status-text').textContent = 'Possessed';
}
function updatePossession(dt) {
  const F = G.F,
    c = F.cut,
    p = F.p,
    b = F.b,
    t0 = c.t;
  c.t += dt;
  const t = c.t;
  const cr = (x) => t0 < x && t >= x,
    ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
  c.dark = 0.7 * ease(t / 0.8) * (1 - ease((t - 8.6) / 0.8));
  G.lordEyes = ease((t - 0.7) / 0.4) * (1 - ease((t - 5.4) / 0.5));
  G.lord = ease((t - 1.1) / 1.1) * (1 - ease((t - 4.8) / 0.9));
  G.wing = ease((t - 1.5) / 1);
  c.rise = ease((t - 1.1) / 1.4);
  c.merge = ease((t - 4.4) / 1.2);
  G.beam = t > 4.3 && t < 5.7 ? 1 : 0;
  b.face = Math.sign(p.x - b.x) || b.face;
  if (cr(0.6)) heartbeat();
  if (cr(1.2)) {
    thunder(0.6);
    growl(1.6, 1.1);
  }
  if (cr(0.9)) speak('Bare hands against a sword? How pathetic.', { force: true, who: 'The Static Queen' });
  if (cr(5.6)) speak('Now you have merged 70% with the demon.', { force: true, who: 'The Static Queen' });
  if (t > 4.3 && t < 5.7 && F.qA)
    for (let i = 0; i < (lowFx ? 2 : 6); i++) {
      const sx = F.qA.x + rnd(-30, 30),
        sy0 = F.qA.headY + rnd(0, 80),
        tx = p.x,
        ty = -30;
      F.parts.push({
        x: sx,
        y: sy0,
        vx: (tx - sx) / 0.4,
        vy: (ty - sy0) / 0.4,
        life: 0,
        max: 0.4,
        r: rnd(2, 4),
        c: i % 2 ? '#b07aff' : '#e8d8ff',
      });
    }
  if (cr(5.45)) {
    startAct(p, 'getup', {
      dur: 0.6,
      keys: [
        [0.3, PP.getup],
        [0.6, PP.stand],
      ],
    });
    p.inv = 3;
  }
  F.half = ease((t - 5.75) / 0.5);
  if (cr(5.8)) {
    p.hp = 100;
    p.lag = 100;
    p.en = 60;
    F.ring = 1;
    F.shake = 1.8;
    redFlash(0.6, 800, '#8a3cff');
    roar();
    thump();
    buzz([120, 60, 200]);
    sparks(p.x, -60, '#c9a2ff', 60, 460);
    b.vx = Math.sign(b.x - p.x) * 520;
    startAct(b, 'stagger', {
      dur: 1.4,
      keys: [
        [0.15, BP.stag],
        [1.1, BP.stag],
        [1.4, BS],
      ],
    });
  }
  if (t >= 9.6) {
    F.cut = null;
    F.qA = null;
    F.phase = 2;
    F.half = 1;
    F.hint = 6;
    b.think = 0.6;
    b.lastCard = F.t - 6;
    G.lord = 0;
    G.lordEyes = 0;
    G.wing = 0;
    G.beam = 0;
    setTicker('70% demon', [
      'Merged 70% with the demon',
      'The Queen fights inside you',
      'Now he bleeds',
      'Swing the axe',
      'Finish him',
    ]);
    $('.status-text').textContent = '70% demon';
  }
}
/* act three: the axe drinks the stadium's light and throws it at him */
function riser(dur) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime,
    f = a.createBiquadFilter(),
    g = a.createGain();
  f.type = 'lowpass';
  f.frequency.setValueAtTime(200, t);
  f.frequency.exponentialRampToValueAtTime(3200, t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.11, t + dur * 0.85);
  g.gain.linearRampToValueAtTime(0, t + dur + 0.15);
  [55, 82.5].forEach((fr) => {
    const o = a.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(fr, t);
    o.frequency.exponentialRampToValueAtTime(fr * 8, t + dur);
    o.connect(f);
    o.start(t);
    o.stop(t + dur + 0.2);
  });
  f.connect(g).connect(a.destination);
}
function startFinisher() {
  const F = G.F,
    p = F.p,
    b = F.b;
  if (F.fin) return;
  F.fin = { t: 0, r: 0, dim: 0, ball: null };
  F.shots = [];
  F.waves = [];
  F.cards = [];
  startAct(b, 'stagger', {
    dur: 1e9,
    keys: [
      [0.2, BP.stag],
      [1e9, BP.stag],
    ],
  });
  b.vx = 0;
  b.glow = 0.2;
  p.buf = null;
  p.vx = 0;
  p.vz = 0;
  p.z = 0;
  startAct(p, 'raise', {
    dur: 1e9,
    keys: [
      [0.5, PA.raise],
      [1e9, PA.raise],
    ],
  });
  riser(4.2);
  growl(1, 1);
  setTicker('The last light', [
    'The axe is drinking the stadium',
    'Every floodlight',
    'Every voice in the stands',
    'Throw it',
  ]);
  $('.status-text').textContent = 'Finish it';
}
function updateFinisher(dt) {
  const F = G.F,
    f = F.fin,
    p = F.p,
    b = F.b,
    t0 = f.t;
  f.t += dt;
  const t = f.t;
  const cr = (x) => t0 < x && t >= x,
    ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
  f.dim = ease((t - 0.2) / 3.6) * (1 - ease((t - 5.2) / 0.8));
  if (t < 0.6) {
    // he leaps back to give the throw some room
    if (f.px == null) f.px = clamp(b.x - p.face * 240, 30, AW - 30);
    p.x += (f.px - p.x) * Math.min(1, dt * 7);
    p.z = Math.sin((t / 0.6) * Math.PI) * 55;
    p.vz = 0;
  } else if (t - dt < 0.6) p.z = 0;
  const J = rig(p, RIG_PA, p.pose);
  if (t < 4.3) {
    f.r = 6 + 64 * ease((t - 0.3) / 3.7);
    f.bx = J.tip[0] + p.face * 4;
    f.by = J.tip[1] - f.r * 0.7;
    const n = lowFx ? 3 : 9;
    for (let i = 0; i < n; i++) {
      // light pulled out of the stands and the floodlights
      const sx = rnd(-120, AW + 120),
        sy0 = -rnd(130, 300),
        T = rnd(0.35, 0.6);
      F.parts.push({
        x: sx,
        y: sy0,
        vx: (f.bx - sx) / T,
        vy: (f.by - sy0) / T,
        life: 0,
        max: T,
        r: rnd(1.2, 2.8),
        c: ['#ffffff', '#e8d8ff', '#ffe6b0', '#b07aff'][i % 4],
        ray: true,
      });
    }
    if (Math.random() < 0.3) F.shake = Math.max(F.shake, 0.25 + f.r / 200);
  }
  if (cr(1.2)) thunder(0.6);
  if (cr(2.6)) {
    growl(1.4, 1.2);
    thunder(0.9);
  }
  if (cr(4.3)) {
    startAct(p, 'throw', {
      dur: 1e9,
      keys: [
        [0.16, PA.throw],
        [1e9, PA.throw],
      ],
    });
    f.ball = { x: f.bx, y: f.by, vx: p.face * 640 };
    hiss(0.9, 0.25);
    thump();
    F.shake = 1.2;
    buzz(80);
  }
  if (f.ball) {
    const B = f.ball;
    B.x += B.vx * dt;
    B.y += (-95 - B.y) * Math.min(1, dt * 4);
    for (let i = 0; i < 4; i++)
      F.parts.push({
        x: B.x - Math.sign(B.vx) * rnd(0, 40),
        y: B.y + rnd(-30, 30),
        vx: -B.vx * 0.2,
        vy: rnd(-40, 40),
        life: 0,
        max: rnd(0.3, 0.6),
        r: rnd(2, 5),
        c: i % 2 ? '#e8d8ff' : '#b07aff',
      });
    if ((B.x - b.x) * Math.sign(B.vx) >= -24) {
      f.ball = null;
      F.white = 1;
      F.shake = 2.2;
      thunder(1);
      roar();
      thump();
      buzz([200, 80, 300]);
      for (let i = 0; i < 160; i++) {
        const a = rnd(0, 6.283),
          s = rnd(80, 700);
        F.parts.push({
          x: b.x,
          y: -95,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          life: 0,
          max: rnd(0.5, 1.4),
          r: rnd(1.5, 4),
          c: ['#ffffff', '#e8d8ff', '#ff8a3a', '#b07aff'][i % 4],
        });
      }
      F.fin = null;
      b.hp = 0;
      bossDies();
    }
  }
}
/* the end: the signal comes back and the pitch is alive again */
function restorePitch() {
  G.F = null;
  G.restored = 1;
  G.bossBeaten = true;
  G.restoredAt = G.anim;
  G.humanAt = null;
  queueHumans();
  Object.assign(G, {
    dark: 0,
    eyes: false,
    pillar: 0,
    cracks: 0,
    writhe: 0,
    bars: 0,
    zoom: 1,
    lord: 0,
    lordEyes: 0,
    wing: 0,
    beam: 0,
    fadeK: 0,
    rp: 0,
    demonEvo: 0,
    heroEvo: 0,
    goalGlow: 1,
    bolt: 0,
    phase: 0,
    tries0: 9,
    evoKind: '',
  });
  G.demons = [];
  G.keeper.gone = true;
  G.keeper.x = PITCH.len + 400;
  kickoff();
  G.p.evo = false;
  gState = 'restored';
  gLast = 0;
  setTicker('Signal restored', [
    'The pitch is alive again',
    'Demon FC are gone',
    'The Red Card is gone',
    'Thank you for playing',
    'Your page is on the other side',
  ]);
  $('.status-text').textContent = 'Signal restored';
  flash.style.background = '#fff';
  flash.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1400 }).finished.then(
    () => {
      flash.style.background = '';
    },
    () => {
      flash.style.background = '';
    },
  );
  hiss(3.2, 0.16);
  setTimeout(() => hiss(2.4, 0.12), 900);
  tone(0.25);
  setTimeout(() => {
    if (gState === 'restored') win();
  }, 3600);
}
function bossThink(b, p) {
  const d = Math.abs(p.x - b.x),
    r = Math.random(),
    e = b.enraged,
    F = G.F;
  if (!e && b.hp <= BOSS_HP / 2) {
    b.enraged = true;
    bStart(b, 'roar');
    return;
  }
  if (
    F.phase === 2 &&
    F.t - (b.lastCard || 0) > (e ? 9 : 13) &&
    d > 120 &&
    !(p.act && p.act.name === 'knock') &&
    r < 0.55
  ) {
    b.lastCard = F.t;
    bStart(b, 'card');
    return;
  }
  if (p.act && p.act.name === 'knock') {
    if (d < 170) {
      b.walkT = 0.5;
      b.walkDir = -1;
      bStart(b, 'walk');
    } else bStart(b, 'cast');
    return;
  }
  if (d > 250) {
    if (r < 0.5) bStart(b, 'cast');
    else if (r < 0.82) bStart(b, 'dash');
    else {
      b.walkT = 0.8;
      b.walkDir = 1;
      bStart(b, 'walk');
    }
  } else if (d > 150) {
    if (r < 0.28) bStart(b, 'cast');
    else if (r < 0.55) bStart(b, 'dash');
    else if (r < 0.62) bStart(b, 'guard');
    else {
      b.walkT = 1;
      b.walkDir = 1;
      bStart(b, 'walk');
    }
  } else {
    if (r < 0.42) bStart(b, 'slash');
    else if (r < 0.66) bStart(b, 'smash');
    else if (r < 0.8) bStart(b, 'guard');
    else if (r < 0.9) bStart(b, 'rise');
    else {
      b.walkT = 0.45;
      b.walkDir = -1;
      bStart(b, 'walk');
    }
  }
}
function updateFight(dt) {
  const F = G.F,
    p = F.p,
    b = F.b;
  if (amb) crowdTo(F.result === 'win' ? 0.8 : F.cut ? 0 : 0.14);
  G.anim += dt;
  if (F.stop > 0) {
    F.stop -= dt;
    return;
  }
  if (F.slow > 0) {
    F.slow -= dt;
    dt *= 0.35;
  }
  F.t += dt;
  F.hint = Math.max(0, F.hint - dt);
  if (F.shake > 0) F.shake = Math.max(0, F.shake - dt * 2.6);
  if (F.intro > 0) {
    F.intro -= dt;
    if (F.intro <= 0.8 && F.intro + dt > 0.8) {
      roar();
      F.shake = 0.7;
    }
  }
  const live = F.intro <= 0 && !F.result && !F.cut && !F.fin;
  if (F.cut) updatePossession(dt);
  if (F.fin) updateFinisher(dt);
  if (F.ring > 0) F.ring = Math.max(0, F.ring - dt * 1.1);
  F.styleT += dt;
  if (F.styleT > 2.2) {
    F.style = Math.max(0, F.style - dt * 22);
    F.rank = rankOf(F.style);
  }
  F.comboT += dt;
  if (F.comboT > 1.8) F.combo = 0;
  F.comboPop = Math.max(0, F.comboPop - dt * 4);
  F.nums = F.nums.filter((n) => (n.t += dt) < 0.9);
  F.pops = F.pops.filter((q) => (q.t += dt) < 1.1);
  F.ghosts = F.ghosts.filter((g) => (g.life -= dt) > 0);
  if (F.zoom) {
    F.zoom.t -= dt;
    if (F.zoom.t <= 0) F.zoom = null;
  }
  if (F.white > 0) F.white = Math.max(0, F.white - dt * 1.6);
  if (F.phase === 1 && live && F.t > 22 && !F.doom) {
    F.doom = { t: 0, x: p.x };
    growl(1.4, 1.3);
  } // no one outlasts him with bare hands
  if (F.doom) {
    const d = F.doom;
    d.t += dt;
    if (d.t < 1.3) d.x += (p.x - d.x) * Math.min(1, dt * 6);
    if (d.t >= 1.3 && !d.hit) {
      d.hit = true;
      p.inv = 0;
      if (p.act && p.act.name !== 'knock') p.act = null;
      p.block = false;
      hitPlayer(999, 200, { unblock: true, heavy: true });
      F.shake = 1.6;
      thunder(0.9);
      redFlash(0.5, 600);
    }
    if (d.t > 2) F.doom = null;
  }
  [p, b].forEach((f) => {
    f.flash = Math.max(0, f.flash - dt);
    f.inv = Math.max(0, f.inv - dt);
    if (f.lagT > 0) f.lagT -= dt;
    else f.lag = Math.max(f.hp, f.lag - dt * 40);
  });

  /* -- the player -- */
  if (p.buf) {
    p.buf.t -= dt;
    if (p.buf.t <= 0) p.buf = null;
  }
  if (F.jumpBuf > 0) F.jumpBuf -= dt;
  const ground = p.z <= 0;
  if (p.act) {
    const a = p.act;
    a.t += dt;
    if (a.dash && a.t > a.dash[0] && a.t < a.dash[1]) p.vx = p.face * a.dash[2];
    else if (a.step && a.hit && a.t < a.hit[1]) p.vx = p.face * a.step;
    if (a.hit && !a.hitDone && a.t >= a.hit[0] && a.t <= a.hit[1] && live) {
      const J = rig(p, F.half ? RIG_PA : RIG_P, sampleAct(p)),
        bb = boxOf(b, RIG_B);
      const pts =
        a.limb === 'axe'
          ? [0.35, 0.55, 0.75, 0.9, 1].map((u) => [
              J.W1[0] + (J.tip[0] - J.W1[0]) * u,
              J.W1[1] + (J.tip[1] - J.W1[1]) * u,
            ])
          : [J[a.limb]];
      const pt = pts.find((q) => inBox(q, bb, 9));
      if (pt && !(b.act && b.act.inv)) {
        a.hitDone = true;
        hitBoss(a, pt);
      }
    }
    if (a.name === 'knock' && a.t > 0.4 && a.t < 0.5 && p.z <= 0) {
      sparks(p.x, -2, '#8a6a5a', 8, 120);
    }
    if (a.t >= a.dur) {
      if (a.name === 'knock') {
        startAct(p, 'getup', {
          dur: 0.5,
          keys: [
            [0.25, PP.getup],
            [0.5, PP.stand],
          ],
        });
        p.inv = 0.9;
      } else p.act = null;
    }
    if (a.name === 'dodge') {
      p.vx = a.dodge * 430 * (1 - (a.t / a.dur) * 0.55);
      if (Math.floor(a.t / 0.05) !== Math.floor((a.t - dt) / 0.05))
        F.ghosts.push({ pose: Object.assign({}, p.pose), x: p.x, z: p.z, face: p.face, life: 0.3 });
    }
    // a dodge can cut off the end of any strike
    if (live && p.act && p.buf && p.buf.k === 'dodge' && p.z <= 0 && p.act.hit && p.act.t >= p.act.hit[1]) {
      p.buf = null;
      startDodge(p, F);
    }
    // chains: a buffered press late in a strike flows into the next one
    if (live && p.act && p.buf && p.buf.k !== 'dodge' && p.act.cancel != null && p.act.t >= p.act.cancel) {
      const k = p.buf.k,
        cur = p.act;
      const nx =
        k === 'spec' ? (p.en >= 100 ? 'special' : null) : k === cur.kind ? cur.next : k === 'punch' ? 'jab' : 'kick';
      if (nx && PMOVES[nx]) {
        p.buf = null;
        p.face = Math.sign(b.x - p.x) || p.face;
        pStart(p, nx);
      }
    }
  }
  p.block = false;
  if (live && !p.act) {
    p.face = Math.sign(b.x - p.x) || p.face;
    if (p.buf) {
      const k = p.buf.k;
      if (k === 'dodge') {
        p.buf = null;
        if (ground) startDodge(p, F);
      } else if (k === 'spec') {
        if (p.en >= 100 && ground) {
          p.buf = null;
          pStart(p, 'special');
        } else p.buf = null;
      } else if (!ground) {
        if (!p.airUsed) {
          p.airUsed = true;
          p.buf = null;
          pStart(p, k === 'kick' ? 'akick' : 'apunch');
        } else p.buf = null;
      } else {
        p.buf = null;
        pStart(p, k === 'kick' ? 'kick' : 'jab');
      }
    }
  }
  if (live && !p.act && ground && !(F.doom && F.doom.hit)) {
    const mv = (F.hold.r ? 1 : 0) - (F.hold.l ? 1 : 0);
    if (F.hold.block) {
      p.block = true;
      p.vx *= 0.5;
    } else {
      p.vx = mv * 165;
      if (mv) p.walk += dt * 9 * Math.sign(mv * p.face || 1);
      if (F.jumpBuf > 0) {
        F.jumpBuf = 0;
        p.vz = 590;
        p.z = 0.01;
        p.vx = mv * 190;
        p.airUsed = false;
        hiss(0.12, 0.05);
      }
    }
  }
  if (!live && !p.act && ground) p.vx *= Math.exp(-dt * 10);
  if (p.act && (p.act.name === 'hurt' || p.act.name === 'knock' || p.act.name === 'getup')) p.vx *= Math.exp(-dt * 4);
  else if (p.act && !p.act.dash && p.act.name !== 'dodge' && !(p.act.step && p.act.hit && p.act.t < p.act.hit[1]))
    p.vx *= Math.exp(-dt * 12);
  // physics
  if (p.z > 0 || p.vz > 0) {
    p.vz -= GRAV * dt;
    p.z += p.vz * dt;
    if (p.z <= 0) {
      p.z = 0;
      p.vz = 0;
      sparks(p.x, -1, '#6a5a50', 5, 90);
      if (p.act && p.act.air) p.act = null;
    }
  }
  p.x += p.vx * dt;

  /* -- the Red Card -- */
  if (b.act) {
    const a = b.act;
    a.t += dt;
    b.guard = a.name === 'guard' ? 1 : 0;
    if (a.name === 'walk') {
      b.walkT -= dt;
      b.vx = b.face * b.walkDir * (b.enraged ? 100 : 74);
      b.walk += dt * 6 * b.walkDir;
      if (b.walkT <= 0 || (b.walkDir > 0 && Math.abs(p.x - b.x) < 125)) {
        b.act = null;
        b.think = rnd(0.1, 0.3);
      }
    }
    if (a.dash) {
      if (a.t > a.dash[0] && a.t < a.dash[1]) b.vx = b.face * a.dash[2];
    }
    if (a.tell && a.t >= a.tell[0] && a.t <= a.tell[1]) b.glow = Math.min(1, b.glow + dt * 3);
    else b.glow = Math.max(b.enraged ? 0.35 : 0.1, b.glow - dt * 2);
    if (a.hit && !a.hitDone && a.t >= a.hit[0] && a.t <= a.hit[1] && live) {
      const J = rig(b, RIG_B, sampleAct(b)),
        bx = boxOf(p, RIG_P);
      let hit = false;
      for (let i = 0; i <= 6 && !hit; i++) {
        const u = i / 6,
          pt = [J.grip[0] + (J.tip[0] - J.grip[0]) * u, J.grip[1] + (J.tip[1] - J.grip[1]) * u];
        if (inBox(pt, bx, 6)) hit = true;
      }
      if (hit) {
        a.hitDone = true;
        hitPlayer(a.dmg, a.push, { heavy: a.heavy, unblock: a.unblock });
      }
    }
    if (b.act !== a) {
      /* the move was cut off by a cutscene */
    } else if (a.wave && a.t - dt < a.wave && a.t >= a.wave) {
      const J = rig(b, RIG_B, sampleAct(b));
      F.waves.push({ x: J.tip[0], dir: b.face, life: 1.6, hit: false });
      F.shake = Math.max(F.shake, 1.1);
      thump();
      growl(0.5, 1);
      sparks(J.tip[0], -4, '#ff8a3a', 26, 320);
      buzz(70);
    }
    if (a.cards && b.act === a)
      a.cards.forEach((ct, i) => {
        if (a.t - dt < ct && a.t >= ct) {
          const J = rig(b, RIG_B, sampleAct(b));
          F.cards.push({ x: J.W2[0] + b.face * 12, y: [-74, -24, -74][i], vx: b.face * 450, rot: 0, life: 3 });
          hiss(0.16, 0.1);
        }
      });
    if (a.cast && b.act === a)
      a.cast.forEach((ct) => {
        if (a.t - dt < ct && a.t >= ct) {
          const J = rig(b, RIG_B, sampleAct(b));
          F.shots.push({ x: J.W2[0] + b.face * 10, y: -62, vx: b.face * (b.enraged ? 390 : 330), r: 13, life: 3 });
          hiss(0.3, 0.12);
        }
      });
    if (a.name === 'roar' && a.t - dt < 0.3 && a.t >= 0.3) {
      roar();
      growl(1.4, 1.5);
      F.shake = 1.4;
      buzz([100, 50, 140]);
      if (!F.result) {
        redFlash(0.55, 900);
        speak('Enough. Now you burn.', { force: true, who: 'The Red Card' });
        if (Math.abs(p.x - b.x) < 230) p.vx = Math.sign(p.x - b.x) * 380;
      }
      sparks(b.x, -90, '#ff5a2a', 40, 420);
    }
    if (a.t >= a.dur && a.name !== 'walk') {
      b.act = null;
      b.guard = 0;
      b.think =
        a.name === 'hurt'
          ? rnd(0.12, 0.3)
          : a.name === 'slash' && a.chain
            ? 0
            : b.enraged || F.phase === 1
              ? rnd(0.2, 0.45)
              : rnd(0.45, 0.85);
      if (a.name === 'slash' && a.chain && live) bStart(b, 'rise');
    }
    if (b.act && b.act.name !== 'walk' && b.act.name !== 'dash') b.vx *= Math.exp(-dt * 6);
  } else {
    b.guard = 0;
    b.vx *= Math.exp(-dt * 8);
    b.glow = Math.max(b.enraged ? 0.35 : 0.1, b.glow - dt * 2);
    if (!F.result) b.face = Math.sign(p.x - b.x) || b.face;
    if (live) {
      b.think -= dt;
      if (b.think <= 0) bossThink(b, p);
    }
  }
  if (F.result === 'lose' && !b.act && F.endT > 0.6) bStart(b, 'roar');
  b.x += b.vx * dt;

  /* -- bodies can't pass through each other, and the arena has walls -- */
  const minD = RIG_P.hw + RIG_B.hw;
  const rolling = p.act && p.act.name === 'dodge'; // a roll can pass right under him
  if (b.hp > 0 && !rolling && Math.abs(p.x - b.x) < minD) {
    const s = Math.sign(p.x - b.x) || -b.face,
      ov = minD - Math.abs(p.x - b.x);
    p.x += s * ov * 0.7;
    b.x -= s * ov * 0.3;
  }
  p.x = clamp(p.x, 22, AW - 22);
  b.x = clamp(b.x, 40, AW - 40);
  if (b.hp > 0 && !rolling && Math.abs(p.x - b.x) < minD - 1) {
    const s = Math.sign(p.x - b.x) || -b.face;
    b.x = clamp(p.x - s * minD, 40, AW - 40);
  }

  /* -- fireballs and the fire wave -- */
  F.shots = F.shots.filter((s) => {
    s.x += s.vx * dt;
    s.life -= dt;
    if (Math.random() < 0.9)
      F.parts.push({
        x: s.x - Math.sign(s.vx) * 8,
        y: s.y + rnd(-5, 5),
        vx: -s.vx * 0.15 + rnd(-20, 20),
        vy: rnd(-40, 10),
        life: 0,
        max: rnd(0.2, 0.4),
        r: rnd(1.5, 3.5),
        c: '#ff7a2a',
      });
    const bx = boxOf(p, RIG_P);
    if (live && s.x > bx.x0 - s.r && s.x < bx.x1 + s.r && s.y > bx.y0 - s.r && s.y < bx.y1 + s.r) {
      hitPlayer(9, 160, { fromX: s.x - s.vx });
      sparks(s.x, s.y, '#ff9a4a', 16, 260);
      return false;
    }
    return s.life > 0 && s.x > -40 && s.x < AW + 40;
  });
  F.cards = F.cards.filter((c) => {
    // his red cards, spinning in
    c.x += c.vx * dt;
    c.rot += dt * 16;
    c.life -= dt;
    if (Math.random() < 0.7)
      F.parts.push({
        x: c.x,
        y: c.y + rnd(-4, 4),
        vx: -c.vx * 0.1,
        vy: rnd(-20, 20),
        life: 0,
        max: 0.3,
        r: rnd(1, 2.2),
        c: '#ff3a2a',
      });
    const bx = boxOf(p, RIG_P);
    if (live && c.x > bx.x0 - 10 && c.x < bx.x1 + 10 && c.y > bx.y0 - 10 && c.y < bx.y1 + 10) {
      hitPlayer(8, 150, { fromX: c.x - c.vx });
      sparks(c.x, c.y, '#ff5a4a', 12, 220);
      return false;
    }
    return c.life > 0 && c.x > -40 && c.x < AW + 40;
  });
  if (F.redPulse > 0) F.redPulse = Math.max(0, F.redPulse - dt * 0.9);
  if (F.bolt > 0) F.bolt = Math.max(0, F.bolt - dt * 2.4);
  else if (!reduce && Math.random() < dt / 8) {
    F.bolt = 1;
    F.boltX = rnd(0.1, 0.9);
    setTimeout(() => thunder(0.5), rnd(200, 700));
  }
  F.waves = F.waves.filter((w) => {
    w.x += w.dir * 380 * dt;
    w.life -= dt;
    if (live && !w.hit && p.z < 16 && Math.abs(p.x - w.x) < 18) {
      w.hit = true;
      hitPlayer(10, 180, { unblock: true, fromX: w.x - w.dir * 40 });
    }
    if (Math.random() < 0.8)
      F.parts.push({
        x: w.x + rnd(-8, 8),
        y: -rnd(2, 30),
        vx: rnd(-30, 30),
        vy: -rnd(60, 160),
        life: 0,
        max: rnd(0.25, 0.5),
        r: rnd(1.5, 3),
        c: '#ff6a24',
      });
    return w.life > 0 && w.x > -20 && w.x < AW + 20;
  });
  // the shadow in him smokes off his skin; embers fall off the Red Card
  if (!lowFx && Math.random() < 0.6)
    F.parts.push({
      x: p.x + rnd(-10, 10),
      y: -p.z - rnd(10, 95),
      vx: rnd(-15, 15),
      vy: -rnd(20, 60),
      life: 0,
      max: rnd(0.5, 1),
      r: rnd(2, 4.5),
      c: p.en >= 100 ? '#b07aff' : '#5a3a8a',
      soft: true,
    });
  if (b.hp > 0 && Math.random() < (b.enraged ? 0.9 : 0.5))
    F.parts.push({
      x: b.x + (Math.random() < 0.5 ? -1 : 1) * rnd(30, 60),
      y: -rnd(60, 190),
      vx: rnd(-20, 20),
      vy: -rnd(30, 90),
      life: 0,
      max: rnd(0.5, 1.1),
      r: rnd(0.6, 1.4),
      c: '#ff5a24',
    });
  if (b.hp <= 0 && b.act && b.act.t > 0.8)
    for (let i = 0; i < 4; i++)
      F.parts.push({
        x: b.x + rnd(-40, 40),
        y: -rnd(0, 120),
        vx: rnd(-40, 40),
        vy: -rnd(40, 160),
        life: 0,
        max: rnd(0.6, 1.4),
        r: rnd(1, 3),
        c: i % 2 ? '#ff7a2a' : '#ffd0a0',
      });
  F.parts = F.parts.filter((q) => {
    q.life += dt;
    q.x += q.vx * dt;
    q.y += q.vy * dt;
    q.vy += (q.soft ? -10 : 260) * dt;
    return q.life < q.max;
  });
  if (F.parts.length > 420) F.parts.splice(0, F.parts.length - 420);

  // poses
  [
    [p, F.half ? PSA : PS, RIG_P],
    [b, BS, RIG_B],
  ].forEach(([f, base, R]) => {
    if (f.act && f.act.keys) f.pose = sampleAct(f);
    else {
      let tgt = base;
      if (f === p && p.block) tgt = F.half ? PA.block : PP.block;
      else if (f === p && p.z > 0) tgt = PP.jump;
      else if (Math.abs(f.vx) > 30 && f.z <= 0) {
        const ph = f.walk,
          s = Math.sin(ph),
          sw = f === b ? 18 : 24;
        tgt = pose(base, {
          ft: base.ft * 0.3 + 8 + sw * s,
          fs: base.ft * 0.3 + sw * s - 14 * Math.max(0, Math.cos(ph)),
          bt: base.bt * 0.3 - 8 - sw * s,
          bs: base.bt * 0.3 - sw * s - 14 * Math.max(0, -Math.cos(ph)),
        });
      } else if (F.result === 'win' && f === p) tgt = PP.win;
      else tgt = pose(base, { hip: base.hip + Math.sin(G.anim * 3) * 1.4 });
      let cur = f.pose;
      if (cur.fix && !tgt.fix && Math.abs(cur.hipY - (-47 + (tgt.hip || 0))) < 2) {
        cur = Object.assign({}, cur);
        delete cur.fix;
        delete cur.hipY;
      }
      f.pose = mixPose(cur, tgt, 1 - Math.exp(-dt * 16));
    }
  });
  const Jt = rig(p, F.half ? RIG_PA : RIG_P, p.pose),
    pa = p.act,
    onP = !!(pa && pa.hit && pa.t >= pa.hit[0] - 0.04 && pa.t <= pa.hit[1] + 0.04);
  const LP = { W1: ['E1', 'W1'], W2: ['E2', 'W2'], foot1: ['k1', 'foot1'], axe: ['W1', 'tip'] }[pa && pa.limb] || [
    'E1',
    'W1',
  ];
  const g0 =
    pa && pa.limb === 'axe'
      ? [Jt.W1[0] + (Jt.tip[0] - Jt.W1[0]) * 0.58, Jt.W1[1] + (Jt.tip[1] - Jt.W1[1]) * 0.58]
      : Jt[LP[0]];
  F.ptrail.push({ g: g0, t: Jt[LP[1]], on: onP });
  if (F.ptrail.length > 6) F.ptrail.shift();
  // the blade's trail
  const Jb = rig(b, RIG_B, b.pose);
  F.trail.push({
    g: Jb.grip,
    t: Jb.tip,
    on: !!(b.act && b.act.hit && b.act.t >= b.act.hit[0] - 0.05 && b.act.t <= b.act.hit[1] + 0.05),
  });
  if (F.trail.length > 7) F.trail.shift();

  if (F.result) {
    F.endT += dt;
    if (F.result === 'win' && F.endT > 3.2) finishFight(true);
    if (F.result === 'lose' && F.endT > 3) finishFight(false);
  }
}
function finishFight(won) {
  const F = G.F;
  if (F.done) return;
  F.done = true;
  if (won) restorePitch();
  else {
    gState = 'over';
    G.canRestart = false;
    tone(0.6);
    hiss(0.5, 0.18);
    setTimeout(async () => {
      if (gState !== 'over') return;
      setStatic(true);
      await anim(staticCv, [{ opacity: 0 }, { opacity: 0.7, offset: 0.3 }, { opacity: 0.14 }], { duration: 520 });
      if (gState !== 'over') return;
      $('.go-kick').textContent = 'Red card · sent off';
      $('.go-title').textContent = 'The Red Card wins';
      $('.go-line').textContent =
        'Even 70% demon, he cut you down. Fight him again: block the slashes, jump the fireballs and the fire wave, and save your shadow for when he staggers.';
      gOver.hidden = false;
      G.canRestart = true;
      $('.again').focus({ preventScroll: true });
    }, 300);
  }
}

/* ---------- drawing the fight ---------- */
function drawArena(F, xl, xr, yt, yb, T) {
  // a red sky over the stadium
  let g = gx.createLinearGradient(0, yt, 0, 0);
  g.addColorStop(0, '#0a0202');
  g.addColorStop(0.55, '#2a0605');
  g.addColorStop(1, '#4a0c06');
  gx.fillStyle = g;
  gx.fillRect(xl, yt, xr - xl, -yt + 2);
  const mx = AW * 0.78,
    my = Math.max(yt + 40, -250);
  gx.save();
  gx.globalCompositeOperation = 'lighter';
  gx.globalAlpha = 0.5;
  gx.drawImage(RED_GLOW, mx - 70, my - 70, 140, 140);
  gx.restore();
  gx.fillStyle = '#ff4a30';
  gx.beginPath();
  gx.arc(mx, my, 14, 0, 6.283);
  gx.fill();
  // the stands, packed and screaming
  const sh = 120,
    sw = (CROWD.w * sh) / CROWD.h,
    sy0 = -150 - sh;
  if (CROWD.frames.length === CROWD.N) {
    const fi = Math.floor(T * (F.result === 'win' ? 9 : 3.4)) % CROWD.N,
      fr = CROWD.frames[fi];
    if (fr) for (let x = Math.floor(xl / sw) * sw; x < xr; x += sw) gx.drawImage(fr, x, sy0, sw + 0.5, sh);
  } else {
    gx.fillStyle = '#100808';
    gx.fillRect(xl, sy0, xr - xl, sh);
  }
  gx.fillStyle = 'rgba(70,0,0,.38)';
  gx.fillRect(xl, sy0, xr - xl, sh);
  const dim = F.fin ? F.fin.dim : 0;
  if (dim) {
    gx.fillStyle = `rgba(0,0,0,${dim * 0.7})`;
    gx.fillRect(xl, sy0, xr - xl, sh);
  }
  // the boards
  gx.fillStyle = '#0b0606';
  gx.fillRect(xl, -150, xr - xl, 18);
  gx.font = '700 9px ' + MONO;
  gx.textAlign = 'center';
  gx.textBaseline = 'middle';
  const words = ['RED CARD', 'NO SIGNAL', 'HOLLOW GROUND', 'SENT OFF', 'CH 404'];
  for (let i = Math.floor(xl / 110) - 1, x; (x = i * 110) < xr; i++) {
    gx.fillStyle = `rgba(255,${60 + 30 * Math.sin(T * 3 + i)},40,${0.55 + 0.35 * Math.sin(T * 5 + i * 2) ** 2})`;
    gx.fillText(words[((i % 5) + 5) % 5], x + 55, -141);
  }
  gx.textBaseline = 'alphabetic';
  // the pitch, seen side-on
  g = gx.createLinearGradient(0, -132, 0, yb);
  g.addColorStop(0, '#0d150d');
  g.addColorStop(0.6, '#152015');
  g.addColorStop(1, '#0a0f0a');
  gx.fillStyle = g;
  gx.fillRect(xl, -132, xr - xl, yb + 132);
  for (let i = Math.floor(xl / 60) - 2; i * 60 < xr + 60; i++) {
    if (i % 2) continue;
    const x = i * 60;
    gx.fillStyle = 'rgba(255,255,255,.025)';
    gx.beginPath();
    gx.moveTo(x + 18, -132);
    gx.lineTo(x + 48, -132);
    gx.lineTo(x + 70, yb);
    gx.lineTo(x - 10, yb);
    gx.closePath();
    gx.fill();
  }
  gx.strokeStyle = 'rgba(230,220,200,.18)';
  gx.lineWidth = 1.2;
  gx.beginPath();
  gx.moveTo(xl, -110);
  gx.lineTo(xr, -110);
  gx.stroke();
  // red floodlight beams
  gx.save();
  gx.globalCompositeOperation = 'lighter';
  [
    [xl + 30, 1],
    [xr - 30, -1],
  ].forEach(([x, s]) => {
    const bg = gx.createLinearGradient(x, sy0, x + s * 220, 0);
    bg.addColorStop(0, `rgba(255,60,30,${0.22 * (1 - dim)})`);
    bg.addColorStop(1, 'rgba(255,40,20,0)');
    gx.fillStyle = bg;
    gx.beginPath();
    gx.moveTo(x, sy0 + 8);
    gx.lineTo(x + s * 330, 0);
    gx.lineTo(x + s * 110, 0);
    gx.closePath();
    gx.fill();
  });
  gx.restore();
  // scorched cracks glowing where they stand
  gx.save();
  gx.globalCompositeOperation = 'lighter';
  gx.globalAlpha = 0.45 + 0.15 * Math.sin(T * 2);
  gx.drawImage(RED_GLOW, F.b.x - 120, -18, 240, 36);
  gx.globalAlpha = 0.35;
  gx.drawImage(PURPLE_GLOW, F.p.x - 60, -12, 120, 24);
  gx.restore();
  // lightning over the stands, and in round one, something watching from inside it
  if (F.bolt > 0.35) {
    const a = (F.bolt - 0.35) / 0.65,
      bx0 = xl + F.boltX * (xr - xl);
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    gx.fillStyle = `rgba(190,170,255,${a * 0.22})`;
    gx.fillRect(xl, yt, xr - xl, -yt - 150);
    gx.strokeStyle = `rgba(235,225,255,${a})`;
    gx.lineWidth = 2;
    gx.beginPath();
    let lx = bx0,
      ly = yt;
    gx.moveTo(lx, ly);
    while (ly < -270) {
      lx += Math.sin(ly * 0.37 + F.boltX * 40) * 18;
      ly += 22;
      gx.lineTo(lx, ly);
    }
    gx.stroke();
    if (!F.half && !reduce) {
      gx.globalAlpha = a * 0.8;
      gx.fillStyle = '#e8d8ff';
      gx.shadowColor = '#9b5cff';
      gx.shadowBlur = 18 * V.dpr;
      for (const sg of [-1, 1]) {
        gx.beginPath();
        gx.ellipse(AW / 2 + sg * 46, yt + 70, 26, 4.5, sg * 0.12, 0, 6.283);
        gx.fill();
      }
      gx.shadowBlur = 0;
      gx.globalCompositeOperation = 'source-over';
      gx.fillStyle = '#12001e';
      for (const sg of [-1, 1]) {
        gx.beginPath();
        gx.ellipse(AW / 2 + sg * 46, yt + 70, 1.6, 4.2, 0, 0, 6.283);
        gx.fill();
      }
    }
    gx.restore();
  }
  // rain
  gx.strokeStyle = 'rgba(200,210,235,.13)';
  gx.lineWidth = 0.8;
  gx.beginPath();
  const rw = xr - xl,
    rh = -yt + 40;
  for (let i = 0; i < (lowFx ? 50 : 110); i++) {
    const s1 = (i * 0.618034) % 1,
      s2 = (i * 0.3779) % 1,
      x = xl + ((s1 * rw + T * 70) % rw),
      y = yt + ((s2 * rh + T * 540) % rh);
    gx.moveTo(x, y);
    gx.lineTo(x - 5, y + 15);
  }
  gx.stroke();
}
function drawFight() {
  const F = G.F,
    { dpr } = V,
    T = G.anim,
    p = F.p,
    b = F.b;
  gx.setTransform(1, 0, 0, 1, 0, 0);
  gx.clearRect(0, 0, gcv.width, gcv.height);
  const fb = V.fbot - (coarse && !V.overlay ? V.pad : 0); // on an upright phone the fighters stand above the thumb band, not under it
  const top = V.ftop + 34,
    avail = Math.max(120, fb - top),
    ks = Math.min(avail / 262, V.w / 640),
    ox = (V.w - AW * ks) / 2,
    gyP = fb - 18 * ks;
  const shx = F.shake && !reduce ? (Math.random() - 0.5) * F.shake * 10 : 0,
    shy = F.shake && !reduce ? (Math.random() - 0.5) * F.shake * 7 : 0;
  gx.setTransform(dpr * ks, 0, 0, dpr * ks, (ox + shx) * dpr, (gyP + shy) * dpr);
  if (F.zoom && !reduce) {
    const z = F.zoom,
      k = 1 + (z.k - 1) * Math.sin(Math.PI * Math.min(1, 1 - z.t / z.max) * 0.5 + Math.PI * 0.5);
    gx.translate(z.x, z.y);
    gx.scale(k, k);
    gx.translate(-z.x, -z.y);
  }
  const xl = -ox / ks - 6,
    xr = (V.w - ox) / ks + 6,
    yt = -gyP / ks - 6,
    yb = (V.h - gyP) / ks + 6;
  drawArena(F, xl, xr, yt, yb, T);
  if (F.cut && F.cut.dark) {
    // the dark she comes out of
    gx.fillStyle = `rgba(14,3,24,${F.cut.dark})`;
    gx.fillRect(xl, yt, xr - xl, yb - yt);
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    gx.globalAlpha = F.cut.dark;
    for (let i = 0; i < 5; i++)
      gx.drawImage(PURPLE_GLOW, p.x - 160 + i * 70 + Math.sin(T + i) * 20, -50 - (i % 2) * 20, 140, 70);
    gx.restore();
  }
  if (F.fin && F.fin.dim) {
    gx.fillStyle = `rgba(0,0,0,${F.fin.dim * 0.45})`;
    gx.fillRect(xl, yt, xr - xl, yb - yt);
  }
  if (F.doom) {
    // his last word in round one: a pillar you can't escape
    const d = F.doom,
      a = d.t < 1.3 ? 0.5 + 0.5 * Math.sin(T * 20) : Math.max(0, 1 - (d.t - 1.3) / 0.7);
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    gx.globalAlpha = a;
    gx.strokeStyle = '#ff3a1a';
    gx.lineWidth = 2;
    gx.beginPath();
    gx.ellipse(d.x, 0, 34, 7, 0, 0, 6.283);
    gx.stroke();
    if (d.t >= 1.3) {
      const g2 = gx.createLinearGradient(0, 0, 0, yt);
      g2.addColorStop(0, 'rgba(255,120,60,.9)');
      g2.addColorStop(1, 'rgba(255,20,0,0)');
      gx.fillStyle = g2;
      gx.fillRect(d.x - 26, yt, 52, -yt);
    }
    gx.restore();
  }
  if (F.cut && (G.lord > 0 || G.lordEyes > 0)) {
    // the Static Queen, rising behind him and pouring into him
    const c = F.cut,
      back = p.x - p.face * 36,
      L = 0.42 * (1 - c.merge * 0.8);
    const qx = back + (p.x - back) * c.merge,
      headY = -50 - c.rise * 140 + c.merge * 100;
    F.qA = { x: qx, headY, base: 0, L, mouthY: headY + 22 * L };
    gx.save();
    drawLord();
    gx.restore();
  }
  // shadows on the turf
  gx.fillStyle = 'rgba(0,0,0,.5)';
  [
    [p, 22],
    [b, 46],
  ].forEach(([f, w]) => {
    const s = 1 / (1 + f.z / 120);
    gx.beginPath();
    gx.ellipse(f.x, 1, w * s, 5 * s, 0, 0, 6.283);
    gx.fill();
  });
  // the fire wave along the ground
  F.waves.forEach((w) => {
    for (let i = 0; i < 3; i++)
      drawFlame(w.x - w.dir * i * 10, 0, 22 - i * 5, 46 - i * 10 + Math.sin(T * 30 + i) * 6, T * 20 + i);
  });
  // the Red Card
  const bAlpha = b.hp <= 0 && b.act ? Math.max(0, 1 - Math.max(0, b.act.t - 1.2) / 1.6) : 1;
  const Jb = rig(b, RIG_B, b.pose);
  if (bAlpha > 0) {
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    gx.globalAlpha = (0.35 + 0.35 * b.glow) * bAlpha;
    gx.drawImage(RED_GLOW, b.x - 110, -230, 220, 250);
    gx.restore();
    // the sword's trail through a swing
    const tr = F.trail.filter((q) => q.on);
    if (tr.length > 1) {
      gx.save();
      gx.globalCompositeOperation = 'lighter';
      gx.fillStyle = 'rgba(255,80,30,.28)';
      gx.beginPath();
      gx.moveTo(tr[0].g[0], tr[0].g[1]);
      tr.forEach((q) => gx.lineTo(q.t[0], q.t[1]));
      for (let i = tr.length - 1; i >= 0; i--) gx.lineTo(tr[i].g[0], tr[i].g[1]);
      gx.closePath();
      gx.fill();
      gx.restore();
    }
    gx.save();
    gx.globalAlpha = bAlpha;
    if (b.hp > 0 || (b.act && b.act.t < 1.2)) drawSword(Jb, b.glow, T);
    drawRig(b, RIG_B, Jb, {
      boss: true,
      body: '#0d0303',
      rim: b.enraged ? 'rgba(255,90,40,1)' : 'rgba(255,60,30,.9)',
      eye: '#ffe0c8',
      flash: b.flash > 0,
      alpha: bAlpha,
    });
    gx.restore();
    if (b.act && b.act.unblock && b.act.tell && b.act.t < b.act.tell[1]) {
      // the tell for the smash you can't block
      gx.save();
      gx.font = 'italic 700 34px Georgia,serif';
      gx.textAlign = 'center';
      gx.shadowColor = '#ff2a10';
      gx.shadowBlur = 14 * dpr;
      gx.fillStyle = '#ffd0b0';
      gx.fillText('!', b.x, -RIG_B.ht - 40);
      gx.restore();
    }
    if (b.act && b.act.name === 'cast' && b.act.t < b.act.cast[0] + 0.05) {
      // the fireball forming in his hand
      const J = Jb,
        s = 0.4 + 0.6 * Math.min(1, b.act.t / b.act.cast[0]);
      gx.save();
      gx.globalCompositeOperation = 'lighter';
      gx.drawImage(EMBER_GLOW, J.W2[0] - 26 * s, J.W2[1] - 30 * s, 52 * s, 52 * s);
      gx.restore();
    }
  }
  // the player, in shadow form, and later half demon with the axe
  const RP = F.half ? RIG_PA : RIG_P,
    Jp = rig(p, RP, p.pose);
  F.ghosts.forEach((g) => {
    const f = { x: g.x, z: g.z, face: g.face };
    drawRig(f, RP, rig(f, RP, g.pose), {
      boss: false,
      ghost: true,
      body: 'rgba(90,50,160,.5)',
      rim: 'rgba(190,140,255,.6)',
      eye: '#f2e6ff',
      alpha: (g.life / 0.3) * 0.5,
    });
  });
  const ptr = F.ptrail.filter((q) => q.on);
  if (ptr.length > 1) {
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    gx.fillStyle = F.half ? 'rgba(190,130,255,.32)' : 'rgba(170,120,255,.22)';
    gx.beginPath();
    gx.moveTo(ptr[0].g[0], ptr[0].g[1]);
    ptr.forEach((q) => gx.lineTo(q.t[0], q.t[1]));
    for (let i = ptr.length - 1; i >= 0; i--) gx.lineTo(ptr[i].g[0], ptr[i].g[1]);
    gx.closePath();
    gx.fill();
    gx.restore();
  }
  if (F.half > 0)
    drawAxe(
      Jp,
      F.half,
      T,
      p.act && p.act.limb === 'axe' && p.act.hit && p.act.t >= p.act.hit[0] - 0.05 && p.act.t <= p.act.hit[1],
    );
  gx.save();
  gx.globalCompositeOperation = 'lighter';
  gx.globalAlpha = p.en >= 100 ? 0.6 + 0.25 * Math.sin(T * 8) : 0.3;
  gx.drawImage(PURPLE_GLOW, p.x - 55, -p.z - 120, 110, 130);
  gx.restore();
  const blink =
    p.inv > 0 && p.act && p.act.name !== 'getup' && p.act.name !== 'knock' ? (Math.sin(T * 40) > 0 ? 0.5 : 1) : 1;
  drawRig(p, RP, Jp, {
    boss: false,
    body: '#08060c',
    rim: p.en >= 100 || F.half ? 'rgba(200,150,255,1)' : 'rgba(160,110,255,.9)',
    eye: '#f2e6ff',
    flash: p.flash > 0,
    alpha: blink,
  });
  if (F.half > 0) drawHalfDemon(p, Jp, F.half, T);
  if (F.ring > 0) {
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    gx.strokeStyle = `rgba(190,130,255,${F.ring})`;
    gx.lineWidth = 5 * F.ring;
    const r = (1 - F.ring) * 420;
    gx.beginPath();
    gx.ellipse(p.x, -2, r, r * 0.18, 0, 0, 6.283);
    gx.stroke();
    gx.restore();
  }
  if (F.fin && F.fin.r > 0 && !F.fin.ball && F.fin.t < 4.35) drawEnergyBall(F.fin.bx, F.fin.by, F.fin.r, T);
  if (F.fin && F.fin.ball) drawEnergyBall(F.fin.ball.x, F.fin.ball.y, F.fin.r, T);
  if (p.act && p.act.name === 'special' && p.act.t > 0.12 && p.act.t < 0.55) {
    // shadow fists streaming off him
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 5; i++) {
      const k = i / 5;
      gx.globalAlpha = 0.5 * (1 - k);
      gx.drawImage(PURPLE_GLOW, Jp.W1[0] - p.face * i * 16 - 16, Jp.W1[1] - 16 + Math.sin(T * 30 + i) * 4, 32, 32);
    }
    gx.restore();
  }
  // his red cards
  if (b.act && b.act.name === 'card' && b.act.t < 1.02) {
    const s = Math.min(1, b.act.t / 0.3);
    gx.save();
    gx.translate(Jb.W2[0], Jb.W2[1] - 14);
    gx.rotate(b.face * 0.15);
    gx.globalCompositeOperation = 'lighter';
    gx.globalAlpha = 0.7;
    gx.drawImage(RED_GLOW, -40, -46, 80, 92);
    gx.globalAlpha = 1;
    gx.globalCompositeOperation = 'source-over';
    gx.fillStyle = '#d0141c';
    gx.fillRect(-11 * s, -16 * s, 22 * s, 32 * s);
    gx.strokeStyle = '#ffd6c8';
    gx.lineWidth = 1.2;
    gx.strokeRect(-9 * s, -14 * s, 18 * s, 28 * s);
    gx.restore();
  }
  F.cards.forEach((c) => {
    gx.save();
    gx.translate(c.x, c.y);
    gx.rotate(c.rot);
    gx.globalCompositeOperation = 'lighter';
    gx.globalAlpha = 0.6;
    gx.drawImage(RED_GLOW, -22, -22, 44, 44);
    gx.globalAlpha = 1;
    gx.globalCompositeOperation = 'source-over';
    gx.fillStyle = '#d0141c';
    gx.fillRect(-6, -9, 12, 18);
    gx.strokeStyle = '#ffd6c8';
    gx.lineWidth = 0.8;
    gx.strokeRect(-5, -8, 10, 16);
    gx.restore();
  });
  // fireballs
  F.shots.forEach((s) => {
    gx.save();
    gx.globalCompositeOperation = 'lighter';
    gx.drawImage(EMBER_GLOW, s.x - 34, s.y - 34, 68, 68);
    gx.drawImage(RED_GLOW, s.x - 22, s.y - 22, 44, 44);
    gx.restore();
    const g = gx.createRadialGradient(s.x, s.y, 1, s.x, s.y, s.r);
    g.addColorStop(0, '#fff3d0');
    g.addColorStop(0.5, '#ffa040');
    g.addColorStop(1, 'rgba(255,60,10,0)');
    gx.fillStyle = g;
    gx.beginPath();
    gx.arc(s.x, s.y, s.r, 0, 6.283);
    gx.fill();
  });
  // sparks, smoke and embers
  gx.save();
  gx.globalCompositeOperation = 'lighter';
  F.parts.forEach((q) => {
    const a = 1 - q.life / q.max;
    if (q.ray) {
      gx.globalAlpha = 0.7 * (q.life / q.max + 0.2);
      gx.strokeStyle = q.c;
      gx.lineWidth = q.r;
      gx.beginPath();
      gx.moveTo(q.x, q.y);
      gx.lineTo(q.x - q.vx * 0.05, q.y - q.vy * 0.05);
      gx.stroke();
      return;
    }
    gx.globalAlpha = a * (q.soft ? 0.35 : 0.9);
    gx.fillStyle = q.c;
    gx.beginPath();
    gx.arc(q.x, q.y, q.r * (q.soft ? 1 + q.life * 2 : 1), 0, 6.283);
    gx.fill();
  });
  gx.restore();
  // damage numbers and the words that pop off a good move
  gx.save();
  gx.textAlign = 'center';
  F.nums.forEach((n) => {
    const a = 1 - n.t / 0.9;
    gx.globalAlpha = a;
    gx.font = `italic 700 ${n.big ? 22 : 15}px Georgia,serif`;
    gx.fillStyle = n.c;
    gx.strokeStyle = 'rgba(0,0,0,.7)';
    gx.lineWidth = 3;
    gx.strokeText(n.v, n.x, n.y - n.t * 40);
    gx.fillText(n.v, n.x, n.y - n.t * 40);
  });
  F.pops.forEach((q, i) => {
    const a = Math.min(1, (1.1 - q.t) * 3),
      s = 1 + Math.max(0, 0.3 - q.t) * 1.5;
    gx.globalAlpha = a;
    gx.font = `italic 700 ${Math.round((q.big ? 26 : 20) * s)}px Georgia,serif`;
    gx.shadowColor = '#9b5cff';
    gx.shadowBlur = 12 * dpr;
    gx.fillStyle = q.big ? '#ffe6a8' : '#f2e6ff';
    gx.fillText(q.w, p.x, -p.z - 128 - q.t * 26 - (q.big ? 22 : 0));
  });
  gx.restore();
  // fog low over the turf
  const fg = gx.createLinearGradient(0, -60, 0, yb);
  fg.addColorStop(0, 'rgba(60,10,10,0)');
  fg.addColorStop(1, 'rgba(40,6,6,.55)');
  gx.fillStyle = fg;
  gx.fillRect(xl, -60, xr - xl, yb + 60);
  if (!lowFx) postFx();
  if (F.redPulse > 0 && !reduce) {
    // the card is shown: the whole stadium goes red
    gx.setTransform(1, 0, 0, 1, 0, 0);
    const g = gx.createRadialGradient(
      gcv.width / 2,
      gcv.height / 2,
      gcv.height * 0.2,
      gcv.width / 2,
      gcv.height / 2,
      gcv.width * 0.7,
    );
    g.addColorStop(0, 'rgba(255,0,0,0)');
    g.addColorStop(1, `rgba(200,0,10,${F.redPulse * 0.55})`);
    gx.fillStyle = g;
    gx.fillRect(0, 0, gcv.width, gcv.height);
  }
  if (F.white > 0) {
    gx.setTransform(1, 0, 0, 1, 0, 0);
    gx.fillStyle = `rgba(255,250,255,${Math.min(1, F.white * 1.2)})`;
    gx.fillRect(0, 0, gcv.width, gcv.height);
  }
  drawFightHud(F);
  if (coarse) drawFightButtons(F);
}
function drawAxe(J, a, T, swinging) {
  // the shadow axe: a long haft and one great crescent bit
  const g = J.grip,
    d = J.SD,
    t = J.tip,
    n = [-d[1], d[0]],
    L = Math.hypot(t[0] - g[0], t[1] - g[1]),
    side = J.fa;
  const pt = (u, w) => [g[0] + d[0] * L * u + n[0] * w * side, g[1] + d[1] * L * u + n[1] * w * side];
  gx.save();
  gx.globalAlpha = a;
  gx.strokeStyle = '#120a1a';
  gx.lineWidth = 3.6;
  gx.lineCap = 'round';
  gx.beginPath();
  gx.moveTo(...pt(-0.22, 0));
  gx.lineTo(...pt(1.06, 0));
  gx.stroke();
  gx.strokeStyle = 'rgba(180,120,255,.5)';
  gx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    gx.beginPath();
    gx.moveTo(...pt(0.1 + i * 0.05, -2));
    gx.lineTo(...pt(0.12 + i * 0.05, 2));
    gx.stroke();
  }
  // the bit
  gx.beginPath();
  gx.moveTo(...pt(0.64, 2));
  gx.lineTo(...pt(0.6, 16));
  gx.quadraticCurveTo(...pt(0.78, 46), ...pt(1.02, 22));
  gx.lineTo(...pt(0.96, 2));
  gx.closePath();
  gx.fillStyle = '#16091f';
  gx.fill();
  gx.save();
  gx.globalCompositeOperation = 'lighter';
  gx.shadowColor = '#b06cff';
  gx.shadowBlur = (swinging ? 16 : 8) * V.dpr;
  gx.strokeStyle = `rgba(210,160,255,${0.6 + 0.3 * Math.sin(T * 6)})`;
  gx.lineWidth = swinging ? 2.6 : 1.6;
  gx.beginPath();
  gx.moveTo(...pt(0.6, 16));
  gx.quadraticCurveTo(...pt(0.78, 46), ...pt(1.02, 22));
  gx.stroke();
  gx.restore();
  // a hooked spike on the back and one at the top
  gx.fillStyle = '#16091f';
  gx.beginPath();
  gx.moveTo(...pt(0.74, -2));
  gx.lineTo(...pt(0.8, -16));
  gx.lineTo(...pt(0.86, -2));
  gx.closePath();
  gx.fill();
  gx.beginPath();
  gx.moveTo(...pt(1, -3));
  gx.lineTo(...pt(1.16, 0));
  gx.lineTo(...pt(1, 3));
  gx.closePath();
  gx.fill();
  gx.globalCompositeOperation = 'lighter';
  gx.globalAlpha = a * (swinging ? 0.8 : 0.35);
  const m = pt(0.8, 20);
  gx.drawImage(PURPLE_GLOW, m[0] - 34, m[1] - 34, 68, 68);
  gx.restore();
}
function drawHalfDemon(p, J, a, T) {
  // half of him belongs to the Queen now
  const back = -p.face;
  gx.save();
  gx.globalAlpha = a;
  gx.beginPath();
  gx.rect(back > 0 ? J.H[0] : J.H[0] - 300, J.H[1] - 300, 300, 400);
  gx.clip();
  gx.fillStyle = '#1e0a33';
  rigParts(J, RIG_PA, false).forEach((q) => {
    q();
    gx.fill();
  });
  gx.globalCompositeOperation = 'lighter';
  gx.strokeStyle = `rgba(200,140,255,${0.55 + 0.3 * Math.sin(T * 5)})`;
  gx.lineWidth = 1.1;
  const vein = (a1, b1) => {
    gx.beginPath();
    gx.moveTo(a1[0], a1[1]);
    for (let i = 1; i <= 5; i++) {
      const u = i / 5;
      gx.lineTo(a1[0] + (b1[0] - a1[0]) * u + Math.sin(i * 2.3) * 2.5, a1[1] + (b1[1] - a1[1]) * u);
    }
    gx.stroke();
  };
  vein(J.S, J.H);
  vein(J.S, J.E2);
  vein(J.E2, J.W2);
  vein(J.H, J.k2);
  vein(J.k2, J.f2);
  vein(J.N, J.C);
  gx.restore();
  gx.save();
  gx.globalAlpha = a;
  // one horn, on the side she took
  const hb = [J.C[0] + back * 3, J.C[1] - 6],
    pts = [];
  for (let i = 0; i <= 8; i++) {
    const u = i / 8;
    pts.push([hb[0] + back * (u * 12 + u * u * 6), hb[1] - u * 22 + u * u * 4]);
  }
  gx.fillStyle = '#1e0a33';
  taper(pts, 5, 0.4);
  gx.fill();
  gx.strokeStyle = 'rgba(200,150,255,.8)';
  gx.lineWidth = 0.8;
  gx.stroke();
  // claws on the back hand
  for (let i = -1; i <= 1; i++) {
    const w = J.W2;
    taper([w, [w[0] + p.face * 2 + i * 2.5, w[1] + 8], [w[0] + p.face * 5 + i * 4, w[1] + 13]], 2.2, 0.3);
    gx.fill();
  }
  // her eye burning in his face
  gx.globalCompositeOperation = 'lighter';
  const ex = J.C[0] + p.face * 3.5,
    ey = J.C[1] - 1;
  gx.drawImage(VIOLET_GLOW || PURPLE_GLOW, ex - 11, ey - 11, 22, 22);
  gx.restore();
}
function drawEnergyBall(x, y, r, T) {
  gx.save();
  gx.globalCompositeOperation = 'lighter';
  gx.drawImage(PURPLE_GLOW, x - r * 3, y - r * 3, r * 6, r * 6);
  gx.drawImage(PURPLE_GLOW, x - r * 1.8, y - r * 1.8, r * 3.6, r * 3.6);
  const g = gx.createRadialGradient(x, y, 1, x, y, r);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.45, '#e6d4ff');
  g.addColorStop(0.8, 'rgba(160,100,255,.8)');
  g.addColorStop(1, 'rgba(120,60,220,0)');
  gx.fillStyle = g;
  gx.beginPath();
  gx.arc(x, y, r, 0, 6.283);
  gx.fill();
  gx.strokeStyle = 'rgba(240,225,255,.85)';
  gx.lineWidth = 1.2; // crackling arcs
  for (let i = 0; i < 6; i++) {
    let a = T * 3 + i * 1.05 + Math.sin(T * 17 + i) * 0.4,
      px = x,
      py = y;
    gx.beginPath();
    gx.moveTo(px, py);
    for (let k = 1; k <= 5; k++) {
      px = x + (Math.cos(a + Math.sin(T * 29 + k * i) * 0.5) * r * 1.25 * k) / 5;
      py = y + (Math.sin(a + Math.cos(T * 23 + k) * 0.5) * r * 1.25 * k) / 5;
      gx.lineTo(px, py);
    }
    gx.stroke();
  }
  gx.restore();
}
function drawFightHud(F) {
  const { dpr } = V,
    p = F.p,
    b = F.b,
    T = G.anim;
  gx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const y = V.ftop + 6,
    m = 14,
    W = Math.min(V.w * 0.4, 440),
    h = 11;
  const bar = (x, frac, lag, col, right) => {
    gx.fillStyle = 'rgba(0,0,0,.65)';
    gx.fillRect(x - 2, y - 2, W + 4, h + 4);
    gx.strokeStyle = 'rgba(240,220,192,.35)';
    gx.lineWidth = 1;
    gx.strokeRect(x - 2.5, y - 2.5, W + 5, h + 5);
    const fx = (f) => (right ? x + W * (1 - f) : x);
    gx.fillStyle = '#f2e6dc';
    gx.fillRect(fx(lag), y, W * lag, h);
    gx.fillStyle = col;
    gx.fillRect(fx(frac), y, W * frac, h);
    gx.fillStyle = 'rgba(255,255,255,.18)';
    gx.fillRect(fx(frac), y, W * frac, 3);
  };
  bar(m, p.hp / 100, p.lag / 100, '#8e5cf0', false);
  bar(V.w - m - W, b.hp / BOSS_HP, b.lag / BOSS_HP, b.enraged ? '#ff3a1a' : '#c8261a', true);
  gx.font = `700 10px ${MONO}`;
  gx.textBaseline = 'top';
  gx.fillStyle = 'rgba(240,226,212,.9)';
  gx.textAlign = 'left';
  gx.fillText(F.half ? 'YOU · 70% DEMON' : 'YOU · SHADOW FORM', m, y + h + 6);
  gx.textAlign = 'right';
  gx.fillStyle = '#ffb3a0';
  gx.fillText(
    F.phase === 1 ? 'THE RED CARD · UNTOUCHABLE' : b.enraged ? 'THE RED CARD · ENRAGED' : 'THE RED CARD',
    V.w - m,
    y + h + 6,
  );
  // the shadow meter
  const ew = W * 0.5,
    ey = y + h + 22,
    full = p.en >= 100;
  gx.fillStyle = 'rgba(0,0,0,.6)';
  gx.fillRect(m - 1, ey - 1, ew + 2, 7);
  gx.fillStyle = full ? `rgba(${200 + 40 * Math.sin(T * 8)},160,255,1)` : '#6a44b8';
  gx.fillRect(m, ey, (ew * p.en) / 100, 5);
  gx.textAlign = 'left';
  gx.fillStyle = full ? '#e8d8ff' : 'rgba(200,180,240,.6)';
  gx.font = `700 9px ${MONO}`;
  gx.fillText(full ? (coarse ? 'SHADOW READY · TAP SHADOW' : 'SHADOW READY · PRESS E') : 'SHADOW', m + ew + 8, ey - 2);
  gx.textBaseline = 'alphabetic';
  // combo counter and style rank, down the right side
  if (F.intro <= 0 && !F.cut && !F.fin && !F.result) {
    const rx = V.w - m,
      ry = V.ftop + 74;
    if (F.combo >= 2) {
      gx.save();
      gx.textAlign = 'right';
      gx.font = `italic 700 ${Math.round(30 * (1 + F.comboPop * 0.25))}px Georgia,serif`;
      gx.shadowColor = '#9b5cff';
      gx.shadowBlur = 14 * dpr;
      gx.fillStyle = '#f2e6ff';
      gx.fillText(F.combo, rx - 52, ry + 4);
      gx.shadowBlur = 0;
      gx.font = `700 10px ${MONO}`;
      gx.fillStyle = 'rgba(230,215,255,.85)';
      gx.fillText('HITS', rx, ry);
      gx.restore();
    }
    if (F.style > 4) {
      const r = F.rank,
        nx = RANKS[r + 1],
        pr = nx ? (F.style - RANKS[r][0]) / (nx[0] - RANKS[r][0]) : 1;
      gx.save();
      gx.textAlign = 'right';
      gx.font = `italic 700 ${r >= 4 ? 44 : 38}px Georgia,serif`;
      gx.shadowColor = r >= 4 ? '#ffb43a' : '#9b5cff';
      gx.shadowBlur = 16 * dpr;
      gx.fillStyle = r >= 4 ? '#ffe6a8' : '#e8d8ff';
      gx.fillText(RANKS[r][1], rx, ry + 52);
      gx.shadowBlur = 0;
      gx.font = `700 10px ${MONO}`;
      gx.fillStyle = 'rgba(240,226,212,.9)';
      gx.fillText(RANKS[r][2].toUpperCase() + (r ? ` · +${r * 6}% DAMAGE` : ''), rx, ry + 68);
      gx.fillStyle = 'rgba(0,0,0,.5)';
      gx.fillRect(rx - 120, ry + 74, 120, 3);
      gx.fillStyle = r >= 4 ? '#ffc35a' : '#9b6cff';
      gx.fillRect(rx - 120, ry + 74, 120 * Math.min(1, pr), 3);
      gx.restore();
    }
  }
  // big words: the title card, FIGHT, and the ending
  const cx = V.w / 2,
    cy = V.ftop + (V.fbot - V.ftop) * 0.42;
  const big = (txt, sub, a, col, glow) => {
    if (a <= 0) return;
    gx.save();
    gx.globalAlpha = a;
    gx.textAlign = 'center';
    gx.font = `italic 700 ${Math.round(Math.min(96, V.w * 0.1))}px Georgia,serif`;
    gx.shadowColor = glow;
    gx.shadowBlur = 26 * dpr;
    gx.fillStyle = col;
    gx.fillText(txt, cx, cy);
    if (sub) {
      gx.shadowBlur = 0;
      gx.font = `700 12px ${MONO}`;
      gx.fillStyle = 'rgba(245,230,220,.85)';
      gx.fillText(sub, cx, cy + 30);
    }
    gx.restore();
  };
  if (F.intro > 0) {
    if (F.intro > 0.8)
      big(
        'The Red Card',
        F.again ? 'Round two' : 'He ate Demon FC. No ball now.',
        Math.min(1, (F.intro - 0.8) * 2.5),
        '#ffb3a0',
        '#ff1a0a',
      );
    else big('Fight', '', Math.min(1, F.intro * 3), '#f5efe5', '#9b5cff');
  }
  if (F.result === 'win') big('Sent off', 'The signal is coming back', Math.min(1, F.endT * 1.5), '#f5efe5', '#ff3a1a');
  if (F.cut && F.cut.t > 5.9)
    big(
      '70% demon',
      'Merged with the Static Queen',
      Math.min(1, (F.cut.t - 5.9) * 2, (9.6 - F.cut.t) * 2),
      '#e8d8ff',
      '#8a3cff',
    );
  if (F.phase === 1 && F.intro <= 0 && F.t < 7 && !F.cut) {
    gx.save();
    gx.globalAlpha = Math.min(1, 7 - F.t);
    gx.textAlign = 'center';
    gx.font = `700 11px ${MONO}`;
    gx.fillStyle = '#ffb3a0';
    gx.fillText('YOUR HANDS CAN BARELY SCRATCH HIM', cx, V.ftop + 70);
    gx.restore();
  }
  if (F.result === 'lose') big('Red card', '', Math.min(1, F.endT * 1.5), '#ffb3a0', '#ff1a0a');
  if (G.F.intro > 0 && G.F.intro < 2.8 && G.F.intro + 0 > 0) {
    gx.fillStyle = `rgba(0,0,0,${Math.max(0, (G.F.intro - 2.2) * 1.6)})`;
    if (!F.again) gx.fillRect(0, 0, V.w, V.h);
  }
  // how to fight, for the first few seconds
  if (F.hint > 0 && !coarse) {
    gx.save();
    gx.globalAlpha = Math.max(0, Math.min(1, F.hint, (9 - F.hint) * 2));
    gx.textAlign = 'center';
    gx.font = `700 11px ${MONO}`;
    gx.fillStyle = 'rgba(245,235,225,.9)';
    gx.fillText(
      (F.half
        ? '← → MOVE · ↑ JUMP · J AXE · K KICK · E SHADOW CHOP'
        : '← → MOVE · ↑ JUMP · J PUNCH · K KICK · E SHADOW') +
        ' · HOLD L OR ↓ BLOCK (TAP IT AS HE HITS TO PARRY) · SHIFT DODGE',
      cx,
      V.fbot - 12,
    );
    gx.restore();
  }
}
function drawFightButtons(F) {
  const { dpr } = V;
  gx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const held = new Set(Object.values(F.ptr));
  fightButtons().forEach((bt) => {
    const on = held.has(bt.id) || F.hold[bt.id],
      ready = bt.id === 'spec' && F.p.en >= 100;
    gx.globalAlpha = V.overlay ? 0.8 : 1;
    gx.fillStyle = on
      ? 'rgba(239,171,117,.4)'
      : ready
        ? `rgba(160,110,255,${0.35 + 0.2 * Math.sin(G.anim * 8)})`
        : 'rgba(8,9,11,.4)';
    gx.beginPath();
    gx.arc(bt.x, bt.y, bt.r, 0, 6.283);
    gx.fill();
    gx.strokeStyle = ready ? 'rgba(210,180,255,.9)' : 'rgba(240,220,192,.4)';
    gx.lineWidth = 1.5;
    gx.stroke();
    gx.fillStyle = bt.id === 'spec' && !ready ? 'rgba(245,239,229,.35)' : 'rgba(245,239,229,.9)';
    gx.font = `700 ${Math.round((bt.label.length > 2 ? 9 : 16) * Math.max(0.85, bt.sc || 1))}px ${MONO}`;
    gx.textAlign = 'center';
    gx.textBaseline = 'middle';
    gx.fillText(bt.label, bt.x, bt.y);
  });
  gx.textBaseline = 'alphabetic';
  gx.globalAlpha = 1;
}

function drawRestored(T) {
  // the lights come back up: warm floodlights, confetti, fireworks
  gx.setTransform(V.dpr, 0, 0, V.dpr, 0, 0);
  gx.globalCompositeOperation = 'soft-light';
  gx.fillStyle = 'rgba(255,238,205,.55)';
  gx.fillRect(0, 0, V.w, V.h);
  gx.globalCompositeOperation = 'screen';
  const g = gx.createLinearGradient(0, 0, 0, V.h);
  g.addColorStop(0, 'rgba(120,150,200,.18)');
  g.addColorStop(0.5, 'rgba(255,220,160,.08)');
  g.addColorStop(1, 'rgba(60,120,40,.12)');
  gx.fillStyle = g;
  gx.fillRect(0, 0, V.w, V.h);
  gx.globalCompositeOperation = 'lighter';
  for (let k = Math.floor(T / 1.3) - 1; k <= Math.floor(T / 1.3); k++) {
    const lt = T - k * 1.3;
    if (lt < 0 || lt > 1.6) continue;
    const h1 = Math.abs(Math.sin(k * 12.9898) * 43758.5453) % 1,
      h2 = Math.abs(Math.sin(k * 78.233) * 12345.678) % 1;
    const cx = V.w * (0.12 + h1 * 0.76),
      cy = V.h * (0.1 + h2 * 0.18),
      col = ['255,210,90', '120,210,255', '255,120,160', '150,255,150'][k & 3];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * 6.283,
        r = lt * 70;
      gx.fillStyle = `rgba(${col},${Math.max(0, 1 - lt / 1.6)})`;
      gx.beginPath();
      gx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r + lt * lt * 14, 2, 0, 6.283);
      gx.fill();
    }
  }
  gx.globalCompositeOperation = 'source-over';
  const cols = ['#ffd84a', '#ff5a5a', '#5ad1ff', '#7dff8a', '#ff9ae0', '#ffffff'];
  for (let i = 0; i < (lowFx ? 40 : 90); i++) {
    const s1 = (i * 0.618034) % 1,
      s2 = (i * 0.377) % 1,
      sp = 40 + s2 * 70;
    const x = s1 * V.w + Math.sin(T * 1.3 + i) * 16,
      y = ((T * sp + s2 * (V.h + 40)) % (V.h + 40)) - 20;
    gx.save();
    gx.translate(x, y);
    gx.rotate(T * 3 + i);
    gx.fillStyle = cols[i % 6];
    gx.fillRect(-3, -1.5, 6, 3);
    gx.restore();
  }
}
function gLoop(t) {
  if (gState === 'off') return;
  const dt = gLast ? Math.min(0.05, (t - gLast) / 1000) : 0;
  gLast = t;
  if (SPR.q.length) runBakes(gState === 'ready' || gState === 'evolve' ? 6 : 3);
  sampleFx(dt);
  if (dt) {
    fxEma = fxEma * 0.95 + dt * 0.05;
    if (!lowFx && fxEma > 0.034) {
      lowFx = true;
      const w = $('.aura-warp');
      if (w) w.style.display = 'none';
    }
  }
  if (G.F && (gState === 'fight' || gState === 'won' || gState === 'over')) {
    // 7–4: the fight with the Red Card
    if (gState === 'fight' && !G.paused) updateFight(dt);
    else G.anim += dt;
    if (G.F) drawFight();
    else drawWorld();
    gRAF = requestAnimationFrame(gLoop);
    return;
  }
  if (!G.paused && gState !== 'won' && gState !== 'over') update(dt);
  else if (gState === 'over' || gState === 'won') G.anim += dt;
  drawWorld();
  gRAF = requestAnimationFrame(gLoop);
}

/* ---------- drawing helpers ---------- */
let SHADE = true;
function hexMix(c, t) {
  if (typeof c !== 'string' || c[0] !== '#' || c.length !== 7) return null;
  const n = parseInt(c.slice(1), 16),
    m = (v) => Math.round(v + (255 - v) * t);
  return `rgb(${m(n >> 16)},${m((n >> 8) & 255)},${m(n & 255)})`;
}
function limb(x1, y1, x2, y2, w, c) {
  // a limb painted as a lit cylinder: outline, body, highlight, core shadow
  const seg = (ax, ay, bx, by) => {
    gx.beginPath();
    gx.moveTo(ax, ay);
    gx.lineTo(bx, by);
    gx.stroke();
  };
  const hi = SHADE && w >= 3 ? hexMix(c, 0.34) : null;
  if (!hi) {
    gx.strokeStyle = c;
    gx.lineWidth = w;
    seg(x1, y1, x2, y2);
    return;
  }
  const sb = gx.shadowBlur;
  gx.shadowBlur = 0;
  gx.strokeStyle = 'rgba(6,4,3,.82)';
  gx.lineWidth = w + 1.5;
  seg(x1, y1, x2, y2);
  gx.shadowBlur = sb;
  gx.strokeStyle = c;
  gx.lineWidth = w;
  seg(x1, y1, x2, y2);
  gx.shadowBlur = 0;
  const dx = x2 - x1,
    dy = y2 - y1,
    L = Math.hypot(dx, dy) || 1;
  let nx = -dy / L,
    ny = dx / L;
  if (ny > 0 || (ny === 0 && nx > 0)) {
    nx = -nx;
    ny = -ny;
  } // the side facing the floodlights
  const o = w * 0.24;
  gx.strokeStyle = hi;
  gx.lineWidth = w * 0.28;
  seg(x1 + nx * o, y1 + ny * o, x2 + nx * o, y2 + ny * o);
  gx.strokeStyle = 'rgba(0,0,0,.32)';
  gx.lineWidth = w * 0.3;
  seg(x1 - nx * o, y1 - ny * o, x2 - nx * o, y2 - ny * o);
  if (c === FUR || c === FURD) {
    // matted fur along the edge
    gx.strokeStyle = hexMix(c, 0.2);
    gx.lineWidth = 0.6;
    for (let i = 1; i < 6; i++) {
      const t = i / 6,
        px = x1 + dx * t,
        py = y1 + dy * t,
        j = Math.sin(x1 * 12.9 + y1 * 7.7 + i * 3.1);
      seg(
        px + nx * w * 0.38,
        py + ny * w * 0.38,
        px + nx * (w * 0.5 + 1.8) + (dx / L) * j * 1.4,
        py + ny * (w * 0.5 + 1.8) + (dy / L) * j * 1.4,
      );
    }
  }
  gx.shadowBlur = sb;
}
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
function repeat(period, offset, from, to, fn) {
  let x = -(((offset % period) + period) % period);
  for (; x < to; x += period) if (x + period > from) fn(x);
}

function drawFlame(x, y, w, h, t) {
  const gr = gx.createLinearGradient(0, y, 0, y - h);
  gr.addColorStop(0, '#ffe6a8');
  gr.addColorStop(0.45, '#ff8a2a');
  gr.addColorStop(1, 'rgba(255,60,10,0)');
  gx.fillStyle = gr;
  gx.beginPath();
  gx.moveTo(x - w / 2, y);
  gx.quadraticCurveTo(x - w / 2, y - h * 0.55, x + Math.sin(t) * w * 0.3, y - h);
  gx.quadraticCurveTo(x + w / 2, y - h * 0.55, x + w / 2, y);
  gx.fill();
}

function drawPlayer(P, gy) {
  const x = P.x,
    base = gy - P.y;
  const { skin, skinD, kit, kitD, kitDD, sock, boot } = P.evo ? HERO_DARK : HERO_KIT;
  let hip,
    sh,
    legs = [],
    arms = [],
    head,
    pose = 'run';
  if (P.dead) pose = 'dead';
  else if (gState === 'ready' || P.idle) pose = 'idle';
  else if (P.slide) pose = 'slide';
  else if (!P.onGround) pose = 'jump';

  gx.save();
  gx.lineCap = 'round';
  gx.lineJoin = 'round';
  if (pose === 'dead') {
    gx.translate(x, base - 3);
    gx.rotate(-1.38);
    gx.translate(-x, -(base - 3));
  }
  gx.shadowColor = P.evo ? 'rgba(170,90,255,.8)' : 'rgba(255,130,50,.45)';
  gx.shadowBlur = (P.evo ? 11 : 7) * V.dpr;

  if (pose === 'slide') {
    hip = [x - 6, base - 11];
    sh = [x - 25, base - 25];
    legs = [
      { k: [x + 12, base - 8], f: [x + 31, base - 5] },
      { k: [x + 3, base - 2], f: [x - 8, base - 2] },
    ];
    arms = [
      { e: [x - 33, base - 14], h: [x - 37, base - 3] },
      { e: [x - 30, base - 16], h: [x - 41, base - 7] },
    ];
    head = [x - 30, base - 33];
  } else if (pose === 'jump') {
    hip = [x, base - 40];
    sh = [x + 5, base - 63];
    legs = [
      { k: [x + 14, base - 30], f: [x + 8, base - 16] },
      { k: [x + 6, base - 26], f: [x - 7, base - 15] },
    ];
    arms = [
      { e: [x + 15, base - 66], h: [x + 23, base - 75] },
      { e: [x - 8, base - 63], h: [x - 15, base - 71] },
    ];
    head = [x + 8, base - 72];
  } else if (pose === 'idle') {
    const br = Math.sin(G.anim * 2.2) * 0.8;
    hip = [x, base - 38 + br * 0.3];
    sh = [x + 1, base - 62 + br];
    legs = [
      { k: [x + 10, base - 22], f: [x + 15, base - 15] },
      { k: [x - 3, base - 19], f: [x - 5, base] },
    ]; // front foot up on the ball
    arms = [
      { e: [sh[0] + 10, sh[1] + 9], h: [hip[0] + 5, hip[1] - 5] },
      { e: [sh[0] - 9, sh[1] + 9], h: [hip[0] - 4, hip[1] - 5] },
    ]; // hands on hips
    head = [sh[0] + 1, sh[1] - 10];
  } else {
    const ph = P.phase,
      bob = Math.abs(Math.sin(ph)) * 2.2;
    hip = [x, base - 38 - bob];
    sh = [x + 5, base - 61 - bob];
    for (let i = 0; i < 2; i++) {
      const a = Math.sin(ph + i * Math.PI),
        c = Math.cos(ph + i * Math.PI);
      const th = a * 0.8,
        k = [hip[0] + Math.sin(th) * 19, hip[1] + Math.cos(th) * 19];
      const sa = th - (0.25 + 0.95 * Math.max(0, c));
      legs.push({ k, f: [k[0] + Math.sin(sa) * 19, Math.min(base, k[1] + Math.cos(sa) * 19)] });
      const aa = -a * 0.85,
        e = [sh[0] + Math.sin(aa) * 12, sh[1] + Math.cos(aa) * 12];
      arms.push({ e, h: [e[0] + Math.sin(aa + 1.3) * 10, e[1] + Math.cos(aa + 1.3) * 10] });
    }
    head = [sh[0] + 3, sh[1] - 10];
  }

  const leg = (l, back) => {
    const m = lerp(hip, l.k, 0.5);
    limb(hip[0], hip[1], m[0], m[1], 10, back ? kitDD : kitD); // shorts
    limb(m[0], m[1], l.k[0], l.k[1], 7, back ? skinD : skin); // thigh
    const s1 = lerp(l.k, l.f, 0.25);
    limb(l.k[0], l.k[1], s1[0], s1[1], 6.4, back ? skinD : skin);
    limb(s1[0], s1[1], l.f[0], l.f[1], 6.4, back ? '#bfb6a6' : sock); // sock
    limb(l.f[0] - 1, l.f[1] - 1, l.f[0] + 5, l.f[1] - 0.5, 5, boot); // boot
  };
  const arm = (a, back) => {
    const m = lerp(sh, a.e, 0.45);
    limb(sh[0], sh[1], m[0], m[1], 8, back ? kitDD : kitD); // sleeve
    limb(m[0], m[1], a.e[0], a.e[1], 5.4, back ? skinD : skin);
    limb(a.e[0], a.e[1], a.h[0], a.h[1], 4.8, back ? skinD : skin);
  };
  leg(legs[1], true);
  arm(arms[1], true);
  const sg = gx.createLinearGradient(hip[0], hip[1], sh[0], sh[1]);
  sg.addColorStop(0, kitD);
  sg.addColorStop(1, kit);
  gx.save();
  gx.shadowBlur = 0;
  gx.strokeStyle = 'rgba(6,4,3,.82)';
  gx.lineWidth = 17.6;
  gx.beginPath();
  gx.moveTo(hip[0], hip[1] - 2);
  gx.lineTo(sh[0], sh[1]);
  gx.stroke();
  gx.restore();
  limb(hip[0], hip[1] - 2, sh[0], sh[1], 16, sg); // shirt
  {
    const sbk = gx.shadowBlur;
    gx.shadowBlur = 0;
    gx.strokeStyle = 'rgba(0,0,0,.22)';
    gx.lineWidth = 4.5;
    gx.beginPath();
    gx.moveTo(hip[0] - 4, hip[1] - 2);
    gx.lineTo(sh[0] - 5, sh[1] + 1);
    gx.stroke();
    gx.strokeStyle = 'rgba(255,250,240,.25)';
    gx.lineWidth = 2;
    gx.beginPath();
    gx.moveTo(hip[0] + 4.5, hip[1] - 4);
    gx.lineTo(sh[0] + 4, sh[1] + 2);
    gx.stroke();
    gx.shadowBlur = sbk;
  }
  gx.shadowBlur = 0;
  gx.fillStyle = 'rgba(70,52,36,.55)'; // mud on the kit
  [
    [0.3, -3],
    [0.55, 3],
    [0.75, -1],
  ].forEach(([t, o]) => {
    const m = lerp(hip, sh, t);
    gx.beginPath();
    gx.arc(m[0] + o, m[1], 1.1, 0, 6.283);
    gx.fill();
  });
  if (pose === 'run' || pose === 'idle' || pose === 'jump') {
    const m = lerp(hip, sh, 0.58);
    gx.fillStyle = '#1b1712';
    gx.font = 'bold 11px Georgia,serif';
    gx.textAlign = 'center';
    gx.fillText('1', m[0] - 5, m[1] + 4);
  }
  gx.shadowBlur = 7 * V.dpr;
  leg(legs[0], false);
  arm(arms[0], false);
  // head and messy dark hair
  gx.fillStyle = skin;
  gx.beginPath();
  gx.arc(head[0], head[1], 7.4, 0, 6.283);
  gx.fill();
  gx.shadowBlur = 0;
  {
    const hg = gx.createRadialGradient(head[0] + 2.5, head[1] - 3, 0.5, head[0], head[1], 8); // light from above, shadow at the jaw
    hg.addColorStop(0, 'rgba(255,236,214,.3)');
    hg.addColorStop(0.6, 'rgba(0,0,0,0)');
    hg.addColorStop(1, 'rgba(0,0,0,.4)');
    gx.fillStyle = hg;
    gx.beginPath();
    gx.arc(head[0], head[1], 7.4, 0, 6.283);
    gx.fill();
    gx.strokeStyle = 'rgba(6,4,3,.8)';
    gx.lineWidth = 1.1;
    gx.stroke();
  }
  gx.fillStyle = '#16100c';
  gx.beginPath();
  gx.arc(head[0] - 1, head[1] - 1.5, 7.6, Math.PI * 0.85, Math.PI * 2.05);
  for (let i = 0; i < 6; i++) {
    const an = Math.PI * (0.9 + i * 0.22);
    gx.lineTo(head[0] - 1 + Math.cos(an) * 10.5, head[1] - 2 + Math.sin(an) * 10.5);
    gx.lineTo(head[0] - 1 + Math.cos(an + 0.11) * 7, head[1] - 2 + Math.sin(an + 0.11) * 7);
  }
  gx.closePath();
  gx.fill();
  gx.strokeStyle = 'rgba(120,92,70,.45)';
  gx.lineWidth = 0.7; // a sheen in the hair
  for (let i = 0; i < 3; i++) {
    gx.beginPath();
    gx.arc(head[0] - 1, head[1] - 2, 5 + i * 1.6, Math.PI * (1.15 + i * 0.06), Math.PI * (1.55 + i * 0.05));
    gx.stroke();
  }
  gx.fillStyle = skinD;
  gx.beginPath();
  gx.arc(head[0] - 1.5, head[1] + 1, 1.6, 0, 6.283);
  gx.fill(); // ear
  if (P.evo) {
    gx.shadowColor = '#c27dff';
    gx.shadowBlur = 12 * V.dpr;
    gx.fillStyle = '#ead2ff';
    gx.beginPath();
    gx.arc(head[0] + 4.5, head[1] - 1, 1.5, 0, 6.283);
    gx.fill();
  } // eyes of the aura
  gx.restore();
}

function drawBall(bx, by, rot) {
  gx.save();
  gx.translate(bx, by);
  gx.rotate(rot);
  gx.shadowColor = 'rgba(0,0,0,.6)';
  gx.shadowBlur = 4 * V.dpr;
  const gr = gx.createRadialGradient(-2.5, -2.5, 1, 0, 0, 7.5);
  gr.addColorStop(0, '#efe3cc');
  gr.addColorStop(1, '#8f7c60');
  gx.fillStyle = gr;
  gx.beginPath();
  gx.arc(0, 0, 7, 0, 6.283);
  gx.fill();
  gx.shadowBlur = 0;
  gx.clip();
  gx.fillStyle = '#1d1814';
  gx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = i * 1.2566 - 1.57;
    gx.lineTo(Math.cos(a) * 2.8, Math.sin(a) * 2.8);
  }
  gx.fill();
  for (let i = 0; i < 5; i++) {
    const a = i * 1.2566 + 0.63;
    gx.beginPath();
    gx.arc(Math.cos(a) * 6.6, Math.sin(a) * 6.6, 2.2, 0, 6.283);
    gx.fill();
  }
  gx.restore();
}

function stripes(x1, y1, x2, y2, w) {
  limb(x1, y1, x2, y2, w, STRIPE_A);
  const dx = x2 - x1,
    dy = y2 - y1,
    len = Math.hypot(dx, dy) || 1;
  gx.save();
  gx.lineCap = 'butt';
  gx.shadowBlur = 0;
  SHADE = false;
  for (let i = 1; i <= 3; i++) {
    const t = i / 4,
      mx = x1 + dx * t,
      my = y1 + dy * t,
      px = (-dy / len) * w * 0.46,
      py = (dx / len) * w * 0.46;
    limb(mx - px, my - py, mx + px, my + py, w * 0.2, STRIPE_B);
  }
  SHADE = true;
  gx.restore();
}

function skull(hx, hy, kind, scale) {
  gx.save();
  gx.translate(hx, hy);
  gx.scale(-scale, scale); // drawn facing right, flipped to face the player
  gx.strokeStyle = BONE;
  gx.lineCap = 'round';
  if (kind === 'ram') {
    gx.lineWidth = 3.2;
    gx.beginPath();
    gx.arc(-3, -3, 6, Math.PI * 1.05, Math.PI * 2.55);
    gx.stroke();
  } else if (kind === 'antler') {
    gx.lineWidth = 1.8;
    gx.beginPath();
    gx.moveTo(-2, -6);
    gx.lineTo(-6, -21);
    gx.moveTo(-4, -13);
    gx.lineTo(-12, -17);
    gx.moveTo(-5, -18);
    gx.lineTo(-1, -25);
    gx.moveTo(2, -6);
    gx.lineTo(4, -19);
    gx.moveTo(3, -13);
    gx.lineTo(10, -16);
    gx.stroke();
  } else if (kind === 'ears') {
    gx.fillStyle = '#b8a27f';
    gx.beginPath();
    gx.ellipse(-4, -14, 2.6, 10, -0.25, 0, 6.283);
    gx.fill();
    gx.beginPath();
    gx.ellipse(0, -14, 2.4, 9, 0.15, 0, 6.283);
    gx.fill();
  }
  gx.fillStyle = FURD;
  gx.beginPath();
  gx.ellipse(-4, 4, 8, 7, 0, 0, 6.283);
  gx.fill(); // shaggy ruff
  const gr = gx.createLinearGradient(0, -7, 0, 7);
  gr.addColorStop(0, '#ecdcbd');
  gr.addColorStop(1, '#a28d68');
  gx.fillStyle = gr;
  gx.beginPath();
  if (kind === 'beak') {
    gx.moveTo(-6, -6);
    gx.quadraticCurveTo(3, -9, 7, -3);
    gx.lineTo(19, 4);
    gx.lineTo(7, 4);
    gx.quadraticCurveTo(-6, 7, -7, 0);
  } else {
    gx.moveTo(-6, -6);
    gx.quadraticCurveTo(2, -9, 6, -4);
    gx.lineTo(15, 1);
    gx.quadraticCurveTo(15, 4, 11, 4);
    gx.lineTo(2, 6);
    gx.quadraticCurveTo(-6, 6, -7, 0);
  }
  gx.closePath();
  gx.fill();
  gx.fillStyle = '#120b08';
  gx.beginPath();
  gx.ellipse(1, -2, 2.7, 2.1, 0, 0, 6.283);
  gx.fill();
  gx.shadowColor = EYE;
  gx.shadowBlur = 9 * V.dpr;
  gx.fillStyle = EYE;
  gx.beginPath();
  gx.arc(1.5, -2, 1.15, 0, 6.283);
  gx.fill();
  gx.restore();
}

function drawCroucher(o, gy) {
  const x = o.x,
    w = o.w,
    t = o.t,
    bob = Math.sin(t * 6) * 1.2,
    sw = Math.sin(t * 4 + 1) * 2;
  const hip = [x + w * 0.62, gy - 27 + bob],
    sh = [x + w * 0.34, gy - 46 + bob];
  gx.save();
  gx.lineCap = 'round';
  gx.lineJoin = 'round';
  gx.shadowColor = 'rgba(255,110,40,.35)';
  gx.shadowBlur = 6 * V.dpr;
  limb(hip[0], hip[1], hip[0] + 8, gy - 13, 6, FURD);
  limb(hip[0] + 8, gy - 13, hip[0] + 5, gy - 1, 5, FURD);
  limb(sh[0] + 2, sh[1] + 2, sh[0] - 3, gy - 21, 4.5, FURD);
  limb(sh[0] - 3, gy - 21, sh[0] - 8, gy - 5 + Math.sin(t * 4) * 1.5, 4, FURD);
  limb(hip[0] - 2, hip[1], hip[0] + 2, hip[1] + 6, 12, '#1a0f0b');
  stripes(hip[0], hip[1] - 2, sh[0], sh[1], 14);
  gx.strokeStyle = FURD;
  gx.lineWidth = 1.2; // tattered rags
  for (let i = 0; i < 4; i++) {
    const m = lerp(hip, sh, 0.2 + i * 0.18);
    gx.beginPath();
    gx.moveTo(m[0], m[1] + 5);
    gx.lineTo(m[0] + Math.sin(t * 5 + i) * 1.5, m[1] + 11);
    gx.stroke();
  }
  limb(hip[0], hip[1], hip[0] - 4, gy - 13, 6.5, FUR);
  limb(hip[0] - 4, gy - 13, hip[0] - 1, gy - 1, 5.5, FUR);
  limb(hip[0] - 2, gy - 1, hip[0] - 8, gy - 1, 3, '#140d09');
  limb(sh[0], sh[1] + 1, sh[0] - 9, gy - 24, 5, FUR);
  limb(sh[0] - 9, gy - 24, sh[0] - 14 + sw, gy - 8, 4.5, FUR);
  gx.strokeStyle = BONE;
  gx.lineWidth = 1.2;
  gx.shadowBlur = 0;
  for (let i = 0; i < 3; i++) {
    gx.beginPath();
    gx.moveTo(sh[0] - 14 + sw, gy - 8);
    gx.lineTo(sh[0] - 18 + sw + i * 2, gy - 3 + i);
    gx.stroke();
  }
  skull(sh[0] - 4, sh[1] - 7, o.head, 1.05);
  gx.restore();
}

function drawTackler(o, gy) {
  const x = o.x,
    w = o.w,
    t = o.t,
    hip = [x + w * 0.55, gy - 9],
    sh = [x + w * 0.8, gy - 24];
  gx.save();
  gx.lineCap = 'round';
  gx.lineJoin = 'round';
  gx.shadowColor = 'rgba(255,110,40,.35)';
  gx.shadowBlur = 6 * V.dpr;
  limb(sh[0], sh[1] + 2, x + w * 0.95, gy - 10, 4.5, FURD);
  limb(x + w * 0.95, gy - 10, x + w, gy - 1, 4, FURD);
  limb(hip[0], hip[1], hip[0] + 2, gy - 3, 6, FURD);
  limb(hip[0] + 2, gy - 3, hip[0] - 12, gy - 2, 5, FURD);
  stripes(hip[0], hip[1], sh[0], sh[1], 13);
  limb(hip[0], hip[1], x + w * 0.27, gy - 6, 7, FUR);
  limb(x + w * 0.27, gy - 6, x + 7, gy - 7, 6, FUR); // studs-up leg
  limb(x + 7, gy - 10, x + 2, gy - 4, 4.5, '#140d09');
  gx.fillStyle = BONE;
  [0, 1, 2].forEach((i) => {
    gx.beginPath();
    gx.arc(x + 1 + i * 0.5, gy - 9 + i * 2.5, 0.9, 0, 6.283);
    gx.fill();
  });
  const r = Math.sin(t * 9) * 2;
  limb(sh[0], sh[1], sh[0] - 6, sh[1] - 10 + r, 4.5, FUR);
  limb(sh[0] - 6, sh[1] - 10 + r, sh[0] - 14, sh[1] - 14 + r, 4, FUR);
  skull(sh[0] + 2, sh[1] - 8, o.head, 1);
  gx.restore();
}

if (
  'serviceWorker' in navigator &&
  window.self === window.top &&
  (location.protocol === 'https:' || location.hostname === 'localhost')
)
  navigator.serviceWorker.register('/sw.js').catch(() => {});
/* first paint: a short burst of static, then the picture tunes in */
setScene(false);
function tuneIn() {
  intro.classList.add('ready');
  if (reduce) return;
  setStatic(true);
  staticCv.style.opacity = 0.85;
  staticCv
    .animate([{ opacity: 0.85 }, { opacity: 0 }], { duration: 700, easing: 'ease-out', fill: 'forwards' })
    .finished.then(() => {
      setStatic(false);
      staticCv.style.opacity = '';
      cancel(staticCv);
    });
}
intro.complete ? tuneIn() : intro.addEventListener('load', tuneIn, { once: true });
foreshadow();
if (/^\/777\/?$/.test(location.pathname)) setTimeout(armRedCard, 1600);
