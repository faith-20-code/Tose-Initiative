import { NextResponse } from "next/server";
import { supabaseAdmin as db } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email";

const DAILY_CAP = 250;
const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const esc = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const when = (d: string) =>
  new Date(d).toLocaleString("en-GB", { timeZone: "Africa/Harare", dateStyle: "medium", timeStyle: "short" });

export async function GET(req: Request) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let sent = 0;
  const send = async (uid: string, kind: string, ref: string, to: string, subject: string, html: string) => {
    if (sent >= DAILY_CAP) return;
    const footer = `<p style="color:#666;font-size:12px">Manage reminders in <a href="${SITE}/settings">your settings</a>.</p>`;
    if (await sendEmail(to, subject, html + footer)) {
      await db.from("email_log").insert({ user_id: uid, kind, ref });
      sent++;
    }
  };

  const { data: sessions } = await db.rpc("due_session_reminders");
  for (const r of sessions ?? [])
    await send(r.user_id, "session", r.ref, r.email, `Reminder: ${r.title}`,
      `<p>${esc(r.title)} starts ${when(r.starts_at)} (Zimbabwe time).</p>
       <p><a href="${esc(r.meet_link)}">Join on Google Meet</a></p>`);

  const { data: deadlines } = await db.rpc("due_deadline_reminders");
  for (const r of deadlines ?? [])
    await send(r.user_id, "deadline", r.ref, r.email, `Closing soon: ${r.title}`,
      `<p>An opportunity you saved closes on ${r.deadline}.</p>
       <p><a href="${esc(r.url)}">${esc(r.title)}</a></p>`);

  const now = new Date();
  const isodow = ((now.getUTCDay() + 6) % 7) + 1; // Monday = 1
  if (isodow <= 5) {
    const monday = new Date(now);
    monday.setUTCDate(now.getUTCDate() - (isodow - 1));
    const week = monday.toISOString().slice(0, 10);

    const { data: rows } = await db.rpc("weekly_digest", { p_week: week, p_isodow: isodow });
    const byUser = new Map<string, { email: string; items: any[] }>();
    for (const r of rows ?? []) {
      const u = byUser.get(r.user_id) ?? { email: r.email, items: [] };
      u.items.push(r);
      byUser.set(r.user_id, u);
    }
    for (const [uid, u] of byUser) {
      const list = u.items
        .map((i) => `<li><a href="${esc(i.url)}">${esc(i.title)}</a>${i.provider ? " – " + esc(i.provider) : ""}${i.deadline ? ` (closes ${i.deadline})` : ""}</li>`)
        .join("");
      await send(uid, "weekly", week, u.email, "Your weekly picks",
        `<p>Here are this week's opportunities for you:</p><ul>${list}</ul>`);
    }
  }
  return NextResponse.json({ sent });
}