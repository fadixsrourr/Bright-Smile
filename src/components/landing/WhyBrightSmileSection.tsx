"use client";

import { motion } from "framer-motion";

export function WhyBrightSmileSection() {
  const items = [
    {
      title: "Local, trusted clinic",
      desc: "Serving patients across Beirut with comfort-first care and clear communication.",
    },
    {
      title: "Clarity before commitment",
      desc: "You get options and pricing explained up-front before deciding on any treatment.",
    },
    {
      title: "Built around your schedule",
      desc: "Fast booking, flexible confirmation, and a smooth first-visit experience.",
    },
  ];

  return (
    <section className="px-4 py-12 md:py-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold mb-2">
          Why Patients Choose BrightSmile
        </h2>
        <p className="text-sm text-slate-300 mb-6">
          A safe first step toward your ideal smile — without pressure.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item, idx) => (
            <motion.div
              key={item.title}
              className="relative rounded-2xl border border-emerald-400/40 bg-slate-950/80 p-4 shadow-[0_0_30px_rgba(16,185,129,0.55)] overflow-hidden"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 45px rgba(16,185,129,0.95)",
              }}
            >
              <div className="pointer-events-none absolute -inset-px rounded-2xl bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.25),transparent_55%)] opacity-40" />
              <div className="relative">
                <p className="text-xs font-semibold text-emerald-300 mb-1">
                  {item.title}
                </p>
                <p className="text-xs text-slate-300">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
