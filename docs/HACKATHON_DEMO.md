# SchemeLocal — Hackathon Demo & Pitch Guide

## 1. Pitch & Value Proposition

> **"SchemeLocal turns confusing welfare discovery into a trustworthy, explainable application-readiness journey—while keeping the final decision and submission with official government portals."**

### Problem Statement
Hundreds of millions of eligible Indian citizens miss central and state welfare benefits because scheme rules are scattered across PDFs, buried in bureaucratic English, and cluttered with unverified third-party blogs. Citizens don't know which schemes apply to them, why they qualify or fail, or what documents to prepare before visiting an e-Sevai / CSC center or official portal.

### Unique Value Proposition
1. **Explainable Eligibility (Not a Black Box):** Breaks down every check into **Passed criteria**, **Failed criteria**, **Missing details**, and **Next best action**—never displaying fake approval probabilities.
2. **Transparent Data Trust:** Every scheme shows one of three honest trust labels (*Verified official source*, *Needs review*, *Information incomplete*), its source domain, last-checked date, and warnings for non-government links.
3. **Multilingual & Offline-Resilient:** Works in **Tamil, English, and Hindi** with zero mixed-language leakage, and runs core discovery & eligibility flows even without external AI or database keys.

---

## 2. 3-Minute Demo Script (Focused Story)

**Persona:** A small/marginal farmer in Tamil Nadu looking for financial support.

1. **0:00 – 0:30 | Home & Trust Positioning (`/`)**
   - Open SchemeLocal. Point out the clear headline, three primary actions (**Find**, **Check**, **Prepare**), and trust/privacy badges (*Official source links shown*, *Indicative eligibility only*, *Local privacy vault*, *No auto-submission*).
   - Show the **Demo-ready verified schemes (12)** view vs. the **Full catalog (2,395 community/imported records — verify before applying)**.
   - Switch languages between **தமிழ் / English / हिन्दी** to demonstrate clean multilingual UI and `Intl.NumberFormat` benefit formatting.
2. **0:30 – 1:15 | Find & Evidence (`/find` or Home Card)**
   - Search `"Farmer"` / `"PM-KISAN"` (or click the Farmer category).
   - Inspect the **PM-KISAN** card: point out the **Verified official source** badge, `pmkisan.gov.in` domain link, last-checked date, and required documents.
3. **1:15 – 2:10 | Explainable Eligibility (`/check`)**
   - Enter sample Tamil Nadu farmer profile (e.g., Age `42`, Occupation `Farmer`, Land `4 acres`, State `Tamil Nadu`).
   - Run **Check Eligibility**. Show the **Likely eligible** result, the **Passed criteria** (e.g., `4 acres = 1.62 ha <= 2 ha`), **Failed criteria**, **Missing details**, and expand **"Why this result?"**.
   - Emphasize: *"Indicative check only — not an official government approval."*
4. **2:10 – 2:45 | Prepare & Draft Application (`/apply`)**
   - Click **Apply / Prepare** on PM-KISAN to view the required documents checklist and generate a draft summary/application PDF.
5. **2:45 – 3:00 | Official Portal Handoff**
   - Click the official `pmkisan.gov.in` link to show that final submission always happens on the official government portal.

---

## 3. Architecture Summary

- **Frontend:** React 18 + TypeScript + Vite (`frontend/`), bundled with a local 2,395-scheme fallback registry (`public/schemes.json`) and a 12-scheme curated demo collection (`src/lib/schemesData.ts`).
- **Backend:** Python FastAPI (`backend/`) serving 2,467 JSON scheme records (`backend/schemes/`), deterministic eligibility engine with unit conversion (`services/units.py`, `services/eligibility.py`), grounding guardrails (`pipeline/guardrails.py`), and optional Gemini RAG/OCR/Voice + Supabase auth.
- **Trust & Contracts:** Shared verification status normalization and `.gov.in` / `.nic.in` domain checks (`frontend/src/lib/contracts.ts`).

---

## 4. Honest Known Limitations

- **Bulk Registry Status:** Out of 2,467 backend scheme records, 2,122 are unverified, 329 are imported, 16 are `hand_verified` (mapped to `needs_review`), and 196 have non-government source URLs (flagged with warnings in the UI). Only the 12 curated demo schemes are prepared for live demo walkthroughs.
- **Indicative Eligibility:** Eligibility checks evaluate structured rules only and never substitute for official portal verification.
- **Optional Live Services:** Gemini chat/OCR/voice and Supabase auth/storage require configured environment credentials; without them, core **Find** and **Check** flows continue to work locally.

---

## 5. Judge Q&A Prep

- **Q: How do you prevent AI hallucinations on welfare eligibility?**
  - **A:** Eligibility is computed by a deterministic Python/TS rule engine—not an LLM. The AI assistant is strictly grounded against retrieved scheme records, and our guardrail layer strips invented URLs and flags ungrounded benefit amounts.
- **Q: Why do you show "Needs review" or "Information incomplete" on most schemes?**
  - **A:** Trust is earned by honesty. Rather than pretending 2,400+ scraped records are government-certified, we enforce a strict 3-label trust model and warn users whenever a source URL is missing or non-governmental.
- **Q: Does SchemeLocal submit applications to government portals?**
  - **A:** No. SchemeLocal prepares citizens (eligibility check, document checklist, draft PDF) and hands off directly to the official `.gov.in` portal for final submission.
