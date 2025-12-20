"use client";

import { motion } from "framer-motion";

export function FAQSection() {
  const faqs: { q: string; a: string }[] = [
    {
      q: "Is the checkup really free?",
      a: "Yes. The initial checkup and whitening consultation for new patients are free. If you choose to start treatment, pricing is explained clearly in advance.",
    },
    {
      q: "Do I have to start treatment?",
      a: "No. There is no obligation. You decide if and when to proceed.",
    },
    {
      q: "How long does the visit take?",
      a: "Most first visits take around 20–30 minutes depending on your questions.",
    },
    {
      q: "Where is the clinic located?",
      a: "In Beirut (example location). The exact address is shared when confirming your appointment.",
    },
  ];

  return (
    <section className="px-4 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((item, idx) => (
            <motion.div
              key={item.q}
              className="rounded-xl border border-slate-800 bg-slate-950/80 p-4"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
            >
              <p className="text-sm font-semibold text-slate-50 mb-1">{item.q}</p>
              <p className="text-xs text-slate-300">{item.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
