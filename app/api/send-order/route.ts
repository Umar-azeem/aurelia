import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    // ---- Text fields ----
    const service = String(formData.get("service") || "");
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");
    const language = String(formData.get("language") || "");
    const location = String(formData.get("location") || "");
    const date = String(formData.get("date") || "");
    const time = String(formData.get("time") || "");
    const signatures = String(formData.get("signatures") || "");
    const documents = String(formData.get("documents") || "");
    const country = String(formData.get("country") || "");
    const docType = String(formData.get("docType") || "");
    const pickup = String(formData.get("pickup") || "");
    const delivery = String(formData.get("delivery") || "");
    const notes = String(formData.get("notes") || "");
    const price = String(formData.get("price") || "");

    if (!service || !name || !email) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // ---- Attachments ----
    const fileAttachments: { filename: string; content: Buffer }[] = [];
    const files = formData.getAll("attachments") as File[];

    for (const file of files) {
      if (file && file.size > 0) {
        const bytes = await file.arrayBuffer();
        fileAttachments.push({
          filename: file.name,
          content: Buffer.from(bytes),
        });
      }
    }

    // ---- Build email body ----
    const isApostille = service === "Apostille";

    const emailBody = `
New Order Request
---------------------------------
Service: ${service}
Name: ${name}
Email: ${email}
Phone: ${phone}
Language: ${language}

Location: ${isApostille ? pickup : location}

${
  isApostille
    ? `Documents: ${documents} (${docType})
Destination: ${country}
Pickup: ${pickup}
Delivery: ${delivery}`
    : `Date: ${date} at ${time}
Signatures: ${signatures}`
}

Notes: ${notes || "None"}
Attachments: ${
      fileAttachments.length
        ? `${fileAttachments.length} file(s) — attached below`
        : "None"
    }

Estimated Price: $${price}
---------------------------------
Sent from aurelia-iota-seven.vercel.app
    `.trim();

    // ---- Send via Gmail ----
    const info = await transporter.sendMail({
      from: `"Aurelia Notary" <${process.env.GMAIL_USER}>`,
      to: "irina.notary@gmail.com",
      replyTo: email,
      subject: `New Order: ${service} for ${name}`,
      text: emailBody,
      attachments: fileAttachments,
    });

    return NextResponse.json({ ok: true, id: info.messageId });
  } catch (err) {
    console.error("Send order error:", err);
    const message = err instanceof Error ? err.message : "Failed to send";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}