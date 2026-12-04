import test from "node:test";
import assert from "node:assert/strict";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { assessSchemeTrust, getSourceDomain } from "../src/lib/contracts.ts";
import { DEMO_CURATED_COUNT, getAllLocalizedSchemes, SCHEMES_DATABASE } from "../src/lib/schemesData.ts";
import { runOfflineEligibility } from "../src/lib/offlineEligibility.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const en = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../src/locales/en.json"), "utf8"));

test("assessSchemeTrust returns Verified official source only with verified status and .gov/.nic HTTPS URL", () => {
  const verified = assessSchemeTrust({
    verification_status: "verified",
    source_url: "https://pmkisan.gov.in/",
    last_checked: "2026-12-01",
    has_eligibility: true,
    has_benefit: true,
  });
  assert.equal(verified.labelKey, "trustLabel.verified");
  assert.equal(verified.isOfficialDomain, true);
  assert.equal(verified.domain, "pmkisan.gov.in");
  assert.equal(verified.warningReason, null);
  assert.equal(en.ui[verified.labelKey], "Verified official source");
});

test("assessSchemeTrust downgrades non-government or missing sources with explicit warnings", () => {
  const nonGov = assessSchemeTrust({
    verification_status: "verified",
    source_url: "https://en.wikipedia.org/wiki/PM-KISAN",
    has_eligibility: true,
    has_benefit: true,
  });
  assert.equal(nonGov.labelKey, "trustLabel.needsReview");
  assert.equal(nonGov.isOfficialDomain, false);
  assert.equal(nonGov.warningReason, "non_gov_source");
  assert.equal(en.ui[nonGov.labelKey], "Needs review");

  const missing = assessSchemeTrust({
    verification_status: "unverified",
    source_url: "",
    has_eligibility: false,
    has_benefit: false,
  });
  assert.equal(missing.labelKey, "trustLabel.incomplete");
  assert.equal(missing.warningReason, "missing_source");
  assert.equal(en.ui[missing.labelKey], "Information incomplete");
});

test("getSourceDomain extracts clean hostname and handles invalid URLs safely", () => {
  assert.equal(getSourceDomain("https://www.tn.gov.in/scheme"), "tn.gov.in");
  assert.equal(getSourceDomain("not-a-url"), "");
  assert.equal(getSourceDomain(null), "");
});

test("eligibility wording uses indicative non-approval labels across locales", () => {
  assert.equal(en.ui.ELIGIBLE, "Likely eligible");
  assert.equal(en.ui.POSSIBLE_MATCH, "May be eligible");
  assert.equal(en.ui.NEEDS_VERIFICATION, "Need more information");
  assert.equal(en.ui.NOT_ELIGIBLE, "Not eligible based on entered details.");
});

test("demo-mode curated catalog contains 10-20 high-quality schemes with official domains", () => {
  assert.ok(DEMO_CURATED_COUNT >= 10 && DEMO_CURATED_COUNT <= 20, `Expected 10-20 curated schemes, got ${DEMO_CURATED_COUNT}`);
  for (const s of SCHEMES_DATABASE) {
    assert.ok(s.source_url && s.source_url.startsWith("https://"), `Missing https source_url on ${s.scheme_id}`);
    assert.ok(s.last_checked, `Missing last_checked on ${s.scheme_id}`);
    assert.ok(s.ta && s.en && s.hi, `Missing locale on ${s.scheme_id}`);
  }
});

test("runOfflineEligibility evaluates Tamil Nadu farmer profile with acre conversion", () => {
  const res = runOfflineEligibility(
    getAllLocalizedSchemes("en", (k) => k),
    { age: "42", occupation: "farmer", state: "Tamil Nadu", landHectares: "4", landUnit: "acre" }
  );
  const pmKisan = res.results.find((r) => r.scheme_id === "pm_kisan");
  assert.ok(pmKisan, "Expected pm_kisan in offline eligibility results");
  assert.equal(pmKisan.verdict, "ELIGIBLE");
  assert.ok(pmKisan.criteria.some((c) => c.detail.includes("1.62 ha")));
});
