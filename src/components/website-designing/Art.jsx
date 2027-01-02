"use client";

/* The Website Designing page's drawings. All decorative, hidden from screen readers. */

import { MousePointer2, Settings } from "lucide-react";
import { Mountain } from "@/components/website-redesign/Art";
import { DeskLaptop } from "@/components/wix-development/Art";
import { Stage, onQuad, roundedPath } from "@/components/wordpress-development/shapes";
import motion from "@/components/ui/SectionMotion.module.css";

const fill = "absolute inset-0 h-full w-full overflow-visible";

const Bars = ({ widths, className = "bg-gray-300" }) => widths.map((w, i) => <span key={i} style={{ width: w }} className={`block h-1.5 rounded-full ${className}`} />);

const FigmaLogo = ({ className }) => (
  <svg viewBox="0 0 40 60" className={className}>
    <path d="M10 0 H20 V20 H10 A10 10 0 0 1 10 0Z" fill="#f24e1e" /><path d="M20 0 H30 A10 10 0 0 1 30 20 H20Z" fill="#ff7262" />
    <path d="M10 20 H20 V40 H10 A10 10 0 0 1 10 20Z" fill="#a259ff" /><circle cx="30" cy="30" r="10" fill="#1abcfe" />
    <path d="M10 40 H20 V50 A10 10 0 1 1 10 40Z" fill="#0acf83" />
  </svg>
);

/* ---------- Hero: a page being designed in Figma ---------- */

