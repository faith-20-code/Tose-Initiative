"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import DashboardShell from "@/components/dashboard/DashboardShell";

type Project = {
  title: string;
  description: string;
  link: string;
};

type ProfileDetails = {
  fullName: string;
  country: string;
  city: string;
  educationLevel: string;
  institution: string;
  fieldOfStudy: string;
  headline: string;
  about: string;
  interests: string[];
  skills: string[];
  goals: string[];
  projects: Project[];
  linkedin: string;
  github: string;
  portfolio: string;
  discoverable: boolean;
  visibility: {
    about: boolean;
    education: boolean;
    skills: boolean;
    interests: boolean;
    projects: boolean;
    socialLinks: boolean;
  };
};

const emptyProfile: ProfileDetails = {
  fullName: "",
  country: "",
  city: "",
  educationLevel: "",
  institution: "",
  fieldOfStudy: "",
  headline: "",
  about: "",
  interests: [],
  skills: [],
  goals: [],
  projects: [],
  linkedin: "",
  github: "",
  portfolio: "",
  discoverable: false,
  visibility: {
    about: true,
    education: true,
    skills: true,
    interests: true,
    projects: true,
    socialLinks: false,
  },
};

function displayValue(value: string) {
  return value.trim() || "Not provided";
}

function asString(value: unknown) {
  return typeof value === "string" ? value : "";
}

function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === "string");
  }
  if (typeof value === "string") {
    return value.split(/[,\n]/).map((item) => item.trim()).filter(Boolean);
  }
  return [];
}

function normaliseProjects(value: unknown): Project[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item) => item && typeof item === "object")
    .map((item) => ({
      title: asString(item.title),
      description: asString(item.description),
      link: asString(item.link),
    }));
}

function profileStorageKey(userId: string) {
  return `ton-connect-demo-profile-v1:${userId}`;
}

function readUserProfile(userId: string): Partial<ProfileDetails> | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(profileStorageKey(userId));
    if (!raw) return null;

    const value = JSON.parse(raw) as Partial<ProfileDetails>;
    if (!value || typeof value !== "object") return null;

    return {
      ...value,
      fullName: asString(value.fullName),
      country: asString(value.country),
      city: asString(value.city),
      educationLevel: asString(value.educationLevel),
      institution: asString(value.institution),
      fieldOfStudy: asString(value.fieldOfStudy),
      headline: asString(value.headline),
      about: asString(value.about),
      interests: asStringArray(value.interests),
      skills: asStringArray(value.skills),
      goals: asStringArray(value.goals),
      projects: normaliseProjects(value.projects),
      linkedin: asString(value.linkedin),
      github: asString(value.github),
      portfolio: asString(value.portfolio),
      discoverable: value.discoverable === true,
      visibility: {
        about: value.visibility?.about !== false,
        education: value.visibility?.education !== false,
        skills: value.visibility?.skills !== false,
        interests: value.visibility?.interests !== false,
        projects: value.visibility?.projects !== false,
        socialLinks: value.visibility?.socialLinks === true,
      },
    };
  } catch {
    return null;
  }
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
}) {
  const classes =
    "w-full rounded-lg border border-[#DCE5EB] bg-white px-3.5 py-3 text-sm text-[#153956] outline-none transition placeholder:text-[#A0ADB7] focus:border-[#6BA7A0] focus:ring-2 focus:ring-[#6BA7A0]/15";
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold text-[#526B7B]">{label}</span>
      {multiline ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          rows={4}
          className={`${classes} resize-y`}
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={classes}
        />
      )}
    </label>
  );
}

