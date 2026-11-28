import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export function emailTemplate(opts: {
  title: string;
  text: string;
  buttonText: string;
  url: string;
}) {
  return `
  <div style="font-family:Arial,sans-serif;background:#f0fdf4;padding:30px">
    <div style="max-width:480px;margin:auto;background:#fff;border-radius:20px;padding:32px;border:1px solid #d1fae5">
      <h2 style="color:#047857;margin:0 0 4px">দেখভাল | Dekhbhal</h2>
      <hr style="border:none;border-top:1px solid #d1fae5;margin:16px 0" />
      <h3 style="color:#111827">${opts.title}</h3>
      <p style="color:#4b5563;line-height:1.7">${opts.text}</p>
      <p style="text-align:center;margin:28px 0">
        <a href="${opts.url}" style="background:#059669;color:#fff;padding:14px 30px;border-radius:999px;text-decoration:none;font-weight:bold">${opts.buttonText}</a>
      </p>
      <p style="color:#9ca3af;font-size:12px">বাটন কাজ না করলে এই লিংকটি ব্রাউজারে পেস্ট করুন:<br/>${opts.url}</p>
      <p style="color:#9ca3af;font-size:12px">আপনি এটি না চাইলে এই ইমেইল উপেক্ষা করুন।</p>
    </div>
  </div>`;
}

export async function sendMail(opts: {
  to: string;
  subject: string;
  html: string;
}) {
  await transporter.sendMail({
    from: `"Dekhbhal | দেখভাল" <${process.env.GMAIL_USER}>`,
    to: opts.to,
    subject: opts.subject,
    html: opts.html,
  });
}