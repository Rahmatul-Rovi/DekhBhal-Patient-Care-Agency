"use client";

import { useState } from "react";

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
    role: "প্রতিষ্ঠাতা",
    roleShort: "Founder",
    image: "/team/bijoy.jpg",
    initials: "MB",
  },
  {
    name: "Rahmatul Munim Rovi",
    role: "চিফ এক্সিকিউটিভ অফিসার",
    roleShort: "CEO",
    image: "/team/rovi.jpg",
    initials: "RR",
  },
  {
    name: "Mehedi Hassan Alif",
    role: "চিফ অপারেটিং অফিসার",
    roleShort: "COO",
    image: "/team/alif.jpg",
    initials: "MA",
  },
  {
    name: "MD. Jewel Rana",
    role: "ম্যানেজিং ডিরেক্টর",
    roleShort: "MD",
    image: "/team/jewel.jpg",
    initials: "JR",
  },
  
  {
    name: "Mubashsher Salek",
    role: "চিফ টেকনোলজি অফিসার",
    roleShort: "CTO",
    image: "/team/salek.jpg",
    initials: "MS",
  },
];

function Avatar({ m }: { m: Member }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative mx-auto h-40 w-40 rounded-full bg-gradient-to-br from-emerald-300 to-green-500 p-1.5 shadow-lg shadow-emerald-300/50 transition-transform duration-300 group-hover:scale-105 md:h-44 md:w-44">
      <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-emerald-50">
        {failed ? (
          <span className="text-4xl font-bold text-emerald-600">
            {m.initials}
          </span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={m.image}
            alt={m.name}
            className="h-full w-full object-cover"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}

export default function Team() {
  const leader = members[0];
  const rest = members.slice(1);

  return (
    <section id="team" className="bg-gradient-to-b from-white to-emerald-50/60 py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-700">
            আমাদের টিম
          </span>
          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            যাদের হাতে আপনার ভরসা
          </h2>
          <p className="mt-4 text-gray-600">
            একদল নিবেদিতপ্রাণ মানুষ, যারা আপনার প্রিয়জনের যত্নকে নিজের দায়িত্ব
            মনে করে।
          </p>
        </div>

        {/* প্রতিষ্ঠাতা */}
        <div className="mt-14 flex justify-center">
          <div className="group w-full max-w-sm rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-xl shadow-emerald-100/60 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-300 hover:shadow-2xl">
            <Avatar m={leader} />
            <h3 className="mt-6 text-xl font-bold text-gray-900">{leader.name}</h3>
            <p className="mt-1 font-semibold text-emerald-600">{leader.role}</p>
            <span className="mt-3 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold tracking-wider text-emerald-700">
              {leader.roleShort.toUpperCase()}
            </span>
          </div>
        </div>

        {/* বাকি ৪ জন */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((m) => (
            <div
              key={m.name}
              className="group rounded-3xl border border-emerald-100 bg-white p-7 text-center shadow-lg shadow-emerald-100/50 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-300 hover:shadow-2xl"
            >
              <Avatar m={m} />
              <h3 className="mt-6 text-lg font-bold text-gray-900">{m.name}</h3>
              <p className="mt-1 text-sm font-semibold text-emerald-600">{m.role}</p>
              <span className="mt-3 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold tracking-wider text-emerald-700">
                {m.roleShort}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}