function TagList({ items, tone = "blue" }: { items: string[]; tone?: "blue" | "neutral" | "purple" }) {
  const toneClasses = {
    blue: "bg-[#EAF1FD] text-[#4775C1]",
    neutral: "border border-[#DCE5EB] bg-[#F7F9FB] text-[#526B7B]",
    purple: "bg-[#F2EDFA] text-[#765A9A]",
  };
  if (!items.length) return <p className="text-xs text-[#9AA9B4]">Nothing added yet.</p>;
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className={`rounded-full px-3.5 py-2 text-xs ${toneClasses[tone]}`}>
          {item}
        </span>
      ))}
    </div>
  );
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<ProfileDetails>(emptyProfile);
  const [profileUserId, setProfileUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [listDrafts, setListDrafts] = useState({ interests: "", skills: "", goals: "" });
  const [projectDraft, setProjectDraft] = useState<Project>({
    title: "",
    description: "",
    link: "",
  });

  useEffect(() => {
    let isMounted = true;

    async function loadProfile() {
      try {
        const supabase = createClient();
        const {
          data: { user },
          error,
        } = await supabase.auth.getUser();

        if (error || !user) {
          if (isMounted) {
            setProfile(emptyProfile);
            setProfileUserId(null);
            setErrorMessage("Please sign in to view your personal profile.");
          }
          return;
        }

        const metadata = user.user_metadata ?? {};
        const onboarding = metadata.onboarding ?? {};
        const visibility = onboarding.profileVisibility ?? {};

        const nextProfile: ProfileDetails = {
          fullName:
            asString(metadata.full_name) ||
            asString(metadata.name) ||
            asString(onboarding.fullName) ||
            user.email?.split("@")[0] ||
            "",
          country: asString(onboarding.country),
          city: asString(onboarding.city),
          educationLevel: asString(onboarding.educationLevel),
          institution: asString(onboarding.institution),
          fieldOfStudy: asString(onboarding.fieldOfStudy),
          headline: asString(onboarding.headline),
          about: asString(onboarding.about),
          interests: asStringArray(onboarding.interests),
          skills: asStringArray(onboarding.skills),
          goals: asStringArray(onboarding.goals),
          projects: normaliseProjects(onboarding.projects),
          linkedin: asString(onboarding.linkedin),
          github: asString(onboarding.github),
          portfolio: asString(onboarding.portfolio),
          discoverable: onboarding.discoverable === true,
          visibility: {
            about: visibility.about !== false,
            education: visibility.education !== false,
            skills: visibility.skills !== false,
            interests: visibility.interests !== false,
            projects: visibility.projects !== false,
            socialLinks: visibility.socialLinks === true,
          },
        };

        const savedProfile = readUserProfile(user.id);
        const mergedProfile: ProfileDetails = {
          ...nextProfile,
          ...(savedProfile ?? {}),
          fullName: savedProfile?.fullName?.trim() || nextProfile.fullName,
          visibility: {
            ...nextProfile.visibility,
            ...(savedProfile?.visibility ?? {}),
          },
        };

        if (isMounted) {
          setProfileUserId(user.id);
          setProfile(mergedProfile);
        }
      } catch (error) {
        console.error("Unable to load profile:", error);
        if (isMounted) setErrorMessage("We couldn't load your profile details. Please refresh and try again.");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadProfile();
    return () => {
      isMounted = false;
    };
  }, []);

  const nameParts = profile.fullName.split(/\s+/).filter(Boolean);
  const initials = nameParts.map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "U";

  const completion = useMemo(() => {
    const checks = [
      Boolean(profile.fullName.trim()),
      Boolean(profile.country.trim()),
      Boolean(profile.fieldOfStudy.trim()),
      Boolean(profile.about.trim()),
      profile.skills.length > 0,
      profile.interests.length > 0,
      profile.goals.length > 0,
      profile.projects.length > 0,
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [profile]);

  function update<K extends keyof ProfileDetails>(key: K, value: ProfileDetails[K]) {
    setProfile((current) => ({ ...current, [key]: value }));
  }

  function addListItems(key: "interests" | "skills" | "goals") {
    const additions = listDrafts[key].split(/[,\n]/).map((item) => item.trim()).filter(Boolean);
    if (!additions.length) return;
    setProfile((current) => ({
      ...current,
      [key]: Array.from(new Set([...current[key], ...additions])),
    }));
    setListDrafts((current) => ({ ...current, [key]: "" }));
  }

  function removeListItem(key: "interests" | "skills" | "goals", item: string) {
    setProfile((current) => ({
      ...current,
      [key]: current[key].filter((value) => value !== item),
    }));
  }

  function addProject() {
    if (!projectDraft.title.trim() || !projectDraft.description.trim()) return;
    setProfile((current) => ({
      ...current,
      projects: [...current.projects, { ...projectDraft, title: projectDraft.title.trim(), description: projectDraft.description.trim() }],
    }));
    setProjectDraft({ title: "", description: "", link: "" });
  }

  function removeProject(index: number) {
    setProfile((current) => ({
      ...current,
      projects: current.projects.filter((_, projectIndex) => projectIndex !== index),
    }));
  }

  async function saveProfile() {
    setSaving(true);
    setNotice("");
    setErrorMessage("");
    try {
      if (!profileUserId) {
        throw new Error("No authenticated user is associated with this profile.");
      }

      window.localStorage.setItem(
        profileStorageKey(profileUserId),
        JSON.stringify(profile)
      );
      setNotice("Your profile changes have been saved on this browser for your account. Your visibility choices apply to the TON Connect demo.");
      setEditing(false);
    } catch (error) {
      console.error("Unable to save demo profile:", error);
      setErrorMessage("We couldn't save your changes in this browser. Please check your browser storage settings and try again.");
    } finally {
      setSaving(false);
    }
  }

  function cancelEditing() {
    setEditing(false);
    setNotice("");
    setErrorMessage("");
    window.location.reload();
  }

  return (
    <DashboardShell title="My Profile">
      <div className="min-h-screen bg-[#F5F8FB] text-[#153956]">
        <main className="mx-auto max-w-[1500px] space-y-8 px-5 py-8 sm:px-8">
          <section className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#B68B45]">
                Your story. Your ambitions.
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Get to know yourself.
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718594]">
                Build a profile that reflects your strengths, interests, projects and the direction you want to grow.
              </p>
            </div>
            {!editing ? (
              <div className="flex flex-wrap gap-2">
                <Link href="/dashboard/community/people/my-profile" className="rounded-lg border border-[#DCE5EB] bg-white px-4 py-3 text-xs font-semibold text-[#23649A] transition hover:bg-[#F5F8FB]">View my public profile</Link>
                <button
                  type="button"
                  onClick={() => { setNotice(""); setErrorMessage(""); setEditing(true); }}
                  disabled={loading}
                  className="rounded-lg bg-[#23649A] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#153956] disabled:opacity-50"
                >
                  Edit my profile
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={cancelEditing}
                  disabled={saving}
                  className="rounded-lg border border-[#DCE5EB] bg-white px-4 py-3 text-xs font-semibold text-[#526B7B]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={saveProfile}
                  disabled={saving}
                  className="rounded-lg bg-[#23649A] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#153956] disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save changes"}
                </button>
              </div>
            )}
          </section>

          {loading && <p className="text-xs text-[#8293A0]">Loading your profile...</p>}
          {notice && <p role="status" className="rounded-lg border border-[#CDE6D7] bg-[#EFF8F2] px-4 py-3 text-xs text-[#39734F]">{notice}</p>}
          {errorMessage && <p role="alert" className="rounded-lg border border-[#F0D2D2] bg-[#FFF5F5] px-4 py-3 text-xs text-[#A33F3F]">{errorMessage}</p>}

          <section className="grid gap-5 lg:grid-cols-[1fr_320px]">
            <div className="rounded-2xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#E6F0FA] text-2xl font-bold text-[#23649A]">
                  {initials}
                </div>
                <div className="flex-1">
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-[#B68B45]">Member profile</p>
                  <h2 className="mt-2 text-2xl font-bold">{displayValue(profile.fullName)}</h2>
                  <p className="mt-1 text-sm text-[#718594]">
                    {displayValue(profile.headline || profile.fieldOfStudy)} · {displayValue(profile.country)}
                  </p>
                  <p className="mt-3 text-xs leading-6 text-[#718594]">
                    {displayValue(profile.about || "Building skills, exploring opportunities and working towards my next chapter.")}
                  </p>
                </div>
                <span className="w-fit rounded-full bg-[#E8F4EE] px-3 py-1.5 text-[10px] font-semibold text-[#4E8A69]">TON member</span>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E0E8EF] bg-white p-6">
              <p className="text-sm font-bold">Profile completion</p>
              <div className="mt-5 flex items-center gap-4">
                <div className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full border-[7px] border-[#E6EFF6]">
                  <div
                    className="absolute inset-[-7px] rounded-full border-[7px] border-[#23649A] border-b-transparent border-l-transparent"
                    style={{ transform: `rotate(${(completion / 100) * 360 - 45}deg)` }}
                  />
                  <span className="text-lg font-bold">{completion}%</span>
                </div>
                <div>
                  <p className="text-xs font-semibold">{completion >= 75 ? "Your profile is taking shape!" : "Keep building your profile!"}</p>
                  <p className="mt-1 text-[10px] leading-5 text-[#8293A0]">A fuller profile can help people understand your experience and interests.</p>
                </div>
              </div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#EAF0F5]">
                <div className="h-full rounded-full bg-[#23649A] transition-all" style={{ width: `${completion}%` }} />
              </div>
              <p className="mt-3 text-[10px] text-[#8293A0]">Based on the profile sections you've completed.</p>
            </div>
          </section>

          {editing ? (
            <>
              <section className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                <h2 className="text-lg font-bold">Personal information</h2>
                <p className="mb-6 mt-1 text-xs text-[#8293A0]">Tell people who you are and what you are studying.</p>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  <Field label="Full name" value={profile.fullName} onChange={(value) => update("fullName", value)} />
                  <Field label="Country" value={profile.country} onChange={(value) => update("country", value)} />
                  <Field label="City" value={profile.city} onChange={(value) => update("city", value)} />
                  <Field label="Education level" value={profile.educationLevel} onChange={(value) => update("educationLevel", value)} />
                  <Field label="Institution" value={profile.institution} onChange={(value) => update("institution", value)} />
                  <Field label="Field of study" value={profile.fieldOfStudy} onChange={(value) => update("fieldOfStudy", value)} />
                </div>
                <div className="mt-5 grid gap-5">
                  <Field label="Professional or student headline" value={profile.headline} onChange={(value) => update("headline", value)} placeholder="e.g. Software Engineering student | Interested in AI" />
                  <Field label="About me" value={profile.about} onChange={(value) => update("about", value)} placeholder="Share a little about your interests, experience and what you hope to contribute..." multiline />
                </div>
              </section>

              {(["skills", "interests", "goals"] as const).map((key) => (
                <section key={key} className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                  <h2 className="text-lg font-bold">
                    {key === "skills" ? "Skills & strengths" : key === "interests" ? "My interests" : "My career goals"}
                  </h2>
                  <p className="mb-5 mt-1 text-xs text-[#8293A0]">
                    Add multiple items separated by commas.
                  </p>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      value={listDrafts[key]}
                      onChange={(event) => setListDrafts((current) => ({ ...current, [key]: event.target.value }))}
                      placeholder={key === "skills" ? "e.g. React, Python, UI design" : key === "interests" ? "e.g. Artificial Intelligence, volunteering" : "e.g. Find an internship, build a portfolio"}
                      className="min-w-0 flex-1 rounded-lg border border-[#DCE5EB] px-3.5 py-3 text-sm outline-none focus:border-[#6BA7A0]"
                    />
                    <button type="button" onClick={() => addListItems(key)} className="rounded-lg border border-[#DCE5EB] px-4 py-3 text-xs font-semibold text-[#23649A] hover:bg-[#F5F8FB]">Add items</button>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {profile[key].map((item) => (
                      <span key={item} className="inline-flex items-center gap-2 rounded-full bg-[#EDF3F8] px-3 py-2 text-xs text-[#526B7B]">
                        {item}
                        <button type="button" onClick={() => removeListItem(key, item)} aria-label={`Remove ${item}`} className="font-bold text-[#8293A0] hover:text-red-600">×</button>
                      </span>
                    ))}
                  </div>
                </section>
              ))}

              <section className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                <h2 className="text-lg font-bold">Projects and work</h2>
                <p className="mb-5 mt-1 text-xs text-[#8293A0]">Showcase coursework, personal projects, volunteering or professional work.</p>
                <div className="mb-5 space-y-3">
                  {profile.projects.map((project, index) => (
                    <div key={`${project.title}-${index}`} className="flex flex-wrap items-start justify-between gap-3 rounded-lg bg-[#F5F8FB] p-4">
                      <div>
                        <p className="text-sm font-semibold">{project.title}</p>
                        <p className="mt-1 text-xs leading-5 text-[#718594]">{project.description}</p>
                        {project.link && <p className="mt-2 break-all text-[10px] text-[#23649A]">{project.link}</p>}
                      </div>
                      <button type="button" onClick={() => removeProject(index)} className="text-xs font-semibold text-[#A45C5C] hover:underline">Remove</button>
                    </div>
                  ))}
                  {!profile.projects.length && <p className="text-xs text-[#9AA9B4]">No projects added yet.</p>}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Project title" value={projectDraft.title} onChange={(value) => setProjectDraft((current) => ({ ...current, title: value }))} placeholder="e.g. Community Water Access Platform" />
                  <Field label="Project link (optional)" value={projectDraft.link} onChange={(value) => setProjectDraft((current) => ({ ...current, link: value }))} placeholder="https://github.com/..." />
                  <div className="sm:col-span-2">
                    <Field label="Project description and your contribution" value={projectDraft.description} onChange={(value) => setProjectDraft((current) => ({ ...current, description: value }))} placeholder="What did you build and what was your contribution?" multiline />
                  </div>
                </div>
                <button type="button" onClick={addProject} disabled={!projectDraft.title.trim() || !projectDraft.description.trim()} className="mt-4 rounded-lg border border-[#DCE5EB] px-4 py-2.5 text-xs font-semibold text-[#23649A] disabled:opacity-40">Add project</button>
              </section>

              <section className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                <h2 className="text-lg font-bold">Professional links</h2>
                <p className="mb-5 mt-1 text-xs text-[#8293A0]">All links are optional.</p>
                <div className="grid gap-5 sm:grid-cols-3">
                  <Field label="LinkedIn URL" value={profile.linkedin} onChange={(value) => update("linkedin", value)} placeholder="https://linkedin.com/in/..." />
                  <Field label="GitHub URL" value={profile.github} onChange={(value) => update("github", value)} placeholder="https://github.com/..." />
                  <Field label="Portfolio URL" value={profile.portfolio} onChange={(value) => update("portfolio", value)} placeholder="https://..." />
                </div>
              </section>

              <section className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                <h2 className="text-lg font-bold">Privacy and discoverability</h2>
                <p className="mb-5 mt-1 text-xs leading-5 text-[#8293A0]">You decide whether other TON members can discover your profile and which sections they can see.</p>
                <label className="flex items-start gap-3 rounded-lg bg-[#F5F8FB] p-4">
                  <input type="checkbox" checked={profile.discoverable} onChange={(event) => update("discoverable", event.target.checked)} className="mt-0.5 h-4 w-4 accent-[#23649A]" />
                  <span>
                    <span className="block text-sm font-semibold">Make my profile discoverable</span>
                    <span className="mt-1 block text-xs leading-5 text-[#8293A0]">When enabled, your profile can appear in TON Connect discovery. This setting controls whether your sample profile appears in TON Connect on this browser. Backend enforcement will be added later.</span>
                  </span>
                </label>
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {([
                    ["about", "About me"],
                    ["education", "Education"],
                    ["skills", "Skills"],
                    ["interests", "Interests"],
                    ["projects", "Projects and work"],
                    ["socialLinks", "Professional links"],
                  ] as const).map(([key, label]) => (
                    <label key={key} className="flex items-center gap-3 rounded-lg border border-[#E5EBF0] p-3 text-xs text-[#526B7B]">
                      <input type="checkbox" checked={profile.visibility[key]} onChange={(event) => update("visibility", { ...profile.visibility, [key]: event.target.checked })} className="h-4 w-4 accent-[#23649A]" />
                      Show {label} on my public profile
                    </label>
                  ))}
                </div>
              </section>
            </>
          ) : (
            <>
              <section className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                <div className="mb-6">
                  <h2 className="text-lg font-bold">Personal information</h2>
                  <p className="mt-1 text-xs text-[#8293A0]">A little information about who you are.</p>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    ["Full name", profile.fullName],
                    ["Country", profile.country],
                    ["City", profile.city],
                    ["Education level", profile.educationLevel],
                    ["Institution", profile.institution],
                    ["Field of study", profile.fieldOfStudy],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="text-[10px] text-[#8293A0]">{label}</p>
                      <p className="mt-2 text-sm font-semibold">{displayValue(value)}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 border-t border-[#EEF2F5] pt-5">
                  <p className="text-[10px] text-[#8293A0]">Headline</p>
                  <p className="mt-2 text-sm font-semibold">{displayValue(profile.headline)}</p>
                  <p className="mt-5 text-[10px] text-[#8293A0]">About me</p>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#718594]">{displayValue(profile.about)}</p>
                </div>
              </section>

              <section className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                <h2 className="mb-5 text-lg font-bold">My interests</h2>
                <TagList items={profile.interests} tone="purple" />
              </section>

              <section className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                <h2 className="mb-5 text-lg font-bold">Skills & strengths</h2>
                <TagList items={profile.skills} />
              </section>

              <section className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                <h2 className="mb-5 text-lg font-bold">My career goals</h2>
                {profile.goals.length ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {profile.goals.map((goal, index) => (
                      <div key={goal} className="flex items-center gap-3 rounded-lg bg-[#F7F9FB] p-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8F4EE] text-sm text-[#4E8A69]">{index + 1}</span>
                        <span className="text-xs font-medium">{goal}</span>
                      </div>
                    ))}
                  </div>
                ) : <p className="text-xs text-[#9AA9B4]">No goals added yet.</p>}
              </section>

              <section className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                <h2 className="mb-5 text-lg font-bold">Projects and work</h2>
                {profile.projects.length ? (
                  <div className="space-y-3">
                    {profile.projects.map((project, index) => (
                      <div key={`${project.title}-${index}`} className="rounded-lg bg-[#F5F8FB] p-4">
                        <p className="text-sm font-semibold">{project.title}</p>
                        <p className="mt-2 text-xs leading-5 text-[#718594]">{project.description}</p>
                        {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block break-all text-xs font-semibold text-[#23649A] hover:underline">View project ↗</a>}
                      </div>
                    ))}
                  </div>
                ) : <p className="text-xs text-[#9AA9B4]">No projects added yet. Add coursework or personal projects using Edit my profile.</p>}
              </section>

              <section className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                <h2 className="mb-4 text-lg font-bold">Professional links</h2>
                <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#23649A]">
                  {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn ↗</a>}
                  {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub ↗</a>}
                  {profile.portfolio && <a href={profile.portfolio} target="_blank" rel="noopener noreferrer" className="hover:underline">Portfolio ↗</a>}
                  {!profile.linkedin && !profile.github && !profile.portfolio && <p className="text-xs text-[#9AA9B4]">No professional links added.</p>}
                </div>
              </section>

              <section className="rounded-xl border border-[#DCE5EB] bg-[#EAF2F9] p-7 sm:p-8">
                <p className="text-[9px] font-bold uppercase tracking-widest text-[#4775A0]">Your next step</p>
                <h2 className="mt-3 text-xl font-bold">Your profile should grow as you do.</h2>
                <p className="mt-2 max-w-2xl text-xs leading-6 text-[#718594]">
                  As you gain new skills, complete projects and discover new interests, your profile can become a better reflection of your journey.
                </p>
                <Link href="/dashboard/career" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#23649A] px-5 py-3.5 text-xs font-semibold text-white transition hover:bg-[#153956]">
                  Explore career development →
                </Link>
              </section>
            </>
          )}

          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E0E8EF] py-6 text-[10px] text-[#8293A0]">
            <p>© 2026 Tose Opportunities Network. Together, we move forward.</p>
            <div className="flex gap-4">
              <Link href="/" className="hover:text-[#23649A]">About TON</Link>
              <Link href="/" className="hover:text-[#23649A]">Privacy</Link>
              <Link href="/" className="hover:text-[#23649A]">Accessibility</Link>
            </div>
          </footer>
        </main>
      </div>
    </DashboardShell>
  );
}
