import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../auth";
import { Avatar } from "../AvatarComponent";
import { Keys, useI18n } from "../i18n";
import { RequestPhotos } from "../RequestPhotos";
import { AffChips } from "../AffChips";

const Stars = ({ n }: { n: number }) => (
  <span title={`${n.toFixed(1)}/5`} dir="ltr">
    {"★".repeat(Math.round(n))}
    {"☆".repeat(5 - Math.round(n))}
  </span>
);
export const ICONS: Record<string, string> = {};
const INTENTS: [string, string, string][] = [
  [
    "technician",
    "provider.intent.technician",
    "provider.intentDesc.technician",
  ],
  ["engineer", "provider.intent.engineer", "provider.intentDesc.engineer"],
  ["company", "provider.intent.company", "provider.intentDesc.company"],
];
const STEPS: [Keys, Keys][] = [
  ["step.1.t", "step.1.d"],
  ["step.2.t", "step.2.d"],
  ["step.3.t", "step.3.d"],
  ["step.4.t", "step.4.d"],
];

export const badgeFor: Record<string, string> = {
  pending: "ip",
  accepted: "cf",
  in_progress: "ip",
  completed: "cp",
  rejected: "cx",
  cancelled: "cx",
};
const stageOf = (s: string) =>
  s === "pending"
    ? 1
    : s === "accepted"
      ? 2
      : s === "in_progress"
        ? 3
        : s === "completed"
          ? 4
          : 0;
export const Progress = ({ status }: { status: string }) => {
  const { t } = useI18n();
  const n = stageOf(status);
  return (
    <div className="bar">
      {(
        [
          "stage.placed",
          "stage.assigned",
          "stage.progress",
          "stage.completed",
        ] as Keys[]
      ).map((k, i) => (
        <div key={k}>
          <i className={i < n ? "f" : ""} />
          {t(k)}
        </div>
      ))}
    </div>
  );
};

export function TechCard({ tech }: { tech: any }) {
  const { t, tc, years } = useI18n();
  return (
    <div className="card tech-card">
      <div className="rw">
        <Avatar role="technician" name={tech.name} size={56} />
        <AffChips aff={tech.affiliation} />
      </div>
      <div className="eb" style={{ marginTop: 14 }}>
        {tc(tech.category || "")}
      </div>
      <b style={{ fontSize: 16 }}>{tech.name}</b>
      <div className="mu">{years(tech.experienceYears ?? 0)}</div>
      <div className="mu">
        <span className="stars">
          <Stars n={tech.rating || 0} />
        </span>{" "}
        {tech.rating ? tech.rating.toFixed(1) : t("tech.new")} (
        {tech.reviewCount || 0})
      </div>
      {tech.bio && <p className="mu provider-bio">{tech.bio}</p>}
      <div className="rw ln">
        <Link className="btn o" to={`/professionals/technician/${tech._id}`}>
          {t("provider.explore")}
        </Link>
        <Link
          className="btn"
          to={`/new?category=${encodeURIComponent(tech.category)}&technician=${tech._id}`}
        >
          {t("tech.book")}
        </Link>
      </div>
    </div>
  );
}

