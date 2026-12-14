"use client";

import React, { useState } from "react";
import Image from "next/image";
import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import {
  ArrowDownRight,
  Linkedin,
} from "lucide-react";

/**
 * RankMantra — Editorial & Interactive Team Page
 * Single-file React implementation with bespoke SVG avatars,
 * department filtering, grid/index switcher, and leadership profiles.
 *
 * Visual direction: "print proof" — hard ink outlines, offset block shadows,
 * a cool paper ground, and RankMantra red used as the single loud colour.
 */

// --- DATA DEFINITIONS ---

const LEADERSHIP = [
  {
    id: "priyanka-anand",
    index: "01",
    name: "Priyanka Anand",
    role: "CEO",
    department: "Executive Leadership",
    image: "/our-team/2.webp",
    initials: "PA",
    accentFrom: "#dc2626",
    accentTo: "#ea580c",
  },
  {
    id: "abhishek-anand",
    index: "02",
    name: "Abhishek Anand",
    role: "Co-Founder",
    department: "Executive Leadership",
    image: "/our-team/1.webp",
    initials: "AA",
    accentFrom: "#ea580c",
    accentTo: "#f59e0b",
  },
  {
    id: "paras-arora",
    index: "03",
    name: "Paras Arora",
    role: "Director",
    department: "Executive Leadership",
    image: "/team/director.jpg",
    initials: "PA",
    accentFrom: "#b91c1c",
    accentTo: "#9a3412",
  },
];

