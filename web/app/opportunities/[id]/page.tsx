



import Link from "next/link";
import { notFound } from "next/navigation";

export const instant = false;

const opportunities = [
  {
    id: "demo-1",
    title: "Software Engineering Intern",
    provider: "Example Technology Company",
    category: "Internships",
    location: "Harare, Zimbabwe",
    arrangement: "Hybrid",
    description:
      "An opportunity for aspiring software developers to gain practical experience working with development teams.",
    deadline: "15 December 2026",
    eligibility:
      "Students or recent graduates interested in software development.",
    benefits:
      "Gain practical experience, develop technical skills and learn from experienced professionals.",
  },
  {
    id: "demo-2",
    title: "Undergraduate Scholarship Programme",
    provider: "Example Education Foundation",
    category: "Scholarships",
    location: "Zimbabwe",
    arrangement: "On-site",
    description:
      "Financial support for eligible undergraduate students pursuing higher education.",
    deadline: "20 December 2026",
    eligibility:
      "Undergraduate students who meet the programme's academic and financial requirements.",
    benefits:
      "Financial assistance towards undergraduate education.",
  },
  {
    id: "demo-3",
    title: "Junior Web Developer",
    provider: "Example Digital Agency",
    category: "Jobs",
    location: "Remote",
    arrangement: "Remote",
    description:
      "An entry-level opportunity for individuals interested in frontend and web application development.",
    deadline: "10 January 2027",
    eligibility:
      "Candidates with foundational web development knowledge and an interest in building web applications.",
    benefits:
      "Opportunity to gain professional experience and contribute to development projects.",
  },
  {
    id: "demo-4",
    title: "Introduction to Data Analytics",
    provider: "Example Learning Institute",
    category: "Courses",
    location: "Online",
    arrangement: "Remote",
    description:
      "Develop foundational data analytics skills through practical exercises and guided learning.",
    deadline: "5 January 2027",
    eligibility:
      "Individuals interested in learning the fundamentals of data analytics.",
    benefits:
      "Develop foundational analytical skills through guided learning.",
  },
  {
    id: "demo-5",
    title: "Youth Entrepreneurship Development Programme",
    provider: "Example Enterprise Hub",
    category: "Entrepreneurship",
    location: "Bulawayo, Zimbabwe",
    arrangement: "On-site",
    description:
      "A development programme supporting young entrepreneurs with business training and mentorship.",
    deadline: "18 January 2027",
    eligibility:
      "Young people interested in developing business ideas or starting an enterprise.",
    benefits:
      "Access to business training, mentorship and entrepreneurship development support.",
  },
  {
    id: "demo-6",
    title: "Community Development Volunteer",
    provider: "Example Community Initiative",
    category: "Volunteering",
    location: "Mutare, Zimbabwe",
    arrangement: "On-site",
    description:
      "Gain experience while contributing to community-focused projects and local initiatives.",
    deadline: "30 January 2027",
    eligibility:
      "Individuals interested in community development and volunteering.",
    benefits:
      "Gain volunteering experience and contribute to community initiatives.",
  },
];

