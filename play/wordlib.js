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
    'تفاحة': { file: 'img/lib/apple.png', phrase: 'a single whole red apple with a short green stem and one leaf', date: '2026-12-25', size: '1000x1000' },
    'فيل': { file: 'img/lib/elephant.png', phrase: 'a single grey African elephant standing in side view, whole body including trunk, ears and tail', date: '2026-12-25', size: '1000x1000' },
    'قطة': { file: 'img/lib/cat.png', phrase: 'a single small tabby cat sitting upright, full body, tail curled around its paws', date: '2026-12-25', size: '1000x1000' },
    'أسد': { file: 'img/lib/lion.png', phrase: 'a single male lion standing in side view, full mane, whole body and tail', date: '2026-12-25', size: '1000x1000' },
    'قلم': { file: 'img/lib/pen.png', phrase: 'a single blue ballpoint pen with its cap on, lying diagonally', date: '2026-12-25', size: '1000x1000' },
    'عصفور': { file: 'img/lib/sparrow.png', phrase: 'a single small brown sparrow standing, whole body, wings folded', date: '2026-12-25', size: '1000x1000' },
    'فراولة': { file: 'img/lib/strawberry.png', phrase: 'a single ripe red strawberry with its green calyx', date: '2026-12-25', size: '1000x1000' },
    'قبعة': { file: 'img/lib/beanie.png', phrase: 'a single soft red wool beanie hat with a folded brim', date: '2026-12-25', size: '1000x1000' },
    'مسطرة': { file: 'img/lib/ruler.png', phrase: 'a single straight wooden ruler with printed centimetre marks', date: '2026-12-25', size: '1000x1000' },
    'زهرة': { file: 'img/lib/gerbera.png', phrase: 'a single red gerbera flower with a long green stem and two leaves', date: '2026-12-25', size: '1000x1000' },
    'كرة': { file: 'img/lib/ball.png', phrase: 'a single round football with black and white panels', date: '2026-12-25', size: '1000x1000' },
    'سرير': { file: 'img/lib/bed.png', phrase: 'a single simple wooden single bed with a white pillow and folded blanket', date: '2026-12-25', size: '1000x1000' },
    'لوحة': { file: 'img/lib/easel.png', phrase: 'a single whiteboard easel with a blank white board and wooden legs', date: '2026-12-25', size: '1000x1000' },
    'مكعبات': { file: 'img/lib/blocks.png', phrase: 'three wooden toy cube blocks stacked, plain painted colours', date: '2026-12-25', size: '1000x1000' },
    'كتب': { file: 'img/lib/books.png', phrase: 'a stack of three closed hardback books', date: '2026-12-25', size: '1000x1000' },
    'ثلاجة': { file: 'img/lib/fridge.png', phrase: 'a single white upright refrigerator with the door closed', date: '2026-12-25', size: '1000x1000' },
    'أذن': { file: 'img/lib/ear.png', phrase: 'a single human ear, front view, whole ear with the outer rim and lobe, no head, no hair', date: '2026-12-25', size: '1000x1000' },
    'فأس': { file: 'img/lib/axe.png', phrase: 'a single axe with a wooden handle and a steel head, complete tool', date: '2026-12-25', size: '1000x1000' },
    'إبريق': { file: 'img/lib/jug.png', phrase: 'a single metal water jug with a curved handle and a narrow spout', date: '2026-12-25', size: '1000x1000' },
    'أناناس': { file: 'img/lib/pineapple.png', phrase: 'a single whole pineapple with its green leafy crown', date: '2026-12-25', size: '1000x1000' },
    'سيارة': { file: 'img/lib/car.png', phrase: 'a single small red passenger car in three-quarter view, whole car', date: '2026-12-25', size: '1000x1000' },
    'دراجة': { file: 'img/lib/bicycle.png', phrase: 'a single bicycle in side view, whole bicycle with both wheels', date: '2026-12-25', size: '1000x1000' },
    'قطار': { file: 'img/lib/train.png', phrase: 'a single blue and yellow train locomotive in side view, whole engine', date: '2026-12-25', size: '1000x1000' },
    'كعكة': { file: 'img/lib/cake.png', phrase: 'a single round sponge cake with pink icing on a plate', date: '2026-12-25', size: '1000x1000' },
    'مرآة': { file: 'img/lib/mirror.png', phrase: 'a single oval hand mirror with a decorated frame', date: '2026-12-25', size: '1000x1000' },
    'كتاب': { file: 'img/lib/book.png', phrase: 'a single closed hardback book with a plain cover', date: '2026-12-25', size: '1000x1000' },
    'حليب': { file: 'img/lib/milk.png', phrase: 'a single glass bottle of fresh white milk with a red cap', date: '2026-12-25', size: '1000x1000' },
    'جمل': { file: 'img/lib/camel.png', phrase: 'a single camel standing in side view, whole body including its hump and legs', date: '2026-12-25', size: '1000x1000' },
    'غزال': { file: 'img/lib/gazelle.png', phrase: 'a single gazelle standing in side view, whole body, slender horns', date: '2026-12-25', size: '1000x1000' },
    'حمار': { file: 'img/lib/donkey.png', phrase: 'a single grey donkey standing in side view, whole body, long ears and tail', date: '2026-12-25', size: '1000x1000' },
    'جزر': { file: 'img/lib/carrot.png', phrase: 'a single orange carrot with its green leafy top', date: '2026-12-25', size: '1000x1000' },
    'برج': { file: 'img/lib/tower.png', phrase: 'a tall square stone tower building standing alone, whole structure', date: '2026-12-25', size: '1000x1000' },
    'نجم': { file: 'img/lib/star.png', phrase: 'a single five-pointed golden star ornament, flat and symmetrical', date: '2026-12-25', size: '1000x1000' },
    'ثلج': { file: 'img/lib/snow.png', phrase: 'a small pile of white snow on a plain surface, soft rounded shape', date: '2026-12-25', size: '1000x1000' },
    'دلو': { file: 'img/lib/bucket.png', phrase: 'a single metal bucket with a handle', date: '2026-12-25', size: '1000x1000' },
    'ديك': { file: 'img/lib/rooster.png', phrase: 'a single rooster standing, whole body, red comb and tail feathers', date: '2026-12-25', size: '1000x1000' },
    'دب': { file: 'img/lib/bear.png', phrase: 'a single brown bear standing on all fours, whole body', date: '2026-12-25', size: '1000x1000' },
    'دجاجة': { file: 'img/lib/hen.png', phrase: 'a single white hen standing, whole body, red comb', date: '2026-12-25', size: '1000x1000' },
    'ورد': { file: 'img/lib/rose.png', phrase: 'a single red rose with a green stem and leaves', date: '2026-12-25', size: '1000x1000' },
    'خروف': { file: 'img/lib/sheep.png', phrase: 'a single white sheep standing, whole body, thick wool fleece', date: '2026-12-25', size: '1000x1000' },
    'خيار': { file: 'img/lib/cucumber.png', phrase: 'a single green cucumber, whole and unpeeled', date: '2026-12-25', size: '1000x1000' },
    'خوخ': { file: 'img/lib/peach.png', phrase: 'a single ripe peach with a leaf', date: '2026-12-25', size: '1000x1000' },
    'خبز': { file: 'img/lib/bread.png', phrase: 'a single whole round Arabic khubz flatbread loaf, golden brown top with a few light blisters, soft and puffy, uncut and complete', date: '2026-12-25', size: '1000x1000' },
    'تاج': { file: 'img/lib/crown.png', phrase: 'a golden crown with pointed tips and jewels, standing alone', date: '2026-12-25', size: '1000x1000' },
    'تمر': { file: 'img/lib/dates.png', phrase: 'a small pile of three dark brown dates', date: '2026-12-25', size: '1000x1000' },
    'تمساح': { file: 'img/lib/crocodile.png', phrase: 'a single green crocodile in side view, whole body including tail', date: '2026-12-25', size: '1000x1000' },
    'لوز': { file: 'img/lib/almonds.png', phrase: 'a small pile of five almond nuts', date: '2026-12-25', size: '1000x1000' },
    'كوب': { file: 'img/lib/cup.png', phrase: 'a single plain white ceramic cup with a handle', date: '2026-12-25', size: '1000x1000' },
    'ليمون': { file: 'img/lib/lemon.png', phrase: 'a single whole yellow lemon with a small leaf', date: '2026-12-25', size: '1000x1000' },
    'جبل': { file: 'img/lib/mountain.png', phrase: 'a single rocky mountain peak with a snowy top', date: '2026-12-25', size: '1000x1000' },
    'قمر': { file: 'img/lib/moon.png', phrase: 'a single grey crescent moon shape on white', date: '2026-12-25', size: '1000x1000' },
    'شمس': { file: 'img/lib/sun.png', phrase: 'a single cheerful cartoon sun, one round golden-yellow disc with short triangular rays all around, flat vector children-book illustration', date: '2026-12-25', size: '1000x1000' },
    'شجرة': { file: 'img/lib/tree.png', phrase: 'a single leafy green tree, whole tree with trunk and crown', date: '2026-12-25', size: '1000x1000' },
    'نخلة': { file: 'img/lib/palm.png', phrase: 'a single palm tree with a tall trunk and fronds', date: '2026-12-25', size: '1000x1000' },
    'بذرة': { file: 'img/lib/seed.png', phrase: 'a single small brown seed on a plain surface', date: '2026-12-25', size: '1000x1000' },
    'ساق': { file: 'img/lib/stem.png', phrase: 'a short green plant stem with two leaves', date: '2026-12-25', size: '1000x1000' },
    'جذر': { file: 'img/lib/root.png', phrase: 'a single brown plant root with small fibres', date: '2026-12-25', size: '1000x1000' },
    'جرس': { file: 'img/lib/bell.png', phrase: 'a single brass hand bell with a black handle', date: '2026-12-25', size: '1000x1000' },
    'قرد': { file: 'img/lib/monkey.png', phrase: 'a single small brown monkey sitting upright, full body, long tail curled beside it', date: '2026-12-24', size: '600x600', sound: 'audio/monkey.m4a' },
    'بطيخ': { file: 'img/lib/watermelon.png', phrase: 'a single whole watermelon, green striped rind, complete and uncut', date: '2026-12-24', size: '600x600' },
    'نحلة': { file: 'img/lib/bee.png', phrase: 'a single honeybee in flight, full body, translucent wings, yellow and black striped abdomen', date: '2026-12-24', size: '600x600', sound: 'audio/bee.m4a' },
    'جبن': { file: 'img/lib/cheese.png', phrase: 'a wedge of pale yellow cheese with round holes', date: '2026-12-24', size: '600x600' },
    'باب': { file: 'img/lib/door.png', phrase: 'a closed wooden house door with panels and a round brass handle, seen straight on', date: '2026-12-24', size: '600x600' },
    'فأر': { file: 'img/lib/mouse.png', phrase: 'a single small grey house mouse standing on all fours, compact body, short tail, small rounded ears', date: '2026-12-24', size: '600x600', sound: 'audio/mouse.m4a' },
    'قمح': { file: 'img/lib/wheat.png', phrase: 'a bundle of golden wheat stalks with ripe grain ears', date: '2026-12-24', size: '600x600' },
    'بطة': { file: 'img/lib/duck.png', phrase: 'a single white duck standing, whole body, orange bill and orange webbed feet', date: '2026-12-24', size: '600x600', sound: 'audio/duck.m4a' },
    'حمامة': { file: 'img/lib/dove.png', phrase: 'a single white dove standing, whole body, plain closed beak, nothing held in its beak', date: '2026-12-24', size: '600x600', sound: 'audio/dove.m4a' },
    'حصان': { file: 'img/lib/horse.png', phrase: 'a single brown horse standing in side view, whole body including all four legs and tail', date: '2026-12-24', size: '600x600', sound: 'audio/horse.m4a' },
    'مفتاح': { file: 'img/lib/key.png', phrase: 'a single old-fashioned brass key with a round bow and cut teeth', date: '2026-12-24', size: '600x600' },
    'مركب': { file: 'img/lib/boat.png', phrase: 'a small wooden sailboat with a cream-coloured canvas sail that reads clearly against a white background, complete hull and mast', date: '2026-12-24', size: '600x600' },
    'ماعز': { file: 'img/lib/goat.png', phrase: 'a single brown and white goat standing, whole body, short backward-curving horns', date: '2026-12-24', size: '600x600', sound: 'audio/goat.m4a' },
    'بقرة': { file: 'img/lib/cow.png', phrase: 'a single brown and white dairy cow standing in side view, whole body', date: '2026-12-24', size: '600x600', sound: 'audio/cow.m4a' },
    'حوت': { file: 'img/lib/whale.png', phrase: 'a single blue whale in a gentle three-quarter side view, full body, tail fluke and flippers visible, resting just above a soft contact shadow', date: '2026-12-24', size: '600x600', sound: 'audio/whale.m4a' },
    'رمانة': { file: 'img/lib/rumman.png', phrase: 'a single whole ripe pomegranate, deep red glossy skin, small calyx crown on top, uncut and complete', date: '2026-12-25', size: '1000x1000' },
    'ريشة': { file: 'img/lib/reesha.png', phrase: 'a single soft bird feather, pale brown and cream with a visible central shaft and fine barbs, lying flat', date: '2026-12-25', size: '1000x1000' },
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
