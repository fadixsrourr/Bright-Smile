export type Variant = "A" | "B";

export type TrackingPayload = Record<string, unknown>;

export interface UTMParams {
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
}
