
"use client";

import Link from "next/link";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const opportunities = [
  {
    id: 1,
    title: "Software Development Internship",
    organisation: "Mavambo Digital",
    category: "Internships",
    location: "Harare, Zimbabwe",
    arrangement: "Hybrid",
    benefit: "Paid internship",
    deadline: "28 January 2027",
    status: "Potential match",
    match: 96,
    icon: "💼",
    added: 2,
  },
  {
    id: 2,
    title: "Undergraduate Excellence Scholarship",
    organisation: "Kusasa Education Fund",
    category: "Scholarships",
    location: "Southern Africa",
    arrangement: "On-site",
    benefit: "Fully funded",
    deadline: "15 February 2027",
    status: "Potential match",
    match: 91,
    icon: "🎓",
    added: 1,
  },
  {
    id: 3,
    title: "Junior Frontend Developer",
    organisation: "Digital Horizons",
    category: "Jobs",
    location: "Remote",
    arrangement: "Remote",
    benefit: "Entry-level position",
    deadline: "10 February 2027",
    status: "Recently added",
    match: 88,
    icon: "💻",
    added: 0,
  },
  {
    id: 4,
    title: "Introduction to Data Analytics",
    organisation: "Open Learning Institute",
    category: "Training",
    location: "Online",
    arrangement: "Remote",
    benefit: "Free course",
    deadline: "20 February 2027",
    status: "Recently added",
    match: 84,
    icon: "📚",
    added: 0,
  },
];

const categories = [
  { name: "Scholarships", icon: "🎓", color: "blue" },
  { name: "Jobs", icon: "💼", color: "green" },
  { name: "Internships", icon: "🏢", color: "orange" },
  { name: "Training", icon: "📖", color: "purple" },
  { name: "Entrepreneurship", icon: "💡", color: "pink" },
  { name: "Volunteering", icon: "♡", color: "teal" },
];

const resources = [
  {
    title: "Make your CV work for you",
    description: "Practical tips for creating a strong CV.",
    duration: "5 min read",
    icon: "📖",
  },
  {
    title: "Walk into your next interview prepared",
    description: "Build confidence before your next interview.",
    duration: "6 min read",
    icon: "📗",
  },
];

