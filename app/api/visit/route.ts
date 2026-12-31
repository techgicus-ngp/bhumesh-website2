import { NextResponse } from 'next/server';

/**
 * Receives the visit form and passes it to VISIT_WEBHOOK_URL
 * (a Google Apps Script, a Firebase function, a CRM or an email service).
 * Without that address the site tells the visitor to send the details on WhatsApp, so no enquiry is lost.
 */
const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return NextResponse.json({ ok: false }, { status: 400 });
  if (text(b.website, 200)) return NextResponse.json({ ok: true }); // a hidden field that only bots fill
  const lead = { name: text(b.name, 80), phone: text(b.phone, 15), project: text(b.projectName, 120), date: text(b.date, 10), message: text(b.message, 1000), consent: b.consent === true, at: new Date().toISOString() };
  if (lead.name.length < 2 || !/^[6-9]\d{9}$/.test(lead.phone) || !lead.consent) return NextResponse.json({ ok: false }, { status: 422 });
  const url = process.env.VISIT_WEBHOOK_URL;
  if (!url) return NextResponse.json({ ok: false, reason: 'VISIT_WEBHOOK_URL is not set' }, { status: 503 });
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead), signal: AbortSignal.timeout(8000) });
    return NextResponse.json({ ok: r.ok }, { status: r.ok ? 200 : 502 });
  } catch { return NextResponse.json({ ok: false }, { status: 502 }); }
}
