/* Kanz — English word library for play/en.
 *
 * Same rule as the Arabic library: a lesson names a WORD, never a file, and a
 * word this file does not hold is a hard error at load, never a blank tile and
 * never a substitute.
 *
 * Every picture is one of the cropped library pictures in play/img/lib (the
 * parent opened that library to this work: read it, never write it). The file
 * names are the picture's real content; the key is the English word the KG1
 * book prints for it, so `chicken` points at the hen picture.
 */
(function (g) {
  var LIB = {
    /* review units 1-4 (kg1-en-17) */
    'grapes': { file: '../img/lib/grapes.png', phrase: 'a bunch of grapes' },
    'fork': { file: '../img/lib/fork.png', phrase: 'a fork' },
    'umbrella': { file: '../img/lib/umbrella.png', phrase: 'an umbrella' },
    'orange': { file: '../img/lib/orange.png', phrase: 'an orange' },
    'fox': { file: '../img/lib/fox.png', phrase: 'a fox' },
    'bus': { file: '../img/lib/bus.png', phrase: 'a bus' },

    /* animals (kg2-en-6) */
    'hen': { file: '../img/lib/hen.png', phrase: 'a hen' },
    'duck': { file: '../img/lib/duck.png', phrase: 'a duck' },
    'snake': { file: '../img/lib/snake.png', phrase: 'a snake' },
    'bee': { file: '../img/lib/bee.png', phrase: 'a bee' },
    'giraffe': { file: '../img/lib/giraffe.png', phrase: 'a giraffe' },
    'lion': { file: '../img/lib/lion.png', phrase: 'a lion' },

    /* farm animals (kg1-en-5) */
    'cow':      { file: '../img/lib/cow.png',      phrase: 'a cow' },
    'sheep':    { file: '../img/lib/sheep.png',    phrase: 'a sheep' },
    'goat':     { file: '../img/lib/goat.png',     phrase: 'a goat' },
    'horse':    { file: '../img/lib/horse.png',    phrase: 'a horse' },
    'donkey':   { file: '../img/lib/donkey.png',   phrase: 'a donkey' },
    'chicken':  { file: '../img/lib/hen.png',      phrase: 'a hen, the book calls the animal chicken' },
    'cat':      { file: '../img/lib/cat.png',      phrase: 'a cat' },
    'dog':      { file: '../img/lib/dog.png',      phrase: 'a dog' },

    /* food (kg1-en-4) */
    'apple':    { file: '../img/lib/apple.png',    phrase: 'an apple' },
    'banana':   { file: '../img/lib/banana.png',   phrase: 'bananas' },
    'eggs':     { file: '../img/lib/eggs.png',     phrase: 'eggs' },
    'milk':     { file: '../img/lib/milk.png',     phrase: 'a bottle of milk' },
    'cheese':   { file: '../img/lib/cheese.png',   phrase: 'cheese' },
    'fish':     { file: '../img/lib/fish.png',     phrase: 'a fish' },
  /* letters (kg1-en-7, kg1-en-8) */
    'monkey':   { file: '../img/lib/monkey.png',   phrase: 'a monkey' },
    'rabbit':   { file: '../img/lib/rabbit.png',   phrase: 'a rabbit' },
    'sun':      { file: '../img/lib/sun.png',      phrase: 'the sun' },
    'star':     { file: '../img/lib/star.png',     phrase: 'a star' },
    'train':    { file: '../img/lib/train.png',    phrase: 'a train' },
    'turtle':   { file: '../img/lib/turtle.png',   phrase: 'a turtle' },
    'moon':     { file: '../img/lib/moon.png',     phrase: 'the moon' },
    'tiger':    { file: '../img/lib/tiger.png',    phrase: 'a tiger' },
    'drum':     { file: '../img/lib/drum.png',     phrase: 'a drum' },
    'elephant': { file: '../img/lib/elephant.png', phrase: 'an elephant' },
    'pen':      { file: '../img/lib/pen.png',      phrase: 'a pen' },

    'door': { file: '../img/lib/door.png', phrase: 'a door' },
    'airplane': { file: '../img/lib/airplane.png', phrase: 'a airplane' },
    'bed': { file: '../img/lib/bed.png', phrase: 'a bed' },
    'bicycle': { file: '../img/lib/bicycle.png', phrase: 'a bicycle' },
    'boat': { file: '../img/lib/boat.png', phrase: 'a boat' },
    'car': { file: '../img/lib/car.png', phrase: 'a car' },
    'chair': { file: '../img/lib/chair.png', phrase: 'a chair' },
    'clock': { file: '../img/lib/clock.png', phrase: 'a clock' },
    'cup': { file: '../img/lib/cup.png', phrase: 'a cup' },
    'dolphin': { file: '../img/lib/dolphin.png', phrase: 'a dolphin' },
    'dove': { file: '../img/lib/dove.png', phrase: 'a dove' },
    'eagle': { file: '../img/lib/eagle.png', phrase: 'a eagle' },
    'octopus': { file: '../img/lib/octopus.png', phrase: 'a octopus' },
    'ostrich': { file: '../img/lib/ostrich.png', phrase: 'a ostrich' },
    'owl': { file: '../img/lib/owl.png', phrase: 'a owl' },
    'parrot': { file: '../img/lib/parrot.png', phrase: 'a parrot' },
    'peacock': { file: '../img/lib/peacock.png', phrase: 'a peacock' },
    'penguin': { file: '../img/lib/penguin.png', phrase: 'a penguin' },
    'shark': { file: '../img/lib/shark.png', phrase: 'a shark' },
    'ship': { file: '../img/lib/ship.png', phrase: 'a ship' },
    'whale': { file: '../img/lib/whale.png', phrase: 'a whale' },
    'window': { file: '../img/lib/window.png', phrase: 'a window' },
    'bag': { file: '../img/lib/bag.png', phrase: 'a bag' },
    'book': { file: '../img/lib/book.png', phrase: 'a book' },
    'box': { file: '../img/lib/box.png', phrase: 'a box' },
    'juice': { file: '../img/lib/juice.png', phrase: 'a juice' },
    'rose': { file: '../img/lib/rose.png', phrase: 'a rose' },
    'ruler': { file: '../img/lib/ruler.png', phrase: 'a ruler' },
    'scissors': { file: '../img/lib/scissors.png', phrase: 'a scissors' },
    'soap': { file: '../img/lib/soap.png', phrase: 'a soap' },
    'teeth': { file: '../img/lib/teeth.png', phrase: 'a teeth' },
    'tree': { file: '../img/lib/tree.png', phrase: 'a tree' },
    'water': { file: '../img/lib/water.png', phrase: 'a water' },
  };

  /* the only way a lesson gets a picture: by word */
  g.KANZ_WORD = function (word) {
    var e = LIB[word];
    if (!e) throw new Error('Kanz English word library has no picture for: ' + word);
    return e;
  };
  g.KANZ_WORDLIB = LIB;
})(typeof window !== 'undefined' ? window : globalThis);
