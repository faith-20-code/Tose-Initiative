
"use client";

import Link from "next/link";
import { useState } from "react";

type Goal = {
  id: number;
  title: string;
  description: string;
  progress: number;
  completed: boolean;
};

const initialGoals: Goal[] = [
  {
    id: 1,
    title: "Secure my first internship",
    description: "Every action gets you a little closer.",
    progress: 25,
    completed: false,
  },
  {
    id: 2,
    title: "Build my professional skills",
    description: "Every action gets you a little closer.",
    progress: 25,
    completed: false,
  },
];

const initialApplications = [
  {
    id: 1,
    title: "Junior Web Developer",
    organisation: "Digital Horizons",
    category: "Jobs",
    date: "12 November 2026",
    status: "Applied",
  },
  {
    id: 2,
    title: "Data Analytics Training Programme",
    organisation: "Open Path Learning",
    category: "Training",
    date: "8 November 2026",
    status: "In review",
  },
  {
    id: 3,
    title: "Youth Enterprise Development Programme",
    organisation: "Tanga Enterprise Hub",
    category: "Entrepreneurship",
    date: "2 November 2026",
    status: "Interview",
  },
];

const savedOpportunities = [
  {
    id: "demo-1",
    title: "Software Development Internship",
    organisation: "Mavambo Digital",
    category: "Internships",
    location: "Harare, Zimbabwe",
    deadline: "28 January 2027",
  },
  {
    id: "demo-2",
    title: "Undergraduate Excellence Scholarship",
    organisation: "Kusasa Education Fund",
    category: "Scholarships",
    location: "Southern Africa",
    deadline: "15 February 2027",
  },
];

const navigation = [
  { label: "Dashboard", icon: "▦", href: "/dashboard" },
  { label: "Opportunities", icon: "◎", href: "/opportunities" },
  { label: "My Journey", icon: "⌘", href: "/dashboard/journey" },
  { label: "Career Development", icon: "▤", href: "/dashboard/career" },
  { label: "Mentorship & Community", icon: "♧", href: "/dashboard/community" },
  { label: "My Profile", icon: "♙", href: "/dashboard/profile" },
];

const statusStyles: Record<string, string> = {
  Applied: "bg-[#EAF1FF] text-[#4778D5]",
  "In review": "bg-[#F1EDFC] text-[#9071C5]",
  Interview: "bg-[#E8F4EE] text-[#4E8A69]",
  Completed: "bg-[#E9F1EF] text-[#54877A]",
};

