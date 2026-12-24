"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bookmark,
  Camera,
  Clapperboard,
  Footprints,
  Hash,
  Heart,
  Lightbulb,
  MessageCircle,
  Music2,
  Quote,
  Repeat2,
  Send,
  Star,
  Target,
  X,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import { Reveal } from "@/components/home/fx";
import {
  Layer,
  PortfolioContact,
  PortfolioHeading as SectionHeading,
  PortfolioHero,
  PortfolioSwitcher,
  Scene3D,
} from "./shared";

const POSTS = Array.from({ length: 11 }, (_, i) => `/our-work/social/post-${i + 1}.jpg`);
const AD = "/our-work/social/ad-1.jpg";
const REEL = "/our-work/social/reel-1.jpg";

const PLATFORMS = [
  { Icon: FaInstagram, name: "Instagram", cls: "from-[#f58529] via-[#dd2a7b] to-[#8134af]" },
  { Icon: FaFacebookF, name: "Facebook", cls: "from-[#1877f2] to-[#0b5fd6]" },
  { Icon: FaLinkedinIn, name: "LinkedIn", cls: "from-[#0a66c2] to-[#004182]" },
];

const WEEK = [
  { day: "Mon", items: ["post", "story"] },
  { day: "Tue", items: ["reel", "story"] },
  { day: "Wed", items: ["post", "story"] },
  { day: "Thu", items: ["reel", "story"] },
  { day: "Fri", items: ["post", "story"] },
  { day: "Sat", items: ["reel", "story"] },
  { day: "Sun", items: ["post", "story"] },
];
const KIND = {
  post: { label: "Feed post", cls: "bg-red-600 text-white" },
  reel: { label: "Reel", cls: "bg-gray-900 text-white" },
  story: { label: "Story", cls: "bg-red-50 text-red-700" },
};

const REEL_IDEAS = [
  { Icon: Repeat2, text: "Before / after transformations" },
  { Icon: Camera, text: "Behind-the-scenes content" },
  { Icon: Quote, text: "Client testimonials" },
  { Icon: Music2, text: "Trending audio with niche-related hooks" },
  { Icon: Footprints, text: "\u201CDay in the life\u201D of a business" },
  { Icon: Lightbulb, text: "Quick tips, like skincare or dental care tips" },
];

const HASHTAGS = [
  ["#digitalmarketing", "high"],
  ["#instagramgrowth", "niche"],
  ["#delhibusiness", "local"],
  ["#brandbuilding", "niche"],
];
const TAG_CLS = {
  high: "bg-red-600 text-white text-lg sm:text-xl",
  niche: "bg-white text-gray-800 border border-[#eadfd9] text-base",
  local: "bg-gray-900 text-white text-sm",
};

