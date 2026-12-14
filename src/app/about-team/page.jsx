"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Palette,
  Video,
  Briefcase,
  Search,
  Sparkles,
  LayoutGrid,
  List,
  X,
  ChevronLeft,
  ChevronRight,
  Layers,
  Compass,
  Zap,
  Globe,
  CheckCircle2,
  Users,
} from "lucide-react";

/**
 * RankMantra — Editorial & Interactive Team Page
 * Single-file React implementation with bespoke SVG avatars,
 * department filtering, grid/index switcher, workflow pipeline,
 * and interactive talent spotlight modal.
 */

// --- DATA DEFINITIONS ---

const LEADERSHIP = [
  {
    id: "priyanka-anand",
    index: "01",
    name: "Priyanka Anand",
    role: "CEO",
    department: "Executive Leadership",
    image: "/team/ceo.jpeg",
    initials: "PA",
    accentFrom: "#dc2626",
    accentTo: "#ea580c",
    tagline: "Charting long-term vision, brand integrity, and meaningful client partnerships.",
    focusAreas: ["Strategic Vision", "Brand Governance", "Enterprise Growth"],
    quote:
      "Great digital work happens when disciplined strategy meets genuine human empathy.",
  },
  {
    id: "abhishek-anand",
    index: "02",
    name: "Abhishek Anand",
    role: "Co-Founder",
    department: "Executive Leadership",
    image: "/team/founder.jpeg",
    initials: "AA",
    accentFrom: "#ea580c",
    accentTo: "#f59e0b",
    tagline: "Architecting scalable digital growth engines and fostering a culture of experimentation.",
    focusAreas: ["Growth Architecture", "Digital Innovation", "Product Thinking"],
    quote:
      "Every algorithm shifts, so we build foundations rooted in real value and measurable momentum.",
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
    tagline: "Aligning cross-functional execution so every deliverable ships with precision and clarity.",
    focusAreas: ["Operational Excellence", "Client Success", "Team Synergy"],
    quote:
      "Different specialists shine brightest when their workflows connect seamlessly behind one goal.",
  },
];

