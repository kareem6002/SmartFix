import { useEffect, useState } from "react";
import { api } from "../api";
import { Avatar } from "../AvatarComponent";
import { Keys, useI18n } from "../i18n";
import { badgeFor } from "./Customer";
export function AdminDashboard() {
  const { t, tc, ts, date } = useI18n();
  const [stats, setStats] = useState<any>({});
  const [users, setUsers] = useState<any[]>([]);
  const [reqs, setReqs] = useState<any[]>([]);
  const [cats, setCats] = useState<any[]>([]);
  const [name, setName] = useState("");
  const load = () => {
    api("/admin/stats").then(setStats);
    api("/admin/users").then(setUsers);
    api("/admin/requests").then(setReqs);
    api("/categories").then(setCats);
  };
  useEffect(load, []);
  const toggle = async (u: any) => {
    await api(`/admin/users/${u._id}/active`, "PATCH", { active: !u.active });
    load();
  };
  const addCat = async () => {
    if (name) {
      await api("/categories", "POST", { name });
      setName("");
      load();
    }
  };
  const delCat = async (id: string) => {
    await api(`/categories/${id}`, "DELETE");
    load();
  };
  return (
    <>
      <div className="rw" style={{ alignItems: "flex-end" }}>
        <div>
          <div className="eb">{t("admin.eyebrow")}</div>
          <h1>{t("admin.headline")}</h1>
        </div>
        <span className="mu">{t("admin.access")}</span>
      </div>
      <div className="g stat-grid">
        {Object.entries(stats).map(([k, v]) => (
          <div className={k === "requests" ? "dk" : "card"} key={k}>
            <span className="mu">{t(`stat.${k}` as Keys)}</span>
            <div className="big">{String(v)}</div>
          </div>
        ))}
      </div>
      <div className="two" style={{ marginTop: 20 }}>
        <section className="card m">
          <h2 className="h2">{t("admin.users")}</h2>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>{t("admin.name")}</th>
                  <th>{t("admin.email")}</th>
                  <th>{t("admin.role")}</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <Avatar role={u.role} name={u.name} size={34} />
                        {u.name}
                      </div>
                    </td>
                    <td dir="ltr" className="text-start">
                      {u.email}
                    </td>
                    <td>{t(`role.${u.role}` as Keys)}</td>
                    <td>
                      <button
                        className={`btn o ${u.active ? "danger" : ""}`}
                        onClick={() => toggle(u)}
                      >
                        {u.active ? t("admin.deactivate") : t("admin.activate")}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="card s" style={{ flexBasis: 340 }}>
          <h2 className="h2">{t("admin.categories")}</h2>
          <div className="chips">
            {cats.map((c) => (
              <span key={c._id} className="chip static">
                {tc(c.name)}{" "}
                <button
                  type="button"
                  className="x"
                  aria-label={`${t("admin.categories")}: ${tc(c.name)}`}
                  onClick={() => delCat(c._id)}
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
          <div className="rw" style={{ flexWrap: "nowrap" }}>
            <input
              className="inp"
              placeholder={t("admin.newCat")}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button className="btn" onClick={addCat}>
              {t("admin.add")}
            </button>
          </div>
        </section>
      </div>
      <section className="card" style={{ marginTop: 20 }}>
        <h2 className="h2">{t("admin.bookings")}</h2>
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>{t("admin.customer")}</th>
                <th>{t("admin.technician")}</th>
                <th>{t("admin.category")}</th>
                <th>{t("admin.when")}</th>
                <th>{t("admin.status")}</th>
              </tr>
            </thead>
            <tbody>
              {reqs.map((r) => (
                <tr key={r._id}>
                  <td>{r.customer?.name}</td>
                  <td>{r.technician?.name}</td>
                  <td>
                    {tc(r.category)}
                    {r.urgent && (
                      <>
                        {" "}
                        <span className="bd cx">{t("new.emergency")}</span>
                      </>
                    )}
                  </td>
                  <td>{date(r.scheduledAt)}</td>
                  <td>
                    <span className={`bd ${badgeFor[r.status] || "cf"}`}>
                      {ts(r.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
