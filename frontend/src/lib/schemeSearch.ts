import type { Scheme } from "./api";
import type { VerificationStatus } from "./contracts";

interface IntentRule {
  terms: Set<string>;
  categories?: string[];
  boostTerms: string[];
  categoryScore?: number;
  termScore?: number;
}

const INTENT_RULES: IntentRule[] = [
  {
    terms: new Set([
      "farmer", "farmers", "farming", "agriculture", "agricultural", "agri", "kisan", "krishi",
      "kisan-samman", "cultivator", "cultivators", "grower", "growers", "crop", "crops",
      "harvest", "uzhavar", "vivasaayam", "vivasayi", "விவசாயி", "விவசாயம்", "விவசாய", "உழவர்",
      "fasal", "kheti", "किसान", "कृषि", "खेती", "फसल", "पीएम-किसान"
    ]),
    categories: ["agriculture"],
    boostTerms: ["farmer", "agriculture", "kisan", "crop"],
    categoryScore: 18,
    termScore: 12,
  },
  {
    terms: new Set([
      "women", "woman", "female", "girl", "girls", "mahila", "magalir",
      "பெண்கள்", "மகளிர்", "महिला", "महिलाएं", "महिलाओं", "नारी"
    ]),
    categories: ["women_child"],
    boostTerms: ["women", "woman", "female", "girl", "maternity", "magalir"],
    categoryScore: 18,
    termScore: 12,
  },
  {
    terms: new Set([
      "senior", "seniors", "elderly", "old", "aged", "pension", "oap",
      "முதியோர்", "ஓய்வூதியம்", "वरिष्ठ", "वृद्ध", "वृद्धावस्था", "पेंशन"
    ]),
    categories: ["social_welfare"],
    boostTerms: ["pension", "senior", "old age", "elderly"],
    categoryScore: 15,
    termScore: 12,
  },
  {
    terms: new Set([
      "student", "students", "scholarship", "scholarships", "education", "study", "school", "college",
      "மாணவர்", "மாணவர்கள்", "கல்வி", "உதவித்தொகை", "छात्र", "छात्रवृत्ति", "विद्यार्थी", "शिक्षा"
    ]),
    categories: ["education"],
    boostTerms: ["student", "scholarship", "education", "school", "college"],
    categoryScore: 18,
    termScore: 12,
  },
  {
    terms: new Set(["subsidy", "subsidies", "subsidised", "subsidized", "subvention", "assistance", "grant"]),
    boostTerms: ["subsidy", "assistance", "grant"],
    termScore: 10,
  },
  {
    terms: new Set([
      "irrigation", "drip", "sprinkler", "water", "pipeline", "borewell", "kudimaramathu", "pdmc",
      "பாசனம்", "सिंचाई"
    ]),
    boostTerms: ["irrigation", "water", "drip"],
    termScore: 15,
  },
  {
    terms: new Set([
      "fertilizer", "fertilizers", "biofertilizer", "bio-fertilizer", "rhizobium", "manure", "npv", "seed", "seeds",
      "உரம்", "उर्वरक", "खाद", "बीज"
    ]),
    boostTerms: ["fertilizer", "manure", "seed"],
    termScore: 15,
  },
  {
    terms: new Set([
      "insurance", "bima", "fasal", "calamity", "relief", "pmfby",
      "காப்பீடு", "बीमा"
    ]),
    categories: ["finance_insurance"],
    boostTerms: ["bima", "insurance", "pmfby"],
    categoryScore: 12,
    termScore: 18,
  },
  {
    terms: new Set(["housing", "house", "home", "awas", "வீடு", "आवास", "घर", "मकान"]),
    categories: ["housing"],
    boostTerms: ["housing", "awas", "house"],
    categoryScore: 18,
    termScore: 12,
  },
  {
    terms: new Set(["health", "medical", "hospital", "ஆரோக்கியம்", "மருத்துவம்", "स्वास्थ्य", "चिकित्सा"]),
    categories: ["health"],
    boostTerms: ["health", "medical", "hospital"],
    categoryScore: 18,
    termScore: 12,
  },
  {
    terms: new Set(["ration", "food", "grain", "nfsa", "ரேஷன்", "உணவு", "राशन", "खाद्य"]),
    categories: ["food"],
    boostTerms: ["ration", "food", "grain"],
    categoryScore: 18,
    termScore: 12,
  },
  {
    terms: new Set(["dairy", "cattle", "livestock", "animal", "husbandry", "பால்", "கால்நடை", "डेयरी", "पशुपालन"]),
    boostTerms: ["dairy", "cattle", "livestock", "animal"],
    termScore: 15,
  },
];

const CATEGORY_ALIASES: Record<string, string> = {
  farmer: "agriculture",
  farmers: "agriculture",
  women: "women_child",
  seniors: "social_welfare",
  senior: "social_welfare",
  students: "education",
  student: "education",
};

const STOPWORDS = new Set([
  "scheme", "schemes", "for", "in", "of", "the", "and", "to", "all", "yojana", "thittam",
  "a", "an", "is", "on", "with", "by", "திட்டம்", "திட்டங்கள்", "योजना", "योजनाएं", "योजनाओं"
]);