/* Google reviews shown in the social media portfolio PDF. */
const REVIEWS = [
  {
    name: "Pranav Sharma",
    role: "Manager, NJ Portico Hotel, Dehradun",
    stars: 5,
    when: "8 months ago",
    text: "RankMantra has demonstrated exceptional efficiency, creativity, and a deep understanding of our brand vision. They have consistently delivered high-quality creatives, engaging reels, and well-targeted ad campaigns that have significantly enhanced our online presence. Most importantly, the leads generated through their efforts have been of high quality and are converting well.",
  },
  {
    name: "Dr. Gary Kirkwood, Sr.",
    role: "Client in the United States",
    stars: 4,
    when: "7 months ago",
    text: "For over ten years, RankMantra has been more than just a service provider. They have been a trusted partner in our organization's growth. Though we are based in the United States and they operate from India, distance has never hindered their dedication or the quality of their work.",
  },
  {
    name: "Sandeep Rathore",
    role: "Shyam Brass Band Services, Dehradun",
    stars: 5,
    when: "a month ago",
    text: "Paras and the Rankmantra team helped me significantly improve my local Google My Business presence. With their dedicated SEO efforts, most of my targeted keywords are now ranking in the top 2 positions on Google search.",
  },
  {
    name: "Admire Tailors",
    role: "Social media client",
    stars: 5,
    when: "7 months ago",
    text: "We hired Rankmantra for our social media page just a day before and are genuinely impressed with their service. Paras proved to be exceptionally skilled and efficient, delivering fast results in just one day. The team was highly cooperative, creating advertisements and launch posts within a single day.",
  },
  {
    name: "Mahdi Moussa",
    role: "SEO client",
    stars: 5,
    when: "5 months ago",
    text: "Communication has always been smooth, transparent, and professional. Their work on keyword optimization, technical SEO, and content strategy has significantly improved my website's visibility and organic traffic.",
  },
  {
    name: "Sikandar Hayat",
    role: "LSC Auto Wheels (Jeep showroom)",
    stars: 5,
    when: "10 months ago",
    text: "Best digital marketing company. We have taken social media services from them. They are making good reels and posts for our showroom.",
  },
  {
    name: "Mohammad Nazar",
    role: "Website client",
    stars: 5,
    when: "2 months ago",
    text: "I got my website work done by Nawazish from RankMantra. His communication is excellent, and his follow-up is very professional and consistent. He provides fast, reliable, and high-quality service.",
  },
  {
    name: "Aishwarya S.V.",
    role: "SEO & content client",
    stars: 5,
    when: "a year ago",
    text: "Had a good experience with the Rankmantra team. Nishi and team did a good job on the SEO, blog posts and social media posting. Would surely recommend others to work with Rankmantra for digital growth.",
  },
  {
    name: "Richard Scott",
    role: "Client",
    stars: 5,
    when: "a year ago",
    text: "After trying several other companies, I finally found the perfect fit in Rank Mantra. The team is always friendly and their commitment to customer satisfaction is unparalleled.",
  },
];

