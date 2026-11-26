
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

const communities = [
  {
    name: "Technology & Innovation",
    category: "Technology",
    description:
      "Connect with young people exploring software development, AI, data science and emerging technologies.",
    members: "Community space",
    icon: "⌘",
    color: "blue",
    tags: ["Software development", "AI", "Data science"],
  },
  {
    name: "Entrepreneurship & Business",
    category: "Entrepreneurship",
    description:
      "Share business ideas, learn from other founders and explore ways to turn ideas into sustainable ventures.",
    members: "Community space",
    icon: "▣",
    color: "orange",
    tags: ["Startups", "Business", "Innovation"],
  },
  {
    name: "Career & Professional Growth",
    category: "Career",
    description:
      "Discuss career development, job applications, workplace experiences and professional growth.",
    members: "Community space",
    icon: "♧",
    color: "green",
    tags: ["Career advice", "CVs", "Networking"],
  },
  {
    name: "Leadership & Social Impact",
    category: "Leadership",
    description:
      "Connect with people interested in leadership, volunteering and creating positive change in their communities.",
    members: "Community space",
    icon: "✧",
    color: "purple",
    tags: ["Leadership", "Volunteering", "Social impact"],
  },
];

const mentors = [
  {
    name: "Technology Mentor",
    role: "Software Engineering",
    description:
      "Guidance on technical skills, building projects and preparing for opportunities in technology.",
    initials: "TM",
    color: "blue",
  },
  {
    name: "Career Mentor",
    role: "Career Development",
    description:
      "Advice on career planning, professional applications and navigating the world of work.",
    initials: "CM",
    color: "green",
  },
  {
    name: "Business Mentor",
    role: "Entrepreneurship",
    description:
      "Guidance on developing business ideas, understanding customers and building practical skills.",
    initials: "BM",
    color: "orange",
  },
];

const events = [
  {
    type: "Career conversation",
    title: "Preparing for your first internship",
    description:
      "Explore how to prepare for internship applications and make the most of early career experiences.",
    date: "Coming soon",
    icon: "▤",
    color: "blue",
  },
  {
    type: "Community workshop",
    title: "Turning an idea into a business",
    description:
      "Explore the first steps involved in developing and testing a business idea.",
    date: "Coming soon",
    icon: "✧",
    color: "orange",
  },
];

const colorStyles: Record<string, string> = {
  blue: "bg-[#EAF1FD] text-[#4775C1]",
  green: "bg-[#E8F4EE] text-[#4E8A69]",
  purple: "bg-[#F1EDFC] text-[#9071C5]",
  orange: "bg-[#FBF0E2] text-[#C58A42]",
  teal: "bg-[#E8F4F5] text-[#57949A]",
};

