
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import DashboardShell from "@/components/dashboard/DashboardShell";

type ProfileDetails = {
  fullName: string;
  country: string;
  city: string;
  educationLevel: string;
  institution: string;
  fieldOfStudy: string;
  interests: string[];
  skills: string[];
  goals: string[];
};

const emptyProfile: ProfileDetails = {
  fullName: "",
  country: "",
  city: "",
  educationLevel: "",
  institution: "",
  fieldOfStudy: "",
  interests: [],
  skills: [],
  goals: [],
};

function displayValue(value: string) {
  return value.trim() || "Not provided";
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<ProfileDetails>(emptyProfile);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadProfile() {
      try {
        const supabase = createClient();
        const { data: { user }, error } = await supabase.auth.getUser();
        if (error || !user) return;

        const metadata = user.user_metadata ?? {};
        const onboarding = metadata.onboarding ?? {};
        const fullName = metadata.full_name?.trim() || user.email?.split("@")[0] || "";
        const rawSkills = onboarding.skills;

        if (isMounted) {
          setProfile({
            fullName,
            country: onboarding.country || "",
            city: onboarding.city || "",
            educationLevel: onboarding.educationLevel || "",
            institution: onboarding.institution || "",
            fieldOfStudy: onboarding.fieldOfStudy || "",
            interests: Array.isArray(onboarding.interests) ? onboarding.interests : [],
            skills: Array.isArray(rawSkills)
              ? rawSkills
              : typeof rawSkills === "string"
                ? rawSkills.split(/[,\n]/).map((skill: string) => skill.trim()).filter(Boolean)
                : [],
            goals: Array.isArray(onboarding.goals) ? onboarding.goals : [],
          });
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadProfile();
    return () => { isMounted = false; };
  }, []);

  const nameParts = profile.fullName.split(/\s+/).filter(Boolean);
  const initials = nameParts.map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "U";

  return (
    <DashboardShell title="My Profile">
      <div className="min-h-screen bg-[#F5F8FB] text-[#153956]">
        {loading && (
          <p className="mb-4 text-xs text-[#8293A0]">Loading your profile...</p>
        )}

        <main className="mx-auto max-w-[1500px] space-y-8 px-5 py-8 sm:px-8">

          {/* Introduction */}
          <section>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#B68B45]">
              Your story. Your ambitions.
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Get to know yourself.
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718594]">
              Your profile helps TON understand your interests, recognise
              your strengths and highlight opportunities worth exploring.
            </p>
          </section>

          {/* Profile overview */}
          <section className="grid gap-5 lg:grid-cols-[1fr_320px]">

            <div className="rounded-2xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#E6F0FA] text-2xl font-bold text-[#23649A]">
                  {initials}
                </div>

                <div className="flex-1">
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-[#B68B45]">
                    Member profile
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">{displayValue(profile.fullName)}</h2>
                  <p className="mt-1 text-sm text-[#718594]">
                    {displayValue(profile.educationLevel)} · {displayValue(profile.country)}
                  </p>
                  <p className="mt-3 text-xs leading-6 text-[#718594]">
                    Building skills, exploring opportunities and working
                    towards my next chapter.
                  </p>
                </div>

                <span className="w-fit rounded-full bg-[#E8F4EE] px-3 py-1.5 text-[10px] font-semibold text-[#4E8A69]">
                  TON member
                </span>
              </div>
            </div>

            {/* Profile completion */}
            <div className="rounded-2xl border border-[#E0E8EF] bg-white p-6">
              <p className="text-sm font-bold">Profile completion</p>

              <div className="mt-5 flex items-center gap-4">
                <div className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full border-[7px] border-[#E6EFF6]">
                  <div className="absolute inset-[-7px] rounded-full border-[7px] border-[#23649A] border-b-transparent border-l-transparent rotate-[-45deg]" />
                  <span className="text-lg font-bold">65%</span>
                </div>

                <div>
                  <p className="text-xs font-semibold">You're making progress!</p>
                  <p className="mt-1 text-[10px] leading-5 text-[#8293A0]">
                    A fuller profile can help identify more relevant opportunities.
                  </p>
                </div>
              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#EAF0F5]">
                <div className="h-full w-[65%] rounded-full bg-[#23649A]" />
              </div>

              <p className="mt-3 text-[10px] text-[#8293A0]">
                Demonstration profile progress
              </p>
            </div>
          </section>

          {/* Personal information */}
          <section className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">Personal information</h2>
                <p className="mt-1 text-xs text-[#8293A0]">
                  A little information about who you are.
                </p>
              </div>
              <span className="text-[10px] text-[#8293A0]">
                Profile details
              </span>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Full name", displayValue(profile.fullName)],
                ["Country", displayValue(profile.country)],
                ["City", displayValue(profile.city)],
                ["Education level", displayValue(profile.educationLevel)],
                ["Institution", displayValue(profile.institution)],
                ["Field of study", displayValue(profile.fieldOfStudy)],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[10px] text-[#8293A0]">{label}</p>
                  <p className="mt-2 text-sm font-semibold">{value}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Interests */}
          <section className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
            <div className="mb-5">
              <h2 className="text-lg font-bold">My interests</h2>
              <p className="mt-1 text-xs text-[#8293A0]">
                Fields and topics I would like to explore.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(loading ? [] : profile.interests).map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-[#DCE5EB] bg-[#F7F9FB] px-4 py-2.5 text-xs text-[#526B7B]"
                >
                  {interest}
                </span>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
            <div className="mb-5">
              <h2 className="text-lg font-bold">Skills & strengths</h2>
              <p className="mt-1 text-xs text-[#8293A0]">
                Skills I have developed or am currently building.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(loading ? [] : profile.skills).map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg bg-[#EAF1FD] px-4 py-2.5 text-xs font-medium text-[#4775C1]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Career goals */}
          <section className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
            <div className="mb-5">
              <h2 className="text-lg font-bold">My career goals</h2>
              <p className="mt-1 text-xs text-[#8293A0]">
                What I am working towards.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {(loading ? [] : profile.goals).map((goal, index) => (
                <div
                  key={goal}
                  className="flex items-center gap-3 rounded-lg bg-[#F7F9FB] p-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8F4EE] text-sm text-[#4E8A69]">
                    {index + 1}
                  </span>
                  <span className="text-xs font-medium">{goal}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Profile encouragement */}
          <section className="rounded-xl border border-[#DCE5EB] bg-[#EAF2F9] p-7 sm:p-8">
            <p className="text-[9px] font-bold uppercase tracking-widest text-[#4775A0]">
              Your next step
            </p>
            <h2 className="mt-3 text-xl font-bold">
              Your profile should grow as you do.
            </h2>
            <p className="mt-2 max-w-2xl text-xs leading-6 text-[#718594]">
              As you gain new skills, complete projects and discover new
              interests, your profile can become a better reflection of
              your journey.
            </p>
            <Link
              href="/dashboard/career"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#23649A] px-5 py-3.5 text-xs font-semibold text-white transition hover:bg-[#153956]"
            >
              Explore career development →
            </Link>
          </section>

          {/* Footer */}
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E0E8EF] py-6 text-[10px] text-[#8293A0]">
            <p>
              © 2026 Tose Opportunities Network. Together, we move forward.
            </p>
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
