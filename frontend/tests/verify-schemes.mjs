import { SCHEMES_DATABASE } from "../src/lib/schemesData.ts";

const requiredLocales = ["ta", "en", "hi"];
const validFrequencies = ["perMonth", "perYear", "oneTime"];

let errors = [];

for (const s of SCHEMES_DATABASE) {
  if (!s.scheme_id) {
    errors.push("Scheme missing scheme_id");
    continue;
  }

  for (const loc of requiredLocales) {
    const data = s[loc];
    if (!data) {
      errors.push(`Scheme "${s.scheme_id}" missing locale "${loc}"`);
      continue;
    }

    if (!data.name || typeof data.name !== "string" || !data.name.trim()) {
      errors.push(`Scheme "${s.scheme_id}" [${loc}] has empty or invalid name`);
    }

    // Check for bracketed English in Tamil or Hindi name
    if (loc !== "en" && /\([A-Za-z\s-]+\)/.test(data.name)) {
      errors.push(`Scheme "${s.scheme_id}" [${loc}] contains bracketed English in official name: ${data.name}`);
    }

    if (!data.shortDescription || typeof data.shortDescription !== "string") {
      errors.push(`Scheme "${s.scheme_id}" [${loc}] has empty shortDescription`);
    }

    if (!Array.isArray(data.eligibility) || data.eligibility.length === 0) {
      errors.push(`Scheme "${s.scheme_id}" [${loc}] has empty eligibility list`);
    }

    if (typeof data.benefitAmount !== "number" || isNaN(data.benefitAmount) || data.benefitAmount <= 0) {
      errors.push(`Scheme "${s.scheme_id}" [${loc}] has invalid numerical benefitAmount: ${data.benefitAmount}`);
    }

    if (!validFrequencies.includes(data.benefitFrequency)) {
      errors.push(`Scheme "${s.scheme_id}" [${loc}] has invalid benefitFrequency: ${data.benefitFrequency}`);
    }

    if (!Array.isArray(data.documents) || data.documents.length === 0) {
      errors.push(`Scheme "${s.scheme_id}" [${loc}] has empty documents list`);
    }

    if (!Array.isArray(data.applySteps) || data.applySteps.length === 0) {
      errors.push(`Scheme "${s.scheme_id}" [${loc}] has empty applySteps list`);
    }
  }
}

if (errors.length > 0) {
  console.error("FAIL: Scheme verification failed:");
  errors.forEach(e => console.error(" - " + e));
  process.exit(1);
} else {
  console.log(`PASS: All ${SCHEMES_DATABASE.length} schemes have valid ta, en, and hi localized definitions.`);
  process.exit(0);
}
