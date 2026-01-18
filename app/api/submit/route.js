export const runtime = "nodejs";

import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req) {
  console.log("🔥 API HIT");

  try {
    const data = await req.json();
    console.log("📦 DATA:", data);

    const message = `
📩 NEW APPLICATION

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Country: ${data.country}
`;

    /* ---------- TELEGRAM ---------- */
    fetch(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text: message,
        }),
      }
    )
      .then(res => res.json())
      .then(r => console.log("📨 Telegram:", r.ok))
      .catch(err => console.error("❌ Telegram error:", err));

    /* ---------- EMAIL ---------- */
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "New Application Received",
      text: message,
    })
      .then(() => console.log("📧 Email sent"))
      .catch(err => console.error("❌ Email error:", err));

    return NextResponse.json({ success: true });

  } catch (err) {
    console.error("❌ API ERROR:", err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
