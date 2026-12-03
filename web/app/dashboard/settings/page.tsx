
"use client";

import Link from "next/link";
import { useState } from "react";
import DashboardShell from "@/components/dashboard/DashboardShell";

const tabs = [
  "Preferences",
  "CV & Documents",
  "Notifications",
  "Account & Security",
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("Preferences");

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
    <DashboardShell title="Settings">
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
    </DashboardShell>
  );
}
