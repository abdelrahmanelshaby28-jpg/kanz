# Picture manifest — generated photoreal set

Every picture in `play/img/lib/` was generated in this environment on 24 Dec 2026 for this
pilot. There is no third-party licence to name because there is no third party: the images were made
here, and the recipe below is the record. Nothing is traced, borrowed or downloaded, and nothing came
from a scan or a stock library.

## One template, one slot

Every one of the seventeen used the same prompt. Only `{OBJECT}` changed:

```
Photorealistic studio photograph of {OBJECT}, the only object in the frame, centred on a seamless pure white background. Shot from a slightly raised eye-level angle with a 50mm lens at f/8, soft large softbox light from the upper left, a gentle soft contact shadow directly under the object, no shadow cast on the background, no reflections, no props, no text, no watermark, no border. The object sits alone and complete with an even margin of empty white all around it; nothing is cropped and nothing touches the edge of the frame. Natural true-to-life colours, sharp focus, fine detail. Square composition.
```

Tool: image generation at `smart` quality, 1:1, 1K. Output 1254x1254 PNG, saved to /downloads/gen-<key>.png.

## Post-processing (applied to every file, no exceptions)

1. The object's box is measured on the raw render (any channel below 225, so the soft shadow does not
   count as the object).
2. The whole frame is rescaled with LANCZOS so the object's **longest side is 80% of a 600 px canvas**.
   This is what makes the cards read as one set: a horse and a whale carry the same weight.
3. Pasted onto a 600x600 pure-white canvas with the object's **bottom edge on one baseline at 88% height**,
   horizontally centred, so every picture stands on the same line and the contact shadow stays under it.
4. Measured after the fact: longest side 0.793-0.799 of the frame for all seventeen, tightest edge margin
   8.1% of the frame. Nothing is cropped, nothing touches an edge, no picture relies on a crop to look right.

## The seventeen

| word (book spelling) | object | file | prompt object phrase | note |
|---|---|---|---|---|
| برتقال | orange | orange.png | a single whole ripe orange, unpeeled, glossy dimpled skin |  |
| موز | banana | banana.png | a bunch of three ripe yellow bananas joined at the stem |  |
| قرد | monkey | monkey.png | a single small brown monkey sitting upright, full body, long tail curled beside it |  |
| بطيخ | watermelon | watermelon.png | a single whole watermelon, green striped rind, complete and uncut |  |
| نحلة | bee | bee.png | a single honeybee in flight, full body, translucent wings, yellow and black striped abdomen |  |
| جبن | cheese | cheese.png | a wedge of pale yellow cheese with round holes |  |
| باب | door | door.png | a closed wooden house door with panels and a round brass handle, seen straight on |  |
| فأر | mouse | mouse.png | a single small grey house mouse standing on all fours, compact body, short tail, small rounded ears |  |
| قمح | wheat | wheat.png | a bundle of golden wheat stalks with ripe grain ears |  |
| بطة | duck | duck.png | a single white duck standing, whole body, orange bill and orange webbed feet |  |
| حمامة | dove | dove.png | a single white dove standing, whole body, plain closed beak, nothing held in its beak |  |
| حصان | horse | horse.png | a single brown horse standing in side view, whole body including all four legs and tail |  |
| مفتاح | key | key.png | a single old-fashioned brass key with a round bow and cut teeth |  |
| مركب | boat | boat.png | a small wooden sailboat with one white sail, complete hull and mast | first take had a white sail on a white background: the sail vanished and the picture read as a hull with a stick. Regenerated with a cream canvas sail. |
| ماعز | goat | goat.png | a single brown and white goat standing, whole body, short backward-curving horns |  |
| بقرة | cow | cow.png | a single brown and white dairy cow standing in side view, whole body |  |
| حوت | whale | whale.png | a single blue whale in side view, full body, tail fluke and flippers visible | first take was a long thin side view with no shadow, so it carried far less visual weight than every other card and floated. Regenerated in a three-quarter view with a contact shadow. |

## Regenerated once, with the reason

- **مركب** (boat): first take had a white sail on a white background: the sail vanished and the picture read as a hull with a stick. Regenerated with a cream canvas sail.
- **حوت** (whale): first take was a long thin side view with no shadow, so it carried far less visual weight than every other card and floated. Regenerated in a three-quarter view with a contact shadow.

Nothing was substituted. One word is HELD: **قمح** (wheat). The book's picture on page 20 is a heap of
golden grain, which could honestly be قمح or حبوب, so it is not used in any question until the name is
settled. Its picture stays in the library unused.

