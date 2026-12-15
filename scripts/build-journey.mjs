#!/usr/bin/env node
/**
 * BUILD THE HOMEPAGE JOURNEY (frame sequence for the HyperFrames composition)
 * ─────────────────────────────────────────────────────────────────────────
 * Input: the walkthrough video. Frames are counted from --offset seconds
 * (frame 0 = the first frame at 34 s, the same numbering as a full
 * extraction with `ffmpeg -ss 34 … f_%05d.jpg`).
 *
 * 1. ENHANCE: each chosen shot is decoded straight from the video (no
 *    intermediate JPEGs) and run through: temporal denoise (hqdn3d, using
 *    the frames before it), deblocking, Lanczos upscale to 1920×1080,
 *    contrast-adaptive sharpening (cas) plus a light unsharp mask, and a
 *    touch of contrast/saturation. Enhanced masters are written as
 *    high-quality JPEGs to --masters.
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
 *   node scripts/build-journey.mjs --video "D:/Websites/MV/Frames video/sample video.mp4" --offset 34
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

const VIDEO = arg("video", path.resolve(root, "../Frames video/sample video.mp4"));
const MASTERS = arg("masters", path.resolve(path.dirname(VIDEO), "journey-enhanced"));
const OFFSET = Number(arg("offset", "34")); // seconds into the video where frame 0 is
const PAD = 6; // frames decoded before each shot so the temporal denoiser is warmed up
const ENHANCE = [
  "hqdn3d=1.4:1.4:4.5:4.5",
  "deblock=filter=weak:block=8",
  "scale=1920:1080:flags=lanczos",
  "cas=strength=0.75",
  "unsharp=5:5:0.25:5:5:0",
  "eq=contrast=1.035:saturation=1.045",
].join(",");
const SOURCE_FPS = 24;
const STEP = 3; // keep every 3rd frame → 8 frames per second of footage
const TRIM = 3; // drop frames next to each cut
const SEQ_FPS = SOURCE_FPS / STEP;

/** Chapters → shots [start, end] in source-video seconds (from scene detection). */
const CHAPTERS = [
  { id: "arrival", shots: [[53.75, 57.75], [72.75, 76.71]] },
  { id: "threshold", shots: [[82.75, 84.71], [100.75, 103.83]] },
  { id: "living", shots: [[109.79, 113.71], [113.71, 116.75]] },
  { id: "stair", shots: [[125.75, 129.75], [129.75, 133.75]] },
  { id: "kitchen", shots: [[183.79, 187.83], [187.83, 189.88]] },
  { id: "atrium", shots: [[235.83, 239.83], [246.83, 251.88]] },
  { id: "private", shots: [[381.96, 385.96]] },
  { id: "stone", shots: [[420.92, 424.92]] },
  { id: "courtyard", shots: [[592.04, 595.96], [595.96, 599.0]] },
  { id: "dusk", shots: [[638.96, 644.0]] },
];

const SETS = [
  { key: "d", width: 1920, height: 1080, vf: "null", quality: 80 },
  { key: "m", width: 608, height: 1080, vf: "crop=608:1080:656:0", quality: 82 },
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

if (!MANIFEST_ONLY) {
  if (!fs.existsSync(VIDEO)) {
    console.error(`Video not found: ${VIDEO}`);
    process.exit(1);
  }

  // 1. Enhance the chosen frames, shot by shot, straight from the video.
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
