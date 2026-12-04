import { Link } from "react-router-dom";
import { Role } from "../auth";
import { Keys, useI18n } from "../i18n";

const JOIN_ROLES: Role[] = ["customer", "technician", "engineer", "company"];

export function Lobby() {
  const { t } = useI18n();
  return (
    <div className="landing-page">
      <section className="dk hero-dk">
        <div className="hero-copy">
          <div className="eb on-dk">{t("landing.eyebrow")}</div>
          <h1>{t("landing.title")}</h1>
          <p className="mu">{t("landing.lead")}</p>
          <div className="hero-actions">
            <Link className="btn" to="/login/customer">
              {t("role.customer")}
            </Link>
            <Link className="btn o" to="/login/technician">
              {t("role.technician")}
            </Link>
          </div>
        </div>
        <ol className="hero-panel">
          {[1, 2, 3, 4].map((n) => (
            <li key={n}>
              <b>
                {n}. {t(`step.${n}.t` as Keys)}
              </b>
              <span>{t(`step.${n}.d` as Keys)}</span>
            </li>
          ))}
        </ol>
      </section>
      <section className="sec">
        <div className="rw">
          <div>
            <h2 className="h2">{t("landing.join")}</h2>
            <div className="mu">{t("landing.joinHint")}</div>
          </div>
          <Link className="mu" to="/login/admin">
            {t("lobby.admin")}
          </Link>
        </div>
        <div className="g join-grid">
          {JOIN_ROLES.map((r) => (
            <Link key={r} className="card join-card" to={`/login/${r}`}>
              <div className="eb">{t(`role.${r}` as Keys)}</div>
              <p className="mu">{t(`role.${r}.blurb` as Keys)}</p>
              <span className="btn o">
                {t("lobby.choose")} <span className="arr">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="sec two">
        <div className="s dk">
          <h2 className="h2">{t("guar.title")}</h2>
          {[1, 2, 3].map((n) => (
            <div className="ln" key={n}>
              <b>{t(`guar.${n}.t` as Keys)}</b>
              <div className="mu">{t(`guar.${n}.d` as Keys)}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
