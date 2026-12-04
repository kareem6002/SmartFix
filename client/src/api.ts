const BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
export async function api<T = any>(
  path: string,
  method = "GET",
  body?: unknown,
): Promise<T> {
  const token = localStorage.getItem("token");
  let r: Response;
  try {
    r = await fetch(BASE + path, {
      method,
      body: body ? JSON.stringify(body) : undefined,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
  } catch {
    throw new Error("Network error");
  }
  const d = await r.json().catch(() => ({}));

  if (r.status === 401 && token && !path.startsWith("/auth/")) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.assign("/login");
  }
  if (!r.ok) throw new Error(d.error || "Request failed");
  return d;
}
export const statusLabel = (s: string) => s.replace("_", " ");
export const statusColor: Record<string, string> = {
  pending: "warning",
  accepted: "info",
  in_progress: "primary",
  completed: "success",
  rejected: "danger",
  cancelled: "secondary",
};