export default function JourneyPage() {
  const [goals, setGoals] = useState(initialGoals);
  const [activeTab, setActiveTab] = useState("All applications");
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [newGoal, setNewGoal] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const applications = initialApplications.filter((application) =>
    activeTab === "All applications"
      ? true
      : application.status === activeTab
  );

  const completedGoals = goals.filter((goal) => goal.completed).length;
  const activeGoals = goals.length - completedGoals;

  function toggleGoal(id: number) {
    setGoals((current) =>
      current.map((goal) =>
        goal.id === id
          ? {
              ...goal,
              completed: !goal.completed,
              progress: goal.completed ? 25 : 100,
            }
          : goal
      )
    );
  }

  function addGoal() {
    if (!newGoal.trim()) return;

    setGoals((current) => [
      ...current,
      {
        id: Date.now(),
        title: newGoal.trim(),
        description: "Every action gets you a little closer.",
        progress: 0,
        completed: false,
      },
    ]);

    setNewGoal("");
    setShowGoalForm(false);
  }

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
                  item.label === "My Journey"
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

      {/* Main page */}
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
            <span className="text-sm font-semibold">My Journey</span>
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
                <p className="text-xs font-bold">Tar iro M.</p>
                <p className="mt-1 text-[10px] text-[#8293A0]">Demo workspace</p>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1600px] space-y-9 px-5 py-8 sm:px-8">

          {/* Introduction */}
          <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#B68B45]">
                Your progress, your journey
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Small steps. Real progress.
              </h1>
              <p className="mt-2 text-sm text-[#718594]">
                Make room for your ambitions and keep your next move in sight.
              </p>
            </div>

            <button
              onClick={() => setShowGoalForm(true)}
              className="flex w-fit items-center gap-3 rounded-lg bg-[#23649A] px-5 py-4 text-xs font-semibold text-white transition hover:bg-[#153956]"
            >
              <span className="text-lg">＋</span>
              Add goal
            </button>
          </section>

          {/* Goal creation */}
          {showGoalForm && (
            <section className="rounded-xl border border-[#DCE5EB] bg-white p-5 sm:p-6">
              <h2 className="font-bold">Create a new goal</h2>
              <p className="mt-1 text-xs text-[#718594]">
                What would you like to work towards?
              </p>

              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  addGoal();
                }}
                className="mt-4 flex flex-col gap-3 sm:flex-row"
              >
                <input
                  autoFocus
                  value={newGoal}
                  onChange={(event) => setNewGoal(event.target.value)}
                  placeholder="e.g. Complete a machine learning course"
                  className="h-12 flex-1 rounded-lg border border-[#DCE5EB] px-4 text-sm outline-none focus:border-[#6BA7A0]"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#23649A] px-5 py-3 text-xs font-semibold text-white"
                >
                  Save goal
                </button>
                <button
                  type="button"
                  onClick={() => setShowGoalForm(false)}
                  className="rounded-lg border border-[#DCE5EB] px-5 py-3 text-xs font-semibold text-[#718594]"
                >
                  Cancel
                </button>
              </form>
            </section>
          )}

          {/* My goals */}
          <section>
            <div className="mb-5">
              <h2 className="text-xl font-bold">My goals</h2>
              <p className="mt-1 text-xs text-[#718594]">
                Your journey, at your own pace.
              </p>
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
              {goals.map((goal) => (
                <article
                  key={goal.id}
                  className="rounded-xl border border-[#E0E8EF] bg-white p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-8 w-8 items-center justify-center text-2xl text-[#6194C6]">
                      ◎
                    </div>

                    <button
                      onClick={() => toggleGoal(goal.id)}
                      className={`text-xs font-medium transition ${
                        goal.completed
                          ? "text-[#4E8A69]"
                          : "text-[#4778A8] hover:text-[#153956]"
                      }`}
                    >
                      {goal.completed ? "Completed ✓" : "Mark complete ✓"}
                    </button>
                  </div>

                  <h3 className="mt-4 text-sm font-bold text-[#153956]">
                    {goal.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#8293A0]">
                    {goal.completed
                      ? "Well done! You've achieved this goal."
                      : goal.description}
                  </p>

                  <div className="mt-5 h-[6px] overflow-hidden rounded-full bg-[#EDF2F6]">
                    <div
                      className="h-full rounded-full bg-[#6D9CC4] transition-all duration-500"
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>

                  <div className="mt-2 flex justify-between text-[10px] text-[#8293A0]">
                    <span>Progress</span>
                    <span>{goal.progress}%</span>
                  </div>
                </article>
              ))}

              {goals.length === 0 && (
                <div className="rounded-xl border border-dashed border-[#C8D8E4] bg-white p-10 text-center xl:col-span-2">
                  <p className="font-semibold">No goals yet</p>
                  <p className="mt-2 text-xs text-[#8293A0]">
                    Add your first goal and start working towards it.
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Progress overview */}
          <section className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold">Your progress so far</h2>
                <p className="mt-1 text-xs text-[#718594]">
                  Every milestone is worth celebrating.
                </p>
              </div>

              <div className="flex gap-7">
                <div>
                  <p className="text-2xl font-bold text-[#23649A]">
                    {completedGoals}
                  </p>
                  <p className="mt-1 text-[10px] text-[#8293A0]">
                    Goals completed
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#23649A]">
                    {activeGoals}
                  </p>
                  <p className="mt-1 text-[10px] text-[#8293A0]">
                    Active goals
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 h-2 overflow-hidden rounded-full bg-[#EDF2F6]">
              <div
                className="h-full rounded-full bg-[#6D9CC4] transition-all"
                style={{
                  width: goals.length
                    ? `${(completedGoals / goals.length) * 100}%`
                    : "0%",
                }}
              />
            </div>

            <p className="mt-2 text-right text-[10px] text-[#8293A0]">
              {goals.length
                ? Math.round((completedGoals / goals.length) * 100)
                : 0}
              % of your goals completed
            </p>
          </section>

          {/* Application tracker */}
          <section>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">My application tracker</h2>
                <p className="mt-1 text-xs text-[#718594]">
                  Update your status manually. TON cannot track applications
                  made on other websites.
                </p>
              </div>
              <Link
                href="/opportunities"
                className="text-xs font-semibold text-[#23649A]"
              >
                Find an opportunity →
              </Link>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#E0E8EF] bg-white">
              <div className="flex flex-wrap gap-2 border-b border-[#E8EEF2] px-5 pt-4">
                {[
                  "All applications",
                  "Applied",
                  "In review",
                  "Interview",
                ].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`border-b-2 px-3 py-3 text-xs transition ${
                      activeTab === tab
                        ? "border-[#23649A] font-semibold text-[#23649A]"
                        : "border-transparent text-[#8293A0] hover:text-[#153956]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="divide-y divide-[#E8EEF2]">
                {applications.map((application) => (
                  <div
                    key={application.id}
                    className="flex flex-col justify-between gap-3 px-5 py-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold">
                          {application.title}
                        </h3>
                        <span
                          className={`rounded px-2 py-1 text-[9px] font-semibold ${statusStyles[application.status]}`}
                        >
                          {application.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#718594]">
                        {application.organisation} · {application.category}
                      </p>
                      <p className="mt-2 text-[10px] text-[#8293A0]">
                        Recorded: {application.date}
                      </p>
                    </div>
                    <span className="text-[10px] text-[#8293A0]">
                      Demonstration record
                    </span>
                  </div>
                ))}

                {applications.length === 0 && (
                  <div className="px-5 py-12 text-center text-sm text-[#8293A0]">
                    No applications in this category.
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Saved opportunities */}
          <section>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">Saved opportunities</h2>
                <p className="mt-1 text-xs text-[#718594]">
                  Keep the possibilities you don't want to lose.
                </p>
              </div>
              <Link
                href="/opportunities"
                className="text-xs font-semibold text-[#23649A]"
              >
                Explore more →
              </Link>
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
              {savedOpportunities.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-[#E0E8EF] bg-white p-5 transition hover:border-[#B8CCDE]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="rounded bg-[#EDF3FA] px-2 py-1 text-[10px] font-semibold text-[#4775A5]">
                        {item.category}
                      </span>
                      <h3 className="mt-3 text-sm font-bold">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#718594]">
                        {item.organisation}
                      </p>
                    </div>
                    <span className="text-lg text-[#8293A0]">♧</span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EEF2] pt-4">
                    <p className="text-[10px] text-[#8293A0]">
                      {item.location} · Closes {item.deadline}
                    </p>
                    <Link
                      href={`/opportunities/${item.id}`}
                      className="text-[11px] font-semibold text-[#23649A]"
                    >
                      View details ↗
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Reminder */}
          <section className="rounded-xl border border-[#E8DCC8] bg-[#FCF8F0] p-6 sm:p-7">
            <p className="text-[9px] font-bold uppercase tracking-widest text-[#B68B45]">
              A little reminder
            </p>
            <h2 className="mt-3 text-lg font-bold text-[#704F28]">
              Your journey doesn't have to happen all at once.
            </h2>
            <p className="mt-2 max-w-2xl text-xs leading-6 text-[#987B56]">
              Set realistic goals, celebrate your progress and keep taking
              small steps. Every skill you develop and every opportunity you
              explore brings you closer to where you want to be.
            </p>
          </section>

          {/* Footer */}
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
