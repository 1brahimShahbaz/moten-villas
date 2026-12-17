#!/usr/bin/env node
/**
 * BUILD THE HOMEPAGE JOURNEY (frame sequence for the HyperFrames composition)
 * ─────────────────────────────────────────────────────────────────────────
 * Input: the walkthrough video (currently Moten Villas' own house film,
 * "new sample video.mp4": 1280×720, 24 fps, ~1.2 Mbps). Frames are counted
 * from --offset seconds (0 for this film).
 *
 * 1. ENHANCE: each chosen shot is decoded straight from the video (no
 *    intermediate JPEGs) and run through: a crop that leaves out the
 *    burned-in logo in the top-right corner (x ≥ 1092; 1092×614 keeps
 *    16:9), temporal denoise (hqdn3d, using the frames before it),
 *    non-local-means denoise for the compression blotches, strong
 *    deblocking, Lanczos upscale to 1920×1080, contrast-adaptive
 *    sharpening (cas) plus a light unsharp mask, and a touch of
 *    contrast/saturation. Enhanced masters are written as high-quality
 *    JPEGs to --masters.
 * 2. ENCODE: two WebP sets for the web, in public/journey/frames/:
 *      d/  1920×1080 landscape (desktop, landscape tablets)
 *      m/   608×1080 centre crop, portrait (phones, portrait tablets)
 * 3. manifest.js (composition), src/lib/journey.manifest.json (website),
 *    poster.webp, and self-hosted GSAP + HyperFrames runtime in lib/.
 *
 * Each chapter is a list of continuous camera moves ("shots") in SOURCE VIDEO
 * seconds. Within a shot every STEP-th frame is kept.
 *
 * Usage:
 *   node scripts/build-journey.mjs --video "D:/Websites/MV/Frames video/new sample video.mp4" --offset 0
 *   node scripts/build-journey.mjs --encode-only     (re-encode WebP from the saved masters)
 *   node scripts/build-journey.mjs --manifest-only   (rewrite manifests, keep frames)
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : fallback;
};

const VIDEO = arg("video", path.resolve(root, "../../Frames video/new sample video.mp4"));
const MASTERS = arg("masters", path.resolve(path.dirname(VIDEO), "journey-enhanced-moten"));
const OFFSET = Number(arg("offset", "0")); // seconds into the video where frame 0 is
const PAD = 6; // frames decoded before each shot so the temporal denoiser is warmed up
const ENHANCE = [
  "crop=1092:614:0:53", // leaves out the corner logo (x 1092–1260, y 22–135 in the 1280×720 source)
  "hqdn3d=1.2:1.2:5:5",
  "nlmeans=s=2.2:p=7:pc=5:r=11:rc=9",
  "deblock=filter=strong:block=8",
  "scale=1920:1080:flags=lanczos",
  "cas=strength=0.6",
  "unsharp=5:5:0.35:5:5:0",
  "eq=contrast=1.035:saturation=1.045",
].join(",");
const SOURCE_FPS = 24;
const STEP = 3; // keep every 3rd frame → 8 frames per second of footage
const TRIM = 3; // drop frames next to each cut
const SEQ_FPS = SOURCE_FPS / STEP;

/**
 * Chapters → shots [start, end] in source-video seconds (scene detection at
 * 0.25, checked by eye). Left out on purpose: the founder's walk-through
 * (89–95, a person in frame), the logo title cards (0–1, 96) and the split
 * screens (2–4, 87). Shots 10, 82 and 86 contain a second cut or dissolve,
 * so only their clean part is used. Every kept frame was checked for people.
 */
const CHAPTERS = [
  { id: "arrival", shots: [[8.917, 11.125], [13.25, 15.375]] }, // facade at dusk, side elevation
  { id: "threshold", shots: [[11.125, 13.25], [19.7, 21.5], [22.0, 23.875]] }, // entrance steps, front door, foyer
  { id: "living", shots: [[26.0, 28.167], [30.292, 32.417], [32.417, 34.542]] }, // lounges
  { id: "stair", shots: [[172.0, 174.083], [151.458, 152.542], [137.5, 139.708]] }, // stair + planted void, glass stair
  { id: "kitchen", shots: [[38.958, 41.167], [41.167, 43.208], [43.208, 45.333]] }, // dining, island, joinery wall
  { id: "atrium", shots: [[148.333, 150.375], [150.375, 151.458], [195.45, 198.79], [225.625, 228.875]] }, // ring pendants, void, chandelier
  { id: "private", shots: [[47.5, 49.625], [184.75, 186.792], [188.833, 190.875]] }, // bedrooms
  { id: "stone", shots: [[180.5, 182.708], [111.667, 113.792], [118.167, 120.5]] }, // marble shower, bath
  { id: "courtyard", shots: [[15.375, 17.5], [109.542, 111.667], [153.625, 154.708]] }, // garden, lawn, courtyard
  { id: "dusk", shots: [[206.375, 208.625], [208.65, 210.55], [214.958, 217.042]] }, // night facade and aerials
];

