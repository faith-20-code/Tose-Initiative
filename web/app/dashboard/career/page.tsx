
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

const resources = [
  {
    id: 1,
    category: "CV & Applications",
    title: "Make your CV work for you",
    description: "Learn how to structure your CV, highlight your strengths and present your experience effectively.",
    duration: "5 min read",
    type: "Practical guide",
    icon: "▤",
    color: "blue",
    slug: "make-your-cv-work-for-you",
  },
  {
    id: 2,
    category: "Interview Preparation",
    title: "Walk into your next interview prepared",
    description: "Understand common interview questions, prepare your answers and communicate with confidence.",
    duration: "6 min read",
    type: "Practical guide",
    icon: "▣",
    color: "green",
    slug: "interview-preparation",
  },
  {
    id: 3,
    category: "Professional Branding",
    title: "Build a LinkedIn profile that stands out",
    description: "Present your experience, skills and interests professionally and make your profile easier to discover.",
    duration: "7 min read",
    type: "Career guide",
    icon: "◎",
    color: "purple",
    slug: "build-your-linkedin-profile",
  },
  {
    id: 4,
    category: "Portfolio Development",
    title: "Showcase your work with a portfolio",
    description: "Learn how to present projects, demonstrate your skills and build a portfolio even without formal work experience.",
    duration: "8 min read",
    type: "Practical guide",
    icon: "▧",
    color: "orange",
    slug: "build-your-portfolio",
  },
  {
    id: 5,
    category: "Workplace Skills",
    title: "Communication skills for the workplace",
    description: "Develop professional communication, teamwork and collaboration skills for different working environments.",
    duration: "6 min read",
    type: "Skills guide",
    icon: "♧",
    color: "teal",
    slug: "workplace-communication-skills",
  },
  {
    id: 6,
    category: "Career Planning",
    title: "Finding a career direction that fits you",
    description: "Explore your interests, identify your strengths and start making informed career decisions.",
    duration: "7 min read",
    type: "Career guide",
    icon: "✧",
    color: "pink",
    slug: "finding-your-career-direction",
  },
];

const learningPaths = [
  {
    title: "Software Development",
    description: "Explore programming, web development and software engineering.",
    skills: ["Programming", "Web development", "Problem-solving"],
    icon: "⌘",
    color: "blue",
  },
  {
    title: "Data & Artificial Intelligence",
    description: "Explore data analysis, machine learning and AI technologies.",
    skills: ["Python", "Data analysis", "Machine learning"],
    icon: "◈",
    color: "purple",
  },
  {
    title: "Business & Entrepreneurship",
    description: "Develop business, financial and entrepreneurial capabilities.",
    skills: ["Business planning", "Marketing", "Financial literacy"],
    icon: "▣",
    color: "orange",
  },
  {
    title: "Digital Marketing & Design",
    description: "Explore digital communication, creative design and online marketing.",
    skills: ["Content creation", "Design", "Digital marketing"],
    icon: "✧",
    color: "pink",
  },
];

const filters = [
  "All resources",
  "CV & Applications",
  "Interview Preparation",
  "Professional Branding",
  "Portfolio Development",
  "Workplace Skills",
  "Career Planning",
];

const colorStyles: Record<string, string> = {
  blue: "bg-[#EAF1FD] text-[#4775C1]",
  green: "bg-[#E8F4EE] text-[#4E8A69]",
  purple: "bg-[#F1EDFC] text-[#9071C5]",
  orange: "bg-[#FBF0E2] text-[#C58A42]",
  teal: "bg-[#E8F4F5] text-[#57949A]",
  pink: "bg-[#FCEDEF] text-[#D06D7B]",
};

