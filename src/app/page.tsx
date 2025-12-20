"use client";

import { Suspense } from "react";
import BrightSmileLanding from "@/components/landing/BrightSmileLanding";

export default function HomePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BrightSmileLanding />
    </Suspense>
  );
}
