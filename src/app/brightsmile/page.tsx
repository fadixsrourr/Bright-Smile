"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";

type Variant = "A" | "B";

type TrackingPayload = Record<string, unknown>;

function track(eventName: string, payload?: TrackingPayload) {
  console.log("[TRACK]", eventName, payload || {});
}

interface UTMParams {
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
}

const VARIANT: Variant = "A"; // flip to "B" if you want to test alternative hero copy

export default function HomePage() {
  const searchParams = useSearchParams();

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
      {/* Neon animated background */}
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

/* ---------------------- NEON BACKGROUND ---------------------- */

const DOTS = [
  { top: "10%", left: "15%", size: 6, delay: 0 },
  { top: "30%", left: "70%", size: 8, delay: 1.2 },
  { top: "60%", left: "20%", size: 5, delay: 2.3 },
  { top: "75%", left: "80%", size: 7, delay: 3.1 },
  { top: "40%", left: "45%", size: 4, delay: 0.8 },
];

function NeonDotsBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      {/* subtle base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(52,211,153,0.12),_transparent_55%)]" />

      {/* moving neon dots */}
      {DOTS.map((dot, index) => (
        <motion.span
          key={`${dot.top}-${dot.left}-${index}`}
          className="absolute rounded-full bg-cyan-400/80 blur-[1px] shadow-[0_0_22px_rgba(34,211,238,0.9)]"
          style={{
            top: dot.top,
            left: dot.left,
            width: dot.size,
            height: dot.size,
          }}
          animate={{
            x: ["0%", "8%", "-6%", "0%"],
            y: ["0%", "-6%", "4%", "0%"],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            repeatType: "mirror",
            delay: dot.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ---------------------- HERO ---------------------- */

interface HeroProps {
  variant: Variant;
  utm: UTMParams;
}

function HeroSection({ variant, utm }: HeroProps) {
  const headline =
    variant === "A"
      ? "Get a Brighter Smile with a Free Dental Checkup in Beirut"
      : "Boost Your Confidence with a Free Checkup & Whitening Consultation";

  const subheadline =
    variant === "A"
      ? "Limited-time offer for new patients: expert examination and whitening consultation at no cost. Book your spot in under 60 seconds."
      : "New patients in Beirut can get a complete dental checkup and whitening consultation to feel more confident in every smile.";

  const ctaLabel =
    variant === "A" ? "Book Your Free Checkup" : "Start My Free Visit";

  useEffect(() => {
    track("hero_view", { variant, utm });
  }, [variant, utm]);

  return (
    <section className="px-4 pt-16 pb-16 md:pt-20 md:pb-20 lg:pb-24 max-w-6xl mx-auto">
      <div className="mb-6 flex items-center justify-between gap-3">
        <motion.div
          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-200 backdrop-blur-sm"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Limited-time free checkup · New patients only
        </motion.div>
        <motion.p
          className="hidden text-[11px] text-slate-400 md:inline"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          BrightSmile Dental Clinic · Beirut
        </motion.p>
      </div>

      <div className="grid gap-10 md:grid-cols-2 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-4">
            {headline}
          </h1>
          <p className="text-slate-300 mb-5">{subheadline}</p>
          <ul className="mb-6 space-y-1.5 text-xs text-slate-300">
            <li>• Only 10 new-patient slots available this week.</li>
            <li>• Zero obligation — you decide if and when to start treatment.</li>
            <li>• Average booking time: less than 60 seconds.</li>
          </ul>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <motion.button
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_35px_rgba(34,211,238,0.7)] hover:bg-cyan-300 transition"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                track("click_cta_hero", { variant, utm });
                const form = document.getElementById("lead-form");
                form?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {ctaLabel}
            </motion.button>
            <p className="text-[11px] text-slate-400 max-w-[220px]">
              Trusted by 2,000+ patients across Beirut. Your details are kept
              private and only used to confirm your visit.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="hidden md:block"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative h-72 w-full rounded-3xl bg-slate-950/70 border border-cyan-400/40 shadow-[0_0_55px_rgba(34,211,238,0.7)] overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.35),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(52,211,153,0.2),_transparent_60%)]" />
            <div className="relative max-w-xs text-center px-6 mx-auto flex h-full flex-col items-center justify-center">
              <p className="text-slate-100 text-sm">
                “I stopped hiding my smile in photos. The free checkup was the
                best first step.”
              </p>
              <p className="mt-2 text-xs text-slate-300">
                – Example Patient, Beirut
              </p>
            </div>
            <motion.div
              className="absolute -top-3 -right-3 rounded-full bg-emerald-500 text-slate-950 text-[11px] font-semibold px-3 py-1 shadow-[0_0_20px_rgba(16,185,129,0.9)]"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Free today
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------- STATS STRIP ---------------------- */

function StatsStrip() {
  const stats = [
    { label: "Patients served", value: "2,000+" },
    { label: "Avg. first visit time", value: "20–30 min" },
    { label: "Avg. booking time", value: "< 60 sec" },
  ];

  return (
    <section className="px-4 pb-10 -mt-4">
      <motion.div
        className="max-w-5xl mx-auto rounded-2xl border border-cyan-400/30 bg-slate-950/70 backdrop-blur-md px-4 py-3 md:px-6 md:py-4 flex flex-col md:flex-row items-center justify-between gap-3 shadow-[0_0_30px_rgba(34,211,238,0.45)]"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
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

/* ---------------------- PROBLEM ---------------------- */

function ProblemSection() {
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
          Yellow or stained teeth don&apos;t just affect how you look – they
          quietly hit your confidence in photos, meetings, and everyday
          conversations.
        </p>
        <p className="text-slate-300">
          BrightSmile helps you understand exactly what&apos;s going on with your
          teeth and what it takes to fix it – starting with a free, no
          obligation checkup.
        </p>
      </div>
    </motion.section>
  );
}

/* ---------------------- BENEFITS (NEON CARDS) ---------------------- */

function BenefitsSection() {
  const benefits: string[] = [
    "Full dental checkup by a licensed dentist.",
    "Whitening consultation tailored to your teeth and sensitivity.",
    "Clear treatment options and transparent pricing.",
    "No obligation to continue – the decision is always yours.",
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
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 45px rgba(34,211,238,0.9)",
              }}
            >
              <div className="pointer-events-none absolute -inset-px rounded-2xl bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_55%)] opacity-40" />
              <div className="relative">
                <p className="text-cyan-300 text-sm mb-1">Benefit</p>
                <p className="text-slate-100 text-sm">{item}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------- WHY BRIGHTSMILE (NEON CARDS) ---------------------- */

function WhyBrightSmileSection() {
  const items = [
    {
      title: "Local, trusted clinic",
      desc: "Serving patients across Beirut with a focus on clear communication and comfort.",
    },
    {
      title: "Clarity before commitment",
      desc: "You get a full picture of your options before making any decision about treatment.",
    },
    {
      title: "Designed around your time",
      desc: "Fast booking, flexible scheduling, and a visit time that fits your day.",
    },
  ];

  return (
    <section className="px-4 py-12 md:py-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold mb-2">
          Why Patients Choose BrightSmile
        </h2>
        <p className="text-sm text-slate-300 mb-6">
          This free visit is designed to be the safest first step toward the
          smile you want — with no surprises.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item, idx) => (
            <motion.div
              key={item.title}
              className="relative rounded-2xl border border-emerald-400/40 bg-slate-950/80 p-4 shadow-[0_0_30px_rgba(16,185,129,0.55)] overflow-hidden"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 45px rgba(16,185,129,0.95)",
              }}
            >
              <div className="pointer-events-none absolute -inset-px rounded-2xl bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.25),_transparent_55%)] opacity-40" />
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

/* ---------------------- HOW IT WORKS (NEON CARDS) ---------------------- */

function HowItWorksSection() {
  const steps: { title: string; desc: string }[] = [
    {
      title: "Submit the form",
      desc: "Share your name, phone, and preferred time in under 60 seconds.",
    },
    {
      title: "We confirm your visit",
      desc: "Our team calls you to confirm the time that works best for you.",
    },
    {
      title: "Get your free checkup",
      desc: "Visit the clinic, meet your dentist, and get your full assessment.",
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
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 45px rgba(34,211,238,0.9)",
              }}
            >
              <div className="pointer-events-none absolute -inset-px rounded-2xl bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.22),_transparent_55%)] opacity-40" />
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

/* ---------------------- TESTIMONIALS (NEON CARDS) ---------------------- */

function TestimonialsSection() {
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
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 45px rgba(251,191,36,0.95)",
              }}
            >
              <div className="pointer-events-none absolute -inset-px rounded-2xl bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.26),_transparent_55%)] opacity-40" />
              <div className="relative">
                <p className="text-xs text-yellow-300 mb-1">★★★★★</p>
                <p className="text-sm text-slate-100 mb-2">“{t.quote}”</p>
                <p className="text-xs text-slate-400">– {t.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------- LEAD FORM + THANK YOU ---------------------- */

interface LeadFormProps {
  variant: Variant;
  utm: UTMParams;
}

function LeadFormSection({ variant, utm }: LeadFormProps) {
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
      form: {
        name,
        phone,
        preferredTime,
        service,
      },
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
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <div className="pointer-events-none absolute -inset-px rounded-2xl bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.22),_transparent_55%)] opacity-40" />
            {/* hidden UTM fields */}
            <input type="hidden" name="utm_source" value={utm.source ?? ""} />
            <input type="hidden" name="utm_medium" value={utm.medium ?? ""} />
            <input
              type="hidden"
              name="utm_campaign"
              value={utm.campaign ?? ""}
            />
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
              <label
                className="text-xs text-slate-200"
                htmlFor="preferredTime"
              >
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
          >
            <p className="text-sm font-semibold text-emerald-200">
              Thank you! Your request has been received.
            </p>
            <p className="text-xs text-emerald-100">
              Our team will call you on the number you provided to confirm your
              appointment time. If we can&apos;t reach you on the first attempt,
              we&apos;ll try again shortly.
            </p>
            <p className="text-[11px] text-emerald-200/95">
              Until then, feel free to note any questions you have about
              whitening, cleaning, or other treatments — we&apos;re happy to walk
              you through everything during your visit.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

/* ---------------------- FAQ & FOOTER ---------------------- */

function FAQSection() {
  const faqs: { q: string; a: string }[] = [
    {
      q: "Is the checkup really free?",
      a: "Yes. The initial checkup and whitening consultation for new patients are free. If you decide to start treatment, pricing will be discussed clearly in advance.",
    },
    {
      q: "Do I have to start treatment?",
      a: "No. You decide if and when to start any treatment after your consultation. There is no obligation or pressure.",
    },
    {
      q: "How long does the visit take?",
      a: "Most first visits take around 20–30 minutes, depending on your questions.",
    },
    {
      q: "Where is the clinic located?",
      a: "In Beirut (example location) – the exact address will be shared when we confirm your appointment.",
    },
  ];

  return (
    <section className="px-4 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="rounded-xl border border-slate-800 bg-slate-950/80 p-4"
            >
              <p className="text-sm font-semibold text-slate-50 mb-1">
                {item.q}
              </p>
              <p className="text-xs text-slate-300">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-4 py-6 border-t border-slate-800 bg-slate-950/95">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-[11px] text-slate-500">
          BrightSmile Dental Clinic · Training landing page by Fadi Srour.
        </p>
        <p className="text-[11px] text-slate-500">
          Built for CRO &amp; landing page practice.
        </p>
      </div>
    </footer>
  );
}

/* ---------------------- MOBILE STICKY CTA ---------------------- */

function MobileStickyCTA() {
  const handleClick = () => {
    const form = document.getElementById("lead-form");
    form?.scrollIntoView({ behavior: "smooth" });
    track("click_cta_mobile_sticky");
  };

  return (
    <div className="fixed bottom-3 left-0 right-0 px-3 md:hidden z-40">
      <button
        onClick={handleClick}
        className="w-full inline-flex items-center justify-center rounded-full bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_35px_rgba(34,211,238,0.9)] hover:bg-cyan-300 transition"
      >
        Book Your Free Checkup
      </button>
    </div>
  );
}

/* ---------------------- DEBUG BAR (DEV) ---------------------- */

function DebugBar({ variant, utm }: { variant: Variant; utm: UTMParams }) {
  return (
    <div className="fixed bottom-4 right-4 hidden md:block rounded-xl border border-slate-700 bg-slate-950/95 text-slate-200 p-4 text-xs shadow-xl backdrop-blur-md z-50">
      <h4 className="font-semibold mb-2 text-cyan-300">Debug Panel</h4>
      <div className="space-y-1">
        <p>
          <span className="text-slate-400">Variant:</span>{" "}
          <span className="font-semibold">{variant}</span>
        </p>
        <p className="text-slate-400">UTM Parameters:</p>
        <ul className="ml-2 space-y-0.5">
          <li>source: {utm.source ?? "—"}</li>
          <li>medium: {utm.medium ?? "—"}</li>
          <li>campaign: {utm.campaign ?? "—"}</li>
          <li>content: {utm.content ?? "—"}</li>
          <li>term: {utm.term ?? "—"}</li>
        </ul>
      </div>
    </div>
  );
}
