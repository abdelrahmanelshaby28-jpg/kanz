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
  };

  /* the only way a lesson gets a picture: by word */
  g.KANZ_WORD = function (word) {
    var e = LIB[word];
    if (!e) throw new Error('Kanz English word library has no picture for: ' + word);
    return e;
  };
  g.KANZ_WORDLIB = LIB;
})(typeof window !== 'undefined' ? window : globalThis);
