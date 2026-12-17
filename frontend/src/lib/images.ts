/**
 * IMAGE LIBRARY
 * ─────────────
 * Every image on the site is referenced by key from this file, so swapping
 * interim photography for Moten Villas' own project photography is a
 * one-file change.
 *
 * source: "unsplash"  → free-licence architectural photography used as
 *                       ART-DIRECTION STAND-INS ONLY. Not Moten Villas work.
 * source: "moten"     → photography published on motenvillas.com.
 *
 * To use local files: drop them in /public/images and set
 * `src: "/images/your-file.jpg"`, source: "local".
 */

export type ImageSource = "unsplash" | "moten" | "local";

export interface SiteImage {
  src: string;
  alt: string;
  source: ImageSource;
  /** focal point for object-position, e.g. "50% 40%" */
  focus?: string;
}

const u = (id: string) => `https://images.unsplash.com/${id}`;

export const images = {
  /* ── Exteriors ─────────────────────────────────────────── */
  heroDusk: {
    src: u("photo-1723110994499-df46435aa4b3"),
    alt: "Contemporary villa facade at dusk with warm interior light",
    source: "unsplash",
    focus: "50% 55%",
  },
  facadeStoneDusk: {
    src: u("photo-1722421492323-eaf9c401befe"),
    alt: "Three-storey residence with stone cladding and balconies at dusk",
    source: "unsplash",
    focus: "50% 45%",
  },
  facadeTimber: {
    src: u("photo-1721815693498-cc28507c0ba2"),
    alt: "Two-storey contemporary home with deep window reveals and timber accents",
    source: "unsplash",
  },
  facadeSandstone: {
    src: u("photo-1731518787237-5c3935796471"),
    alt: "Minimal sandstone-toned house framed by planting",
    source: "unsplash",
    focus: "50% 60%",
  },
  cantilever: {
    src: u("photo-1682681857663-7a5cf876ad1a"),
    alt: "Cantilevered concrete residence over a landscaped garden",
    source: "unsplash",
  },
  poolVilla: {
    src: u("photo-1580587771525-78b9dba3b914"),
    alt: "White and timber villa beside a long pool",
    source: "unsplash",
  },
  whiteVolumes: {
    src: u("photo-1664117680405-68c91cf40739"),
    alt: "White stacked volumes of a modern house",
    source: "unsplash",
  },
  pergolaNight: {
    src: u("photo-1633354747567-e0682586f082"),
    alt: "Modern home with a pergola, lit at night",
    source: "unsplash",
  },

  /* ── Thresholds & circulation ─────────────────────────── */
  entrance: {
    src: u("photo-1772050409576-c7fd1d003355"),
    alt: "Entrance with a timber canopy over a stone-clad wall",
    source: "unsplash",
    focus: "50% 40%",
  },
  colonnade: {
    src: u("photo-1786314509041-c07e0b9d1c8c"),
    alt: "Row of stone columns casting long shadows",
    source: "unsplash",
  },
  travertineHall: {
    src: u("photo-1763485956354-f8c29a91b31f"),
    alt: "Travertine-lined room with soft concealed lighting",
    source: "unsplash",
  },
  stairIvory: {
    src: u("photo-1601993957728-1e56ab70c5a8"),
    alt: "Minimal staircase in white plaster with soft daylight",
    source: "unsplash",
  },
  stairCurve: {
    src: u("photo-1617597835919-3fdbf6efe48d"),
    alt: "Sculptural curved staircase in ivory plaster",
    source: "unsplash",
  },
  stairWalnut: {
    src: u("photo-1758801305205-3974771d2a0c"),
    alt: "Spiral staircase with warm timber treads and lighting",
    source: "unsplash",
  },
  stairDark: {
    src: u("photo-1782755654513-7ba517842c9c"),
    alt: "Dark staircase lit by a single warm strip of light",
    source: "unsplash",
  },

  /* ── Interiors & materials ────────────────────────────── */
  stoneHearth: {
    src: u("photo-1776935359455-94263068537c"),
    alt: "Stone-clad fireplace wall with ceramic vessels",
    source: "unsplash",
  },
  marbleTimber: {
    src: u("photo-1779366034539-4c16e979f485"),
    alt: "Veined green marble counter against vertical timber panelling",
    source: "unsplash",
  },
  doubleHeight: {
    src: u("photo-1793891465775-d5a2601d99f3"),
    alt: "Double-height living room with a stone feature wall",
    source: "unsplash",
  },
  kitchenWalnut: {
    src: u("photo-1771270731051-9cfbb7222946"),
    alt: "Dark kitchen with walnut joinery",
    source: "unsplash",
  },
  diningStone: {
    src: u("photo-1788398899095-abb804198bee"),
    alt: "Dining room with a stone-based table and garden views",
    source: "unsplash",
  },

  /* ── From motenvillas.com ──────────────────────────────── */
  motenCorner: {
    src: "https://www.motenvillas.com/assets/banglow2-SpZtnXee.jpg",
    alt: "Residence photographed for Moten Villas, DHA Karachi",
    source: "moten",
  },
  motenStreet: {
    src: "https://www.motenvillas.com/assets/banglow3-DT58PI7r.jpg",
    alt: "Residential street elevation photographed for Moten Villas, DHA Karachi",
    source: "moten",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

/** Build a sized URL. Unsplash supports on-the-fly transforms. */
export function sized(img: SiteImage, width: number, quality = 76): string {
  if (img.source !== "unsplash") return img.src;
  return `${img.src}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export function srcSet(img: SiteImage, widths = [640, 960, 1400, 1920, 2560]): string | undefined {
  if (img.source !== "unsplash") return undefined;
  return widths.map((w) => `${sized(img, w)} ${w}w`).join(", ");
}
