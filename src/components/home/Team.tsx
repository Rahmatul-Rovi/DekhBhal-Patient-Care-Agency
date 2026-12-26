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