const TEAM_MEMBERS = [
  {
    id: "rohit-chauchan",
    name: "Rohit Chauchan",
    role: "Jr. Developer",
    department: "Development",
    gender: "male",
    initials: "RC",
    palette: { bg: "#FEF2F2", ink: "#991B1B", accent: "#DC2626", secondary: "#FDBA74" },
    summary: "Crafts responsive interfaces, clean component architectures, and snappy web interactions.",
    craftTags: ["Frontend UI", "Performance", "Clean Code"],
  },
  {
    id: "anuj-kaundal",
    name: "Anuj Kaundal",
    role: "Sr. Developer",
    department: "Development",
    gender: "male",
    initials: "AK",
    palette: { bg: "#FFF7ED", ink: "#9A3412", accent: "#EA580C", secondary: "#DC2626" },
    summary: "Leads full-stack architecture, technical scalability, and complex web platform engineering.",
    craftTags: ["System Architecture", "Full-Stack", "Technical Leadership"],
  },
  {
    id: "salamat-khan",
    name: "Salamat Khan",
    role: "Graphic Designer",
    department: "Creative",
    gender: "male",
    initials: "SK",
    palette: { bg: "#FDF2F8", ink: "#831843", accent: "#DB2777", secondary: "#FB923C" },
    summary: "Translates brand positioning into memorable visual identities, campaigns, and design systems.",
    craftTags: ["Visual Identity", "Typography", "Campaign Art"],
  },
  {
    id: "pankaj-rathore",
    name: "Pankaj Rathore",
    role: "Sr. Video Editor",
    department: "Video",
    gender: "male",
    initials: "PR",
    palette: { bg: "#FEFCE8", ink: "#854D0E", accent: "#D97706", secondary: "#DC2626" },
    summary: "Shapes high-retention brand stories through pacing, sound design, color grading, and motion.",
    craftTags: ["Storytelling", "Color & Sound", "Motion Cuts"],
  },
  {
    id: "piyush",
    name: "Piyush",
    role: "Jr. Video Editor",
    department: "Video",
    gender: "male",
    initials: "PI",
    palette: { bg: "#FFF7ED", ink: "#7C2D12", accent: "#F97316", secondary: "#FACC15" },
    summary: "Produces dynamic short-form reels, social cuts, and crisp visual transitions for modern feeds.",
    craftTags: ["Short-Form Reels", "Social Edits", "Visual Rhythm"],
  },
  {
    id: "kavita-arora",
    name: "Kavita Arora",
    role: "BDM",
    department: "Business Development",
    gender: "female",
    initials: "KA",
    palette: { bg: "#FEF2F2", ink: "#7F1D1D", accent: "#B91C1C", secondary: "#F59E0B" },
    summary: "Connects ambitious businesses with tailored RankMantra growth roadmaps and lasting partnerships.",
    craftTags: ["Client Strategy", "Partnerships", "Growth Consulting"],
  },
  {
    id: "arpita-rawat",
    name: "Arpita Rawat",
    role: "Lead SEO",
    department: "SEO",
    gender: "female",
    initials: "AR",
    palette: { bg: "#ECFDF5", ink: "#065F46", accent: "#059669", secondary: "#EA580C" },
    summary: "Directs organic search authority, technical audits, and high-intent content ecosystems.",
    craftTags: ["Search Strategy", "Technical SEO", "Organic Growth"],
  },
  {
    id: "abhay-sigh-rana",
    name: "Abhay Sigh Rana",
    role: "Junior SEO",
    department: "SEO",
    gender: "male",
    initials: "AS",
    palette: { bg: "#F0FDF4", ink: "#14532D", accent: "#16A34A", secondary: "#F97316" },
    summary: "Executes on-page optimization, keyword intelligence, and search visibility tracking.",
    craftTags: ["On-Page SEO", "Keyword Research", "SERP Tracking"],
  },
  {
    id: "ayan-siddiqui",
    name: "Ayan Siddiqui",
    role: "Junior SEO",
    department: "SEO",
    gender: "male",
    initials: "AY",
    palette: { bg: "#FFFBEB", ink: "#78350F", accent: "#D97706", secondary: "#10B981" },
    summary: "Builds domain authority, off-page signals, and structured content optimizations for steady ranking gains.",
    craftTags: ["Authority Building", "Content SEO", "Analytics"],
  },
];

const DEPARTMENT_META = {
  All: { icon: Sparkles, label: "All Crew", description: "Every specialist across RankMantra" },
  SEO: { icon: Search, label: "SEO", description: "Search visibility, authority & organic demand" },
  Development: { icon: Code2, label: "Development", description: "Fast, resilient web engineering" },
  Video: { icon: Video, label: "Video", description: "Motion storytelling & high-retention edits" },
  Creative: { icon: Palette, label: "Creative", description: "Brand craft, layout & visual systems" },
  "Business Development": {
    icon: Briefcase,
    label: "Business Development",
    description: "Client discovery & growth partnerships",
  },
};

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Discovery & Alignment",
    department: "Business Development",
    summary: "Understanding business goals, market gaps, and growth KPIs before a single pixel or line of code is touched.",
    members: ["Kavita Arora"],
  },
  {
    step: "02",
    title: "Visual & Motion Craft",
    department: "Creative & Video",
    summary: "Designing unmistakable brand visuals and thumb-stopping video narratives that capture immediate attention.",
    members: ["Salamat Khan", "Pankaj Rathore", "Piyush"],
  },
  {
    step: "03",
    title: "Web Engineering",
    department: "Development",
    summary: "Building lightning-fast, accessible, conversion-ready web experiences engineered for reliability.",
    members: ["Anuj Kaundal", "Rohit Chauchan"],
  },
  {
    step: "04",
    title: "Organic Compounding",
    department: "SEO",
    summary: "Capturing high-intent search demand and continuously optimizing rankings for sustainable traffic.",
    members: ["Arpita Rawat", "Abhay Sigh Rana", "Ayan Siddiqui"],
  },
];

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
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211b19]/75 via-[#211b19]/10 to-transparent" />
      </div>
    );
  }

  // Bespoke stylized SVG studio portrait for team members & graceful fallback for leaders
  const bg = isLeader ? "#2c221e" : person.palette?.bg || "#FFF7ED";
  const ink = isLeader ? "#FFF7ED" : person.palette?.ink || "#282321";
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
          fill={isLeader ? "#fffaf7" : accent}
        />
        <text
          x="156"
          y="162"
          textAnchor="middle"
          fill={isLeader ? "#211b19" : "#ffffff"}
          fontSize="18"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="0.04em"
        >
          {person.initials}
        </text>
      </svg>

      {isLeader && (
        <div className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] font-medium tracking-wider text-orange-200 backdrop-blur-md">
          RankMantra Leadership
        </div>
      )}
    </div>
  );
}

