export const ROLES = [
  "customer",
  "technician",
  "engineer",
  "company",
  "admin",
] as const;
export type Role = (typeof ROLES)[number];

export const MEMBER_ROLE: Partial<Record<Role, Role>> = {
  company: "engineer",
  engineer: "technician",
};
export const canInvite = (fromRole: string, toRole: string) =>
  MEMBER_ROLE[fromRole as Role] === toRole;

export interface Party {
  id: string;
  name: string;
  gender?: string;
}
export interface Affiliation {
  engineer: Party | null;
  company: Party | null;
}

const party = (u: any): Party | null =>
  u && typeof u === "object" && u.name
    ? { id: String(u._id ?? u.id), name: u.name, gender: u.gender }
    : null;

export function affiliationOf(u: any): Affiliation {
  const e =
    u?.employer && typeof u.employer === "object" && u.employer.name
      ? u.employer
      : null;
  if (u?.role === "technician" && e?.role === "engineer")
    return {
      engineer: party(e),
      company: e.employer?.role === "company" ? party(e.employer) : null,
    };
  if (u?.role === "engineer" && e?.role === "company")
    return { engineer: null, company: party(e) };
  return { engineer: null, company: null };
}

export const EMPLOYER_POPULATE = {
  path: "employer",
  select: "name gender role employer",
  populate: { path: "employer", select: "name gender role" },
};

export function withAffiliation(doc: any) {
  const o = typeof doc?.toObject === "function" ? doc.toObject() : { ...doc };
  const affiliation = affiliationOf(o);
  delete o.employer;
  return { ...o, affiliation };
}

export function employmentOnAccept(
  kind: string,
  recipientId: string,
  senderId: string,
) {
  return kind === "application"
    ? { employeeId: senderId, employerId: recipientId }
    : { employeeId: recipientId, employerId: senderId };
}
