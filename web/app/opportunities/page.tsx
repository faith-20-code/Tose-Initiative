
"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { createClient } from "@/lib/supabase/client";

const categories = [
  "All opportunities",
  "Scholarships",
  "Jobs",
  "Internships",
  "Courses",
  "Entrepreneurship",
  "Volunteering",
];

const opportunities = [
  {
    id: "demo-1",
    title: "Software Development Internship",
    provider: "Mavambo Digital",
    category: "Internships",
    location: "Harare, Zimbabwe",
    arrangement: "Hybrid",
    benefit: "Paid internship",
    deadline: "28 January 2027",
    description:
      "Build real-world web applications with a supportive development team. Develop your skills in JavaScript, React and teamwork.",
    eligibility:
      "Current computing students or recent graduates with foundational JavaScript skills.",
    added: 2,
    icon: "building",
    color: "blue",
  },
  {
    id: "demo-2",
    title: "Undergraduate Excellence Scholarship",
    provider: "Kusasa Education Fund",
    category: "Scholarships",
    location: "Southern Africa",
    arrangement: "On-site",
    benefit: "Fully funded",
    deadline: "15 February 2027",
    description:
      "Financial support for eligible undergraduate students pursuing higher education. The programme aims to support students with academic potential and a commitment to their communities.",
    eligibility:
      "Undergraduate students who meet the academic and financial eligibility requirements of the programme.",
    added: 1,
    icon: "graduation",
    color: "orange",
  },
  {
    id: "demo-3",
    title: "Digital Marketing Associate",
    provider: "Nhaka Creative Studio",
    category: "Jobs",
    location: "Harare, Zimbabwe",
    arrangement: "On-site",
    benefit: "Paid · Full-time",
    deadline: "24 January 2027",
    description:
      "Support digital campaigns, create engaging content and help businesses strengthen their online presence.",
    eligibility:
      "Applicants with an interest in digital marketing, communication and social media.",
    added: 0,
    icon: "briefcase",
    color: "green",
  },
  {
    id: "demo-4",
    title: "Introduction to Data Analytics",
    provider: "Open Path Learning",
    category: "Courses",
    location: "Online · International",
    arrangement: "Remote",
    benefit: "Free course",
    deadline: "10 March 2027",
    description:
      "Develop foundational data analytics skills through practical exercises and guided learning. Explore data preparation, visualisation and analytical thinking.",
    eligibility:
      "Open to beginners interested in developing data analytics skills.",
    added: 0,
    icon: "book",
    color: "purple",
  },
  {
    id: "demo-5",
    title: "Youth Enterprise Launchpad",
    provider: "Tanga Enterprise Hub",
    category: "Entrepreneurship",
    location: "Bulawayo, Zimbabwe",
    arrangement: "Hybrid",
    benefit: "Grant support",
    deadline: "20 February 2027",
    description:
      "A development programme supporting young entrepreneurs with business training, mentorship and guidance to develop their ideas.",
    eligibility:
      "Young people with an early-stage business idea or an interest in entrepreneurship.",
    added: 0,
    icon: "lightbulb",
    color: "pink",
  },
  {
    id: "demo-6",
    title: "Community Learning Volunteer",
    provider: "Together Learning Initiative",
    category: "Volunteering",
    location: "Mutare, Zimbabwe",
    arrangement: "On-site",
    benefit: "Unpaid · Part-time",
    deadline: "8 February 2027",
    description:
      "Contribute to community learning initiatives and help create supportive educational experiences for young people.",
    eligibility:
      "Applicants interested in community development, education and volunteering.",
    added: 0,
    icon: "heart",
    color: "teal",
  },
];

type Opportunity = (typeof opportunities)[number];

function BrandMark() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-3">
      <span className="text-[38px] font-black tracking-[-0.09em] text-white">
        ton<span className="text-[#E9B747]">.</span>
      </span>
      <span className="border-l border-white/25 pl-3 text-[9px] font-medium uppercase leading-4 tracking-wide text-[#D5E3EC]">
        Tose Opportunities
        <br />
        Network
      </span>
    </Link>
  );
}

