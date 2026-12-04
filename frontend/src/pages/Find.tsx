import { useEffect, useRef, useState } from "react";
import { api, Scheme } from "../lib/api";
import { assessSchemeTrust } from "../lib/contracts";
import { DEMO_ENABLED } from "../lib/demo";
import { DEMO_CURATED_COUNT, getAllLocalizedSchemes } from "../lib/schemesData";
import { filterAndRankSchemes } from "../lib/schemeSearch";
import { useApp } from "../lib/state";
import { LoadingCards, EmptyState, ErrorBanner } from "../components/StatusStates";
import { speak, stopSpeaking } from "../lib/voice";

const VILLAGE_TOPICS = [
  { key: "village.pmKisan", query: "PM Kisan" },
  { key: "village.cropInsurance", query: "Crop Insurance PMFBY" },
  { key: "village.irrigation", query: "irrigation subsidy" },
  { key: "village.fertilizer", query: "fertilizer subsidy" },
  { key: "village.ration", query: "ration food grain" },
  { key: "village.oldAgePension", query: "Old Age Pension" },
  { key: "village.housing", query: "Housing Awas" },
  { key: "village.dairy", query: "dairy animal husbandry" }
];

function shareToWhatsApp(s: Scheme, t: (key: string) => string) {
  const title = `🏛️ *${s.name}*`;
  const benefit = `💰 *${t("share.benefits")}:* ${s.benefit || "Government benefit"}`;
  const elig = s.eligibility_rules && s.eligibility_rules.length > 0
    ? `📋 *${t("share.eligibility")}:* ${s.eligibility_rules.slice(0, 3).join("; ")}`
    : "";
  const docs = s.documents_required && s.documents_required.length > 0
    ? `📄 *${t("share.documents")}:* ${s.documents_required.slice(0, 4).join(", ")}`
    : "";
  const link = `🌐 *${t("share.officialLink")}:* ${s.source_url || "https://scheme-local.vercel.app"}`;
  const promo = `${t("share.sharedVia")}: https://scheme-local.vercel.app/#find?q=${encodeURIComponent(s.name)}`;

  const text = [title, benefit, elig, docs, link, promo].filter(Boolean).join("\n\n");
  const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
}

export function SchemeDetail({
  s,
  go,
  speakingId,
  onSpeak,
  onStopSpeak,
}: {
  s: Scheme;
  go: (t: any, id?: string) => void;
  speakingId?: string;
  onSpeak?: (s: Scheme) => void;
  onStopSpeak?: () => void;
}) {
  const { t } = useApp();
  const isSpeaking = speakingId === s.scheme_id;
  const trust = assessSchemeTrust({
    verification: s.verification,
    verification_status: s.verification_status,
    source_url: s.source_url,
    last_verified: s.last_verified,
    has_eligibility: Boolean(s.eligibility_rules?.length),
    has_benefit: Boolean(s.benefit),
  });

  return (
    <div className="detail">
      {s.department && <p className="muted small">{s.department}</p>}
      {trust.warningReason && <p className="warn small" role="alert">⚠️ {t("trustLabel.nonGovWarning")}</p>}
      <h4>{t("eligibility")}</h4>
      <ul>{(s.eligibility_rules || []).map((r, i) => <li key={i}>{r}</li>)}</ul>
      <h4>{t("benefits")}</h4><p>{s.benefit}</p>
      <h4>{t("howToApply")}</h4><p>{s.how_to_apply}</p>
      {s.documents_required && s.documents_required.length > 0 && (
        <><h4>{t("docsNeeded")}</h4>
          <ul>{s.documents_required.map((d) => <li key={d}>{d}</li>)}</ul></>
      )}
      <div className="row small" style={{ flexWrap: "wrap", gap: "8px", margin: "12px 0" }}>
        <span className={`badge ${trust.status}`}>
          {t(trust.labelKey)}
        </span>
        {s.source_url && (
          <a href={s.source_url} target="_blank" rel="noreferrer">
            {trust.domain ? `${trust.domain} ↗` : `${t("official")} ↗`}
          </a>
        )}
        {trust.lastChecked !== "—" && <span>{t("trustLabel.lastChecked")}: {trust.lastChecked}</span>}
        {s.helpline && <span>☎ {s.helpline}</span>}
      </div>
      <p className="muted small" style={{ marginTop: 4 }}>{t("trustLabel.notApproval")}</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "12px" }}>
        <button onClick={() => go("apply", s.scheme_id)}>{t("apply")} →</button>
        <button
          type="button"
          className="whatsapp-btn"
          onClick={() => shareToWhatsApp(s, t)}
          title={t("share.btn")}
        >
          📱 {t("share.btn")}
        </button>
        <button
          type="button"
          className={`voice-btn ${isSpeaking ? "active" : ""}`}
          onClick={() => (isSpeaking ? onStopSpeak?.() : onSpeak?.(s))}
          title={isSpeaking ? t("audio.stop") : t("audio.listen")}
        >
          {isSpeaking
            ? "⏹️ " + t("audio.stop")
            : "🔊 " + t("audio.listen")}
        </button>
      </div>
    </div>
  );
}

