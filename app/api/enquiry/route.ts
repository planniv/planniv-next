const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "Invalid request." }, { status: 400 });

  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.company)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const contact = clean(body.contact, 160);
  if (!name || !contact) return Response.json({ error: "Please add your name and contact details." }, { status: 400 });

  const text = [
    `Name: ${name}`,
    `Contact: ${contact}`,
    `Space type: ${clean(body.type, 60)}`,
    `Timeline: ${clean(body.time, 60)}`,
    `Message: ${clean(body.message) || "—"}`,
  ].join("\n");

  const { RESEND_API_KEY: key, ENQUIRY_TO_EMAIL: to, ENQUIRY_FROM_EMAIL: from } = process.env;
  if (!key || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[enquiry – email not configured]\n" + text);
      return Response.json({ ok: true });
    }
    return Response.json({ error: "Enquiries are not configured yet. Please contact us directly." }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject: `New project enquiry from ${name}`, text }),
  });
  if (!res.ok) return Response.json({ error: "We could not send your enquiry. Please try again." }, { status: 502 });
  return Response.json({ ok: true });
}
