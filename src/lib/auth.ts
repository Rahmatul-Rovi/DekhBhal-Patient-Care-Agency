import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { db } from "./mongo-client";
import { ObjectId } from "mongodb";
import { sendMail, emailTemplate } from "./mail";

export const auth = betterAuth({
  database: mongodbAdapter(db),
  baseURL: process.env.BETTER_AUTH_URL,

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    requireEmailVerification: true, // ইমেইল ভেরিফাই ছাড়া লগইন হবে না
    sendResetPassword: async ({ user, url }) => {
      await sendMail({
        to: user.email,
        subject: "পাসওয়ার্ড রিসেট | দেখভাল",
        html: emailTemplate({
          title: "পাসওয়ার্ড রিসেট করুন",
          text: `হ্যালো ${user.name}, নতুন পাসওয়ার্ড দিতে নিচের বাটনে চাপুন। লিংকটি এক ঘণ্টা কাজ করবে।`,
          buttonText: "পাসওয়ার্ড বদলান",
          url,
        }),
      });
    },
  },

  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: true, // ভেরিফাই না করা ইউজার লগইন করতে গেলে আবার লিংক যাবে
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      await sendMail({
        to: user.email,
        subject: "ইমেইল যাচাই করুন | দেখভাল",
        html: emailTemplate({
          title: "আপনার ইমেইল যাচাই করুন",
          text: `স্বাগতম ${user.name}! অ্যাকাউন্ট চালু করতে নিচের বাটনে চাপুন।`,
          buttonText: "ইমেইল যাচাই করুন",
          url,
        }),
      });
    },
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  user: {
    additionalFields: {
      // input: false মানে ইউজার নিজে এটা বদলাতে পারবে না, শুধু তুমি ডাটাবেসে বদলাবে
      role: { type: "string", defaultValue: "user", input: false },
    },
  },

  // লগইন করলেই সময় সেভ হবে (সর্বশেষ লগইন দেখানোর জন্য)
  databaseHooks: {
    session: {
      create: {
        after: async (session) => {
          try {
            const id = String(session.userId);
            const filter: any = ObjectId.isValid(id)
              ? { $or: [{ _id: new ObjectId(id) }, { id }] }
              : { id };
            await db
              .collection("user")
              .updateOne(filter, { $set: { lastLoginAt: new Date() } });
          } catch (e) {
            console.error("lastLoginAt error:", e);
          }
        },
      },
    },
  },

  plugins: [nextCookies()],
});