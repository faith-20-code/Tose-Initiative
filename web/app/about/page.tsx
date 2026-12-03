"use client";

import Link from "next/link";
import { useState } from "react";

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
        light ? "bg-white text-[#0D2B45]" : "bg-[#0D2B45] text-white"
      }`}
    >
      <svg viewBox="0 0 40 40" fill="none" className="h-7 w-7">
        <path d="M20 4 34 12 20 20 6 12 20 4Z" fill="currentColor" opacity=".95" />
        <path d="M7 19 20 27 33 19M7 26 20 34 33 26" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] ${light ? "text-[#B7D4E6]" : "text-[#1E5A6E]"}`}>
      <span className={`h-px w-8 ${light ? "bg-[#B7D4E6]" : "bg-[#6BA7A0]"}`} />
      {children}
    </div>
  );
}

const focusAreas = [
  {
    number: "01",
    symbol: "↗",
    title: "Opportunities",
    description: "Explore jobs, internships, scholarships, training programmes, volunteering and entrepreneurship opportunities.",
  },
  {
    number: "02",
    symbol: "◎",
    title: "Skills and development",
    description: "Find learning resources and practical guidance that can help you strengthen your abilities and prepare for what comes next.",
  },
  {
    number: "03",
    symbol: "⌖",
    title: "Career direction",
    description: "Discover information and resources that can help you understand different pathways and make informed next-step decisions.",
  },
  {
    number: "04",
    symbol: "✳",
    title: "Connections and community",
    description: "Explore ways to learn from others, find mentorship and become part of a community that encourages growth.",
  },
];

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Explore opportunities and resources gathered in one accessible place.",
  },
  {
    number: "02",
    title: "Explore your options",
    description: "Consider what aligns with your interests, skills, qualifications and goals.",
  },
  {
    number: "03",
    title: "Take your next step",
    description: "Use the information and resources available to prepare, apply and keep moving forward.",
  },
];