export function FigmaLaptop() {
  const handle = "absolute h-2.5 w-2.5 border-2 border-[#3b82f6] bg-white";
  return (
    <Stage width={720} height={480} className={`${motion.center} mx-auto [--s:0.48] min-[420px]:[--s:0.54] sm:[--s:0.92] lg:[--s:0.7] xl:[--s:1]`}>
      <div aria-hidden="true">
        <svg viewBox="0 0 720 480" fill="none" className={fill}>
          <defs>
            <linearGradient id="design-deck" x1="0" y1="0" x2="1" y2="0.2"><stop stopColor="#a8a29e" /><stop offset="0.5" stopColor="#f5f5f4" /><stop offset="1" stopColor="#a8a29e" /></linearGradient>
            <filter id="design-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="36" /></filter>
            <filter id="design-ring" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7" /></filter>
          </defs>
          <ellipse cx="400" cy="270" rx="280" ry="180" fill="#dc2626" opacity="0.4" filter="url(#design-glow)" />
          <path className={motion.side} style={{ "--from": "120px 0" }} d="M96 440 C130 370 60 250 110 150 C150 70 260 44 400 56" stroke="#ef4444" strokeWidth="9" filter="url(#design-ring)" />
          <path className={motion.side} style={{ "--from": "120px 0" }} d="M96 440 C130 370 60 250 110 150 C150 70 260 44 400 56" stroke="#f87171" strokeWidth="2" strokeOpacity="0.9" />
          <path d={roundedPath([[140, 424], [652, 424], [700, 462], [20, 466]], 10)} fill="#57534e" />
          <path d={roundedPath([[140, 415], [652, 415], [700, 452], [20, 456]], 10)} fill="url(#design-deck)" />
          <path d="M160 420 H634 L656 438 H112Z" fill="#292524" opacity="0.85" />
          <path d="M300 442 H468 L476 451 H290Z" fill="#a8a29e" opacity="0.8" />
          <path d={roundedPath([[172, 74], [692, 62], [652, 418], [140, 418]], 22)} fill="#1c1917" stroke="#a8a29e" strokeWidth="2" />
        </svg>

        <div className="absolute left-0 top-0 rounded-[18px] bg-[#0c0a09] p-3" style={onQuad(560, 380, [[176, 78], [687, 67], [648, 412], [145, 412]])}>
          <div className="flex h-full flex-col overflow-hidden rounded-[8px] bg-[#e7e5e4]">
            <div className="flex h-9 shrink-0 items-center gap-2 bg-[#1f1f23] px-4 text-[14px] font-bold text-white"><FigmaLogo className="h-4" /> Figma <span className="ml-auto flex gap-2"><Bars widths={[30, 18]} className="bg-white/30" /></span></div>
            <div className="flex min-h-0 flex-1">
              <div className="w-10 shrink-0 space-y-4 bg-[#2a2a30] px-3 pt-4">{[0, 1, 2, 3, 4, 5, 6].map((i) => <span key={i} className={`block h-3.5 w-3.5 rounded-sm ${i === 1 ? "bg-[#3b82f6]" : "bg-white/30"}`} />)}</div>
              <div className="min-w-0 flex-1 px-5 pt-6">
                <div className="relative flex h-[188px] bg-[#111827] shadow-[0_8px_20px_rgba(0,0,0,0.25)]">
                  <div className="flex w-[52%] flex-col justify-center pl-5">
                    <span className="whitespace-nowrap text-[19px] font-bold leading-[1.2] text-white">Modern<br />Website Design</span>
                    <span className="mt-4 w-fit rounded bg-red-600 px-4 py-2 text-[11px] font-bold leading-none text-white">Get Started</span>
                  </div>
                  <div className="relative min-w-0 flex-1 outline outline-2 outline-[#3b82f6]">
                    <div className="absolute inset-0 overflow-hidden"><Mountain id="design-hero" tone="dusk" /></div>
                    {["-left-1.5 -top-1.5", "-right-1.5 -top-1.5", "-bottom-1.5 -left-1.5", "-bottom-1.5 -right-1.5"].map((c) => <span key={c} className={`${handle} ${c}`} />)}
                  </div>
                </div>
                <div className="mt-5 flex gap-2.5">{["#dc2626", "#f97316", "#111827", "#3b82f6", "#a78bfa"].map((c) => <span key={c} style={{ background: c }} className="h-9 flex-1 rounded" />)}</div>
                <div className="mt-4 flex gap-4"><Bars widths={[120, 80, 50]} className="bg-gray-400/60" /></div>
              </div>
              <div className="w-[112px] shrink-0 space-y-4 bg-white px-3.5 pt-4">
                <b className="block text-[13px] leading-none text-gray-900">Layers</b>
                {[54, 40, 62, 46, 58, 36].map((w, i) => <span key={i} className={`flex items-center gap-2 rounded ${i === 1 ? "bg-blue-100 py-1" : ""}`}><span className="h-3 w-3 rounded-sm border-2 border-gray-400" /><Bars widths={[w]} /></span>)}
              </div>
            </div>
          </div>
        </div>

        <MousePointer2 size={34} className={`${motion.pop} absolute left-[530px] top-[290px] fill-[#111827] text-white`} />
        <span style={{ "--from": "-170px 60px" }} className={`${motion.side} absolute left-[548px] top-[-8px] grid h-[118px] w-[118px] rotate-3 place-items-center rounded-[28px] bg-white shadow-[0_6px_0_#d6d3d1,0_20px_34px_rgba(0,0,0,0.45)]`}><FigmaLogo className="h-[78px]" /></span>
      </div>
    </Stage>
  );
}

/* ---------- Service pictures, each filling a 540 × 312 box ---------- */

const Envelope = ({ className }) => <svg viewBox="0 0 60 40" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" className={className}><rect x="2" y="2" width="56" height="36" rx="3" /><path d="M2 4 L30 24 L58 4 M2 36 L22 18 M58 36 L38 18" /></svg>;

const UxScreen = () => (
  <div className="flex h-full gap-5 bg-gradient-to-br from-[#1a1330] to-[#2b1a55] p-6">
    <div className="flex flex-1 flex-col">
      <span className="text-[52px] font-bold leading-none text-white">UI/UX</span>
      <span className="mt-4 space-y-2"><Bars widths={[150, 110]} className="bg-white/30" /></span>
      <span className="mt-auto flex gap-3 text-[#a78bfa]">{[0, 1].map((i) => <span key={i} className="grid h-[78px] flex-1 place-items-center rounded-lg border-2 border-[#a78bfa]/50"><Envelope className="w-12" /></span>)}</span>
    </div>
    <div className="flex w-[130px] flex-col gap-4">
      <span className="grid flex-1 place-items-center rounded-lg bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] text-white"><Envelope className="w-20" /></span>
      <span className="flex flex-1 flex-col justify-center gap-2.5 rounded-lg bg-[#c4b5fd] px-4"><Bars widths={[90, 70, 84]} className="bg-[#5b21b6]/50" /></span>
    </div>
  </div>
);

