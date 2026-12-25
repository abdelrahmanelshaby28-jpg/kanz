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

## Batch 2 — 40 pictures, produced on branch kg-play-img-batch2 (commit 5b031b2)

Same template and same `tools/norm.py` pass as everything else. Reviewed one by one at full size

before merging; all 40 accepted. Notes worth keeping: **طائرة** is a three-quarter view rather than a
side view (it carried more weight on the card, and reads as a plane at a glance); **وجه** is a
photograph of a child's face, not a drawing, so **شمس** stays the only drawn object in the set;
**غيمة** and **هلال** sit on a very light sky rather than pure white, which still reads cleanly on
the white card; **طبل** and **لعبة** hold more than one object because the object phrase asks for it.

| word (book spelling) | object | file | prompt object phrase | note |
|---|---|---|---|---|
| طائرة | airplane | airplane.png | a single passenger airplane in side view, whole aircraft, wings and tail |  |
| ذراع | arm | arm.png | a bare human arm from shoulder to hand, seen from the side, no body |  |
| وطواط | bat | bat.png | a single brown bat in flight with wings spread, full body |  |
| زجاجة | bottle | bottle.png | a single clear glass bottle with a cork, seen straight on |  |
| صندوق | box | box.png | a single closed wooden crate with visible planks, seen at an angle |  |
| زبدة | butter | butter.png | a block of pale yellow butter on a small white plate |  |
| فراشة | butterfly | butterfly.png | a single butterfly with open orange and black wings, seen from above |  |
| صوص | chick | chick.png | a single small yellow chick standing, whole body |  |
| غيمة | cloud | cloud.png | a single soft white cloud on a plain sky |  |
| ذرة | corn | corn.png | a single whole corn cob with green husk leaves peeled back |  |
| هلال | crescent | crescent.png | a single golden crescent moon on a plain sky |  |
| كلب | dog | dog.png | a single brown dog standing, whole body, tail up |  |
| طبل | drum | drum.png | a single round drum with a red rim and two drumsticks |  |
| ظرف | envelope | envelope.png | a single closed white envelope with a red stamp, seen at an angle |  |
| وجه | face | face.png | a round child's face, simple features, eyes, nose and mouth, no hair |  |
| صقر | falcon | falcon.png | a single falcon perched, whole body, hooked beak, folded wings |  |
| علم | flag | flag.png | a single flag on a pole, cloth hanging loose, plain green |  |
| ذبابة | fly | fly.png | a single housefly in side view, full body, two wings |  |
| غابة | forest | forest.png | a small group of green trees standing close together on grass |  |
| شوكة | fork | fork.png | a single silver table fork, seen flat from above |  |
| ضفدع | frog | frog.png | a single green frog sitting, whole body, four legs |  |
| زرافة | giraffe | giraffe.png | a single giraffe standing, whole body, long neck, brown patches |  |
| غوريلا | gorilla | gorilla.png | a single gorilla sitting upright, whole body, dark fur |  |
| لمبة | light bulb | light-bulb.png | a single glass light bulb glowing warm yellow |  |
| مسجد | mosque | mosque.png | a single small mosque with one dome and one minaret |  |
| زيتون | olives | olives.png | a small bowl of green olives with two leaves |  |
| طاووس | peacock | peacock.png | a single peacock standing with its tail fanned, whole body |  |
| هاتف | phone | phone.png | a single smartphone seen from the front, plain dark screen |  |
| فطيرة | pie | pie.png | a single round pie with a golden lattice crust in a dish |  |
| راديو | radio | radio.png | a small portable radio with a speaker grille and a dial |  |
| روبوت | robot | robot.png | a small toy robot standing, square head, two arms, two legs |  |
| صاروخ | rocket | rocket.png | a single white rocket standing upright with red fins and a pointed nose |  |
| قارب | rowboat | rowboat.png | a small wooden rowboat with two oars, seen from the side |  |
| صابون | soap | soap.png | a single bar of pale soap with a soft lather beside it |  |
| شاي | tea | tea.png | a small glass cup of dark tea on a saucer |  |
| نمر | tiger | tiger.png | a single tiger standing in side view, whole body, orange with black stripes |  |
| طماطم | tomato | tomato.png | a single whole red tomato with a green stalk, uncut |  |
| لعبة | toy | toy.png | a small pile of children's toys: a ball, a wooden block and a small car |  |
| ذئب | wolf | wolf.png | a single grey wolf standing, whole body, pointed ears and tail |  |
| يخت | yacht | yacht.png | a single white sailing yacht with one tall mast, seen from the side |  |

## Four shared pictures (25 Dec 2026, for KG2 Arabic)

These four KG2 words use a picture that already existed. The library is keyed by the word, so each
word still needs its own entry, but no new file was made:

| word | file it shares | with |
|---|---|---|
| منزل | house.png | بيت |
| فراشات | butterfly.png | فراشة |
| لبن | milk.png | حليب |
| مكعب | blocks.png | مكعبات |
| حافلة | bus.png | حافلة مدرسة — قصّة من كتاب كي جي ٢ العربي، صفحة ٧٨ المطبوعة |
| مائدة | table.png | طاولة بكرسيّن — قصّة من كتاب كي جي ٢ العربي، صفحة ٤٧ المطبوعة |
| مقلمة | pencilcase.png | مقلمة بأقلام ومقص — قصّة من كتاب كي جي ٢ العربي، صفحة ٦٦ المطبوعة |
| قاطرة | qatira.png | قاطرة ديزل حمراء — قصّة من كتاب كي جي ٢ العربي، صفحة ٩١ المطبوعة |
