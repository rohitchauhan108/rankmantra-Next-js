"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Blocks,
  Code,
  LayoutTemplate,
  Megaphone,
  MousePointerClick,
  Package,
  Palette,
  PenTool,
  RefreshCw,
  Search,
  Server,
  Share2,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
} from "lucide-react";
import styles from "./ServicesGlobe.module.css";

/* Inner ring: marketing. Outer ring: web and design. */
const marketingServices = [
  { label: "SEO Services", href: "/seo/", icon: Search },
  { label: "SEO Packages", href: "/seo-package/", icon: Package },
  { label: "PPC Ads", href: "/pay-per-click/", icon: MousePointerClick },
  { label: "Social Media", href: "/social-media/", icon: Share2 },
  { label: "SMM Packages", href: "/smm/", icon: Megaphone },
  { label: "Reputation", href: "/online-reputation/", icon: ShieldCheck },
];

const webServices = [
  { label: "Web Design", href: "/website-designing/", icon: Palette },
  { label: "Web Development", href: "/web-develop/", icon: Code },
  { label: "Redesign", href: "/website-redesign/", icon: RefreshCw },
  { label: "E-commerce", href: "/ecommerce-develop/", icon: ShoppingCart },
  { label: "Shopify", href: "/shopify-development/", icon: ShoppingBag },
  { label: "WordPress", href: "/wordpress-development/", icon: LayoutTemplate },
  { label: "Wix", href: "/wix-development/", icon: Blocks },
  { label: "App Development", href: "/app-development/", icon: Smartphone },
  { label: "Logo Design", href: "/logo-design/", icon: PenTool },
  { label: "Web Hosting", href: "/web-hosting-package/", icon: Server },
];

const allServices = [...marketingServices, ...webServices];

const DEGREES_PER_SECOND = 15; // one full turn every 24 s
const TILT = -18; // show a little more of the northern hemisphere

/* A tile of green speckles laid over the land, for the grassy look. */
function makeGrassPattern(ctx) {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 48;
  const t = tile.getContext("2d");
  const greens = ["#2f7d14", "#5fb52b", "#8fd64a", "#3e9a1c", "#b6e86a"];
  for (let i = 0; i < 260; i++) {
    t.fillStyle = greens[i % greens.length];
    t.globalAlpha = 0.35 + Math.random() * 0.4;
    t.fillRect(Math.random() * 48, Math.random() * 48, 1.4, 1.4);
  }
  return ctx.createPattern(tile, "repeat");
}

export function Globe() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let land = null;
    let projection = null;
    let path = null;
    let grass = null;
    let size = 0;
    let frame = 0;
    let visible = true;
    let cancelled = false;
    const start = performance.now();

    const draw = (longitude) => {
      if (!land || !size) return;
      const dpr = window.devicePixelRatio || 1;
      const r = size / 2 - 1;
      const c = size / 2;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      projection.scale(r).translate([c, c]).rotate([longitude, TILT]);

      // Ocean.
      const ocean = ctx.createRadialGradient(c - r * 0.35, c - r * 0.4, r * 0.05, c, c, r);
      ocean.addColorStop(0, "#8fdcff");
      ocean.addColorStop(0.4, "#2b95e9");
      ocean.addColorStop(0.8, "#0d5bb5");
      ocean.addColorStop(1, "#073b80");
      ctx.beginPath();
      path({ type: "Sphere" });
      ctx.fillStyle = ocean;
      ctx.fill();

      // Land: green fill, grass texture, darker coastline.
      ctx.beginPath();
      path(land);
      const green = ctx.createLinearGradient(c - r, c - r, c + r, c + r);
      green.addColorStop(0, "#a4e35f");
      green.addColorStop(0.5, "#5cb82a");
      green.addColorStop(1, "#2f8a1c");
      ctx.fillStyle = green;
      ctx.fill();
      ctx.fillStyle = grass;
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "rgba(24, 82, 12, 0.55)";
      ctx.stroke();

      // Light from the top left, shade towards the edge.
      ctx.save();
      ctx.beginPath();
      ctx.arc(c, c, r, 0, Math.PI * 2);
      ctx.clip();
      const shine = ctx.createRadialGradient(c - r * 0.45, c - r * 0.5, 0, c - r * 0.45, c - r * 0.5, r * 0.9);
      shine.addColorStop(0, "rgba(255, 255, 255, 0.55)");
      shine.addColorStop(0.35, "rgba(255, 255, 255, 0.12)");
      shine.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = shine;
      ctx.fillRect(0, 0, size, size);
      const rim = ctx.createRadialGradient(c, c, r * 0.62, c, c, r);
      rim.addColorStop(0, "rgba(3, 20, 60, 0)");
      rim.addColorStop(1, "rgba(3, 20, 60, 0.5)");
      ctx.fillStyle = rim;
      ctx.fillRect(0, 0, size, size);
      ctx.restore();
    };

    const loop = (now) => {
      draw(-20 + ((now - start) / 1000) * DEGREES_PER_SECOND);
      frame = visible && !reduceMotion ? requestAnimationFrame(loop) : 0;
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      size = wrap.clientWidth;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      if (!frame) draw(-20); // keep a picture when paused or reduced motion
    };

    const resizeObserver = new ResizeObserver(resize);
    // Only animate while the globe is on screen.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && land && !reduceMotion) frame = requestAnimationFrame(loop);
    });

    // Map data loads after the page so it never delays first paint.
    Promise.all([
      import("d3-geo"),
      import("topojson-client"),
      import("world-atlas/land-110m.json"),
    ]).then(([d3, topojson, atlas]) => {
      if (cancelled) return;
      const topology = atlas.default ?? atlas;
      land = topojson.feature(topology, topology.objects.land);
      projection = d3.geoOrthographic().clipAngle(90).precision(0.6);
      path = d3.geoPath(projection, ctx);
      grass = makeGrassPattern(ctx);
      resizeObserver.observe(wrap);
      visibilityObserver.observe(wrap);
      resize();
      if (!reduceMotion) frame = requestAnimationFrame(loop);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative aspect-square w-full">
      {/* Sphere behind the canvas: blue glow, and a placeholder until the map loads. */}
      <div
        aria-hidden="true"
        className="absolute inset-px rounded-full shadow-[0_0_44px_6px_rgba(56,149,255,0.45)] bg-[radial-gradient(circle_at_32%_30%,#8fdcff_0%,#2b95e9_40%,#0d5bb5_80%,#073b80_100%)]"
      />
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Rotating globe: RankMantra serves clients worldwide"
        className="relative h-full w-full"
      />
    </div>
  );
}

