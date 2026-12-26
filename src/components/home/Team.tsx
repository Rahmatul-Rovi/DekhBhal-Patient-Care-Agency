"use client";

import { useState } from "react";
import { Users, ShieldCheck, HeartHandshake } from "lucide-react";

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
    image: "/team/jewel.jpg",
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

  // Rovi এর ছবি আগের মতো cover, বাকিদের পুরো ছবি দেখাবে
  const isRovi = m.name === "Rahmatul Munim Rovi";

  return (
    <div className="relative mx-auto h-36 w-36 sm:h-40 sm:w-40">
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
                onError={() => setFailed(true)}
                loading="eager"
                decoding="async"
              />
            )}
          </div>
        </div>
      </div>

      <div className="absolute bottom-1 right-0 flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-white bg-emerald-600 text-white shadow-md">
        <ShieldCheck className="h-4 w-4" />
      </div>
    </div>
  );
}