// --- NAVBAR & FOOTER (SELF-CONTAINED BRAND CHROME) ---

function BrandNavBar({ onOpenSpotlight }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#282321]/10 bg-[#fffaf7]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#211b19] text-sm font-extrabold text-orange-300 shadow-sm transition-transform duration-300 group-hover:rotate-3">
            RM
          </span>
          <div className="flex flex-col">
            <span className="text-base font-extrabold tracking-tight text-[#211b19]">
              Rank<span className="text-red-600">Mantra</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500">
              Digital Growth Studio
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-stone-700 md:flex">
          <a href="#leadership" className="transition hover:text-red-600">
            Leadership
          </a>
          <a href="#workflow" className="transition hover:text-red-600">
            How We Ship
          </a>
          <a href="#team" className="transition hover:text-red-600">
            The Crew
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSpotlight}
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-300/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#282321] shadow-xs transition hover:border-red-300 hover:bg-red-50/60 hover:text-red-700"
          >
            <Sparkles className="h-3.5 w-3.5 text-red-600" />
            <span>Random Spotlight</span>
          </button>
          <a
            href="#team"
            className="hidden rounded-full bg-[#211b19] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-red-600 sm:inline-flex"
          >
            Explore 12 Minds
          </a>
        </div>
      </div>
    </header>
  );
}

function BrandFooter() {
  return (
    <footer className="border-t border-[#282321]/10 bg-[#211b19] text-white">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-orange-300">
              RankMantra Collective
            </p>
            <h3 className="mt-3 max-w-md font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Built by strategists, makers, and search obsessive minds.
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#leadership"
              className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white/90 transition hover:border-orange-300 hover:text-orange-300"
            >
              Leadership
            </a>
            <a
              href="#team"
              className="rounded-full bg-orange-300 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#211b19] transition hover:bg-white"
            >
              Full Directory
            </a>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} RankMantra. Different talents. One team.</p>
          <p>Crafted with precision across Strategy, Creative, Video, Code & SEO.</p>
        </div>
      </div>
    </footer>
  );
}

// --- MAIN COMPONENT ---

