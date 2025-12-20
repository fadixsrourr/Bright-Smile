"use client";

import { motion } from "framer-motion";

export function HowItWorksSection() {
  const steps: { title: string; desc: string }[] = [
    {
      title: "Submit the form",
      desc: "Enter your name, phone, and preferred time in under 60 seconds.",
    },
    {
      title: "We confirm your visit",
      desc: "Our team calls you to confirm the best time for your appointment.",
    },
    {
      title: "Get your free checkup",
      desc: "Visit the clinic and get your assessment + whitening consultation.",
    },
  ];

  return (
    <section className="px-4 py-12 md:py-16 bg-slate-950/80 border-y border-slate-800/80">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">How It Works</h2>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              className="relative rounded-2xl border border-cyan-400/40 bg-slate-950/80 p-4 shadow-[0_0_30px_rgba(34,211,238,0.45)] overflow-hidden"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 45px rgba(34,211,238,0.95)",
              }}
            >
              <div className="pointer-events-none absolute -inset-px rounded-2xl bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.22),transparent_55%)] opacity-40" />
              <div className="relative">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400 text-slate-950 text-sm font-semibold mb-3 shadow-[0_0_18px_rgba(34,211,238,0.9)]">
                  {i + 1}
                </div>
                <h3 className="font-semibold mb-1 text-sm">{step.title}</h3>
                <p className="text-xs text-slate-300">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
