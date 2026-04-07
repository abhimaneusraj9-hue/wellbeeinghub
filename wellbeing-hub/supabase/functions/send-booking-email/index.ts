/**
 * Wellbeing Hub — Supabase Edge Function
 * Sends a booking confirmation email via the Resend API.
 *
 * Deploy command:
 *   supabase functions deploy send-booking-email
 *
 * Set the secret before deploying:
 *   supabase secrets set RESEND_API_KEY=re_xxxxxxxxxxxxxxxxx
 *
 * Get a free Resend API key at: https://resend.com
 * Verify your sending domain in the Resend dashboard, then update FROM_EMAIL below.
 */

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY") ?? "";
// For testing use Resend's shared address: "onboarding@resend.dev"
// For production, verify your own domain at resend.com and replace this.
const FROM_EMAIL     = "onboarding@resend.dev";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin":  "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req: Request) => {
  // Handle CORS preflight (required for browser fetch)
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: CORS_HEADERS });
  }

  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      { status: 405, headers: { "Content-Type": "application/json", ...CORS_HEADERS } }
    );
  }

  try {
    const { name, email, service, date, time } = await req.json();

    if (!RESEND_API_KEY) {
      throw new Error("Missing RESEND_API_KEY secret");
    }

    if (!name || !email || !service || !date || !time) {
      return new Response(
        JSON.stringify({ error: "Missing required booking fields" }),
        { status: 400, headers: { "Content-Type": "application/json", ...CORS_HEADERS } }
      );
    }

    // Format the date nicely
    const formattedDate = new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", {
      weekday: "long",
      year:    "numeric",
      month:   "long",
      day:     "numeric",
    });

    // Build the HTML email body
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Booking Confirmed — Wellbeing Hub</title>
</head>
<body style="margin:0;padding:40px 20px;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <div style="max-width:540px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#7c6ff7,#4ade80);padding:36px 40px;text-align:center;">
      <div style="font-size:2rem;margin-bottom:8px;">✦</div>
      <div style="font-size:1.5rem;font-weight:800;color:#fff;letter-spacing:-0.02em;">Wellbeing Hub</div>
    </div>

    <!-- Body -->
    <div style="padding:40px;">
      <h1 style="font-size:1.5rem;font-weight:700;color:#111;margin:0 0 8px;">Booking Confirmed! 🎉</h1>
      <p style="color:#666;font-size:0.9rem;line-height:1.6;margin:0 0 28px;">
        Hi <strong style="color:#111">${name}</strong>, your session has been successfully booked.
        We look forward to seeing you!
      </p>

      <!-- Booking summary -->
      <div style="background:#f8f7ff;border-radius:10px;padding:20px;margin-bottom:28px;">
        ${[
          ["Service", service],
          ["Date",    formattedDate],
          ["Time",    time],
          ["Name",    name],
        ].map(([label, value], i, arr) => `
          <div style="display:flex;justify-content:space-between;padding:10px 0;font-size:0.875rem;
            ${i < arr.length - 1 ? "border-bottom:1px solid #e9e8f5;" : ""}">
            <span style="color:#888">${label}</span>
            <span style="font-weight:600;color:#111">${value}</span>
          </div>
        `).join("")}
      </div>

      <p style="color:#666;font-size:0.875rem;line-height:1.6;margin:0 0 24px;">
        To reschedule or cancel, please contact us at least <strong>24 hours</strong> before your session.
      </p>

      <a href="mailto:hello@wellbeinghub.co.uk"
        style="display:inline-block;background:linear-gradient(135deg,#7c6ff7,#5a52c5);color:#fff;
          text-decoration:none;padding:12px 28px;border-radius:50px;font-size:0.875rem;font-weight:600;">
        Contact Us
      </a>
    </div>

    <!-- Footer -->
    <div style="padding:20px 40px 32px;text-align:center;color:#aaa;font-size:0.78rem;border-top:1px solid #f0f0f0;">
      <p style="margin:0 0 4px;">Wellbeing Hub · 14 Wellness Lane, London, W1A 1AA</p>
      <p style="margin:0;">© 2026 Wellbeing Hub. All rights reserved.</p>
    </div>
  </div>
</body>
</html>`;

    // Send via Resend
    const res = await fetch("https://api.resend.com/emails", {
      method:  "POST",
      headers: {
        "Content-Type":  "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from:    FROM_EMAIL,
        to:      [email],
        subject: `Booking Confirmed — ${service} on ${formattedDate}`,
        html,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Resend API error ${res.status}: ${errText}`);
    }

    return new Response(
      JSON.stringify({ success: true }),
      { headers: { "Content-Type": "application/json", ...CORS_HEADERS } }
    );

  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("send-booking-email error:", message);

    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { "Content-Type": "application/json", ...CORS_HEADERS } }
    );
  }
});