export function cleanText(text: string | null | undefined): string {
  if (!text) return "";
  return text
    .replace(/[^\w\s\u0900-\u097F\u0B80-\u0BFF]/g, " ")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

export function tokenize(text: string | null | undefined): string[] {
  const c = cleanText(text);
  return c ? c.split(" ") : [];
}

export type SearchableScheme = Pick<Scheme, "scheme_id" | "name"> & Partial<Scheme>;

export interface SearchParams {
  q?: string;
  category?: string;
  state?: string;
  lang?: string;
  limit?: number | string;
  offset?: number | string;
}

export function filterAndRankSchemes<T extends SearchableScheme>(allSchemes: T[], params: SearchParams): { total: number; items: T[] } {
  const qRaw = (params.q || "").trim();
  const qClean = cleanText(qRaw);
  const qTokens = tokenize(qRaw);
  const contentTokens = qTokens.filter((t) => !STOPWORDS.has(t));

  const matchedIntents = INTENT_RULES.filter((rule) =>
    qTokens.some((t) => rule.terms.has(t))
  );

  const rawCategory = (params.category || "").trim().toLowerCase();
  const targetCategory = CATEGORY_ALIASES[rawCategory] || rawCategory;
  const targetState = (params.state || "").trim().toLowerCase();

  let candidates = allSchemes;

  // Category filter
  if (targetCategory) {
    candidates = candidates.filter((s) => (s.category || "").toLowerCase() === targetCategory);
  }

  // State filter
  if (targetState) {
    candidates = candidates.filter((s) => {
      const sState = (s.state || "").toLowerCase();
      const sLevel = (s.level || "").toLowerCase();
      if (targetState === "central") return sLevel === "central";
      return sState === targetState || (sLevel === "central" && (!sState || sState === targetState));
    });
  }

  // If no query string, return all matching candidates
  if (!qClean) {
    const limit = Math.max(1, parseInt(String(params.limit || "50"), 10) || 50);
    const offset = Math.max(0, parseInt(String(params.offset || "0"), 10) || 0);
    return {
      total: candidates.length,
      items: candidates.slice(offset, offset + limit)
    };
  }

  const scored: Array<{ scheme: T; score: number }> = [];

  for (const s of candidates) {
    let score = 0;
    const localNames = s.name_local ? Object.values(s.name_local).join(" ") : "";
    const name = `${s.name || ""} ${localNames}`.trim();
    const nameClean = cleanText(name);
    const nameTokens = new Set(tokenize(name));

    const cat = (s.category || "").toLowerCase();
    const dept = cleanText(s.department || "");
    const benefit = cleanText(s.benefit || "");
    const elig = cleanText((s.eligibility_rules || []).join(" "));
    const docs = cleanText((s.documents_required || []).join(" "));
    const how = cleanText(s.how_to_apply || "");

    const haystack = `${nameClean} ${cat} ${dept} ${benefit} ${elig} ${docs} ${how}`;

    // Exact query matches
    if (nameClean === qClean) {
      score += 100;
    } else if (nameClean.includes(qClean)) {
      score += 50;
    } else if (haystack.includes(qClean)) {
      score += 20;
    }

    // Token matches in name vs body
    for (const token of (contentTokens.length > 0 ? contentTokens : qTokens)) {
      if (nameTokens.has(token)) {
        score += 15;
      } else if (nameClean.includes(token)) {
        score += 8;
      } else if (haystack.includes(token)) {
        score += 3;
      }
    }

    // Multilingual intent boosts
    for (const intent of matchedIntents) {
      if (intent.categories?.includes(cat)) {
        score += intent.categoryScore ?? 15;
      }
      if (intent.boostTerms.some((term) => nameClean.includes(term) || haystack.includes(term))) {
        score += intent.termScore ?? 12;
      }
    }

    // Special exact IDs
    const isPmKisanQuery =
      qClean.includes("pm kisan") ||
      qClean.includes("pmkisan") ||
      qClean.includes("पीएम किसान") ||
      qClean.includes("பி எம் கிசான்");
    if (isPmKisanQuery && (s.scheme_id === "pm_kisan" || s.scheme_id === "pm-kisan")) {
      score += 80;
    }

    if (score > 0) {
      scored.push({ scheme: s, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  const limit = Math.max(1, parseInt(String(params.limit || "50"), 10) || 50);
  const offset = Math.max(0, parseInt(String(params.offset || "0"), 10) || 0);

  return {
    total: scored.length,
    items: scored.slice(offset, offset + limit).map((x) => x.scheme)
  };
}

export function computeSchemeMeta(allSchemes: Scheme[]): {
  total: number;
  categories: Record<string, number>;
  states: Record<string, number>;
  verification: Record<VerificationStatus, number>;
} {
  const categories: Record<string, number> = {};
  const states: Record<string, number> = {};
  const verification: Record<VerificationStatus, number> = {
    verified: 0,
    needs_review: 0,
    unverified: 0,
    expired: 0
  };

  for (const s of allSchemes) {
    const cat = s.category || "other";
    categories[cat] = (categories[cat] || 0) + 1;

    const st = s.state || (s.level === "central" ? "Central" : "Other");
    states[st] = (states[st] || 0) + 1;

    const v = (s.verification_status || s.verification || "unverified") as VerificationStatus;
    if (v in verification) {
      verification[v]++;
    } else {
      verification.unverified++;
    }
  }

  return {
    total: allSchemes.length,
    categories,
    states,
    verification
  };
}