export default function AboutTeamPage() {
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'index'
  const [searchQuery, setSearchQuery] = useState("");
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [spotlightPerson, setSpotlightPerson] = useState(null);

  // Combined roster for seamless modal prev/next navigation
  const allPeople = useMemo(() => {
    const leadersFormatted = LEADERSHIP.map((l) => ({
      ...l,
      isLeader: true,
      summary: l.tagline,
      craftTags: l.focusAreas,
    }));
    const crewFormatted = TEAM_MEMBERS.map((m) => ({
      ...m,
      isLeader: false,
    }));
    return [...leadersFormatted, ...crewFormatted];
  }, []);

  // Department counts
  const departmentCounts = useMemo(() => {
    const counts = { All: TEAM_MEMBERS.length };
    TEAM_MEMBERS.forEach((member) => {
      counts[member.department] = (counts[member.department] || 0) + 1;
    });
    return counts;
  }, []);

  // Filtered team members
  const filteredMembers = useMemo(() => {
    return TEAM_MEMBERS.filter((member) => {
      const matchesDept =
        selectedDepartment === "All" || member.department === selectedDepartment;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        member.name.toLowerCase().includes(q) ||
        member.role.toLowerCase().includes(q) ||
        member.department.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [selectedDepartment, searchQuery]);

  const navigateSpotlight = useCallback((direction) => {
    if (!spotlightPerson) return;
    const currentIndex = allPeople.findIndex((p) => p.id === spotlightPerson.id);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + direction + allPeople.length) % allPeople.length;
    setSpotlightPerson(allPeople[nextIndex]);
  }, [allPeople, spotlightPerson]);

  // Keyboard navigation for Spotlight Modal
  useEffect(() => {
    if (!spotlightPerson) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSpotlightPerson(null);
      if (e.key === "ArrowRight") navigateSpotlight(1);
      if (e.key === "ArrowLeft") navigateSpotlight(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [spotlightPerson, navigateSpotlight]);

  const openRandomSpotlight = () => {
    const randomIndex = Math.floor(Math.random() * allPeople.length);
    setSpotlightPerson(allPeople[randomIndex]);
  };

  return (
    <div id="top" className="min-h-screen bg-[#fffaf7] text-[#282321] selection:bg-orange-300 selection:text-[#211b19]">
      {/* Google Fonts for Editorial Serif + Geometric Sans */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,700;1,9..144,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .font-editorial {
          font-family: 'Fraunces', Georgia, serif;
        }
        .font-sans-modern {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .paper-grid {
          background-image: linear-gradient(to right, rgba(40, 35, 33, 0.04) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(40, 35, 33, 0.04) 1px, transparent 1px);
          background-size: 48px 48px;
        }
      `}</style>

      <div className="font-sans-modern">
        <BrandNavBar onOpenSpotlight={openRandomSpotlight} />

        <main>
          {/* =========================================================
              1. ASYMMETRIC EDITORIAL HERO
          ========================================================= */}
          <section className="relative isolate overflow-hidden bg-[#211b19] px-6 pb-20 pt-16 text-white sm:pb-28 sm:pt-24">
            {/* Ambient Warm Glows */}
            <div className="pointer-events-none absolute -right-28 -top-36 -z-10 h-[28rem] w-[28rem] rounded-full bg-red-600/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-44 left-1/4 -z-10 h-96 w-96 rounded-full bg-orange-400/20 blur-3xl" />

            {/* Subtle Architectural Grid Lines */}
            <div
              className="pointer-events-none absolute inset-0 -z-10 opacity-15"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "64px 64px",
              }}
            />

            <div className="mx-auto max-w-6xl">
              <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
                {/* Left Column: Kinetic Headline */}
                <div className="lg:col-span-8">
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-300/25 bg-white/5 px-4 py-1.5 backdrop-blur-sm">
                    <span className="h-2 w-2 rounded-full bg-orange-300 animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-[0.26em] text-orange-300">
                      The people behind RankMantra
                    </span>
                  </div>

                  <h1 className="text-5xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-7xl lg:text-[5.25rem]">
                    Different talents.
                    <span className="font-editorial mt-1 block font-medium italic text-orange-300">
                      One shared rhythm.
                    </span>
                  </h1>

                  <p className="mt-7 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
                    Meet the strategists, developers, designers, video storytellers, and
                    SEO specialists bringing ideas to life and making every project measurably stronger.
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <a
                      href="#team"
                      className="group inline-flex items-center gap-2.5 rounded-full bg-orange-300 px-7 py-3.5 text-sm font-bold text-[#211b19] shadow-lg shadow-orange-500/10 transition hover:bg-white"
                    >
                      <span>Meet the crew</span>
                      <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                    </a>
                    <a
                      href="#leadership"
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white/90 transition hover:border-orange-300 hover:text-orange-300"
                    >
                      <span>Leadership vision</span>
                    </a>
                  </div>
                </div>

                {/* Right Column: Editorial Agency Snapshot Card */}
                <div className="lg:col-span-4">
                  <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-md">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-300">
                        Studio Roster
                      </span>
                      <span className="rounded-full bg-red-600/30 px-2.5 py-0.5 text-[11px] font-semibold text-red-200">
                        Active Collective
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                      <div className="rounded-2xl bg-white/[0.04] p-3">
                        <p className="font-editorial text-3xl font-bold text-white">12</p>
                        <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-white/60">
                          Minds
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/[0.04] p-3">
                        <p className="font-editorial text-3xl font-bold text-orange-300">03</p>
                        <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-white/60">
                          Leaders
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/[0.04] p-3">
                        <p className="font-editorial text-3xl font-bold text-white">05</p>
                        <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-white/60">
                          Crafts
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2 pt-1">
                      <p className="text-xs font-medium text-white/60">Core Disciplines:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {["Executive Strategy", "SEO", "Development", "Video", "Creative", "BDM"].map(
                          (pill) => (
                            <span
                              key={pill}
                              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/85"
                            >
                              {pill}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              2. ARCHITECTURAL LEADERSHIP SHOWCASE
          ========================================================= */}
          <section
            id="leadership"
            className="paper-grid relative px-6 py-20 sm:py-28"
            aria-labelledby="leadership-heading"
          >
            <div className="mx-auto max-w-6xl">
              <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#282321]/10 pb-8 md:flex-row md:items-end">
                <div>
                  <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.26em] text-red-600">
                    01 / Leading the way
                  </p>
                  <h2
                    id="leadership-heading"
                    className="text-3xl font-extrabold tracking-tight text-[#211b19] sm:text-5xl"
                  >
                    Our{" "}
                    <span className="font-editorial font-medium italic text-red-700">
                      leadership
                    </span>
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-6 text-stone-600 sm:text-base">
                  The leaders guiding RankMantra’s vision, client relationships, and
                  cross-disciplinary craft. Click any card for their spotlight note.
                </p>
              </div>

              <div className="grid gap-7 md:grid-cols-3">
                {LEADERSHIP.map((person, idx) => (
                  <article
                    key={person.id}
                    onClick={() =>
                      setSpotlightPerson({
                        ...person,
                        isLeader: true,
                        summary: person.tagline,
                        craftTags: person.focusAreas,
                      })
                    }
                    className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-red-300 hover:shadow-xl ${
                      idx === 1 ? "md:translate-y-4" : ""
                    }`}
                  >
                    {/* Top Index & Role Strip */}
                    <div className="flex items-center justify-between border-b border-stone-100 px-5 py-3.5">
                      <span className="font-editorial text-sm font-bold text-stone-400">
                        /{person.index}
                      </span>
                      <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold tracking-wide text-red-700">
                        {person.role}
                      </span>
                    </div>

                    {/* Portrait Container */}
                    <div className="relative h-72 w-full overflow-hidden">
                      <EditorialPortrait person={person} isLeader={true} />
                      <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#211b19] opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>

                    {/* Details Body */}
                    <div className="p-6">
                      <h3 className="text-2xl font-extrabold tracking-tight text-[#211b19] group-hover:text-red-700 transition-colors">
                        {person.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                        {person.tagline}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-stone-100 pt-4">
                        {person.focusAreas.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg bg-[#fffaf7] px-2.5 py-1 text-[11px] font-semibold text-stone-700 border border-stone-200/70"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* =========================================================
              3. INTERACTIVE CROSS-DISCIPLINE WORKFLOW ("HOW WE SHIP")
          ========================================================= */}
          <section
            id="workflow"
            className="border-y border-[#282321]/10 bg-[#211b19] px-6 py-16 text-white sm:py-20"
          >
            <div className="mx-auto max-w-6xl">
              <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.26em] text-orange-300">
                    02 / Connected Craft
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold sm:text-4xl">
                    How our departments{" "}
                    <span className="font-editorial font-medium italic text-orange-300">
                      build momentum
                    </span>
                  </h2>
                </div>
                <p className="max-w-md text-xs leading-6 text-white/65 sm:text-sm">
                  Select a phase to see how RankMantra’s specialists collaborate from initial brief to search dominance.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-4">
                {WORKFLOW_STEPS.map((item, idx) => {
                  const isActive = activeWorkflowStep === idx;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveWorkflowStep(idx)}
                      className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 ${
                        isActive
                          ? "border-orange-300 bg-white/[0.09] shadow-lg"
                          : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-editorial text-lg font-bold ${
                              isActive ? "text-orange-300" : "text-white/40"
                            }`}
                          >
                            {item.step}
                          </span>
                          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-orange-200">
                            {item.department}
                          </span>
                        </div>

                        <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                        <p className="mt-2 text-xs leading-relaxed text-white/70">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-white/10 pt-3">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-white/45">
                          Key Contributors
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {item.members.map((memberName) => (
                            <span
                              key={memberName}
                              className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                                isActive
                                  ? "bg-orange-300 text-[#211b19] font-semibold"
                                  : "bg-white/10 text-white/85"
                              }`}
                            >
                              {memberName}
                            </span>
                          ))}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* =========================================================
              4. THE CREW — INTERACTIVE FILTERABLE ROSTER & INDEX
          ========================================================= */}
          <section id="team" className="bg-[#f4eee9] px-6 py-20 sm:py-28">
            <div className="mx-auto max-w-6xl">
              {/* Section Header */}
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div>
                  <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.26em] text-red-600">
                    03 / The Crew
                  </p>
                  <h2 className="text-3xl font-extrabold tracking-tight text-[#211b19] sm:text-5xl">
                    Meet our{" "}
                    <span className="font-editorial font-medium italic text-red-700">
                      team
                    </span>
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-6 text-stone-600 sm:text-base">
                  Developers, designers, video creators, business builders, and SEO
                  specialists—all working together under one roof.
                </p>
              </div>

              {/* Filter & View Controls Bar */}
              <div className="mt-10 flex flex-col gap-4 rounded-3xl border border-stone-200/90 bg-white/80 p-4 shadow-xs backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
                {/* Department Filter Pills */}
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="tablist"
                  aria-label="Filter team by department"
                >
                  {Object.keys(DEPARTMENT_META).map((dept) => {
                    const IconComponent = DEPARTMENT_META[dept].icon;
                    const active = selectedDepartment === dept;
                    const count = departmentCounts[dept] || 0;
                    return (
                      <button
                        key={dept}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedDepartment(dept)}
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                          active
                            ? "bg-[#211b19] text-white shadow-sm"
                            : "bg-[#fffaf7] text-stone-700 hover:bg-orange-100/70 hover:text-[#211b19]"
                        }`}
                      >
                        <IconComponent
                          className={`h-3.5 w-3.5 ${
                            active ? "text-orange-300" : "text-red-600"
                          }`}
                        />
                        <span>{DEPARTMENT_META[dept].label}</span>
                        <span
                          className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                            active
                              ? "bg-white/15 text-orange-200"
                              : "bg-stone-200/80 text-stone-600"
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Search + Grid/Index View Switcher */}
                <div className="flex items-center gap-2.5">
                  <div className="relative flex-1 sm:w-56">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name or role..."
                      aria-label="Search team member"
                      className="w-full rounded-full border border-stone-200 bg-[#fffaf7] py-2 pl-9 pr-4 text-xs font-medium text-[#282321] placeholder:text-stone-400 focus:border-red-500 focus:outline-none"
                    />
                  </div>

                  <div
                    className="inline-flex rounded-full border border-stone-200 bg-[#fffaf7] p-1"
                    role="group"
                    aria-label="Switch layout view"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode("grid")}
                      title="Editorial Card Grid"
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                        viewMode === "grid"
                          ? "bg-[#211b19] text-white"
                          : "text-stone-600 hover:text-[#211b19]"
                      }`}
                    >
                      <LayoutGrid className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Cards</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("index")}
                      title="Directory Index Table"
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                        viewMode === "index"
                          ? "bg-[#211b19] text-white"
                          : "text-stone-600 hover:text-[#211b19]"
                      }`}
                    >
                      <List className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Index</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Department Description Banner */}
              <div className="mt-5 flex items-center justify-between px-1 text-xs text-stone-600">
                <p>
                  Showing{" "}
                  <strong className="font-bold text-[#211b19]">
                    {filteredMembers.length}
                  </strong>{" "}
                  {filteredMembers.length === 1 ? "specialist" : "specialists"} —{" "}
                  <span className="italic">
                    {DEPARTMENT_META[selectedDepartment]?.description}
                  </span>
                </p>
                {(selectedDepartment !== "All" || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDepartment("All");
                      setSearchQuery("");
                    }}
                    className="font-semibold text-red-600 hover:underline"
                  >
                    Reset filters
                  </button>
                )}
              </div>

              {/* Empty State */}
              {filteredMembers.length === 0 ? (
                <div className="mt-8 rounded-3xl border border-dashed border-stone-300 bg-white/70 p-12 text-center">
                  <p className="font-editorial text-xl font-semibold text-[#211b19]">
                    No matching team members found
                  </p>
                  <p className="mt-2 text-sm text-stone-600">
                    Try clearing your search term or switching back to all departments.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDepartment("All");
                      setSearchQuery("");
                    }}
                    className="mt-5 rounded-full bg-[#211b19] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-red-600"
                  >
                    Show entire crew
                  </button>
                </div>
              ) : viewMode === "grid" ? (
                /* VIEW MODE A: EDITORIAL BENTO CARDS */
                <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredMembers.map((person) => {
                    const DeptIcon = DEPARTMENT_META[person.department]?.icon || Sparkles;
                    return (
                      <article
                        key={person.id}
                        onClick={() => setSpotlightPerson({ ...person, isLeader: false })}
                        className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-red-300 hover:shadow-lg"
                      >
                        <div>
                          <div className="flex items-start gap-4">
                            {/* Bespoke Studio Monogram Portrait */}
                            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-stone-200/70 shadow-2xs">
                              <EditorialPortrait person={person} isLeader={false} />
                            </div>

                            <div className="min-w-0 flex-1 pt-0.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#fffaf7] px-2.5 py-0.5 text-[11px] font-semibold text-stone-600 border border-stone-200/80">
                                  <DeptIcon className="h-3 w-3 text-red-600" />
                                  {person.department}
                                </span>
                                <span className="flex h-7 w-7 items-center justify-center rounded-full text-stone-400 transition group-hover:bg-red-50 group-hover:text-red-600">
                                  <ArrowUpRight className="h-4 w-4" />
                                </span>
                              </div>

                              <h3 className="mt-2 truncate text-lg font-extrabold tracking-tight text-[#211b19] group-hover:text-red-700 transition-colors">
                                {person.name}
                              </h3>
                              <p className="text-sm font-semibold text-red-700">
                                {person.role}
                              </p>
                            </div>
                          </div>

                          <p className="mt-4 text-xs leading-relaxed text-stone-600">
                            {person.summary}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-stone-100 pt-3.5">
                          {person.craftTags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-stone-100/90 px-2 py-0.5 text-[11px] font-medium text-stone-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                /* VIEW MODE B: AGENCY INDEX TABLE */
                <div className="mt-7 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs">
                  <div className="hidden grid-cols-12 border-b border-stone-200 bg-[#fffaf7] px-6 py-3.5 text-[11px] font-bold uppercase tracking-wider text-stone-500 md:grid">
                    <div className="col-span-4">Team Member</div>
                    <div className="col-span-3">Role</div>
                    <div className="col-span-2">Department</div>
                    <div className="col-span-3 text-right">Core Focus</div>
                  </div>
                  <div className="divide-y divide-stone-100">
                    {filteredMembers.map((person) => (
                      <div
                        key={person.id}
                        onClick={() => setSpotlightPerson({ ...person, isLeader: false })}
                        className="group grid cursor-pointer grid-cols-1 items-center gap-3 px-6 py-4 transition hover:bg-[#fffaf7] md:grid-cols-12"
                      >
                        <div className="col-span-4 flex items-center gap-3.5">
                          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-stone-200">
                            <EditorialPortrait person={person} isLeader={false} />
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-[#211b19] group-hover:text-red-700">
                              {person.name}
                            </h3>
                            <p className="text-xs text-stone-500 md:hidden">{person.role}</p>
                          </div>
                        </div>

                        <div className="col-span-3 hidden text-sm font-semibold text-red-700 md:block">
                          {person.role}
                        </div>

                        <div className="col-span-2">
                          <span className="inline-block rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
                            {person.department}
                          </span>
                        </div>

                        <div className="col-span-3 flex items-center justify-between gap-2 md:justify-end">
                          <span className="truncate text-xs text-stone-500">
                            {person.craftTags.slice(0, 2).join(" • ")}
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-stone-400 transition group-hover:text-red-600" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Editorial Colophon Note */}
              <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-2xl border border-stone-200/80 bg-white/60 px-5 py-4 text-xs text-stone-600 sm:flex-row sm:items-center">
                <p>
                  <strong className="font-semibold text-[#211b19]">Studio Note:</strong> Custom
                  geometric studio monograms represent our crew until individual studio portraits
                  are published.
                </p>
                <button
                  type="button"
                  onClick={openRandomSpotlight}
                  className="inline-flex shrink-0 items-center gap-1.5 font-bold text-red-700 hover:underline"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Inspect a random profile</span>
                </button>
              </div>
            </div>
          </section>
        </main>

        <BrandFooter />

        {/* =========================================================
            5. TALENT SPOTLIGHT MODAL (INTERACTIVE DETAIL DRAWER)
        ========================================================= */}
        {spotlightPerson && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#211b19]/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="spotlight-title"
            onClick={() => setSpotlightPerson(null)}
          >
            <div
              className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-stone-200 bg-[#fffaf7] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Controls Bar */}
              <div className="flex items-center justify-between border-b border-stone-200/80 bg-white px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700">
                    {spotlightPerson.department}
                  </span>
                  {spotlightPerson.isLeader && (
                    <span className="rounded-full bg-[#211b19] px-2.5 py-1 text-[11px] font-semibold text-orange-300">
                      Leadership
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => navigateSpotlight(-1)}
                    aria-label="Previous team member"
                    className="rounded-full border border-stone-200 p-2 text-stone-600 transition hover:bg-stone-100 hover:text-[#211b19]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateSpotlight(1)}
                    aria-label="Next team member"
                    className="rounded-full border border-stone-200 p-2 text-stone-600 transition hover:bg-stone-100 hover:text-[#211b19]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpotlightPerson(null)}
                    aria-label="Close spotlight"
                    className="ml-1 rounded-full bg-stone-100 p-2 text-stone-700 transition hover:bg-red-600 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Main Spotlight Content */}
              <div className="p-6 sm:p-8">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                  <div className="h-28 w-28 shrink-0 overflow-hidden rounded-3xl border border-stone-200 shadow-sm">
                    <EditorialPortrait
                      person={spotlightPerson}
                      isLeader={spotlightPerson.isLeader}
                    />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-red-600">
                      {spotlightPerson.role}
                    </p>
                    <h3
                      id="spotlight-title"
                      className="mt-1 text-3xl font-extrabold tracking-tight text-[#211b19]"
                    >
                      {spotlightPerson.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                      {spotlightPerson.summary}
                    </p>
                  </div>
                </div>

                {spotlightPerson.quote && (
                  <blockquote className="mt-6 rounded-2xl border-l-4 border-red-600 bg-white p-4 font-editorial text-base italic text-[#211b19] shadow-2xs">
                    “{spotlightPerson.quote}”
                  </blockquote>
                )}

                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    Key Craft & Contributions
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {spotlightPerson.craftTags?.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#282321]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-red-600" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}