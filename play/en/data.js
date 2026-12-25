/* Kanz — English picture play mode, lesson data (play/en/data.js).
 *
 * A lesson names WORDS, never picture files: the word library owns the picture.
 * A word the library does not hold is a hard error at load.
 *
 * Round rule: one prompt, three picture choices, exactly one right answer, two
 * wrong ones taken from words the library already holds. No off-lesson filler,
 * so a round is exactly as long as the lesson's honest questions and the star
 * bar follows it. Nothing here is in a fixed order: play.js shuffles the three
 * choices on every load and decides right and wrong from the choice itself.
 *
 * Kinds:
 *   word   the prompt is the English word; the child picks the picture
 *   letter the prompt is a capital letter; the answer's word starts with it
 *          and no other choice does
 *   colour the prompt is the colour itself
 */
(function (g) {
  var L = (g.KANZ_PLAY_LESSONS = g.KANZ_PLAY_LESSONS || []);

  /* a picture choice: the word, and whether it is the answer */
  function W(word, ok) {
    var e = g.KANZ_WORD(word);
    return { word: word, label: word, img: e.file, ok: !!ok };
  }
  /* a colour choice: the colour's own name is the word under it */
  function C(name, ok) {
    return { colour: name, label: name, ok: !!ok };
  }

  /* ---------- kg1-en-5  Animals on the farm ---------- */
  L.push({
    id: 'kg1-en-5',
    title: 'Animals on the farm',
    lesson: '../../l/kg1-en-5/',
    questions: [
      { kind: 'word', word: 'cow', choices: [W('cow', true), W('goat'), W('sheep')] },
      { kind: 'word', word: 'sheep', choices: [W('sheep', true), W('horse'), W('donkey')] },
      { kind: 'word', word: 'horse', choices: [W('horse', true), W('cow'), W('goat')] },
      { kind: 'word', word: 'donkey', choices: [W('donkey', true), W('cat'), W('dog')] },
      { kind: 'word', word: 'chicken', choices: [W('chicken', true), W('dog'), W('goat')] }
    ]
  });

  /* ---------- kg1-en-4  Food words ---------- */
  L.push({
    id: 'kg1-en-4',
    title: 'Food words',
    lesson: '../../l/kg1-en-4/',
    questions: [
      { kind: 'word', word: 'apple', choices: [W('apple', true), W('banana'), W('cheese')] },
      { kind: 'word', word: 'banana', choices: [W('banana', true), W('eggs'), W('apple')] },
      { kind: 'word', word: 'eggs', choices: [W('eggs', true), W('cheese'), W('milk')] },
      { kind: 'word', word: 'milk', choices: [W('milk', true), W('eggs'), W('apple')] },
      { kind: 'word', word: 'cheese', choices: [W('cheese', true), W('fish'), W('banana')] }
    ]
  });

  /* ---------- kg1-en-11  Colours ---------- */
  L.push({
    id: 'kg1-en-11',
    title: 'Colours',
    lesson: '../../l/kg1-en-11/',
    questions: [
      { kind: 'colour', colour: 'red', choices: [C('red', true), C('blue'), C('yellow')] },
      { kind: 'colour', colour: 'blue', choices: [C('blue', true), C('green'), C('red')] },
      { kind: 'colour', colour: 'yellow', choices: [C('yellow', true), C('orange'), C('blue')] },
      { kind: 'colour', colour: 'green', choices: [C('green', true), C('red'), C('orange')] },
      { kind: 'colour', colour: 'orange', choices: [C('orange', true), C('yellow'), C('green')] }
    ]
  });

  /* ---------- kg1-en-7  Letters A, C, D, E, H ----------
     The book's lesson also names I and K. Neither can fill a round from this
     library: I has one picture (iron), K has one (key). Dropped and reported,
     not padded. */
  L.push({
    id: 'kg1-en-7',
    title: 'Letters A, C, D, E, H',
    lesson: '../../l/kg1-en-7/',
    questions: [
      { kind: 'letter', letter: 'A', choices: [W('apple', true), W('cow'), W('dog')] },
      { kind: 'letter', letter: 'C', choices: [W('cat', true), W('apple'), W('drum')] },
      { kind: 'letter', letter: 'D', choices: [W('dog', true), W('apple'), W('sun')] },
      { kind: 'letter', letter: 'E', choices: [W('elephant', true), W('cat'), W('train')] },
      { kind: 'letter', letter: 'H', choices: [W('horse', true), W('star'), W('moon')] }
    ]
  });

  /* ---------- kg1-en-8  Letters M, P, R, S, T ----------
     N has no picture in the library at all, so the letter is dropped and
     reported. */
  L.push({
    id: 'kg1-en-8',
    title: 'Letters M, P, R, S, T',
    lesson: '../../l/kg1-en-8/',
    questions: [
      { kind: 'letter', letter: 'M', choices: [W('monkey', true), W('apple'), W('turtle')] },
      { kind: 'letter', letter: 'P', choices: [W('pen', true), W('cow'), W('star')] },
      { kind: 'letter', letter: 'R', choices: [W('rabbit', true), W('eggs'), W('moon')] },
      { kind: 'letter', letter: 'S', choices: [W('sun', true), W('apple'), W('train')] },
      { kind: 'letter', letter: 'T', choices: [W('tiger', true), W('monkey'), W('door')] }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
