/**
 * VIDEOS
 * ──────
 * Every video is referenced BY KEY, exactly like images.ts. All entries are
 * VERIFIED: published by Moten Villas on its own YouTube channel
 * (https://www.youtube.com/@motendevelopers9848, retrieved Dec 2026).
 *
 * `sourceTitle` is the title as published on YouTube. `title` is a cleaned,
 * editorial version for the site; facts (plot sizes, phases, build times,
 * names and roles) are only those stated in the published title.
 *
 * kind:
 *   "film"  — landscape, 16:9 (long-form uploads)
 *   "short" — vertical, 9:16 (YouTube Shorts)
 *
 * `thumb` is the thumbnail YouTube serves for that upload. Some older films
 * only have a letterboxed 4:3 thumbnail; <VideoEmbed> crops it to the frame.
 */

export const CHANNEL_URL = "https://www.youtube.com/@motendevelopers9848";

export interface SiteVideo {
  id: string;
  kind: "film" | "short";
  title: string;
  sourceTitle: string;
  /** short meta line: location, plot, etc. Only facts from the published title. */
  meta?: string;
  /** m:ss, as shown on YouTube (films only) */
  duration?: string;
  thumb: string;
  /** testimonial speaker, as named in the published title */
  person?: { name: string; role?: string };
}

const yt = (id: string, file: string) => `https://i.ytimg.com/vi/${id}/${file}.jpg`;

