"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useTonConnect } from "../TonConnectProvider";
import DashboardShell from "@/components/dashboard/DashboardShell";

export default function MessagesPage() {
  const {
    conversations,
    selectedConversationId,
    openConversation,
    sendMessage: sendSharedMessage,
    selectConversation,
  } = useTonConnect();
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const selectedId = selectedConversationId;

  const filteredConversations = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return conversations;
    return conversations.filter((conversation) =>
      `${conversation.name} ${conversation.role} ${conversation.lastMessage}`
        .toLowerCase()
        .includes(term)
    );
  }, [conversations, search]);

  const selectedConversation =
    conversations.find((conversation) => conversation.id === selectedId) ?? null;

  function handleSendMessage() {
    if (!draft.trim() || !selectedConversation) return;
    sendSharedMessage(draft);
    setDraft("");
  }

  return (
    <DashboardShell title="Messages">
      <main className="mx-auto max-w-[1250px] space-y-6 px-5 py-8 sm:px-8">
        <div>
          <Link
            href="/dashboard/community"
            className="text-xs font-semibold text-[#23649A] hover:underline"
          >
            ← Back to Mentorship & Community
          </Link>
          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#B68B45]">
            Stay connected
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#153956]">
            Messages
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718594]">
            Your conversations appear here when you choose Message on an accepted connection. Messaging is reserved for accepted connections.
          </p>
        </div>

        <section className="grid min-h-[620px] overflow-hidden rounded-2xl border border-[#E0E8EF] bg-white shadow-sm lg:grid-cols-[340px_minmax(0,1fr)]">
          <aside className={`${selectedId ? "hidden lg:flex" : "flex"} min-h-0 flex-col border-b border-[#E8EEF2] lg:border-b-0 lg:border-r`}>
            <div className="border-b border-[#E8EEF2] p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-[#153956]">Conversations</h2>
                <span className="rounded-full bg-[#EDF3F8] px-2.5 py-1 text-[10px] font-semibold text-[#526B78]">
                  {conversations.length}
                </span>
              </div>
              <div className="relative mt-4">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#8293A0]">⌕</span>
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search conversations..."
                  aria-label="Search conversations"
                  className="w-full rounded-lg border border-[#DCE5EB] py-2.5 pl-9 pr-3 text-xs text-[#153956] outline-none placeholder:text-[#9AA9B4] focus:border-[#6BA7A0] focus:ring-2 focus:ring-[#6BA7A0]/15"
                />
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto">
              {filteredConversations.length ? (
                filteredConversations.map((conversation) => (
                  <button
                    key={conversation.id}
                    type="button"
                    onClick={() => openConversation(conversation.id)}
                    className={`flex w-full items-start gap-3 border-b border-[#EEF2F5] px-5 py-4 text-left transition hover:bg-[#F7FAFC] ${
                      selectedId === conversation.id ? "bg-[#F0F6FA]" : "bg-white"
                    }`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF1FD] text-xs font-bold text-[#4775C1]">
                      {conversation.initials}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-bold text-[#153956]">{conversation.name}</span>
                        <span className="shrink-0 text-[9px] text-[#9AA9B4]">{conversation.time}</span>
                      </span>
                      <span className="mt-1 block truncate text-[10px] text-[#718594]">{conversation.role}</span>
                      <span className="mt-1 block truncate text-[10px] text-[#8293A0]">{conversation.lastMessage}</span>
                    </span>
                    {conversation.unread > 0 && (
                      <span className="mt-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#23649A] px-1.5 text-[9px] font-bold text-white">
                        {conversation.unread}
                      </span>
                    )}
                  </button>
                ))
              ) : (
                <div className="p-6 text-center text-xs text-[#8293A0]">
                  No conversations match your search.
                </div>
              )}
            </div>
          </aside>

          <section className={`${selectedId ? "flex" : "hidden lg:flex"} min-h-[620px] min-w-0 flex-col`}>
            {selectedConversation ? (
              <>
                <header className="flex items-center gap-3 border-b border-[#E8EEF2] px-5 py-4 sm:px-6">
                  <button
                    type="button"
                    onClick={() => selectConversation(null)}
                    className="mr-1 rounded-lg border border-[#DCE5EB] px-2.5 py-1.5 text-xs text-[#526B78] lg:hidden"
                    aria-label="Back to conversations"
                  >
                    ←
                  </button>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF1FD] text-xs font-bold text-[#4775C1]">
                    {selectedConversation.initials}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-[#153956]">{selectedConversation.name}</span>
                    <span className="mt-1 block truncate text-[10px] text-[#8293A0]">{selectedConversation.role} · {selectedConversation.location}</span>
                  </span>
                  <Link
                    href={`/dashboard/community/people/${selectedConversation.id}`}
                    className="text-[10px] font-semibold text-[#23649A] hover:underline"
                  >
                    View profile
                  </Link>
                </header>

                <div className="flex-1 space-y-4 overflow-y-auto bg-[#F8FAFC] px-5 py-6 sm:px-7">
                  <div className="mx-auto max-w-xs rounded-full bg-white px-4 py-2 text-center text-[9px] text-[#8293A0] shadow-sm">
                    You are connected on TON. Keep conversations respectful and helpful.
                  </div>
                  {selectedConversation.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 sm:max-w-[72%] ${
                          message.sender === "me"
                            ? "rounded-br-md bg-[#23649A] text-white"
                            : "rounded-bl-md border border-[#E5EBF0] bg-white text-[#526B78]"
                        }`}
                      >
                        <p className="whitespace-pre-wrap text-xs leading-6">{message.text}</p>
                        <p className={`mt-2 text-right text-[9px] ${message.sender === "me" ? "text-white/70" : "text-[#9AA9B4]"}`}>
                          {message.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    handleSendMessage();
                  }}
                  className="border-t border-[#E8EEF2] bg-white p-4 sm:p-5"
                >
                  <div className="flex items-end gap-2">
                    <textarea
                      value={draft}
                      onChange={(event) => setDraft(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" && !event.shiftKey) {
                          event.preventDefault();
                          handleSendMessage();
                        }
                      }}
                      rows={2}
                      placeholder="Write a message..."
                      aria-label="Write a message"
                      className="max-h-32 min-h-[48px] flex-1 resize-y rounded-xl border border-[#DCE5EB] px-4 py-3 text-xs text-[#153956] outline-none placeholder:text-[#9AA9B4] focus:border-[#6BA7A0] focus:ring-2 focus:ring-[#6BA7A0]/15"
                    />
                    <button
                      type="submit"
                      disabled={!draft.trim()}
                      className="rounded-xl bg-[#23649A] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#153956] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Send
                    </button>
                  </div>
                  <p className="mt-2 text-[9px] text-[#9AA9B4]">
                    Demo messages are shared across TON Connect pages and saved in this browser. They are not delivered to another user or stored in Supabase yet.
                  </p>
                </form>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF1F6] text-2xl text-[#4775C1]">✉</div>
                <h2 className="mt-5 text-base font-bold text-[#153956]">Your conversations</h2>
                <p className="mt-2 max-w-sm text-xs leading-6 text-[#8293A0]">
                  You have not opened any conversations yet. Visit My Connections and select Message beside someone you have connected with. Only accepted connections can message you.
                </p>
                <Link
                  href="/dashboard/community/connections"
                  className="mt-5 rounded-lg bg-[#23649A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#153956]"
                >
                  View my connections
                </Link>
              </div>
            )}
          </section>
        </section>

        <section className="rounded-xl border border-[#E5D8BF] bg-[#FCF8F0] p-5 sm:p-6">
          <h2 className="text-sm font-bold text-[#704F28]">Messaging on TON</h2>
          <p className="mt-2 text-xs leading-6 text-[#8B795F]">
            This is a frontend demonstration. A conversation is added here only after you click Message on an accepted connection. Conversations and messages are saved in this browser; real message delivery and backend access checks will be added during Supabase integration.
          </p>
        </section>

        <footer className="border-t border-[#E0E8EF] py-5 text-[10px] text-[#8293A0]">
          © 2026 Tose Opportunities Network. Together, we move forward.
        </footer>
      </main>
    </DashboardShell>
  );
}
