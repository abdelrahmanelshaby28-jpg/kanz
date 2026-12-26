/* Kanz play - the voice.
 *
 * One function for every sound in the play mode: the browser's own speech, no
 * files. The word the child hears is the word on the screen, read in the voice
 * the device has for that language: Egyptian Arabic if the device offers it,
 * otherwise the first Arabic voice, and for English the first en-US voice.
 *
 * iOS blocks speech until the page has been touched once, so the first tap
 * anywhere unlocks the voice with an empty utterance. After that every round can
 * speak by itself.
 *
 * If the device has no voice at all, nothing here throws and nothing on screen
 * changes: the text stays, the round works, the speaker button just does nothing.
 */
(function (g) {
  var MUTE_KEY = 'kanz.play.muted';
  var muted = false;
  try { muted = g.localStorage.getItem(MUTE_KEY) === '1'; } catch (e) { muted = false; }
  var unlocked = false;
  var last = { text: '', lang: '' };

  function synth() { return g.speechSynthesis || null; }

  function pickVoice(lang) {
    var s = synth();
    if (!s || !s.getVoices) return null;
    var voices = s.getVoices() || [];
    if (!voices.length) return null;
    var want = String(lang || 'ar-EG').toLowerCase();
    var base = want.slice(0, 2);
    /* exact tag first (ar-EG), then the same language, then anything that starts
       with it: a device with only ar-SA still gets Arabic rather than silence */
    var exact = voices.filter(function (v) { return String(v.lang || '').toLowerCase() === want; });
    if (exact.length) return exact[0];
    var same = voices.filter(function (v) { return String(v.lang || '').toLowerCase().indexOf(base) === 0; });
    if (same.length) {
      var eg = same.filter(function (v) { return /-eg$/i.test(v.lang || '') || /egypt/i.test(v.name || ''); });
      return eg.length ? eg[0] : same[0];
    }
    return null;
  }

  function speak(text, lang) {
    var s = synth();
    last = { text: text || '', lang: lang || 'ar-EG' };
    if (muted || !text || !s || typeof g.SpeechSynthesisUtterance !== 'function') return false;
    try {
      /* never stack sounds: a new question cuts the old one */
      s.cancel();
      var u = new g.SpeechSynthesisUtterance(String(text));
      u.lang = last.lang;
      u.rate = 0.85;
      u.pitch = 1.1;
      var v = pickVoice(last.lang);
      if (v) u.voice = v;
      s.speak(u);
      return true;
    } catch (e) { return false; }
  }

  function unlock() {
    if (unlocked) return;
    unlocked = true;
    var s = synth();
    if (!s) return;
    try {
      if (s.resume) s.resume();
      var u = new g.SpeechSynthesisUtterance('');
      u.volume = 0;
      u.lang = 'ar-EG';
      s.speak(u);
      s.cancel();
    } catch (e) { /* nothing to unlock */ }
  }

  function setMuted(on) {
    muted = !!on;
    try { g.localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (e) {}
    var s = synth();
    if (muted && s) { try { s.cancel(); } catch (e) {} }
    paint();
  }

  function paint() {
    var b = g.document.getElementById('muteBtn');
    if (!b) return;
    b.setAttribute('aria-pressed', muted ? 'true' : 'false');
    b.classList.toggle('muted', muted);
    b.title = muted ? 'الصوت مقفول' : 'الصوت مفتوح';
    b.innerHTML = muted ? '🔇' : '🔊';
  }

  function mount() {
    var d = g.document;
    /* unlock on the very first touch or click, wherever it lands */
    var once = function () { unlock(); d.removeEventListener('touchend', once, true); d.removeEventListener('click', once, true); };
    d.addEventListener('touchend', once, true);
    d.addEventListener('click', once, true);
    /* the on/off button, fixed in the corner, remembered between visits */
    if (!d.getElementById('replayBtn')) {
      var r = d.createElement('button');
      r.id = 'replayBtn';
      r.type = 'button';
      r.className = 'mute-btn replay-btn';
      r.setAttribute('aria-label', 'اسمع تاني');
      r.innerHTML = '↻';
      r.addEventListener('click', function (ev) { ev.stopPropagation(); unlock(); g.KanzSpeech.repeat(); });
      d.body.appendChild(r);
    }
    if (!d.getElementById('muteBtn')) {
      var b = d.createElement('button');
      b.id = 'muteBtn';
      b.type = 'button';
      b.className = 'mute-btn';
      b.setAttribute('aria-label', 'الصوت');
      b.addEventListener('click', function (ev) { ev.stopPropagation(); setMuted(!muted); });
      d.body.appendChild(b);
    }
    paint();
    var s = synth();
    if (s && s.getVoices) { try { s.getVoices(); } catch (e) {} }
  }

  if (g.document) {
    if (g.document.readyState === 'loading') g.document.addEventListener('DOMContentLoaded', mount);
    else mount();
  }

  g.KanzSpeech = {
    speak: speak,
    repeat: function () { if (last.text) speak(last.text, last.lang); },
    unlock: unlock,
    setMuted: setMuted,
    isMuted: function () { return muted; },
    hasVoice: function (lang) { return !!pickVoice(lang); }
  };
})(typeof window !== 'undefined' ? window : globalThis);