export function RequestCard({ r, onChange }: { r: any; onChange: () => void }) {
  const { t, tc, ts, date } = useI18n();
  const [rv, setRv] = useState<{ rating: number; comment: string } | null>(
    null,
  );
  const role = r.providerRole || "technician";
  const target = r.provider || r.technician;
  const cancel = async () => {
    await api(`/requests/${r._id}/status`, "PATCH", { status: "cancelled" });
    onChange();
  };
  const review = async () => {
    await api("/reviews", "POST", {
      request: r._id,
      rating: rv!.rating,
      comment: rv!.comment,
    });
    setRv(null);
    onChange();
  };
  const label =
    role === "technician"
      ? tc(r.category)
      : t(`provider.requestLabel.${role}` as Keys);
  return (
    <div className="card req-card">
      <div className="rw">
        <span className="mu">
          #{String(r._id).slice(-5).toUpperCase()} &nbsp;|&nbsp;{" "}
          <b className="ink">{label}</b>
          {r.urgent && (
            <>
              {" "}
              &nbsp;<span className="bd cx">{t("new.emergency")}</span>
            </>
          )}
        </span>
        <span className={`bd ${badgeFor[r.status] || "cf"}`}>
          {ts(r.status)}
        </span>
      </div>
      <h3 className="req-title">{r.description}</h3>
      <div className="mu">
        {target?.name} · {date(r.scheduledAt)}
        {role !== "technician" && r.category
          ? ` · ${t(`provider.project.${r.category}` as Keys)}`
          : ""}
      </div>
      {r.photoCount > 0 && (
        <div style={{ marginTop: 10 }}>
          <RequestPhotos id={r._id} count={r.photoCount} />
        </div>
      )}
      <Progress status={r.status} />
      {(["pending", "accepted"].includes(r.status) ||
        (role === "technician" && r.status === "completed" && !r.reviewed)) && (
        <div className="rw ln" style={{ justifyContent: "flex-end" }}>
          {["pending", "accepted"].includes(r.status) && (
            <button className="btn o danger" onClick={cancel}>
              {t("my.cancel")}
            </button>
          )}
          {role === "technician" && r.status === "completed" && !r.reviewed && (
            <button
              className="btn"
              onClick={() => setRv({ rating: 5, comment: "" })}
            >
              {t("my.rate")}
            </button>
          )}
        </div>
      )}
      {rv && (
        <div className="review-box">
          <select
            className="form-select"
            value={rv.rating}
            onChange={(e) => setRv({ ...rv, rating: +e.target.value })}
          >
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
          <input
            className="form-control"
            placeholder={t("my.comment")}
            onChange={(e) => setRv({ ...rv, comment: e.target.value })}
          />
          <button className="btn" onClick={review}>
            {t("my.submit")}
          </button>
        </div>
      )}
    </div>
  );
}

export function Home() {
  const { user } = useAuth();
  const { t, tc } = useI18n();
  const [cats, setCats] = useState<any[]>([]);
  const [techs, setTechs] = useState<any[]>([]);
  const [reqs, setReqs] = useState<any[]>([]);
  const [cat, setCat] = useState("");
  const load = () =>
    api("/requests")
      .then(setReqs)
      .catch(() => {});
  useEffect(() => {
    api("/categories")
      .then(setCats)
      .catch(() => {});
    api("/technicians")
      .then(setTechs)
      .catch(() => {});
    load();
  }, []);
  const shown = techs.filter((x) => !cat || x.category === cat);
  return (
    <>
      <div className="rw">
        <span>
          {t("home.greeting", { name: user?.name.split(" ")[0] || "" })}
        </span>
      </div>
      <section className="dk hero-dk" style={{ marginTop: 20 }}>
        <div className="hero-copy">
          <div className="eb on-dk">{t("home.heroEyebrow")}</div>
          <h1>{t("home.heroTitle")}</h1>
          <p className="mu">{t("home.heroLead")}</p>
          <div className="hero-actions">
            <Link className="btn" to="/new">
              {t("home.start")}
            </Link>
            <Link className="btn o" to="/providers">
              {t("nav.providers")}
            </Link>
          </div>
        </div>
        <ol className="hero-panel">
          {STEPS.map(([a, b], n) => (
            <li key={a}>
              <b>
                {n + 1}. {t(a)}
              </b>
              <span>{t(b)}</span>
            </li>
          ))}
        </ol>
      </section>
      <section className="sec">
        <div className="rw">
          <h2 className="h2">{t("home.browseCats")}</h2>
          <span className="mu">{t("home.catHint")}</span>
        </div>
        <div className="g cat-grid">
          {cats.map((c) => (
            <button
              key={c._id}
              type="button"
              className={`card cat ${cat === c.name ? "on" : ""}`}
              aria-pressed={cat === c.name}
              onClick={() => setCat(cat === c.name ? "" : c.name)}
            >
              <b>{tc(c.name)}</b>
              <div className="mu">
                {techs.filter((x) => x.category === c.name).length}{" "}
                {t("role.technician")}
              </div>
            </button>
          ))}
        </div>
      </section>
      <section className="sec two">
        <div className="m">
          <div className="rw">
            <div>
              <h2 className="h2">{t("home.tracker")}</h2>
              <div className="mu">{t("home.trackerSub")}</div>
            </div>
            <Link className="btn" to="/new">
              {t("home.bookRepair")}
            </Link>
          </div>
          {reqs.slice(0, 3).map((r) => (
            <RequestCard key={r._id} r={r} onChange={load} />
          ))}
          {!reqs.length && (
            <div className="card empty-card">
              <div className="mu">{t("home.noRequests")}</div>
            </div>
          )}
          {reqs.length > 3 && (
            <Link className="btn o" style={{ marginTop: 14 }} to="/my">
              {t("home.viewAll")}
            </Link>
          )}
        </div>
        <aside className="s">
          <div className="dk">
            <h2 className="h2" style={{ fontSize: 24 }}>
              {t("guar.title")}
            </h2>
            {[1, 2, 3].map((n) => (
              <div className="ln" key={n}>
                <b>{t(`guar.${n}.t` as Keys)}</b>
                <div className="mu">{t(`guar.${n}.d` as Keys)}</div>
              </div>
            ))}
          </div>
          <div className="card" style={{ marginTop: 16 }}>
            <b style={{ fontSize: 16 }}>{t("provider.choose")}</b>
            {INTENTS.map(([role, label, desc]) => (
              <Link
                key={role}
                className="ln intent-row"
                to={`/providers?role=${role}`}
              >
                <b>{t(label as Keys)}</b>
                <div className="mu">{t(desc as Keys)}</div>
              </Link>
            ))}
          </div>
        </aside>
      </section>
      <section className="sec">
        <div className="rw">
          <div>
            <h2 className="h2">{t("catalog.title")}</h2>
            <div className="mu">{t("catalog.sub")}</div>
          </div>
          <select
            aria-label={t("reg.specialty")}
            className="inp auto"
            value={cat}
            onChange={(e) => setCat(e.target.value)}
          >
            <option value="">{t("catalog.all")}</option>
            {cats.map((c) => (
              <option key={c._id} value={c.name}>
                {tc(c.name)}
              </option>
            ))}
          </select>
        </div>
        <div className="g tech-grid">
          {shown.map((x) => (
            <TechCard key={x._id} tech={x} />
          ))}
        </div>
        {!shown.length && <p className="mu">{t("techs.none")}</p>}
      </section>
    </>
  );
}

