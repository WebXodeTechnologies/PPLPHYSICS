import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      fullName?: string;
      email?: string;
      phone?: string;
      targetExam?: string;
      learningMode?: string;
      message?: string;
      sourcePage?: string;
    };

    const fullName = body.fullName?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const targetExam = body.targetExam?.trim() || "Not specified";
    const learningMode = body.learningMode?.trim() || "Not specified";
    const message = body.message?.trim() || "N/A";
    const sourcePage = body.sourcePage?.trim() || "Website";

    if (!fullName || !phone) {
      return NextResponse.json(
        { error: "Full name and phone number are required." },
        { status: 400 },
      );
    }

    const host = process.env.SMTP_HOST;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const port = Number(process.env.SMTP_PORT || 465);
    const secure =
      process.env.SMTP_SECURE !== undefined
        ? process.env.SMTP_SECURE === "true"
        : port === 465;

    if (!host || !user || !pass) {
      return NextResponse.json(
        { error: "Mail server is not configured." },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    const toAddress = process.env.ENQUIRY_TO_EMAIL || user;
    const fromAddress = process.env.SMTP_FROM || `"PPL Physics" <${user}>`;

    await transporter.sendMail({
      from: fromAddress,
      to: toAddress,
      ...(email ? { replyTo: email } : {}),
      subject: `New Enquiry [${sourcePage}]: ${targetExam} (${learningMode}) — ${fullName}`,
      text: [
        `Source: ${sourcePage}`,
        `Name: ${fullName}`,
        `Phone / WhatsApp: ${phone}`,
        `Email: ${email || "N/A"}`,
        `Target Exam: ${targetExam}`,
        `Learning Mode: ${learningMode}`,
        `Message: ${message}`,
      ].join("\n"),
      html: `
        <h2>New PPL Physics Website Enquiry</h2>
        <p><strong>Source Page:</strong> ${escapeHtml(sourcePage)}</p>
        <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email || "N/A")}</p>
        <p><strong>Target Exam:</strong> ${escapeHtml(targetExam)}</p>
        <p><strong>Learning Mode:</strong> ${escapeHtml(learningMode)}</p>
        <p><strong>Message:</strong><br/>${escapeHtml(message).replaceAll("\n", "<br/>")}</p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("SMTP enquiry error:", error);
    return NextResponse.json(
      { error: "Could not send enquiry right now." },
      { status: 500 },
    );
  }
}
