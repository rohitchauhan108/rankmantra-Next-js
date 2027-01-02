"use client";

/* The Logo Design page's two large drawings. Both decorative, hidden from screen readers. */

import Image from "next/image";
import { Stage, onQuad, roundedPath } from "@/components/wordpress-development/shapes";
import motion from "@/components/ui/SectionMotion.module.css";
import { RmMark, ToolTile } from "./Logos";

const fill = "absolute inset-0 h-full w-full overflow-visible";

/* A logo being drawn on a tablet, with the design tools floating around it. */
export function LogoTablet() {
  const tile = `${motion.side} absolute rounded-[20px] shadow-[0_16px_30px_rgba(0,0,0,0.5)]`;
  return (
    <Stage width={720} height={480} className={`${motion.center} mx-auto [--s:0.48] min-[420px]:[--s:0.54] sm:[--s:0.92] lg:[--s:0.7] xl:[--s:1]`}>
      <div aria-hidden="true">
        <svg viewBox="0 0 720 480" fill="none" className={fill}>
          <defs>
            <filter id="logo-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="40" /></filter>
            <linearGradient id="logo-edge" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#57534e" /><stop offset="0.5" stopColor="#0c0a09" /><stop offset="1" stopColor="#44403c" /></linearGradient>
          </defs>
          <ellipse cx="250" cy="330" rx="270" ry="170" fill="#dc2626" opacity="0.5" filter="url(#logo-glow)" />
          <path d={roundedPath([[126, 80], [710, 62], [660, 466], [54, 442]], 34)} fill="#0c0a09" />
          <path d={roundedPath([[129, 70], [706, 52], [656, 454], [58, 430]], 34)} fill="#161110" stroke="url(#logo-edge)" strokeWidth="3" />
        </svg>
        <ToolTile tool="ai" className="absolute left-[4px] top-[330px] h-[62px] w-[62px] -rotate-6 rounded-[14px] text-[28px] opacity-30 blur-[2px]" />

        <div className="absolute left-0 top-0 rounded-[22px] p-4" style={onQuad(600, 410, [[132, 73], [703, 55], [654, 451], [61, 427]])}>
          <div className="flex h-full flex-col overflow-hidden rounded-[8px] bg-[#3f3d42]">
            <div className="flex h-7 shrink-0 items-center gap-3 bg-[#2b2a2e] px-4">{[30, 22, 26, 22, 30].map((w, i) => <span key={i} style={{ width: w }} className="h-1.5 rounded-full bg-white/25" />)}<span className="ml-auto h-3 w-12 rounded bg-white/15" /></div>
            <div className="flex min-h-0 flex-1">
              <div className="grid w-10 shrink-0 content-start justify-center gap-[11px] bg-[#333136] pt-3">{Array.from({ length: 14 }, (_, i) => <span key={i} className={`h-2.5 w-3.5 rounded-sm ${i === 2 ? "bg-red-500" : "bg-white/25"}`} />)}</div>
              <div className="min-w-0 flex-1 px-6 pb-7 pt-6">
                <div className="relative grid h-full place-items-center bg-white">
                  <svg viewBox="0 0 380 290" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" stroke="#93c5fd" strokeWidth="1" strokeOpacity="0.7"><path d="M73 0 V290 M307 0 V290 M0 98 H380 M0 192 H380 M190 0 V290 M0 145 H380" /><circle cx="190" cy="145" r="79" /></svg>
                  <span className="relative h-[86px] w-[223px]"><RmMark /></span>
                </div>
              </div>
              <div className="w-[118px] shrink-0 space-y-3 bg-[#333136] p-3">
                <div className="h-[62px] rounded bg-gradient-to-r from-red-500 via-emerald-500 to-fuchsia-600"><div className="h-full rounded bg-gradient-to-b from-white/25 to-black/70" /></div>
                <div className="grid grid-cols-6 gap-1">{["#dc2626", "#f97316", "#facc15", "#22c55e", "#0ea5e9", "#7c3aed", "#fff", "#d6d3d1", "#a8a29e", "#57534e", "#292524", "#000"].map((c) => <span key={c} style={{ background: c }} className="h-3 rounded-sm" />)}</div>
                {[80, 62, 74, 50, 70, 58].map((w, i) => <span key={i} style={{ width: w }} className="block h-1.5 rounded-full bg-white/20" />)}
              </div>
            </div>
          </div>
        </div>

        {/* Stylus */}
        <svg viewBox="0 0 720 480" fill="none" className={fill}>
          <g className={motion.pop}><path d="M452 236 L474 218 L480 232Z" fill="#57534e" /><path d="M474 218 L700 122 Q712 120 714 130 L480 232Z" fill="#f5f5f4" /><path d="M478 229 L712 127 L714 131 L480 233Z" fill="#a8a29e" /></g>
        </svg>

        <ToolTile tool="ai" className={`${tile} [--from:150px_60px] left-[150px] top-[20px] h-[92px] w-[92px] -rotate-2 text-[42px]`} />
        <ToolTile tool="canva" className={`${tile} [--from:-130px_70px] left-[446px] top-[14px] h-[96px] w-[96px] rotate-2 border-[5px] border-white text-[40px]`} />
        <ToolTile tool="ps" className={`${tile} [--from:-150px_0] left-[466px] top-[306px] h-[92px] w-[92px] border-2 border-[#31a8ff]/70 text-[42px]`} />
        <span className={`${tile} [--from:-200px_-40px] left-[592px] top-[344px] flex h-[116px] w-[120px] rotate-3 flex-col items-center justify-center bg-white`}>
          <ToolTile tool="looka" className="h-[56px] w-[90px]" /><b className="text-[22px] leading-none text-[#4c1d95]">Looka</b>
        </span>
      </div>
    </Stage>
  );
}

