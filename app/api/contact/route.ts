import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(40).optional().default(""),
  companyName: z.string().trim().max(120).optional().default(""),
  websiteUrl: z
    .string()
    .trim()
    .max(200)
    .optional()
    .default("")
    .refine(
      (val) => !val || /^https?:\/\/.+/i.test(val) || /^[a-z0-9.-]+\.[a-z]{2,}/i.test(val),
      "Please enter a valid website URL."
    ),
  serviceRequired: z.string().trim().min(2, "Please select a service."),
  estimatedBudget: z.string().trim().min(2, "Please select an estimated budget."),
  projectDescription: z
    .string()
    .trim()
    .min(15, "Please share at least 15 characters describing your project goals.")
    .max(3000),
  // Honeypot spam protection
  companyFax: z.string().max(0).optional().default(""),
  formRenderedAt: z.number().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message || "Please check your inquiry fields.",
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Spam guard: honeypot field must remain empty
    if (data.companyFax && data.companyFax.length > 0) {
      return NextResponse.json({ ok: false, error: "Invalid submission." }, { status: 400 });
    }

    // Basic bot-speed guard (submitted faster than 1.5s after mount)
    if (data.formRenderedAt && Date.now() - data.formRenderedAt < 1500) {
      return NextResponse.json(
        { ok: false, error: "Please take a moment before submitting the form." },
        { status: 429 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail =
      process.env.CONTACT_RECIPIENT_EMAIL ||
      process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
      "hello@beosmm.com";
    const fromEmail = process.env.RESEND_FROM_EMAIL || "BeOSMM <noreply@beosmm.com>";

    if (!resendApiKey) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email delivery service is not configured yet (missing RESEND_API_KEY). Please reach out directly via email or configure Resend in your environment.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(resendApiKey);

    const normalizedUrl =
      data.websiteUrl && !/^https?:\/\//i.test(data.websiteUrl)
        ? `https://${data.websiteUrl}`
        : data.websiteUrl || "Not provided";

    const { data: sendResult, error } = await resend.emails.send({
      from: fromEmail,
      to: [recipientEmail],
      replyTo: data.email,
      subject: `[BeOSMM Lead Inquiry] ${data.serviceRequired} — ${data.fullName}`,
      text: [
        `New Business Inquiry via BeOSMM.com`,
        `------------------------------------`,
        `Full Name: ${data.fullName}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone || "Not provided"}`,
        `Company: ${data.companyName || "Not provided"}`,
        `Website: ${normalizedUrl}`,
        `Service Required: ${data.serviceRequired}`,
        `Estimated Budget: ${data.estimatedBudget}`,
        ``,
        `Project Description:`,
        data.projectDescription,
      ].join("\n"),
    });

    if (error || !sendResult?.id) {
      return NextResponse.json(
        {
          ok: false,
          error:
            error?.message ||
            "Unable to deliver your inquiry right now. Please try again or email us directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Your inquiry has been received. Our team will respond within 1 business day.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