export default function CommunityPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All communities");

  const categories = [
    "All communities",
    "Technology",
    "Entrepreneurship",
    "Career",
    "Leadership",
  ];

  const filteredCommunities = communities.filter(
    (community) =>
      activeCategory === "All communities" ||
      community.category === activeCategory
  );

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
                  item.label === "Mentorship & Community"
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
            <span className="text-sm font-semibold">
              Mentorship & Community
            </span>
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
                <p className="mt-1 text-[10px] text-[#8293A0]">
                  Your workspace
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1600px] space-y-10 px-5 py-8 sm:px-8">

          {/* Introduction */}
          <section>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#B68B45]">
              Grow through connection
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              You don't have to figure it out alone.
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718594]">
              Find people who inspire you, learn from shared experiences
              and build connections that support your journey.
            </p>
          </section>

          {/* Hero banner */}
          <section className="flex flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-[#E6F0FA] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="rounded-full border border-[#C8DAEA] bg-white/70 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#23649A]">
                A community that cares
              </span>
              <h2 className="mt-5 text-2xl font-bold leading-tight sm:text-3xl">
                Your journey is stronger when you grow together.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#657F94]">
                Meet mentors, exchange ideas and connect with people who
                understand your ambitions and challenges.
              </p>
              <a
                href="#communities"
                className="mt-6 inline-flex rounded-lg bg-[#23649A] px-5 py-3.5 text-xs font-semibold text-white transition hover:bg-[#153956]"
              >
                Explore communities →
              </a>
            </div>

            <div className="flex h-40 w-40 shrink-0 items-center justify-center self-center rounded-full border border-[#C6DAEB] bg-white/50 text-7xl text-[#4778A8] lg:mr-12">
              ♧
            </div>
          </section>

          {/* Community spaces */}
          <section id="communities">
            <div className="mb-5">
              <h2 className="text-xl font-bold">Find your community</h2>
              <p className="mt-1 text-sm text-[#718594]">
                Connect around the interests and goals that matter to you.
              </p>
            </div>

            <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 rounded-full border px-4 py-2.5 text-[11px] transition ${
                    activeCategory === category
                      ? "border-[#153956] bg-[#153956] font-semibold text-white"
                      : "border-[#DCE5EB] bg-white text-[#718594] hover:border-[#A9C3D5]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {filteredCommunities.map((community) => (
                <article
                  key={community.name}
                  className="rounded-xl border border-[#E0E8EF] bg-white p-6 transition hover:border-[#B8CCDE] hover:shadow-sm"
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${colorStyles[community.color]}`}>
                    {community.icon}
                  </div>

                  <p className="mt-5 text-[9px] font-semibold uppercase tracking-wider text-[#B68B45]">
                    {community.category}
                  </p>

                  <h3 className="mt-2 text-base font-bold">
                    {community.name}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-[#718594]">
                    {community.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {community.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F0F4F7] px-3 py-1.5 text-[10px] text-[#607786]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E8EEF2] pt-4">
                    <span className="text-[10px] text-[#8293A0]">
                      {community.members}
                    </span>
                    <span className="text-xs font-semibold text-[#23649A]">
                      Coming soon
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Mentors */}
          <section>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">Guidance from people who've been there</h2>
                <p className="mt-1 text-sm text-[#718594]">
                  Mentorship can help you see new possibilities and make informed decisions.
                </p>
              </div>
              <span className="text-xs text-[#8293A0]">
                Mentor directory · Coming soon
              </span>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {mentors.map((mentor) => (
                <article
                  key={mentor.name}
                  className="rounded-xl border border-[#E0E8EF] bg-white p-6"
                >
                  <div className={`flex h-14 w-14 items-center justify-center rounded-full text-sm font-bold ${colorStyles[mentor.color]}`}>
                    {mentor.initials}
                  </div>

                  <h3 className="mt-5 text-base font-bold">
                    {mentor.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#23649A]">
                    {mentor.role}
                  </p>
                  <p className="mt-3 text-xs leading-6 text-[#718594]">
                    {mentor.description}
                  </p>
                  <div className="mt-5 border-t border-[#E8EEF2] pt-4">
                    <span className="text-[10px] font-semibold text-[#8293A0]">
                      Mentor profiles coming soon
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Events */}
          <section>
            <div className="mb-5">
              <h2 className="text-xl font-bold">Learn, connect and participate</h2>
              <p className="mt-1 text-sm text-[#718594]">
                Workshops and conversations designed to help you move forward.
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {events.map((event) => (
                <article
                  key={event.title}
                  className="flex flex-col gap-4 rounded-xl border border-[#E0E8EF] bg-white p-6 sm:flex-row"
                >
                  <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl ${colorStyles[event.color]}`}>
                    {event.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-[9px] font-semibold uppercase tracking-wider text-[#B68B45]">
                      {event.type}
                    </p>
                    <h3 className="mt-2 text-base font-bold">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-[#718594]">
                      {event.description}
                    </p>
                    <p className="mt-4 text-[10px] font-medium text-[#8293A0]">
                      {event.date}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Closing CTA */}
          <section className="rounded-xl border border-[#E5D8BF] bg-[#FCF8F0] p-7 sm:p-9">
            <p className="text-[9px] font-bold uppercase tracking-widest text-[#B68B45]">
              Better, together
            </p>
            <h2 className="mt-3 max-w-2xl text-xl font-bold">
              Sometimes one conversation can change your direction.
            </h2>
            <p className="mt-3 max-w-2xl text-xs leading-6 text-[#8B795F]">
              Whether you need advice, encouragement or a place to exchange
              ideas, meaningful connections can make the journey easier.
            </p>
            <Link
              href="/dashboard/career"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#A46D24] hover:underline"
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