const SETS = [
  { key: "d", width: 1920, height: 1080, vf: "null", quality: 70 },
  { key: "m", width: 608, height: 1080, vf: "crop=608:1080:656:0", quality: 74 },
];

const outDir = path.join(root, "public/journey");
const ffmpeg = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });

// Plan: which source frames each shot contributes, where each chapter and
// each cut (first frame of a new shot) falls in the web sequence. Pure maths,
// so --manifest-only can rewrite the manifest without re-encoding.
let total = 0;
const plan = [];
const cuts = [];
const chapters = CHAPTERS.map((c) => {
  const from = total;
  for (const [a, b] of c.shots) {
    const n0 = Math.ceil((a - OFFSET) * SOURCE_FPS) + TRIM;
    const n1 = Math.floor((b - OFFSET) * SOURCE_FPS) - TRIM;
    const keep = Math.floor((n1 - n0) / STEP) + 1;
    plan.push({ n0, keep, at: total });
    if (total > 0) cuts.push(total);
    total += keep;
  }
  return { id: c.id, from, to: total - 1 };
});

const MANIFEST_ONLY = process.argv.includes("--manifest-only");
const ENCODE_ONLY = process.argv.includes("--encode-only");

if (!MANIFEST_ONLY) {
  if (!fs.existsSync(VIDEO)) {
    console.error(`Video not found: ${VIDEO}`);
    process.exit(1);
  }

  // 1. Enhance the chosen frames, shot by shot, straight from the video.
  if (!ENCODE_ONLY) {
  fs.rmSync(MASTERS, { recursive: true, force: true });
  fs.mkdirSync(MASTERS, { recursive: true });
  for (const { n0, keep, at } of plan) {
    const startFrame = n0 - PAD;
    const seek = (OFFSET * SOURCE_FPS + startFrame) / SOURCE_FPS + 0.001;
    ffmpeg([
      "-ss", seek.toFixed(4), "-i", VIDEO, "-an",
      "-frames:v", String(keep), // counts OUTPUT frames (after select)
      "-vf", `${ENHANCE},select=gte(n\\,${PAD})*not(mod(n-${PAD}\\,${STEP}))`,
      "-fps_mode", "passthrough", "-q:v", "2",
      "-start_number", String(at), path.join(MASTERS, "%04d.jpg"),
    ]);
  }
  const made = fs.readdirSync(MASTERS).filter((f) => f.endsWith(".jpg")).length;
  if (made !== total) throw new Error(`Expected ${total} enhanced frames, got ${made}`);
  console.log(`enhanced masters: ${made} frames → ${MASTERS}`);
  }

  // 2. Encode each web set as numbered WebP files.
  fs.mkdirSync(outDir, { recursive: true });
  for (const s of SETS) {
    const dir = path.join(outDir, "frames", s.key);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    ffmpeg([
      "-framerate", String(SEQ_FPS), "-start_number", "0", "-i", path.join(MASTERS, "%04d.jpg"),
      "-vf", s.vf, "-fps_mode", "passthrough",
      "-c:v", "libwebp", "-quality", String(s.quality), "-compression_level", "6", "-preset", "photo",
      "-start_number", "0", path.join(dir, "%04d.webp"),
    ]);
    const n = fs.readdirSync(dir).length;
    if (n !== total) throw new Error(`Set ${s.key}: expected ${total} frames, got ${n}`);
    console.log(`set ${s.key}: ${n} frames`);
  }

  // 3. Poster (first frame) for no-JS / reduced motion.
  fs.copyFileSync(path.join(outDir, "frames/d/0000.webp"), path.join(outDir, "poster.webp"));
}

// 4. Manifest for the composition and the website.
const manifest = {
  count: total,
  fps: SEQ_FPS,
  sets: Object.fromEntries(SETS.map((s) => [s.key, { width: s.width, height: s.height }])),
  /** first frame of each new shot: never blended with the frame before it */
  cuts,
  chapters,
};
fs.writeFileSync(path.join(outDir, "manifest.js"), `window.__JOURNEY__ = ${JSON.stringify(manifest)};\n`);
fs.writeFileSync(path.join(root, "src/lib/journey.manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

// 5. Self-host GSAP and the HyperFrames runtime next to the composition.
const lib = path.join(outDir, "lib");
fs.mkdirSync(lib, { recursive: true });
fs.copyFileSync(path.join(root, "node_modules/gsap/dist/gsap.min.js"), path.join(lib, "gsap.min.js"));
fs.copyFileSync(path.join(root, "node_modules/@hyperframes/player/dist/hyperframe.runtime.iife.js"), path.join(lib, "hyperframe.runtime.iife.js"));

console.log(`journey: ${total} frames, ${chapters.length} chapters, ${(total / SEQ_FPS).toFixed(1)} s`);