export default function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="overflow-hidden bg-[#F4F7F8] text-[#0D2B45]">
      <header className="sticky top-0 z-50 border-b border-[#0D2B45]/10 bg-[#F4F7F8]/95 backdrop-blur-xl">
        <nav aria-label="Main navigation" className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" onClick={() => setMenuOpen(false)} className="flex shrink-0 items-center gap-3">
            <BrandMark />
            <span>
              <span className="block text-xl font-extrabold tracking-tight">TON</span>
              <span className="hidden text-xs text-[#526B78] sm:block">Tose Opportunities Network</span>
            </span>
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            <Link href="/" className="text-sm font-semibold text-[#526B78] transition hover:text-[#0D2B45]">Home</Link>
            <Link href="/opportunities" className="text-sm text-[#526B78] transition hover:text-[#0D2B45]">Opportunities</Link>
            <Link href="/#how-it-works" className="text-sm text-[#526B78] transition hover:text-[#0D2B45]">How it works</Link>
            <Link href="/#why-ton" className="text-sm text-[#526B78] transition hover:text-[#0D2B45]">Why TON</Link>
            <Link href="/about" aria-current="page" className="text-sm font-bold text-[#1E5A6E]">About</Link>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/login" className="rounded-full px-4 py-2.5 text-sm font-semibold transition hover:bg-[#E8F1F4]">Log in</Link>
            <Link href="/signup" className="inline-flex items-center gap-2 rounded-full bg-[#0D2B45] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#081E30]">Get started <span aria-hidden="true">↗</span></Link>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="ton-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D9E4E8] text-[#0D2B45] transition hover:bg-[#E8F1F4] lg:hidden"
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></svg>
            )}
          </button>
        </nav>

        {menuOpen && (
          <div id="ton-mobile-menu" className="border-t border-[#D9E4E8] bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
            <div className="mx-auto flex max-w-[1320px] flex-col">
              <Link href="/" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3.5 text-sm font-medium hover:bg-[#F4F7F8]">Home</Link>
              <Link href="/opportunities" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3.5 text-sm font-medium hover:bg-[#F4F7F8]">Opportunities</Link>
              <Link href="/#how-it-works" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3.5 text-sm font-medium hover:bg-[#F4F7F8]">How it works</Link>
              <Link href="/#why-ton" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3.5 text-sm font-medium hover:bg-[#F4F7F8]">Why TON</Link>
              <Link href="/about" onClick={() => setMenuOpen(false)} aria-current="page" className="rounded-xl bg-[#E8F1F4] px-4 py-3.5 text-sm font-bold text-[#1E5A6E]">About</Link>
              <div className="my-2 border-t border-[#D9E4E8]" />
              <Link href="/login" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3.5 text-sm font-medium hover:bg-[#F4F7F8]">Log in</Link>
              <Link href="/signup" onClick={() => setMenuOpen(false)} className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#0D2B45] px-4 py-3.5 text-sm font-bold text-white hover:bg-[#081E30]">Get started <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        )}
      </header>

      <section className="relative isolate overflow-hidden border-b border-[#0D2B45]/5 bg-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-[#6BA7A0]/30" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-16 h-64 w-64 rounded-full bg-[#B7D4E6]/25" />
        <div className="relative mx-auto grid max-w-[1320px] gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div>
            <Eyebrow>Get to know us</Eyebrow>
            <h1 className="mt-7 max-w-3xl text-[clamp(2.8rem,5.8vw,5.4rem)] font-black leading-[1.02] tracking-[-.06em]">
              Bringing opportunities <span className="text-[#1E5A6E]">closer</span> to you.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-[#526B78] sm:text-lg">
              Tose Opportunities Network (TON) is a platform created to help young people discover opportunities, access useful resources and explore pathways towards learning, employment and personal growth.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/opportunities" className="inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-[#0D2B45] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#1E5A6E]">Explore opportunities <span aria-hidden="true">↗</span></Link>
              <Link href="/signup" className="inline-flex min-h-13 items-center justify-center rounded-full border border-[#D9E4E8] bg-white px-7 py-4 text-sm font-bold text-[#0D2B45] transition hover:bg-[#E8F1F4]">Join TON</Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[510px]">
            <div className="relative overflow-hidden rounded-[2rem] bg-[#0D2B45] p-7 text-white shadow-[0_25px_80px_rgba(13,43,69,0.15)] sm:p-9">
              <div aria-hidden="true" className="absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/15" />
              <div aria-hidden="true" className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full border border-[#6BA7A0]/30" />
              <div className="relative">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6BA7A0] text-2xl text-[#0D2B45]">✳</span>
                <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-[#B7D4E6]">Our purpose</p>
                <h2 className="mt-4 text-3xl font-black leading-tight tracking-[-.04em] sm:text-4xl">Potential is everywhere. Opportunity should be easier to find.</h2>
                <p className="mt-5 leading-7 text-white/70">We want more young people to know what is possible and where to begin.</p>
                <div className="mt-9 border-t border-white/15 pt-5">
                  <p className="text-sm font-bold text-[#B7D4E6]">TOGETHER, WE RISE.</p>
                  <p className="mt-1 text-xs text-white/55">Tose Opportunities Network</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <Eyebrow>Why we exist</Eyebrow>
            <h2 className="mt-5 max-w-lg text-3xl font-black leading-tight tracking-[-.045em] sm:text-5xl">Finding opportunities shouldn't feel like searching for a needle in a haystack.</h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-[#526B78]">
            <p>Young people have ambitions, ideas and abilities, but finding the right opportunities can be difficult. Information is often spread across websites, social media pages, organisations and different communities.</p>
            <p>When information is scattered, it can be hard to know where to look, which opportunities are relevant or when to take action. Sometimes, people miss possibilities simply because they never came across them.</p>
            <p className="font-semibold text-[#0D2B45]">TON exists to make discovery easier by bringing useful opportunity information and development resources into one accessible place.</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <Eyebrow>What we do</Eyebrow>
            <h2 className="mt-5 text-3xl font-black leading-tight tracking-[-.045em] sm:text-5xl">More than finding a listing. A place to explore your next steps.</h2>
            <p className="mt-5 max-w-xl leading-7 text-[#526B78]">TON brings together different kinds of opportunities and helpful resources so young people can explore possibilities for their education, careers and personal development.</p>
          </div>
          <div className="mt-12 grid gap-0 border-l border-t border-[#D9E4E8] sm:grid-cols-2">
            {focusAreas.map((area) => (
              <article key={area.number} className="border-b border-r border-[#D9E4E8] p-7 transition hover:bg-[#F4F7F8] sm:p-9">
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F1F4] text-xl text-[#1E5A6E]">{area.symbol}</span>
                  <span className="text-xs font-bold tracking-widest text-[#9BAEB8]">{area.number}</span>
                </div>
                <h3 className="mt-7 text-xl font-bold">{area.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-[#526B78]">{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#E8F1F4] py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-5 max-w-lg text-3xl font-black leading-tight tracking-[-.045em] sm:text-5xl">A clearer way to move from discovery to action.</h2>
            <p className="mt-5 max-w-md leading-7 text-[#526B78]">Whether you are exploring your options or already know what you want to pursue, TON gives you a place to begin.</p>
          </div>
          <div className="border-t border-[#0D2B45]/15">
            {steps.map((step) => (
              <article key={step.number} className="grid gap-3 border-b border-[#0D2B45]/15 py-7 sm:grid-cols-[60px_1fr] sm:gap-5 sm:py-8">
                <span className="text-sm font-black text-[#1E5A6E]">{step.number}</span>
                <div>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 max-w-xl leading-7 text-[#526B78]">{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>Our vision</Eyebrow>
            <h2 className="mt-5 max-w-xl text-3xl font-black leading-tight tracking-[-.045em] sm:text-5xl">A future where potential is not limited by access to information.</h2>
          </div>
          <div className="rounded-[2rem] bg-[#0D2B45] p-8 text-white sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B7D4E6]">Our mission</p>
            <p className="mt-4 text-xl font-semibold leading-8 sm:text-2xl">To make opportunities and useful development resources easier for young people to discover, understand and act on.</p>
            <div className="mt-8 border-t border-white/15 pt-6">
              <p className="text-sm leading-7 text-white/70">We believe that when young people have better access to information and pathways for growth, they are better positioned to shape their futures and contribute to their communities.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F7F8] px-5 py-16 sm:px-8 sm:py-20">
        <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[2rem] bg-[#081E30] px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <div aria-hidden="true" className="absolute -left-20 -top-24 h-64 w-64 rounded-full border border-white/10" />
          <div aria-hidden="true" className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full border border-[#6BA7A0]/25" />
          <div className="relative mx-auto max-w-3xl">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6BA7A0] text-xl text-[#0D2B45]">↗</span>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-[#B7D4E6]">Together, we rise</p>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-[-.04em] sm:text-5xl">Your next chapter starts with one opportunity.</h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-white/70">Explore what is possible, find useful resources and take a step towards what comes next.</p>
            <Link href="/signup" className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-[#6BA7A0] px-7 py-4 text-sm font-bold text-[#0D2B45] transition hover:-translate-y-0.5 hover:bg-[#8BBDB5]">Join TON <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <footer className="bg-[#081E30] text-white">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark light />
              <span><span className="block text-lg font-extrabold">TON</span><span className="block text-xs text-white/60">Tose Opportunities Network</span></span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/65">Bringing opportunities closer to young people and helping them discover possibilities for learning, work and growth.</p>
            <p className="mt-4 text-sm font-bold text-[#B7D4E6]">Together, We Rise.</p>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-white/45">Explore</h2>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-white/75">
              <Link className="transition hover:text-[#B7D4E6]" href="/opportunities">Opportunities</Link>
              <Link className="transition hover:text-[#B7D4E6]" href="/#how-it-works">How it works</Link>
              <Link className="transition hover:text-[#B7D4E6]" href="/#why-ton">Why TON</Link>
            </div>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-white/45">Tose Opportunities Network</h2>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-white/75">
              <Link className="transition hover:text-[#B7D4E6]" href="/about">About TON</Link>
              <Link className="transition hover:text-[#B7D4E6]" href="/login">Log in</Link>
              <Link className="transition hover:text-[#B7D4E6]" href="/signup">Get started</Link>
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
