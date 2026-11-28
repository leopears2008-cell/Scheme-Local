import { useApp } from "../lib/state";

/** Shown to guests on features that need a real account. Says plainly what is and is not possible. */
export default function GuestLimit({ feature }: { feature: string }) {
  const { t } = useApp();
  const heading = t("guest.needsAccount").replace("{feature}", feature);
  const body = t("guest.body").replace("{feature}", feature);

  return (
    <section className="card" role="region" aria-label={heading}>
      <h3>{heading}</h3>
      <p className="small">{body}</p>
      <p className="small muted">{t("guest.sessionEnd")}</p>
    </section>
  );
}