const TEAM_MEMBERS = [
  {
    id: "rohit-chauhan",
    name: "Rohit Chauhan",
    role: "Sr. Developer",
    department: "Development",
    gender: "male",
    initials: "RC",
    palette: { bg: "#FEF2F2", ink: "#991B1B", accent: "#DC2626", secondary: "#FDBA74" },
    summary: "Builds backend features, WordPress websites, and technical SEO improvements.",
    craftTags: ["Backend Development", "Technical SEO", "WordPress"],
  },
  {
    id: "anuj-kaundal",
    name: "Anuj Kaundal",
    role: "Jr. Developer",
    department: "Development",
    gender: "male",
    initials: "AK",
    palette: { bg: "#FFF7ED", ink: "#9A3412", accent: "#EA580C", secondary: "#DC2626" },
    summary: "Builds frontend experiences, user interfaces, and WordPress websites.",
    craftTags: ["Frontend Development", "UI", "WordPress"],
  },
  {
    id: "salamat-khan",
    name: "Salamat Khan",
    role: "Graphic Designer",
    department: "Creative",
    gender: "male",
    initials: "SK",
    palette: { bg: "#FDF2F8", ink: "#831843", accent: "#DB2777", secondary: "#FB923C" },
    summary: "Creates social media posts, flyers, banners, logos, and social account setups.",
    craftTags: ["Social Media Posts", "Flyers & Banners", "Logo Design", "Account Creation"],
  },
  {
    id: "pankaj-rathore",
    name: "Mahiman Siingh Rathore",
    role: "Sr. Video Editor",
    department: "Video",
    gender: "male",
    initials: "PR",
    palette: { bg: "#FEFCE8", ink: "#854D0E", accent: "#D97706", secondary: "#DC2626" },
    summary: "Edits reels and YouTube videos and supports on-site video shoots.",
    craftTags: ["Reels", "YouTube Videos", "On-Site Shoots"],
  },
  {
    id: "piyush",
    name: "Piyush Khanna",
    role: "Jr. Video Editor",
    department: "Video",
    gender: "male",
    initials: "PI",
    palette: { bg: "#FFF7ED", ink: "#7C2D12", accent: "#F97316", secondary: "#FACC15" },
    summary: "Edits short-form reels and YouTube videos for social and digital channels.",
    craftTags: ["Reels", "YouTube Videos", "Social Video Editing"],
  },
  {
    id: "kavita-arora",
    name: "Kavita Arora",
    role: "BDM",
    department: "Business Development",
    gender: "female",
    initials: "KA",
    palette: { bg: "#FEF2F2", ink: "#7F1D1D", accent: "#B91C1C", secondary: "#F59E0B" },
    summary: "Supports client onboarding, business development, and ongoing client communication.",
    craftTags: ["Client Onboarding", "Business Development", "Client Communication"],
  },
  {
    id: "arpita-rawat",
    name: "Arpita Rawat",
    role: "Lead SEO",
    department: "SEO",
    gender: "female",
    initials: "AR",
    palette: { bg: "#ECFDF5", ink: "#065F46", accent: "#059669", secondary: "#EA580C" },
    summary: "Improves Google Business Profiles, website rankings, keyword visibility, and technical SEO.",
    craftTags: ["Google Business Profile (GMB)", "Website Rankings", "Keyword Research", "Technical SEO"],
  },
  {
    id: "abhay-sigh-rana",
    name: "Abhay Sigh Rana",
    role: "Junior SEO",
    department: "SEO",
    gender: "male",
    initials: "AS",
    palette: { bg: "#F0FDF4", ink: "#14532D", accent: "#16A34A", secondary: "#F97316" },
    summary: "Works on Google Business Profiles, keyword rankings, on-page SEO, and technical SEO.",
    craftTags: ["Google Business Profile (GMB)", "Keyword Rankings", "On-Page SEO", "Technical SEO"],
  },
  {
    id: "ayan-siddiqui",
    name: "Ayan Siddiqui",
    role: "Junior SEO",
    department: "SEO",
    gender: "male",
    initials: "AY",
    palette: { bg: "#FFFBEB", ink: "#78350F", accent: "#D97706", secondary: "#10B981" },
    summary: "Supports website rankings with keyword research, content SEO, and link building.",
    craftTags: ["Keyword Research", "Website Rankings", "Content SEO", "Link Building"],
  },
  {
    id: "hemant-kumar",
    name: "Hemant Kumar",
    role: "SEO Executive",
    department: "SEO",
    gender: "male",
    initials: "HK",
    palette: { bg: "#EFF6FF", ink: "#1E3A8A", accent: "#2563EB", secondary: "#38BDF8" },
    summary: "Runs Google Ads campaigns and manages Google Business Profile listings.",
    craftTags: ["Google Ads", "Google Business Profile (GMB)"],
  },
  {
    id: "uzma-parveen",
    name: "Uzma Parveen",
    role: "Human Resource",
    department: "Human Resource",
    gender: "female",
    initials: "UP",
    palette: { bg: "#FDF2F8", ink: "#831843", accent: "#DB2777", secondary: "#F9A8D4" },
    summary: "Supports recruitment, employee coordination, and day-to-day HR operations.",
    craftTags: ["Recruitment", "Employee Coordination", "HR Operations"],
  },
];

const DEPARTMENT_ORDER = [
  "Human Resource",
  "Business Development",
  "Development",
  "SEO",
  "Creative",
  "Video",
];

const ORDERED_TEAM_MEMBERS = [...TEAM_MEMBERS].sort(
  (first, second) =>
    DEPARTMENT_ORDER.indexOf(first.department) -
    DEPARTMENT_ORDER.indexOf(second.department)
);

// --- BESPOKE EDITORIAL AVATAR COMPONENT ---
// Replaces generic stock thumbnails with custom geometric studio portraits
// while preserving clean image fallback support for leadership photos.

