/* Kanz word library - one entry per WORD, not per question.
 *
 * A lesson never names a picture file. It names the word, and the word is
 * looked up here. برتقال is generated once and every lesson that needs an
 * orange shows the same orange. A word that is missing from this file is a
 * hard error at load, never a blank tile and never a substitute.
 *
 * Each entry: file, the object phrase that was generated, the date, the size.
 * The full recipe (the one prompt template plus the per-word phrase) is in
 * img/lib/MANIFEST.md.
 */
(function (g) {
  var LIB = {
    'برتقال': { file: 'img/lib/orange.png', phrase: 'a single whole ripe orange, unpeeled, glossy dimpled skin', date: '2026-12-24', size: '600x600' },
    'موز': { file: 'img/lib/banana.png', phrase: 'a bunch of three ripe yellow bananas joined at the stem', date: '2026-12-24', size: '600x600' },
    'قرد': { file: 'img/lib/monkey.png', phrase: 'a single small brown monkey sitting upright, full body, long tail curled beside it', date: '2026-12-24', size: '600x600', sound: 'audio/monkey.m4a' },
    'بطيخ': { file: 'img/lib/watermelon.png', phrase: 'a single whole watermelon, green striped rind, complete and uncut', date: '2026-12-24', size: '600x600' },
    'نحلة': { file: 'img/lib/bee.png', phrase: 'a single honeybee in flight, full body, translucent wings, yellow and black striped abdomen', date: '2026-12-24', size: '600x600', sound: 'audio/bee.m4a' },
    'جبن': { file: 'img/lib/cheese.png', phrase: 'a wedge of pale yellow cheese with round holes', date: '2026-12-24', size: '600x600' },
    'باب': { file: 'img/lib/door.png', phrase: 'a closed wooden house door with panels and a round brass handle, seen straight on', date: '2026-12-24', size: '600x600' },
    'فأر': { file: 'img/lib/mouse.png', phrase: 'a single small grey house mouse standing on all fours, compact body, short tail, small rounded ears', date: '2026-12-24', size: '600x600' },
    'قمح': { file: 'img/lib/wheat.png', phrase: 'a bundle of golden wheat stalks with ripe grain ears', date: '2026-12-24', size: '600x600' },
    'بطة': { file: 'img/lib/duck.png', phrase: 'a single white duck standing, whole body, orange bill and orange webbed feet', date: '2026-12-24', size: '600x600' },
    'حمامة': { file: 'img/lib/dove.png', phrase: 'a single white dove standing, whole body, plain closed beak, nothing held in its beak', date: '2026-12-24', size: '600x600', sound: 'audio/dove.m4a' },
    'حصان': { file: 'img/lib/horse.png', phrase: 'a single brown horse standing in side view, whole body including all four legs and tail', date: '2026-12-24', size: '600x600', sound: 'audio/horse.m4a' },
    'مفتاح': { file: 'img/lib/key.png', phrase: 'a single old-fashioned brass key with a round bow and cut teeth', date: '2026-12-24', size: '600x600' },
    'مركب': { file: 'img/lib/boat.png', phrase: 'a small wooden sailboat with a cream-coloured canvas sail that reads clearly against a white background, complete hull and mast', date: '2026-12-24', size: '600x600' },
    'ماعز': { file: 'img/lib/goat.png', phrase: 'a single brown and white goat standing, whole body, short backward-curving horns', date: '2026-12-24', size: '600x600', sound: 'audio/goat.m4a' },
    'بقرة': { file: 'img/lib/cow.png', phrase: 'a single brown and white dairy cow standing in side view, whole body', date: '2026-12-24', size: '600x600', sound: 'audio/cow.m4a' },
    'حوت': { file: 'img/lib/whale.png', phrase: 'a single blue whale in a gentle three-quarter side view, full body, tail fluke and flippers visible, resting just above a soft contact shadow', date: '2026-12-24', size: '600x600', sound: 'audio/whale.m4a' },
  };

  /* an entry may carry a sound: audio/<english>.m4a. Only the seven animals that
     have a licensed recording do. A word without `sound` is silent, never wrong. */

  /* the only way a lesson gets a picture: by word */
  g.KANZ_WORD = function (word) {
    var e = LIB[word];
    if (!e) throw new Error('Kanz word library has no picture for: ' + word);
    return e;
  };
  g.KANZ_WORDLIB = LIB;
})(typeof window !== 'undefined' ? window : globalThis);
