"use client";

import { useEffect, useRef, useState } from "react";

/*
  Loader sequence
  1. "loading"  – particles gather into a rotating ring, counter runs to 100%.
  2. "collapse" – the ring spins up and is sucked into the centre; the text fades.
  3. "reveal"   – the screen turns white and the real RankMantra logo pops in.
  4. "fly"      – the logo flies up into the header's logo spot, the overlay fades.
  5. "done"     – the loader is removed and the header logo is shown again.
*/

const LOGO_RATIO = 183 / 1027; // height / width of /images/logo.png
const COLLAPSE_MS = 750;
const REVEAL_MS = 850;
const FLY_MS = 950;

export default function RankMantraLoader({ onComplete }) {
  const canvasRef = useRef(null);
  const completeRef = useRef(onComplete);
  const stageRef = useRef("loading");
  const collapseStartRef = useRef(0);

  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState("loading");
  const [logoBox, setLogoBox] = useState(null); // start position of the flying logo
  const [flyTo, setFlyTo] = useState(null); // transform to the header logo

  useEffect(() => {
    completeRef.current = onComplete;
  }, [onComplete]);

  const go = (next) => {
    stageRef.current = next;
    setStage(next);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let particles = [];
    let width = 0;
    let height = 0;
    let startTime = null;
    let animationFrame;
    const timers = [];

    const duration = reduceMotion ? 1200 : 3500;
    const centerY = () => height / 2 - 15;

    const navLogo = () => document.getElementById("site-logo");

    // Header logo stays hidden until the flying logo lands on it.
    const hideNavLogo = (hidden) => {
      const el = navLogo();
      if (el) el.style.visibility = hidden ? "hidden" : "";
    };
    hideNavLogo(true);

    const createParticles = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = [];
      const isMobile = width < 640;
      const radius = isMobile
        ? Math.min(width * 0.39, height * 0.18, 180)
        : Math.min(width * 0.16, height * 0.22, 180);
      const particleCount = isMobile ? 1100 : 1400;

      for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 10;
        const targetRadius = radius + (Math.random() - 0.5) * 50;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          angle,
          radius: targetRadius,
          size: isMobile ? Math.random() * 1.2 + 0.4 : Math.random() * 1.5 + 0.5,
          color: Math.random() > 0.08 ? "#dc2626" : "#ffffff",
          phase: Math.random() * Math.PI * 2,
        });
      }

      const ambientCount = isMobile ? 70 : 180;
      for (let i = 0; i < ambientCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 1.2 + 0.3,
          color: "#dc2626",
          phase: Math.random() * Math.PI * 2,
          ambient: true,
        });
      }
    };

    // Where the logo first appears (centre of the screen) and the move to the header.
    const startFinale = () => {
      const w = Math.min(380, window.innerWidth * 0.72);
      const h = w * LOGO_RATIO;
      const box = {
        left: (window.innerWidth - w) / 2,
        top: (window.innerHeight - h) / 2 - 15,
        width: w,
        height: h,
      };
      setLogoBox(box);
      go("reveal");

      timers.push(
        setTimeout(() => {
          const target = navLogo()?.getBoundingClientRect();
          if (target && target.width) {
            setFlyTo({
              x: target.left - box.left,
              y: target.top - box.top,
              scale: target.width / box.width,
            });
          }
          go("fly");

          timers.push(
            setTimeout(() => {
              hideNavLogo(false);
              go("done");
              completeRef.current?.();
            }, FLY_MS + 50)
          );
        }, REVEAL_MS)
      );
    };

    const animate = (time) => {
      if (!startTime) startTime = time;
      const elapsed = time - startTime;
      const currentProgress = Math.min(Math.floor((elapsed / duration) * 100), 100);
      setProgress((prev) => (prev === currentProgress ? prev : currentProgress));

      const reveal = Math.min(elapsed / 1600, 1);
      const easeIn = 1 - Math.pow(1 - reveal, 3);

      // Collapse progress (0 → 1) once loading has finished.
      let c = 0;
      if (stageRef.current !== "loading") {
        c = Math.min((time - collapseStartRef.current) / COLLAPSE_MS, 1);
      }
      const suck = c * c * c; // accelerate into the centre
      const rotation = elapsed * 0.0005 + suck * 4; // and spin up while collapsing

      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = centerY();

      particles.forEach((p) => {
        let x;
        let y;
        if (p.ambient) {
          x = p.x + Math.sin(time * 0.0005 + p.phase) * 15;
          y = p.y + Math.cos(time * 0.0005 + p.phase) * 15;
        } else {
          const angle = p.angle + rotation + Math.sin(time * 0.0005) * 0.015;
          const r = p.radius * (1 - suck);
          const tx = cx + Math.cos(angle) * r;
          const ty = cy + Math.sin(angle) * r;
          x = p.x + (tx - p.x) * easeIn + Math.cos(time * 0.001 + p.phase) * 1.5 * (1 - suck);
          y = p.y + (ty - p.y) * easeIn + Math.sin(time * 0.001 + p.phase) * 1.5 * (1 - suck);
        }

        const base = p.ambient ? 0.35 : 0.6 + Math.sin(time * 0.002 + p.phase) * 0.3;
        ctx.globalAlpha = base * (1 - c * 0.85);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // A bright flash at the centre as the ring implodes.
      if (c > 0.6) {
        const f = (c - 0.6) / 0.4;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 160 * f + 1);
        g.addColorStop(0, `rgba(255,255,255,${0.9 * f})`);
        g.addColorStop(0.4, `rgba(239,68,68,${0.5 * f})`);
        g.addColorStop(1, "rgba(239,68,68,0)");
        ctx.globalAlpha = 1;
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }
      ctx.globalAlpha = 1;

      if (currentProgress >= 100 && stageRef.current === "loading") {
        collapseStartRef.current = time;
        go("collapse");
        timers.push(setTimeout(startFinale, reduceMotion ? 0 : COLLAPSE_MS));
      }

      if (stageRef.current === "loading" || stageRef.current === "collapse") {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    createParticles();
    window.addEventListener("resize", createParticles);
    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
      timers.forEach(clearTimeout);
      window.removeEventListener("resize", createParticles);
      hideNavLogo(false);
    };
  }, []);

  if (stage === "done") return null;

  const loading = stage === "loading";
  const whiteScreen = stage === "reveal" || stage === "fly";
  const flying = stage === "fly";

  return (
    <div
      aria-hidden={!loading}
      className={`fixed inset-0 z-[99999] overflow-hidden ${flying ? "pointer-events-none" : ""}`}
    >
      {/* Black backdrop with red glow, crossfades to white for the logo reveal */}
      <div
        className={`absolute inset-0 bg-black transition-opacity duration-500 ${whiteScreen ? "opacity-0" : "opacity-100"}`}
        style={{ backgroundImage: "radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.30), transparent 60%)" }}
      />
      <div
        className={`absolute inset-0 bg-white transition-opacity ${
          flying ? "duration-[900ms] opacity-0" : whiteScreen ? "duration-500 opacity-100" : "duration-500 opacity-0"
        }`}
      />

      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full pointer-events-none transition-opacity duration-300 ${whiteScreen ? "opacity-0" : "opacity-100"}`}
      />

      {/* Centre brand text (fades and shrinks as the ring collapses) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-4">
        <div
          className={`w-full max-w-full text-center transition-all ${
            loading
              ? progress > 15
                ? "duration-1000 opacity-100 scale-100"
                : "duration-1000 opacity-0 scale-90"
              : "duration-500 opacity-0 scale-50 blur-sm"
          }`}
        >
          <p className="whitespace-nowrap text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
            Rank<span className="text-red-600">Mantra</span>
          </p>
          <p className="mt-3 text-[8px] sm:text-[10px] md:text-[11px] tracking-[3px] sm:tracking-[5px] font-semibold uppercase text-white/50 leading-relaxed">
            Digital Marketing
            <br />
            Agency
          </p>
        </div>
      </div>

      {/* The real logo: pops in at the centre, then flies into the header */}
      {logoBox && (
        <div
          className="absolute"
          style={{
            left: logoBox.left,
            top: logoBox.top,
            width: logoBox.width,
            height: logoBox.height,
            transformOrigin: "0 0",
            transform:
              flying && flyTo
                ? `translate(${flyTo.x}px, ${flyTo.y}px) scale(${flyTo.scale})`
                : "translate(0, 0) scale(1)",
            transition: flying ? `transform ${FLY_MS}ms cubic-bezier(0.7, 0, 0.2, 1)` : "none",
          }}
        >
          <div className={stage === "reveal" ? "animate-[logoPop_0.7s_cubic-bezier(0.34,1.56,0.64,1)_both]" : ""}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo.png" alt="" width={1027} height={183} className="block h-auto w-full" />
          </div>
        </div>
      )}

      {/* Loading percentage */}
      <div
        className={`absolute bottom-6 right-6 sm:bottom-8 sm:right-8 text-[10px] sm:text-xs font-bold tracking-[3px] tabular-nums transition-opacity duration-300 ${
          loading ? "text-white/60 opacity-100" : "opacity-0"
        }`}
      >
        {String(progress).padStart(3, "0")} %
      </div>
    </div>
  );
}