export function Technicians() {
  const { t, tc } = useI18n();
  const [cats, setCats] = useState<any[]>([]);
  const [list, setList] = useState<any[]>([]);
  const [cat, setCat] = useState(
    new URLSearchParams(location.search).get("category") || "",
  );
  useEffect(() => {
    api("/categories").then(setCats);
  }, []);
  useEffect(() => {
    api(
      "/technicians" + (cat ? `?category=${encodeURIComponent(cat)}` : ""),
    ).then(setList);
  }, [cat]);
  return (
    <>
      <div className="rw page-head">
        <div>
          <h1 className="h2">{t("techs.title")}</h1>
          <div className="mu">{t("provider.listLead.technician")}</div>
        </div>
        <Link className="btn o" to="/providers">
          {t("provider.allTypes")}
        </Link>
      </div>
      <div className="chips">
        <button
          className={`chip ${!cat ? "on" : ""}`}
          onClick={() => setCat("")}
        >
          {t("techs.all")}
        </button>
        {cats.map((c) => (
          <button
            key={c._id}
            className={`chip ${cat === c.name ? "on" : ""}`}
            onClick={() => setCat(c.name)}
          >
            {tc(c.name)}
          </button>
        ))}
      </div>
      <div className="g tech-grid">
        {list.map((x) => (
          <TechCard key={x._id} tech={x} />
        ))}
      </div>
      {!list.length && <p className="mu">{t("techs.none")}</p>}
    </>
  );
}

export function MyRequests() {
  const { t } = useI18n();
  const [items, setItems] = useState<any[]>([]);
  const load = () => api("/requests").then(setItems);
  useEffect(() => {
    load();
  }, []);
  return (
    <>
      <div className="rw page-head">
        <h1 className="h2">{t("my.title")}</h1>
        <Link className="btn" to="/new">
          {t("home.bookRepair")}
        </Link>
      </div>
      {items.map((r) => (
        <RequestCard key={r._id} r={r} onChange={load} />
      ))}
      {!items.length && <p className="mu">{t("my.none")}</p>}
    </>
  );
}