export default function CareerDevelopmentPage() {
  const [activeFilter, setActiveFilter] = useState("All resources");
  const [search, setSearch] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredResources = resources.filter((resource) => {
    const matchesFilter =
      activeFilter === "All resources" ||
      resource.category === activeFilter;

    const matchesSearch =
      `${resource.title} ${resource.description} ${resource.category}`
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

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
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-[#153956] text-white transition-transform duration-300 lg:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-white/10 px-6 py-7">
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

        <div className="px-4 pt-7">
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
                  item.label === "Career Development"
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

        <div className="mt-auto px-4 pb-5">
          <div className="rounded-xl border border-white/15 bg-[#204866] p-4">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#E9B747]/15 text-xl text-[#E9B747]">
              ♧
            </div>
            <h3 className="text-sm font-bold">Better, together.</h3>
            <p className="mt-2 text-xs leading-5 text-[#D5E3EC]">
              Opportunities and updates, straight to your WhatsApp.
            </p>
            <a href="#" className="mt-4 inline-block text-xs font-semibold text-[#E9B747]">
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
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#E1E9EF] bg-white px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
              className="rounded-lg border border-[#DCE5EB] px-3 py-2 text-lg lg:hidden"
            >
              ☰
            </button>
            <span className="text-sm font-semibold">Career Development</span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden items-center gap-2 text-xs text-[#718594] sm:flex">
              ⌖ &nbsp; Zimbabwe <span>⌄</span>
            </div>
            <button aria-label="Notifications" className="relative text-xl text-[#536E80]">
              ♧
              <span className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full bg-[#E9B747]" />
            </button>
            <div className="flex items-center gap-3 border-l border-[#E1E9EF] pl-4 sm:pl-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F1E2CE] text-xs font-bold text-[#805E3A]">
                TM
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-bold">Welcome!</p>
                <p className="mt-1 text-[10px] text-[#8293A0]">Your workspace</p>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1600px] space-y-10 px-5 py-8 sm:px-8">
          <section>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#B68B45]">
              Invest in yourself
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Build skills. Create possibilities.
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718594]">
              Explore practical resources, discover learning pathways and
              develop the skills that can help you move forward.
            </p>
          </section>

          {/* Hero banner */}
          <section className="flex flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-[#E6F0FA] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="rounded-full border border-[#C8DAEA] bg-white/70 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#23649A]">
                Your growth starts here
              </span>
              <h2 className="mt-5 text-2xl font-bold leading-tight sm:text-3xl">
                Your next opportunity starts with what you learn today.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#657F94]">
                Whether you're preparing your first CV, learning a new skill
                or exploring a career path, take the next step at your own pace.
              </p>
              <a
                href="#career-resources"
                className="mt-6 inline-flex rounded-lg bg-[#23649A] px-5 py-3.5 text-xs font-semibold text-white transition hover:bg-[#153956]"
              >
                Explore learning resources →
              </a>
            </div>

            <div className="flex h-40 w-40 shrink-0 items-center justify-center self-center rounded-full border border-[#C6DAEB] bg-white/50 text-7xl text-[#4778A8] lg:mr-12">
              ✧
            </div>
          </section>

          {/* Career essentials */}
          <section id="career-resources">
            <div className="mb-5">
              <h2 className="text-xl font-bold">Career essentials</h2>
              <p className="mt-1 text-sm text-[#718594]">
                Practical guidance to help you prepare for the world of work.
              </p>
            </div>

            <div className="mb-5 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8293A0]">
                  ⌕
                </span>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search career guides and resources..."
                  className="h-12 w-full rounded-xl border border-[#DCE5EB] bg-white pl-11 pr-4 text-sm outline-none focus:border-[#6BA7A0]"
                />
              </div>
            </div>

            <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`shrink-0 rounded-full border px-4 py-2.5 text-[11px] transition ${
                    activeFilter === filter
                      ? "border-[#153956] bg-[#153956] font-semibold text-white"
                      : "border-[#DCE5EB] bg-white text-[#718594] hover:border-[#A9C3D5]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
              {filteredResources.map((resource) => (
                <Link
                  key={resource.id}
                  href={`/dashboard/career/${resource.slug}`}
                  className="group flex w-full flex-col gap-4 rounded-xl border border-[#E0E8EF] bg-white p-5 text-left transition hover:border-[#B8CCDE] hover:shadow-sm sm:flex-row sm:items-center sm:p-6"
                >
                  <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl ${colorStyles[resource.color]}`}>
                    {resource.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-semibold uppercase tracking-wider text-[#B68B45]">
                      {resource.category}
                    </p>
                    <h3 className="mt-2 text-sm font-bold text-[#153956]">
                      {resource.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-[#718594]">
                      {resource.description}
                    </p>
                    <p className="mt-3 text-[10px] text-[#8293A0]">
                      {resource.duration} · {resource.type}
                    </p>
                    <p className="mt-3 text-[11px] font-semibold text-[#23649A]">
                      Read guide →
                    </p>
                  </div>

                  <span className="shrink-0 text-sm font-semibold text-[#23649A] transition group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              ))}
            </div>

            {filteredResources.length === 0 && (
              <div className="rounded-xl border border-dashed border-[#C8D8E4] bg-white p-10 text-center">
                <h3 className="font-semibold">No resources found</h3>
                <p className="mt-2 text-xs text-[#8293A0]">
                  Try another search term or category.
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveFilter("All resources");
                  }}
                  className="mt-4 text-xs font-semibold text-[#23649A]"
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>

          {/* Learning pathways */}
          <section>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">Explore learning pathways</h2>
                <p className="mt-1 text-sm text-[#718594]">
                  Discover different fields and the skills they require.
                </p>
              </div>
              <span className="text-xs text-[#8293A0]">
                Explore your interests
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {learningPaths.map((path) => (
                <article
                  key={path.title}
                  className="rounded-xl border border-[#E0E8EF] bg-white p-5 transition hover:border-[#B8CCDE]"
                >
                  <div className={`flex h-11 w-11 items-center justify-center rounded-lg text-xl ${colorStyles[path.color]}`}>
                    {path.icon}
                  </div>
                  <h3 className="mt-4 text-base font-bold">{path.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#718594]">
                    {path.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {path.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-[#F0F4F7] px-3 py-1.5 text-[10px] text-[#607786]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Skills development */}
          <section className="rounded-xl border border-[#DCE5EB] bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-[#B68B45]">
                  Keep developing
                </p>
                <h2 className="mt-3 text-xl font-bold">
                  Small improvements make a difference.
                </h2>
                <p className="mt-2 max-w-xl text-xs leading-6 text-[#718594]">
                  Learning doesn't have to be complicated. Start with one
                  skill, practise consistently and build from there.
                </p>
              </div>
              <Link
                href="/dashboard/journey"
                className="w-fit shrink-0 rounded-lg border border-[#DCE5EB] px-5 py-3 text-xs font-semibold text-[#23649A] transition hover:bg-[#F5F8FB]"
              >
                View my goals →
              </Link>
            </div>
          </section>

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
    </div>
  );
}