export default async function OpportunityDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const opportunity = opportunities.find((item) => item.id === id);

  if (!opportunity) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F4F7F8] text-[#0D2B45]">

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#D9E4E8] bg-white/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 py-4 sm:px-8">

          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0D2B45] text-xl font-black text-white">
              T
            </span>

            <span>
              <span className="block text-xl font-extrabold">TON</span>
              <span className="hidden text-xs text-[#526B78] sm:block">
                Tose Opportunities Network
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-7 text-sm font-medium md:flex">
            <Link href="/" className="text-[#526B78] hover:text-[#0D2B45]">
              Home
            </Link>

            <Link href="/opportunities" className="text-[#1E5A6E]">
              Opportunities
            </Link>

            <Link href="/#how-it-works" className="text-[#526B78] hover:text-[#0D2B45]">
              How it works
            </Link>

            <Link href="/#why-ton" className="text-[#526B78] hover:text-[#0D2B45]">
              Why TON
            </Link>

            <Link href="/#about" className="text-[#526B78] hover:text-[#0D2B45]">
              About
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-full px-4 py-2.5 text-sm font-semibold sm:inline-flex"
            >
              Log in
            </Link>

            <Link
              href="/signup"
              className="rounded-full bg-[#0D2B45] px-5 py-3 text-sm font-semibold !text-white transition hover:bg-[#1E5A6E]"
            >
              Get started
            </Link>
          </div>
        </nav>
      </header>

      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1200px] px-5 pt-8 sm:px-8">
        <Link
          href="/opportunities"
          className="text-sm font-semibold text-[#1E5A6E] hover:underline"
        >
          ← Back to opportunities
        </Link>

        <p className="mt-5 text-sm text-[#526B78]">
          Home / Opportunities / {opportunity.category}
        </p>
      </div>

      {/* Main content */}
      <section className="mx-auto grid max-w-[1200px] gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1.5fr_.8fr]">

        {/* Opportunity information */}
        <div className="rounded-3xl border border-[#D9E4E8] bg-white p-6 shadow-sm sm:p-10">

          <span className="inline-flex rounded-full bg-[#E8F1F4] px-4 py-2 text-xs font-bold text-[#1E5A6E]">
            {opportunity.category === "Courses"
              ? "Courses & Training"
              : opportunity.category}
          </span>

          <h1 className="mt-6 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            {opportunity.title}
          </h1>

          <p className="mt-3 text-lg font-semibold text-[#526B78]">
            {opportunity.provider}
          </p>

          <div className="mt-8 grid gap-4 border-y border-[#D9E4E8] py-6 sm:grid-cols-2">

            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-[#8296A1]">
                Location
              </p>
              <p className="mt-2 font-semibold">{opportunity.location}</p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-[#8296A1]">
                Arrangement
              </p>
              <p className="mt-2 font-semibold">{opportunity.arrangement}</p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-[#8296A1]">
                Application deadline
              </p>
              <p className="mt-2 font-semibold">{opportunity.deadline}</p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-[#8296A1]">
                Opportunity type
              </p>
              <p className="mt-2 font-semibold">{opportunity.category}</p>
            </div>

          </div>

          <div className="mt-9">
            <h2 className="text-xl font-bold">About this opportunity</h2>
            <p className="mt-4 leading-8 text-[#526B78]">
              {opportunity.description}
            </p>
          </div>

          <div className="mt-9">
            <h2 className="text-xl font-bold">Who can apply?</h2>
            <p className="mt-4 leading-8 text-[#526B78]">
              {opportunity.eligibility}
            </p>
          </div>

          <div className="mt-9">
            <h2 className="text-xl font-bold">What you can gain</h2>
            <p className="mt-4 leading-8 text-[#526B78]">
              {opportunity.benefits}
            </p>
          </div>

        </div>

        {/* Sidebar */}
        <aside className="h-fit rounded-3xl border border-[#D9E4E8] bg-white p-6 shadow-sm sm:p-8">

          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#1E5A6E]">
            Take the next step
          </p>

          <h2 className="mt-4 text-2xl font-black">
            Interested in this opportunity?
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#526B78]">
            Review the eligibility requirements and prepare the information
            you may need before applying.
          </p>

          <div className="mt-7 rounded-xl bg-[#F4F7F8] p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-[#8296A1]">
              Application deadline
            </p>
            <p className="mt-2 font-bold">{opportunity.deadline}</p>
          </div>

          <div className="mt-6 rounded-xl border border-[#DCC8AA] bg-[#DCC8AA]/20 p-4 text-sm leading-6 text-[#526B78]">
            This is a demonstration listing. Its details and deadline are
            illustrative, and no verified application link is currently
            available.
          </div>

          <Link
            href="/signup"
            className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-[#0D2B45] px-5 py-3 text-sm font-bold !text-white transition hover:bg-[#1E5A6E]"
          >
            Join TON
          </Link>

          <p className="mt-4 text-center text-xs leading-5 text-[#8296A1]">
            Create an account to save opportunities and manage your journey.
          </p>

        </aside>
      </section>

      {/* Footer */}
      <footer className="mt-10 bg-[#081E30] text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-5 px-5 py-9 sm:px-8 md:flex-row md:items-center">

          <div>
            <p className="font-extrabold">TON</p>
            <p className="mt-1 text-xs text-white/60">
              Tose Opportunities Network
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-sm text-white/70">
            <Link href="/">Home</Link>
            <Link href="/opportunities">Opportunities</Link>
            <Link href="/login">Log in</Link>
            <Link href="/signup">Join TON</Link>
          </div>

        </div>

        <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/45">
          © 2026 Tose Opportunities Network. Together, We Rise.
        </div>
      </footer>

    </main>
  );
}