interface FindProps {
  go: (t: any, id?: string) => void;
  initialQuery?: string;
  initialCategory?: string;
}

function getInitialParam(param: string): string {
  try {
    const sp = new URLSearchParams(window.location.search);
    const val = sp.get(param);
    if (val) return val;
    const hash = window.location.hash || "";
    const qIdx = hash.indexOf("?");
    if (qIdx !== -1) {
      const hp = new URLSearchParams(hash.slice(qIdx));
      const hval = hp.get(param);
      if (hval) return hval;
    }
  } catch {}
  return "";
}

export default function Find({ go, initialQuery, initialCategory }: FindProps) {
  const { t, lang, label } = useApp();
  const [q, setQ] = useState(() => initialQuery ?? getInitialParam("q"));
  const [category, setCategory] = useState(() => initialCategory ?? getInitialParam("category"));
  const [state, setState] = useState(() => getInitialParam("state"));
  const [catalogMode, setCatalogMode] = useState<"curated" | "full">(() =>
    DEMO_ENABLED && !(initialQuery ?? getInitialParam("q")) ? "curated" : "curated"
  );
  const [meta, setMeta] = useState<Awaited<ReturnType<typeof api.meta>> | null>(null);
  const [items, setItems] = useState<Scheme[]>([]);
  const [total, setTotal] = useState(0);
  const [open, setOpen] = useState("");
  const [marks, setMarks] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [speakingId, setSpeakingId] = useState("");
  const listRef = useRef<HTMLElement>(null);
  const reqIdRef = useRef(0);

  // Stop voice audio when unmounting
  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleSpeak = (s: Scheme) => {
    if (speakingId === s.scheme_id) {
      stopSpeaking();
      setSpeakingId("");
      return;
    }
    stopSpeaking();
    setSpeakingId(s.scheme_id);
    const textToSpeak = `${s.name}. ${s.benefit || ""}. ${
      s.eligibility_rules && s.eligibility_rules.length > 0
        ? t("audio.eligibilityPrefix") + s.eligibility_rules.slice(0, 3).join(". ")
        : ""
    }`;
    speak(textToSpeak, lang)
      .catch(() => undefined)
      .finally(() => setSpeakingId(""));
  };

  const handleStopSpeak = () => {
    stopSpeaking();
    setSpeakingId("");
  };

  // Sync prop changes if passed from parent
  useEffect(() => {
    if (initialQuery !== undefined) {
      setQ(initialQuery);
    }
  }, [initialQuery]);

  useEffect(() => {
    if (initialCategory !== undefined) {
      setCategory(initialCategory);
    }
  }, [initialCategory]);

  useEffect(() => {
    api.meta().then(setMeta).catch(() => undefined);
    api.bookmarks().then(setMarks).catch(() => undefined);
  }, [retryCount]);

  useEffect(() => {
    const curReqId = ++reqIdRef.current;
    setLoading(true);
    setError("");
    const delay = q.trim() ? 250 : 0;
    const id = setTimeout(async () => {
      try {
        if (catalogMode === "curated") {
          const curated: Scheme[] = getAllLocalizedSchemes(lang, t).map((sc) => ({
            scheme_id: sc.scheme_id,
            name: sc.name,
            category: sc.category,
            level: sc.level,
            state: sc.state || "",
            benefit: sc.benefit,
            eligibility_rules: sc.eligibility,
            documents_required: sc.documents,
            how_to_apply: sc.applySteps.join(" → "),
            source_url: sc.source_url || "",
            verification: sc.verification_status,
            verification_status: sc.verification_status,
            last_verified: sc.last_checked,
          }));
          const ranked = filterAndRankSchemes(curated, { q: q.trim(), category, state, lang, limit: 60 });
          if (curReqId === reqIdRef.current) {
            setItems(ranked.items);
            setTotal(ranked.total);
            setLoading(false);
          }
          return;
        }

        const r = await api.schemes({ q: q.trim(), category, state, lang, limit: "60" });
        if (curReqId === reqIdRef.current) {
          setItems(r.items || []);
          setTotal(r.total ?? (r.items ? r.items.length : 0));
          setLoading(false);
        }
      } catch (e: unknown) {
        if (curReqId === reqIdRef.current) {
          setError(e instanceof Error ? e.message : String(e));
          setLoading(false);
        }
      }
    }, delay);

    return () => clearTimeout(id);
  }, [q, category, state, lang, retryCount, catalogMode, t]);

  const toggle = async (id: string) => {
    const r = await api.toggleBookmark(id);
    setMarks((m) => (r.bookmarked ? [...m, id] : m.filter((x) => x !== id)));
  };

  return (
    <section ref={listRef} aria-label={t("find")}>
      <label htmlFor="scheme-search" className="sr-only">{t("searchPlaceholder")}</label>
      <input
        id="scheme-search"
        className="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t("searchPlaceholder")}
        aria-label={t("searchPlaceholder")}
        autoComplete="off"
      />

      {/* Village & Rural Popular Topics */}
      <div className="village-chips" role="group" aria-label={t("allCategories")}>
        {VILLAGE_TOPICS.map((topic) => {
          const isSelected = q.toLowerCase() === topic.query.toLowerCase();
          const displayLabel = t(topic.key);
          return (
            <button
              key={topic.query}
              type="button"
              className={`village-chip ${isSelected ? "active" : ""}`}
              onClick={() => {
                if (isSelected) {
                  setQ("");
                } else {
                  setQ(topic.query);
                }
              }}
            >
              {displayLabel}
            </button>
          );
        })}
      </div>

      <div className="filters" role="group" aria-label="Filter schemes">
        <label htmlFor="cat-filter" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden" }}>{t("category")}</label>
        <select id="cat-filter" value={category} onChange={(e) => setCategory(e.target.value)} aria-label={t("category")}>
          <option value="">{t("allCategories")}</option>
          {meta && Object.entries(meta.categories).map(([k, n]) => (
            <option key={k} value={k}>{label("category", k)} ({n})</option>
          ))}
        </select>
        <label htmlFor="state-filter" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden" }}>{t("state")}</label>
        <select id="state-filter" value={state} onChange={(e) => setState(e.target.value)} aria-label={t("state")}>
          <option value="">{t("allStates")}</option>
          {meta && Object.keys(meta.states).filter((s) => s !== "central").map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div
        role="status"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "8px",
          padding: "8px 12px",
          marginBottom: "10px",
          borderRadius: "10px",
          background: catalogMode === "curated" ? "#eff6ff" : "#fffbeb",
          border: `1px solid ${catalogMode === "curated" ? "#bfdbfe" : "#fde68a"}`,
          color: catalogMode === "curated" ? "#1e3a8a" : "#92400e",
          fontSize: "0.85rem",
          fontWeight: 600,
        }}
      >
        <span>
          {catalogMode === "curated"
            ? `🛡️ ${t("demo.curatedBanner").replace("{count}", String(DEMO_CURATED_COUNT))}`
            : `⚠️ ${t("demo.fullBanner").replace("{count}", String(meta?.total ?? total))}`}
        </span>
        <button
          type="button"
          className="link"
          onClick={() => setCatalogMode((m) => (m === "curated" ? "full" : "curated"))}
        >
          {catalogMode === "curated" ? t("demo.switchToFull") : t("demo.switchToCurated")} →
        </button>
      </div>

      <p className="muted small" aria-live="polite">
        {!loading && `${total} ${t("results")}`}
      </p>

      {loading && <LoadingCards count={4} />}
      {error && (
        <ErrorBanner
          message={error.startsWith("Failed to load") ? error : `Failed to load schemes: ${error}`}
          onRetry={() => { setError(""); setRetryCount((c) => c + 1); }}
        />
      )}

      {!loading && !error && items.length === 0 && (
        <EmptyState
          icon="🔍"
          title={t("status.noSchemesFound")}
          body={
            q
              ? `No schemes found for "${q}". Try simple keywords, or clear filters.`
              : "No schemes match the current filters."
          }
          action={<button className="link" onClick={() => { setQ(""); setCategory(""); setState(""); }}>{t("status.clearFilters")}</button>}
        />
      )}

      {!loading && items.map((s) => {
        const cardTrust = assessSchemeTrust({
          verification: s.verification,
          verification_status: s.verification_status,
          source_url: s.source_url,
          last_verified: s.last_verified,
          has_eligibility: Boolean(s.eligibility_rules?.length),
          has_benefit: Boolean(s.benefit),
        });
        return (
        <div className="card" key={s.scheme_id}>
          <div className="row">
            <b
              onClick={() => setOpen(open === s.scheme_id ? "" : s.scheme_id)}
              className="pointer"
              role="button"
              tabIndex={0}
              aria-expanded={open === s.scheme_id}
              onKeyDown={(e) => e.key === "Enter" && setOpen(open === s.scheme_id ? "" : s.scheme_id)}
            >
              {s.name}
            </b>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <span className={`badge ${cardTrust.status}`}>{t(cardTrust.labelKey)}</span>
              <button
                type="button"
                className={`voice-btn ${speakingId === s.scheme_id ? "active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  speakingId === s.scheme_id ? handleStopSpeak() : handleSpeak(s);
                }}
                aria-label={speakingId === s.scheme_id ? t("audio.stop") : `${t("audio.listen")} ${s.name}`}
                title={speakingId === s.scheme_id ? t("audio.stop") : t("audio.listen")}
              >
                {speakingId === s.scheme_id ? "⏹️" : "🔊"} {t("audio.listen")}
              </button>
              <button
                className="link"
                onClick={() => toggle(s.scheme_id)}
                aria-label={marks.includes(s.scheme_id) ? `Remove bookmark for ${s.name}` : `Bookmark ${s.name}`}
              >
                {marks.includes(s.scheme_id) ? `★ ${t("saved")}` : `☆ ${t("bookmark")}`}
              </button>
            </div>
          </div>
          <p className="muted small">
            {label("category", s.category)}{s.state ? ` · ${s.state}` : " · India"}
            {cardTrust.domain ? ` · ${cardTrust.domain}` : ""}
            {cardTrust.lastChecked !== "—" ? ` · ${t("trustLabel.lastChecked")}: ${cardTrust.lastChecked}` : ""}
          </p>
          {cardTrust.warningReason && (
            <p className="warn small">⚠️ {t("trustLabel.nonGovWarning")}</p>
          )}
          {s.benefit
            ? <p>{s.benefit.slice(0, 160)}{s.benefit.length > 160 ? "…" : ""}</p>
            : <p className="warn small">{t("status.pendingVerification")}</p>}
          {open === s.scheme_id && (
            <SchemeDetail
              s={s}
              go={go}
              speakingId={speakingId}
              onSpeak={handleSpeak}
              onStopSpeak={handleStopSpeak}
            />
          )}
        </div>
        );
      })}
    </section>
  );
}
