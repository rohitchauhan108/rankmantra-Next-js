'use client'

import React, { useCallback, useEffect, useRef, useState } from "react";
import NavBar from '@/components/ui/NavBar'
import Footer from '@/components/ui/Footer'
import VideoCarousel from '@/components/gallery/VideoCarousel'
import usePhotoBall from '@/components/gallery/usePhotoBall'
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { IoLogoFacebook, IoLogoInstagram, IoLogoLinkedin } from "react-icons/io5";
import {
  ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2, Play, Users, Video, X,
} from "lucide-react";

/* `grow` is the photo's share of its row's width; `pos` keeps faces in the crop. */
const photos = [
  { src: "/images/g1.webp", caption: "Team Moments", alt: "Rankmantra team gathered as a gift box is handed over", grow: 5, pos: "50% 65%" },
  { src: "/images/g2.webp", caption: "Christmas at the academy", alt: "Team seated in Santa hats under the Rankmantra Academy sign", grow: 6, pos: "50% 60%" },
  { src: "/images/g4.webp", caption: "In the conference room", alt: "Team standing together in the conference room", grow: 4.4, pos: "50% 62%" },
  { src: "/images/g3.webp", caption: "Holi on the rooftop", alt: "Team covered in Holi colours on the rooftop", grow: 5.4, pos: "50% 30%" },
  { src: "/images/g6.webp", caption: "Training session", alt: "Team listening to a digital marketing training session", grow: 5, pos: "50% 60%" },
  { src: "/images/g5.webp", caption: "Sunset after Holi", alt: "Team on the rooftop at sunset after playing Holi", grow: 4.6, pos: "50% 54%" },
  { src: "/images/g7.webp", caption: "After the training", alt: "Trainees and team lined up beside the digital marketing course wall", grow: 5, pos: "50% 60%" },
  { src: "/images/g10.webp", caption: "Certificate presentation", alt: "A trainee receiving a certificate", grow: 4, pos: "50% 26%" },
  { src: "/images/g8.webp", caption: "Together in the lounge", alt: "Team standing together in the office lounge", grow: 7, pos: "50% 54%" },
  { src: "/images/g11.webp", caption: "Team in the lounge", alt: "Team lined up behind the lounge sofas", grow: 4, pos: "50% 48%" },
  { src: "/images/g12.webp", caption: "Festive day", alt: "Five team members in bright kurtas on a garden terrace", grow: 5, pos: "50% 22%" },
  { src: "/images/g13.webp", caption: "Team lunch", alt: "Team sharing lunch at a long restaurant table", grow: 4.4, pos: "50% 62%" },
  { src: "/images/g14.webp", caption: "Festive day at the office", alt: "Team in festive clothes with marigold garlands behind them", grow: 5, pos: "50% 38%" },
  { src: "/images/g9.webp", caption: "Snacks in the lounge", alt: "Team in the office lounge with snacks on the table", grow: 5, pos: "50% 48%" },
];

const socials = [
  { href: "https://www.facebook.com/rankmantra/", label: "Facebook", Icon: IoLogoFacebook },
  { href: "https://www.instagram.com/rank_mantra/", label: "Instagram", Icon: IoLogoInstagram },
  { href: "https://www.linkedin.com/company/rankmantra/", label: "LinkedIn", Icon: IoLogoLinkedin },
];

