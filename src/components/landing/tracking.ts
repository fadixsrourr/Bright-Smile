import type { TrackingPayload } from "./types";

export function track(eventName: string, payload?: TrackingPayload) {
  console.log("[TRACK]", eventName, payload || {});
}
