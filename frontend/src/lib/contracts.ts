/**
 * Pure helpers that define the API contract on the frontend. No React, no browser APIs, so they can be
 * unit-tested directly (see frontend/tests/contracts.test.mjs).
 */

/** Canonical verification states, shared with the backend (schemes_store.CANONICAL_STATUSES). */
export type VerificationStatus = "verified" | "needs_review" | "unverified" | "expired";
export const VERIFICATION_STATES: VerificationStatus[] = ["verified", "needs_review", "unverified", "expired"];

/** Anything not in the canonical list is treated as unverified, never as verified. */
export function normalizeVerification(v: unknown): VerificationStatus {
  return (VERIFICATION_STATES as string[]).includes(String(v)) ? (v as VerificationStatus) : "unverified";
}

/** Invalid or missing timestamps show a dash instead of "Invalid Date". */
export function formatDate(v?: string | null): string {
  if (!v) return "—";
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleString();
}

/** Client-side check only; the backend enforces the same rule and remains the authority. */
export function isGovHttps(url: string): boolean {
  try {
    const u = new URL(url);
    const h = u.hostname.toLowerCase();
    return u.protocol === "https:" && (h.endsWith(".gov.in") || h.endsWith(".nic.in") || h.endsWith(".gov") || h.endsWith(".nic"));
  } catch {
    return false;
  }
}

export type TrustLabel = "Verified official source" | "Needs review" | "Information incomplete";
export type TrustLabelKey = "trustLabel.verified" | "trustLabel.needsReview" | "trustLabel.incomplete";
export type EligibilityConfidence =
  | "Likely eligible"
  | "May be eligible"
  | "Need more information"
  | "Not eligible based on entered details.";

export interface TrustAssessment {
  status: VerificationStatus;
  labelKey: TrustLabelKey;
  isOfficialDomain: boolean;
  domain: string;
  warningReason: "missing_source" | "non_gov_source" | null;
  lastChecked: string;
}

/** Extract clean hostname from a URL for display; returns empty string on invalid input. */
export function getSourceDomain(url?: string | null): string {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

/**
 * Determine scheme trust from source URL/domain and verification evidence.
 * Never trusts a bare boolean flag alone.
 */
export function assessSchemeTrust(input: {
  verification?: unknown;
  verification_status?: unknown;
  source_url?: string | null;
  last_checked?: string | null;
  last_verified?: string | null;
  has_eligibility?: boolean;
  has_benefit?: boolean;
}): TrustAssessment {
  const status = normalizeVerification(input.verification_status ?? input.verification);
  const url = (input.source_url || "").trim();
  const isOfficialDomain = Boolean(url && isGovHttps(url));
  const domain = getSourceDomain(url);
  const warningReason = !url ? "missing_source" : !isOfficialDomain ? "non_gov_source" : null;
  const hasCoreDetails = (input.has_eligibility ?? true) && (input.has_benefit ?? true);

  let labelKey: TrustLabelKey;
  if (status === "verified" && isOfficialDomain && hasCoreDetails) {
    labelKey = "trustLabel.verified";
  } else if (status === "needs_review" || status === "verified" || (isOfficialDomain && hasCoreDetails)) {
    labelKey = "trustLabel.needsReview";
  } else {
    labelKey = "trustLabel.incomplete";
  }

  return {
    status,
    labelKey,
    isOfficialDomain,
    domain,
    warningReason,
    lastChecked: formatDate(input.last_checked ?? input.last_verified),
  };
}

/** A guest token is used only while its (server-given) expiry is still in the future. Default margin: 30 s. */
export function isGuestTokenValid(expiresAtMs: number | null | undefined, now: number = Date.now(), marginMs = 30_000): boolean {
  return typeof expiresAtMs === "number" && Number.isFinite(expiresAtMs) && expiresAtMs - marginMs > now;
}
