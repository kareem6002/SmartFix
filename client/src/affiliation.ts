export interface Party {
  id: string;
  name: string;
  gender?: string;
}
export interface Affiliation {
  engineer: Party | null;
  company: Party | null;
}
export const NO_AFFILIATION: Affiliation = { engineer: null, company: null };

export const worksAlone = (role: string | undefined, a?: Affiliation | null) =>
  role === "technician"
    ? !a?.engineer
    : role === "engineer"
      ? !a?.company
      : true;
