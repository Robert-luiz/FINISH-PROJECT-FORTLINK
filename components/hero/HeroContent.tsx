"use client";

import { AppMode } from "@/types";
import InitialContent from "./content/InitialContent";
import AboutUsContent from "./content/AboutUsContent";
import PlansContent from "./content/PlansContent";
import BestPlanContent from "./content/BestPlanContent";

interface HeroContentProps {
  activeMode: AppMode;
}

export default function HeroContent({ activeMode }: HeroContentProps) {
  return (
    <div className="w-full relative z-10">
      {activeMode === AppMode.ABOUT && (
        <div className="flex items-center w-full tablet:max-w-1/2 notebook:max-w-xl desktop:max-w-5xl">
          <div className="w-full ">
            <AboutUsContent />
          </div>
        </div>
      )}

      {activeMode === AppMode.HOME && (
        <div className="w-full flex items-center justify-center md:block">
          <InitialContent />
        </div>
      )}

      {activeMode === AppMode.PLANS && (
        <div className="max-w-6xl">
          <PlansContent />
        </div>
      )}

      {activeMode === AppMode.BEST_PLAN && (
        <div className="max-w-xl xl:max-w-2xl">
          <BestPlanContent />
        </div>
      )}
    </div>
  );
}