/* Hero photo fan, back to front. */
const fan = [
  { src: "/images/g5.webp", pos: "50% 85%", x: -74, y: 7, rotate: -14, scale: 0.62 },
  { src: "/images/g3.webp", pos: "35% 40%", x: 74, y: 7, rotate: 14, scale: 0.62 },
  { src: "/images/g8.webp", pos: "45% 60%", x: -42, y: 3, rotate: -8, scale: 0.82 },
  { src: "/images/g14.webp", pos: "60% 50%", x: 42, y: 3, rotate: 8, scale: 0.82 },
  { src: "/images/g1.webp", pos: "50% 60%", x: 0, y: 0, rotate: -2, scale: 1 },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600";

/* One large photo with two rows beside it, then full-width rows. */
const feature = photos[0];
const beside = [photos.slice(1, 3), photos.slice(3, 5)];
const rows = [photos.slice(5, 9), photos.slice(9)];

function PhotoTile({ photo, onOpen, feature = false, className = "" }) {
  return (
    <button
      type="button"
      onClick={(e) => onOpen(photo, e.currentTarget)}
      aria-label={`Open photo: ${photo.caption}`}
      data-photo
      style={{ "--grow": photo.grow }}
      className={`group relative block overflow-hidden rounded-xl bg-zinc-200 md:rounded-2xl ${focusRing} ${className}`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        style={{ objectPosition: photo.pos }}
        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
      />
      <span
        className={`absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/75 to-transparent text-left font-semibold text-white transition-opacity ${
          feature
            ? "px-5 pb-4 pt-14 text-base md:text-lg"
            : "px-3 pb-2.5 pt-9 text-xs opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 md:text-sm"
        }`}
      >
        {feature && <Users className="h-5 w-5" aria-hidden="true" />}
        {photo.caption}
      </span>
      {feature && (
        <span className="absolute right-4 top-4 rounded-lg bg-black/45 p-2 text-white">
          <Maximize2 className="h-5 w-5" aria-hidden="true" />
        </span>
      )}
      {/* White edge shown only while the photo is part of the globe. */}
      <span
        data-ring
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-solid border-white opacity-0"
      />
    </button>
  );
}

function PhotoRow({ row, onOpen, className = "" }) {
  return (
    <div className={`grid grid-cols-2 gap-3 md:flex ${className}`}>
      {row.map((photo) => (
        <PhotoTile
          key={photo.src}
          photo={photo}
          onOpen={onOpen}
          className="h-32 last:odd:col-span-2 sm:h-44 md:h-auto md:[flex:var(--grow)_1_0%]"
        />
      ))}
    </div>
  );
}

function Lightbox({ list, index, setIndex, onClose }) {
  const dialogRef = useRef(null);
  const touchX = useRef(null);
  const photo = list[index];

  const step = useCallback(
    (by) => setIndex((i) => (i + by + list.length) % list.length),
    [list.length, setIndex]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, []);

  const arrow =
    "absolute top-1/2 z-10 -translate-y-1/2 rounded-full bg-red-600 p-2.5 text-white transition hover:bg-red-700 md:p-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const moved = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
      }}
      className="secondary-font m-0 h-[100dvh] max-h-none w-screen max-w-none bg-[#0b0d17]/95 p-0 text-white backdrop:bg-black/60"
    >
      <button
        type="button"
        aria-label="Close photo"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 rounded-full bg-white/15 p-2.5 transition hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        <X className="h-6 w-6" />
      </button>
      <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={`${arrow} left-3 md:left-8`}>
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button type="button" aria-label="Next photo" onClick={() => step(1)} className={`${arrow} right-3 md:right-8`}>
        <ChevronRight className="h-6 w-6" />
      </button>
      <div className="pointer-events-none absolute inset-x-4 bottom-20 top-20 md:inset-x-28">
        <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" />
      </div>
      <p aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-6 px-6 text-center font-semibold">
        {photo.caption}
        <span className="ml-3 font-normal text-zinc-300">{index + 1} of {list.length}</span>
      </p>
    </dialog>
  );
}

function SectionTitle({ Icon, first, children }) {
  return (
    <div className="flex items-start gap-4">
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-100 text-red-600 md:h-16 md:w-16">
        <Icon className="h-7 w-7 md:h-8 md:w-8" aria-hidden="true" />
      </span>
      <div>
        <h2 className="flex items-center gap-3 text-[25px] font-extrabold uppercase leading-tight text-zinc-900 md:text-[34px]">
          <span>{first} <span className="text-red-600">Gallery</span></span>
          <span className="hidden h-[3px] w-12 rounded-full bg-red-600 sm:block" aria-hidden="true" />
        </h2>
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-zinc-600 md:text-base">{children}</p>
      </div>
    </div>
  );
}

