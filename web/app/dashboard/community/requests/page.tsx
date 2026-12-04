"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useTonConnect } from "../TonConnectProvider";
import DashboardShell from "@/components/dashboard/DashboardShell";

export default function ConnectionRequestsPage() {
  const [activeTab, setActiveTab] = useState<"Incoming" | "Sent">("Incoming");
  const {
    incoming,
    outgoing,
    acceptRequest,
    declineRequest,
    cancelRequest,
  } = useTonConnect();

  const pendingIncoming = useMemo(
    () => incoming.filter((request) => request.status === "Pending").length,
    [incoming]
  );

  const pendingOutgoing = useMemo(
    () => outgoing.filter((request) => request.status === "Pending").length,
    [outgoing]
  );

  const visibleRequests = activeTab === "Incoming" ? incoming : outgoing;

  return (
    <DashboardShell title="Connection Requests">
      <main className="mx-auto max-w-[1200px] space-y-7 px-5 py-8 sm:px-8">
        <div>
          <Link
            href="/dashboard/community"
            className="text-xs font-semibold text-[#23649A] hover:underline"
          >
            ← Back to Mentorship & Community
          </Link>
          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#B68B45]">
            Build your network
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#153956]">
            Connection requests
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718594]">
            Manage invitations from people who would like to connect with you and review the requests you have sent.
          </p>
        </div>

        <section className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-xl border border-[#E0E8EF] bg-white p-5">
            <p className="text-xs text-[#718594]">Pending incoming requests</p>
            <p className="mt-2 text-3xl font-bold text-[#153956]">{pendingIncoming}</p>
            <p className="mt-1 text-[10px] text-[#8293A0]">People waiting for your response</p>
          </article>
          <article className="rounded-xl border border-[#E0E8EF] bg-white p-5">
            <p className="text-xs text-[#718594]">Pending sent requests</p>
            <p className="mt-2 text-3xl font-bold text-[#153956]">{pendingOutgoing}</p>
            <p className="mt-1 text-[10px] text-[#8293A0]">Invitations awaiting a response</p>
          </article>
        </section>

        <section className="overflow-hidden rounded-xl border border-[#E0E8EF] bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EEF2] px-5 py-5 sm:px-6">
            <div>
              <h2 className="text-base font-bold text-[#153956]">Manage invitations</h2>
              <p className="mt-1 text-xs text-[#8293A0]">Review incoming and outgoing requests.</p>
            </div>
            <div className="flex rounded-lg bg-[#F0F4F7] p-1">
              {(["Incoming", "Sent"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-md px-4 py-2 text-xs font-semibold transition ${
                    activeTab === tab
                      ? "bg-white text-[#153956] shadow-sm"
                      : "text-[#718594] hover:text-[#153956]"
                  }`}
                >
                  {tab}
                  <span className="ml-2 rounded-full bg-[#EAF1F6] px-2 py-0.5 text-[10px]">
                    {tab === "Incoming" ? pendingIncoming : pendingOutgoing}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#E8EEF2]">
            {visibleRequests.length > 0 ? (
              visibleRequests.map((request) => (
                <article
                  key={request.id}
                  className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:px-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EAF1FD] text-sm font-bold text-[#4775C1]">
                    {request.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-[#153956]">{request.name}</h3>
                      <span className="rounded-full bg-[#EDF3F8] px-2.5 py-1 text-[9px] font-semibold text-[#526B78]">
                        {request.role}
                      </span>
                      {request.status === "Accepted" && (
                        <span className="rounded-full bg-[#E8F4EE] px-2.5 py-1 text-[9px] font-semibold text-[#4E8A69]">
                          Accepted
                        </span>
                      )}
                      {request.status === "Declined" && (
                        <span className="rounded-full bg-[#FCEEEE] px-2.5 py-1 text-[9px] font-semibold text-[#A85C5C]">
                          Declined
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[#23649A]">{request.headline}</p>
                    <p className="mt-1 text-[10px] text-[#8293A0]">
                      ⌖ {request.location} <span className="mx-1">·</span> {request.sentAt}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                    <Link
                      href={`/dashboard/community/people/${request.id}`}
                      className="rounded-lg border border-[#DCE5EB] px-3 py-2.5 text-[11px] font-semibold text-[#526B78] transition hover:bg-[#F5F8FB]"
                    >
                      View profile
                    </Link>
                    {activeTab === "Incoming" && request.status === "Pending" && (
                      <>
                        <button
                          type="button"
                          onClick={() => declineRequest(request.id)}
                          className="rounded-lg border border-[#DCE5EB] px-3 py-2.5 text-[11px] font-semibold text-[#718594] transition hover:bg-[#F5F8FB]"
                        >
                          Decline
                        </button>
                        <button
                          type="button"
                          onClick={() => acceptRequest(request.id)}
                          className="rounded-lg bg-[#23649A] px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-[#153956]"
                        >
                          Accept
                        </button>
                      </>
                    )}
                    {activeTab === "Sent" && request.status === "Pending" && (
                      <button
                        type="button"
                        onClick={() => cancelRequest(request.id)}
                        className="rounded-lg border border-[#DCE5EB] px-3 py-2.5 text-[11px] font-semibold text-[#718594] transition hover:bg-[#F5F8FB]"
                      >
                        Cancel request
                      </button>
                    )}
                    {activeTab === "Incoming" && request.status !== "Pending" && (
                      <span className="text-[11px] text-[#8293A0]">Response recorded</span>
                    )}
                  </div>
                </article>
              ))
            ) : (
              <div className="px-6 py-14 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F4F7] text-xl text-[#8293A0]">
                  ♧
                </div>
                <h3 className="mt-4 text-sm font-bold text-[#153956]">No requests here yet</h3>
                <p className="mt-2 text-xs text-[#718594]">
                  {activeTab === "Incoming"
                    ? "New invitations from other TON members will appear here."
                    : "Connection requests you send will appear here."}
                </p>
                <Link
                  href="/dashboard/community#discover-people"
                  className="mt-4 inline-flex text-xs font-semibold text-[#23649A] hover:underline"
                >
                  Discover people →
                </Link>
              </div>
            )}
          </div>
        </section>

        <section className="rounded-xl border border-[#E5D8BF] bg-[#FCF8F0] p-5 sm:p-6">
          <h2 className="text-sm font-bold text-[#704F28]">A note about connections</h2>
          <p className="mt-2 text-xs leading-6 text-[#8B795F]">
            Accepting a request adds the person to My Connections but does not automatically create a chat. You choose whether to start a conversation by clicking Message on that person's connection card. Pending requests cannot message you. These sample actions are shared across TON Connect pages and saved in this browser, not in Supabase.
          </p>
        </section>

        <footer className="border-t border-[#E0E8EF] py-5 text-[10px] text-[#8293A0]">
          © 2026 Tose Opportunities Network. Together, we move forward.
        </footer>
      </main>
    </DashboardShell>
  );
}
