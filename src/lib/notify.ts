import Notification from "@/models/Notification";
import { sendMail, emailTemplate } from "@/lib/mail";

export async function notifyCaregiver(o: {
  caregiverId: string;
  email?: string;
  name: string;
  title: string;
  message: string;
  bookingId: string;
  path: string;
  button: string;
}) {
  await Notification.create({
    caregiver: o.caregiverId,
    title: o.title,
    message: o.message,
    bookingId: o.bookingId,
  });

  if (o.email) {
    try {
      await sendMail({
        to: o.email,
        subject: `${o.title} | দেখভাল`,
        html: emailTemplate({
          title: o.title,
          text: `হ্যালো ${o.name}, ${o.message}`,
          buttonText: o.button,
          url: `${process.env.BETTER_AUTH_URL}${o.path}`,
        }),
      });
    } catch (e) {
      console.error("Notify mail error:", e);
    }
  }
}