export const videos = {
  /* ── Long-form films ───────────────────────────────────── */
  house1300: {
    id: "3fg07ANuWws",
    kind: "film",
    title: "A 1,300-yard residence, built in fourteen months",
    sourceTitle: "DHA karachi Luxurious house built by MotenVillas plot size is 1300 yards built in just 14 months.",
    meta: "DHA Karachi · 1,300 sq. yd.",
    duration: "4:07",
    thumb: yt("3fg07ANuWws", "maxresdefault"),
  },
  spanishVilla: {
    id: "F-TrPzDFnXo",
    kind: "film",
    title: "Built around the client's dream: a custom Spanish villa",
    sourceTitle: "Built Around the Client's Dream – A Custom Luxury spanish Villa by Moten Villas in DHA karachi.",
    meta: "DHA Karachi",
    duration: "1:35",
    thumb: yt("F-TrPzDFnXo", "hqdefault"),
  },
  studioReel: {
    id: "B9cB7AjYdRs",
    kind: "film",
    title: "Designing and building exceptional homes",
    sourceTitle: "MotenVillas Designing & building exceptional homes in DHA Karachi with quality, elegance,& expertise",
    meta: "DHA Karachi",
    duration: "1:00",
    thumb: yt("B9cB7AjYdRs", "hqdefault"),
  },
  villa26Tour: {
    id: "bSYkAw3bN2c",
    kind: "film",
    title: "The 26th Villa: full house tour",
    sourceTitle: "Moten Villas 26th Villa Full House Tour",
    meta: "Full walkthrough",
    duration: "4:51",
    thumb: yt("bSYkAw3bN2c", "maxresdefault"),
  },
  bungalow1000Phase6: {
    id: "HXqX8fn8poI",
    kind: "film",
    title: "A 1,000-yard bungalow in Phase 6",
    sourceTitle: "Moten Villas 1000 yards Banglow DHA phase 6 Karachi Build your dream home with MotenVillas.",
    meta: "DHA Phase 6 · 1,000 sq. yd.",
    duration: "4:51",
    thumb: yt("HXqX8fn8poI", "maxresdefault"),
  },
  phase8Basement: {
    id: "zHfgKW_nHQA",
    kind: "film",
    title: "A 100-yard house with basement, near Creek Vista",
    sourceTitle: "DHA Karachi Phase 8 Near creek Vista apartments 100 yards Luxury house with basement by MotenVillas.",
    meta: "DHA Phase 8 · 100 sq. yd.",
    duration: "3:10",
    thumb: yt("zHfgKW_nHQA", "maxresdefault"),
  },
  seharClassical: {
    id: "cXsGdRjXeRk",
    kind: "film",
    title: "A classical house on Khayaban-e-Sehar",
    sourceTitle: "DHA karachi khayaban-e-sehar phase VI luxurious classical house Built by MotenVillas ( SOLD)",
    meta: "DHA Phase 6 · Khayaban-e-Sehar",
    duration: "2:41",
    thumb: yt("cXsGdRjXeRk", "maxresdefault"),
  },
  phase8House120: {
    id: "7CKHcEX8Vhc",
    kind: "film",
    title: "A 120-yard house in Phase 8",
    sourceTitle: "DHA karachi outstanding 120yards house at phase 8 build by MotenVillas ( Sold Alhamdullilah)",
    meta: "DHA Phase 8 · 120 sq. yd.",
    duration: "2:07",
    thumb: yt("7CKHcEX8Vhc", "maxresdefault"),
  },
  phase8ThreeStorey: {
    id: "u-R13aBQeNg",
    kind: "film",
    title: "A three-storey, 120-yard house",
    sourceTitle: "DHA phase 8 karachi 120 yards 3 story luxurious house Affordable homes by MOTEN Villas 3240sqft",
    meta: "DHA Phase 8 · 120 sq. yd. · 3,240 sq. ft.",
    duration: "1:39",
    thumb: yt("u-R13aBQeNg", "maxresdefault"),
  },
  classicalBungalow: {
    id: "GumDy0TfQR8",
    kind: "film",
    title: "A 1,000-yard classical bungalow",
    sourceTitle: "Moten Villas Moten developers 1000 yards Residential banglow in DHA Karachi phase VI , classical",
    meta: "DHA Phase 6 · 1,000 sq. yd.",
    duration: "3:12",
    thumb: yt("GumDy0TfQR8", "maxresdefault"),
  },
  villa26OpenHouse: {
    id: "0MTuxWrbO00",
    kind: "film",
    title: "The 26th Villa: open house, day three",
    sourceTitle: "Open House Day 3",
    meta: "Open house",
    duration: "1:36",
    thumb: yt("0MTuxWrbO00", "sddefault"),
  },
  commercial200: {
    id: "pfM5i-jEMSs",
    kind: "film",
    title: "A 200-yard commercial building",
    sourceTitle: "200 yards commercial building in DHA",
    meta: "DHA Karachi · 200 sq. yd.",
    duration: "1:14",
    thumb: yt("pfM5i-jEMSs", "sddefault"),
  },
  bungalow1000Basement: {
    id: "IdjJ7MCv2CI",
    kind: "film",
    title: "A 1,000-yard bungalow with basement",
    sourceTitle: "DHA karachi 1000 yards Banglow with basement by Moten Developers",
    meta: "DHA Karachi · 1,000 sq. yd.",
    duration: "4:27",
    thumb: yt("IdjJ7MCv2CI", "hqdefault"),
  },
  bungalow500: {
    id: "C5iHhygZk4w",
    kind: "film",
    title: "A 500-yard single-unit bungalow",
    sourceTitle: "500 yards DHA 1 unit banglow by Moten Developers",
    meta: "DHA Karachi · 500 sq. yd.",
    duration: "2:22",
    thumb: yt("C5iHhygZk4w", "sddefault"),
  },

  /* ── Shorts: houses and interiors ──────────────────────── */
  spanishVillaShort: {
    id: "z_EN4izJFn0",
    kind: "short",
    title: "Spanish villa, DHA Karachi",
    sourceTitle: "Luxury Spanish Villa in DHA Karachi | Dream Home Tour Designed & Built by Moten Villas",
    meta: "Home tour",
    thumb: yt("z_EN4izJFn0", "oardefault"),
  },
  bathroomOne: {
    id: "e4tMIxTLRA8",
    kind: "short",
    title: "Bathrooms, Phase 6",
    sourceTitle: "Designed for those who appreciate the finer things experience Moten Villas luxury bathrooms. DHA KHI",
    meta: "Interiors",
    thumb: yt("e4tMIxTLRA8", "oardefault"),
  },
  bathroomTwo: {
    id: "tmmJ-o7WKHQ",
    kind: "short",
    title: "Bathroom detailing",
    sourceTitle: "Moten Villas in DHA Phase 6, Karachi, offers luxurious bathrooms with elegant designs. #dhakarachi",
    meta: "Interiors",
    thumb: yt("tmmJ-o7WKHQ", "oardefault"),
  },
  bathroomThree: {
    id: "qIDxLYv6vLI",
    kind: "short",
    title: "Fittings and finishes",
    sourceTitle: "Moten Villas, DHA Phase 6, Karachi – Luxurious bathroom, high-end fittings, premium aesthetics.",
    meta: "Interiors",
    thumb: yt("qIDxLYv6vLI", "oardefault"),
  },

  villa26Glimpse: {
    id: "B2vWMll63r8",
    kind: "short",
    title: "A glimpse of the 26th Villa",
    sourceTitle: "Glimpse of 26th Villa",
    meta: "26th Villa",
    thumb: yt("B2vWMll63r8", "oar2"),
  },
  villa26Reel: {
    id: "SkastLH5IiU",
    kind: "short",
    title: "The 26th Villa",
    sourceTitle: "26th Villa",
    meta: "26th Villa",
    thumb: yt("SkastLH5IiU", "oar3"),
  },
  villa26OpenDay1: {
    id: "rypkBaNiuv8",
    kind: "short",
    title: "Open house, day one",
    sourceTitle: "26th Villa Open House Day 1",
    meta: "26th Villa",
    thumb: yt("rypkBaNiuv8", "oar1"),
  },
  phase8BasementReel: {
    id: "qTFTAvINnGU",
    kind: "short",
    title: "100 yards, with a full basement",
    sourceTitle: "DHA phase 8 Karachi 100 yards 1+3 bed with full basement by Moten Villas #dhakarachi #luxuryhomes",
    meta: "DHA Phase 8",
    thumb: yt("qTFTAvINnGU", "oar1"),
  },
  craftingHomes: {
    id: "TAR3LcQ2nMU",
    kind: "short",
    title: "Crafting homes in DHA",
    sourceTitle: "MotenVillas Crafting luxury homes in DHA Karachi with precision, quality, and excellence.",
    meta: "DHA Karachi",
    thumb: yt("TAR3LcQ2nMU", "oardefault"),
  },
  bathroomFour: {
    id: "kzpTLgEejQ4",
    kind: "short",
    title: "Where opulence meets function",
    sourceTitle: "MotenVillas DHA karachi phase 6 luxurious bathrooms Where Opulence Meets Functionality  #dhakarachi",
    meta: "Interiors",
    thumb: yt("kzpTLgEejQ4", "oar3"),
  },

  /* ── Shorts: client testimonials (names/roles as published) ── */
  asifKhan: {
    id: "n7TYDQJ0dOQ",
    kind: "short",
    title: "Asif Khan on Moten Villas",
    sourceTitle: "Mr Asif Khan CEO of happy palace group schools has to say about Motenvillas",
    person: { name: "Asif Khan", role: "CEO, Happy Palace Group of Schools" },
    thumb: yt("n7TYDQJ0dOQ", "oardefault"),
  },
  amirGhaziani: {
    id: "2NyGqh6E4vI",
    kind: "short",
    title: "Amir Ghaziani on Moten Villas",
    sourceTitle: "Hear what Mr Amir Ghaziani CFO of K- electric has to say about Motenvillas",
    person: { name: "Amir Ghaziani", role: "CFO, K-Electric" },
    thumb: yt("2NyGqh6E4vI", "oardefault"),
  },
  ahmedLodhika: {
    id: "60DmIlpL0n0",
    kind: "short",
    title: "Ahmed Munaf Lodhika on Moten Villas",
    sourceTitle: "Mr Ahmed Munaf Lodhika CEO of M- Tex has to say about Motenvillas.",
    person: { name: "Ahmed Munaf Lodhika", role: "CEO, M-Tex" },
    thumb: yt("60DmIlpL0n0", "oardefault"),
  },
  shamailSikander: {
    id: "ERpvs6oH6E4",
    kind: "short",
    title: "Shamail Sikander on Moten Villas",
    sourceTitle: "Advocate & Barrister SHAMAIL SIKANDER has to say about the quality and design of MotenVillas.",
    person: { name: "Shamail Sikander", role: "Advocate & Barrister" },
    thumb: yt("ERpvs6oH6E4", "oardefault"),
  },
  sohailShah: {
    id: "PjhRwt2gXhM",
    kind: "short",
    title: "Architect Sohail Shah on Moten Villas",
    sourceTitle: "Architect Sohail Shah shares his insights on MotenVillas, a project that redefines modern living.",
    person: { name: "Sohail Shah", role: "Architect" },
    thumb: yt("PjhRwt2gXhM", "oar1"),
  },
  akeelBilgirami: {
    id: "0DyrRx-qSwA",
    kind: "short",
    title: "Akeel Bilgirami on Moten Villas",
    sourceTitle: "Hear what Akeel bilgirami ( NBCL) has to say about Motenvillas",
    person: { name: "Akeel Bilgirami", role: "NBCL" },
    thumb: yt("0DyrRx-qSwA", "oardefault"),
  },
  awaisTanveer: {
    id: "_zqUHd4YNQs",
    kind: "short",
    title: "Awais Tanveer on Moten Villas",
    sourceTitle: "Our previous client Mr Awais Tanveer has to say about Motenvillas.",
    person: { name: "Awais Tanveer", role: "Client" },
    thumb: yt("_zqUHd4YNQs", "oar1"),
  },
  fatimaHassan: {
    id: "TMu2tmCVCLc",
    kind: "short",
    title: "Fatima Hassan on Moten Villas",
    sourceTitle: "Hear what Fatima Hassan has to say about Motenvillas .",
    person: { name: "Fatima Hassan" },
    thumb: yt("TMu2tmCVCLc", "oardefault"),
  },
} satisfies Record<string, SiteVideo>;

