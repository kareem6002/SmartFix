import { useEffect, useState } from "react";
import { api } from "../api";
import { Avatar } from "../AvatarComponent";
import { Keys, useI18n } from "../i18n";
import { RequestPhotos } from "../RequestPhotos";
import { badgeFor } from "./Customer";
const NEXT: Record<string, [string, Keys][]> = {
  pending: [
    ["rejected", "act.reject"],
    ["accepted", "act.accept"],
  ],
  accepted: [["in_progress", "act.start"]],
  in_progress: [["completed", "act.complete"]],
};
export function TechDashboard() {
  const { t, tc, ts, date, years } = useI18n();
  const [items, setItems] = useState<any[]>([]);
  const [me, setMe] = useState<any>(null);
  const load = () => api("/requests").then(setItems);
  useEffect(() => {
    load();
    api("/me")
      .then(setMe)
      .catch(() => {});
  }, []);
  const move = async (id: string, status: string) => {
    await api(`/requests/${id}/status`, "PATCH", { status });
    load();
  };
  const done = items.filter((r) => r.status === "completed").length,
    open = items.filter((r) =>
      ["pending", "accepted", "in_progress"].includes(r.status),
    ).length;
  const upcoming = items
    .filter((r) => ["pending", "accepted", "in_progress"].includes(r.status))
    .sort((a, b) => +new Date(a.scheduledAt) - +new Date(b.scheduledAt))
    .slice(0, 4);
  const time = (d: string) =>
    new Date(d).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  return (
    <>
      <div className="rw" style={{ alignItems: "flex-end" }}>
        <div>
          <div className="eb">{t("tech.eyebrow")}</div>
          <h1>{t("tech.headline")}</h1>
        </div>
        <span className="mu">{t("tech.headSub")}</span>
      </div>
      {me && (
        <section className="dk banner">
          <div className="banner-who">
            <Avatar role="technician" name={me.name} size={72} />
            <div>
              <span style={{ fontSize: 24, fontWeight: 500 }}>{me.name}</span>
              <div className="mu">
                {me.category ? tc(me.category) : t("role.technician")}
              </div>
              <div className="mu">
                {years(me.experienceYears ?? 0)}
                {me.address ? ` · ${me.address}` : ""}
              </div>
            </div>
          </div>
        </section>
      )}
      <div className="g stat-grid">
        <div className="card">
          <span className="mu">{t("tech.statJobs")}</span>
          <div className="big">{items.length}</div>
        </div>
        <div className="card">
          <span className="mu">{t("tech.statOpen")}</span>
          <div className="big">{open}</div>
        </div>
        <div className="card">
          <span className="mu">{t("tech.statDone")}</span>
          <div className="big">{done}</div>
        </div>
        <div className="card">
          <span className="mu">{t("tech.statRating")}</span>
          <div className="big">
            {me?.rating ? me.rating.toFixed(1) : t("tech.new")}{" "}
            {me?.rating ? "★" : ""}
          </div>
          <div className="mu">
            {t("profile.reviews", { n: me?.reviewCount || 0 })}
          </div>
        </div>
      </div>
      <section className="sec two">
        <div className="m">
          <h2 className="h2">{t("tech.queue")}</h2>
          <div className="mu">{t("tech.queueSub")}</div>
          {items.map((r) => (
            <div key={r._id} className="card req-card">
              <div className="rw">
                <span className="mu">
                  #{String(r._id).slice(-5).toUpperCase()} &nbsp;|&nbsp;{" "}
                  <b className="ink">{tc(r.category)}</b>
                  {r.urgent && (
                    <>
                      {" "}
                      &nbsp;<span className="bd cx">{t("jobs.urgent")}</span>
                    </>
                  )}
                </span>
                <span className={`bd ${badgeFor[r.status] || "cf"}`}>
                  {ts(r.status)}
                </span>
              </div>
              <h3 className="req-title">{r.description}</h3>
              <div className="mu">{r.customer?.name}</div>
              <div className="mu">{date(r.scheduledAt)}</div>
              {r.photoCount > 0 && (
                <div style={{ marginTop: 10 }}>
                  <RequestPhotos id={r._id} count={r.photoCount} />
                </div>
              )}
              {(NEXT[r.status] || []).length > 0 && (
                <div className="rw ln" style={{ justifyContent: "flex-end" }}>
                  {(NEXT[r.status] || []).map(([s, label]) => (
                    <button
                      key={s}
                      className={`btn ${s === "rejected" ? "o danger" : ""}`}
                      onClick={() => move(r._id, s)}
                    >
                      {t(label)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {!items.length && (
            <div className="card empty-card">
              <div className="mu">{t("jobs.none")}</div>
            </div>
          )}
        </div>
        <aside className="s">
          <div className="card">
            <h2 className="h2" style={{ fontSize: 18 }}>
              {t("tech.today")}
            </h2>
            {upcoming.map((r) => (
              <div className="ln" key={r._id}>
                <div className="rw">
                  <b style={{ fontSize: 18, fontWeight: 500 }}>
                    {time(r.scheduledAt)}
                  </b>
                  <span className={`bd ${badgeFor[r.status]}`}>
                    {ts(r.status)}
                  </span>
                </div>
                <b>{tc(r.category)}</b>
                <div className="mu">
                  {r.customer?.name} ·{" "}
                  {new Date(r.scheduledAt).toLocaleDateString()}
                </div>
              </div>
            ))}
            {!upcoming.length && (
              <div className="mu" style={{ marginTop: 10 }}>
                {t("tech.todayNone")}
              </div>
            )}
          </div>
          {me?.bio && (
            <div className="dk" style={{ marginTop: 16 }}>
              <h2 className="h2" style={{ fontSize: 18 }}>
                {t("reg.about")}
              </h2>
              <p className="mu">{me.bio}</p>
            </div>
          )}
        </aside>
      </section>
    </>
  );
}
