// Sahayak homepage with live voice/text search over all government schemes
import { useEffect, useRef, useState, useMemo } from "react";
import {
  Mic, Search, Home, CheckCircle, HelpCircle, Headphones, ArrowRight, X, Send, Star,
  Shield, Lock, Zap, Heart, Tractor, Venus, Users, GraduationCap,
} from "lucide-react";
import "./sahayak-home.css";
import { useApp } from "../lib/state";
import { api } from "../lib/api";
import { SPEECH_TAG, SupportedLanguage } from "../lib/i18n";
import { assessSchemeTrust } from "../lib/contracts";
import { DEMO_CURATED_COUNT, getFeaturedSchemes, getAllLocalizedSchemes } from "../lib/schemesData";
import { filterAndRankSchemes } from "../lib/schemeSearch";

type Props = {
  onApply: (schemeId?: string) => void;
  onFind: (query?: string) => void;
  onCheck: () => void;
  onSupport: () => void;
};

interface SchemeItem {
  scheme_id: string;
  name: string;
  benefit: string;
  category?: string;
  level?: string;
  state?: string;
  department?: string;
  eligibility_rules?: string[];
  documents_required?: string[];
  source_url?: string;
  verification_status?: string;
  verification?: string;
  last_checked?: string;
  last_verified?: string;
}

interface SpeechRecognitionEventLike {
  results: { 0: { 0: { transcript: string } } };
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  start: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

type SpeechWindow = Window & {
  SpeechRecognition?: SpeechRecognitionCtor;
  webkitSpeechRecognition?: SpeechRecognitionCtor;
};

interface ChatMessage {
  u: boolean;
  s: string;
  schemes?: SchemeItem[];
  searching?: boolean;
}

const TILES = [
  { img: "cat-farmer", Icon: Tractor, catKey: "farmer", queryKey: { ta: "விவசாயி", en: "farmer", hi: "किसान" } },
  { img: "cat-women", Icon: Venus, catKey: "women", queryKey: { ta: "மகளிர்", en: "women", hi: "महिला" } },
  { img: "cat-seniors", Icon: Users, catKey: "seniors", queryKey: { ta: "முதியோர்", en: "senior", hi: "वृद्ध" } },
  { img: "cat-students", Icon: GraduationCap, catKey: "students", queryKey: { ta: "மாணவர்", en: "student", hi: "छात्र" } },
];

export default function SahayakHome({ onApply, onFind, onCheck, onSupport }: Props) {
  const { lang, setLang, t } = useApp();
  const [q, setQ] = useState("");
  const [hq, setHq] = useState("");
  const [listening, setListening] = useState(false);
  const [chat, setChat] = useState(() => window.matchMedia("(min-width:1200px)").matches);
  const [msgs, setMsgs] = useState<ChatMessage[]>([]);
  const [cin, setCin] = useState("");
  const [searchHeader, setSearchHeader] = useState<string>("");
  const [customSchemes, setCustomSchemes] = useState<SchemeItem[] | null>(null);
  const end = useRef<HTMLDivElement>(null);

  // Featured schemes derived dynamically from the active locale
  const defaultFeatured = useMemo(() => getFeaturedSchemes(lang, t), [lang, t]);
  const liveSchemes = customSchemes ?? defaultFeatured;

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [msgs, chat]);

  useEffect(() => {
    setCustomSchemes(null);
    setSearchHeader("");
  }, [lang]);

  const replaceSearchingMsg = (nextMsg: ChatMessage) => {
    setMsgs((m) => [...m.filter((msg) => !msg.searching), nextMsg]);
  };