function Ring({ items, radius, duration, reverse = false }) {
  return (
    <div
      className={`${styles.ring} ${reverse ? styles.ringReverse : ""}`}
      style={{ "--duration": duration }}
    >
      {items.map(({ label, href, icon: Icon }, i) => {
        const angle = (i / items.length) * Math.PI * 2 - Math.PI / 2;
        return (
          <div
            key={href}
            className={styles.chipSlot}
            style={{
              left: `${50 + radius * Math.cos(angle)}%`,
              top: `${50 + radius * Math.sin(angle)}%`,
            }}
          >
            <div className={styles.chipUpright}>
              <Link
                href={href}
                aria-label={label}
                className="flex items-center gap-2 whitespace-nowrap rounded-full border border-zinc-200 bg-white p-2 text-[13px] font-semibold text-zinc-900 shadow-[0_10px_30px_-12px_rgba(220,38,38,0.45)] transition-colors hover:border-red-300 hover:text-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 md:py-1.5 md:pl-1.5 md:pr-3.5"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-50 text-red-600 ring-1 ring-red-100">
                  <Icon size={14} strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="hidden md:inline">{label}</span>
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function ServicesGlobe() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#eef2fb_0%,#fbf7f7_60%,#fff_100%)] px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="flex items-center gap-3 text-sm font-semibold text-red-600">
            <span aria-hidden="true" className="h-px w-6 bg-red-600" />
            What We Offer
          </p>
          <h2 className="mt-4 max-w-md text-3xl font-bold leading-tight text-zinc-900 sm:text-[40px]">
            Digital marketing for <span className="text-red-600">businesses worldwide</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-zinc-600 sm:text-base sm:leading-7">
            From SEO and paid ads to websites, online stores and hosting, one
            team handles everything your business needs to grow online, for
            clients in India, the UK, the US and the UAE.
          </p>
          <Link
            href="/contact-us/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-red-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-600/25 transition hover:-translate-y-0.5 hover:bg-red-700"
          >
            Get a Free Consultation <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="mx-auto w-full min-w-0 max-w-[560px]">
          <div className={`${styles.orbit} relative aspect-square w-full`}>
            {/* Orbit paths */}
            <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
              <circle cx="50" cy="50" r="26" fill="none" stroke="#fca5a5" strokeWidth="0.25" strokeDasharray="1 1.4" />
              <circle cx="50" cy="50" r="49" fill="none" stroke="#d4d4d8" strokeWidth="0.25" strokeDasharray="1 1.4" />
            </svg>

            <div className="absolute left-1/2 top-1/2 w-[40%] -translate-x-1/2 -translate-y-1/2">
              <Globe />
              <div
                aria-hidden="true"
                className="mx-auto mt-2 h-3 w-2/3 rounded-[50%] bg-zinc-900/15 blur-md"
              />
            </div>

            <nav aria-label="Our services">
              <Ring items={marketingServices} radius={26} duration="40s" />
              <Ring items={webServices} radius={49} duration="60s" reverse />
            </nav>
          </div>

          {/* Small screens show icons on the orbit, so list the names too. */}
          <ul className="mt-8 flex flex-wrap justify-center gap-2 md:hidden">
            {allServices.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-block rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:text-red-600"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
