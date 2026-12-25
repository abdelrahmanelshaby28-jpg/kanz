# Animal sound manifest

All nine animal words in the round have a sound here. Nine of nine are collected.
Every file below is a real recording under a licence that allows reuse with attribution (CC0,
CC BY or public domain). CC BY-SA was refused, and so was every human imitation, however good.

Files are trimmed to the loudest five seconds of the source, mono, AAC 64 kbps, with a short fade
in and out, so a tap is one short sound and not a thirty-second field recording.

**What "verified" means here, exactly.** I checked each recording against its own source record:
the file's description, its author, and where it comes from (a named field-recording site, or a
published paper's supplementary audio). I did not listen to them, because I cannot hear. Before
any of these ships, somebody with ears should hear the five and say they are right.

## Collected (9 of 9)

| word | English | file | length | licence | author | source |
|---|---|---|---|---|---|---|
| نحلة | bee | `bee.m4a` | 5.0s | CC BY 3.0 | Free Sounds Library, user Spanac | https://commons.wikimedia.org/wiki/File:Bee_buzzing_sound_(animal_noises).opus |
| حمامة | dove | `dove.m4a` | 5.0s | Public domain | mary905 | https://commons.wikimedia.org/wiki/File:Dove_cooing.ogg |
| ماعز | goat | `goat.m4a` | 5.0s | Public domain | stephan | https://commons.wikimedia.org/wiki/File:Herd_of_goats_bleating.ogg |
| حوت | whale | `whale.m4a` | 5.0s | CC BY 2.5 | Garland E, Gedamke J, Rekdahl M, Noad M, Garrigue C, Gales N | https://commons.wikimedia.org/wiki/File:Humpback-Whale-Song-on-the-Southern-Ocean-Feeding-Grounds-Implications-for-Cultural-Transmission-pone.0079422.s003.oga |
| حصان | horse | `horse.m4a` | 2.3s | Public domain | — (Wikimedia Commons) | https://commons.wikimedia.org/wiki/File:Wiehern.ogg |
| قرد | monkey | `monkey.m4a` | 5.0s | CC BY 4.0 | not stated on the file page | https://commons.wikimedia.org/wiki/File:Mantled_Howler_Monkey_(Alouatta_palliata)_(W_ALOUATTA_PALLIATA_R1_C2).ogg |
| بقرة | cow | `cow.m4a` | 5.0s | Public Domain Mark 1.0 | Cow Of Wretchedness | https://archive.org/details/cow-044 |
| بطة | duck | `duck.m4a` | 1.25s | CC0 1.0 | OwennewO | https://freesound.org/s/719115/ |
| فأر | mouse | `mouse.m4a` | 2.2s | CC0 1.0 | shyguy014 | https://freesound.org/s/463789/ |

Evidence per file:
- **bee** — the source title names it a bee buzzing sound effect, from a sound-effect library. It is
  a buzz, not a voice, but it is a library effect rather than a field recording, so it is the
  weakest of the five on provenance.
- **dove** — described as a dove cooing, 8s, uploaded as a personal field recording.
- **goat** — "Herd of goats bleating", 43s, a farm recording. Its neighbour in the same category,
  "Man bleats like Goat", is exactly the trap this rule exists for and was refused.
- **whale** — supplementary audio to a published paper on humpback song, described as a New
  Caledonia 2010 song. Strongest provenance of the five.
- **monkey** — "Mantled Howler Monkey calls, recorded in Santa Rosa National Park, Costa Rica", 58s
  of field recording. Strong evidence it is a real monkey, but the file page does not name the
  author, so the attribution line is incomplete until it is found.
- **horse** — "Wiehern.ogg", described as "a sounding recording of a neighing horse", 2.3s, public
  domain. This replaced the 1.8s acoustic stimulus from the paper, which was provisional. It is a
  real neigh, and 2.3s is short but it is the whole sound.

- **duck** — "Ducks Quacking To Each Other", a male and a female duck quacking, 1.25 s, used whole.
  CC0 is marked on the sound's own page. The first duck file I picked was refused at the last step:
  its description said "sound of duck made with bird call (decoy)", a caller imitating a duck, which
  is exactly the trap this rule exists for. This one is two real ducks.
- **mouse** — "Mouse Squeaks.wav", a real house mouse, the loudest 2.2 s of a 28.7 s recording
  (19.9-22.1 s), high-passed at 700 Hz to drop the room rumble. CC0 is marked on the sound's own
  page. Mouse calls are largely ultrasonic, which is why the audible part is thin and quiet.

Both came from Freesound's own CDN: the file used is the sound's HQ preview of the same CC0
recording, because downloading the original needs a signed-in account. Same recording, Freesound's
transcode. If the originals are wanted later, the two pages above have a download button.

Attribution to carry wherever these play: author + licence name + link, as recorded above.

## Filled after being silent (2)

| word | English | what changed | why it was silent before |
|---|---|---|---|
| بطة | duck | `duck.m4a` added | every recording under an allowed licence I had found was a person imitating a duck ("quack like a duck", hunters practising calls). |
| فأر | mouse | `mouse.m4a` added | no audible real mouse recording turned up on Wikimedia Commons; mouse vocalisation is largely ultrasonic. |

Both were found on Freesound under CC0 and are real animal recordings. Nothing about the rule
changed: a human imitation is still refused, and so is CC BY-SA.

## Still missing (0 of 9)

| word | English | what I found | why nothing is in |
|---|---|---|---|
| — | — | nothing | all nine words now have a recording |

## Automated transcript check (24 Dec)

Every file was run through a speech transcriber. **All seven returned "no speech detected"**, so
none of them is a human imitation or a voice-over. This is a machine check on the audio, not a
listener's judgement, and it is recorded as such: it rules out speech, it does not prove the sound
is the right animal.

| file | transcript check |
|---|---|
| bee.m4a | no speech detected |
| dove.m4a | no speech detected |
| goat.m4a | no speech detected |
| horse.m4a | no speech detected |
| monkey.m4a | no speech detected |
| whale.m4a | no speech detected |
| cow.m4a | no speech detected |
| duck.m4a | Gemini: "Pa-pa, pa-pa" — the engines hear quacking as syllables, which is what a quack sounds like. Source description names two real ducks; a human ear should still confirm. |
| mouse.m4a | Gemini: no speech. Deepgram returned the single word "Okay.", the usual hallucination on a short quiet non-speech clip; Gemini's own description of the audio is outdoor chirping and hiss, no words. Worth a human ear before it ships. |

## How the sound is wired

- `wordlib.js` carries `sound: 'audio/<english>.m4a'` on all nine words. A word without that
  field is silent, and the code stays that way for any word added later without a recording.
- A tap on a picture plays that animal's sound, right answer or wrong, because the sound belongs to
  the animal, not to the answer.
- Nothing is fetched until the child taps, so a slow connection downloads only the sounds actually
  touched. Each file is about 42 KB, five seconds, mono AAC 64 kbps.
- The sound never starts before the picture is on screen: if the image has not decoded yet, the play
  waits for its load event.
- Tested in all three lessons: on a tap the page calls play() with that tile's own file (monkey in
  kg1-ar-17, bee in kg1-ar-19, dove in kg1-ar-21), and the tile still marks right or wrong as before.
  What could not be tested headless is that a speaker makes a noise: that needs a human ear.

## Where the next attempt goes

- Wikimedia Commons has been rate-limiting my searches ("too many requests"), which is why this is
  five and not nine. Category crawling still works; search is unreliable.
If a licensed duck or mouse recording turns up later, adding it is one line in `wordlib.js` and one
file in `play/audio/`. Nothing else changes.
