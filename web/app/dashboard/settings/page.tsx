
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
  { label: "Settings", icon: "⚙", href: "/dashboard/settings" },
];

const tabs = [
  "Preferences",
  "CV & Documents",
  "Notifications",
  "Account & Security",
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("Preferences");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [categories, setCategories] = useState([
    "Jobs",
    "Internships",
    "Scholarships",
  ]);

  const [locations, setLocations] = useState([
    "Zimbabwe",
    "Africa",
  ]);

  const [arrangements, setArrangements] = useState([
    "Remote",
    "Hybrid",
  ]);

  const [notifications, setNotifications] = useState({
    newOpportunities: true,
    closingDeadlines: true,
    careerResources: false,
    communityUpdates: true,
    emailNotifications: true,
  });

  const [cvName, setCvName] = useState("");

  function toggleItem(
    item: string,
    current: string[],
    update: (value: string[]) => void
  ) {
    update(
      current.includes(item)
        ? current.filter((value) => value !== item)
        : [...current, item]
    );
  }

  function toggleNotification(key: keyof typeof notifications) {
    setNotifications((current) => ({
      ...current,
      [key]: !current[key],
    }));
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
                  item.label === "Settings"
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
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#E1E9EF] bg-white px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
              className="rounded-lg border border-[#DCE5EB] px-3 py-2 text-lg lg:hidden"
            >
              ☰
            </button>
            <span className="text-sm font-semibold">Settings</span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden items-center gap-2 text-xs text-[#718594] sm:flex">
              ⌖ &nbsp; Zimbabwe <span>⌄</span>
            </div>
            <button aria-label="Notifications" className="text-xl text-[#536E80]">
              ♧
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

        <main className="mx-auto max-w-[1400px] space-y-8 px-5 py-8 sm:px-8">

          {/* Introduction */}
          <section>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#B68B45]">
              Make TON work for you
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Your settings, your preferences.
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718594]">
              Manage how you use TON, the opportunities you want to discover
              and how you prefer to stay informed.
            </p>
          </section>

          {/* Settings layout */}
          <section className="grid items-start gap-6 lg:grid-cols-[240px_1fr]">

            {/* Tab navigation */}
            <div className="rounded-xl border border-[#E0E8EF] bg-white p-3">
              <p className="px-3 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#8293A0]">
                Settings menu
              </p>

              {tabs.map((tab, index) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`mb-1 flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-xs transition ${
                    activeTab === tab
                      ? "bg-[#EAF1F8] font-semibold text-[#23649A]"
                      : "text-[#718594] hover:bg-[#F5F8FB]"
                  }`}
                >
                  <span className="text-base">
                    {["◎", "▤", "♧", "⚙"][index]}
                  </span>
                  {tab}
                </button>
              ))}
            </div>

            {/* Settings panel */}
            <div className="min-w-0 space-y-5">

              {activeTab === "Preferences" && (
                <>
                  <div className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                    <h2 className="text-lg font-bold">Opportunity preferences</h2>
                    <p className="mt-1 text-xs text-[#8293A0]">
                      Tell us what kinds of opportunities interest you.
                    </p>

                    <div className="mt-7">
                      <h3 className="text-sm font-semibold">Opportunity categories</h3>
                      <p className="mt-1 text-xs text-[#8293A0]">
                        Select the areas you want to explore.
                      </p>

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {[
                          "Jobs",
                          "Internships",
                          "Scholarships",
                          "Courses & Training",
                          "Entrepreneurship",
                          "Volunteering",
                        ].map((item) => (
                          <label key={item} className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#E4EBF0] p-3 text-xs">
                            <input
                              type="checkbox"
                              checked={categories.includes(item)}
                              onChange={() => toggleItem(item, categories, setCategories)}
                              className="h-4 w-4 accent-[#23649A]"
                            />
                            {item}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 border-t border-[#E8EEF2] pt-7">
                      <h3 className="text-sm font-semibold">Preferred locations</h3>
                      <p className="mt-1 text-xs text-[#8293A0]">
                        Where would you like to find opportunities?
                      </p>

                      <div className="mt-4 flex flex-wrap gap-3">
                        {["Zimbabwe", "Africa", "International", "Anywhere"].map((item) => (
                          <label key={item} className="flex cursor-pointer items-center gap-2 rounded-full border border-[#DCE5EB] px-4 py-2.5 text-xs">
                            <input
                              type="checkbox"
                              checked={locations.includes(item)}
                              onChange={() => toggleItem(item, locations, setLocations)}
                              className="accent-[#23649A]"
                            />
                            {item}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 border-t border-[#E8EEF2] pt-7">
                      <h3 className="text-sm font-semibold">Work arrangements</h3>
                      <p className="mt-1 text-xs text-[#8293A0]">
                        Choose the arrangements that suit you.
                      </p>

                      <div className="mt-4 flex flex-wrap gap-3">
                        {["Remote", "Hybrid", "On-site", "Any arrangement"].map((item) => (
                          <label key={item} className="flex cursor-pointer items-center gap-2 rounded-full border border-[#DCE5EB] px-4 py-2.5 text-xs">
                            <input
                              type="checkbox"
                              checked={arrangements.includes(item)}
                              onChange={() => toggleItem(item, arrangements, setArrangements)}
                              className="accent-[#23649A]"
                            />
                            {item}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button className="rounded-lg bg-[#23649A] px-6 py-3 text-xs font-semibold text-white hover:bg-[#153956]">
                      Save preferences
                    </button>
                  </div>
                </>
              )}

              {activeTab === "CV & Documents" && (
                <>
                  <div className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                    <h2 className="text-lg font-bold">CV & Documents</h2>
                    <p className="mt-1 text-xs leading-5 text-[#8293A0]">
                      Keep your career documents organised and ready when
                      an opportunity comes along.
                    </p>

                    <div className="mt-7 rounded-xl border-2 border-dashed border-[#C9D9E5] bg-[#F7FAFC] p-8 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#EAF1FD] text-2xl text-[#4775C1]">
                        ↑
                      </div>
                      <h3 className="mt-4 text-sm font-semibold">
                        Upload your CV
                      </h3>
                      <p className="mt-2 text-xs text-[#8293A0]">
                        Add your latest CV in PDF or DOCX format.
                      </p>

                      <label className="mt-5 inline-flex cursor-pointer rounded-lg bg-[#23649A] px-5 py-3 text-xs font-semibold text-white hover:bg-[#153956]">
                        Choose a file
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          className="hidden"
                          onChange={(event) =>
                            setCvName(event.target.files?.[0]?.name || "")
                          }
                        />
                      </label>

                      <p className="mt-3 text-[10px] text-[#9AA9B4]">
                        Maximum file size and secure storage will be configured later.
                      </p>
                    </div>

                    {cvName && (
                      <div className="mt-4 flex items-center justify-between rounded-lg border border-[#DCE5EB] p-4">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold">Selected document</p>
                          <p className="mt-1 truncate text-xs text-[#718594]">
                            {cvName}
                          </p>
                        </div>
                        <button
                          onClick={() => setCvName("")}
                          className="ml-3 text-xs text-red-600"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                    <h3 className="text-sm font-bold">Other supporting documents</h3>
                    <p className="mt-2 text-xs leading-6 text-[#8293A0]">
                      In the future, you will also be able to organise
                      certificates, academic transcripts and portfolio documents here.
                    </p>
                    <div className="mt-5 rounded-lg bg-[#F5F8FB] p-4 text-xs text-[#8293A0]">
                      Additional document management coming soon.
                    </div>
                  </div>
                </>
              )}

              {activeTab === "Notifications" && (
                <div className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                  <h2 className="text-lg font-bold">Notification preferences</h2>
                  <p className="mt-1 text-xs text-[#8293A0]">
                    Choose the updates you would like to receive.
                  </p>

                  <div className="mt-6 divide-y divide-[#E8EEF2]">
                    {([
                      ["newOpportunities", "New opportunities", "Get notified when relevant opportunities are added."],
                      ["closingDeadlines", "Closing deadlines", "Receive reminders about opportunities approaching their deadlines."],
                      ["careerResources", "Career resources", "Hear about new career guides and learning resources."],
                      ["communityUpdates", "Community updates", "Receive updates about community activities and events."],
                      ["emailNotifications", "Email notifications", "Allow TON to send updates to your registered email address."],
                    ] as const).map(([key, title, description]) => (
                      <div key={key} className="flex items-center justify-between gap-4 py-5">
                        <div>
                          <p className="text-sm font-semibold">{title}</p>
                          <p className="mt-1 text-xs leading-5 text-[#8293A0]">
                            {description}
                          </p>
                        </div>
                        <button
                          role="switch"
                          aria-checked={notifications[key]}
                          onClick={() => toggleNotification(key)}
                          className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                            notifications[key] ? "bg-[#23649A]" : "bg-[#D5E0E8]"
                          }`}
                        >
                          <span
                            className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                              notifications[key] ? "left-6" : "left-1"
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "Account & Security" && (
                <div className="space-y-5">
                  <div className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                    <h2 className="text-lg font-bold">Account information</h2>
                    <p className="mt-1 text-xs text-[#8293A0]">
                      Manage the details associated with your TON account.
                    </p>

                    <div className="mt-6 space-y-5">
                      <div>
                        <label className="text-xs font-semibold">Email address</label>
                        <input
                          type="email"
                          placeholder="Your registered email"
                          className="mt-2 w-full rounded-lg border border-[#DCE5EB] bg-[#F9FBFC] px-4 py-3 text-sm outline-none focus:border-[#23649A]"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-semibold">Password</label>
                        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#DCE5EB] p-4">
                          <span className="text-xs text-[#8293A0]">
                            Change your account password
                          </span>
                          <button className="text-xs font-semibold text-[#23649A]">
                            Change password →
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#E0E8EF] bg-white p-6 sm:p-8">
                    <h3 className="text-sm font-bold">Privacy & account security</h3>
                    <p className="mt-2 text-xs leading-6 text-[#8293A0]">
                      Your personal profile and uploaded documents should
                      only be accessible according to your privacy settings
                      and TON's security policies.
                    </p>
                    <div className="mt-5 rounded-lg bg-[#F5F8FB] p-4 text-xs text-[#718594]">
                      Privacy controls and account management will be connected
                      during the functionality phase.
                    </div>
                  </div>

                  <div className="rounded-xl border border-red-100 bg-white p-6">
                    <h3 className="text-sm font-bold text-red-700">Account actions</h3>
                    <p className="mt-2 text-xs leading-5 text-[#8293A0]">
                      Account deactivation and deletion controls will be
                      implemented with appropriate confirmation and security checks.
                    </p>
                  </div>
                </div>
              )}

            </div>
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