function CategoryIcon({
  type,
  color,
}: {
  type: string;
  color: string;
}) {
  const colors: Record<string, string> = {
    blue: "bg-[#EAF1FF] text-[#4778D5]",
    orange: "bg-[#F9ECE8] text-[#C47D5E]",
    green: "bg-[#EAF3ED] text-[#5E8A70]",
    purple: "bg-[#F0EBFC] text-[#9071C5]",
    pink: "bg-[#FCEDEF] text-[#D06D7B]",
    teal: "bg-[#E8F4F5] text-[#57949A]",
  };

  const paths: Record<string, React.ReactNode> = {
    building: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M9 20v-5h6v5M8 8h2m4 0h2m-8 4h2m4 0h2" />
      </>
    ),
    graduation: (
      <>
        <path d="m2 9 10-5 10 5-10 5L2 9Z" />
        <path d="M6 11v5c3 3 9 3 12 0v-5M22 9v6" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" />
      </>
    ),
    book: (
      <>
        <path d="M12 7v14M12 7C9 4 5 4 3 5v14c3-1 6-1 9 2M12 7c3-3 7-3 9-2v14c-3-1-6-1-9 2" />
      </>
    ),
    lightbulb: (
      <>
        <path d="M9 18h6m-5 4h4m-6-8a7 7 0 1 1 8 0c-1 1-1 2-1 4h-4c0-2 0-3-1-4Z" />
      </>
    ),
    heart: (
      <path d="M20.8 8.5c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11a4.5 4.5 0 0 1 8.8-1.3 4.5 4.5 0 0 1 8.8 1.3Z" />
    ),
  };

  return (
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${colors[color]}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        {paths[type]}
      </svg>
    </div>
  );
}

