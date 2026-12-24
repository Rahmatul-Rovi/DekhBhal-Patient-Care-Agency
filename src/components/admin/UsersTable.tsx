/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BadgeCheck, ChevronRight, MailWarning, Search, ShieldCheck, UserRound, X } from "lucide-react";

export type UserRow = {
  id: string;
  name: string;
  email: string;
  image: string;
  emailVerified: boolean;
  kind: "admin" | "caregiver" | "user";
  caregiverId: string;
  createdAt: string;
  lastLoginAt: string;
  methods: string[];
  bookingCount: number;
  patientCount: number;
};

const kindInfo = {
  admin: { label: "অ্যাডমিন", cls: "bg-amber-100 text-amber-700" },
  caregiver: { label: "সেবাকর্মী", cls: "bg-emerald-100 text-emerald-700" },
  user: { label: "সাধারণ ইউজার", cls: "bg-sky-100 text-sky-700" },
};