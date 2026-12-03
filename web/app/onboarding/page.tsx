
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const steps = [
  "Personal information",
  "Education",
  "Interests",
  "Skills & experience",
  "Goals & preferences",
];

const categories = [
  "Jobs",
  "Internships",
  "Scholarships",
  "Courses & Training",
  "Entrepreneurship",
  "Volunteering",
];

const initialForm = {
  fullName: "",
  country: "Zimbabwe",
  city: "",
  educationLevel: "",
  institution: "",
  fieldOfStudy: "",
  interests: [] as string[],
  skills: "",
  experience: "",
  goals: [] as string[],
  preferredLocation: "Zimbabwe",
  arrangement: "Any arrangement",
};

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [loadingUser, setLoadingUser] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    async function loadUser() {
      try {
        const supabase = createClient();
        const { data, error } = await supabase.auth.getUser();

        if (error || !data.user) {
          window.location.assign("/login");
          return;
        }

        const metadata = data.user.user_metadata || {};
        const savedOnboarding = metadata.onboarding || {};

        setForm({
          ...initialForm,
          fullName: metadata.full_name || "",
          country: savedOnboarding.country || "Zimbabwe",
          city: savedOnboarding.city || "",
          educationLevel: savedOnboarding.educationLevel || "",
          institution: savedOnboarding.institution || "",
          fieldOfStudy: savedOnboarding.fieldOfStudy || "",
          interests: savedOnboarding.interests || [],
          skills: savedOnboarding.skills || "",
          experience: savedOnboarding.experience || "",
          goals: savedOnboarding.goals || [],
          preferredLocation:
            savedOnboarding.preferredLocation || "Zimbabwe",
          arrangement:
            savedOnboarding.arrangement || "Any arrangement",
        });
      } catch {
        setSaveError("We couldn't load your account. Please try again.");
      } finally {
        setLoadingUser(false);
      }
    }

    loadUser();
  }, []);

  function updateField(field: string, value: string) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function toggleSelection(
    field: "interests" | "goals",
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: previous[field].includes(value)
        ? previous[field].filter((item) => item !== value)
        : [...previous[field], value],
    }));
  }

  async function finishOnboarding() {
    setSaving(true);
    setSaveError("");

    try {
      const supabase = createClient();

      const { data, error: userError } = await supabase.auth.getUser();

      if (userError || !data.user) {
        window.location.assign("/login");
        return;
      }

      const { error: updateError } = await supabase.auth.updateUser({
        data: {
          ...data.user.user_metadata,
          full_name: form.fullName.trim(),
          onboarding: {
            country: form.country,
            city: form.city,
            educationLevel: form.educationLevel,
            institution: form.institution,
            fieldOfStudy: form.fieldOfStudy,
            interests: form.interests,
            skills: form.skills,
            experience: form.experience,
            goals: form.goals,
            preferredLocation: form.preferredLocation,
            arrangement: form.arrangement,
            completed: true,
          },
        },
      });

      if (updateError) {
        setSaveError(updateError.message);
        return;
      }

      window.location.assign("/dashboard");
    } catch {
      setSaveError(
        "We couldn't save your information. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  function nextStep() {
    setSaveError("");

    if (step === 0 && !form.fullName.trim()) {
      alert("Please enter your name to continue.");
      return;
    }

    if (step === 2 && form.interests.length === 0) {
      alert("Please select at least one area of interest.");
      return;
    }

    if (step < steps.length - 1) {
      setStep((previous) => previous + 1);
    } else {
      finishOnboarding();
    }
  }

  const progress = ((step + 1) / steps.length) * 100;

  if (loadingUser) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F8F7] text-[#0D2B45]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#D9E4E8] border-t-[#1E5A6E]" />
          <p className="mt-4 text-sm font-medium text-[#607786]">
            Preparing your TON experience...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F8F7] text-[#0D2B45]">
      <header className="border-b border-[#D9E4E8] bg-white">
        <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0D2B45] text-xl font-black text-white">
              T
            </span>
            <span>
              <span className="block text-xl font-extrabold text-[#0D2B45]">
                TON
              </span>
              <span className="hidden text-xs text-[#607786] sm:block">
                Tose Opportunities Network
              </span>
            </span>
          </Link>

          <Link
            href="/opportunities"
            className="text-sm font-semibold text-[#607786] transition hover:text-[#0D2B45]"
          >
            Explore opportunities
          </Link>
        </nav>
      </header>

      <section className="mx-auto max-w-[760px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1E5A6E]">
            Your TON journey
          </p>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-[#0D2B45] sm:text-4xl">
            Let's get to know you.
          </h1>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#607786]">
            Tell us a little about yourself so we can help you discover
            opportunities that match your interests and aspirations.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-[#D9E4E8] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-bold text-[#0D2B45]">
              Step {step + 1} of {steps.length}
            </span>
            <span className="text-xs font-semibold text-[#607786]">
              {Math.round(progress)}% complete
            </span>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#E8F1F4]">
            <div
              className="h-full rounded-full bg-[#1E5A6E] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="mt-4 text-sm font-semibold text-[#1E5A6E]">
            {steps[step]}
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-[#D9E4E8] bg-white p-6 shadow-sm sm:p-9">
          {step === 0 && (
            <div>
              <h2 className="text-xl font-bold">
                Let's start with the basics.
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#607786]">
                Tell us a little about yourself.
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Full name *
                  </label>
                  <input
                    id="fullName"
                    value={form.fullName}
                    onChange={(e) =>
                      updateField("fullName", e.target.value)
                    }
                    placeholder="Enter your full name"
                    className="h-12 w-full rounded-xl border border-[#D9E4E8] px-4 text-sm outline-none transition focus:border-[#1E5A6E] focus:ring-2 focus:ring-[#1E5A6E]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="country"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Country
                  </label>
                  <select
                    id="country"
                    value={form.country}
                    onChange={(e) =>
                      updateField("country", e.target.value)
                    }
                    className="h-12 w-full rounded-xl border border-[#D9E4E8] bg-white px-4 text-sm outline-none focus:border-[#1E5A6E]"
                  >
                    <option>Zimbabwe</option>
                    <option>Kenya</option>
                    <option>South Africa</option>
                    <option>Zambia</option>
                    <option>Botswana</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="city"
                    className="mb-2 block text-sm font-semibold"
                  >
                    City or town
                  </label>
                  <input
                    id="city"
                    value={form.city}
                    onChange={(e) =>
                      updateField("city", e.target.value)
                    }
                    placeholder="e.g. Harare, Bulawayo"
                    className="h-12 w-full rounded-xl border border-[#D9E4E8] px-4 text-sm outline-none focus:border-[#1E5A6E]"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold">
                Tell us about your education.
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#607786]">
                This helps us identify opportunities that match your
                educational background.
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="educationLevel"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Current education level
                  </label>
                  <select
                    id="educationLevel"
                    value={form.educationLevel}
                    onChange={(e) =>
                      updateField("educationLevel", e.target.value)
                    }
                    className="h-12 w-full rounded-xl border border-[#D9E4E8] bg-white px-4 text-sm outline-none focus:border-[#1E5A6E]"
                  >
                    <option value="">Select education level</option>
                    <option>Secondary school</option>
                    <option>Diploma</option>
                    <option>Undergraduate</option>
                    <option>Postgraduate</option>
                    <option>Graduate</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="institution"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Institution
                  </label>
                  <input
                    id="institution"
                    value={form.institution}
                    onChange={(e) =>
                      updateField("institution", e.target.value)
                    }
                    placeholder="School, college or university"
                    className="h-12 w-full rounded-xl border border-[#D9E4E8] px-4 text-sm outline-none focus:border-[#1E5A6E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="fieldOfStudy"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Field of study
                  </label>
                  <input
                    id="fieldOfStudy"
                    value={form.fieldOfStudy}
                    onChange={(e) =>
                      updateField("fieldOfStudy", e.target.value)
                    }
                    placeholder="e.g. Software Engineering"
                    className="h-12 w-full rounded-xl border border-[#D9E4E8] px-4 text-sm outline-none focus:border-[#1E5A6E]"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-xl font-bold">
                What opportunities interest you?
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#607786]">
                Select all the categories you would like to explore.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {categories.map((item) => {
                  const selected = form.interests.includes(item);

                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        toggleSelection("interests", item)
                      }
                      className={`flex min-h-14 items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                        selected
                          ? "border-[#0D2B45] bg-[#E8F1F4] text-[#0D2B45]"
                          : "border-[#D9E4E8] bg-white text-[#607786] hover:border-[#6BA7A0]"
                      }`}
                    >
                      {item}
                      <span className="text-lg">
                        {selected ? "✓" : "+"}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-xs text-[#8295A0]">
                You can change your preferences later.
              </p>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-xl font-bold">
                What skills and experience do you have?
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#607786]">
                Include technical skills, personal strengths, projects or
                previous work experience.
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="skills"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Your skills
                  </label>
                  <textarea
                    id="skills"
                    rows={4}
                    value={form.skills}
                    onChange={(e) =>
                      updateField("skills", e.target.value)
                    }
                    placeholder="e.g. Java, React, communication, leadership..."
                    className="w-full rounded-xl border border-[#D9E4E8] p-4 text-sm outline-none focus:border-[#1E5A6E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="experience"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Experience and projects
                  </label>
                  <textarea
                    id="experience"
                    rows={4}
                    value={form.experience}
                    onChange={(e) =>
                      updateField("experience", e.target.value)
                    }
                    placeholder="Tell us about projects, volunteering, internships or other experience..."
                    className="w-full rounded-xl border border-[#D9E4E8] p-4 text-sm outline-none focus:border-[#1E5A6E]"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="text-xl font-bold">
                What are you working towards?
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#607786]">
                Help us understand what you hope to achieve.
              </p>

              <div className="mt-7">
                <label className="mb-3 block text-sm font-semibold">
                  Your goals
                </label>

                <div className="space-y-3">
                  {[
                    "Find employment",
                    "Gain professional experience",
                    "Fund my education",
                    "Develop new skills",
                    "Start or grow a business",
                    "Contribute through volunteering",
                  ].map((goal) => {
                    const selected = form.goals.includes(goal);

                    return (
                      <button
                        key={goal}
                        type="button"
                        onClick={() => toggleSelection("goals", goal)}
                        className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                          selected
                            ? "border-[#0D2B45] bg-[#E8F1F4] text-[#0D2B45]"
                            : "border-[#D9E4E8] text-[#607786] hover:border-[#6BA7A0]"
                        }`}
                      >
                        {goal}
                        <span>{selected ? "✓" : "+"}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="preferredLocation"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Preferred opportunity location
                  </label>
                  <select
                    id="preferredLocation"
                    value={form.preferredLocation}
                    onChange={(e) =>
                      updateField("preferredLocation", e.target.value)
                    }
                    className="h-12 w-full rounded-xl border border-[#D9E4E8] bg-white px-4 text-sm outline-none focus:border-[#1E5A6E]"
                  >
                    <option>Zimbabwe</option>
                    <option>Africa</option>
                    <option>International</option>
                    <option>Remote / Online</option>
                    <option>Anywhere</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="arrangement"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Preferred arrangement
                  </label>
                  <select
                    id="arrangement"
                    value={form.arrangement}
                    onChange={(e) =>
                      updateField("arrangement", e.target.value)
                    }
                    className="h-12 w-full rounded-xl border border-[#D9E4E8] bg-white px-4 text-sm outline-none focus:border-[#1E5A6E]"
                  >
                    <option>Any arrangement</option>
                    <option>On-site</option>
                    <option>Remote</option>
                    <option>Hybrid</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {saveError && (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {saveError}
            </div>
          )}

          <div className="mt-9 flex items-center justify-between gap-4 border-t border-[#D9E4E8] pt-6">
            <button
              type="button"
              onClick={() =>
                setStep((previous) => Math.max(0, previous - 1))
              }
              disabled={step === 0 || saving}
              className="rounded-full px-5 py-3 text-sm font-semibold text-[#607786] transition hover:bg-[#F0F6F9] disabled:invisible"
            >
              ← Back
            </button>

            <button
              type="button"
              onClick={nextStep}
              disabled={saving}
              className="rounded-full bg-[#0D2B45] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#1E5A6E] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving
                ? "Saving your information..."
                : step === steps.length - 1
                  ? "Finish setup"
                  : "Continue →"}
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[#8295A0]">
          Your information will help us personalise your TON experience.
        </p>
      </section>

      <footer className="border-t border-[#D9E4E8] px-6 py-6 text-center text-sm text-[#607786]">
        © 2026 Tose Opportunities Network. Together, We Rise.
      </footer>
    </main>
  );
}