/* Phone frame. */
function Phone({ children, className = "" }) {
  return (
    <div className={`relative rounded-[44px] border-[10px] border-[#1a1717] bg-[#1a1717] shadow-[0_40px_80px_-25px_rgba(0,0,0,0.6)] ${className}`}>
      <span aria-hidden className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-[#1a1717]" />
      <div className="relative overflow-hidden rounded-[34px] bg-white">{children}</div>
    </div>
  );
}

/* Hero visual: three phones standing in an arc on the stage: the profile grid,
   a reel in front, and an ad creative. */
function HeroPhones() {
  return (
    <Scene3D className="relative mx-auto h-[440px] w-full max-w-[600px] sm:h-[520px]" tiltX={4} range={7} perspective={1400}>
      <div className="absolute left-1/2 top-1/2 h-0 w-0 scale-[0.72] sm:scale-100" style={{ transformStyle: "preserve-3d" }}>
        {/* floor shadow */}
        <Layer z={-200} className="left-[-260px] top-[150px] h-[90px] w-[520px]">
          <div className="h-full w-full rounded-[50%] bg-black/60 blur-2xl" />
        </Layer>

        <Layer z={-40} delay={0.2} className="left-[-330px] top-[-200px] w-[200px]" style={{ rotate: 0 }}>
          <div style={{ transform: "rotateY(32deg)" }}>
            <Phone>
              <div className="px-3 pb-2 pt-8">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] p-[2px]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-black text-red-600">rm</span>
                  </span>
                  <span className="grid flex-1 grid-cols-3 text-center text-[10px] text-gray-500">
                    {[["11", "posts"], ["3", "platforms"], ["Daily", "stories"]].map(([n, l]) => (
                      <span key={l}><b className="block text-xs text-gray-900">{n}</b>{l}</span>
                    ))}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-px bg-gray-100">
                {POSTS.slice(0, 12).map((src) => (
                  <img key={src} src={src} alt="" className="aspect-square w-full object-cover" />
                ))}
              </div>
            </Phone>
          </div>
        </Layer>

        <Layer z={-40} delay={0.35} className="left-[130px] top-[-200px] w-[200px]">
          <div style={{ transform: "rotateY(-32deg)" }}>
            <Phone>
              <div className="flex items-center gap-2 px-3 pb-2 pt-8 text-[11px] font-bold text-gray-900">
                <span className="h-6 w-6 rounded-full bg-red-600" /> Sponsored
              </div>
              <img src={AD} alt="" className="aspect-[4/5] w-full object-cover" />
              <div className="flex items-center justify-between bg-red-600 px-3 py-2 text-[11px] font-bold text-white">
                Learn more <Send size={12} aria-hidden />
              </div>
              <div className="flex gap-3 px-3 py-3 text-gray-800">
                <Heart size={16} /><MessageCircle size={16} /><Send size={16} /><Bookmark size={16} className="ml-auto" />
              </div>
            </Phone>
          </div>
        </Layer>

        <Layer z={120} delay={0.5} className="left-[-115px] top-[-235px] w-[230px]">
          <Phone className="shadow-[0_50px_90px_-25px_rgba(220,38,38,0.55)]">
            <div className="relative">
              <img src={REEL} alt="A reel we made for a client" className="aspect-[9/16] w-full object-cover" />
              <span className="absolute left-3 top-8 inline-flex items-center gap-1 rounded-full bg-black/50 px-2 py-1 text-[10px] font-bold text-white">
                <Clapperboard size={11} aria-hidden /> Reel
              </span>
              <span className="absolute bottom-4 right-3 flex flex-col items-center gap-3 text-white">
                <Heart size={18} fill="white" /><MessageCircle size={18} /><Send size={18} />
              </span>
            </div>
          </Phone>
        </Layer>

        <Layer z={260} delay={0.9} className="left-[-200px] top-[150px]">
          <span className="flex items-center gap-1.5 whitespace-nowrap rounded-2xl bg-white px-3.5 py-2.5 text-sm font-bold text-gray-900 shadow-[0_6px_0_#fecaca,0_20px_40px_-10px_rgba(0,0,0,0.5)]">
            <Heart size={15} className="text-red-600" fill="currentColor" aria-hidden /> Posts, reels and ads
          </span>
        </Layer>
      </div>
    </Scene3D>
  );
}

