import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  source: z.string().trim().max(80).optional().default("website"),
  websiteHoneypot: z.string().max(0).optional().default(""),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message || "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

    const { email, source, websiteHoneypot } = parsed.data;

    if (websiteHoneypot && websiteHoneypot.length > 0) {
      return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
    }

    const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL;
    const resendApiKey = process.env.RESEND_API_KEY;
    const resendAudienceId = process.env.RESEND_AUDIENCE_ID;

    // 1. Prefer dedicated Newsletter Webhook if configured
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, subscribedAt: new Date().toISOString() }),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          { ok: false, error: "Newsletter provider rejected the subscription. Please try again." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Subscribed! Watch your inbox for BeOSMM insights.",
      });
    }

    // 2. Otherwise use Resend Audiences API if both key and audience ID are present
    if (resendApiKey && resendAudienceId) {
      const resend = new Resend(resendApiKey);
      const { error } = await resend.contacts.create({
        email,
        audienceId: resendAudienceId,
        unsubscribed: false,
      });

      if (error) {
        return NextResponse.json(
          { ok: false, error: error.message || "Could not complete subscription." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Subscribed! Welcome to the BeOSMM newsletter.",
      });
    }

    // Never simulate a successful subscription when no provider is configured
    return NextResponse.json(
      {
        ok: false,
        error:
          "Newsletter subscription provider is not configured yet (set RESEND_API_KEY + RESEND_AUDIENCE_ID or NEWSLETTER_WEBHOOK_URL).",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
