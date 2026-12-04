# SchemeLocal Data Trust Policy

SchemeLocal is a discovery and application-readiness tool for Indian welfare schemes. Because welfare eligibility and benefit rules affect citizens' livelihoods, SchemeLocal enforces a strict, transparent trust model.

---

## 1. Three-Label Verification Model

Every scheme displayed in the UI carries one of three explicit trust labels:

| UI Label | Internal Status | Criteria Required |
|---|---|---|
| **Verified official source** | `verified` | Human-reviewed against an official `.gov.in` / `.nic.in` / `.gov` HTTPS source URL, with complete benefit and eligibility fields and a recorded last-checked date. |
| **Needs review** | `needs_review` | Partial or community/imported metadata, a non-government source URL, or `hand_verified` records awaiting full reviewer sign-off. Shown with a warning. |
| **Information incomplete** | `unverified` / `expired` | Unverified bulk-imported records, expired schemes, or records missing benefit, eligibility, or official source URLs. |

---

## 2. Source URL & Domain Rules

- **No bare boolean trust:** The frontend never treats a boolean `source_official` flag alone as proof of trustworthiness. Trust is computed dynamically via `assessSchemeTrust()` in `frontend/src/lib/contracts.ts` from the actual `source_url` hostname (`https://` on `.gov.in`, `.nic.in`, `.gov`, or `.nic`) and verification evidence.
- **Visible Warnings:** Any scheme with a missing source URL or a non-government domain (such as news sites, Wikipedia, or third-party blogs—currently **196** records in the 2,467-record backend registry) displays an explicit warning banner instructing users to verify details before applying.
- **Evidence Displayed per Scheme:** Every scheme card and detail view displays:
  1. Trust label (`Verified official source`, `Needs review`, or `Information incomplete`)
  2. Source domain and clickable official link
  3. Last checked date (`—` if unknown)
  4. Eligibility reasoning & "not an approval" notice

---

## 3. Curated Demo Collection vs. Full Registry

- **Demo-Ready Verified Collection (12 schemes):** Curated high-priority schemes across Tamil Nadu, farmers, women, students, health, housing, and small business—each backed by an official `.gov.in` / `.nic.in` URL and complete multilingual (`ta`, `en`, `hi`) details. Clearly labeled as **Sample / Demo Data**.
- **Full Catalog (2,467 backend / 2,395 bundled records):** Accessible for broader discovery, but explicitly labeled **"Community / imported data — verify before applying."** Zero records in the raw bulk-imported registry are claimed as formally human-verified (`docs/SCHEME_QUALITY_REPORT.md`).

---

## 4. Eligibility Wording (Never an Approval)

SchemeLocal never claims to approve or guarantee benefits. All eligibility outputs use strictly indicative wording:

- **Likely eligible** (`ELIGIBLE`) — All checked criteria match the entered profile.
- **May be eligible** (`POSSIBLE_MATCH`) — Core criteria match, but additional scheme conditions require confirmation on the official portal.
- **Need more information** (`NEEDS_VERIFICATION`) — Required profile fields (such as age, income, land unit, or state) are missing or ambiguous.
- **Not eligible based on entered details** (`NOT_ELIGIBLE`) — One or more hard criteria do not match the entered profile.
