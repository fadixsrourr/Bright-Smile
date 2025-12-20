"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { NeonDotsBackground } from "./NeonDotsBackground";
import { HeroSection } from "./HeroSection";
import { StatsStrip } from "./StatsStrip";
import { ProblemSection } from "./ProblemSection";
import { BenefitsSection } from "./BenefitsSection";
import { WhyBrightSmileSection } from "./WhyBrightSmileSection";
import { HowItWorksSection } from "./HowItWorksSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { LeadFormSection } from "./LeadFormSection";
import { FAQSection } from "./FAQSection";
import { Footer } from "./Footer";
import { MobileStickyCTA } from "./MobileStickyCTA";
import { DebugBar } from "./DebugBar";
import { track } from "./tracking";
import type { UTMParams, Variant } from "./types";

const VARIANT: Variant = "A";

export default function BrightSmileLanding() {
  const searchParams = useSearchParams();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const utm: UTMParams = {
    source: searchParams.get("utm_source") ?? undefined,
    medium: searchParams.get("utm_medium") ?? undefined,
    campaign: searchParams.get("utm_campaign") ?? undefined,
    content: searchParams.get("utm_content") ?? undefined,
    term: searchParams.get("utm_term") ?? undefined,
  };

  useEffect(() => {
    track("page_view", {
      page: "brightsmile_landing",
      variant: VARIANT,
      utm,
    });
  }, [utm]);

  return (
    <main className="relative min-h-screen bg-slate-950 text-slate-50 overflow-hidden">
      <NeonDotsBackground />

      <div className="relative z-10">
        <HeroSection variant={VARIANT} utm={utm} />
        <StatsStrip />
        <ProblemSection />
        <BenefitsSection />
        <WhyBrightSmileSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <LeadFormSection variant={VARIANT} utm={utm} />
        <FAQSection />
        <Footer />
        <MobileStickyCTA />
        <DebugBar variant={VARIANT} utm={utm} />
      </div>
    </main>
  );
}
