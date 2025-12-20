"use client";

import { motion } from "framer-motion";
import { track } from "./tracking";
import type { Variant, UTMParams } from "./types";

interface Props {
  variant: Variant;
  utm: UTMParams;
}

export function HeroSection({ variant, utm }: Props) {
  const headline =
    variant === "A"
      ? "Get a Brighter Smile with a Free Dental Checkup in Beirut"
      : "Boost Your Confidence with a Free Checkup & Whitening Consultation";

  return (
    <section className="px-4 pt-16 pb-20 max-w-6xl mx-auto">
      <motion.h1
        className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {headline}
      </motion.h1>

      <p className="text-slate-300 mb-6 max-w-xl">
        Limited-time offer for new patients. Book in under 60 seconds.
      </p>

      <motion.button
        className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-[0_0_35px_rgba(34,211,238,0.8)]"
        whileHover={{ scale: 1.05 }}
        onClick={() => {
          track("click_cta_hero", { variant, utm });
          document.getElementById("lead-form")?.scrollIntoView({
            behavior: "smooth",
          });
        }}
      >
        Book Your Free Checkup
      </motion.button>
    </section>
  );
}
