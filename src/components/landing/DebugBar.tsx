"use client";

import type { Variant, UTMParams } from "./types";

interface Props {
  variant: Variant;
  utm: UTMParams;
}

export function DebugBar({ variant, utm }: Props) {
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