function EditorialPortrait({ person, size = "md", isLeader = false }) {
  const [imgError, setImgError] = useState(false);

  // If leadership photo exists and loads cleanly, render it with editorial framing
  if (isLeader && person.image && !imgError) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#2b221f]">
        <img
          src={person.image}
          alt={person.name}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#5C4E47]/75 via-[#5C4E47]/10 to-transparent" />
      </div>
    );
  }

  // Bespoke stylized SVG studio portrait for team members & graceful fallback for leaders
  const bg = isLeader ? "#2c221e" : person.palette?.bg || "#FFF7ED";
  const ink = isLeader ? "#FFF7ED" : person.palette?.ink || "#7A6960";
  const accent = isLeader ? person.accentFrom : person.palette?.accent || "#DC2626";
  const secondary = isLeader ? person.accentTo : person.palette?.secondary || "#FDBA74";

  // Deterministic geometric variation from name characters
  const seed = person.name.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const shapeVariant = seed % 3;

  return (
    <div
      className="relative flex h-full w-full select-none items-center justify-center overflow-hidden"
      style={{ backgroundColor: bg }}
      aria-label={`${person.name} studio monogram`}
    >
      <svg
        viewBox="0 0 200 200"
        className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle editorial grid lines */}
        <line x1="0" y1="50" x2="200" y2="50" stroke={ink} strokeOpacity="0.06" strokeWidth="1" />
        <line x1="0" y1="150" x2="200" y2="150" stroke={ink} strokeOpacity="0.06" strokeWidth="1" />
        <line x1="50" y1="0" x2="50" y2="200" stroke={ink} strokeOpacity="0.06" strokeWidth="1" />
        <line x1="150" y1="0" x2="150" y2="200" stroke={ink} strokeOpacity="0.06" strokeWidth="1" />

        {/* Dynamic geometric backdrop shapes */}
        {shapeVariant === 0 && (
          <>
            <circle cx="152" cy="48" r="44" fill={secondary} fillOpacity="0.32" />
            <path d="M22 178C22 132 58 104 100 104C142 104 178 132 178 178" fill={accent} fillOpacity="0.16" />
          </>
        )}
        {shapeVariant === 1 && (
          <>
            <rect x="115" y="22" width="64" height="64" rx="20" transform="rotate(14 115 22)" fill={secondary} fillOpacity="0.32" />
            <circle cx="44" cy="158" r="46" fill={accent} fillOpacity="0.16" />
          </>
        )}
        {shapeVariant === 2 && (
          <>
            <polygon points="155,20 190,82 120,82" fill={secondary} fillOpacity="0.34" />
            <rect x="26" y="122" width="148" height="60" rx="30" fill={accent} fillOpacity="0.15" />
          </>
        )}

        {/* Stylized minimalist silhouette emblem */}
        <circle cx="100" cy="76" r="24" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="2" />
        <path
          d="M56 154C56 129.699 75.6995 110 100 110C124.301 110 144 129.699 144 154"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
          fill={accent}
          fillOpacity="0.12"
        />

        {/* Crisp Monogram Badge */}
        <rect
          x="130"
          y="130"
          width="52"
          height="52"
          rx="16"
          fill={isLeader ? "#FEFAF8" : accent}
        />
        <text
          x="156"
          y="162"
          textAnchor="middle"
          fill={isLeader ? "#5C4E47" : "#ffffff"}
          fontSize="18"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="0.04em"
        >
          {person.initials}
        </text>
      </svg>

      {isLeader && (
        <div className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] font-medium tracking-wider text-red-200 backdrop-blur-md">
          RankMantra Leadership
        </div>
      )}
    </div>
  );
}

// --- CREW CARD HELPERS (avatars loaded from DiceBear, free online avatar API) ---
// Each person gets a tuned avatar. Swap any entry for your own 3D image URL by
// adding `src: "https://..."` or a local path such as "/team/rohit.png".

