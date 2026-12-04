export type TonDemoProject = { title: string; description: string; link?: string; contribution?: string; technologies?: string };
export type TonDemoProfile = {
  fullName: string; country: string; city: string; educationLevel: string; institution: string;
  fieldOfStudy: string; headline: string; about: string; interests: string[]; skills: string[];
  goals: string[]; projects: TonDemoProject[]; linkedin: string; github: string; portfolio: string;
  discoverable: boolean;
  visibility: { about: boolean; education: boolean; skills: boolean; interests: boolean; projects: boolean; socialLinks: boolean };
};
export const TON_DEMO_PROFILE_KEY = "ton-connect-demo-profile-v1";
export function readTonDemoProfile(): TonDemoProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(TON_DEMO_PROFILE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<TonDemoProfile>;
    if (!value || typeof value !== "object") return null;
    return {
      fullName: value.fullName || "", country: value.country || "", city: value.city || "",
      educationLevel: value.educationLevel || "", institution: value.institution || "", fieldOfStudy: value.fieldOfStudy || "",
      headline: value.headline || "", about: value.about || "", interests: Array.isArray(value.interests) ? value.interests : [],
      skills: Array.isArray(value.skills) ? value.skills : [], goals: Array.isArray(value.goals) ? value.goals : [],
      projects: Array.isArray(value.projects) ? value.projects : [], linkedin: value.linkedin || "", github: value.github || "", portfolio: value.portfolio || "",
      discoverable: value.discoverable === true,
      visibility: { about: value.visibility?.about !== false, education: value.visibility?.education !== false, skills: value.visibility?.skills !== false,
        interests: value.visibility?.interests !== false, projects: value.visibility?.projects !== false, socialLinks: value.visibility?.socialLinks === true },
    };
  } catch { return null; }
}
export function saveTonDemoProfile(profile: TonDemoProfile) {
  if (typeof window !== "undefined") window.localStorage.setItem(TON_DEMO_PROFILE_KEY, JSON.stringify(profile));
}
export function tonDemoProfileId() { return "my-profile"; }

