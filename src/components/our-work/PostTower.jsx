"use client";

/* The post tower: client creatives wound into a 3D spiral that turns as the
   visitor scrolls. GSAP ScrollTrigger drives two numbers, and render() places
   every card from them:
     enter  0 to 1   the tower spins and opens out as it scrolls into view
     pos    0 to n-1 which card is at the front
   The stage is position: sticky, so nothing is pinned or re-parented.
   Visitors who prefer reduced motion get the grid, and anyone can switch. */

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, LayoutGrid, Tornado, X } from "lucide-react";

/* To add a post: put name.jpg in /public/our-work/social, a 540px wide
   name.webp in /thumbs, and a line here. `tall` is 4:5, otherwise square. */
const POSTS = [
  { file: "post-27", client: "Cypress Suzuki", type: "Two-wheeler showroom", tall: true },
  { file: "post-22", client: "Hotel NJ Portico", type: "Hotel", tall: true },
  { file: "post-25", client: "Prasun Energy", type: "Solar energy", tall: true },
  { file: "post-20", client: "Dr Durgesh's Wellness", type: "Dental clinic" },
  { file: "post-11", client: "Dapple", type: "Hardware" },
  { file: "post-18", client: "Pacific Inn", type: "Hotel and resort", tall: true },
  { file: "post-14", client: "Arqtrace", type: "Windows and doors", tall: true },
  { file: "post-6", client: "Skyline Kitchen & Spirits", type: "Restaurant", tall: true },
  { file: "post-21", client: "Cypress Suzuki", type: "Two-wheeler showroom", tall: true },
  { file: "post-13", client: "Hotel City Green", type: "Hotel", tall: true },
  { file: "post-9", client: "Vastra by Lara", type: "Fashion", tall: true },
  { file: "post-24", client: "Health Express Ambulette", type: "Patient transport" },
  { file: "post-23", client: "Arqtrace", type: "Windows and doors", tall: true },
  { file: "post-19", client: "Doon International School", type: "School franchise" },
  { file: "post-3", client: "WeCraft", type: "Windows and doors", tall: true },
  { file: "post-1", client: "The Uttrayan", type: "Hotel", tall: true },
  { file: "post-16", client: "Prasun Energy", type: "Solar energy", tall: true },
  { file: "post-8", client: "Dr Abhijit Bhavsar", type: "Gastroenterology clinic" },
  { file: "post-7", client: "Bayleaf Heights", type: "Real estate" },
  { file: "post-12", client: "Hotel NJ Portico", type: "Hotel", tall: true },
  { file: "post-10", client: "uktabc.co.in", type: "Tunnel engineering", tall: true },
  { file: "post-26", client: "Doon International School", type: "School franchise" },
  { file: "post-17", client: "Divine Physiotherapy", type: "Physiotherapy clinic", tall: true },
  { file: "post-5", client: "Pacific Inn", type: "Hotel and resort", tall: true },
  { file: "post-4", client: "Uttaranchal University", type: "Online education" },
  { file: "post-2", client: "Hotel NJ Portico", type: "Hotel" },
  { file: "ad-1", client: "IGNOU", type: "Distance education" },
  { file: "post-15", client: "Health Express Ambulette", type: "Patient transport" },
];
const N = POSTS.length;
const DIR = "/our-work/social";
const thumb = (p) => `${DIR}/thumbs/${p.file}.webp`;
const full = (p) => `${DIR}/${p.file}.jpg`;
const altText = (p) => `Social media post for ${p.client}`;

const STEP = 40; // degrees between neighbouring cards, so nine make a full turn
const RAD = Math.PI / 180;
const clamp01 = gsap.utils.clamp(0, 1);
const easeOut = gsap.parseEase("power3.out");
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* Holds each card at the front for a moment before moving to the next. */
const dwell = (pos) => {
  const base = Math.floor(pos);
  const f = pos - base;
  return base + f * f * (3 - 2 * f);
};

