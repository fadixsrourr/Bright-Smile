"use client";

import { motion } from "framer-motion";

export function TestimonialsSection() {
  const testimonials: { name: string; quote: string }[] = [
    {
      name: "Rana M.",
      quote:
        "I used to avoid smiling in photos. This free visit helped me finally take action.",
    },
    {
      name: "Karim A.",
      quote:
        "The team explained everything clearly. No pressure, just honest advice.",
    },
    {
      name: "Sara L.",
      quote:
        "The process was fast and simple. I booked in less than a minute.",
    },
  ];

  return (
    <section className="px-4 py-12 md:py-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">
          What Patients Are Saying
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              className="relative rounded-2xl border border-amber-300/40 bg-slate-950/80 p-4 shadow-[0_0_30px_rgba(251,191,36,0.45)] overflow-hidden"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 45px rgba(251,191,36,0.95)",
              }}
            >
              <div className="pointer-events-none absolute -inset-px rounded-2xl bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.26),transparent_55%)] opacity-40" />
              <div className="relative">
                <p className="text-xs text-yellow-300 mb-1">★★★★★</p>
                <p className="text-sm text-slate-100 mb-2">“{t.quote}”</p>
                <p className="text-xs text-slate-400">– {t.name}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-4 text-[11px] text-slate-500">
          Testimonials shown are examples for training/demo purposes.
        </p>
      </div>
    </section>
  );
}
