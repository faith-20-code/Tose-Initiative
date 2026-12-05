"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type DashboardShellProps = {
  title: string;
  children: React.ReactNode;
};

const navigation = [
  { label: "Dashboard", icon: "▦", href: "/dashboard" },
  { label: "Opportunities", icon: "◎", href: "/opportunities?view=dashboard" },
  { label: "My Journey", icon: "⌘", href: "/dashboard/journey" },
  { label: "Career Development", icon: "▤", href: "/dashboard/career" },
  {
    label: "Mentorship & Community",
    icon: "♧",
    href: "/dashboard/community",
  },
  { label: "My Profile", icon: "♙", href: "/dashboard/profile" },
  { label: "Settings", icon: "⚙", href: "/dashboard/settings" },
];

function DashboardShellContent({
  title,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [firstName, setFirstName] = useState("User");
  const [initials, setInitials] = useState("U");
  const [country, setCountry] = useState("Zimbabwe");
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadUserDetails() {
      const supabase = createClient();

      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error || !user || !isMounted) return;

      const metadata = user.user_metadata ?? {};

      const fullName =
        metadata.full_name?.trim() ||
        user.email?.split("@")[0] ||
        "User";

      const nameParts = fullName.split(/\s+/).filter(Boolean);
      const userFirstName = nameParts[0] || "User";

      const userInitials = nameParts
        .map((part: string) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

      const userCountry = metadata.onboarding?.country || "Zimbabwe";

      if (isMounted) {
        setFirstName(userFirstName);
        setInitials(userInitials || "U");
        setCountry(userCountry);
      }
    }

    loadUserDetails();

    return () => {
      isMounted = false;
    };
  }, []);

  function isActive(href: string) {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }

    if (href === "/opportunities?view=dashboard") {
      return pathname === "/opportunities";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Unable to log out:", error.message);
      setLoggingOut(false);
      return;
    }

    setMobileMenuOpen(false);
    router.replace("/");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F5F8FB] text-[#153956]">
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Shared sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-[260px] flex-col overflow-hidden bg-[#153956] text-white transition-transform duration-300 lg:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="shrink-0 border-b border-white/10 px-6 py-6">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3"
          >
            <span className="text-4xl font-black tracking-tighter">
              ton<span className="text-[#E9B747]">.</span>
            </span>

            <span className="border-l border-white/25 pl-3 text-[9px] font-medium uppercase leading-4 tracking-wide text-[#D5E3EC]">
              Tose Opportunities
              <br />
              Network
            </span>
          </Link>

          <div className="mt-5 rounded-lg border border-white/15 bg-white/5 px-3 py-3 text-xs text-[#D5E3EC]">
            <span className="mr-2 text-[#E9B747]">●</span>
            Together, we move forward.
          </div>
        </div>

        {/* Navigation */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9CB5C8]">
            Your workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                    active
                      ? "bg-[#315A78] font-semibold text-white"
                      : "text-[#D5E3EC] hover:bg-white/10"
                  }`}
                >
                  <span className="w-5 text-center text-lg">
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* WhatsApp card, logout and footer */}
        <div className="shrink-0 border-t border-white/10 px-4 py-4">
          <div className="rounded-xl border border-white/15 bg-[#204866] p-3">
            <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[#E9B747]/15 text-lg text-[#E9B747]">
              ♧
            </div>

            <h3 className="text-sm font-bold">Better, together.</h3>

            <p className="mt-1 text-xs leading-5 text-[#D5E3EC]">
              Opportunities and updates, straight to your WhatsApp.
            </p>

            <a
              href="https://whatsapp.com/channel/0029Vb9uRpH1CYoYDcfjnj27"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-xs font-semibold text-[#E9B747] hover:underline"
            >
              Explore our channel ↗
            </a>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="mt-3 flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium text-[#D5E3EC] transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="w-5 text-center text-lg" aria-hidden="true">
              ↪
            </span>
            {loggingOut ? "Logging out..." : "Log out"}
          </button>

          <div className="mt-2 border-t border-white/10 pt-3">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs text-[#D5E3EC] hover:text-white"
            >
              ? Help & about TON
            </Link>

            <p className="mt-2 text-[10px] text-[#9CB5C8]">
              Made for your next chapter.
            </p>
          </div>
        </div>
      </aside>

      {/* Main workspace */}
      <div className="min-h-screen lg:ml-[260px]">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#E1E9EF] bg-white px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
              className="rounded-lg border border-[#DCE5EB] px-3 py-2 text-lg lg:hidden"
            >
              ☰
            </button>

            <span className="text-sm font-semibold">{title}</span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden items-center gap-2 text-xs text-[#718594] sm:flex">
              ⌖ &nbsp; {country}
            </div>

            <button
              type="button"
              aria-label="Notifications"
              className="relative text-xl text-[#536E80]"
            >
              ♧
              <span className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full bg-[#E9B747]" />
            </button>

            <div className="flex items-center gap-3 border-l border-[#E1E9EF] pl-4 sm:pl-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F1E2CE] text-xs font-bold text-[#805E3A]">
                {initials}
              </div>

              <div className="hidden sm:block">
                <p className="text-xs font-bold">{firstName}</p>
                <p className="mt-1 text-[10px] text-[#8293A0]">
                  Your workspace
                </p>
              </div>
            </div>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}

export default function DashboardShell(props: DashboardShellProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F8FB] text-[#153956]">
          <div className="flex h-[76px] items-center border-b border-[#E1E9EF] bg-white px-5 sm:px-8">
            <span className="text-sm font-semibold">{props.title}</span>
          </div>
          <main className="px-5 py-8 sm:px-8">
            <div className="mx-auto max-w-7xl rounded-xl border border-[#E1E9EF] bg-white p-6 text-sm text-[#718594]">
              Loading workspace...
            </div>
          </main>
        </div>
      }
    >
      <DashboardShellContent title={props.title}>
        {props.children}
      </DashboardShellContent>
    </Suspense>
  );
}
