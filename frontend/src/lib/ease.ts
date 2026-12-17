import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);

/**
 * The site's long, architectural in-out: CSS `cubic-bezier(0.625, 0.05, 0, 1)`.
 * GSAP does not read CSS cubic-bezier() strings (with CustomEase registered it
 * misreads them), so GSAP code must use this instead.
 */
export const ARCH_EASE = CustomEase.create("mv-arch", "0.625,0.05,0,1");
