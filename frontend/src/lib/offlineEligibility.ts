import type { Criterion, Match, Verdict } from "./api";
import type { LocalizedSchemeView } from "./schemesData";

function isOfficialGovUrl(url?: string | null): boolean {
  if (!url) return false;
  try {
    const u = new URL(url);
    const h = u.hostname.toLowerCase();
    return u.protocol === "https:" && (h.endsWith(".gov.in") || h.endsWith(".nic.in") || h.endsWith(".gov") || h.endsWith(".nic"));
  } catch {
    return false;
  }
}

const ACRE_TO_HECTARE = 0.404686;

function toNumber(v: unknown): number | null {
  if (v === undefined || v === null || String(v).trim() === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function toHectares(rawLand: unknown, unit: unknown): { ha: number | null; detail: string } {
  const n = toNumber(rawLand);
  if (n === null) return { ha: null, detail: "Land holding not provided" };
  if (String(unit).toLowerCase() === "acre") {
    const ha = Number((n * ACRE_TO_HECTARE).toFixed(2));
    return { ha, detail: `${n} acres = ${ha} ha` };
  }
  return { ha: n, detail: `${n} ha` };
}

function evaluateCuratedScheme(
  sc: LocalizedSchemeView,
  profile: Record<string, unknown>
): Match {
  const criteria: Criterion[] = [];
  const age = toNumber(profile.age);
  const income = toNumber(profile.annualIncome);
  const gender = String(profile.gender || "").trim().toLowerCase();
  const occupation = String(profile.occupation || "").trim().toLowerCase();
  const state = String(profile.state || "").trim().toLowerCase();
  const land = toHectares(profile.landHectares, profile.landUnit);

  // State rule for state-level schemes
  if (sc.level === "state" && sc.state) {
    if (!state) {
      criteria.push({ key: "state", label: `Resident of ${sc.state}`, status: "unknown", detail: "State not entered" });
    } else if (state === sc.state.toLowerCase()) {
      criteria.push({ key: "state", label: `Resident of ${sc.state}`, status: "pass", detail: sc.state });
    } else {
      criteria.push({ key: "state", label: `Resident of ${sc.state}`, status: "fail", detail: `Entered: ${profile.state}` });
    }
  } else {
    criteria.push({ key: "level", label: "All-India / Central scheme", status: "pass", detail: "Eligible across India" });
  }

  // Scheme-specific deterministic rules
  if (sc.scheme_id === "pm_kisan" || sc.scheme_id === "pmfby" || sc.scheme_id === "tn_horticulture") {
    criteria.push(
      !occupation
        ? { key: "occupation", label: "Farmer / cultivator occupation", status: "unknown", detail: "Occupation not entered" }
        : occupation === "farmer"
          ? { key: "occupation", label: "Farmer / cultivator occupation", status: "pass", detail: "Farmer" }
          : { key: "occupation", label: "Farmer / cultivator occupation", status: "fail", detail: `Entered: ${occupation}` }
    );
    if (sc.scheme_id === "pm_kisan" || sc.scheme_id === "tn_horticulture") {
      criteria.push(
        land.ha === null
          ? { key: "land", label: "Cultivable land holding <= 2.0 ha", status: "unknown", detail: land.detail }
          : land.ha <= 2.0
            ? { key: "land", label: "Cultivable land holding <= 2.0 ha", status: "pass", detail: land.detail }
            : { key: "land", label: "Cultivable land holding <= 2.0 ha", status: "fail", detail: `${land.detail} (> 2.0 ha)` }
      );
    }
  } else if (sc.scheme_id === "tn_kmur" || sc.scheme_id === "tn_pudhumai_penn") {
    criteria.push(
      !gender
        ? { key: "gender", label: "Women beneficiary", status: "unknown", detail: "Gender not entered" }
        : gender === "female"
          ? { key: "gender", label: "Women beneficiary", status: "pass", detail: "Female" }
          : { key: "gender", label: "Women beneficiary", status: "fail", detail: `Entered: ${gender}` }
    );
    if (sc.scheme_id === "tn_kmur") {
      criteria.push(
        age === null
          ? { key: "age", label: "Age >= 21 years", status: "unknown", detail: "Age not entered" }
          : age >= 21
            ? { key: "age", label: "Age >= 21 years", status: "pass", detail: `${age} years` }
            : { key: "age", label: "Age >= 21 years", status: "fail", detail: `${age} years (< 21)` }
      );
      criteria.push(
        income === null
          ? { key: "income", label: "Annual household income < ₹2,50,000", status: "unknown", detail: "Income not entered" }
          : income < 250000
            ? { key: "income", label: "Annual household income < ₹2,50,000", status: "pass", detail: `₹${income.toLocaleString("en-IN")}` }
            : { key: "income", label: "Annual household income < ₹2,50,000", status: "fail", detail: `₹${income.toLocaleString("en-IN")}` }
      );
    }
  } else if (sc.scheme_id === "tn_oap") {
    criteria.push(
      age === null
        ? { key: "age", label: "Senior citizen (Age >= 60 years)", status: "unknown", detail: "Age not entered" }
        : age >= 60
          ? { key: "age", label: "Senior citizen (Age >= 60 years)", status: "pass", detail: `${age} years` }
          : { key: "age", label: "Senior citizen (Age >= 60 years)", status: "fail", detail: `${age} years (< 60)` }
    );
  } else if (sc.scheme_id === "central_sector_scholarship") {
    criteria.push(
      !occupation
        ? { key: "occupation", label: "Student", status: "unknown", detail: "Occupation not entered" }
        : occupation === "student"
          ? { key: "occupation", label: "Student", status: "pass", detail: "Student" }
          : { key: "occupation", label: "Student", status: "fail", detail: `Entered: ${occupation}` }
    );
    criteria.push(
      income === null
        ? { key: "income", label: "Annual family income < ₹4,50,000", status: "unknown", detail: "Income not entered" }
        : income < 450000
          ? { key: "income", label: "Annual family income < ₹4,50,000", status: "pass", detail: `₹${income.toLocaleString("en-IN")}` }
          : { key: "income", label: "Annual family income < ₹4,50,000", status: "fail", detail: `₹${income.toLocaleString("en-IN")}` }
    );
  } else if (sc.scheme_id === "tn_cmchis") {
    criteria.push(
      income === null
        ? { key: "income", label: "Annual family income < ₹1,20,000", status: "unknown", detail: "Income not entered" }
        : income < 120000
          ? { key: "income", label: "Annual family income < ₹1,20,000", status: "pass", detail: `₹${income.toLocaleString("en-IN")}` }
          : { key: "income", label: "Annual family income < ₹1,20,000", status: "fail", detail: `₹${income.toLocaleString("en-IN")}` }
    );
  } else if (sc.scheme_id === "tn_needs") {
    criteria.push(
      age === null
        ? { key: "age", label: "Age 21–45 years", status: "unknown", detail: "Age not entered" }
        : age >= 21 && age <= 45
          ? { key: "age", label: "Age 21–45 years", status: "pass", detail: `${age} years` }
          : { key: "age", label: "Age 21–45 years", status: "fail", detail: `${age} years` }
    );
  }

  const passed = criteria.filter((c) => c.status === "pass").length;
  const failed = criteria.filter((c) => c.status === "fail").length;
  const unknown = criteria.filter((c) => c.status === "unknown").length;

  let verdict: Verdict;
  if (failed > 0) {
    verdict = "NOT_ELIGIBLE";
  } else if (unknown > 0) {
    verdict = passed > 0 ? "POSSIBLE_MATCH" : "NEEDS_VERIFICATION";
  } else {
    verdict = "ELIGIBLE";
  }

  const official = isOfficialGovUrl(sc.source_url);
  return {
    scheme_id: sc.scheme_id,
    name: sc.name,
    category: sc.category,
    level: sc.level,
    state: sc.state || "",
    benefit: sc.benefit,
    source_url: sc.source_url || "",
    verification: sc.verification_status,
    verdict,
    score: passed,
    criteria_met: passed,
    criteria_total: criteria.length,
    criteria,
    eligibility_text: sc.eligibility,
    source_official: official,
    source_warning: official ? null : "Non-government or missing source link — verify before applying.",
  };
}

export function runOfflineEligibility(
  localized: LocalizedSchemeView[],
  profile: Record<string, unknown>
): { counts: Record<Verdict, number>; results: Match[] } {
  const results = localized.map((sc) => evaluateCuratedScheme(sc, profile));
  const counts: Record<Verdict, number> = {
    ELIGIBLE: 0,
    POSSIBLE_MATCH: 0,
    NEEDS_VERIFICATION: 0,
    NOT_ELIGIBLE: 0,
  };
  for (const r of results) {
    counts[r.verdict] += 1;
  }
  const order: Record<Verdict, number> = {
    ELIGIBLE: 0,
    POSSIBLE_MATCH: 1,
    NEEDS_VERIFICATION: 2,
    NOT_ELIGIBLE: 3,
  };
  results.sort((a, b) => order[a.verdict] - order[b.verdict] || b.criteria_met - a.criteria_met);
  return { counts, results };
}