const UiScreen = () => (
  <div className="grid h-full grid-cols-2 gap-4 bg-[#f5f3ff] p-5">
    <span className="grid place-items-center rounded-lg bg-[#ddd6fe]"><svg viewBox="0 0 100 60" className="w-[110px]"><path d="M4 56 L34 14 L54 40 L66 26 L96 56Z" fill="#8b5cf6" /><circle cx="74" cy="12" r="7" fill="#a78bfa" /></svg></span>
    <span className="grid place-items-center rounded-lg border-2 border-[#c4b5fd] bg-white text-[#8b5cf6]"><Envelope className="w-[104px]" /></span>
    <span className="flex flex-col justify-center gap-3 rounded-lg border-2 border-[#ddd6fe] bg-white px-5"><Bars widths={[130, 96, 118]} className="bg-[#c4b5fd]" /><span className="h-6 w-20 rounded bg-[#7c3aed]" /></span>
    <span className="grid grid-cols-3 items-center gap-2.5">{["#f87171", "#fb923c", "#8b5cf6"].map((c) => <span key={c} className="space-y-2"><span style={{ background: c }} className="block h-12 rounded-md" /><Bars widths={["80%"]} className="bg-[#c4b5fd]" /></span>)}</span>
  </div>
);

const AnalyticsScreen = () => (
  <div className="flex h-full flex-col bg-white">
    <div className="flex h-9 shrink-0 items-center gap-3 bg-[#1e293b] px-5"><Bars widths={[60]} className="bg-white/60" /><span className="ml-auto flex gap-2"><Bars widths={[24, 24]} className="bg-white/30" /></span></div>
    <div className="grid flex-1 grid-cols-[1.5fr_1fr] gap-x-6 gap-y-3 px-5 py-4">
      <span><b className="text-[14px] leading-none text-gray-900">Visitors</b><svg viewBox="0 0 220 90" fill="none" className="mt-1 w-full"><path d="M0 20 H220 M0 52 H220 M0 84 H220" stroke="#e5e7eb" strokeWidth="1.5" /><path d="M4 74 L40 52 L70 62 L104 34 L140 46 L176 20 L214 8" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><path d="M4 82 L40 72 L70 76 L104 58 L140 64 L176 48 L214 40" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
      <svg viewBox="0 0 100 100" fill="none" strokeWidth="17" className="mx-auto h-[104px]"><circle cx="50" cy="50" r="36" stroke="#3b82f6" /><path d="M50 14 A36 36 0 0 1 82 66" stroke="#1e3a8a" /><path d="M82 66 A36 36 0 0 1 40 85" stroke="#a78bfa" /></svg>
      <span className="space-y-3 pt-2"><Bars widths={["85%", "60%", "74%", "46%"]} className="bg-blue-200" /></span>
      <span className="flex items-end gap-2">{[34, 52, 42, 70, 84].map((h, i) => <span key={h} style={{ height: h * 0.85 }} className={`flex-1 rounded-t ${i % 2 ? "bg-[#6366f1]" : "bg-[#3b82f6]"}`} />)}</span>
    </div>
  </div>
);

