
"use client";

import { useState } from "react";
import {
  Users,
  Crown,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";

type Member = {
  name: string;
  role: string;
  roleShort: string;
  image: string;
  initials: string;
};

const members: Member[] = [
  {
    name: "Mostafa Monoar Bijoy",
    role: "Founder",
    roleShort: "FOUNDER",
    image: "/team/bijoy.jpeg",
    initials: "MB",
  },
  {
    name: "Rahmatul Munim Rovi",
    role: "Chief Executive Officer",
    roleShort: "CEO",
    image: "/team/rovi.jpeg",
    initials: "RR",
  },
  {
    name: "Mehedi Hassan Alif",
    role: "Chief Operating Officer",
    roleShort: "COO",
    image: "/team/alif.jpeg",
    initials: "MA",
  },
  {
    name: "MD. Jewel Rana",
    role: "Managing Director",
    roleShort: "MD",
    image: "/team/jewel.jpeg",
    initials: "JR",
  },
  {
    name: "Mubashsher Salek",
    role: "Chief Technology Officer",
    roleShort: "CTO",
    image: "/team/salek.webp",
    initials: "MS",
  },
];

function Avatar({ m }: { m: Member }) {
  const [failed, setFailed] = useState(false);

  // Keep Rovi's image unchanged; fit the other images fully.
  const isRovi = m.name === "Rahmatul Munim Rovi";

  return (
    <div className="relative mx-auto h-40 w-40 md:h-44 md:w-44">
      {/* Outer Ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-400 via-green-500 to-teal-600 p-[3px] shadow-lg shadow-emerald-200/70 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
        <div className="h-full w-full rounded-full bg-white p-1">
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-emerald-50 to-green-100">
            {failed ? (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-100 to-green-200">
                <span className="text-4xl font-extrabold tracking-wide text-emerald-700">
                  {m.initials}
                </span>
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={m.image}
                alt={m.name}
                className={`h-full w-full transition-transform duration-700 ${
                  isRovi
                    ? "object-cover object-center group-hover:scale-110"
                    : "object-contain object-center"
                }`}
                onError={() => {
                  console.error("Team image not found:", m.image);
                  setFailed(true);
                }}
                loading="eager"
                decoding="async"
              />
            )}
          </div>
        </div>
      </div>

      {/* Verified Badge */}
      <div className="absolute bottom-2 right-1 flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-white bg-emerald-600 text-white shadow-md">
        <ShieldCheck className="h-4 w-4" />
      </div>
    </div>
  );
}

function MemberCard({
  member,
  featured = false,
}: {
  member: Member;
  featured?: boolean;
}) {
  return (
    <div className="group relative overflow-hidden rounded-[2rem] border border-emerald-100/80 bg-white p-7 text-center shadow-[0_10px_40px_-20px_rgba(5,150,105,0.2)] transition-all duration-500 hover:-translate-y-2 hover:border-emerald-300 hover:shadow-[0_25px_55px_-20px_rgba(5,150,105,0.3)]">

      {/* Top Decorative Gradient */}
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500 opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-emerald-50 transition-transform duration-500 group-hover:scale-150" />

      <div className="relative z-10">
        <Avatar m={member} />

        <h3
          className={`mt-6 font-extrabold leading-snug text-gray-900 ${
            featured ? "text-xl" : "text-lg"
          }`}
        >
          {member.name}
        </h3>

        {/* English Designation */}
        <p className="mt-2 text-sm font-semibold text-emerald-700 sm:text-base">
          {member.role}
        </p>

        {/* Role Badge */}
        <div className="mt-4 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-5 py-2 text-sm font-extrabold tracking-[0.16em] text-emerald-700 shadow-sm transition-all duration-300 group-hover:border-emerald-200 group-hover:bg-emerald-100 group-hover:shadow-md">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {member.roleShort}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Team() {
  const leader = members[0];
  const rest = members.slice(1);

  return (
    <section
      id="team"
      className="relative isolate overflow-hidden bg-gradient-to-b from-white via-emerald-50/40 to-emerald-50/80 py-20 sm:py-24 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-emerald-200/30 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-teal-200/30 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-bold text-emerald-700 shadow-sm">
            <Users className="h-4 w-4" />
            আমাদের টিম
          </span>

          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            যাদের হাতে আপনার
            <span className="mt-2 block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              ভরসা ও প্রিয়জনের যত্ন
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
            একদল নিবেদিতপ্রাণ মানুষ, যারা আপনার প্রিয়জনের যত্নকে
            নিজের দায়িত্ব মনে করে। আন্তরিকতা, বিশ্বাস ও দায়িত্বশীলতাই
            আমাদের কাজের মূল ভিত্তি।
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm font-medium text-gray-500">
            <span className="flex items-center gap-2">
              <HeartHandshake className="h-4 w-4 text-emerald-600" />
              আন্তরিকতা
            </span>
            <span className="h-1 w-1 rounded-full bg-emerald-400" />
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              দায়িত্বশীলতা
            </span>
          </div>
        </div>

        {/* Founder */}
        <div className="mt-16">
          <div className="mb-7 flex items-center justify-center gap-2">
            <Crown className="h-5 w-5 text-amber-500" />
            <span className="text-sm font-bold tracking-wide text-gray-700">
              FOUNDER & LEADERSHIP
            </span>
          </div>

          <div className="mx-auto max-w-sm">
            <MemberCard member={leader} featured />
          </div>
        </div>

        {/* Management Team */}
        <div className="mt-14">
          <div className="mb-8 text-center">
            <h3 className="text-xl font-extrabold text-gray-900 sm:text-2xl">
              আমাদের ম্যানেজমেন্ট টিম
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              একসাথে কাজ করছি উন্নত সেবা নিশ্চিত করতে।
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
