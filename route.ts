import { NextResponse } from "next/server";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));

export async function POST(req: Request) {
  let b: Record<string, string>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const { name = "", email = "", business = "", service = "", budget = "", details = "" } = b;
  if (name.trim().length < 2 || !/^\S+@\S+\.\S+$/.test(email) || details.trim().length < 10)
    return NextResponse.json({ error: "Please complete the required fields correctly." }, { status: 400 });

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to)
    return NextResponse.json({ error: "Contact form is not configured yet (missing RESEND_API_KEY / CONTACT_TO_EMAIL). Please use WhatsApp or email instead." }, { status: 503 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev",
      to: [to], reply_to: email,
      subject: `New inquiry from ${name}`,
      html: `<p><b>Name:</b> ${esc(name)}</p><p><b>Email:</b> ${esc(email)}</p><p><b>Business:</b> ${esc(business)}</p><p><b>Service:</b> ${esc(service)}</p><p><b>Budget:</b> ${esc(budget)}</p><p><b>Details:</b><br>${esc(details).replace(/\n/g, "<br>")}</p>`,
    }),
  });
  if (!res.ok) return NextResponse.json({ error: "Email provider rejected the message. Check your Resend settings." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