function OpportunityModal({
  opportunity,
  onClose,
}: {
  opportunity: Opportunity;
  onClose: () => void;
}) {
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#102A40]/55 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="opportunity-title"
        className="relative my-auto max-h-[94vh] w-full max-w-[720px] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-9"
      >
        <button
          onClick={onClose}
          aria-label="Close opportunity details"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg bg-[#F1F5F8] text-xl text-[#607786] transition hover:bg-[#E3EBF1]"
        >
          ×
        </button>

        <div className="pr-10">
          <span className="inline-block rounded-md bg-[#EAF1FA] px-3 py-1.5 text-xs font-semibold text-[#28649A]">
            {opportunity.category === "Courses"
              ? "Courses & Training"
              : opportunity.category}
          </span>

          <h2
            id="opportunity-title"
            className="mt-5 text-2xl font-bold leading-tight text-[#153956] sm:text-3xl"
          >
            {opportunity.title}
          </h2>

          <p className="mt-2 text-sm text-[#718594]">
            {opportunity.provider} · Sample
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-[#E8DCC8] bg-[#FCF8F0] p-4 text-xs leading-6 text-[#987B56]">
          <strong className="text-[#805D32]">Demonstration listing.</strong>{" "}
          This fictional opportunity is for demonstration only. It has not
          been verified and is not accepting applications.
        </div>

        <div className="mt-6 grid gap-4 rounded-xl bg-[#F4F7FA] p-5 sm:grid-cols-2">
          <div className="flex items-center gap-3 text-sm text-[#526B78]">
            <span>⌖</span>
            {opportunity.location}
          </div>
          <div className="flex items-center gap-3 text-sm text-[#526B78]">
            <span>▣</span>
            {opportunity.arrangement}
          </div>
          <div className="flex items-center gap-3 text-sm text-[#526B78]">
            <span>◇</span>
            {opportunity.benefit}
          </div>
          <div className="flex items-center gap-3 text-sm text-[#526B78]">
            <span>◷</span>
            Closes {opportunity.deadline}
          </div>
        </div>

        <div className="mt-7 space-y-7">
          <section>
            <h3 className="font-bold text-[#153956]">
              About this opportunity
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#718594]">
              {opportunity.description}
            </p>
          </section>

          <section>
            <h3 className="font-bold text-[#153956]">Who can apply?</h3>
            <p className="mt-3 text-sm leading-7 text-[#718594]">
              {opportunity.eligibility}
            </p>
          </section>

          <section>
            <h3 className="font-bold text-[#153956]">
              Why it may be relevant
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#718594]">
              Explore this opportunity if its field, pathway and location
              align with your goals. This is a potential match only; confirm
              all requirements with the original provider.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-[#153956]">How to apply</h3>
            <p className="mt-3 text-sm leading-7 text-[#718594]">
              An original application link has not been provided for this
              demonstration listing. Real TON listings will direct you to the
              original provider's application page.
            </p>
          </section>
        </div>

        <div className="mt-8 border-t border-[#E5EBF0] pt-5">
          <button
            onClick={onClose}
            className="w-full rounded-lg bg-[#23649A] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#153956]"
          >
            Close details
          </button>
        </div>
      </div>
    </div>
  );
}

function OpportunitiesContent({ isLoggedIn }: { isLoggedIn: boolean }) {
  const searchParams = useSearchParams();
  // The same opportunities page supports both public and dashboard layouts.
  // The dashboard sidebar adds ?view=dashboard to request the workspace layout.
  const dashboardLayout = searchParams.get("view") === "dashboard";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All opportunities");
  const [location, setLocation] = useState("All locations");
  const [arrangement, setArrangement] = useState("All arrangements");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("Recommended for you");
  const [selectedOpportunity, setSelectedOpportunity] =
    useState<Opportunity | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    const requestedCategory = searchParams.get("category");

    const matchingCategory = categories.find(
      (item) => item.toLowerCase() === requestedCategory?.toLowerCase()
    );

    setCategory(matchingCategory || "All opportunities");
  }, [searchParams]);

  // Open a specific opportunity when arriving from a dashboard recommendation.
  useEffect(() => {
    const requestedOpportunity = searchParams.get("opportunity");

    if (!requestedOpportunity) return;

    const matchingOpportunity = opportunities.find(
      (item) => item.id === requestedOpportunity
    );

    if (matchingOpportunity) {
      setSelectedOpportunity(matchingOpportunity);
    }
  }, [searchParams]);

  const filteredOpportunities = useMemo(() => {
    let results = opportunities.filter((opportunity) => {
      const searchMatch = `${opportunity.title} ${opportunity.provider} ${opportunity.description} ${opportunity.category}`
        .toLowerCase()
        .includes(search.toLowerCase().trim());

      const categoryMatch =
        category === "All opportunities" ||
        opportunity.category === category;

      const locationMatch =
        location === "All locations" ||
        (location === "Zimbabwe"
          ? opportunity.location.includes("Zimbabwe")
          : location === "International"
            ? !opportunity.location.includes("Zimbabwe") &&
              opportunity.location !== "Remote" &&
              opportunity.location !== "Online"
            : location === "Remote or online"
              ? opportunity.arrangement === "Remote"
              : opportunity.location === location);

      const arrangementMatch =
        arrangement === "All arrangements" ||
        opportunity.arrangement === arrangement;

      return (
        searchMatch &&
        categoryMatch &&
        locationMatch &&
        arrangementMatch
      );
    });

    if (sortBy === "Recently added") {
      results = [...results].sort((a, b) => b.added - a.added);
    }

    if (sortBy === "Closing soon") {
      results = [...results].sort(
        (a, b) =>
          new Date(a.deadline).getTime() -
          new Date(b.deadline).getTime()
      );
    }

    return results;
  }, [search, category, location, arrangement, sortBy]);

  function clearFilters() {
    setSearch("");
    setCategory("All opportunities");
    setLocation("All locations");
    setArrangement("All arrangements");
    setSortBy("Recommended for you");
    window.history.replaceState(
      null,
      "",
      dashboardLayout ? "/opportunities?view=dashboard" : "/opportunities"
    );
  }

  function selectCategory(item: string) {
    setCategory(item);

    const params = new URLSearchParams();
    if (dashboardLayout) params.set("view", "dashboard");
    if (item !== "All opportunities") params.set("category", item);

    const query = params.toString();
    const url = query ? `/opportunities?${query}` : "/opportunities";

    window.history.replaceState(null, "", url);
  }

  const page = (
    <main className="min-h-screen bg-[#F5F8FB] text-[#153956]">
      {/* Public navigation */}
      {!dashboardLayout && (
      <header className="sticky top-0 z-50 border-b border-[#E0E8EF] bg-white">
        <nav className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between gap-5 px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="text-3xl font-black tracking-tighter text-[#153956]">
              ton<span className="text-[#E9B747]">.</span>
            </span>
            <span className="hidden border-l border-[#D9E4E8] pl-3 text-[9px] font-semibold uppercase leading-4 tracking-wide text-[#607786] sm:block">
              Tose Opportunities
              <br />
              Network
            </span>
          </Link>

          <div className="hidden items-center gap-7 text-xs font-medium md:flex">
            <Link href="/" className="text-[#718594] hover:text-[#153956]">
              Home
            </Link>
            <Link
              href="/opportunities"
              className="font-semibold text-[#23649A]"
            >
              Opportunities
            </Link>
            <Link
              href="/#how-it-works"
              className="text-[#718594] hover:text-[#153956]"
            >
              How it works
            </Link>
            <Link
              href="/#why-ton"
              className="text-[#718594] hover:text-[#153956]"
            >
              Why TON
            </Link>
            <Link
              href="/#about"
              className="text-[#718594] hover:text-[#153956]"
            >
              About
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-lg px-4 py-2.5 text-xs font-semibold text-[#526B78] hover:text-[#153956] sm:inline-flex"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-[#23649A] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#153956] sm:px-5"
            >
              Join TON
            </Link>
          </div>
        </nav>
      </header>
      )}

      {/* Page introduction */}
      <section className="mx-auto max-w-[1600px] px-5 pb-8 pt-10 sm:px-8 sm:pt-12">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B68B45]">
          A world of possibility
        </p>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#153956] sm:text-4xl">
          Find opportunities that move you forward.
        </h1>

        <p className="mt-3 text-sm text-[#718594]">
          Your next step could be closer than you think. Start exploring.
        </p>
      </section>

      {/* Search and results */}
      <section className="mx-auto max-w-[1600px] px-5 pb-10 sm:px-8">
        {/* Search */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8293A0]"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>

            <input
              id="opportunity-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search scholarships, jobs, internships, programmes..."
              className="h-[54px] w-full rounded-xl border border-[#DCE5EB] bg-white pl-12 pr-4 text-sm text-[#153956] outline-none transition placeholder:text-[#8293A0] focus:border-[#6BA7A0] focus:ring-2 focus:ring-[#6BA7A0]/10"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className={`flex h-[54px] items-center justify-center gap-3 rounded-xl border px-5 text-sm font-semibold transition ${
              showFilters
                ? "border-[#23649A] bg-[#EAF2FA] text-[#23649A]"
                : "border-[#DCE5EB] bg-white text-[#526B78] hover:border-[#B8CCDE]"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <path d="M4 7h9m4 0h3M4 17h3m4 0h9M13 4v6M7 14v6" />
            </svg>
            Filters
            <span className="text-xs">{showFilters ? "−" : "+"}</span>
          </button>
        </div>

        {/* Expandable filters */}
        {showFilters && (
          <div className="mt-4 grid gap-4 rounded-xl border border-[#E0E8EF] bg-white p-5 sm:grid-cols-3">
            <div>
              <label
                htmlFor="location-filter"
                className="mb-2 block text-xs font-semibold text-[#526B78]"
              >
                Location
              </label>
              <select
                id="location-filter"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                className="h-11 w-full rounded-lg border border-[#DCE5EB] bg-white px-3 text-sm outline-none focus:border-[#6BA7A0]"
              >
                <option>All locations</option>
                <option>Zimbabwe</option>
                <option>Harare, Zimbabwe</option>
                <option>Bulawayo, Zimbabwe</option>
                <option>Mutare, Zimbabwe</option>
                <option>International</option>
                <option>Remote or online</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="arrangement-filter"
                className="mb-2 block text-xs font-semibold text-[#526B78]"
              >
                Work arrangement
              </label>
              <select
                id="arrangement-filter"
                value={arrangement}
                onChange={(event) => setArrangement(event.target.value)}
                className="h-11 w-full rounded-lg border border-[#DCE5EB] bg-white px-3 text-sm outline-none focus:border-[#6BA7A0]"
              >
                <option>All arrangements</option>
                <option>Remote</option>
                <option>Hybrid</option>
                <option>On-site</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="h-11 w-full rounded-lg border border-[#DCE5EB] text-sm font-semibold text-[#526B78] transition hover:bg-[#F5F8FB]"
              >
                Clear all filters
              </button>
            </div>
          </div>
        )}

        {/* Category filters */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => selectCategory(item)}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-medium transition ${
                category === item
                  ? "border-[#153956] bg-[#153956] text-white"
                  : "border-[#DCE5EB] bg-white text-[#607786] hover:border-[#A9C3D5] hover:text-[#153956]"
              }`}
            >
              {item === "Courses" ? "Training" : item}
            </button>
          ))}
        </div>

        {/* Results information and sorting */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <p className="text-xs text-[#718594]">
              <strong className="font-semibold text-[#526B78]">
                {filteredOpportunities.length}
              </strong>{" "}
              {filteredOpportunities.length === 1
                ? "opportunity"
                : "opportunities"}
            </p>
            <span className="rounded bg-[#FFF7E9] px-2 py-1 text-[9px] font-medium text-[#B87927]">
              Demonstration data
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#718594]">
            <label htmlFor="sort-opportunities">Sort by</label>
            <select
              id="sort-opportunities"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="max-w-[165px] bg-transparent font-semibold text-[#526B78] outline-none"
            >
              <option>Recommended for you</option>
              <option>Recently added</option>
              <option>Closing soon</option>
            </select>
          </div>
        </div>

        {/* Opportunity cards */}
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredOpportunities.map((opportunity) => (
            <article
              key={opportunity.id}
              className="group flex min-h-[285px] flex-col rounded-xl border border-[#E0E8EF] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#B8CCDE] hover:shadow-md sm:p-6"
            >
              <div className="flex items-start justify-between">
                <CategoryIcon
                  type={opportunity.icon}
                  color={opportunity.color}
                />
                <button
                  type="button"
                  aria-label={
                    savedIds.includes(opportunity.id)
                      ? "Remove saved opportunity"
                      : isLoggedIn
                        ? "Save this opportunity"
                        : "Sign in to save this opportunity"
                  }
                  title={
                    isLoggedIn
                      ? savedIds.includes(opportunity.id)
                        ? "Remove from saved (session only)"
                        : "Save opportunity (session only)"
                      : "Sign in to save opportunities"
                  }
                  onClick={() => {
                    if (!isLoggedIn) {
                      window.location.assign("/login");
                      return;
                    }
                    setSavedIds((current) =>
                      current.includes(opportunity.id)
                        ? current.filter((id) => id !== opportunity.id)
                        : [...current, opportunity.id]
                    );
                  }}
                  className={`rounded p-1 transition ${
                    savedIds.includes(opportunity.id)
                      ? "text-[#23649A]"
                      : "text-[#8293A0] hover:text-[#23649A]"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill={savedIds.includes(opportunity.id) ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-5 w-5"
                  >
                    <path d="M6 4h12v17l-6-4-6 4V4Z" />
                  </svg>
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span
                  className={`rounded px-2 py-1 text-[10px] font-semibold ${
                    opportunity.color === "blue"
                      ? "bg-[#FFF3E3] text-[#B87927]"
                      : opportunity.color === "orange"
                        ? "bg-[#EAF1FF] text-[#4778D5]"
                        : opportunity.color === "green"
                          ? "bg-[#EAF3ED] text-[#4E8A69]"
                          : opportunity.color === "purple"
                            ? "bg-[#F0EBFC] text-[#9071C5]"
                            : opportunity.color === "pink"
                              ? "bg-[#FCEDEF] text-[#C96D7A]"
                              : "bg-[#E8F4F5] text-[#438C94]"
                  }`}
                >
                  {opportunity.category === "Courses"
                    ? "Training"
                    : opportunity.category}
                </span>

                <span className="flex items-center gap-1 text-[10px] text-[#4B9674]">
                  <span>✧</span> Potential match
                </span>
              </div>

              <h2 className="mt-4 text-base font-bold leading-6 text-[#153956] transition group-hover:text-[#23649A]">
                {opportunity.title}
              </h2>

              <p className="mt-1 text-[11px] text-[#718594]">
                {opportunity.provider} · Sample
              </p>

              <div className="mt-5 space-y-2.5 text-xs text-[#718594]">
                <p className="flex items-center gap-2">
                  <span>⌖</span>
                  {opportunity.location}
                  <span className="text-[#C4D0D9]">·</span>
                  {opportunity.arrangement}
                </p>
                <p className="flex items-center gap-2">
                  <span>◇</span>
                  {opportunity.benefit}
                </p>
              </div>

              <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#E8EEF2] pt-4 mt-5">
                <span className="text-[10px] text-[#8293A0]">
                  ◷ &nbsp; Closes {opportunity.deadline}
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedOpportunity(opportunity)}
                  className="shrink-0 text-[11px] font-semibold text-[#23649A] transition hover:text-[#153956]"
                >
                  View details ↗
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Empty state */}
        {filteredOpportunities.length === 0 && (
          <div className="mt-8 rounded-xl border border-dashed border-[#B8CCDE] bg-white px-6 py-16 text-center">
            <div className="text-3xl text-[#8293A0]">⌕</div>
            <h3 className="mt-4 text-lg font-bold text-[#153956]">
              No opportunities found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#718594]">
              We couldn't find opportunities matching your search. Try
              changing your keywords or filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-lg bg-[#23649A] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#153956]"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>

      {/* Membership prompt */}
      {!dashboardLayout && (
      <section className="bg-[#EAF1F6] px-5 py-14 sm:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-7 rounded-2xl bg-[#153956] px-7 py-10 text-center text-white sm:px-12 md:flex-row md:text-left">
          <div className="max-w-xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B7D4E6]">
              Make your journey personal
            </p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Find opportunities that fit your goals.
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Join TON to save opportunities, receive personalised
              recommendations and keep track of your progress.
            </p>
          </div>

          <Link
            href="/signup"
            className="shrink-0 rounded-lg bg-[#E9B747] px-6 py-4 text-xs font-bold text-[#153956] transition hover:bg-[#F2CB70]"
          >
            Create an account ↗
          </Link>
        </div>
      </section>

      )}

      {/* Footer */}
      {!dashboardLayout && (
      <footer className="bg-[#0D2B45] text-white">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-5 px-5 py-8 sm:px-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-black tracking-tighter">
              ton<span className="text-[#E9B747]">.</span>
            </span>
            <span className="border-l border-white/20 pl-3 text-xs text-white/60">
              Tose Opportunities Network
            </span>
          </div>

          <div className="flex flex-wrap gap-5 text-xs text-white/65">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <Link href="/opportunities" className="hover:text-white">
              Opportunities
            </Link>
            <Link href="/login" className="hover:text-white">
              Log in
            </Link>
            <Link href="/signup" className="hover:text-white">
              Join TON
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 px-5 py-5 text-center text-[10px] text-white/45">
          © 2026 Tose Opportunities Network. Together, we move forward.
        </div>
      </footer>

      )}

      {/* Opportunity detail modal */}
      {selectedOpportunity && (
        <OpportunityModal
          opportunity={selectedOpportunity}
          onClose={() => setSelectedOpportunity(null)}
        />
      )}
    </main>
  );

  if (dashboardLayout) {
    return <DashboardShell title="Opportunities">{page}</DashboardShell>;
  }

  return page;
}

function OpportunitiesAuth() {
  const [authStatus, setAuthStatus] = useState<"loading" | "authenticated" | "guest">("loading");

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    supabase.auth.getUser().then(({ data, error }) => {
      if (mounted) {
        setAuthStatus(!error && data.user ? "authenticated" : "guest");
      }
    }).catch(() => {
      if (mounted) setAuthStatus("guest");
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) setAuthStatus(session?.user ? "authenticated" : "guest");
    });

    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  if (authStatus === "loading") {
    return (
      <main className="min-h-screen bg-[#F5F8FB] p-10 text-[#153956]">
        Loading opportunities...
      </main>
    );
  }

  return <OpportunitiesContent isLoggedIn={authStatus === "authenticated"} />;
}

export default function OpportunitiesPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F5F8FB] p-10 text-[#153956]">
          Loading opportunities...
        </main>
      }
    >
      <OpportunitiesAuth />
    </Suspense>
  );
}
