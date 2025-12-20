"use client";

import { motion } from "framer-motion";

export function StatsStrip() {
  const stats = [
    { label: "Patients served", value: "2,000+" },
    { label: "Avg. first visit time", value: "20–30 min" },
    { label: "Avg. booking time", value: "< 60 sec" },
  ];

  return (
    <section className="px-4 pb-10 -mt-6">
      <motion.div
        className="max-w-5xl mx-auto rounded-2xl border border-cyan-400/30 bg-slate-950/70 backdrop-blur-md px-4 py-3 md:px-6 md:py-4 flex flex-col md:flex-row items-center justify-between gap-3 shadow-[0_0_30px_rgba(34,211,238,0.45)]"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.45 }}
      >
        {stats.map((s) => (
          <div key={s.label} className="text-center md:text-left">
            <p className="text-sm font-semibold text-slate-50">{s.value}</p>
            <p className="text-[11px] text-slate-400">{s.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