function Lightbox({ index, onChange, onClose }) {
  const closeRef = useRef(null);
  const boxRef = useRef(null);
  const imgRef = useRef(null);
  const post = POSTS[index];
  const go = useCallback((by) => onChange((index + by + N) % N), [index, onChange]);

  useEffect(() => {
    const before = document.activeElement;
    closeRef.current?.focus();
    return () => before?.focus?.({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab") {
        const buttons = [...boxRef.current.querySelectorAll("button")];
        const at = buttons.indexOf(document.activeElement);
        e.preventDefault();
        buttons[(at + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(imgRef.current, { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "power3.out" });
    return () => tween.kill();
  }, [index]);

  const control = "flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";
  /* on <body>, above the fixed navbar and chat buttons, so Close is always reachable */
  return createPortal(
    <div
      ref={boxRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${altText(post)}, ${index + 1} of ${N}`}
      onClick={onClose}
      className="fixed inset-0 z-[2147483647] flex flex-col items-center justify-center gap-4 bg-black/85 p-4 backdrop-blur"
    >
      <button ref={closeRef} type="button" aria-label="Close" onClick={onClose} className={`${control} absolute right-4 top-4 z-10`}>
        <X />
      </button>
      <img
        ref={imgRef}
        src={full(post)}
        alt={altText(post)}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[78vh] max-w-full rounded-2xl shadow-2xl"
      />
      <div className="flex items-center gap-5 text-white" onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Previous post" onClick={() => go(-1)} className={control}><ChevronLeft /></button>
        <p className="w-48 text-center font-bold leading-snug sm:w-64">{post.client}</p>
        <button type="button" aria-label="Next post" onClick={() => go(1)} className={control}><ChevronRight /></button>
      </div>
    </div>,
    document.body
  );
}

function Tower({ onOpen, onGrid }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const rigRef = useRef(null);
  const barRef = useRef(null);
  const captionRef = useRef(null);
  const cardRefs = useRef([]);
  const [active, setActive] = useState(0);

  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const stage = stageRef.current;
    const cards = cardRefs.current;
    const fogs = cards.map((c) => c.querySelector("[data-fog]"));
    const state = { enter: 0, pos: 0 };
    let size = {};
    let shown = 0;

    const render = () => {
      const { w, radius, rise, W, H } = size;
      const pos = dwell(state.pos);
      const e = easeOut(state.enter);
      const open = 0.7 + 0.3 * e;
      cards.forEach((card, i) => {
        // the list loops, so the tower is full height from the first post to the last
        const d = gsap.utils.wrap(-N / 2, N / 2, i - pos);
        const far = Math.abs(d);
        const angle = d * STEP - (1 - e) * 110;
        const cos = Math.cos(angle * RAD);
        const front = Math.max(0, 1 - far) * e;

        const x = Math.sin(angle * RAD) * radius * open;
        const y = d * rise;
        const z = (cos - 1) * radius * open + front * w * 0.35;
        // cards shrink away at the two ends, where the loop joins
        const scale = clamp01((N / 2 - far) / 1.5);
        const hidden = scale === 0 || Math.abs(y) > H * 0.5 + w * 1.4;
        card.style.visibility = hidden ? "hidden" : "visible";
        if (hidden) return;
        card.style.transform =
          `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) ` +
          `rotateY(${angle.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.pointerEvents = cos > 0.25 ? "auto" : "none";
        fogs[i].style.opacity = Math.min(0.4, (1 - cos) * 0.14 + Math.min(far, 12) * 0.025).toFixed(3);
      });
      barRef.current.style.transform = `scaleX(${state.pos / (N - 1)})`;
      const now = Math.round(state.pos);
      if (now !== shown) {
        shown = now;
        setActive(now);
      }
    };

    const measure = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const w = W < 1024 ? Math.min(W * 0.58, H * 0.3) : Math.min(380, H * 0.46, W * 0.23);
      size = { W, H, w, radius: w * 1.72, rise: w * 0.2 };
      stage.style.setProperty("--card", `${w}px`);
      render();
    };
    measure();

    const rig = rigRef.current;
    const lean = gsap.quickTo(rig, "rotationZ", { duration: 0.6, ease: "power3" });
    const tiltX = gsap.quickTo(rig, "rotationX", { duration: 0.8, ease: "power3" });
    const tiltY = gsap.quickTo(rig, "rotationY", { duration: 0.8, ease: "power3" });

    const ctx = gsap.context(() => {
      gsap.to(state, {
        enter: 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: { trigger: section, start: "top 85%", end: "top top", scrub: 0.5 },
      });
      gsap.to(state, {
        pos: N - 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          // the tower leans into a fast scroll, then rights itself
          onUpdate: (self) => lean(gsap.utils.clamp(-7, 7, self.getVelocity() / 350)),
        },
      });
    }, section);
    const upright = () => lean(0);
    ScrollTrigger.addEventListener("scrollEnd", upright);

    const onPointer = (e) => {
      if (e.pointerType !== "mouse") return;
      tiltY((e.clientX / window.innerWidth - 0.5) * 10);
      tiltX((0.5 - e.clientY / window.innerHeight) * 8);
    };
    stage.addEventListener("pointermove", onPointer, { passive: true });

    const sizes = new ResizeObserver(measure);
    sizes.observe(stage);
    // content above can change height after load, which moves the trigger points
    let timer;
    const page = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    page.observe(document.body);

    return () => {
      clearTimeout(timer);
      sizes.disconnect();
      page.disconnect();
      stage.removeEventListener("pointermove", onPointer);
      ScrollTrigger.removeEventListener("scrollEnd", upright);
      ctx.revert();
      gsap.killTweensOf(rig);
    };
  }, []);

  /* New client name slides up behind its mask. */
  useIsoLayoutEffect(() => {
    const tween = gsap.fromTo(captionRef.current, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.35, ease: "power3.out" });
    return () => tween.kill();
  }, [active]);

  /* Tabbing to a card scrolls it to the front. */
  const onFocus = (e, i) => {
    if (!e.currentTarget.matches(":focus-visible")) return;
    const box = sectionRef.current;
    const top = box.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (i / (N - 1)) * (box.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  const post = POSTS[active];
  return (
    <div ref={sectionRef} className="relative" style={{ height: `${100 + N * 16}vh` }}>
      <div
        ref={stageRef}
        className="sticky top-0 h-screen overflow-clip [height:100svh] bg-[radial-gradient(ellipse_60%_60%_at_66%_50%,#fff_0%,#fde8e7_55%,#fbd3d1_100%)]"
      >
        <div className="absolute inset-0 lg:[mask-image:linear-gradient(to_bottom,transparent,#000_16%)]">
        <div className="absolute left-1/2 top-[57%] lg:left-[68%] lg:top-[53%]" style={{ perspective: "1500px" }}>
          <div ref={rigRef} style={{ transformStyle: "preserve-3d" }}>
            {POSTS.map((p, i) => (
              <button
                key={p.file}
                ref={(el) => { cardRefs.current[i] = el; }}
                type="button"
                onClick={() => onOpen(i)}
                onFocus={(e) => onFocus(e, i)}
                aria-label={`Open post for ${p.client}`}
                className={`absolute left-0 top-0 block w-[var(--card)] rounded-2xl will-change-transform focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-red-600 ${p.tall ? "aspect-[4/5]" : "aspect-square"}`}
                style={{ transformStyle: "preserve-3d" }}
              >
                <span className="absolute inset-0 overflow-hidden rounded-2xl bg-white shadow-[0_24px_50px_-20px_rgba(90,15,15,0.55)] [backface-visibility:hidden]">
                  <img src={thumb(p)} alt={altText(p)} loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover" />
                </span>
                {/* the back of each card: together they read as a red ribbon */}
                <span aria-hidden className="absolute inset-0 flex items-center justify-center rounded-2xl bg-red-600 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <span className="text-5xl font-extrabold tracking-tighter text-white/30">rm</span>
                </span>
                <span data-fog aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl bg-[#fde3e1] opacity-0" />
              </button>
            ))}
          </div>
        </div>
        </div>

        {/* on phones the heading sits over the tower, so fade the cards out behind it */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#fde3e1] from-65% to-transparent lg:hidden" />

        <div className="pointer-events-none relative mx-auto flex h-full max-w-7xl flex-col justify-between px-5 pb-6 pt-20 sm:px-8 lg:justify-center lg:gap-10 lg:pb-0">
          <div className="lg:max-w-[19rem] xl:max-w-[25rem]">
            <h2 className="text-3xl font-extrabold leading-[1.08] text-gray-900 sm:text-4xl lg:text-5xl">Posts we&apos;ve made <span className="text-red-600">for our clients</span></h2>
            <p className="primary-font mt-3 text-gray-700 lg:mt-5 lg:text-lg">Scroll to turn the tower. Open any post to see it full size.</p>
          </div>

          <div className="mr-16 rounded-2xl bg-white/85 p-4 backdrop-blur-sm lg:mr-0 lg:w-[19rem] xl:w-[22rem] lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            <div className="overflow-hidden">
              <div ref={captionRef}>
                <p className="text-xl font-extrabold leading-tight text-red-700 lg:text-3xl">{post.client}</p>
                <p className="mt-1 text-gray-700">{post.type}</p>
              </div>
            </div>
            <div aria-hidden className="mt-3 h-1 overflow-hidden rounded-full bg-red-200 lg:mt-5">
              <div ref={barRef} className="h-full origin-left bg-red-600" style={{ transform: "scaleX(0)" }} />
            </div>
            <div className="mt-3 flex items-center justify-between gap-4 text-sm">
              <span className="tabular-nums text-gray-700">{active + 1} of {N}</span>
              <button
                type="button"
                onClick={onGrid}
                className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2.5 font-bold text-white transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              >
                <LayoutGrid size={16} aria-hidden /> Show as grid
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Grid({ onOpen, onTower }) {
  return (
    <div className="bg-[#fde8e7] px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-extrabold leading-[1.08] text-gray-900 sm:text-4xl lg:text-5xl">Posts we&apos;ve made <span className="text-red-600">for our clients</span></h2>
            <p className="primary-font mt-3 text-gray-700 md:text-lg">Open any post to see it full size.</p>
          </div>
          <button
            type="button"
            onClick={onTower}
            className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          >
            <Tornado size={16} aria-hidden /> Show as tower
          </button>
        </div>
        <div className="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4">
          {POSTS.map((p, i) => (
            <button
              key={p.file}
              type="button"
              onClick={() => onOpen(i)}
              aria-label={`Open post for ${p.client}`}
              className={`mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-white shadow-[0_14px_30px_-18px_rgba(90,15,15,0.5)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${p.tall ? "aspect-[4/5]" : "aspect-square"}`}
            >
              <img src={thumb(p)} alt={altText(p)} loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PostTower() {
  const rootRef = useRef(null);
  const [mode, setMode] = useState("tower");
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setMode("grid");
  }, []);

  /* The two views have very different heights, so start the new one from its top. */
  const switchTo = (next) => {
    setMode(next);
    requestAnimationFrame(() => rootRef.current?.scrollIntoView({ behavior: "instant", block: "start" }));
  };

  return (
    <section id="work" ref={rootRef}>
      {mode === "tower"
        ? <Tower onOpen={setOpen} onGrid={() => switchTo("grid")} />
        : <Grid onOpen={setOpen} onTower={() => switchTo("tower")} />}
      {open !== null && <Lightbox index={open} onChange={setOpen} onClose={close} />}
    </section>
  );
}
