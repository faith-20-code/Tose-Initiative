
"use client";

import Link from "next/link";
import { useState } from "react";

const categories = [
  {
    number: "01",
    icon: "↗",
    title: "Jobs",
    description:
      "Discover employment opportunities that match your skills and ambitions.",
    accent: "teal",
    href: "/opportunities?category=Jobs",
  },
  {
    number: "02",
    icon: "◎",
    title: "Internships",
    description:
      "Gain practical experience and build valuable professional connections.",
    accent: "gold",
    href: "/opportunities?category=Internships",
  },
  {
    number: "03",
    icon: "◇",
    title: "Scholarships",
    description:
      "Find funding and educational opportunities to support your ambitions.",
    accent: "blue",
    href: "/opportunities?category=Scholarships",
  },
  {
    number: "04",
    icon: "▱",
    title: "Courses & training",
    description:
      "Develop practical skills through accessible learning opportunities.",
    accent: "seafoam",
    href: "/opportunities?category=Courses",
  },
  {
    number: "05",
    icon: "⌘",
    title: "Entrepreneurship",
    description:
      "Explore resources, programmes and opportunities to build your ideas.",
    accent: "teal",
    href: "/opportunities?category=Entrepreneurship",
  },
  {
    number: "06",
    icon: "✳",
    title: "Volunteering",
    description:
      "Find ways to gain experience, contribute and grow your network.",
    accent: "gold",
    href: "/opportunities?category=Volunteering",
  },
];

const steps = [
  {
    number: "01",
    icon: "⌕",
    title: "Discover",
    description:
      "Explore opportunities gathered from different sources in one accessible place.",
  },
  {
    number: "02",
    icon: "◎",
    title: "Find your fit",
    description:
      "Discover options that align with your interests, qualifications, skills and goals.",
  },
  {
    number: "03",
    icon: "↗",
    title: "Take action",
    description:
      "Save opportunities, prepare for applications and take meaningful steps forward.",
  },
];

