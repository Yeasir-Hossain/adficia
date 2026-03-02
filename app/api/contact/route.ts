import { Resend } from "resend";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const TO = process.env.CONTACT_EMAIL ?? "yeasir06@gmail.com";
  try {
    const body = await request.json();
    const { name, company, email, campaignType, budget, message } = body as {
      name: string;
      company: string;
      email: string;
      campaignType: string;
      budget: string;
      message: string;
    };

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

    await resend.emails.send({
      // 'from' must be a verified domain in production.
      // For testing Resend allows onboarding@resend.dev.
      from: "Adficia Enquiry <onboarding@resend.dev>",
      to: TO,
      replyTo: email,
      subject: `New Partnership Enquiry — ${name}${company ? ` · ${company}` : ""}`,
      html: `
        <div style="font-family:Georgia,serif;max-width:620px;margin:0 auto;color:#1A1A2E">
          <div style="border-left:3px solid #C9A84C;padding:24px 32px;margin-bottom:32px">
            <p style="margin:0 0 4px;font-size:11px;text-transform:uppercase;letter-spacing:0.2em;color:#C9A84C">
              New Enquiry via Adficia
            </p>
            <h1 style="margin:0;font-size:26px;font-weight:700;color:#0F1F3D">
              Partnership Request
            </h1>
          </div>

          <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:32px">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E2D9CC;color:#706F6E;width:140px">Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #E2D9CC;font-weight:600">${name}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E2D9CC;color:#706F6E">Company</td>
              <td style="padding:10px 0;border-bottom:1px solid #E2D9CC">${company || "—"}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E2D9CC;color:#706F6E">Email</td>
              <td style="padding:10px 0;border-bottom:1px solid #E2D9CC">
                <a href="mailto:${email}" style="color:#C9A84C">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E2D9CC;color:#706F6E">Campaign Type</td>
              <td style="padding:10px 0;border-bottom:1px solid #E2D9CC">${campaignType || "—"}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;color:#706F6E">Budget</td>
              <td style="padding:10px 0">${budget || "—"}</td>
            </tr>
          </table>

          <div style="background:#FAF7F2;padding:24px 28px;border-radius:0;margin-bottom:32px">
            <p style="margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:0.2em;color:#706F6E">Message</p>
            <p style="margin:0;line-height:1.7;white-space:pre-wrap">${message}</p>
          </div>

          <p style="font-size:11px;color:#A0A0A0;border-top:1px solid #E2D9CC;padding-top:16px">
            Submitted via adficia.com · Reply directly to this email to respond to ${name}.
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[contact] Resend error:", err);
    return NextResponse.json(
      { error: "Failed to send. Please try again." },
      { status: 500 }
    );
  }
}
