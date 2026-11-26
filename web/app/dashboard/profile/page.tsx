
"use client";

import Link from "next/link";
import { useState } from "react";

const navigation = [
  { label: "Dashboard", icon: "▦", href: "/dashboard" },
  { label: "Opportunities", icon: "◎", href: "/opportunities" },
  { label: "My Journey", icon: "⌘", href: "/dashboard/journey" },
  { label: "Career Development", icon: "▤", href: "/dashboard/career" },
  { label: "Mentorship & Community", icon: "♧", href: "/dashboard/community" },
  { label: "My Profile", icon: "♙", href: "/dashboard/profile" },
];

const interests = [
  "Software Development",
  "Artificial Intelligence",
  "Data Science",
  "Entrepreneurship",
  "Leadership",
  "Community Development",
];

const skills = [
  "JavaScript",
  "React",
  "Python",
  "Communication",
  "Problem-solving",
  "Teamwork",
];

const goals = [
  "Secure an internship",
  "Build professional experience",
  "Develop technical skills",
  "Grow my professional network",
];

export default function ProfilePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F8FB] text-[#153956]">

      {mobileMenuOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col overflow-y-auto bg-[#153956] text-white transition-transform duration-300 lg:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="shrink-0 border-b border-white/10 px-6 py-7">
          <Link href="/" className="flex items-center gap-3">
            <span className="text-4xl font-black tracking-tighter">
              ton<span className="text-[#E9B747]">.</span>
            </span>
            <span className="border-l border-white/25 pl-3 text-[9px] font-medium uppercase leading-4 tracking-wide text-[#D5E3EC]">
              Tose Opportunities
              <br />
              Network
            </span>
          </Link>

          <div className="mt-6 rounded-lg border border-white/15 bg-white/5 px-3 py-3 text-xs text-[#D5E3EC]">
            <span className="mr-2 text-[#E9B747]">●</span>
            Together, we move forward.
          </div>
        </div>

        <div className="shrink-0 px-4 pt-7">
          <p className="mb-4 px-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9CB5C8]">
            Your workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                  item.label === "My Profile"
                    ? "bg-[#315A78] font-semibold text-white"
                    : "text-[#D5E3EC] hover:bg-white/10"
                }`}
              >
                <span className="w-5 text-center text-lg">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto shrink-0 px-4 pb-5 pt-8">
          <div className="rounded-xl border border-white/15 bg-[#204866] p-4">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#E9B747]/15 text-xl text-[#E9B747]">
              ♧
            </div>
            <h3 className="text-sm font-bold">Better, together.</h3>
            <p className="mt-2 text-xs leading-5 text-[#D5E3EC]">
              Opportunities and updates, straight to your WhatsApp.
            </p>
            <a
              href="#whatsapp-channel"
              className="mt-4 inline-block text-xs font-semibold text-[#E9B747] hover:underline"
            >
              Explore our channel ↗
            </a>
          </div>

          <div className="mt-5 border-t border-white/10 pt-4">
            <Link href="/" className="text-xs text-[#D5E3EC] hover:text-white">
              ? Help & about TON
            </Link>
            <p className="mt-3 text-[10px] text-[#9CB5C8]">
              Made for your next chapter.
            </p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="min-h-screen lg:ml-[260px]">

        {/* Header */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#E1E9EF] bg-white px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
              className="rounded-lg border border-[#DCE5EB] px-3 py-2 text-lg lg:hidden"
            >
              ☰
            </button>
            <span className="text-sm font-semibold">My Profile</span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden items-center gap-2 text-xs text-[#718594] sm:flex">
              ⌖ &nbsp; Zimbabwe <span>⌄</span>
            </div>
            <button
              aria-label="Notifications"
              className="relative text-xl text-[#536E80]"
            >
              ♧
              <span className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full bg-[#E9B747]" />
            </button>
            <div className="flex items-center gap-3 border-l border-[#E1E9EF] pl-4 sm:pl-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F1E2CE] text-xs font-bold text-[#805E3A]">
                TM
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-bold">Welcome!</p>
                <p className="mt-1 text-[10px] text-[#8293A0]">
                  Your workspace
                </p>
              </div>
            </div>
          </div>
        </header>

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
                  TM
                </div>

                <div className="flex-1">
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-[#B68B45]">
                    Member profile
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">Tariro M.</h2>
                  <p className="mt-1 text-sm text-[#718594]">
                    Student · Zimbabwe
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
                ["Full name", "Tariro M."],
                ["Country", "Zimbabwe"],
                ["City", "Harare"],
                ["Education level", "Undergraduate"],
                ["Institution", "University / College"],
                ["Field of study", "Not yet specified"],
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
              {interests.map((interest) => (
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
              {skills.map((skill) => (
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
              {goals.map((goal, index) => (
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
    </div>
  );
}