const benefits = [
  {
    number: "01",
    title: "Opportunities in one place",
    description:
      "Spend less time searching across different websites and platforms. TON brings opportunities together so you can discover more possibilities.",
  },
  {
    number: "02",
    title: "Discover what suits you",
    description:
      "Find opportunities that connect with your interests, qualifications and aspirations, while remaining free to explore beyond them.",
  },
  {
    number: "03",
    title: "Support beyond discovery",
    description:
      "Access practical resources and guidance to help you prepare, develop your skills and make informed decisions about your next steps.",
  },
];

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
        light
          ? "bg-[#FFFFFF] text-[#0D2B45]"
          : "bg-[#0D2B45] text-[#FFFFFF]"
      }`}
    >
      <svg viewBox="0 0 40 40" fill="none" className="h-7 w-7">
        <path
          d="M20 4 34 12 20 20 6 12 20 4Z"
          fill="currentColor"
          opacity=".95"
        />
        <path
          d="M7 19 20 27 33 19"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 26 20 34 33 26"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] ${
        light ? "text-[#B7D4E6]" : "text-[#1E5A6E]"
      }`}
    >
      <span
        className={`h-px w-8 ${
          light ? "bg-[#B7D4E6]" : "bg-[#6BA7A0]"
        }`}
      />
      {children}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="overflow-hidden bg-[#F4F7F8] text-[#0D2B45]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#0D2B45]/10 bg-[#F4F7F8]/95 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 px-5 py-4 sm:px-8"
        >
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex shrink-0 items-center gap-3"
          >
            <BrandMark />
            <span>
              <span className="block text-xl font-extrabold tracking-tight text-[#0D2B45]">
                TON
              </span>
              <span className="hidden text-xs text-[#526B78] sm:block">
                Tose Opportunities Network
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-7 lg:flex">
           
            <Link
    href="/"
    className="text-sm text-[#526B78] transition hover:text-[#0D2B45]"
  >
    Home
  </Link>


           
            <Link
              href="/opportunities"
              className="text-sm text-[#526B78] transition hover:text-[#0D2B45]"
            >
              Opportunities
            </Link>
            <a
              href="#how-it-works"
              className="text-sm text-[#526B78] transition hover:text-[#0D2B45]"
            >
              How it works
            </a>
            <a
              href="#why-ton"
              className="text-sm text-[#526B78] transition hover:text-[#0D2B45]"
            >
              Why TON
            </a>
            <Link
              href="/about"
              className="text-sm text-[#526B78] transition hover:text-[#0D2B45]"
            >
              About
            </Link>
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/login"
              className="rounded-full px-4 py-2.5 text-sm font-semibold text-[#0D2B45] transition hover:bg-[#E8F1F4]"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-[#0D2B45] px-5 py-3 text-sm font-semibold !text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#081E30]"
            >
              Get started <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* Mobile navigation button */}
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="ton-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D9E4E8] text-[#0D2B45] transition hover:bg-[#E8F1F4] lg:hidden"
          >
            {menuOpen ? (
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile navigation dropdown */}
        {menuOpen && (
          <div
            id="ton-mobile-menu"
            className="border-t border-[#D9E4E8] bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
          >
            <div className="mx-auto flex max-w-[1320px] flex-col">
              <Link
                href="/opportunities"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3.5 text-sm font-medium text-[#0D2B45] transition hover:bg-[#F4F7F8]"
              >
                Opportunities
              </Link>

              <a
                href="#how-it-works"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3.5 text-sm font-medium text-[#0D2B45] transition hover:bg-[#F4F7F8]"
              >
                How it works
              </a>

              <a
                href="#why-ton"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3.5 text-sm font-medium text-[#0D2B45] transition hover:bg-[#F4F7F8]"
              >
                Why TON
              </a>

              <Link
                href="/about"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3.5 text-sm font-medium text-[#0D2B45] transition hover:bg-[#F4F7F8]"
              >
                About
              </Link>

              <div className="my-2 border-t border-[#D9E4E8]" />

              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3.5 text-sm font-medium text-[#0D2B45] transition hover:bg-[#F4F7F8]"
              >
                Log in
              </Link>

              <Link
                href="/signup"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#0D2B45] px-4 py-3.5 text-sm font-bold !text-white transition hover:bg-[#081E30]"
              >
                Get started <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative isolate border-b border-[#0D2B45]/5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 top-24 h-72 w-72 rounded-full border border-[#6BA7A0]/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-32 h-56 w-56 rounded-full bg-[#B7D4E6]/35"
        />

        <div className="relative mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[.92fr_1.08fr] lg:gap-10 lg:py-24">
          <div className="relative z-10">
            <Eyebrow>Together, we rise</Eyebrow>

            <h1 className="mt-7 max-w-[650px] text-[clamp(3rem,6.1vw,5.8rem)] font-black leading-[.98] tracking-[-.065em] text-[#0D2B45]">
              Your potential deserves an{" "}
              <span className="relative inline-block text-[#1E5A6E]">
                opportunity.
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 -z-10 h-3 w-full -rotate-1 bg-[#6BA7A0]/40"
                />
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-[#526B78] sm:text-lg sm:leading-8">
              Opportunities are everywhere, but finding them isn't always
              easy. TON brings jobs, internships, scholarships, training and
              more into one place, helping you discover possibilities and take
              your next step with confidence.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/opportunities"
                style={{ backgroundColor: "#0D2B45", color: "#FFFFFF" }}
                className="inline-flex min-h-13 items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-bold transition hover:-translate-y-0.5 hover:opacity-90"
              >
                Explore opportunities <span aria-hidden="true">↗</span>
              </Link>

              <Link
                href="/signup"
                style={{ backgroundColor: "#FFFFFF", color: "#0D2B45" }}
                className="inline-flex min-h-13 items-center justify-center rounded-full border border-[#D9E4E8] px-7 py-4 text-sm font-bold transition hover:bg-[#E8F1F4]"
              >
                Get started
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium text-[#526B78]">
              <span className="inline-flex items-center gap-2">
                <span className="text-[#1E5A6E]">✳</span>
                Opportunities in one place
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-[#1E5A6E]">↗</span>
                Built around your goals
              </span>
            </div>
          </div>

          {/* Opportunity preview */}
          <div className="relative mx-auto w-full max-w-[620px] lg:ml-auto">
            <div
              aria-hidden="true"
              className="absolute -right-3 top-2 h-28 w-28 rounded-[2rem] bg-[#6BA7A0] sm:-right-5 sm:h-36 sm:w-36"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 h-28 w-28 rounded-full border border-[#1E5A6E]/35 sm:-left-8 sm:h-36 sm:w-36"
            />

            <div className="relative overflow-hidden rounded-[1.7rem] border border-[#D9E4E8] bg-white shadow-[0_25px_80px_rgba(13,43,69,0.12)] sm:rounded-[2rem]">
              <div className="flex items-center justify-between border-b border-[#D9E4E8] px-5 py-5 sm:px-7">
                <div className="flex items-center gap-3">
                  <BrandMark />
                  <div>
                    <p className="font-extrabold text-[#0D2B45]">
                      Your next chapter
                    </p>
                    <p className="mt-0.5 text-xs text-[#526B78]">
                      Opportunities worth exploring
                    </p>
                  </div>
                </div>
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#B7D4E6]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#6BA7A0]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0D2B45]" />
                </div>
              </div>

              <div className="p-4 sm:p-6">
                <div className="flex items-center gap-3 rounded-xl border border-[#D9E4E8] bg-[#F4F7F8] px-4 py-3.5">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5 shrink-0 text-[#1E5A6E]"
                  >
                    <circle
                      cx="10.8"
                      cy="10.8"
                      r="6.8"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="m16 16 4 4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="text-sm text-[#526B78]">
                    Imagine your next opportunity...
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-[#0D2B45] px-4 py-2 text-white">
                    Explore all
                  </span>
                  <span className="rounded-full bg-[#E8F1F4] px-4 py-2 text-[#0D2B45]">
                    Jobs
                  </span>
                  <span className="rounded-full bg-[#E8F1F4] px-4 py-2 text-[#0D2B45]">
                    Learning
                  </span>
                  <span className="rounded-full bg-[#E8F1F4] px-4 py-2 text-[#0D2B45]">
                    Funding
                  </span>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="flex min-h-44 flex-col rounded-2xl border border-[#D9E4E8] p-4 sm:p-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F1F4] text-xl text-[#1E5A6E]">
                      ◇
                    </span>
                    <p className="mt-5 text-xs font-bold uppercase tracking-wide text-[#1E5A6E]">
                      Learning & funding
                    </p>
                    <h2 className="mt-2 font-bold leading-6 text-[#0D2B45]">
                      Continue your education
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-[#526B78]">
                      Explore scholarships and practical courses.
                    </p>
                  </div>

                  <div className="flex min-h-44 flex-col rounded-2xl bg-[#0D2B45] p-4 text-white sm:p-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-xl text-[#B7D4E6]">
                      ↗
                    </span>
                    <p className="mt-5 text-xs font-bold uppercase tracking-wide text-[#B7D4E6]">
                      Skills & careers
                    </p>
                    <h2 className="mt-2 font-bold leading-6">
                      Grow your digital toolkit
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-white/75">
                      Build skills and discover new career possibilities.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-4 rounded-xl bg-[#DCC8AA]/35 p-4">
                  <div>
                    <p className="text-sm font-bold text-[#0D2B45]">
                      A good next step changes things.
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#526B78]">
                      Discover what could be possible for you.
                    </p>
                  </div>
                  <span aria-hidden="true" className="text-2xl text-[#1E5A6E]">
                    ↗
                  </span>
                </div>
              </div>
            </div>

            <p className="relative mt-5 text-center text-xs text-[#526B78]">
              A place to discover possibilities, one step at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Opportunities */}
      <section id="opportunities" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid gap-5 md:grid-cols-[1.2fr_.8fr] md:items-end">
            <div>
              <Eyebrow>Explore what's possible</Eyebrow>
              <h2 className="mt-5 max-w-2xl text-3xl font-black leading-tight tracking-[-.045em] text-[#0D2B45] sm:text-5xl">
                Find your next opportunity.
              </h2>
            </div>
            <p className="max-w-xl leading-7 text-[#526B78] md:justify-self-end">
              From education and employment to entrepreneurship and personal
              development, discover opportunities that can help you move
              forward.
            </p>
          </div>

          <div className="mt-10 grid gap-0 border-l border-t border-[#D9E4E8] sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.number}
                href={category.href}
                className="group flex min-h-64 flex-col border-b border-r border-[#D9E4E8] p-6 transition hover:bg-[#F4F7F8] sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${
                      category.accent === "gold"
                        ? "bg-[#DCC8AA]/45 text-[#1E5A6E]"
                        : category.accent === "blue"
                          ? "bg-[#B7D4E6]/40 text-[#0D2B45]"
                          : category.accent === "seafoam"
                            ? "bg-[#6BA7A0]/20 text-[#1E5A6E]"
                            : "bg-[#E8F1F4] text-[#1E5A6E]"
                    }`}
                  >
                    {category.icon}
                  </span>
                  <span className="text-xs font-bold tracking-widest text-[#9BAEB8]">
                    {category.number}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-bold text-[#0D2B45]">
                  {category.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-[#526B78]">
                  {category.description}
                </p>
                <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-bold text-[#1E5A6E]">
                  Explore{" "}
                  <span className="transition group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="relative overflow-hidden bg-[#0D2B45] py-20 text-white sm:py-24"
      >
        <div
          aria-hidden="true"
          className="absolute -left-24 bottom-0 h-72 w-72 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -left-10 bottom-10 h-44 w-44 rounded-full border border-white/10"
        />

        <div className="relative mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <Eyebrow light>How TON works</Eyebrow>
            <h2 className="mt-5 max-w-lg text-3xl font-black leading-tight tracking-[-.045em] sm:text-5xl">
              A simpler path from possibility to progress.
            </h2>
            <p className="mt-5 max-w-md leading-7 text-white/70">
              Instead of searching across countless platforms, discover
              opportunities in one place, find what fits and take your next
              step. Your journey starts wherever you are today.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-white/15 bg-white/[0.045] p-5 transition hover:bg-white/[0.08] sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#6BA7A0] text-xl text-[#0D2B45]">
                    {step.icon}
                  </span>
                  <span className="text-2xl font-black text-white/25">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-7 text-lg font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why TON */}
      <section id="why-ton" className="bg-[#E8F1F4] py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <Eyebrow>Why TON matters</Eyebrow>
            <h2 className="mt-5 max-w-md text-3xl font-black leading-tight tracking-[-.045em] text-[#0D2B45] sm:text-5xl">
              More possibilities. A clearer way forward.
            </h2>
            <p className="mt-5 max-w-md leading-7 text-[#526B78]">
              Too many opportunities remain out of reach simply because
              people don't know where to find them. TON makes discovery easier
              and helps young people access information that can support their
              next steps.
            </p>
            <div className="mt-7 inline-flex items-center gap-3 rounded-xl border border-[#0D2B45]/10 bg-white px-4 py-3 text-sm font-bold text-[#0D2B45] shadow-sm">
              <span className="text-xl text-[#1E5A6E]">✳</span>
              Built around real next steps
            </div>
          </div>

          <div>
            {benefits.map((benefit) => (
              <article
                key={benefit.number}
                className="grid gap-3 border-t border-[#0D2B45]/15 py-7 sm:grid-cols-[52px_1fr] sm:gap-5 sm:py-8"
              >
                <span className="text-sm font-black text-[#1E5A6E]">
                  {benefit.number}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-[#0D2B45]">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 max-w-xl leading-7 text-[#526B78]">
                    {benefit.description}
                  </p>
                </div>
              </article>
            ))}
            <div className="border-t border-[#0D2B45]/15" />
          </div>
        </div>
      </section>

      {/* About / call to action */}
      <section
        id="about"
        className="bg-[#F4F7F8] px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[2rem] bg-[#081E30] px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="absolute -left-20 -top-24 h-64 w-64 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full border border-[#6BA7A0]/25"
          />
          <div className="relative mx-auto max-w-3xl">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6BA7A0] text-xl text-[#0D2B45]">
              ↗
            </span>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-[#B7D4E6]">
              Together, we rise
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-[-.04em] sm:text-5xl">
              Your next chapter starts with one opportunity.
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-white/70">
              There is more out there for you to discover. Start exploring
              opportunities, find useful resources and take a step towards
              what comes next.
            </p>

            <Link
              href="/signup"
              className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-[#6BA7A0] px-7 py-4 text-sm font-bold text-[#0D2B45] transition hover:-translate-y-0.5 hover:bg-[#8BBDB5]"
            >
              Join TON <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#081E30] text-white">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark light />
              <span>
                <span className="block text-lg font-extrabold">TON</span>
                <span className="block text-xs text-white/60">
                  Tose Opportunities Network
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/65">
              Bringing opportunities closer to young people and helping them
              discover possibilities for learning, work and growth.
            </p>
            <p className="mt-4 text-sm font-bold text-[#B7D4E6]">
              Together, We Rise.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-white/45">
              Explore
            </h2>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-white/75">
              <Link
                className="transition hover:text-[#B7D4E6]"
                href="/opportunities"
              >
                Opportunities
              </Link>
              <a
                className="transition hover:text-[#B7D4E6]"
                href="#how-it-works"
              >
                How it works
              </a>
              <a
                className="transition hover:text-[#B7D4E6]"
                href="#why-ton"
              >
                Why TON
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-white/45">
              Tose Opportunities Network
            </h2>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-white/75">
              <Link
                className="transition hover:text-[#B7D4E6]"
                href="/about"
              >
                About TON
              </Link>
              <Link
                className="transition hover:text-[#B7D4E6]"
                href="/login"
              >
                Log in
              </Link>
              <Link
                className="transition hover:text-[#B7D4E6]"
                href="/signup"
              >
                Get started
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-5 text-xs text-white/45 sm:px-8 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Tose Opportunities Network.</p>
            <p>Designed for opportunity, access and progress.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