  const announceMatchCount = (count: number) => {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const voiceText = t("chat.voiceReply").replace("{count}", String(count));
      const utter = new SpeechSynthesisUtterance(voiceText);
      utter.lang = SPEECH_TAG[lang] || "en-IN";
      window.speechSynthesis.speak(utter);
    } catch { /* TTS not critical */ }
  };

  // Direct Scheme Search and Eligibility Logic
  const ask = async (rawQuery: string) => {
    const query = rawQuery.trim();
    if (!query) return;

    setChat(true);
    setMsgs((m) => [
      ...m,
      { u: true, s: query },
      { u: false, s: t("chat.searching"), searching: true },
    ]);

    try {
      const ql = query.toLowerCase();
      const localizedAll = getAllLocalizedSchemes(lang, t);
      const localMatches = localizedAll.filter((sc) =>
        sc.name.toLowerCase().includes(ql) ||
        sc.benefit.toLowerCase().includes(ql) ||
        sc.shortDescription.toLowerCase().includes(ql) ||
        (sc.eligibility_rules || []).some((r) => r.toLowerCase().includes(ql))
      );

      // Query api.schemes (uses backend when available, otherwise bundled /schemes.json + filterAndRankSchemes)
      const apiRes = await api.schemes({ q: query, lang, limit: "8" }).catch(() => ({ total: 0, items: [] }));
      const seen = new Set<string>();
      const schemes: SchemeItem[] = [];

      // Prioritize localized curated matches first, then ranked registry matches
      for (const sc of [...localMatches, ...(apiRes.items || [])]) {
        if (!seen.has(sc.scheme_id)) {
          seen.add(sc.scheme_id);
          schemes.push(sc);
        }
        if (schemes.length >= 8) break;
      }

      // If still empty, run filterAndRankSchemes directly over localized registry
      if (schemes.length === 0) {
        const rankedLocal = filterAndRankSchemes(localizedAll, { q: query, lang, limit: 8 });
        schemes.push(...rankedLocal.items);
      }

      if (schemes.length === 0) {
        replaceSearchingMsg({ u: false, s: t("chat.noMatch") });
        return;
      }

      const replyText = t("chat.replyMatch")
        .replace("{count}", String(schemes.length))
        .replace("{query}", query);

      replaceSearchingMsg({ u: false, s: replyText, schemes });
      setCustomSchemes(schemes);
      setSearchHeader(
        t("chat.searchTitle")
          .replace("{count}", String(schemes.length))
          .replace("{query}", query)
      );
      announceMatchCount(schemes.length);
    } catch {
      replaceSearchingMsg({ u: false, s: t("audio.networkError") });
    }
  };

  // Voice Speech Recognition
  const speak = () => {
    const w = window as SpeechWindow;
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) {
      alert(t("audio.notSupported"));
      setChat(true);
      return;
    }
    const r = new SR();
    r.lang = SPEECH_TAG[lang] || "en-IN";
    r.interimResults = false;
    r.onstart = () => setListening(true);
    r.onend = () => setListening(false);
    r.onerror = () => setListening(false);
    r.onresult = (e) => {
      const s = e.results[0][0].transcript;
      setQ(s);
      ask(s);
    };
    r.start();
  };

  return (
    <div className="sh" data-lang={lang}>
      <header className="sh-top">
        <div className="sh-bar">
          <a className="sh-brand" href="#sahayak" aria-label={t("nav.brandName")}>
            <img src="/images/logo-emblem.webp" alt="SchemeLocal Logo" />
            <span>
              <b>{t("nav.brandName")}</b>
              <small>{t("nav.brandSubtitle")}</small>
            </span>
          </a>
          <form
            className="sh-hs"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              if (hq.trim()) ask(hq);
              else onFind();
            }}
          >
            <Search size={20} aria-hidden />
            <input
              value={hq}
              onChange={(e) => setHq(e.target.value)}
              placeholder={t("hero.searchPlaceholder")}
              aria-label={t("hero.searchPlaceholder")}
            />
          </form>
          <nav className="sh-nav" aria-label="Main">
            <button onClick={() => onFind(hq.trim() || undefined)}>
              <Home size={22} aria-hidden />
              <span>{t("nav.find")}</span>
            </button>
            <button onClick={onCheck}>
              <CheckCircle size={22} color="#15803d" aria-hidden />
              <span>{t("nav.check")}</span>
            </button>
            <button onClick={onSupport}>
              <HelpCircle size={22} aria-hidden />
              <span>{t("nav.talk")}</span>
            </button>
          </nav>
          <div className="sh-lang" role="group" aria-label={t("nav.brandSubtitle")}>
            {(["ta", "en", "hi"] as SupportedLanguage[]).map((l) => (
              <button
                key={l}
                lang={l}
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
              >
                {l === "ta" ? "தமிழ்" : l === "en" ? "ENG" : "हिन्दी"}
              </button>
            ))}
          </div>
          <button className="sh-sup" onClick={onSupport}>
            <Headphones size={20} aria-hidden />
            <span>{t("nav.support")}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="sh-hero">
          <div className="sh-hero-in">
            <div className="sh-photo" aria-hidden />
            <div className="sh-hero-txt">
              <h1 lang={lang}>{t("hero.h1")}</h1>
              <p className="en">{t("hero.h2")}</p>
              <div className="sh-row">
                <button
                  className={`sh-mic ${listening ? "on" : ""}`}
                  onClick={speak}
                  aria-label={t("hero.mic")}
                >
                  <Mic size={44} aria-hidden />
                  <span>{listening ? t("hero.listening") : t("hero.mic")}</span>
                </button>
                <form
                  className="sh-q"
                  role="search"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (q.trim()) {
                      ask(q);
                      setQ("");
                    }
                  }}
                >
                  <Search className="s" size={22} aria-hidden />
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder={t("hero.placeholder")}
                    aria-label={t("hero.placeholder")}
                  />
                  <button type="submit" aria-label="Search">
                    <ArrowRight size={22} aria-hidden />
                  </button>
                </form>
              </div>
              {/* Three clear primary actions: Find, Check, Prepare */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "14px" }}>
                <button
                  type="button"
                  onClick={() => onFind()}
                  style={{ padding: "8px 16px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.4)", background: "#ffffff", color: "#0f172a", fontWeight: 700, cursor: "pointer" }}
                >
                  🔎 {t("action.find")}
                </button>
                <button
                  type="button"
                  onClick={onCheck}
                  style={{ padding: "8px 16px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.4)", background: "#15803d", color: "#ffffff", fontWeight: 700, cursor: "pointer" }}
                >
                  ✅ {t("action.check")}
                </button>
                <button
                  type="button"
                  onClick={() => onApply()}
                  style={{ padding: "8px 16px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.4)", background: "#ea580c", color: "#ffffff", fontWeight: 700, cursor: "pointer" }}
                >
                  📝 {t("action.prepare")}
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="sh-w">
          {/* Curated Demo Banner */}
          <div
            role="status"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "8px",
              padding: "10px 14px",
              marginBottom: "14px",
              borderRadius: "12px",
              background: "#eff6ff",
              border: "1px solid #bfdbfe",
              color: "#1e3a8a",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            <span>🛡️ {t("demo.curatedBanner").replace("{count}", String(DEMO_CURATED_COUNT))}</span>
            <button
              type="button"
              onClick={() => onFind()}
              style={{ background: "none", border: "none", color: "#1d4ed8", textDecoration: "underline", fontWeight: 700, cursor: "pointer" }}
            >
              {t("demo.switchToFull")} →
            </button>
          </div>

          {/* Category Quick Filter Tiles */}
          <div className="sh-tiles">
            {TILES.map(({ img, Icon, catKey, queryKey }) => (
              <button
                key={img}
                className="sh-tile"
                style={{ backgroundImage: `url(/images/${img}.webp)` }}
                onClick={() => ask(queryKey[lang] || queryKey.en)}
              >
                <Icon className="ic" aria-hidden />
                <span className="t">
                  <b lang={lang}>{t(`category.${catKey}`)}</b>
                  <span>{t(`categorySub.${catKey}`)}</span>
                </span>
                <span className="go" aria-hidden>
                  <ArrowRight size={18} />
                </span>
              </button>
            ))}
          </div>

          {/* Featured / Live Search Results Header */}
          <div className="sh-fh">
            <Star size={30} color="#ea580c" fill="#ea580c" aria-hidden />
            <h2 lang={lang}>
              {searchHeader || t("featured.title")}
              <small>{searchHeader ? "" : t("featured.subtitle")}</small>
            </h2>
            <i />
            {searchHeader ? (
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button
                  className="sh-va"
                  onClick={() => onFind(hq.trim() || q.trim() || undefined)}
                >
                  {t("featured.viewAllInFind")}
                  <ArrowRight size={18} aria-hidden />
                </button>
                <button
                  className="sh-va"
                  onClick={() => {
                    setCustomSchemes(null);
                    setSearchHeader("");
                  }}
                >
                  {t("featured.showFeatured")}
                </button>
              </div>
            ) : (
              <button className="sh-va" onClick={() => onFind()}>
                {t("featured.viewAll")}
                <ArrowRight size={18} aria-hidden />
              </button>
            )}
          </div>

          {/* Scheme Cards Grid */}
          <div className="sh-cards">
            {liveSchemes.map((s) => {
              const trust = assessSchemeTrust({
                verification: s.verification,
                verification_status: s.verification_status,
                source_url: s.source_url,
                last_checked: s.last_checked,
                last_verified: s.last_verified,
                has_eligibility: Boolean(s.eligibility_rules?.length),
                has_benefit: Boolean(s.benefit),
              });
              const trustColor =
                trust.labelKey === "trustLabel.verified"
                  ? { bg: "#dcfce7", fg: "#166534", border: "#86efac" }
                  : trust.labelKey === "trustLabel.needsReview"
                    ? { bg: "#fef3c7", fg: "#92400e", border: "#fcd34d" }
                    : { bg: "#fee2e2", fg: "#991b1b", border: "#fca5a5" };

              return (
              <article className="sh-card" key={s.scheme_id || s.name}>
                <div className="sh-ch">
                  <img
                    src={`/images/${s.level === "state" ? "seal-tn" : "seal-india"}.webp`}
                    alt=""
                  />
                  <h3 lang={lang}>{s.name}</h3>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center" }}>
                  <span className={`sh-bd ${s.level || "central"}`}>
                    {s.level === "state" ? t("badges.state") : t("badges.central")}
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      padding: "3px 8px",
                      borderRadius: "999px",
                      background: trustColor.bg,
                      color: trustColor.fg,
                      border: `1px solid ${trustColor.border}`,
                    }}
                  >
                    {t(trust.labelKey)}
                  </span>
                </div>
                <p className="sh-amt" lang={lang}>
                  {s.benefit}
                </p>
                <ul>
                  {(s.eligibility_rules || s.documents_required || []).slice(0, 3).map((x) => (
                    <li key={x}>
                      <CheckCircle size={22} aria-hidden />
                      <span lang={lang}>{x}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ fontSize: "12px", color: "#475569", marginBottom: "10px", display: "grid", gap: "4px" }}>
                  <div>
                    {s.source_url ? (
                      <a href={s.source_url} target="_blank" rel="noreferrer" style={{ color: "#1d4ed8", fontWeight: 600 }}>
                        🌐 {trust.domain || s.source_url} ↗
                      </a>
                    ) : (
                      <span>⚠️ {t("trustLabel.nonGovWarning")}</span>
                    )}
                    {trust.lastChecked !== "—" && (
                      <span> · {t("trustLabel.lastChecked")}: {trust.lastChecked}</span>
                    )}
                  </div>
                  {trust.warningReason === "non_gov_source" && (
                    <div style={{ color: "#92400e", fontWeight: 600 }}>⚠️ {t("trustLabel.nonGovWarning")}</div>
                  )}
                  <div style={{ fontSize: "11px", color: "#64748b" }}>{t("trustLabel.notApproval")}</div>
                </div>
                <button
                  className="sh-apply"
                  onClick={() => onApply(s.scheme_id)}
                  lang={lang}
                >
                  {t("nav.apply")}
                  <ArrowRight size={20} aria-hidden />
                </button>
              </article>
              );
            })}
          </div>

          <div className="sh-trust">
            {[Shield, Lock, Zap, Heart].map((Ic, i) => {
              const trustKeys = ["trust.trusted", "trust.data", "trust.fast", "trust.citizens"];
              return (
                <div key={i}>
                  <Ic
                    size={26}
                    color={["#15803d", "#0b2f8f", "#ea580c", "#dc2626"][i]}
                    fill={i === 0 || i === 3 ? "currentColor" : "none"}
                    aria-hidden
                  />
                  <span lang={lang}>{t(trustKeys[i])}</span>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <footer className="sh-foot">
        <p lang={lang}>{t("disclaimer")}</p>
        <p className="mt-1 font-semibold" lang={lang}>{t("footer.copyright")}</p>
      </footer>

      {/* Floating SchemeLocal AI Assistant Window */}
      {chat && (
        <section className="sh-cw" aria-label="SchemeLocal AI">
          <div className="sh-cwh">
            <img src="/images/bot.webp" alt="SchemeLocal Assistant" />
            <div>
              <b>{t("chat.title")}</b>
              <small lang={lang}>{t("chat.subtitle")}</small>
            </div>
            <button onClick={() => setChat(false)} aria-label="Close">
              <X size={22} aria-hidden />
            </button>
          </div>
          <div className="sh-msgs" aria-live="polite">
            <p className="sh-m" lang={lang}>
              {t("chat.welcome")}
            </p>
            {msgs.map((m, i) => (
              <div key={i} className={`sh-m ${m.u ? "u" : ""}`}>
                <p style={{ margin: 0 }}>{m.s}</p>
                {/* Embedded Schemes Results inside Chat */}
                {m.schemes && m.schemes.length > 0 && (
                  <div className="sh-chat-schemes">
                    {m.schemes.map((sc) => (
                      <div key={sc.scheme_id} className="sh-chat-card">
                        <div className="sh-chat-card-title">{sc.name}</div>
                        <div className="sh-chat-card-benefit">{sc.benefit}</div>
                        {sc.documents_required && sc.documents_required.length > 0 && (
                          <div className="sh-chat-card-docs">
                            📄 {sc.documents_required.slice(0, 2).join(", ")}
                          </div>
                        )}
                        <button
                          className="sh-chat-apply-btn"
                          onClick={() => onApply(sc.scheme_id)}
                        >
                          {t("nav.apply")} →
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={end} />
          </div>

          <div className="sh-chips">
            {["chat.chipFarmer", "chat.chipWomen", "chat.chipStudent", "chat.chipSenior"].map((chipKey) => {
              const chipText = t(chipKey);
              return (
                <button
                  key={chipKey}
                  lang={lang}
                  onClick={() => ask(chipText)}
                >
                  <Search size={16} aria-hidden />
                  {chipText}
                </button>
              );
            })}
          </div>

          <form
            className="sh-cin"
            onSubmit={(e) => {
              e.preventDefault();
              if (cin.trim()) {
                ask(cin);
                setCin("");
              }
            }}
          >
            <input
              value={cin}
              onChange={(e) => setCin(e.target.value)}
              placeholder={t("chat.placeholder")}
              aria-label={t("chat.placeholder")}
            />
            <button type="submit" aria-label="Send">
              <Send size={18} aria-hidden />
            </button>
          </form>
        </section>
      )}

      {!chat && (
        <button
          className="sh-fab cb"
          onClick={() => setChat(true)}
          aria-label={t("chat.title")}
        >
          <Headphones size={26} aria-hidden />
        </button>
      )}
      <button className="sh-fab" onClick={speak} aria-label={t("hero.mic")}>
        <Mic size={28} aria-hidden />
      </button>
    </div>
  );
}