## How a lesson uses one

A lesson names the WORD, never a file: `W('برتقال', true)` in `data.js` resolves through
`wordlib.js`, which maps the word to its file, its object phrase, its date and its size. A word the
library does not hold throws at load (`KANZ_WORD`), so a lesson can never render a blank tile or a
substitute. Adding a word to KG means adding one entry here and one picture beside it.

## Where they are used

All three pilot lessons (`kg1-ar-17`, `kg1-ar-19`, `kg1-ar-21`) now show this set, through the word
library. The older Fluent set in `img/3d/` is still on disk, unused, kept only as a reference.

## 25 Dec: every picture regenerated at 1000 px

The user asked for the picture quality to match or beat the three pilot lessons and for nothing to be
downscaled to 600. All 17 were regenerated with the same template and the same prompt phrases, and 29
new words were generated for the KG1 Arabic build. Every file is now a 1000x1000 PNG produced by
`tools/norm.py`, which applies the same three steps as before, measured on the raw render:

1. object box = any channel below 225 (the soft shadow stays out),
2. longest side scaled to 80% of a 1000 px canvas,
3. bottom edge on the baseline at 88% of the height, horizontally centred.

One picture was rejected and regenerated: the toy block came back with a red "A" printed on its face,
which is text on a picture and wrong for an Arabic KG app. The replacement is a plain wooden cube.

Words added for KG1 Arabic: apple, ball, beanie, bed, bell, blocks, books, cat, easel, elephant,
fridge, gerbera, lion, milk, pen, ruler, sparrow, strawberry, toyblock, ear, axe, jug, pineapple,
car, bicycle, train, cake, mirror, book.

## Replaced and added, 25 Dec 2026

Two pictures were replaced after the parent looked at them on screen, and two were added for a lesson
that had no usable word of its own.

| word | object | file | prompt object phrase | why |
|---|---|---|---|---|
| شمس | sun | sun.png | a single cheerful cartoon sun, one round golden-yellow disc with short triangular rays all around, flat vector children-book illustration | the first take was a photograph of the sun's real surface, a mottled orange disc; a child reads that as a ball, not as the sun in the sky. This is the one drawn object in the set. |
| خبز | bread | bread.png | a single whole round Arabic khubz flatbread loaf, golden brown top with a few light blisters, soft and puffy, uncut and complete | the first take was a flat focaccia, which reads as pizza. |
| رمانة | pomegranate | rumman.png | a single whole ripe pomegranate, deep red glossy skin, small calyx crown on top, uncut and complete | new word for حرف الراء (kg1-ar-43) |
| ريشة | feather | reesha.png | a single soft bird feather, pale brown and cream with a visible central shaft and fine barbs, lying flat | new word for حرف الراء (kg1-ar-43) |

All four went through the same `tools/norm.py` pass and are 1000x1000.

## Batch 3 — 40 words, 25 Dec 2026

The third batch: 40 words from the remaining KG1 Arabic lessons, generated with the same template,
`smart` quality, 1:1, 1K, and the same `tools/norm.py` pass, so every file is a 1000x1000 PNG.

36 are new files. Four words reuse a picture the library already had, because the object was already
drawn and a second file of the same object would only be a duplicate:

| word | file already in the library | why |
|---|---|---|
| وردة | rose.png (ورد) | same object: a red rose with a green stem and leaves |
| نجمة | star.png (نجم) | same object: a five-pointed star |
| مظروف | envelope.png (ظرف) | same object, same phrase: a closed white envelope with a red stamp |
| ظبي | gazelle.png (غزال) | same object: a gazelle standing, slender horns |

The 36 new files: apricot, bone, brain, building, cheetah, clay, crow, desk, eagle, fire, glasses,
glue, hamster, hazelnut, hedgehog, hoopoe, iron, juice, ladybug, mosquito, octopus, onion, owl,
parrot, pear, penguin, perfume, pillow, plow, pyramid, ruby, scissors, shark, submarine, umbrella,
window. Nothing was rejected and nothing was regenerated; nothing was substituted.

Every file was looked at: one object, pure white background, nothing printed on the object. Two
pictures carry a note for later:

- **وسادة** (pillow) is white on white. It reads as a pillow from its shading and contact shadow, but
  it is the lowest-contrast card in the set.
- **حشرة** (ladybug): the lesson word is the general "insect"; the picture is the ladybug the batch
  table named. If a lesson needs the general word, that is a question about the word, not the picture.
