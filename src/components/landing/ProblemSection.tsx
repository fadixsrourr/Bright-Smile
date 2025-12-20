"use client";

import { motion } from "framer-motion";

export function ProblemSection() {
  return (
    <motion.section
      className="px-4 py-12 md:py-16 bg-slate-950/80 border-y border-slate-800/80"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-4xl mx-auto space-y-4">
        <h2 className="text-2xl md:text-3xl font-semibold">
          Tired of Hiding Your Smile?
        </h2>
        <p className="text-slate-300">
          Yellow or stained teeth don&apos;t just affect how you look — they can
          quietly reduce your confidence in photos, meetings, and everyday
          conversations.
        </p>
        <p className="text-slate-300">
          BrightSmile helps you understand exactly what&apos;s happening and what
          it takes to fix it — starting with a free, no-obligation checkup.
        </p>
      </div>
    </motion.section>
  );
}