export type VideoKey = keyof typeof videos;

export const getVideo = (key: VideoKey): SiteVideo => videos[key];

/** Privacy-enhanced embed URL (no cookies until the visitor presses play). */
export function embedUrl(v: SiteVideo, opts: { autoplay?: boolean; background?: boolean; start?: number; api?: boolean } = {}) {
  const p = new URLSearchParams({ rel: "0", modestbranding: "1", playsinline: "1" });
  if (opts.api && typeof window !== "undefined") {
    p.set("enablejsapi", "1");
    p.set("origin", window.location.origin);
  }
  if (opts.autoplay || opts.background) p.set("autoplay", "1");
  if (opts.background) {
    p.set("mute", "1");
    p.set("controls", "0");
    p.set("loop", "1");
    p.set("playlist", v.id); // required for loop to work on a single video
    p.set("disablekb", "1");
    p.set("iv_load_policy", "3");
  }
  if (opts.start) p.set("start", String(opts.start));
  return `https://www.youtube-nocookie.com/embed/${v.id}?${p.toString()}`;
}

/** Send an IFrame Player API command to an embed loaded with enablejsapi=1. */
export function ytCommand(frame: HTMLIFrameElement | null, func: string, args: unknown[] = []) {
  frame?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "*");
}

export const watchUrl = (v: SiteVideo) => (v.kind === "short" ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`);

/* ── Where videos appear on the site ─────────────────────── */

/** Homepage chapter "On film": one full-width DHA film (autoplays muted), then a strip of reels. */
export const homeFilm: { feature: VideoKey; reels: VideoKey[] } = {
  feature: "house1300",
  reels: ["spanishVillaShort", "villa26Glimpse", "phase8BasementReel", "bathroomOne", "villa26OpenDay1", "craftingHomes", "bathroomFour", "villa26Reel"],
};

/** /projects — "Built and filmed": real Moten Villas houses on YouTube. */
export const projectFilms: VideoKey[] = [
  "house1300",
  "spanishVilla",
  "villa26Tour",
  "bungalow1000Phase6",
  "classicalBungalow",
  "seharClassical",
  "phase8Basement",
  "phase8ThreeStorey",
  "phase8House120",
  "bungalow1000Basement",
  "bungalow500",
  "commercial200",
];

/** /about — client testimonials. */
export const testimonialFilms: VideoKey[] = [
  "asifKhan",
  "amirGhaziani",
  "ahmedLodhika",
  "shamailSikander",
  "sohailShah",
  "akeelBilgirami",
  "awaisTanveer",
  "fatimaHassan",
];

/** /services — interior detailing on film (Interior Design service). */
export const interiorFilms: VideoKey[] = ["bathroomOne", "bathroomTwo", "bathroomThree"];
