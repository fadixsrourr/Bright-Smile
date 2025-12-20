"use client";

import { motion } from "framer-motion";

export function BenefitsSection() {
  const benefits: string[] = [
    "Full dental checkup by a licensed dentist.",
    "Whitening consultation tailored to your teeth and sensitivity.",
    "Clear treatment options and transparent pricing.",
    "No obligation to continue — the decision is always yours.",
  ];

  return (
    <section className="px-4 py-12 md:py-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">
          What You&apos;ll Get in Your Free Visit
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {benefits.map((item, idx) => (
            <motion.div
              key={item}
              className="relative rounded-2xl border border-cyan-400/40 bg-slate-950/80 p-4 shadow-[0_0_30px_rgba(34,211,238,0.45)] overflow-hidden"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 45px rgba(34,211,238,0.95)",
              }}
            >
              <div className="pointer-events-none absolute -inset-px rounded-2xl bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.25),transparent_55%)] opacity-40" />
              <div className="relative">
                <p className="text-cyan-300 text-sm mb-1">Included</p>
                <p className="text-slate-100 text-sm">{item}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-4 text-[11px] text-slate-400">
          *Offer intended for new patients. Availability may vary by day.
        </p>
      </div>
    </section>
  );
}
