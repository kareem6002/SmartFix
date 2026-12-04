const initials = (name?: string) => {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return (
    (parts[0][0] || "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")
  ).toUpperCase();
};

export function Avatar({
  role,
  name,
  size = 44,
  className = "",
}: {
  role?: string;
  gender?: string;
  name?: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`avatar-img fallback ${role || ""} ${size >= 56 ? "sq" : ""} ${className}`}
      style={{ width: size, height: size, fontSize: Math.max(11, size * 0.34) }}
      role="img"
      aria-label={name || "Profile"}
    >
      {role === "admin" && !name ? "AD" : initials(name)}
    </span>
  );
}
