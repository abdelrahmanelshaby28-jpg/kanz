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
  /* a letter choice: a capital letter on the tile, nothing else */
  function L2(letter, ok) { return { letter: letter, label: letter, ok: !!ok }; }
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

  /* ---------- kg1-en-13  In My Home ---------- */
  L.push({
    id: 'kg1-en-13',
    title: 'In My Home',
    lesson: '../../l/kg1-en-13/',
    questions: [
      { kind: 'word', word: 'bed', choices: [W('bed', true), W('door'), W('cup')] },
      { kind: 'word', word: 'door', choices: [W('door', true), W('window'), W('clock')] },
      { kind: 'word', word: 'window', choices: [W('window', true), W('bed'), W('chair')] },
      { kind: 'word', word: 'clock', choices: [W('clock', true), W('cup'), W('door')] },
      { kind: 'word', word: 'cup', choices: [W('cup', true), W('clock'), W('chair')] }
    ]
  });

  /* ---------- kg1-en-14  Let's Move Around ---------- */
  L.push({
    id: 'kg1-en-14',
    title: "Let's Move Around",
    lesson: '../../l/kg1-en-14/',
    questions: [
      { kind: 'word', word: 'car', choices: [W('car', true), W('airplane'), W('boat')] },
      { kind: 'word', word: 'train', choices: [W('train', true), W('bicycle'), W('ship')] },
      { kind: 'word', word: 'airplane', choices: [W('airplane', true), W('car'), W('boat')] },
      { kind: 'word', word: 'boat', choices: [W('boat', true), W('train'), W('airplane')] },
      { kind: 'word', word: 'ship', choices: [W('ship', true), W('car'), W('bicycle')] }
    ]
  });

  /* ---------- kg1-en-15  Meet the Birds ---------- */
  L.push({
    id: 'kg1-en-15',
    title: 'Meet the Birds',
    lesson: '../../l/kg1-en-15/',
    questions: [
      { kind: 'word', word: 'parrot', choices: [W('parrot', true), W('eagle'), W('owl')] },
      { kind: 'word', word: 'eagle', choices: [W('eagle', true), W('peacock'), W('parrot')] },
      { kind: 'word', word: 'owl', choices: [W('owl', true), W('ostrich'), W('penguin')] },
      { kind: 'word', word: 'peacock', choices: [W('peacock', true), W('dove'), W('owl')] },
      { kind: 'word', word: 'ostrich', choices: [W('ostrich', true), W('penguin'), W('parrot')] }
    ]
  });

  /* ---------- kg1-en-16  Under the Sea ---------- */
  L.push({
    id: 'kg1-en-16',
    title: 'Under the Sea',
    lesson: '../../l/kg1-en-16/',
    questions: [
      { kind: 'word', word: 'fish', choices: [W('fish', true), W('shark'), W('dolphin')] },
      { kind: 'word', word: 'shark', choices: [W('shark', true), W('whale'), W('fish')] },
      { kind: 'word', word: 'dolphin', choices: [W('dolphin', true), W('whale'), W('shark')] },
      { kind: 'word', word: 'whale', choices: [W('whale', true), W('dolphin'), W('octopus')] },
      { kind: 'word', word: 'turtle', choices: [W('turtle', true), W('fish'), W('octopus')] }
    ]
  });

  /* ---------- kg1-en-20  Review: circle the correct letter ----------
     The book prints cap, night, dress, pants. None of those four has a picture
     in the library, so the review keeps its mechanic and its letters and takes
     its words from the library: the child sees the picture and picks the
     capital the word starts with. Reported, not padded. */
  L.push({
    id: 'kg1-en-20',
    title: 'Review: the first letter',
    lesson: '../../l/kg1-en-20/',
    questions: [
      { kind: 'initial', word: 'cow', choices: [L2('C', true), L2('E'), L2('A')] },
      { kind: 'initial', word: 'dog', choices: [L2('D', true), L2('R'), L2('P')] },
      { kind: 'initial', word: 'pen', choices: [L2('P', true), L2('M'), L2('S')] },
      { kind: 'initial', word: 'apple', choices: [L2('A', true), L2('E'), L2('N')] },
      { kind: 'initial', word: 'sun', choices: [L2('S', true), L2('T'), L2('C')] }
    ]
  });

  /* ---------- kg1-en-2  My classroom ---------- */
  L.push({
    id: 'kg1-en-2',
    title: 'My classroom',
    lesson: '../../l/kg1-en-2/',
    questions: [
      { kind: 'word', word: 'book', choices: [W('book', true), W('bag'), W('chair')] },
      { kind: 'word', word: 'bag', choices: [W('bag', true), W('box'), W('book')] },
      { kind: 'word', word: 'chair', choices: [W('chair', true), W('bed'), W('box')] },
      { kind: 'word', word: 'scissors', choices: [W('scissors', true), W('ruler'), W('pen')] },
      { kind: 'word', word: 'box', choices: [W('box', true), W('bag'), W('cup')] }
    ]
  });

  /* ---------- kg1-en-9  My Body, My Care ----------
     The lesson's own words are eyes, ears, soap, star. Eyes and ears have no
     picture in the library, so the round keeps only what the lesson really
     shows and what the library can carry: soap, water, teeth. Three rounds,
     not five, and reported as thin rather than filled with words the lesson
     never teaches. */
  L.push({
    id: 'kg1-en-9',
    title: 'My Body, My Care',
    lesson: '../../l/kg1-en-9/',
    questions: [
      { kind: 'word', word: 'soap', choices: [W('soap', true), W('cup'), W('book')] },
      { kind: 'word', word: 'water', choices: [W('water', true), W('milk'), W('juice')] },
      { kind: 'word', word: 'teeth', choices: [W('teeth', true), W('soap'), W('water')] }
    ]
  });

  /* ---------- kg1-en-10  My Family Picnic ---------- */
  L.push({
    id: 'kg1-en-10',
    title: 'My Family Picnic',
    lesson: '../../l/kg1-en-10/',
    questions: [
      { kind: 'word', word: 'tree', choices: [W('tree', true), W('rose'), W('apple')] },
      { kind: 'word', word: 'rose', choices: [W('rose', true), W('tree'), W('banana')] },
      { kind: 'word', word: 'apple', choices: [W('apple', true), W('banana'), W('juice')] },
      { kind: 'word', word: 'banana', choices: [W('banana', true), W('apple'), W('rose')] },
      { kind: 'word', word: 'juice', choices: [W('juice', true), W('apple'), W('tree')] }
    ]
  });
  /* ---------- kg2-en-6  Animals ---------- */
  L.push({
    id: 'kg2-en-6',
    title: 'Animals',
    lesson: '../../l/kg2-en-6/',
    questions: [
      { kind: 'word', word: 'owl', choices: [W('owl', true), W('hen'), W('cow')] },
      { kind: 'word', word: 'duck', choices: [W('duck', true), W('hen'), W('monkey')] },
      { kind: 'word', word: 'horse', choices: [W('horse', true), W('rabbit'), W('snake')] },
      { kind: 'word', word: 'bee', choices: [W('bee', true), W('giraffe'), W('lion')] },
      { kind: 'word', word: 'cat', choices: [W('cat', true), W('horse'), W('cow')] }
    ]
  });
  /* ---------- kg1-en-17  Review units 1-4 (Term 2) ---------- */
  L.push({
    id: 'kg1-en-17',
    title: 'Review units 1–4 (Term 2)',
    lesson: '../../l/kg1-en-17/',
    questions: [
      { kind: 'word', word: 'grapes', choices: [W('grapes', true), W('fork'), W('umbrella')] },
      { kind: 'word', word: 'orange', choices: [W('orange', true), W('fork'), W('grapes')] },
      { kind: 'word', word: 'lion', choices: [W('lion', true), W('orange'), W('fork')] },
      { kind: 'word', word: 'umbrella', choices: [W('umbrella', true), W('fox'), W('fork')] },
      { kind: 'word', word: 'whale', choices: [W('whale', true), W('lion'), W('fox')] }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