const AVATAR_STYLES = {
  "rohit-chauhan": { top: "shortHairShortFlat", facialHair: "beardMedium", clothing: "hoodie", clothesColor: "1f2937", skinColor: "light", hairColor: "2c1b18" },
  "anuj-kaundal": { top: "shortHairShortWaved", facialHair: "beardLight", clothing: "hoodie", clothesColor: "374151", skinColor: "light", hairColor: "2c1b18" },
  "salamat-khan": { top: "shortHairShortFlat", glasses: "prescription02", clothing: "shirtCrewNeck", clothesColor: "dc2626", skinColor: "light", hairColor: "2c1b18" },
  "pankaj-rathore": { top: "shortHairShortFlat", facialHair: "beardLight", glasses: "round", clothing: "collarAndSweater", clothesColor: "92400e", skinColor: "light", hairColor: "2c1b18" },
  piyush: { top: "shortHairShortRound", clothing: "shirtCrewNeck", clothesColor: "f59e0b", skinColor: "light", hairColor: "2c1b18" },
  "kavita-arora": { top: "longHairStraight", clothing: "blazerAndShirt", clothesColor: "f9a8d4", skinColor: "light", hairColor: "2c1b18" },
  "arpita-rawat": { top: "longHairBob", clothing: "shirtCrewNeck", clothesColor: "166534", skinColor: "light", hairColor: "2c1b18" },
  "abhay-sigh-rana": { top: "shortHairShortFlat", facialHair: "beardLight", clothing: "shirtCrewNeck", clothesColor: "8b5cf6", skinColor: "light", hairColor: "2c1b18" },
  "ayan-siddiqui": { top: "shortHairShortCurly", facialHair: "beardLight", clothing: "graphicShirt", clothesColor: "f59e0b", skinColor: "light", hairColor: "2c1b18" },
  "hemant-kumar": { top: "shortHairShortFlat", clothing: "collarAndSweater", clothesColor: "2563eb", skinColor: "light", hairColor: "2c1b18" },
  "uzma-parveen": { top: "longHairStraight2", glasses: "round", clothing: "hoodie", clothesColor: "ec4899", skinColor: "light", hairColor: "2c1b18" },
};

function getAvatarSrc(person) {
  const cfg = AVATAR_STYLES[person.id] || {};
  if (cfg.src) return cfg.src;
  const params = new URLSearchParams({
    seed: person.id,
    top: cfg.top || "shortHairShortFlat",
    clothing: cfg.clothing || "shirtCrewNeck",
    clothesColor: cfg.clothesColor || "dc2626",
    skinColor: cfg.skinColor || "light",
    hairColor: cfg.hairColor || "2c1b18",
    facialHair: cfg.facialHair || "beardLight",
    facialHairProbability: cfg.facialHair ? "100" : "0",
    accessories: cfg.glasses || "round",
    accessoriesProbability: cfg.glasses ? "100" : "0",
    eyebrows: "default",
    mouth: "smile",
    eyes: "happy",
  });
  return `https://api.dicebear.com/9.x/avataaars/svg?${params.toString()}`;
}

const SOCIAL_LINKS = {};

function AvatarTile({ person, className = "" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`relative shrink-0 overflow-hidden ${className}`}
      style={{
        backgroundImage: `linear-gradient(150deg, ${person.palette.secondary}99 0%, ${person.palette.bg} 85%)`,
      }}
    >
      {failed ? (
        <EditorialPortrait person={person} isLeader={false} />
      ) : (
        <img
          src={getAvatarSrc(person)}
          alt={`${person.name} avatar`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-x-0 bottom-0 h-[112%] w-full object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-105"
        />
      )}
    </div>
  );
}

