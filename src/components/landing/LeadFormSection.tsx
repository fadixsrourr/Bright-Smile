"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { track } from "./tracking";
import type { Variant, UTMParams } from "./types";

interface Props {
  variant: Variant;
  utm: UTMParams;
}

export function LeadFormSection({ variant, utm }: Props) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = formData.get("fullName") as string | null;
    const phone = formData.get("phone") as string | null;
    const preferredTime = formData.get("preferredTime") as string | null;
    const service = formData.get("service") as string | null;

    track("lead_submit", {
      page: "brightsmile_landing",
      variant,
      utm,
      form: { name, phone, preferredTime, service },
    });

    setIsSubmitted(true);

    track("thank_you_view", {
      page: "brightsmile_landing",
      variant,
      utm,
    });
  };

  return (
    <section
      id="lead-form"
      className="px-4 py-14 md:py-18 bg-slate-950/85 border-y border-slate-800/80"
    >
      <div className="max-w-4xl mx-auto grid gap-8 md:grid-cols-[1.3fr,1fr] items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold mb-3">
            Book Your Free Checkup Now
          </h2>
          <p className="text-slate-300 text-sm mb-4">
            Fill in your details and our team will call you to confirm your
            appointment time. No obligations, no hidden fees.
          </p>
          <p className="text-xs text-slate-400 mb-2">
            New patients only · Limited daily slots available.
          </p>
          <p className="text-[11px] text-slate-500">
            This form takes less than 60 seconds to complete.
          </p>
        </div>

        {!isSubmitted ? (
          <motion.form
            className="relative rounded-2xl border border-cyan-400/40 bg-slate-950/80 p-5 space-y-4 shadow-[0_0_40px_rgba(34,211,238,0.55)] overflow-hidden"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45 }}
          >
            <div className="pointer-events-none absolute -inset-px rounded-2xl bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.22),transparent_55%)] opacity-40" />

            {/* hidden UTMs */}
            <input type="hidden" name="utm_source" value={utm.source ?? ""} />
            <input type="hidden" name="utm_medium" value={utm.medium ?? ""} />
            <input type="hidden" name="utm_campaign" value={utm.campaign ?? ""} />
            <input type="hidden" name="utm_content" value={utm.content ?? ""} />
            <input type="hidden" name="utm_term" value={utm.term ?? ""} />

            <div className="relative space-y-1">
              <label className="text-xs text-slate-200" htmlFor="fullName">
                Full Name*
              </label>
              <input
                id="fullName"
                name="fullName"
                required
                className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-cyan-400"
                placeholder="Your name"
              />
            </div>

            <div className="relative space-y-1">
              <label className="text-xs text-slate-200" htmlFor="phone">
                Phone Number*
              </label>
              <input
                id="phone"
                name="phone"
                required
                className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-cyan-400"
                placeholder="Your phone"
              />
            </div>

            <div className="relative space-y-1">
              <label className="text-xs text-slate-200" htmlFor="preferredTime">
                Preferred Time (morning / afternoon / evening)
              </label>
              <input
                id="preferredTime"
                name="preferredTime"
                className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-cyan-400"
                placeholder="e.g. weekday evenings"
              />
            </div>

            <div className="relative space-y-1">
              <label className="text-xs text-slate-200" htmlFor="service">
                Service of Interest (optional)
              </label>
              <select
                id="service"
                name="service"
                className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-cyan-400"
              >
                <option>Not sure yet</option>
                <option>Whitening</option>
                <option>Cleaning</option>
                <option>Braces</option>
              </select>
            </div>

            <button
              type="submit"
              className="relative w-full inline-flex items-center justify-center rounded-full bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_35px_rgba(34,211,238,0.8)] hover:bg-cyan-300 transition"
            >
              Request My Free Checkup
            </button>

            <p className="relative text-[11px] text-slate-400 text-center">
              No spam. We&apos;ll only contact you to confirm your appointment.
            </p>
          </motion.form>
        ) : (
          <motion.div
            className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-5 space-y-3 shadow-[0_0_35px_rgba(16,185,129,0.8)]"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-sm font-semibold text-emerald-200">
              Thank you! Your request has been received.
            </p>
            <p className="text-xs text-emerald-100">
              Our team will call you to confirm your appointment time. If we
              can&apos;t reach you on the first attempt, we&apos;ll try again shortly.
            </p>
            <p className="text-[11px] text-emerald-200/95">
              Tip: prepare any questions about whitening, cleaning, or next steps —
              we’ll walk you through everything during your visit.
            </p>

            <button
              type="button"
              className="mt-2 inline-flex items-center justify-center rounded-full border border-emerald-400/40 bg-slate-950/60 px-4 py-2 text-xs font-semibold text-emerald-200 hover:bg-slate-950/80 transition"
              onClick={() => {
                setIsSubmitted(false);
                track("thank_you_restart", { page: "brightsmile_landing", variant, utm });
              }}
            >
              Submit another request
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