/* Masonry wall of the content samples, opening each one full size. */
function ContentWall() {
  const [open, setOpen] = useState(null);
  const items = [...POSTS.slice(0, 6), AD, ...POSTS.slice(6)];

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % items.length);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  return (
    <>
      <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
        {items.map((src, i) => (
          <Reveal key={src} delay={(i % 4) * 0.06}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open content sample ${i + 1}`}
              className="group relative block w-full overflow-hidden rounded-3xl bg-white shadow-[0_6px_0_#eadfd9] transition hover:-translate-y-1 hover:shadow-[0_10px_0_#fecaca]"
            >
              <img src={src} alt={`Social media content sample ${i + 1}`} loading="lazy" className="w-full transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 flex items-center gap-4 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-white opacity-0 transition group-hover:opacity-100">
                <Heart size={18} /> <MessageCircle size={18} /> <Send size={18} />
                <Bookmark size={18} className="ml-auto" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Content sample"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur"
          >
            <button type="button" aria-label="Close" className="absolute right-5 top-5 rounded-full bg-white/10 p-2 text-white hover:bg-white/20">
              <X />
            </button>
            <motion.img
              key={items[open]}
              src={items[open]}
              alt={`Social media content sample ${open + 1}`}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-full rounded-2xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Stars({ n }) {
  return (
    <span className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={15} className={i < n ? "text-amber-400" : "text-gray-200"} fill="currentColor" />
      ))}
    </span>
  );
}

export default function SocialPortfolio() {
  return (
    <>
      <NavBar />
      <main className="clean-type bg-[#FEFAF8]">
        <PortfolioHero
          current="social-media-marketing"
          title="Social media that grows,"
          highlight="engages and converts."
          lead="We craft social media strategies that help brands grow. From creative content to data-driven campaigns, we manage Instagram, Facebook and LinkedIn with a focus on consistency, creativity and measurable results that turn followers into loyal customers."
          stats={[
            { value: "3", label: "Platforms" },
            { value: "10+", label: "Posts a week" },
            { value: "4.9★", label: "Avg. review" },
          ]}
          visual={<HeroPhones />}
        />

        <PortfolioSwitcher current="social-media-marketing" />

        {/* Intro: platforms + formula */}
        <section className="px-5 pb-20 pt-20 sm:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <div className="h-full rounded-[32px] border border-[#eadfd9] bg-white p-8 shadow-[0_8px_0_#eadfd9] sm:p-10">
                                <h2 className="text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
                  We manage and optimise the platforms your customers use.
                </h2>
                <div className="mt-8 flex flex-wrap gap-3">
                  {PLATFORMS.map(({ Icon, name, cls }) => (
                    <span key={name} className={`inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-br ${cls} px-5 py-3 font-bold text-white shadow-lg`}>
                      <Icon size={18} /> {name}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex h-full flex-col justify-center rounded-[32px] bg-[#1A0709] p-8 text-white sm:p-10">
                <h3 className="text-lg font-bold text-white">Our formula</h3>
                <div className="mt-5 flex flex-wrap items-center gap-2 text-lg font-extrabold sm:text-xl">
                  <span className="rounded-xl bg-white/10 px-3 py-2">Creative content</span>
                  <span className="text-red-500">+</span>
                  <span className="rounded-xl bg-white/10 px-3 py-2">Data-driven strategy</span>
                  <span className="text-red-500">+</span>
                  <span className="rounded-xl bg-white/10 px-3 py-2">Consistent growth</span>
                </div>
                <p className="primary-font mt-5 text-white/60">= a strong digital presence that keeps building month after month.</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Content samples */}
        <section id="work" className="scroll-mt-24 px-5 pb-24 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Content samples"
              title="Creatives we've made"
              highlight="for our clients"
              lead="Posts, ads and promotions we've designed for brands across different industries. Tap any creative to see it full size."
            />
            <div className="mt-14">
              <ContentWall />
            </div>
          </div>
        </section>

        {/* Weekly plan + reels */}
        <section className="relative overflow-hidden bg-[#1A0709] px-5 py-24 text-white sm:px-8">
          <div aria-hidden className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-red-600/25 blur-[120px]" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading dark eyebrow="Content strategy" title="A weekly plan that" highlight="never goes quiet" lead="3–4 feed posts, 2–3 reels and daily stories, every week." />

            <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {WEEK.map(({ day, items }, i) => (
                <Reveal key={day} delay={i * 0.05}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <span className="text-sm font-semibold text-white/60">{day}</span>
                    <ul className="mt-3 space-y-2">
                      {items.map((k) => (
                        <li key={k} className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${KIND[k].cls}`}>{KIND[k].label}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-20 grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
              <Reveal className="mx-auto w-64 sm:w-72">
                <Phone>
                  <div className="relative">
                    <img src={REEL} alt="Reel made for WeCraft Windows" loading="lazy" className="aspect-[9/16] w-full object-cover" />
                    <span className="absolute left-3 top-8 inline-flex items-center gap-1 rounded-full bg-black/50 px-2 py-1 text-[11px] font-bold text-white backdrop-blur">
                      <Clapperboard size={12} /> Reel
                    </span>
                  </div>
                </Phone>
              </Reveal>
              <div>
                <Reveal>
                                    <h3 className="text-3xl font-extrabold text-white sm:text-4xl">Reel ideas: short videos people stop scrolling for.</h3>
                </Reveal>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {REEL_IDEAS.map(({ Icon, text }, i) => (
                    <Reveal key={text} delay={i * 0.06}>
                      <li className="flex h-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm font-semibold">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-600/20 text-red-400"><Icon size={18} /></span>
                        {text}
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Growth: hashtags + ad campaign */}
        <section className="px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Growth strategy" title="Reach the right people," highlight="then convert them" />
            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              <Reveal>
                <div className="h-full rounded-[32px] border border-[#eadfd9] bg-white p-8 shadow-[0_8px_0_#eadfd9] sm:p-10">
                  <h3 className="flex items-center gap-3 text-2xl font-extrabold text-gray-900"><Hash className="text-red-600" /> Hashtag strategy</h3>
                  <p className="primary-font mt-3 text-gray-600">A mix of high-volume, niche-specific and location-based hashtags.</p>
                  <div className="mt-8 flex flex-wrap items-center gap-2.5">
                    {HASHTAGS.map(([t, k]) => (
                      <span key={t} className={`rounded-full px-4 py-2 font-bold ${TAG_CLS[k]}`}>{t}</span>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap gap-4 text-xs font-semibold text-gray-500">
                    <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-red-600" /> High volume</span>
                    <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full border border-[#eadfd9] bg-white" /> Niche</span>
                    <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-gray-900" /> Location</span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="relative h-full overflow-hidden rounded-[32px] bg-gradient-to-br from-red-600 to-red-800 p-8 text-white shadow-[0_10px_0_#7f1d1d] sm:p-10">
                  <Target size={120} aria-hidden className="absolute -right-6 -top-6 text-white/10" />
                  <span className="text-sm font-semibold text-red-100">Ad campaign sample</span>
                  <h3 className="mt-2 text-2xl font-extrabold">Instagram lead generation ad</h3>
                  <dl className="mt-8 space-y-4">
                    <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                      <dt className="text-xs font-semibold text-red-100/80">Objective</dt>
                      <dd className="mt-1 font-semibold">Generate leads for services</dd>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                      <dt className="text-xs font-semibold text-red-100/80">Target audience</dt>
                      <dd className="mt-3 flex flex-wrap gap-2">
                        {["India or a city like Dehradun", "Age 18–35", "Business", "Marketing", "Beauty", "Events"].map((t) => (
                          <span key={t} className="rounded-full bg-white px-3 py-1 text-xs font-bold text-red-700">{t}</span>
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="px-5 pb-24 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Client reviews" title="What our clients" highlight="say about us" lead="Real Google reviews from businesses we've worked with." />
            <div className="mt-14 columns-1 gap-5 md:columns-2 lg:columns-3 [&>*]:mb-5">
              {REVIEWS.map((r, i) => (
                <Reveal key={r.name} delay={(i % 3) * 0.06}>
                  <figure className="break-inside-avoid rounded-3xl border border-[#eadfd9] bg-white p-6 shadow-[0_6px_0_#eadfd9] transition hover:-translate-y-1 hover:shadow-[0_10px_0_#fecaca]">
                    <div className="flex items-center justify-between">
                      <Stars n={r.stars} />
                      <Quote size={22} className="text-red-100" fill="currentColor" />
                    </div>
                    <blockquote className="primary-font mt-4 text-[15px] leading-relaxed text-gray-700">&ldquo;{r.text}&rdquo;</blockquote>
                    <figcaption className="mt-5 flex items-center gap-3 border-t border-[#f4ece8] pt-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-600 font-bold text-white">{r.name[0]}</span>
                      <span>
                        <span className="block text-sm font-bold text-gray-900">{r.name}</span>
                        <span className="block text-xs text-gray-500">{r.role}, {r.when}</span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <PortfolioContact
          title="Let's grow your brand on"
          highlight="social media."
          lead="Get started today. Tell us about your brand and we'll plan content, reels and campaigns built around your goals."
        />
      </main>
      <Footer />
    </>
  );
}
