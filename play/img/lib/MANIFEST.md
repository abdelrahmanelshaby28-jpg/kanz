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

## 25 Dec: batch 1 of the play pictures (40 words)

Batch 1 of the play-mode picture list, same template, same phrases as the rows below, same
`smart` / 1:1 / 1K render and the same three post-processing steps, so every file is a
1000x1000 PNG. Measured after the fact: longest side 0.797-0.800 of the frame, tightest edge
margin 8.0%. Every picture was looked at before it was committed: one object, white seamless
background, nothing written on it. Nothing was substituted.

| word (book spelling) | object | file | prompt object phrase | note |
|---|---|---|---|---|
| سمكة | fish | fish.png | a single whole fish in side view, silver scales, complete body with tail and fins |  |
| دلفين | dolphin | dolphin.png | a single grey dolphin in side view, full body, curved back and tail fluke |  |
| سلحفاة | turtle | turtle.png | a single green turtle seen from the side, complete shell and all four legs |  |
| سفينة | ship | ship.png | a large ship with a white hull and a red funnel, seen in side view, whole vessel |  |
| رمل | sand | sand.png | a small soft mound of golden sand, nothing else |  |
| ماء | water | water.png | a clear glass filled with still water, seen straight on |  |
| كرسي | chair | chair.png | a single wooden chair with four legs and a backrest, seen straight on |  |
| سكر | sugar | sugar.png | a small white bowl filled with white sugar cubes |  |
| ساعة | clock | clock.png | a round wall clock with a white face, black numbers and two hands |  |
| سنجاب | squirrel | squirrel.png | a single small brown squirrel sitting upright, full body, bushy tail curled behind |  |
| تراب | soil | soil.png | a small heap of dark brown garden soil, nothing else |  |
| تين | fig | fig.png | a single whole purple fig with a short green stalk, uncut |  |
| نملة | ant | ant.png | a single black ant in side view, full body, six legs and two antennae |  |
| عنب | grapes | grapes.png | a single bunch of green grapes with a short stem |  |
| نعامة | ostrich | ostrich.png | a single ostrich standing, whole body, long neck and long legs |  |
| أسنان | teeth | teeth.png | a set of clean white teeth on a soft pink gum, seen straight on, no face |  |
| هدية | gift | gift.png | a single gift box wrapped in red paper with a gold ribbon and bow |  |
| جحر | burrow | burrow.png | a round hole in a grassy earth bank, a rabbit hole seen from the front |  |
| يمامة | turtledove | turtledove.png | a single pale grey-brown turtledove standing, whole body, small black half-collar on the side of its neck, plain closed beak | own picture, not the white dove already in dove.png: a pale grey-brown turtledove with a black half-collar |
| ياسمين | jasmine | jasmine.png | a small sprig of white jasmine flowers with green leaves |  |
| يقطين | pumpkin | pumpkin.png | a single whole orange pumpkin with a short green stem, uncut |  |
| بيض | eggs | eggs.png | a small group of three whole white eggs in a shallow nest |  |
| يوسفي | tangerine | tangerine.png | a single whole tangerine, orange skin, with one green leaf, uncut |  |
| شارع | street | street.png | a quiet street with a road, two pavements and a few buildings, seen from eye level |  |
| شمعة | candle | candle.png | a single white candle standing with a small yellow flame |  |
| أرنب | rabbit | rabbit.png | a single white rabbit sitting, whole body, long ears upright |  |
| عسل | honey | honey.png | a small glass jar of golden honey with a wooden dipper |  |
| عربة | cart | cart.png | a small wooden hand cart with two wheels, seen from the side |  |
| ثعلب | fox | fox.png | a single red fox standing, whole body, bushy tail |  |
| توت | mulberry | mulberry.png | a small pile of dark red mulberries with two green leaves |  |
| ثور | bull | bull.png | a single brown bull standing in side view, whole body, two horns |  |
| تلفاز | television | television.png | a flat television set on a small stand, screen facing front |  |
| ثعبان | snake | snake.png | a single green snake in side view, whole long body, head raised |  |
| بيت | house | house.png | a single small house with a red roof, a door and two windows |  |
| ثوم | garlic | garlic.png | a single whole garlic bulb with white papery skin, uncut |  |
| جورب | sock | sock.png | a single pair of woollen socks, one standing folded over the other |  |
| خيمة | tent | tent.png | a single triangular canvas tent with a flap entrance, seen from the front |  |
| خاتم | ring | ring.png | a single gold ring with a red stone, seen from above |  |
| حذاء | shoe | shoe.png | a single pair of brown leather shoes side by side, seen from the side |  |
| حقيبة | bag | bag.png | a single school bag with two straps and a front pocket |  |
