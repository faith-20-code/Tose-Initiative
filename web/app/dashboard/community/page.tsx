
"use client";

import Link from "next/link";
import { useState } from "react";
import DashboardShell from "@/components/dashboard/DashboardShell";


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
    <DashboardShell title="Mentorship & Community">
  <div className="mx-auto max-w-[1600px] space-y-10 px-5 py-8 sm:px-8">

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
          </div>
    </DashboardShell>
  );
}