function SocialRow({ person }) {
  const linkedinUrl =
    SOCIAL_LINKS[person.id]?.linkedin ||
    `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(person.name)}`;

  return (
    <div className="mt-3 flex items-center gap-3 text-[#1B1A19]/70">
      <a
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Search ${person.name} on LinkedIn`}
        className="transition-colors hover:text-red-600"
      >
        <Linkedin className="h-4 w-4" />
      </a>
    </div>
  );
}

// --- MAIN COMPONENT ---

// Design tokens (print-proof direction)
// paper #E9ECE6 · ink #1B1A19 · red #DC2626 · bone #F7F8F4
const INK = "#1B1A19";

export default function AboutTeamPage() {
  return (
    <div
      id="top"
      className="min-h-screen bg-[#E9ECE6] text-[#1B1A19] selection:bg-red-600 selection:text-white"
    >
      {/* Local styles: one orchestrated motion (department ticker), reduced-motion safe */}
      <style>{`
        @keyframes rm-ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .rm-ticker { animation: rm-ticker 32s linear infinite; }
        .rm-outline { -webkit-text-stroke: 2px ${INK}; color: transparent; }
        @media (prefers-reduced-motion: reduce) { .rm-ticker { animation: none; } }
      `}</style>

      <NavBar />

      <div className="pt-16">
        <main>
          {/* =========================================================
              1. HERO — oversized type + proof-print photo block
          ========================================================= */}
          <section className="relative isolate overflow-hidden border-b-2 border-[#1B1A19] px-6 pb-20 pt-14 sm:pb-28 sm:pt-20">
            <div className="mx-auto max-w-6xl">
              <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
                {/* Left: headline */}
                <div className="lg:col-span-6">
                  <p className="mb-7 inline-flex items-center gap-2.5 border-2 border-[#1B1A19] bg-[#F7F8F4] px-3.5 py-1.5 text-sm font-semibold">
                    <span className="h-2.5 w-2.5 bg-red-600 animate-pulse" />
                    The people behind RankMantra
                  </p>

                  <h1 className="text-[3.4rem] font-black leading-[0.92] tracking-[-0.04em] sm:text-[5.6rem] lg:text-[6.6rem]">
                    <span className="block">Different talents.</span>
                    <span className="secondary-font block font-medium italic text-red-600">
                      One shared rhythm.
                    </span>
                  </h1>

                  <p className="mt-8 max-w-lg text-base leading-7 text-[#1B1A19]/75 sm:text-lg">
                    Meet the strategists, developers, designers, video storytellers, and
                    SEO specialists bringing ideas to life and making every project measurably stronger.
                  </p>

                  <div className="mt-10 flex flex-wrap items-center gap-5">
                    <a
                      href="#team"
                      className="group inline-flex items-center gap-2.5 border-2 border-[#1B1A19] bg-red-600 px-7 py-3.5 text-sm font-bold text-white shadow-[5px_5px_0_0_#1B1A19] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[2px_2px_0_0_#1B1A19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B1A19]"
                    >
                      <span>Meet the crew</span>
                      <ArrowDownRight className="h-4 w-4" />
                    </a>
                    <a
                      href="#leadership"
                      className="inline-flex items-center gap-2 border-2 border-[#1B1A19] bg-[#F7F8F4] px-6 py-3.5 text-sm font-bold shadow-[5px_5px_0_0_#1B1A19] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[2px_2px_0_0_#1B1A19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B1A19]"
                    >
                      <span>Leadership vision</span>
                    </a>
                  </div>
                </div>

                {/* Right: team photo as a registered proof */}
                <div className="lg:col-span-6">
                  <div className="relative">
                    <div className="absolute inset-0 translate-x-4 translate-y-4 bg-red-600" aria-hidden="true" />
                    <div className="relative aspect-[4/3] overflow-hidden border-2 border-[#1B1A19] bg-[#F7F8F4] lg:aspect-[16/10]">
                      <Image
                        src="/images/g14.webp"
                        alt="The RankMantra team"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover object-center"
                      />
                    </div>
                    {/* Corner crop marks */}
                    <span className="absolute -left-3 -top-3 h-6 w-6 border-l-2 border-t-2 border-[#1B1A19]" aria-hidden="true" />
                    <span className="absolute -bottom-3 -right-3 hidden h-6 w-6 border-b-2 border-r-2 border-[#1B1A19]" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Department ticker */}
          <div className="overflow-hidden border-b-2 border-[#1B1A19] bg-[#1B1A19] py-3.5 text-[#E9ECE6]" aria-hidden="true">
            <div className="rm-ticker flex w-max items-center whitespace-nowrap">
              {[...DEPARTMENT_ORDER, ...DEPARTMENT_ORDER, ...DEPARTMENT_ORDER, ...DEPARTMENT_ORDER].map(
                (dept, i) => (
                  <span key={`${dept}-${i}`} className="flex items-center text-lg font-bold sm:text-xl">
                    <span className="px-7">{dept}</span>
                    <span className="h-2 w-2 bg-red-600" />
                  </span>
                )
              )}
            </div>
          </div>

          {/* =========================================================
              2. LEADERSHIP — descending staircase of colour panels
          ========================================================= */}
          <section
            id="leadership"
            className="paper-grid relative px-6 py-20 sm:py-28"
            aria-labelledby="leadership-heading"
          >
            <div className="mx-auto max-w-6xl">
              <div className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
                <div className="md:col-span-7">
                  <p className="mb-3 text-sm font-semibold text-red-600">01 / Leading the way</p>
                  <h2
                    id="leadership-heading"
                    className="text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-7xl"
                  >
                    Our <span className="rm-outline">leadership</span>
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-6 text-[#1B1A19]/70 sm:text-base md:col-span-5 md:justify-self-end">
                  The leaders guiding RankMantra’s vision, client relationships, and
                  cross-disciplinary craft.
                </p>
              </div>

              <div className="grid gap-10 md:grid-cols-3 md:gap-7">
                {LEADERSHIP.map((person) => (
                  <article
                    key={person.id}
                    className="group relative flex flex-col"
                  >
                    {/* Uniform red border and panel for every leadership card */}
                    <div
                      className="relative border-2 border-red-300 bg-red-300 p-3 shadow-[6px_6px_0_0_#1B1A19]"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <span className="border-2 border-[#1B1A19] bg-[#F7F8F4] px-2.5 py-0.5 text-sm font-extrabold">
                          {person.role}
                        </span>
                        <span className="text-3xl font-black text-white/90">{person.index}</span>
                      </div>
                      <div className="relative h-80 w-full overflow-hidden border-2 border-[#1B1A19]">
                        <EditorialPortrait person={person} isLeader={true} />
                      </div>
                    </div>

                    <div className="px-1 pt-7 text-center">
                      <h3 className="text-3xl font-black leading-none tracking-[-0.03em]">
                        {person.name}
                      </h3>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* =========================================================
              3. THE CREW — interactive filterable roster & index
          ========================================================= */}
          <section
            id="team"
            className="relative isolate overflow-hidden border-t-2 border-[#1B1A19] bg-gradient-to-br from-[#FFE4EA] via-[#FFF0F3] to-[#FBD5DF] px-6 py-20 sm:py-28 md:mt-16"
          >
            {/* Soft colour blooms */}
            <div className="pointer-events-none absolute -left-32 top-24 -z-10 h-96 w-96 rounded-full bg-rose-300/40 blur-3xl" />
            <div className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-[26rem] w-[26rem] rounded-full bg-red-300/30 blur-3xl" />

            <div className="mx-auto max-w-6xl">
              {/* Section Header */}
              <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <p className="mb-3 text-sm font-semibold text-red-600">03 / The Crew</p>
                  <h2 className="text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-7xl">
                    Meet our team
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-6 text-[#1B1A19]/70 sm:text-base lg:col-span-5 lg:justify-self-end">
                  SEO specialists, developers, designers, video creators, business
                  builders, and HR professionals—all working together under one roof.
                </p>
              </div>

              {/* Team Cards */}
              <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {ORDERED_TEAM_MEMBERS.map((person) => (
                    <article
                      key={person.id}
                      className="group relative flex items-center gap-4 rounded-[1.75rem] border border-white/80 bg-white/55 p-4 shadow-[0_14px_36px_-18px_rgba(225,29,72,0.4)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/75 hover:shadow-[0_22px_44px_-18px_rgba(225,29,72,0.5)]"
                    >
                      <AvatarTile person={person} className="h-28 w-28 rounded-[1.4rem]" />

                      <div className="min-w-0 flex-1">
                        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#1B1A19]/80">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: person.palette.accent }}
                          />
                          <span className="truncate">{person.department}</span>
                        </span>

                        <h3 className="mt-2 text-lg font-extrabold leading-tight tracking-tight">
                          {person.name}
                        </h3>
                        <p className="text-sm text-[#1B1A19]/65">{person.role}</p>

                        <SocialRow person={person} />
                      </div>

                    </article>
                  ))}
              </div>

              {/* Editorial Colophon Note */}
              <div className="mt-10 flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/80 bg-white/45 px-5 py-4 text-xs backdrop-blur-xl sm:flex-row sm:items-center">
                <p>
                  <strong className="font-bold">Studio Note:</strong> Custom
                  geometric studio monograms represent our crew until individual studio portraits
                  are published.
                </p>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}