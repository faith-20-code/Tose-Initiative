"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useTonConnect } from "../TonConnectProvider";
import DashboardShell from "@/components/dashboard/DashboardShell";

export default function MyConnectionsPage() {
  const router = useRouter();
  const { connections, removeConnection, openConversation } = useTonConnect();
  const [search, setSearch] = useState("");
  const [removingId, setRemovingId] = useState<string | null>(null);

  const filteredConnections = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return connections;

    return connections.filter((connection) =>
      [
        connection.name,
        connection.role,
        connection.headline,
        connection.location,
        ...connection.skills,
      ]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [connections, search]);

  return (
    <DashboardShell title="My Connections">
      <main className="mx-auto max-w-[1200px] space-y-7 px-5 py-8 sm:px-8">
        <div>
          <Link
            href="/dashboard/community"
            className="text-xs font-semibold text-[#23649A] hover:underline"
          >
            ← Back to Mentorship & Community
          </Link>
          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#B68B45]">
            Your network
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#153956]">
            My connections
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718594]">
            Keep track of the people you have connected with through TON. Build relationships, learn together and explore opportunities to collaborate.
          </p>
        </div>

        <section className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-xl border border-[#E0E8EF] bg-white p-5">
            <p className="text-xs text-[#718594]">Accepted connections</p>
            <p className="mt-2 text-3xl font-bold text-[#153956]">
              {connections.length}
            </p>
            <p className="mt-1 text-[10px] text-[#8293A0]">
              People in your network
            </p>
          </article>
          <article className="rounded-xl border border-[#E0E8EF] bg-white p-5">
            <p className="text-xs text-[#718594]">Your network</p>
            <p className="mt-2 text-lg font-bold text-[#153956]">
              Learn and grow together
            </p>
            <p className="mt-1 text-[10px] text-[#8293A0]">
You can choose when to start a conversation with any accepted connection.
            </p>
          </article>
        </section>

        <section className="overflow-hidden rounded-xl border border-[#E0E8EF] bg-white">
          <div className="flex flex-col gap-4 border-b border-[#E8EEF2] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="text-base font-bold text-[#153956]">
                People in your network
              </h2>
              <p className="mt-1 text-xs text-[#8293A0]">
                View profiles and manage your connections.
              </p>
            </div>
            <div className="relative w-full sm:max-w-[340px]">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#8293A0]">
                ⌕
              </span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, skill or interest..."
                aria-label="Search connections"
                className="w-full rounded-lg border border-[#DCE5EB] bg-white py-3 pl-9 pr-3 text-xs text-[#153956] outline-none transition placeholder:text-[#9AA9B4] focus:border-[#6BA7A0] focus:ring-2 focus:ring-[#6BA7A0]/15"
              />
            </div>
          </div>

          {filteredConnections.length > 0 ? (
            <div className="divide-y divide-[#E8EEF2]">
              {filteredConnections.map((connection) => (
                <article
                  key={connection.id}
                  className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:px-6"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#EAF1FD] text-sm font-bold text-[#4775C1]">
                    {connection.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-[#153956]">
                        {connection.name}
                      </h3>
                      <span className="rounded-full bg-[#EDF3F8] px-2.5 py-1 text-[9px] font-semibold text-[#526B78]">
                        {connection.role}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#23649A]">
                      {connection.headline}
                    </p>
                    <p className="mt-1 text-[10px] text-[#8293A0]">
                      ⌖ {connection.location}
                      <span className="mx-1">·</span>
                      {connection.connectedSince}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {connection.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-[#F0F4F7] px-2.5 py-1 text-[9px] text-[#526B78]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                    <Link
                      href={`/dashboard/community/people/${connection.id}`}
                      className="rounded-lg border border-[#DCE5EB] px-3 py-2.5 text-[11px] font-semibold text-[#526B78] transition hover:bg-[#F5F8FB]"
                    >
                      View profile
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        const isAccepted = connections.some(
                          (person) => person.id === connection.id
                        );
                        if (!isAccepted) {
                          window.alert("Connect first. You can message someone only after their connection request has been accepted.");
                          return;
                        }
                        openConversation(connection.id);
                        router.push("/dashboard/community/messages");
                      }}
                      className="rounded-lg bg-[#23649A] px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-[#153956]"
                    >
                      Message
                    </button>
                    <button
                      type="button"
                      onClick={() => setRemovingId(connection.id)}
                      className="rounded-lg border border-[#E7DADA] px-3 py-2.5 text-[11px] font-semibold text-[#A06464] transition hover:bg-[#FCF3F3]"
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="px-6 py-14 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F4F7] text-xl text-[#8293A0]">
                ♧
              </div>
              <h3 className="mt-4 text-sm font-bold text-[#153956]">
                {search ? "No matching connections" : "Your network is ready to grow"}
              </h3>
              <p className="mt-2 text-xs text-[#718594]">
                {search
                  ? "Try another name, skill or interest."
                  : "When someone accepts your connection request, they will appear here."}
              </p>
              {!search && (
                <Link
                  href="/dashboard/community#discover-people"
                  className="mt-4 inline-flex text-xs font-semibold text-[#23649A] hover:underline"
                >
                  Discover people →
                </Link>
              )}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-[#E5D8BF] bg-[#FCF8F0] p-5 sm:p-6">
          <h2 className="text-sm font-bold text-[#704F28]">
            Managing your connections
          </h2>
          <p className="mt-2 text-xs leading-6 text-[#8B795F]">
            Only accepted connections appear here. Clicking Message is optional: it opens that person's conversation, creating one only when you choose to start chatting. Removing a connection also removes their conversation from this browser.
          </p>
        </section>

        <footer className="border-t border-[#E0E8EF] py-5 text-[10px] text-[#8293A0]">
          © 2026 Tose Opportunities Network. Together, we move forward.
        </footer>
      </main>

      {removingId && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#102B40]/45 px-5">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="remove-connection-title"
            className="w-full max-w-md rounded-2xl border border-[#E0E8EF] bg-white p-6 shadow-xl"
          >
            <h2
              id="remove-connection-title"
              className="text-lg font-bold text-[#153956]"
            >
              Remove this connection?
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#718594]">
              This person will be removed from your connections and their conversation will no longer be available. You can send a new connection request later.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRemovingId(null)}
                className="rounded-lg border border-[#DCE5EB] px-4 py-2.5 text-xs font-semibold text-[#526B78] hover:bg-[#F5F8FB]"
              >
                Keep connection
              </button>
              <button
                type="button"
                onClick={() => removeConnection(removingId)}
                className="rounded-lg bg-[#A85C5C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#884747]"
              >
                Remove connection
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
