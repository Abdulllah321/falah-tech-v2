import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  need?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  sourcePage?: string;
  website?: string; // honeypot
};

function clean(val: unknown, max = 500): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, max);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function makeLeadId(): string {
  const now = new Date();
  const ymd = now.toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `FT-${ymd}-${rand}`;
}

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  // Silent honeypot spam guard
  if (clean(body.website, 100)) {
    return NextResponse.json({ ok: true, leadId: makeLeadId(), delivered: true });
  }

  const name = clean(body.name, 120);
  const company = clean(body.company, 140);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 60);
  const need = clean(body.need, 120);
  const budget = clean(body.budget, 80);
  const timeline = clean(body.timeline, 80);
  const message = clean(body.message, 3000);
  const sourcePage = clean(body.sourcePage, 200) || "/";

  if (!name || name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name." },
      { status: 400 },
    );
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }
  if (!need) {
    return NextResponse.json(
      { ok: false, error: "Please select what you need help with." },
      { status: 400 },
    );
  }
  if (!message || message.length < 20) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please share a brief overview of your business need (at least 20 characters).",
      },
      { status: 400 },
    );
  }

  const leadId = makeLeadId();
  const submittedAt = new Date().toISOString();

  const leadRecord = {
    leadId,
    submittedAt,
    sourcePage,
    name,
    company: company || "Not provided",
    email,
    phone: phone || "Not provided",
    need,
    budget: budget || "Not sure yet",
    timeline: timeline || "Flexible",
    message,
  };

  // Always log structured lead record to Vercel Server Logs so no inquiry is ever lost
  console.info("[FALAH_TECH_LEAD]", JSON.stringify(leadRecord));

  const deliveredChannels: string[] = [];

  // Channel 1: Web3Forms (free unlimited email delivery via WEB3FORMS_ACCESS_KEY)
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (web3FormsKey) {
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `[Falah Tech Lead ${leadId}] ${need} — ${name}`,
          from_name: "Falah Tech Website",
          replyto: email,
          name,
          email,
          phone: leadRecord.phone,
          company: leadRecord.company,
          project_type: need,
          budget: leadRecord.budget,
          timeline: leadRecord.timeline,
          page_visited: sourcePage,
          lead_id: leadId,
          message,
        }),
      });
      if (res.ok) deliveredChannels.push("web3forms");
    } catch (err) {
      console.error("[FALAH_TECH_LEAD] Web3Forms error:", err);
    }
  }

  // Channel 2: Resend API (RESEND_API_KEY + CONTACT_TO_EMAIL)
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const contactTo =
    process.env.CONTACT_TO_EMAIL?.trim() || "hello@falah-tech.com";
  const contactFrom =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Falah Tech Leads <onboarding@resend.dev>";

  if (resendKey) {
    try {
      const html = `
        <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;color:#102b2f;border:1px solid #dce8e3;border-radius:14px;overflow:hidden">
          <div style="background:#102b2f;color:#ffffff;padding:20px 24px">
            <div style="font-size:12px;color:#5eead4;font-weight:700;letter-spacing:0.08em;text-transform:uppercase">New Customer Inquiry · ${escapeHtml(leadId)}</div>
            <h2 style="margin:6px 0 0;font-size:20px">${escapeHtml(need)}</h2>
          </div>
          <div style="padding:22px 24px;background:#ffffff">
            <table style="width:100%;border-collapse:collapse;font-size:14px">
              <tr><td style="padding:6px 0;color:#60716f;width:130px"><b>Name</b></td><td>${escapeHtml(name)}</td></tr>
              <tr><td style="padding:6px 0;color:#60716f"><b>Company</b></td><td>${escapeHtml(leadRecord.company)}</td></tr>
              <tr><td style="padding:6px 0;color:#60716f"><b>Email</b></td><td><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
              <tr><td style="padding:6px 0;color:#60716f"><b>Phone / WhatsApp</b></td><td>${escapeHtml(leadRecord.phone)}</td></tr>
              <tr><td style="padding:6px 0;color:#60716f"><b>Budget</b></td><td>${escapeHtml(leadRecord.budget)}</td></tr>
              <tr><td style="padding:6px 0;color:#60716f"><b>Timeline</b></td><td>${escapeHtml(leadRecord.timeline)}</td></tr>
              <tr><td style="padding:6px 0;color:#60716f"><b>Source Page</b></td><td>${escapeHtml(sourcePage)}</td></tr>
            </table>
            <div style="margin-top:16px;padding:14px 16px;border-radius:10px;background:#f7f8f2;border:1px solid #dce8e3">
              <div style="font-size:12px;font-weight:700;color:#087f73;text-transform:uppercase;margin-bottom:6px">Customer Message</div>
              <div style="white-space:pre-wrap;line-height:1.55;font-size:14px">${escapeHtml(message)}</div>
            </div>
          </div>
        </div>`;

      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: contactFrom,
          to: [contactTo],
          reply_to: email,
          subject: `[Falah Tech ${leadId}] ${need} — ${name}`,
          html,
        }),
      });
      if (res.ok) deliveredChannels.push("resend");
    } catch (err) {
      console.error("[FALAH_TECH_LEAD] Resend error:", err);
    }
  }

  // Channel 3: Optional Webhook (Slack / Discord / Telegram / Zapier / Make / Google Sheets)
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const text = [
        `New Falah Tech Lead (${leadId})`,
        `Need: ${need}`,
        `Name: ${name} (${leadRecord.company})`,
        `Email: ${email} | Phone/WA: ${leadRecord.phone}`,
        `Budget: ${leadRecord.budget} | Timeline: ${leadRecord.timeline}`,
        `Page: ${sourcePage}`,
        `Message: ${message}`,
      ].join("\n");

      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          content: text,
          lead: leadRecord,
        }),
      });
      if (res.ok) deliveredChannels.push("webhook");
    } catch (err) {
      console.error("[FALAH_TECH_LEAD] Webhook error:", err);
    }
  }

  return NextResponse.json({
    ok: true,
    leadId,
    delivered: deliveredChannels.length > 0,
    channels: deliveredChannels,
  });
}
