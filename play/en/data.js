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

  /* ---------- kg1-en-1  Hello! Greetings and feelings ---------- */
  L.push({
    id: 'kg1-en-1',
    title: 'Hello! Greetings and feelings',
    lesson: '../../l/kg1-en-1/',
    questions: [
      { kind: 'word', word: 'good morning', choices: [W('good morning', true), W('goodbye'), W('happy')] },
      { kind: 'word', word: 'goodbye', choices: [W('goodbye', true), W('good morning'), W('happy')] },
      { kind: 'word', word: 'happy', choices: [W('happy', true), W('good morning'), W('goodbye')] },
      { kind: 'word', word: 'thank you', choices: [W('thank you', true), W('good morning'), W('goodbye')] },
      { kind: 'word', word: 'school', choices: [W('school', true), W('good morning'), W('goodbye')] }
    ]
  });

  /* ---------- kg1-en-3  Let's play! ---------- */
  L.push({
    id: 'kg1-en-3',
    title: 'Let\'s play!',
    lesson: '../../l/kg1-en-3/',
    questions: [
      { kind: 'word', word: 'jump', choices: [W('jump', true), W('run'), W('swim')] },
      { kind: 'word', word: 'run', choices: [W('run', true), W('jump'), W('swim')] },
      { kind: 'word', word: 'swim', choices: [W('swim', true), W('jump'), W('run')] },
      { kind: 'word', word: 'draw', choices: [W('draw', true), W('jump'), W('run')] },
      { kind: 'word', word: 'seesaw', choices: [W('seesaw', true), W('jump'), W('run')] }
    ]
  });

  /* ---------- kg1-en-6  My body and my family ---------- */
  L.push({
    id: 'kg1-en-6',
    title: 'My body and my family',
    lesson: '../../l/kg1-en-6/',
    questions: [
      { kind: 'word', word: 'eyes', choices: [W('eyes', true), W('nose'), W('hand')] },
      { kind: 'word', word: 'nose', choices: [W('nose', true), W('eyes'), W('hand')] },
      { kind: 'word', word: 'hand', choices: [W('hand', true), W('eyes'), W('nose')] },
      { kind: 'word', word: 'father', choices: [W('father', true), W('eyes'), W('nose')] },
      { kind: 'word', word: 'mother', choices: [W('mother', true), W('eyes'), W('nose')] }
    ]
  });

  /* ---------- kg1-en-12  Review units 1-4 ---------- */
  L.push({
    id: 'kg1-en-12',
    title: 'Review units 1-4',
    lesson: '../../l/kg1-en-12/',
    questions: [
      { kind: 'word', word: 'star', choices: [W('star', true), W('orange'), W('draw')] },
      { kind: 'word', word: 'orange', choices: [W('orange', true), W('star'), W('draw')] },
      { kind: 'word', word: 'draw', choices: [W('draw', true), W('star'), W('orange')] },
      { kind: 'word', word: 'happy', choices: [W('happy', true), W('star'), W('orange')] },
      { kind: 'word', word: 'fruits', choices: [W('fruits', true), W('star'), W('orange')] }
    ]
  });

  /* ---------- kg2-en-1  Letters A to F ---------- */
  L.push({
    id: 'kg2-en-1',
    title: 'Letters A to F',
    lesson: '../../l/kg2-en-1/',
    questions: [
      { kind: 'letter', letter: 'A', choices: [W('apple', true), W('ball'), W('cat')] },
      { kind: 'letter', letter: 'B', choices: [W('ball', true), W('apple'), W('cat')] },
      { kind: 'letter', letter: 'C', choices: [W('cat', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'D', choices: [W('dog', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'E', choices: [W('egg', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'F', choices: [W('fish', true), W('apple'), W('ball')] }
    ]
  });

  /* ---------- kg2-en-2  Letters G to L ---------- */
  L.push({
    id: 'kg2-en-2',
    title: 'Letters G to L',
    lesson: '../../l/kg2-en-2/',
    questions: [
      { kind: 'letter', letter: 'G', choices: [W('grapes', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'H', choices: [W('horse', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'I', choices: [W('insect', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'J', choices: [W('juice', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'K', choices: [W('kitten', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'L', choices: [W('lion', true), W('apple'), W('ball')] }
    ]
  });

  /* ---------- kg2-en-3  Letters M to R ---------- */
  L.push({
    id: 'kg2-en-3',
    title: 'Letters M to R',
    lesson: '../../l/kg2-en-3/',
    questions: [
      { kind: 'letter', letter: 'M', choices: [W('monkey', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'N', choices: [W('nose', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'O', choices: [W('orange', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'P', choices: [W('pig', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'Q', choices: [W('quiet', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'R', choices: [W('rabbit', true), W('apple'), W('ball')] }
    ]
  });

  /* ---------- kg2-en-4  Letters S to Z ---------- */
  L.push({
    id: 'kg2-en-4',
    title: 'Letters S to Z',
    lesson: '../../l/kg2-en-4/',
    questions: [
      { kind: 'letter', letter: 'S', choices: [W('sun', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'T', choices: [W('tiger', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'U', choices: [W('umbrella', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'V', choices: [W('vegetables', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'W', choices: [W('whale', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'Y', choices: [W('yogurt', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'Z', choices: [W('zebra', true), W('apple'), W('ball')] }
    ]
  });

  /* ---------- kg2-en-5  Colors ---------- */
  L.push({
    id: 'kg2-en-5',
    title: 'Colors',
    lesson: '../../l/kg2-en-5/',
    questions: [
      { kind: 'word', word: 'apple', choices: [W('apple', true), W('banana'), W('grapes')] },
      { kind: 'word', word: 'banana', choices: [W('banana', true), W('apple'), W('grapes')] },
      { kind: 'word', word: 'grapes', choices: [W('grapes', true), W('apple'), W('banana')] },
      { kind: 'word', word: 'lemon', choices: [W('lemon', true), W('apple'), W('banana')] },
      { kind: 'word', word: 'cucumber', choices: [W('cucumber', true), W('apple'), W('banana')] }
    ]
  });

  /* ---------- kg2-en-u1  Unit 1: Little Bodies, Big Moves! ---------- */
  L.push({
    id: 'kg2-en-u1',
    title: 'Unit 1: Little Bodies, Big Moves!',
    lesson: '../../l/kg2-en-u1/',
    questions: [
      { kind: 'word', word: 'jump', choices: [W('jump', true), W('kick'), W('throw')] },
      { kind: 'word', word: 'kick', choices: [W('kick', true), W('jump'), W('throw')] },
      { kind: 'word', word: 'throw', choices: [W('throw', true), W('jump'), W('kick')] },
      { kind: 'word', word: 'catch', choices: [W('catch', true), W('jump'), W('kick')] },
      { kind: 'word', word: 'hand', choices: [W('hand', true), W('jump'), W('kick')] }
    ]
  });

  /* ---------- kg2-en-u2  Unit 2: Let's Get Dressed! ---------- */
  L.push({
    id: 'kg2-en-u2',
    title: 'Unit 2: Let\'s Get Dressed!',
    lesson: '../../l/kg2-en-u2/',
    questions: [
      { kind: 'word', word: 't-shirt', choices: [W('t-shirt', true), W('dress'), W('shoes')] },
      { kind: 'word', word: 'dress', choices: [W('dress', true), W('t-shirt'), W('shoes')] },
      { kind: 'word', word: 'shoes', choices: [W('shoes', true), W('t-shirt'), W('dress')] },
      { kind: 'word', word: 'socks', choices: [W('socks', true), W('t-shirt'), W('dress')] },
      { kind: 'word', word: 'cap', choices: [W('cap', true), W('t-shirt'), W('dress')] }
    ]
  });

  /* ---------- kg2-en-u4  Unit 4: My Busy Day! ---------- */
  L.push({
    id: 'kg2-en-u4',
    title: 'Unit 4: My Busy Day!',
    lesson: '../../l/kg2-en-u4/',
    questions: [
      { kind: 'word', word: 'morning', choices: [W('morning', true), W('noon'), W('night')] },
      { kind: 'word', word: 'noon', choices: [W('noon', true), W('morning'), W('night')] },
      { kind: 'word', word: 'night', choices: [W('night', true), W('morning'), W('noon')] },
      { kind: 'word', word: 'breakfast', choices: [W('breakfast', true), W('morning'), W('noon')] },
      { kind: 'word', word: 'lunch', choices: [W('lunch', true), W('morning'), W('noon')] }
    ]
  });

  /* ---------- kg2-en-review  Review: Units 1 to 4 ---------- */
  L.push({
    id: 'kg2-en-review',
    title: 'Review: Units 1 to 4',
    lesson: '../../l/kg2-en-review/',
    questions: [
      { kind: 'word', word: 't-shirt', choices: [W('t-shirt', true), W('shoes'), W('jacket')] },
      { kind: 'word', word: 'shoes', choices: [W('shoes', true), W('t-shirt'), W('jacket')] },
      { kind: 'word', word: 'jacket', choices: [W('jacket', true), W('t-shirt'), W('shoes')] },
      { kind: 'word', word: 'breakfast', choices: [W('breakfast', true), W('t-shirt'), W('shoes')] },
      { kind: 'word', word: 'dinner', choices: [W('dinner', true), W('t-shirt'), W('shoes')] }
    ]
  });

  /* ---------- kg2-en-t2u1  Unit 1: Let's Eat! ---------- */
  L.push({
    id: 'kg2-en-t2u1',
    title: 'Unit 1: Let\'s Eat!',
    lesson: '../../l/kg2-en-t2u1/',
    questions: [
      { kind: 'word', word: 'banana', choices: [W('banana', true), W('orange'), W('cucumber')] },
      { kind: 'word', word: 'orange', choices: [W('orange', true), W('banana'), W('cucumber')] },
      { kind: 'word', word: 'cucumber', choices: [W('cucumber', true), W('banana'), W('orange')] },
      { kind: 'word', word: 'chicken', choices: [W('chicken', true), W('banana'), W('orange')] },
      { kind: 'word', word: 'meat', choices: [W('meat', true), W('banana'), W('orange')] }
    ]
  });

  /* ---------- kg2-en-t2u3  Unit 3: The Sky Above! ---------- */
  L.push({
    id: 'kg2-en-t2u3',
    title: 'Unit 3: The Sky Above!',
    lesson: '../../l/kg2-en-t2u3/',
    questions: [
      { kind: 'word', word: 'sky', choices: [W('sky', true), W('sun'), W('moon')] },
      { kind: 'word', word: 'sun', choices: [W('sun', true), W('sky'), W('moon')] },
      { kind: 'word', word: 'moon', choices: [W('moon', true), W('sky'), W('sun')] },
      { kind: 'word', word: 'earth', choices: [W('earth', true), W('sky'), W('sun')] },
      { kind: 'word', word: 'rocket', choices: [W('rocket', true), W('sky'), W('sun')] }
    ]
  });

  /* ---------- kg2-en-t2u4  Unit 4: Summer Time! ---------- */
  L.push({
    id: 'kg2-en-t2u4',
    title: 'Unit 4: Summer Time!',
    lesson: '../../l/kg2-en-t2u4/',
    questions: [
      { kind: 'word', word: 'beach', choices: [W('beach', true), W('sea'), W('bucket')] },
      { kind: 'word', word: 'sea', choices: [W('sea', true), W('beach'), W('bucket')] },
      { kind: 'word', word: 'bucket', choices: [W('bucket', true), W('beach'), W('sea')] },
      { kind: 'word', word: 'sandcastle', choices: [W('sandcastle', true), W('beach'), W('sea')] },
      { kind: 'word', word: 'seashell', choices: [W('seashell', true), W('beach'), W('sea')] }
    ]
  });

  /* ---------- kg2-en-t2review  Review: Units 1 to 4 ---------- */
  L.push({
    id: 'kg2-en-t2review',
    title: 'Review: Units 1 to 4',
    lesson: '../../l/kg2-en-t2review/',
    questions: [
      { kind: 'word', word: 'banana', choices: [W('banana', true), W('cucumber'), W('sky')] },
      { kind: 'word', word: 'cucumber', choices: [W('cucumber', true), W('banana'), W('sky')] },
      { kind: 'word', word: 'sky', choices: [W('sky', true), W('banana'), W('cucumber')] },
      { kind: 'word', word: 'moon', choices: [W('moon', true), W('banana'), W('cucumber')] },
      { kind: 'word', word: 'beach', choices: [W('beach', true), W('banana'), W('cucumber')] }
    ]
  });

  /* ---------- kg2-en-r1  Unit 1 Review ---------- */
  L.push({
    id: 'kg2-en-r1',
    title: 'Unit 1 Review',
    lesson: '../../l/kg2-en-r1/',
    questions: [
      { kind: 'word', word: 'kick', choices: [W('kick', true), W('jump'), W('catch')] },
      { kind: 'word', word: 'jump', choices: [W('jump', true), W('kick'), W('catch')] },
      { kind: 'word', word: 'catch', choices: [W('catch', true), W('kick'), W('jump')] },
      { kind: 'word', word: 'ball', choices: [W('ball', true), W('kick'), W('jump')] },
      { kind: 'word', word: 'water', choices: [W('water', true), W('kick'), W('jump')] }
    ]
  });

  /* ---------- kg2-en-r2  Unit 2 Review ---------- */
  L.push({
    id: 'kg2-en-r2',
    title: 'Unit 2 Review',
    lesson: '../../l/kg2-en-r2/',
    questions: [
      { kind: 'word', word: 'trousers', choices: [W('trousers', true), W('dress'), W('shorts')] },
      { kind: 'word', word: 'dress', choices: [W('dress', true), W('trousers'), W('shorts')] },
      { kind: 'word', word: 'shorts', choices: [W('shorts', true), W('trousers'), W('dress')] },
      { kind: 'word', word: 'shoes', choices: [W('shoes', true), W('trousers'), W('dress')] },
      { kind: 'word', word: 'cap', choices: [W('cap', true), W('trousers'), W('dress')] }
    ]
  });

  /* ---------- kg2-en-r3  Unit 3 Review ---------- */
  L.push({
    id: 'kg2-en-r3',
    title: 'Unit 3 Review',
    lesson: '../../l/kg2-en-r3/',
    questions: [
      { kind: 'word', word: 'sun', choices: [W('sun', true), W('moon'), W('star')] },
      { kind: 'word', word: 'moon', choices: [W('moon', true), W('sun'), W('star')] },
      { kind: 'word', word: 'star', choices: [W('star', true), W('sun'), W('moon')] },
      { kind: 'word', word: 'rocket', choices: [W('rocket', true), W('sun'), W('moon')] },
      { kind: 'word', word: 'spaceship', choices: [W('spaceship', true), W('sun'), W('moon')] }
    ]
  });

  /* ---------- kg2-en-r4  Unit 4 Review ---------- */
  L.push({
    id: 'kg2-en-r4',
    title: 'Unit 4 Review',
    lesson: '../../l/kg2-en-r4/',
    questions: [
      { kind: 'word', word: 'morning', choices: [W('morning', true), W('breakfast'), W('lunch')] },
      { kind: 'word', word: 'breakfast', choices: [W('breakfast', true), W('morning'), W('lunch')] },
      { kind: 'word', word: 'lunch', choices: [W('lunch', true), W('morning'), W('breakfast')] },
      { kind: 'word', word: 'dinner', choices: [W('dinner', true), W('morning'), W('breakfast')] },
      { kind: 'word', word: 'bed', choices: [W('bed', true), W('morning'), W('breakfast')] }
    ]
  });

  /* ---------- kg2-en-bm1  It's Practice Time! ---------- */
  L.push({
    id: 'kg2-en-bm1',
    title: 'It\'s Practice Time!',
    lesson: '../../l/kg2-en-bm1/',
    questions: [
      { kind: 'word', word: 'teeth', choices: [W('teeth', true), W('teacher'), W('toy')] },
      { kind: 'word', word: 'teacher', choices: [W('teacher', true), W('teeth'), W('toy')] },
      { kind: 'word', word: 'toy', choices: [W('toy', true), W('teeth'), W('teacher')] },
      { kind: 'word', word: 'bag', choices: [W('bag', true), W('teeth'), W('teacher')] },
      { kind: 'word', word: 'cat', choices: [W('cat', true), W('teeth'), W('teacher')] }
    ]
  });

  /* ---------- kg2-en-bm2  Gamila and Omneya: My Daily Routine ---------- */
  L.push({
    id: 'kg2-en-bm2',
    title: 'Gamila and Omneya: My Daily Routine',
    lesson: '../../l/kg2-en-bm2/',
    questions: [
      { kind: 'word', word: 'morning', choices: [W('morning', true), W('breakfast'), W('lunch')] },
      { kind: 'word', word: 'breakfast', choices: [W('breakfast', true), W('morning'), W('lunch')] },
      { kind: 'word', word: 'lunch', choices: [W('lunch', true), W('morning'), W('breakfast')] },
      { kind: 'word', word: 'dinner', choices: [W('dinner', true), W('morning'), W('breakfast')] },
      { kind: 'word', word: 'bed', choices: [W('bed', true), W('morning'), W('breakfast')] }
    ]
  });

  /* ---------- kg2-en-bm3  Story Questions: When Do We...? ---------- */
  L.push({
    id: 'kg2-en-bm3',
    title: 'Story Questions: When Do We...?',
    lesson: '../../l/kg2-en-bm3/',
    questions: [
      { kind: 'word', word: 'noon', choices: [W('noon', true), W('night'), W('morning')] },
      { kind: 'word', word: 'night', choices: [W('night', true), W('noon'), W('morning')] },
      { kind: 'word', word: 'morning', choices: [W('morning', true), W('noon'), W('night')] },
      { kind: 'word', word: 'breakfast', choices: [W('breakfast', true), W('noon'), W('night')] },
      { kind: 'word', word: 'dinner', choices: [W('dinner', true), W('noon'), W('night')] }
    ]
  });

  /* ---------- kg2-en-bm4  My Day Song ---------- */
  L.push({
    id: 'kg2-en-bm4',
    title: 'My Day Song',
    lesson: '../../l/kg2-en-bm4/',
    questions: [
      { kind: 'word', word: 'cup', choices: [W('cup', true), W('school'), W('noon')] },
      { kind: 'word', word: 'school', choices: [W('school', true), W('cup'), W('noon')] },
      { kind: 'word', word: 'noon', choices: [W('noon', true), W('cup'), W('school')] },
      { kind: 'word', word: 'night', choices: [W('night', true), W('cup'), W('school')] },
      { kind: 'word', word: 'bed', choices: [W('bed', true), W('cup'), W('school')] }
    ]
  });

  /* ---------- kg2-en-bm5  Review: Colours and Meals ---------- */
  L.push({
    id: 'kg2-en-bm5',
    title: 'Review: Colours and Meals',
    lesson: '../../l/kg2-en-bm5/',
    questions: [
      { kind: 'word', word: 'sun', choices: [W('sun', true), W('apple'), W('breakfast')] },
      { kind: 'word', word: 'apple', choices: [W('apple', true), W('sun'), W('breakfast')] },
      { kind: 'word', word: 'breakfast', choices: [W('breakfast', true), W('sun'), W('apple')] },
      { kind: 'word', word: 'morning', choices: [W('morning', true), W('sun'), W('apple')] },
      { kind: 'word', word: 'lunch', choices: [W('lunch', true), W('sun'), W('apple')] }
    ]
  });

  /* ---------- kg2-en-bm6  Review: Beginning Letters ---------- */
  L.push({
    id: 'kg2-en-bm6',
    title: 'Review: Beginning Letters',
    lesson: '../../l/kg2-en-bm6/',
    questions: [
      { kind: 'letter', letter: 'J', choices: [W('juice', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'D', choices: [W('donkey', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'O', choices: [W('orange', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'B', choices: [W('bed', true), W('apple'), W('cat')] },
      { kind: 'letter', letter: 'R', choices: [W('rabbit', true), W('apple'), W('ball')] }
    ]
  });

  /* ---------- kg2-en-bm7  Review: Match the Letter ---------- */
  L.push({
    id: 'kg2-en-bm7',
    title: 'Review: Match the Letter',
    lesson: '../../l/kg2-en-bm7/',
    questions: [
      { kind: 'letter', letter: 'F', choices: [W('flag', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'R', choices: [W('rabbit', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'U', choices: [W('umbrella', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'S', choices: [W('school', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'B', choices: [W('bus', true), W('apple'), W('cat')] }
    ]
  });

  /* ---------- kg2-en-bm10  Review: Actions and Clothes ---------- */
  L.push({
    id: 'kg2-en-bm10',
    title: 'Review: Actions and Clothes',
    lesson: '../../l/kg2-en-bm10/',
    questions: [
      { kind: 'word', word: 'kick', choices: [W('kick', true), W('jump'), W('sock')] },
      { kind: 'word', word: 'jump', choices: [W('jump', true), W('kick'), W('sock')] },
      { kind: 'word', word: 'sock', choices: [W('sock', true), W('kick'), W('jump')] },
      { kind: 'word', word: 'foot', choices: [W('foot', true), W('kick'), W('jump')] },
      { kind: 'word', word: 'cap', choices: [W('cap', true), W('kick'), W('jump')] }
    ]
  });

  /* ---------- kg2-en-t2story1  Term 2 Unit 1 Story: Hesham and Amina ---------- */
  L.push({
    id: 'kg2-en-t2story1',
    title: 'Term 2 Unit 1 Story: Hesham and Amina',
    lesson: '../../l/kg2-en-t2story1/',
    questions: [
      { kind: 'word', word: 'fruits', choices: [W('fruits', true), W('vegetables'), W('banana')] },
      { kind: 'word', word: 'vegetables', choices: [W('vegetables', true), W('fruits'), W('banana')] },
      { kind: 'word', word: 'banana', choices: [W('banana', true), W('fruits'), W('vegetables')] },
      { kind: 'word', word: 'orange', choices: [W('orange', true), W('fruits'), W('vegetables')] },
      { kind: 'word', word: 'apple', choices: [W('apple', true), W('fruits'), W('vegetables')] }
    ]
  });

  /* ---------- kg2-en-t2ask1  Term 2 Unit 1 Story Questions ---------- */
  L.push({
    id: 'kg2-en-t2ask1',
    title: 'Term 2 Unit 1 Story Questions',
    lesson: '../../l/kg2-en-t2ask1/',
    questions: [
      { kind: 'word', word: 'fruits', choices: [W('fruits', true), W('vegetables'), W('orange')] },
      { kind: 'word', word: 'vegetables', choices: [W('vegetables', true), W('fruits'), W('orange')] },
      { kind: 'word', word: 'orange', choices: [W('orange', true), W('fruits'), W('vegetables')] },
      { kind: 'word', word: 'cucumber', choices: [W('cucumber', true), W('fruits'), W('vegetables')] },
      { kind: 'word', word: 'banana', choices: [W('banana', true), W('fruits'), W('vegetables')] }
    ]
  });

  /* ---------- kg2-en-t2song1  Term 2 Unit 1 Song: Food Song ---------- */
  L.push({
    id: 'kg2-en-t2song1',
    title: 'Term 2 Unit 1 Song: Food Song',
    lesson: '../../l/kg2-en-t2song1/',
    questions: [
      { kind: 'word', word: 'banana', choices: [W('banana', true), W('orange'), W('cucumber')] },
      { kind: 'word', word: 'orange', choices: [W('orange', true), W('banana'), W('cucumber')] },
      { kind: 'word', word: 'cucumber', choices: [W('cucumber', true), W('banana'), W('orange')] },
      { kind: 'word', word: 'chicken', choices: [W('chicken', true), W('banana'), W('orange')] },
      { kind: 'word', word: 'meat', choices: [W('meat', true), W('banana'), W('orange')] }
    ]
  });

  /* ---------- kg2-en-t2rev1  Term 2 Unit 1 Review ---------- */
  L.push({
    id: 'kg2-en-t2rev1',
    title: 'Term 2 Unit 1 Review',
    lesson: '../../l/kg2-en-t2rev1/',
    questions: [
      { kind: 'word', word: 'vegetables', choices: [W('vegetables', true), W('orange'), W('fruits')] },
      { kind: 'word', word: 'orange', choices: [W('orange', true), W('vegetables'), W('fruits')] },
      { kind: 'word', word: 'fruits', choices: [W('fruits', true), W('vegetables'), W('orange')] },
      { kind: 'word', word: 'cucumber', choices: [W('cucumber', true), W('vegetables'), W('orange')] },
      { kind: 'word', word: 'tooth', choices: [W('tooth', true), W('vegetables'), W('orange')] }
    ]
  });

  /* ---------- kg2-en-fm1  Remember With Me! ---------- */
  L.push({
    id: 'kg2-en-fm1',
    title: 'Remember With Me!',
    lesson: '../../l/kg2-en-fm1/',
    questions: [
      { kind: 'word', word: 'bee', choices: [W('bee', true), W('tiger'), W('cat')] },
      { kind: 'word', word: 'tiger', choices: [W('tiger', true), W('bee'), W('cat')] },
      { kind: 'word', word: 'cat', choices: [W('cat', true), W('bee'), W('tiger')] },
      { kind: 'word', word: 'dog', choices: [W('dog', true), W('bee'), W('tiger')] },
      { kind: 'word', word: 'sun', choices: [W('sun', true), W('bee'), W('tiger')] }
    ]
  });

  /* ---------- kg2-en-fm2  Greetings ---------- */
  L.push({
    id: 'kg2-en-fm2',
    title: 'Greetings',
    lesson: '../../l/kg2-en-fm2/',
    questions: [
      { kind: 'word', word: 'morning', choices: [W('morning', true), W('goodbye'), W('school')] },
      { kind: 'word', word: 'goodbye', choices: [W('goodbye', true), W('morning'), W('school')] },
      { kind: 'word', word: 'school', choices: [W('school', true), W('morning'), W('goodbye')] },
      { kind: 'word', word: 'teacher', choices: [W('teacher', true), W('morning'), W('goodbye')] },
      { kind: 'word', word: 'happy', choices: [W('happy', true), W('morning'), W('goodbye')] }
    ]
  });

  /* ---------- kg2-en-fm3  My School, My Classroom ---------- */
  L.push({
    id: 'kg2-en-fm3',
    title: 'My School, My Classroom',
    lesson: '../../l/kg2-en-fm3/',
    questions: [
      { kind: 'word', word: 'school', choices: [W('school', true), W('desk'), W('teacher')] },
      { kind: 'word', word: 'desk', choices: [W('desk', true), W('school'), W('teacher')] },
      { kind: 'word', word: 'teacher', choices: [W('teacher', true), W('school'), W('desk')] },
      { kind: 'word', word: 'chair', choices: [W('chair', true), W('school'), W('desk')] },
      { kind: 'word', word: 'window', choices: [W('window', true), W('school'), W('desk')] }
    ]
  });

  /* ---------- kg2-en-fm4  My School Bag! ---------- */
  L.push({
    id: 'kg2-en-fm4',
    title: 'My School Bag!',
    lesson: '../../l/kg2-en-fm4/',
    questions: [
      { kind: 'word', word: 'bag', choices: [W('bag', true), W('pencil'), W('book')] },
      { kind: 'word', word: 'pencil', choices: [W('pencil', true), W('bag'), W('book')] },
      { kind: 'word', word: 'book', choices: [W('book', true), W('bag'), W('pencil')] },
      { kind: 'word', word: 'crayon', choices: [W('crayon', true), W('bag'), W('pencil')] },
      { kind: 'word', word: 'ruler', choices: [W('ruler', true), W('bag'), W('pencil')] }
    ]
  });

  /* ---------- kg2-en-fm5  My Family ---------- */
  L.push({
    id: 'kg2-en-fm5',
    title: 'My Family',
    lesson: '../../l/kg2-en-fm5/',
    questions: [
      { kind: 'word', word: 'sister', choices: [W('sister', true), W('father'), W('mother')] },
      { kind: 'word', word: 'father', choices: [W('father', true), W('sister'), W('mother')] },
      { kind: 'word', word: 'mother', choices: [W('mother', true), W('sister'), W('father')] },
      { kind: 'word', word: 'grandfather', choices: [W('grandfather', true), W('sister'), W('father')] },
      { kind: 'word', word: 'brother', choices: [W('brother', true), W('sister'), W('father')] }
    ]
  });

  /* ---------- kg2-en-fm6  My Body Parts ---------- */
  L.push({
    id: 'kg2-en-fm6',
    title: 'My Body Parts',
    lesson: '../../l/kg2-en-fm6/',
    questions: [
      { kind: 'word', word: 'eyes', choices: [W('eyes', true), W('mouth'), W('arm')] },
      { kind: 'word', word: 'mouth', choices: [W('mouth', true), W('eyes'), W('arm')] },
      { kind: 'word', word: 'arm', choices: [W('arm', true), W('eyes'), W('mouth')] },
      { kind: 'word', word: 'hand', choices: [W('hand', true), W('eyes'), W('mouth')] },
      { kind: 'word', word: 'leg', choices: [W('leg', true), W('eyes'), W('mouth')] }
    ]
  });

  /* ---------- kg2-en-u1story  Let's Learn With a Story! (Unit 1) ---------- */
  L.push({
    id: 'kg2-en-u1story',
    title: 'Let\'s Learn With a Story! (Unit 1)',
    lesson: '../../l/kg2-en-u1story/',
    questions: [
      { kind: 'word', word: 'jump', choices: [W('jump', true), W('run'), W('kick')] },
      { kind: 'word', word: 'run', choices: [W('run', true), W('jump'), W('kick')] },
      { kind: 'word', word: 'kick', choices: [W('kick', true), W('jump'), W('run')] },
      { kind: 'word', word: 'ball', choices: [W('ball', true), W('jump'), W('run')] },
      { kind: 'word', word: 'throw', choices: [W('throw', true), W('jump'), W('run')] }
    ]
  });

  /* ---------- kg2-en-u2story  Let's Learn With a Story! (Unit 2) ---------- */
  L.push({
    id: 'kg2-en-u2story',
    title: 'Let\'s Learn With a Story! (Unit 2)',
    lesson: '../../l/kg2-en-u2story/',
    questions: [
      { kind: 'word', word: 't-shirt', choices: [W('t-shirt', true), W('dress'), W('shorts')] },
      { kind: 'word', word: 'dress', choices: [W('dress', true), W('t-shirt'), W('shorts')] },
      { kind: 'word', word: 'shorts', choices: [W('shorts', true), W('t-shirt'), W('dress')] },
      { kind: 'word', word: 'cap', choices: [W('cap', true), W('t-shirt'), W('dress')] },
      { kind: 'word', word: 'shoes', choices: [W('shoes', true), W('t-shirt'), W('dress')] }
    ]
  });

  /* ---------- kg2-en-u3story  Let's Learn With a Story! (Unit 3) ---------- */
  L.push({
    id: 'kg2-en-u3story',
    title: 'Let\'s Learn With a Story! (Unit 3)',
    lesson: '../../l/kg2-en-u3story/',
    questions: [
      { kind: 'word', word: 'flag', choices: [W('flag', true), W('bag'), W('bus')] },
      { kind: 'word', word: 'bag', choices: [W('bag', true), W('flag'), W('bus')] },
      { kind: 'word', word: 'bus', choices: [W('bus', true), W('flag'), W('bag')] },
      { kind: 'word', word: 'book', choices: [W('book', true), W('flag'), W('bag')] },
      { kind: 'word', word: 'orange', choices: [W('orange', true), W('flag'), W('bag')] }
    ]
  });

  /* ---------- kg2-en-u4story  Let's Learn With a Story! (Unit 4) ---------- */
  L.push({
    id: 'kg2-en-u4story',
    title: 'Let\'s Learn With a Story! (Unit 4)',
    lesson: '../../l/kg2-en-u4story/',
    questions: [
      { kind: 'word', word: 'morning', choices: [W('morning', true), W('breakfast'), W('school')] },
      { kind: 'word', word: 'breakfast', choices: [W('breakfast', true), W('morning'), W('school')] },
      { kind: 'word', word: 'school', choices: [W('school', true), W('morning'), W('breakfast')] },
      { kind: 'word', word: 'lunch', choices: [W('lunch', true), W('morning'), W('breakfast')] },
      { kind: 'word', word: 'bed', choices: [W('bed', true), W('morning'), W('breakfast')] }
    ]
  });

  /* ---------- kg2-en-manners1  Lesson 3: Listen, Learn, and Sing! (Manners) ---------- */
  L.push({
    id: 'kg2-en-manners1',
    title: 'Lesson 3: Listen, Learn, and Sing! (Manners)',
    lesson: '../../l/kg2-en-manners1/',
    questions: [
      { kind: 'word', word: 'play', choices: [W('play', true), W('jump'), W('run')] },
      { kind: 'word', word: 'jump', choices: [W('jump', true), W('play'), W('run')] },
      { kind: 'word', word: 'run', choices: [W('run', true), W('play'), W('jump')] },
      { kind: 'word', word: 'teacher', choices: [W('teacher', true), W('play'), W('jump')] },
      { kind: 'word', word: 'book', choices: [W('book', true), W('play'), W('jump')] }
    ]
  });

  /* ---------- kg2-en-manners2  Lesson 3: Listen, Learn, and Sing! (My Belongings) ---------- */
  L.push({
    id: 'kg2-en-manners2',
    title: 'Lesson 3: Listen, Learn, and Sing! (My Belongings)',
    lesson: '../../l/kg2-en-manners2/',
    questions: [
      { kind: 'word', word: 'socks', choices: [W('socks', true), W('shoes'), W('pants')] },
      { kind: 'word', word: 'shoes', choices: [W('shoes', true), W('socks'), W('pants')] },
      { kind: 'word', word: 'pants', choices: [W('pants', true), W('socks'), W('shoes')] },
      { kind: 'word', word: 'play', choices: [W('play', true), W('socks'), W('shoes')] },
      { kind: 'word', word: 'draw', choices: [W('draw', true), W('socks'), W('shoes')] }
    ]
  });

  /* ---------- kg2-en-manners3  Lesson 3: Listen, Learn, and Sing! (Be Responsible) ---------- */
  L.push({
    id: 'kg2-en-manners3',
    title: 'Lesson 3: Listen, Learn, and Sing! (Be Responsible)',
    lesson: '../../l/kg2-en-manners3/',
    questions: [
      { kind: 'word', word: 'school', choices: [W('school', true), W('play'), W('teacher')] },
      { kind: 'word', word: 'play', choices: [W('play', true), W('school'), W('teacher')] },
      { kind: 'word', word: 'teacher', choices: [W('teacher', true), W('school'), W('play')] },
      { kind: 'word', word: 'book', choices: [W('book', true), W('school'), W('play')] },
      { kind: 'word', word: 'rice', choices: [W('rice', true), W('school'), W('play')] }
    ]
  });

  /* ---------- kg2-en-manners4  Lesson 3: Listen, Learn, and Sing! (Hygiene and Healthy Food) ---------- */
  L.push({
    id: 'kg2-en-manners4',
    title: 'Lesson 3: Listen, Learn, and Sing! (Hygiene and Healthy Food)',
    lesson: '../../l/kg2-en-manners4/',
    questions: [
      { kind: 'word', word: 'teeth', choices: [W('teeth', true), W('soap'), W('water')] },
      { kind: 'word', word: 'soap', choices: [W('soap', true), W('teeth'), W('water')] },
      { kind: 'word', word: 'water', choices: [W('water', true), W('teeth'), W('soap')] },
      { kind: 'word', word: 'vegetables', choices: [W('vegetables', true), W('teeth'), W('soap')] },
      { kind: 'word', word: 'juice', choices: [W('juice', true), W('teeth'), W('soap')] }
    ]
  });

  /* ---------- kg2-en-t2u2lesson3  Term 2 Unit 2: Lesson 3 (Respect All Jobs) ---------- */
  L.push({
    id: 'kg2-en-t2u2lesson3',
    title: 'Term 2 Unit 2: Lesson 3 (Respect All Jobs)',
    lesson: '../../l/kg2-en-t2u2lesson3/',
    questions: [
      { kind: 'word', word: 'teacher', choices: [W('teacher', true), W('farmer'), W('school')] },
      { kind: 'word', word: 'farmer', choices: [W('farmer', true), W('teacher'), W('school')] },
      { kind: 'word', word: 'school', choices: [W('school', true), W('teacher'), W('farmer')] },
      { kind: 'word', word: 'pencil', choices: [W('pencil', true), W('teacher'), W('farmer')] },
      { kind: 'word', word: 'bag', choices: [W('bag', true), W('teacher'), W('farmer')] }
    ]
  });

  /* ---------- kg2-en-t2u2practice  Term 2 Unit 2: It's Practice Time! ---------- */
  L.push({
    id: 'kg2-en-t2u2practice',
    title: 'Term 2 Unit 2: It\'s Practice Time!',
    lesson: '../../l/kg2-en-t2u2practice/',
    questions: [
      { kind: 'word', word: 'teacher', choices: [W('teacher', true), W('draw'), W('happy')] },
      { kind: 'word', word: 'draw', choices: [W('draw', true), W('teacher'), W('happy')] },
      { kind: 'word', word: 'happy', choices: [W('happy', true), W('teacher'), W('draw')] },
      { kind: 'word', word: 'cat', choices: [W('cat', true), W('teacher'), W('draw')] },
      { kind: 'word', word: 'soap', choices: [W('soap', true), W('teacher'), W('draw')] }
    ]
  });

  /* ---------- kg2-en-t2u2story  Term 2 Unit 2 Story: Nader and Iman's Dream Jobs ---------- */
  L.push({
    id: 'kg2-en-t2u2story',
    title: 'Term 2 Unit 2 Story: Nader and Iman\'s Dream Jobs',
    lesson: '../../l/kg2-en-t2u2story/',
    questions: [
      { kind: 'word', word: 'farmer', choices: [W('farmer', true), W('teacher'), W('fruits')] },
      { kind: 'word', word: 'teacher', choices: [W('teacher', true), W('farmer'), W('fruits')] },
      { kind: 'word', word: 'fruits', choices: [W('fruits', true), W('farmer'), W('teacher')] },
      { kind: 'word', word: 'vegetables', choices: [W('vegetables', true), W('farmer'), W('teacher')] },
      { kind: 'word', word: 'school', choices: [W('school', true), W('farmer'), W('teacher')] }
    ]
  });

  /* ---------- kg2-en-t2u2ask  Term 2 Unit 2 Story Questions ---------- */
  L.push({
    id: 'kg2-en-t2u2ask',
    title: 'Term 2 Unit 2 Story Questions',
    lesson: '../../l/kg2-en-t2u2ask/',
    questions: [
      { kind: 'word', word: 'teacher', choices: [W('teacher', true), W('farmer'), W('school')] },
      { kind: 'word', word: 'farmer', choices: [W('farmer', true), W('teacher'), W('school')] },
      { kind: 'word', word: 'school', choices: [W('school', true), W('teacher'), W('farmer')] },
      { kind: 'word', word: 'draw', choices: [W('draw', true), W('teacher'), W('farmer')] },
      { kind: 'word', word: 'egg', choices: [W('egg', true), W('teacher'), W('farmer')] }
    ]
  });

  /* ---------- kg2-en-t2u2song  Term 2 Unit 2 Song: Who Helps Us? ---------- */
  L.push({
    id: 'kg2-en-t2u2song',
    title: 'Term 2 Unit 2 Song: Who Helps Us?',
    lesson: '../../l/kg2-en-t2u2song/',
    questions: [
      { kind: 'word', word: 'teacher', choices: [W('teacher', true), W('farmer'), W('rabbit')] },
      { kind: 'word', word: 'farmer', choices: [W('farmer', true), W('teacher'), W('rabbit')] },
      { kind: 'word', word: 'rabbit', choices: [W('rabbit', true), W('teacher'), W('farmer')] },
      { kind: 'word', word: 'umbrella', choices: [W('umbrella', true), W('teacher'), W('farmer')] },
      { kind: 'word', word: 'bus', choices: [W('bus', true), W('teacher'), W('farmer')] }
    ]
  });

  /* ---------- kg2-en-t2u2rev  Term 2 Unit 2 Review ---------- */
  L.push({
    id: 'kg2-en-t2u2rev',
    title: 'Term 2 Unit 2 Review',
    lesson: '../../l/kg2-en-t2u2rev/',
    questions: [
      { kind: 'word', word: 'school', choices: [W('school', true), W('teacher'), W('farmer')] },
      { kind: 'word', word: 'teacher', choices: [W('teacher', true), W('school'), W('farmer')] },
      { kind: 'word', word: 'farmer', choices: [W('farmer', true), W('school'), W('teacher')] },
      { kind: 'word', word: 'pencil', choices: [W('pencil', true), W('school'), W('teacher')] },
      { kind: 'word', word: 'nuts', choices: [W('nuts', true), W('school'), W('teacher')] }
    ]
  });

  /* ---------- kg2-en-t2u3lesson3  Term 2 Unit 3: Lesson 3 (Keep Our Earth Clean) ---------- */
  L.push({
    id: 'kg2-en-t2u3lesson3',
    title: 'Term 2 Unit 3: Lesson 3 (Keep Our Earth Clean)',
    lesson: '../../l/kg2-en-t2u3lesson3/',
    questions: [
      { kind: 'word', word: 'earth', choices: [W('earth', true), W('water'), W('space')] },
      { kind: 'word', word: 'water', choices: [W('water', true), W('earth'), W('space')] },
      { kind: 'word', word: 'space', choices: [W('space', true), W('earth'), W('water')] },
      { kind: 'word', word: 'trees', choices: [W('trees', true), W('earth'), W('water')] },
      { kind: 'word', word: 'planet', choices: [W('planet', true), W('earth'), W('water')] }
    ]
  });

  /* ---------- kg2-en-t2u3practice  Term 2 Unit 3: It's Practice Time! ---------- */
  L.push({
    id: 'kg2-en-t2u3practice',
    title: 'Term 2 Unit 3: It\'s Practice Time!',
    lesson: '../../l/kg2-en-t2u3practice/',
    questions: [
      { kind: 'word', word: 'water', choices: [W('water', true), W('school'), W('earth')] },
      { kind: 'word', word: 'school', choices: [W('school', true), W('water'), W('earth')] },
      { kind: 'word', word: 'earth', choices: [W('earth', true), W('water'), W('school')] },
      { kind: 'word', word: 'teacher', choices: [W('teacher', true), W('water'), W('school')] },
      { kind: 'word', word: 'planet', choices: [W('planet', true), W('water'), W('school')] }
    ]
  });

  /* ---------- kg2-en-t2u3story  Term 2 Unit 3 Story: Yasmine and the Sky ---------- */
  L.push({
    id: 'kg2-en-t2u3story',
    title: 'Term 2 Unit 3 Story: Yasmine and the Sky',
    lesson: '../../l/kg2-en-t2u3story/',
    questions: [
      { kind: 'word', word: 'sky', choices: [W('sky', true), W('sun'), W('moon')] },
      { kind: 'word', word: 'sun', choices: [W('sun', true), W('sky'), W('moon')] },
      { kind: 'word', word: 'moon', choices: [W('moon', true), W('sky'), W('sun')] },
      { kind: 'word', word: 'rocket', choices: [W('rocket', true), W('sky'), W('sun')] },
      { kind: 'word', word: 'star', choices: [W('star', true), W('sky'), W('sun')] }
    ]
  });

  /* ---------- kg2-en-t2u3ask  Term 2 Unit 3 Story Questions ---------- */
  L.push({
    id: 'kg2-en-t2u3ask',
    title: 'Term 2 Unit 3 Story Questions',
    lesson: '../../l/kg2-en-t2u3ask/',
    questions: [
      { kind: 'word', word: 'sun', choices: [W('sun', true), W('moon'), W('sky')] },
      { kind: 'word', word: 'moon', choices: [W('moon', true), W('sun'), W('sky')] },
      { kind: 'word', word: 'sky', choices: [W('sky', true), W('sun'), W('moon')] },
      { kind: 'word', word: 'earth', choices: [W('earth', true), W('sun'), W('moon')] },
      { kind: 'word', word: 'spaceship', choices: [W('spaceship', true), W('sun'), W('moon')] }
    ]
  });

  /* ---------- kg2-en-t2u3song  Term 2 Unit 3 Song: Our Space Song ---------- */
  L.push({
    id: 'kg2-en-t2u3song',
    title: 'Term 2 Unit 3 Song: Our Space Song',
    lesson: '../../l/kg2-en-t2u3song/',
    questions: [
      { kind: 'word', word: 'space', choices: [W('space', true), W('sky'), W('sun')] },
      { kind: 'word', word: 'sky', choices: [W('sky', true), W('space'), W('sun')] },
      { kind: 'word', word: 'sun', choices: [W('sun', true), W('space'), W('sky')] },
      { kind: 'word', word: 'moon', choices: [W('moon', true), W('space'), W('sky')] },
      { kind: 'word', word: 'planet', choices: [W('planet', true), W('space'), W('sky')] }
    ]
  });

  /* ---------- kg2-en-t2u3rev  Term 2 Unit 3 Review ---------- */
  L.push({
    id: 'kg2-en-t2u3rev',
    title: 'Term 2 Unit 3 Review',
    lesson: '../../l/kg2-en-t2u3rev/',
    questions: [
      { kind: 'word', word: 'sky', choices: [W('sky', true), W('moon'), W('cat')] },
      { kind: 'word', word: 'moon', choices: [W('moon', true), W('sky'), W('cat')] },
      { kind: 'word', word: 'cat', choices: [W('cat', true), W('sky'), W('moon')] },
      { kind: 'word', word: 'sun', choices: [W('sun', true), W('sky'), W('moon')] },
      { kind: 'word', word: 'star', choices: [W('star', true), W('sky'), W('moon')] }
    ]
  });

  /* ---------- kg2-en-t2u4lesson3  Term 2 Unit 4: Lesson 3 (Good Manners at the Beach) ---------- */
  L.push({
    id: 'kg2-en-t2u4lesson3',
    title: 'Term 2 Unit 4: Lesson 3 (Good Manners at the Beach)',
    lesson: '../../l/kg2-en-t2u4lesson3/',
    questions: [
      { kind: 'word', word: 'swim', choices: [W('swim', true), W('sea'), W('play')] },
      { kind: 'word', word: 'sea', choices: [W('sea', true), W('swim'), W('play')] },
      { kind: 'word', word: 'play', choices: [W('play', true), W('swim'), W('sea')] },
      { kind: 'word', word: 'beach', choices: [W('beach', true), W('swim'), W('sea')] },
      { kind: 'word', word: 'water', choices: [W('water', true), W('swim'), W('sea')] }
    ]
  });

  /* ---------- kg2-en-t2u4practice  Term 2 Unit 4: It's Practice Time! ---------- */
  L.push({
    id: 'kg2-en-t2u4practice',
    title: 'Term 2 Unit 4: It\'s Practice Time!',
    lesson: '../../l/kg2-en-t2u4practice/',
    questions: [
      { kind: 'word', word: 'play', choices: [W('play', true), W('teacher'), W('beach')] },
      { kind: 'word', word: 'teacher', choices: [W('teacher', true), W('play'), W('beach')] },
      { kind: 'word', word: 'beach', choices: [W('beach', true), W('play'), W('teacher')] },
      { kind: 'word', word: 'bucket', choices: [W('bucket', true), W('play'), W('teacher')] },
      { kind: 'word', word: 'sea', choices: [W('sea', true), W('play'), W('teacher')] }
    ]
  });

  /* ---------- kg2-en-t2u4story  Term 2 Unit 4 Story: Sara and Zein at the Beach ---------- */
  L.push({
    id: 'kg2-en-t2u4story',
    title: 'Term 2 Unit 4 Story: Sara and Zein at the Beach',
    lesson: '../../l/kg2-en-t2u4story/',
    questions: [
      { kind: 'word', word: 'beach', choices: [W('beach', true), W('sea'), W('bucket')] },
      { kind: 'word', word: 'sea', choices: [W('sea', true), W('beach'), W('bucket')] },
      { kind: 'word', word: 'bucket', choices: [W('bucket', true), W('beach'), W('sea')] },
      { kind: 'word', word: 'seashell', choices: [W('seashell', true), W('beach'), W('sea')] },
      { kind: 'word', word: 'sandcastle', choices: [W('sandcastle', true), W('beach'), W('sea')] }
    ]
  });

  /* ---------- kg2-en-t2u4song  Term 2 Unit 4 Song: Summer Time Song ---------- */
  L.push({
    id: 'kg2-en-t2u4song',
    title: 'Term 2 Unit 4 Song: Summer Time Song',
    lesson: '../../l/kg2-en-t2u4song/',
    questions: [
      { kind: 'word', word: 'play', choices: [W('play', true), W('beach'), W('sea')] },
      { kind: 'word', word: 'beach', choices: [W('beach', true), W('play'), W('sea')] },
      { kind: 'word', word: 'sea', choices: [W('sea', true), W('play'), W('beach')] },
      { kind: 'word', word: 'swimming', choices: [W('swimming', true), W('play'), W('beach')] },
      { kind: 'word', word: 'sandcastle', choices: [W('sandcastle', true), W('play'), W('beach')] }
    ]
  });

  /* ---------- kg2-en-t2u4rev  Term 2 Unit 4 Review ---------- */
  L.push({
    id: 'kg2-en-t2u4rev',
    title: 'Term 2 Unit 4 Review',
    lesson: '../../l/kg2-en-t2u4rev/',
    questions: [
      { kind: 'word', word: 'beach', choices: [W('beach', true), W('sandcastle'), W('bucket')] },
      { kind: 'word', word: 'sandcastle', choices: [W('sandcastle', true), W('beach'), W('bucket')] },
      { kind: 'word', word: 'bucket', choices: [W('bucket', true), W('beach'), W('sandcastle')] },
      { kind: 'word', word: 'zebra', choices: [W('zebra', true), W('beach'), W('sandcastle')] },
      { kind: 'word', word: 'lion', choices: [W('lion', true), W('beach'), W('sandcastle')] }
    ]
  });

  /* ---------- kg2-en-t2u1lesson3  Term 2 Unit 1: Lesson 3 (Table Manners) ---------- */
  L.push({
    id: 'kg2-en-t2u1lesson3',
    title: 'Term 2 Unit 1: Lesson 3 (Table Manners)',
    lesson: '../../l/kg2-en-t2u1lesson3/',
    questions: [
      { kind: 'word', word: 'teacher', choices: [W('teacher', true), W('throw'), W('hand')] },
      { kind: 'word', word: 'throw', choices: [W('throw', true), W('teacher'), W('hand')] },
      { kind: 'word', word: 'hand', choices: [W('hand', true), W('teacher'), W('throw')] },
      { kind: 'word', word: 'cup', choices: [W('cup', true), W('teacher'), W('throw')] },
      { kind: 'word', word: 'rice', choices: [W('rice', true), W('teacher'), W('throw')] }
    ]
  });

  /* ---------- kg2-en-t2u1practice  Term 2 Unit 1: It's Practice Time! ---------- */
  L.push({
    id: 'kg2-en-t2u1practice',
    title: 'Term 2 Unit 1: It\'s Practice Time!',
    lesson: '../../l/kg2-en-t2u1practice/',
    questions: [
      { kind: 'word', word: 'star', choices: [W('star', true), W('hand'), W('apple')] },
      { kind: 'word', word: 'hand', choices: [W('hand', true), W('star'), W('apple')] },
      { kind: 'word', word: 'apple', choices: [W('apple', true), W('star'), W('hand')] },
      { kind: 'word', word: 'cucumber', choices: [W('cucumber', true), W('star'), W('hand')] },
      { kind: 'word', word: 'rice', choices: [W('rice', true), W('star'), W('hand')] }
    ]
  });

  /* ---------- kg2-en-t2end1  Term 2 End-of-Term Review: Beginning Letters ---------- */
  L.push({
    id: 'kg2-en-t2end1',
    title: 'Term 2 End-of-Term Review: Beginning Letters',
    lesson: '../../l/kg2-en-t2end1/',
    questions: [
      { kind: 'letter', letter: 'N', choices: [W('nuts', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'E', choices: [W('eggs', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'B', choices: [W('box', true), W('apple'), W('cat')] },
      { kind: 'letter', letter: 'Z', choices: [W('zebra', true), W('apple'), W('ball')] },
      { kind: 'letter', letter: 'R', choices: [W('ruler', true), W('apple'), W('ball')] }
    ]
  });

  /* ---------- kg2-en-t2end4  Term 2 End-of-Term Review: Who Am I? ---------- */
  L.push({
    id: 'kg2-en-t2end4',
    title: 'Term 2 End-of-Term Review: Who Am I?',
    lesson: '../../l/kg2-en-t2end4/',
    questions: [
      { kind: 'word', word: 'box', choices: [W('box', true), W('orange'), W('chicken')] },
      { kind: 'word', word: 'orange', choices: [W('orange', true), W('box'), W('chicken')] },
      { kind: 'word', word: 'chicken', choices: [W('chicken', true), W('box'), W('orange')] },
      { kind: 'word', word: 'school', choices: [W('school', true), W('box'), W('orange')] },
      { kind: 'word', word: 'cucumber', choices: [W('cucumber', true), W('box'), W('orange')] }
    ]
  });

  /* ---------- kg2-en-t2u4ask  Unit 4 Story Questions (Sara and Zein) ---------- */
  L.push({
    id: 'kg2-en-t2u4ask',
    title: 'Unit 4 Story Questions (Sara and Zein)',
    lesson: '../../l/kg2-en-t2u4ask/',
    questions: [
      { kind: 'word', word: 'beach', choices: [W('beach', true), W('happy'), W('swim')] },
      { kind: 'word', word: 'happy', choices: [W('happy', true), W('beach'), W('swim')] },
      { kind: 'word', word: 'swim', choices: [W('swim', true), W('beach'), W('happy')] },
      { kind: 'word', word: 'sea', choices: [W('sea', true), W('beach'), W('happy')] },
      { kind: 'word', word: 'bucket', choices: [W('bucket', true), W('beach'), W('happy')] }
    ]
  });

  /* ---------- kg1-en-18  Numbers 1-5 ---------- */
  L.push({
    id: 'kg1-en-18',
    title: 'Numbers 1-5',
    lesson: '../../l/kg1-en-18/',
    questions: [
      { kind: 'count', word: 'apple', n: 2, choices: [{ n: 2, ok: true }, { n: 1 }, { n: 3 }] },
      { kind: 'count', word: 'star', n: 3, choices: [{ n: 3, ok: true }, { n: 2 }, { n: 4 }] },
      { kind: 'count', word: 'ball', n: 1, choices: [{ n: 1, ok: true }, { n: 2 }, { n: 3 }] },
      { kind: 'count', word: 'cup', n: 4, choices: [{ n: 4, ok: true }, { n: 3 }, { n: 5 }] },
      { kind: 'count', word: 'cat', n: 5, choices: [{ n: 5, ok: true }, { n: 4 }, { n: 6 }] }
    ]
  });

  /* ---------- kg2-en-num1  Numbers 1-10: Numbers Are Fun! ---------- */
  L.push({
    id: 'kg2-en-num1',
    title: 'Numbers 1-10: Numbers Are Fun!',
    lesson: '../../l/kg2-en-num1/',
    questions: [
      { kind: 'count', word: 'ball', n: 6, choices: [{ n: 6, ok: true }, { n: 5 }, { n: 7 }] },
      { kind: 'count', word: 'star', n: 7, choices: [{ n: 7, ok: true }, { n: 6 }, { n: 8 }] },
      { kind: 'count', word: 'apple', n: 8, choices: [{ n: 8, ok: true }, { n: 7 }, { n: 9 }] },
      { kind: 'count', word: 'cup', n: 9, choices: [{ n: 9, ok: true }, { n: 8 }, { n: 10 }] },
      { kind: 'count', word: 'cat', n: 10, choices: [{ n: 10, ok: true }, { n: 9 }, { n: 11 }] }
    ]
  });

  /* ---------- kg2-en-num2  Numbers 3-10: Numbers Are Fun! ---------- */
  L.push({
    id: 'kg2-en-num2',
    title: 'Numbers 3-10: Numbers Are Fun!',
    lesson: '../../l/kg2-en-num2/',
    questions: [
      { kind: 'count', word: 'apple', n: 3, choices: [{ n: 3, ok: true }, { n: 2 }, { n: 4 }] },
      { kind: 'count', word: 'star', n: 4, choices: [{ n: 4, ok: true }, { n: 3 }, { n: 5 }] },
      { kind: 'count', word: 'ball', n: 5, choices: [{ n: 5, ok: true }, { n: 4 }, { n: 6 }] },
      { kind: 'count', word: 'cup', n: 6, choices: [{ n: 6, ok: true }, { n: 5 }, { n: 7 }] },
      { kind: 'count', word: 'cat', n: 7, choices: [{ n: 7, ok: true }, { n: 6 }, { n: 8 }] }
    ]
  });

  /* ---------- kg2-en-bm8  Review: Count and Circle ---------- */
  L.push({
    id: 'kg2-en-bm8',
    title: 'Review: Count and Circle',
    lesson: '../../l/kg2-en-bm8/',
    questions: [
      { kind: 'count', word: 'star', n: 2, choices: [{ n: 2, ok: true }, { n: 1 }, { n: 3 }] },
      { kind: 'count', word: 'ball', n: 4, choices: [{ n: 4, ok: true }, { n: 3 }, { n: 5 }] },
      { kind: 'count', word: 'apple', n: 6, choices: [{ n: 6, ok: true }, { n: 5 }, { n: 7 }] },
      { kind: 'count', word: 'cup', n: 8, choices: [{ n: 8, ok: true }, { n: 7 }, { n: 9 }] },
      { kind: 'count', word: 'cat', n: 3, choices: [{ n: 3, ok: true }, { n: 2 }, { n: 4 }] }
    ]
  });

  /* ---------- kg2-en-bm9  Review: Count and Match ---------- */
  L.push({
    id: 'kg2-en-bm9',
    title: 'Review: Count and Match',
    lesson: '../../l/kg2-en-bm9/',
    questions: [
      { kind: 'count', word: 'apple', n: 5, choices: [{ n: 5, ok: true }, { n: 4 }, { n: 6 }] },
      { kind: 'count', word: 'star', n: 9, choices: [{ n: 9, ok: true }, { n: 8 }, { n: 10 }] },
      { kind: 'count', word: 'ball', n: 7, choices: [{ n: 7, ok: true }, { n: 6 }, { n: 8 }] },
      { kind: 'count', word: 'cup', n: 2, choices: [{ n: 2, ok: true }, { n: 1 }, { n: 3 }] },
      { kind: 'count', word: 'cat', n: 4, choices: [{ n: 4, ok: true }, { n: 3 }, { n: 5 }] }
    ]
  });

  /* ---------- kg2-en-t2u1numbers  Term 2 Unit 1: Numbers are Fun! ---------- */
  L.push({
    id: 'kg2-en-t2u1numbers',
    title: 'Term 2 Unit 1: Numbers are Fun!',
    lesson: '../../l/kg2-en-t2u1numbers/',
    questions: [
      { kind: 'count', word: 'ball', n: 3, choices: [{ n: 3, ok: true }, { n: 2 }, { n: 4 }] },
      { kind: 'count', word: 'apple', n: 5, choices: [{ n: 5, ok: true }, { n: 4 }, { n: 6 }] },
      { kind: 'count', word: 'star', n: 7, choices: [{ n: 7, ok: true }, { n: 6 }, { n: 8 }] },
      { kind: 'count', word: 'cup', n: 9, choices: [{ n: 9, ok: true }, { n: 8 }, { n: 10 }] },
      { kind: 'count', word: 'cat', n: 2, choices: [{ n: 2, ok: true }, { n: 1 }, { n: 3 }] }
    ]
  });

  /* ---------- kg2-en-t2end2  Term 2 End-of-Term Review: Count and Circle ---------- */
  L.push({
    id: 'kg2-en-t2end2',
    title: 'Term 2 End-of-Term Review: Count and Circle',
    lesson: '../../l/kg2-en-t2end2/',
    questions: [
      { kind: 'count', word: 'apple', n: 4, choices: [{ n: 4, ok: true }, { n: 3 }, { n: 5 }] },
      { kind: 'count', word: 'star', n: 6, choices: [{ n: 6, ok: true }, { n: 5 }, { n: 7 }] },
      { kind: 'count', word: 'ball', n: 8, choices: [{ n: 8, ok: true }, { n: 7 }, { n: 9 }] },
      { kind: 'count', word: 'cup', n: 10, choices: [{ n: 10, ok: true }, { n: 9 }, { n: 11 }] },
      { kind: 'count', word: 'cat', n: 5, choices: [{ n: 5, ok: true }, { n: 4 }, { n: 6 }] }
    ]
  });

  /* ---------- kg2-en-t2end3  Term 2 End-of-Term Review: Count and Match ---------- */
  L.push({
    id: 'kg2-en-t2end3',
    title: 'Term 2 End-of-Term Review: Count and Match',
    lesson: '../../l/kg2-en-t2end3/',
    questions: [
      { kind: 'count', word: 'ball', n: 2, choices: [{ n: 2, ok: true }, { n: 1 }, { n: 3 }] },
      { kind: 'count', word: 'apple', n: 3, choices: [{ n: 3, ok: true }, { n: 2 }, { n: 4 }] },
      { kind: 'count', word: 'star', n: 5, choices: [{ n: 5, ok: true }, { n: 4 }, { n: 6 }] },
      { kind: 'count', word: 'cup', n: 7, choices: [{ n: 7, ok: true }, { n: 6 }, { n: 8 }] },
      { kind: 'count', word: 'cat', n: 9, choices: [{ n: 9, ok: true }, { n: 8 }, { n: 10 }] }
    ]
  });
  /* ---------- kg2-en-u3  Unit 3: My Week! ----------
     الحروف الأربعة بتاعة الوحدة (O, B, F, L) بالصور، والأيام بالكلام: اليوم
     ملوش صورة، فالبطاقة نفسها هي الكلمة. */
  L.push({
    id: 'kg2-en-u3',
    title: 'Unit 3: My Week!',
    lesson: '../../l/kg2-en-u3/',
    questions: [
      { kind: 'letter', letter: 'O', choices: [W('orange', true), W('bag'), W('leg')] },
      { kind: 'letter', letter: 'L', choices: [W('leg', true), W('bag'), W('flag')] },
      { kind: 'text', word: 'Today is Sunday. What day is tomorrow?',
        choices: [{ text: 'Monday', ok: true }, { text: 'Saturday' }, { text: 'Tuesday' }] },
      { kind: 'text', word: 'Today is Wednesday. What day was yesterday?',
        choices: [{ text: 'Tuesday', ok: true }, { text: 'Thursday' }, { text: 'Monday' }] },
      { kind: 'text', word: 'Which day comes before Monday?',
        choices: [{ text: 'Sunday', ok: true }, { text: 'Tuesday' }, { text: 'Saturday' }] }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