function Dots({ className }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute hidden h-44 w-16 bg-[radial-gradient(circle,#fca5a5_2px,transparent_2.5px)] bg-[length:16px_16px] xl:block ${className}`}
    />
  );
}

function HeroFan() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden="true" className="relative mx-auto h-[250px] w-full max-w-[560px] sm:h-[330px]">
      <div className="absolute inset-x-[12%] bottom-0 h-1/2 rounded-full bg-red-600/30 blur-3xl" />
      <svg viewBox="0 0 560 330" fill="none" className="absolute inset-0 h-full w-full">
        <path d="M8 215C8 150 130 112 280 112s272 38 272 103" stroke="#dc2626" strokeWidth="3" />
      </svg>
      {fan.map((p) => {
        const open = { x: `${p.x}%`, y: `${p.y}%`, rotate: p.rotate, scale: p.scale };
        return (
          <motion.div
            key={p.src}
            initial={{ x: "0%", y: "0%", rotate: 0, scale: p.scale }}
            animate={open}
            transition={reduce ? { duration: 0 } : { duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-[29%] top-[5%] h-[84%] w-[42%] overflow-hidden rounded-2xl border-[3px] border-white bg-zinc-800 shadow-2xl"
          >
            <Image src={p.src} alt="" fill priority sizes="240px" style={{ objectPosition: p.pos }} className="object-cover" />
          </motion.div>
        );
      })}
      <svg viewBox="0 0 560 330" fill="none" className="absolute inset-0 h-full w-full">
        <path d="M8 215c0 60 122 100 272 100s272-40 272-100" stroke="#dc2626" strokeWidth="8" opacity=".3" />
        <path d="M8 215c0 60 122 100 272 100s272-40 272-100" stroke="#ef4444" strokeWidth="3" />
        <path d="M428 42l10-26M448 54l24-20M458 74l28-6" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default function GalleryPage() {
  const [openIndex, setOpenIndex] = useState(null);
  const openerRef = useRef(null);
  const photoBall = usePhotoBall();

  const openPhoto = (photo, opener) => {
    openerRef.current = opener;
    setOpenIndex(photos.indexOf(photo));
  };
  const closePhoto = () => {
    setOpenIndex(null);
    openerRef.current?.focus({ preventScroll: true });
  };

  const scrollTo = (id) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="clean-type secondary-font relative overflow-x-hidden bg-white text-zinc-800 selection:bg-red-50 selection:text-red-600">
      <NavBar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0b0d17] pb-20 pt-24 text-white md:pb-28 md:pt-28">
        <div
          aria-hidden="true"
          className="absolute -inset-20 -skew-y-6 opacity-60 [background-image:linear-gradient(#0b0d17_10px,transparent_10px),linear-gradient(90deg,#0b0d17_10px,#1a1d2b_10px)] [background-size:210px_130px]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#0b0d17] via-[#0b0d17]/80 to-[#0b0d17]/40" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[47%] bg-[url(/images/triangle-pattern.svg)] bg-cover opacity-50 bg-right [mask-image:linear-gradient(transparent,black_22%)] lg:h-full lg:[mask-image:none]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2 lg:px-10">
          <div>
            <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.3em] text-zinc-200">
              Rankmantra <span className="h-0.5 w-14 bg-red-600" aria-hidden="true" />
            </p>
            <h1 className="mt-3 text-5xl font-extrabold tracking-tight text-white md:text-6xl lg:text-7xl">
              Our <span className="text-red-600">Gallery</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-200 md:text-lg">
              Explore our premium collection of moments and work. A visual journey through our achievements and culture.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm font-semibold md:text-base">
              <button
                type="button"
                onClick={() => scrollTo("videos")}
                className={`group flex items-center gap-3 rounded-full ${focusRing}`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 transition group-hover:bg-red-700">
                  <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                </span>
                Watch Highlights
              </button>
              <span className="hidden h-8 w-px bg-white/30 sm:block" aria-hidden="true" />
              <button
                type="button"
                onClick={() => scrollTo("photos")}
                className={`flex min-h-[48px] items-center gap-3 rounded-lg transition hover:text-red-300 ${focusRing}`}
              >
                <ImageIcon className="h-6 w-6" aria-hidden="true" />
                Photo &amp; Video Gallery
              </button>
            </div>
          </div>
          <HeroFan />
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="absolute inset-x-0 -bottom-px h-10 w-full text-white md:h-[72px]"
        >
          <path fill="currentColor" d="M0 22c190-34 360 0 610 34s560 34 830-24v58H0z" />
        </svg>
      </section>

      {/* Photos */}
      <section id="photos" className="relative scroll-mt-16 pb-16 pt-6 md:pb-20">
        <Dots className="left-3 top-0" />
        <Dots className="bottom-16 right-3" />
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <SectionTitle Icon={ImageIcon} first="Photo">
            A glimpse of our team, events, celebrations, and everyday moments at RankMantra.
          </SectionTitle>

          <div {...photoBall} className="relative mt-8 space-y-3">
            <div className="grid gap-3 md:h-[340px] md:grid-cols-[48fr_52fr] lg:h-[400px]">
              <PhotoTile photo={feature} onOpen={openPhoto} feature className="aspect-[4/3] md:aspect-auto md:h-full" />
              <div className="flex min-h-0 flex-col gap-3">
                {beside.map((row, i) => (
                  <PhotoRow key={i} row={row} onOpen={openPhoto} className="md:min-h-0 md:flex-1" />
                ))}
              </div>
            </div>
            {rows.map((row, i) => (
              <PhotoRow key={i} row={row} onOpen={openPhoto} className="md:h-[150px] lg:h-[180px]" />
            ))}
          </div>
        </div>
      </section>

      {/* Videos */}
      <section id="videos" className="relative scroll-mt-16 overflow-hidden bg-red-50 py-14 md:py-16">
        <svg aria-hidden="true" viewBox="0 0 1440 600" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path fill="#fee2e2" d="M0 330c150 20 210 190 420 200s330-20 520 70H0z" />
          <path fill="#fecaca" opacity=".7" d="M1440 300c-90 40-120 190-330 230-120 24-190 30-260 70h590z" />
        </svg>
        <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <SectionTitle Icon={Video} first="Video">
              Watch our events, team highlights, and special moments in action.
            </SectionTitle>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-sm font-semibold text-zinc-900 md:text-base">Connect With Us</span>
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border border-red-600 bg-white text-xl text-red-600 transition hover:bg-red-600 hover:text-white ${focusRing}`}
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <VideoCarousel />
          </div>
        </div>
      </section>

      {openIndex !== null && (
        <Lightbox list={photos} index={openIndex} setIndex={setOpenIndex} onClose={closePhoto} />
      )}

      <Footer />
    </div>
  );
}
