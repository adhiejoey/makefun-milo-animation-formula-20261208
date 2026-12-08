# Scene-Locked: The Milo Animation Formula

[![make.fun · u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/adhiejoey/makefun-milo-animation-formula-20261208/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/adhiejoey/makefun-milo-animation-formula-20261208/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A scene-locked prompt formula for AI animation video of **Milo the Orange Cat and the Rain Lantern** — from the first rainy street to the lantern's glow. One canonical character-lock block (Milo's design + proportions, repeated verbatim in every scene prompt) and one sound lock (rain + lantern hum) hold character, sound and look steady shot after shot, with a concrete 5-step workflow and tool chain a stranger can follow without asking.

## Run

```sh
node main.ts
# writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
```

Node 22, stdlib only, no dependencies, no network. The program validates the entry is 1–1000 characters (gate) and throws otherwise.

## The formula

```
MILO FORMULA: scene-locked AI animation.
TEMPLATE: "[LOCK] + [SCENE]. [CAM]. [LIGHT]. [SOUND]. Style: soft 3D, 24fps, 9:16."
LOCK (paste verbatim in EVERY scene prompt): "Milo, a small orange tabby cat, round face, big amber eyes, pink nose, white chest patch, short tail with dark-orange stripes, same proportions every shot."
SOUND LOCK: rain -18dB + lantern hum 220Hz, piano minor key, no dialogue; same mix all scenes.
LOOK: lantern glow = ONLY warm light; rain cool blue-grey; warm/cool contrast always.
WORKFLOW: 1) Ref sheet (front/side/close-up). 2) Image/scene, fixed seed, ref on. 3) Image-to-video 5s/clip, motion 3/10. 4) Upscale 1080p, amber LUT. 5) Mix -14 LUFS. Tools: Midjourney/Flux, Runway/Kling, CapCut/DaVinci.
S1 STREET: [LOCK] alone, shivering on wet cobblestones, wide shot, lantern glow far ahead.
S2 FIND: [LOCK] follows glow, close-up paw splashing puddle, glow grows warm.
S3 GLOW: [LOCK] curls under lantern, eyes reflect amber, slow push-in, rain hushes, hum swells.
```

995 characters — inside the 1–1000 gate.
