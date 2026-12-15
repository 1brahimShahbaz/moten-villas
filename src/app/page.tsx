import { Journey } from "@/components/home/Journey";
import { ProcessJourney } from "@/components/home/ProcessJourney";
import { FilmReel } from "@/components/home/FilmReel";
import { ServicesIndex } from "@/components/home/ServicesIndex";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { HouseFinder } from "@/components/home/HouseFinder";
import { JourneyRail } from "@/components/home/JourneyRail";
import { CommissionBand } from "@/components/layout/CommissionBand";

/**
 * HOMEPAGE
 * 01 Journey: a scroll-driven walk through a house (HyperFrames composition)
 * 02 Process · 03 Film · 04 Services · 05 Projects · 06 Start (house finder) · Commission
 */
export default function HomePage() {
  return (
    <>
      <JourneyRail />
      <Journey />
      <ProcessJourney />
      <FilmReel />
      <ServicesIndex />
      <SelectedProjects />
      <HouseFinder />
      <CommissionBand id="commission" image="facadeStoneDusk" />
    </>
  );
}