const needles = [[-92, -22], [-78, -52], [-52, -78], [-22, -94], [12, -96], [44, -84], [72, -60], [92, -28], [-60, -14], [-34, -50], [4, -60], [40, -44], [62, -12]];

/* A stone slab: its outline stacked downwards for the thick edge, then the lit top. */
const slab = (points) => {
  const d = roundedPath(points, 34);
  return (
    <>
      {[44, 36, 28, 20, 12, 4].map((y) => <path key={y} d={d} transform={`translate(0 ${y})`} fill="#5f5852" stroke="#5f5852" strokeWidth="8" />)}
      <path d={d} fill="url(#logo-stone)" />
    </>
  );
};

/* Business cards on stone slabs. Shapes run past the edges so the panel can crop them. */
export function BusinessCards() {
  /* The logo is red then grey, split 38.5% across. On the dark card the grey part is turned white. */
  const logo = (className) => <Image src="/images/logo.png" alt="" width={1027} height={183} className={`absolute inset-0 h-full w-full ${className}`} />;
  const card = (dark) => (
    <div className="grid h-full place-items-center">
      <span className="relative block h-[60px] w-[337px]">
        {dark ? <>{logo("[clip-path:inset(0_61.5%_0_0)]")}{logo("brightness-0 invert [clip-path:inset(0_0_0_38.5%)]")}</> : logo("")}
      </span>
    </div>
  );
  return (
    <Stage width={690} height={540} className="mx-auto [--s:0.5] min-[420px]:[--s:0.56] sm:[--s:0.9] lg:mx-0 lg:[--s:0.72] xl:[--s:1]">
      <div aria-hidden="true">
        <svg viewBox="0 0 690 540" fill="none" className={fill}>
          <defs>
            <linearGradient id="logo-stone" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a8a29e" /><stop offset="1" stopColor="#7c756f" /></linearGradient>
            <filter id="logo-shade" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="13" /></filter>
            <filter id="logo-plant" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2" /></filter>
          </defs>
          <g filter="url(#logo-plant)">
            <path d="M548 70 H690 L676 142 Q672 156 656 156 H582 Q566 156 562 142Z" fill="#f5f0ec" />
            {needles.map(([x, y], i) => <path key={i} d={`M612 74 Q${619 + x / 2 - 14} ${74 + y / 2 - 12} ${619 + x} ${74 + y} Q${619 + x / 2 + 14} ${74 + y / 2 + 8} 626 74Z`} fill={["#3f6b35", "#5b8c47", "#2f5529"][i % 3]} />)}
          </g>
          <path d="M20 400 L300 560 L760 560 V300Z" fill="#450a0a" opacity="0.3" filter="url(#logo-shade)" />
          {slab([[130, 404], [560, 284], [960, 464], [470, 640]])}
          <path d={roundedPath([[8, 340], [30, 338], [316, 492], [304, 516], [10, 366]], 7)} fill="#b91c1c" />
          <path d="M22 346 L306 498" stroke="#f87171" strokeWidth="4" strokeLinecap="round" />
          {slab([[2, 256], [430, 126], [790, 316], [282, 410]])}
          <path d="M473 196 L528 136 L780 244 V440 L640 400Z" fill="#dc2626" /><path d="M473 196 L528 136 L780 244 V262Z" fill="#b91c1c" />
          <path d="M70 168 L380 74 L500 244 L190 362Z M290 326 L586 222 L720 392 L420 522Z" fill="#1c0f0a" opacity="0.55" filter="url(#logo-shade)" />
          <path d="M53 149 L368 54 L484 223 L175 345Z" fill="#000" />
          <path d="M271 307 L572 204 L705 373 L403 506Z" fill="#a8a29e" />
        </svg>
        <div className="absolute left-0 top-0 bg-gradient-to-br from-[#292524] to-[#0c0a09]" style={onQuad(430, 260, [[53, 144], [368, 49], [484, 218], [175, 339]])}>{card(true)}</div>
        <div className="absolute left-0 top-0 bg-gradient-to-br from-white to-[#ece9e7]" style={onQuad(430, 260, [[271, 301], [572, 198], [705, 367], [403, 499]])}>{card(false)}</div>
      </div>
    </Stage>
  );
}