function SectionHeading({
  title,
  subtitle,
  link,
  href = "#",
}: {
  title: string;
  subtitle: string;
  link?: string;
  href?: string;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-[#0D2B45]">
          {title}
        </h2>
        <p className="mt-1 text-sm text-[#718594]">{subtitle}</p>
      </div>

      {link && (
        <Link
          href={href}
          className="text-sm font-semibold text-[#23649A] hover:text-[#0D2B45]"
        >
          {link} →
        </Link>
      )}
    </div>
  );
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("For you");
  const [saved, setSaved] = useState<number[]>([]);

  // Logged-in user information
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadUserDetails() {
      const supabase = createClient();

      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error || !user || !isMounted) return;

      const metadata = user.user_metadata ?? {};

      // Get the name saved during registration.
      const fullName =
        metadata.full_name?.trim() ||
        user.email?.split("@")[0] ||
        "User";

      const nameParts = fullName
        .split(/\s+/)
        .filter(Boolean);

      const userFirstName = nameParts[0] || "User";

      // Generate initials from the actual registered name.
      if (isMounted) {
        setFirstName(userFirstName);
      }
    }

    loadUserDetails();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredOpportunities = useMemo(() => {
    if (activeTab === "Recently added") {
      return opportunities.filter((item) => item.added > 0);
    }

    if (activeTab === "Closing soon") {
      return [...opportunities].sort((a, b) =>
        a.deadline.localeCompare(b.deadline)
      );
    }

    return opportunities;
  }, [activeTab]);

  function toggleSaved(id: number) {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  return (
    <DashboardShell title="My Dashboard">
        <main className="mx-auto max-w-[1600px] space-y-8 px-5 py-8 sm:px-8">
          {/* Welcome */}
          <section>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#718594]">
                  <span className="mr-2 text-[#E9B747]">●</span>
                  A little progress, every day
                </p>

                <h1 className="text-3xl font-bold tracking-tight text-[#153956] sm:text-4xl">
                  Good morning
                  {firstName ? `, ${firstName}` : ""}
                  <span className="text-[#23649A]">.</span>
                </h1>

                <p className="mt-2 text-sm text-[#718594]">
                  Your next chapter is waiting. Let&apos;s take a step towards
                  it.
                </p>
              </div>

              <div className="rounded-lg border border-[#DFE7ED] bg-white px-4 py-3 text-xs text-[#718594]">
                ◷ &nbsp; Your opportunities dashboard
              </div>
            </div>
          </section>

          {/* Hero banner */}
          <section className="relative overflow-hidden rounded-2xl bg-[#E6F0FA] p-7 sm:p-9">
            <div className="relative z-10 max-w-[560px]">
              <span className="inline-block rounded-full border border-[#C8DAEA] bg-white/70 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#23649A]">
                Your future, in focus
              </span>

              <h2 className="mt-5 text-2xl font-bold leading-tight tracking-tight text-[#153956] sm:text-3xl">
                Big possibilities.
                <br />
                One next step.
              </h2>

              <p className="mt-3 max-w-md text-xs leading-6 text-[#657F94] sm:text-sm">
                Scholarships, work, skills and a community to help you grow.
                Find the opportunity that feels like your next move.
              </p>

              <Link
                href="/opportunities"
                className="mt-5 inline-flex items-center gap-3 rounded-lg bg-[#23649A] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#153956]"
              >
                Explore opportunities <span>→</span>
              </Link>
            </div>

            <div className="pointer-events-none absolute -right-10 -top-16 hidden h-80 w-80 rounded-full border border-[#C6D9EB] sm:block" />
            <div className="pointer-events-none absolute -right-2 -top-8 hidden h-64 w-64 rounded-full border border-dashed border-[#B4CDE3] sm:block" />

            <div className="pointer-events-none absolute right-20 top-16 hidden text-8xl text-[#E9B747] sm:block">
              ✦
            </div>

            <div className="pointer-events-none absolute bottom-10 right-16 hidden rounded-2xl border border-[#D5E3EF] bg-white p-7 shadow-sm sm:block">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-[#E6F0FA] p-3 text-2xl">
                  🎓
                </div>

                <div className="space-y-2">
                  <div className="h-2 w-28 rounded bg-[#D4E0EA]" />
                  <div className="h-2 w-20 rounded bg-[#E3EBF1]" />
                </div>
              </div>

              <div className="h-2 w-40 rounded bg-[#D4E0EA]" />
              <div className="mt-2 h-2 w-32 rounded bg-[#E3EBF1]" />
            </div>
          </section>

          {/* Summary cards */}
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                label: "Opportunities for you",
                value: "6",
                description: "Explore your possibilities",
                icon: "◎",
                color: "bg-[#EAF2FD] text-[#3975BB]",
              },
              {
                label: "Saved opportunities",
                value: String(saved.length),
                description: "A little inspiration, on hand",
                icon: "♧",
                color: "bg-[#F1EDFC] text-[#9272C5]",
              },
              {
                label: "Applications in progress",
                value: "0",
                description: "Keep your next steps moving",
                icon: "▣",
                color: "bg-[#E8F4EE] text-[#4C9B75]",
              },
              {
                label: "Your growth journey",
                value: "Just starting",
                description: "Every small step counts",
                icon: "↗",
                color: "bg-[#FBF2E3] text-[#C4943F]",
              },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-xl border border-[#E0E8EF] bg-white p-5 transition hover:shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl ${card.color}`}
                  >
                    {card.icon}
                  </div>

                  <div>
                    <p className="text-[11px] text-[#718594]">
                      {card.label}
                    </p>

                    <p className="mt-1 text-2xl font-bold text-[#153956]">
                      {card.value}
                    </p>

                    <p className="mt-1 text-[10px] text-[#8293A0]">
                      {card.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Recommendations and right column */}
          <section className="grid items-start gap-6 2xl:grid-cols-[minmax(0,1fr)_290px]">
            <div>
              <SectionHeading
                title="Recommended for you"
                subtitle="A few possibilities to match your interests and ambitions."
                link="View all"
                href="/opportunities"
              />

              <div className="mb-4 flex gap-6 border-b border-[#DCE5EB]">
                {["For you", "Recently added", "Closing soon"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`border-b-2 pb-3 text-xs transition ${
                      activeTab === tab
                        ? "border-[#23649A] font-semibold text-[#23649A]"
                        : "border-transparent text-[#8293A0] hover:text-[#153956]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="grid gap-4 xl:grid-cols-2">
                {filteredOpportunities.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-[#E0E8EF] bg-white p-5 transition hover:border-[#B8CCDE] hover:shadow-md"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EAF2FD] text-xl">
                        {item.icon}
                      </div>

                      <span className="rounded-full bg-[#EDF5F4] px-2.5 py-1 text-[10px] font-semibold text-[#397E78]">
                        {item.match}% match*
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#FFF3E3] px-2 py-1 text-[10px] font-semibold text-[#B87927]">
                        {item.category}
                      </span>

                      <span className="text-[10px] text-[#4B9674]">
                        ✧ {item.status}
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-bold text-[#153956]">
                      <Link
                        href={`/opportunities?opportunity=demo-${item.id}`}
                        className="transition hover:text-[#23649A] hover:underline"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    <p className="mt-1 text-xs text-[#718594]">
                      {item.organisation} · Sample
                    </p>

                    <div className="mt-5 space-y-3 text-xs text-[#718594]">
                      <p>
                        ⌖ &nbsp; {item.location} &nbsp; · &nbsp;{" "}
                        {item.arrangement}
                      </p>
                      <p>▣ &nbsp; {item.benefit}</p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9EEF2] pt-4">
                      <span className="text-[10px] text-[#8293A0]">
                        ◷ &nbsp; Closes {item.deadline}
                      </span>

                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/opportunities?opportunity=demo-${item.id}`}
                          className="rounded-lg border border-[#DCE5EB] px-3 py-2 text-[11px] font-semibold text-[#23649A] transition hover:border-[#B8CCDE] hover:bg-[#F5F8FB]"
                        >
                          View opportunity
                        </Link>
                        <button
                        type="button"
                        onClick={() => toggleSaved(item.id)}
                        aria-pressed={saved.includes(item.id)}
                        className={`rounded-lg px-3 py-2 text-[11px] font-semibold transition ${
                          saved.includes(item.id)
                            ? "border border-[#B9D8D2] bg-[#EDF7F4] text-[#397E78]"
                            : "bg-[#23649A] text-white hover:bg-[#153956]"
                        }`}
                      >
                        {saved.includes(item.id) ? "✓ Interested · Saved" : "I'm interested"}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <p className="mt-3 text-[10px] text-[#8293A0]">
                *Illustrative match scores for this frontend demonstration. Matching suggests relevance, not
                eligibility or selection. Sample listings are fictional.
              </p>

              {/* Saved opportunities and deadline reminders */}
              <div className="mt-7 grid gap-4 xl:grid-cols-2">
                <section className="rounded-xl border border-[#E0E8EF] bg-white p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-[#153956]">Your saved opportunities</h3>
                      <p className="mt-1 text-xs text-[#8293A0]">
                        Expressing interest saves an opportunity here.
                      </p>
                    </div>
                    <span className="rounded-full bg-[#EDF3F8] px-2.5 py-1 text-xs font-semibold text-[#23649A]">
                      {saved.length} saved
                    </span>
                  </div>

                  {saved.length > 0 ? (
                    <div className="mt-4 space-y-3">
                      {opportunities.filter((item) => saved.includes(item.id)).map((item) => (
                        <div key={item.id} className="flex items-start gap-3 rounded-lg bg-[#F6F9FB] p-3">
                          <span className="text-xl">{item.icon}</span>
                          <div className="min-w-0 flex-1">
                            <Link
                              href={`/opportunities?opportunity=demo-${item.id}`}
                              className="text-xs font-semibold text-[#153956] hover:text-[#23649A] hover:underline"
                            >
                              {item.title}
                            </Link>
                            <p className="mt-1 text-[10px] text-[#718594]">
                              Interest expressed · Reminder preview enabled
                            </p>
                            <p className="mt-1 text-[10px] text-[#718594]">Deadline: {item.deadline}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleSaved(item.id)}
                            className="shrink-0 text-[10px] font-semibold text-[#A05D5D] hover:underline"
                            aria-label={`Remove ${item.title} from saved opportunities`}
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-4 rounded-lg border border-dashed border-[#D6E1E8] px-4 py-6 text-center">
                      <p className="text-sm font-semibold text-[#526B78]">Nothing saved yet</p>
                      <p className="mt-1 text-xs leading-5 text-[#8293A0]">
                        Select “I'm interested” on an opportunity to save it and preview its deadline reminder.
                      </p>
                    </div>
                  )}
                </section>

                <section className="rounded-xl border border-[#E0E8EF] bg-white p-5">
                  <div>
                    <h3 className="text-base font-bold text-[#153956]">Upcoming deadline reminders</h3>
                    <p className="mt-1 text-xs text-[#8293A0]">
                      A preview of reminders for opportunities you've saved.
                    </p>
                  </div>

                  {saved.length > 0 ? (
                    <div className="mt-4 space-y-3">
                      {opportunities.filter((item) => saved.includes(item.id)).map((item) => (
                        <div key={item.id} className="flex items-center gap-3 rounded-lg bg-[#FCF8F0] p-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5EBD9] text-lg text-[#A87831]">◷</span>
                          <div className="min-w-0 flex-1">
                            <Link
                              href={`/opportunities?opportunity=demo-${item.id}`}
                              className="text-xs font-semibold text-[#704F28] hover:underline"
                            >
                              {item.title}
                            </Link>
                            <p className="mt-1 text-[10px] text-[#987B56]">
                              Deadline: {item.deadline}
                            </p>
                            <p className="mt-1 text-[10px] text-[#987B56]">
                              Reminder preview: 3 days before closing
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-4 rounded-lg border border-dashed border-[#E8DCC8] px-4 py-6 text-center">
                      <p className="text-sm font-semibold text-[#704F28]">No reminders to show</p>
                      <p className="mt-1 text-xs leading-5 text-[#987B56]">
                        Your reminder list will appear here when you express interest in an opportunity.
                      </p>
                    </div>
                  )}

                  <p className="mt-3 text-[10px] leading-5 text-[#A1845E]">
                    Frontend preview only. Actual email or in-app notifications will require backend integration.
                  </p>
                </section>
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-5">
              {/* Profile completion */}
              <div className="rounded-xl border border-[#E0E8EF] bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-[4px] border-[#DCEAF5] text-xs font-bold text-[#23649A]">
                    65%
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#153956]">
                      Let&apos;s get to know you
                    </h3>

                    <p className="mt-1 text-[10px] text-[#8293A0]">
                      A fuller profile. Better matches.
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-xs leading-6 text-[#718594]">
                  Add your skills and career interests to help us find
                  opportunities for you.
                </p>

                <Link
                  href="/onboarding"
                  className="mt-4 block rounded-lg bg-[#EDF3F8] px-4 py-3 text-center text-xs font-semibold text-[#23649A] transition hover:bg-[#DFEAF3]"
                >
                  Complete my profile →
                </Link>
              </div>

              {/* Next steps */}
              <div className="rounded-xl border border-[#E0E8EF] bg-white p-5">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[#153956]">
                    My next steps
                  </h3>
                  <span className="text-lg text-[#8293A0]">◎</span>
                </div>

                {[
                  {
                    icon: "◎",
                    title: "Explore an opportunity",
                    text: "Your next step could be here",
                    href: "/opportunities",
                  },
                  {
                    icon: "▤",
                    title: "Polish your CV",
                    text: "Give your story a strong start",
                    href: "/dashboard/career",
                  },
                  {
                    icon: "◎",
                    title: "Set your first goal",
                    text: "Turn an ambition into a plan",
                    href: "/dashboard/journey",
                  },
                ].map((step) => (
                  <Link
                    key={step.title}
                    href={step.href}
                    className="mb-4 flex items-center gap-3 last:mb-0"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF3F8] text-lg text-[#4779A5]">
                      {step.icon}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#153956]">
                        {step.title}
                      </p>

                      <p className="mt-1 text-[10px] text-[#8293A0]">
                        {step.text}
                      </p>
                    </div>

                    <span className="text-[#8293A0]">›</span>
                  </Link>
                ))}
              </div>

              {/* Community */}
              <div className="rounded-xl border border-[#E8DCC8] bg-[#FCF8F0] p-5">
                <p className="text-[9px] font-bold uppercase tracking-widest text-[#B68B45]">
                  ✧ A community that cares
                </p>

                <h3 className="mt-3 text-lg font-semibold leading-6 text-[#704F28]">
                  You don&apos;t have to figure it all out alone.
                </h3>

                <p className="mt-3 text-xs leading-6 text-[#987B56]">
                  Find guidance, shared experiences and people rooting for
                  your growth.
                </p>

                <Link
                  href="/dashboard/community"
                  className="mt-4 inline-block text-xs font-semibold text-[#A87831]"
                >
                  Meet your community →
                </Link>
              </div>
            </div>
          </section>

          {/* Categories */}
          <section>
            <SectionHeading
              title="Find your direction"
              subtitle="There's more than one way to move forward."
              link="Explore all"
              href="/opportunities"
            />

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={`/opportunities?category=${encodeURIComponent(
                    category.name === "Training" ? "Courses" : category.name
                  )}`}
                  className="rounded-xl border border-[#E0E8EF] bg-white px-3 py-5 text-center transition hover:-translate-y-1 hover:border-[#B8CCDE] hover:shadow-sm"
                >
                  <div
                    className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${
                      category.color === "blue"
                        ? "bg-[#EAF0FD]"
                        : category.color === "green"
                        ? "bg-[#E8F4EE]"
                        : category.color === "orange"
                        ? "bg-[#FFF2E3]"
                        : category.color === "purple"
                        ? "bg-[#F1EDFC]"
                        : category.color === "pink"
                        ? "bg-[#FCEEF0]"
                        : "bg-[#E8F4F5]"
                    }`}
                  >
                    {category.icon}
                  </div>

                  <p className="mt-3 text-xs font-semibold text-[#153956]">
                    {category.name}
                  </p>
                </Link>
              ))}
            </div>
          </section>

          {/* Learning resources */}
          <section>
            <SectionHeading
              title="A little learning goes a long way"
              subtitle="Small steps today can open doors tomorrow."
              link="All resources"
              href="/dashboard/career"
            />

            <div className="grid gap-4 lg:grid-cols-2">
              {resources.map((resource) => (
                <Link
                  key={resource.title}
                  href="/dashboard/career"
                  className="flex items-center gap-4 rounded-xl border border-[#E0E8EF] bg-white p-5 transition hover:border-[#B8CCDE] hover:shadow-sm"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#F4EEE5] text-2xl">
                    {resource.icon}
                  </div>

                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-wider text-[#A78B66]">
                      Career essentials
                    </p>

                    <h3 className="mt-2 text-sm font-bold text-[#153956]">
                      {resource.title}
                    </h3>

                    <p className="mt-1 text-xs text-[#8293A0]">
                      {resource.duration} · Practical guide
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Footer */}
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E0E8EF] py-6 text-[10px] text-[#8293A0]">
            <p>© 2027 Tose Opportunities Network. Together, we move forward.</p>

            <div className="flex gap-4">
              <Link href="/" className="hover:text-[#23649A]">
                About TON
              </Link>

              <Link href="/" className="hover:text-[#23649A]">
                Privacy
              </Link>

              <Link href="/" className="hover:text-[#23649A]">
                Accessibility
              </Link>
            </div>
          </footer>
      </main>
    </DashboardShell>
  );
}
