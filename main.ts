// Scene-Locked: The Milo Animation Formula — make.fun micro-bounty.
// Writes one scene-locked animation formula to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Node 22 stdlib only, no dependencies, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "MILO FORMULA: scene-locked AI animation.",
  'TEMPLATE: "[LOCK] + [SCENE]. [CAM]. [LIGHT]. [SOUND]. Style: soft 3D, 24fps, 9:16."',
  'LOCK (paste verbatim in EVERY scene prompt): "Milo, a small orange tabby cat, round face, big amber eyes, pink nose, white chest patch, short tail with dark-orange stripes, same proportions every shot."',
  "SOUND LOCK: rain -18dB + lantern hum 220Hz, piano minor key, no dialogue; same mix all scenes.",
  "LOOK: lantern glow = ONLY warm light; rain cool blue-grey; warm/cool contrast always.",
  "WORKFLOW: 1) Ref sheet (front/side/close-up). 2) Image/scene, fixed seed, ref on. 3) Image-to-video 5s/clip, motion 3/10. 4) Upscale 1080p, amber LUT. 5) Mix -14 LUFS. Tools: Midjourney/Flux, Runway/Kling, CapCut/DaVinci.",
  "S1 STREET: [LOCK] alone, shivering on wet cobblestones, wide shot, lantern glow far ahead.",
  "S2 FIND: [LOCK] follows glow, close-up paw splashing puddle, glow grows warm.",
  "S3 GLOW: [LOCK] curls under lantern, eyes reflect amber, slow push-in, rain hushes, hum swells.",
].join("\n");

const len = [...ENTRY].length;
if (len < 1 || len > 1000) {
  throw new Error(`entry length ${len} outside gate 1-1000 characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${len} characters) to ${outDir}`);
