import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  organization: z.string().trim().max(200).optional().default(""),
  inquiryType: z.enum(["Leadership opportunity", "Speaking invitation", "Guest teaching or mentoring", "Advisory conversation", "Other"]),
  message: z.string().trim().min(20).max(3000),
  consent: z.literal(true),
  website: z.string().max(200).optional().default(""),
});

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character] ?? character);
}

export async function POST(request: Request) {
  let payload: unknown;
  try { payload = await request.json(); } catch { return Response.json({ message: "Invalid request." }, { status: 400 }); }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) return Response.json({ message: "Please check the form and try again." }, { status: 400 });

  if (parsed.data.website) return Response.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return Response.json({ message: "The contact form is not configured yet. Please use the email link instead." }, { status: 503 });

  const resend = new Resend(apiKey);
  const { name, email, organization, inquiryType, message } = parsed.data;
  const result = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL || "Dr. Mohit Saxena Portfolio <onboarding@resend.dev>",
    to: [process.env.CONTACT_TO_EMAIL || "drmnsaxena@gmail.com"],
    replyTo: email,
    subject: `Portfolio inquiry: ${inquiryType}`,
    html: `<h2>New portfolio inquiry</h2><p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Organization:</strong> ${escapeHtml(organization || "Not provided")}</p><p><strong>Type:</strong> ${escapeHtml(inquiryType)}</p><p><strong>Message:</strong></p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
  });

  if (result.error) return Response.json({ message: "The message could not be sent. Please email directly instead." }, { status: 502 });
  return Response.json({ ok: true });
}