const MaintenanceScreen = () => (
  <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-white to-[#ecfdf5]">
    <Settings size={118} strokeWidth={2} className="text-[#0f766e]" />
    <b className="mt-4 text-[23px] leading-none text-gray-900">Website Maintenance</b>
    <span className="mt-4 h-4 w-[240px] rounded-full bg-[#99f6e4]"><span className="block h-full w-[68%] rounded-full bg-[#0f766e]" /></span>
  </div>
);

/* Lid corners and base outline of each laptop, as DeskLaptop takes them. */
const views = {
  ux: { lid: [[48, 26], [404, 12], [458, 244], [104, 274]], base: [[104, 268], [458, 240], [560, 268], [330, 318]], plant: 494, Screen: UxScreen },
  ui: { lid: [[132, 8], [506, 24], [470, 276], [82, 246]], base: [[82, 242], [470, 272], [424, 318], [-20, 290]], plant: 40, Screen: UiScreen },
  analytics: { lid: [[150, 18], [498, 18], [474, 256], [118, 256]], base: [[118, 252], [474, 252], [520, 296], [50, 296]], plant: 46, Screen: AnalyticsScreen },
  maintenance: { lid: [[120, 18], [468, 18], [490, 256], [140, 256]], base: [[140, 252], [490, 252], [556, 296], [92, 296]], plant: 50, Screen: MaintenanceScreen },
};

/* Right-angled circuit traces, mirrored to both sides of the shield. */
const traces = ["M0 40 H70 L96 66 H170", "M0 92 H46 L66 112 H178", "M0 150 H174", "M0 204 H60 L84 180 H176", "M0 262 H100 L150 212 H186", "M60 0 V24 L112 76", "M140 0 V40 L176 76", "M120 312 V276 L196 236"];
const nodes = [[170, 66], [178, 112], [174, 150], [176, 180], [186, 212], [112, 76], [176, 76], [60, 24], [46, 92], [60, 204]];

const ShieldScene = () => (
  <svg viewBox="0 0 540 312" fill="none" className="absolute inset-0 h-full w-full">
    <defs>
      <radialGradient id="design-safe"><stop stopColor="#7f1d1d" /><stop offset="0.45" stopColor="#1c1f33" /><stop offset="1" stopColor="#071521" /></radialGradient>
      <linearGradient id="design-shield" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#991b1b" /><stop offset="1" stopColor="#3b0a0a" /></linearGradient>
      <filter id="design-neon" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9" /></filter>
    </defs>
    <rect width="540" height="312" fill="url(#design-safe)" />
    {["", "translate(540 0) scale(-1 1)"].map((t) => (
      <g key={t} transform={t || undefined} stroke="#22d3ee" strokeWidth="2">
        {traces.map((d, i) => <path key={d} d={d} opacity={i % 3 ? 0.35 : 0.7} />)}
        {nodes.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#071521" opacity="0.9" />)}
      </g>
    ))}
    {["#ef4444", null].map((glow) => (
      <path key={glow} d="M270 42 C296 62 326 70 356 70 V146 C356 204 318 244 270 268 C222 244 184 204 184 146 V70 C214 70 244 62 270 42Z" fill={glow ? "none" : "url(#design-shield)"} stroke={glow ?? "#fca5a5"} strokeWidth={glow ? 18 : 5} filter={glow ? "url(#design-neon)" : undefined} />
    ))}
    <path d="M248 146 V126 C248 96 292 96 292 126 V146" stroke="#fecaca" strokeWidth="10" />
    <rect x="232" y="142" width="76" height="62" rx="10" fill="#fecaca" /><circle cx="270" cy="168" r="8" fill="#7f1d1d" /><path d="M270 170 V188" stroke="#7f1d1d" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/* A rounded picture with a red shape showing behind its outer corner. */
export function ServicePicture({ scene, flip }) {
  return (
    <Stage width={540} height={312} className="mx-auto [--s:0.6] min-[420px]:[--s:0.68] sm:[--s:1] lg:[--s:0.8] xl:[--s:1]">
      <div aria-hidden="true">
        <svg viewBox="0 0 540 312" className={`${fill} ${flip ? "-scale-x-100" : ""}`}>
          <defs><linearGradient id={`design-back-${scene}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fecaca" /><stop offset="1" stopColor="#ef4444" /></linearGradient></defs>
          <path d={roundedPath([[-30, 62], [420, 40], [420, 326], [26, 326]], 54)} fill={`url(#design-back-${scene})`} />
        </svg>
        <div className="absolute inset-0 overflow-hidden rounded-[44px] bg-[#cdb8ac] shadow-[0_18px_32px_-8px_rgba(69,10,10,0.3)]">
          {views[scene] ? <DeskLaptop scene={`design-${scene}`} view={views[scene]} /> : <ShieldScene />}
        </div>
      </div>
    </Stage>
  );
}
