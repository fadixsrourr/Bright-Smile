"use client";

import { track } from "./tracking";

export function MobileStickyCTA() {
  const handleClick = () => {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });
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
