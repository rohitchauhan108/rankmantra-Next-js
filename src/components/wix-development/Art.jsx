"use client";

/* The Wix page's drawn laptops. All decorative, hidden from screen readers. */

import { CalendarDays, CreditCard, Mail, ShoppingBag } from "lucide-react";
import { SiWix } from "react-icons/si";
import { Mountain } from "@/components/website-redesign/Art";
import { Stage, onQuad, roundedPath } from "@/components/wordpress-development/shapes";
import motion from "@/components/ui/SectionMotion.module.css";

const fill = "absolute inset-0 h-full w-full overflow-visible";

const Bars = ({ widths, className = "bg-gray-300" }) => widths.map((w, i) => <span key={i} style={{ width: w }} className={`block h-1.5 rounded-full ${className}`} />);

/* The Wix editor on a laptop, with the Wix tile on its corner. */
export function WixLaptop() {
  return (
    <Stage width={720} height={480} className={`${motion.center} mx-auto [--s:0.48] min-[420px]:[--s:0.54] sm:[--s:0.92] lg:[--s:0.7] xl:[--s:1]`}>
      <div aria-hidden="true">
        <svg viewBox="0 0 720 480" fill="none" className={fill}>
          <defs>
            <linearGradient id="wix-deck" x1="0" y1="0" x2="1" y2="0.2"><stop stopColor="#a8a29e" /><stop offset="0.5" stopColor="#f5f5f4" /><stop offset="1" stopColor="#a8a29e" /></linearGradient>
            <filter id="wix-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="36" /></filter>
            <filter id="wix-ring" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7" /></filter>
          </defs>
          <ellipse cx="400" cy="270" rx="280" ry="180" fill="#dc2626" opacity="0.35" filter="url(#wix-glow)" />
          <path className={motion.side} style={{ "--from": "120px 0" }} d="M160 400 C70 300 90 130 220 76 C290 48 380 50 440 84" stroke="#ef4444" strokeWidth="9" filter="url(#wix-ring)" />
          <path className={motion.side} style={{ "--from": "120px 0" }} d="M160 400 C70 300 90 130 220 76 C290 48 380 50 440 84" stroke="#f87171" strokeWidth="1.5" strokeOpacity="0.8" />
          <path d={roundedPath([[161, 420], [646, 446], [516, 478], [0, 450]], 10)} fill="#57534e" />
          <path d={roundedPath([[161, 412], [646, 438], [516, 469], [0, 440]], 10)} fill="url(#wix-deck)" />
          <path d="M176 419 L612 441 L562 453 L112 428Z" fill="#292524" opacity="0.85" />
          <path d="M206 441 L330 448 L364 444 L248 437Z" fill="#a8a29e" opacity="0.8" />
          <path d={roundedPath([[198, 94], [680, 70], [642, 440], [157, 420]], 22)} fill="#1c1917" stroke="#a8a29e" strokeWidth="2" />
        </svg>

        <div className="absolute left-0 top-0 rounded-[18px] bg-[#0c0a09] p-3" style={onQuad(520, 380, [[202, 98], [675, 75], [638, 435], [162, 416]])}>
          <div className="flex h-full flex-col overflow-hidden rounded-[8px] bg-white">
            <div className="flex h-6 shrink-0 items-center gap-3 bg-[#1f2937] px-4"><Bars widths={[34, 20, 20]} className="bg-white/40" /><span className="ml-auto flex gap-2"><Bars widths={[24, 24]} className="bg-white/40" /></span></div>
            <div className="flex flex-1">
              <div className="w-[62px] shrink-0 border-r border-gray-200">
                <span className="grid h-10 place-items-center bg-[#1f2937] text-white"><SiWix size={34} /></span>
                <div className="space-y-5 px-3.5 pt-6">{[30, 22, 34, 24, 30].map((w, i) => <Bars key={i} widths={[w]} />)}</div>
              </div>
              <div className="flex-1">
                <div className="flex h-10 items-center gap-3 border-b border-gray-200 px-5"><Bars widths={[64, 30]} /><span className="ml-auto h-4 w-12 rounded-full bg-gray-200" /></div>
                <div className="mx-5 mt-4 flex h-[204px] overflow-hidden rounded-sm shadow-[0_6px_18px_rgba(0,0,0,0.2)]">
                  <div className="flex w-[196px] shrink-0 flex-col justify-center bg-gradient-to-br from-[#1f2937] to-[#111827] pl-5">
                    <span className="text-[24px] font-bold leading-[1.15] text-white">Build<br />Your Brand<br />with Wix</span>
                    <span className="mt-4 w-fit rounded bg-red-600 px-4 py-1.5 text-[10px] font-bold leading-none text-white">Get Started</span>
                  </div>
                  <div className="min-w-0 flex-1"><Mountain id="wix-hero" tone="dusk" /></div>
                </div>
                <div className="mt-4 flex justify-end gap-6 px-6"><Bars widths={[42, 30, 42]} /></div>
              </div>
            </div>
          </div>
        </div>

        <span style={{ "--from": "-170px 40px" }} className={`${motion.side} absolute left-[546px] top-[18px] grid h-[118px] w-[118px] rotate-2 place-items-center rounded-[26px] bg-white text-black shadow-[0_6px_0_#d6d3d1,0_20px_34px_rgba(0,0,0,0.45)]`}><SiWix size={82} /></span>
        <svg viewBox="0 0 720 480" fill="none" className={fill} stroke="#fbbf24" strokeWidth="5" strokeLinecap="round">
          <path className={motion.pop} d="M680 30 L674 10 M692 42 L710 24 M696 60 L718 58" />
        </svg>
      </div>
    </Stage>
  );
}

function AppMarket() {
  const apps = [[CalendarDays, "from-blue-500 to-indigo-700"], [ShoppingBag, "from-emerald-400 to-emerald-700"], [CreditCard, "from-sky-500 to-violet-600"], [Mail, "from-fuchsia-500 to-pink-600"]];
  return (
    <div className="flex h-full flex-col bg-gradient-to-br from-white to-[#eef2f7]">
      <div className="flex h-9 items-center gap-4 border-b border-gray-200 px-5"><SiWix size={34} className="text-gray-900" /><Bars widths={[40]} /><span className="ml-auto flex gap-2"><Bars widths={[26, 12, 12]} /></span></div>
      <div className="flex flex-1">
        <div className="w-14 space-y-5 border-r border-gray-200 pl-5 pt-6"><Bars widths={[18]} className="bg-blue-400" /><Bars widths={[18, 18, 18]} /></div>
        <div className="flex-1 px-5 pt-6">
          <span className="text-[25px] font-bold leading-none text-gray-900">App Market</span>
          <div className="mt-7 grid grid-cols-4 gap-3">
            {apps.map(([Icon, tone]) => <span key={tone}><span className={`grid h-[70px] place-items-center rounded-lg bg-gradient-to-b text-white ${tone}`}><Icon size={34} /></span><span className="mt-2.5 block space-y-1.5"><Bars widths={[48, 32]} /></span></span>)}
          </div>
        </div>
      </div>
    </div>
  );
}

function Growth() {
  return (
    <div className="flex h-full flex-col bg-gradient-to-br from-white to-[#eef4f7]">
      <div className="flex h-8 items-center gap-4 border-b border-gray-200 px-5"><SiWix size={30} className="text-gray-900" /><Bars widths={[44]} /><span className="ml-auto flex gap-2"><Bars widths={[40, 20]} /></span></div>
      <div className="flex flex-1">
        <div className="w-12 space-y-5 border-r border-gray-200 pl-4 pt-5"><Bars widths={[16, 16, 16]} /></div>
        <div className="flex-1 px-5 pt-4">
          <span className="text-[19px] font-bold leading-none text-gray-900">Organic traffic</span>
          <svg viewBox="0 0 300 130" fill="none" className="mt-2 w-full">
            <path d="M0 30 H300 M0 62 H300 M0 94 H300 M0 126 H300" stroke="#e5e7eb" strokeWidth="1.5" />
            <path d="M4 112 L30 100 L50 106 L78 84 L98 90 L122 70 L146 78 L172 56 L194 62 L222 40 L244 46 L286 10 V126 H4Z" fill="#22c55e" opacity="0.18" />
            <path d="M4 112 L30 100 L50 106 L78 84 L98 90 L122 70 L146 78 L172 56 L194 62 L222 40 L244 46 L286 10 M268 10 H287 V29" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="mt-3 flex gap-8">{[0, 1, 2].map((i) => <span key={i} className="space-y-1.5"><Bars widths={[52, 34]} /></span>)}</div>
        </div>
      </div>
    </div>
  );
}

function Launch() {
  return (
    <svg viewBox="0 0 400 290" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id="wix-sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#0b2a6b" /><stop offset="1" stopColor="#3b82f6" /></linearGradient>
        <linearGradient id="wix-flame" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fde68a" /><stop offset="0.5" stopColor="#f97316" /><stop offset="1" stopColor="#f97316" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width="400" height="290" fill="url(#wix-sky)" />
      <path d="M190 150 H226 L218 250 H198Z" fill="url(#wix-flame)" />
      <g transform="rotate(4 208 110)">
        <path d="M184 118 L162 148 L166 162 L188 148Z M232 118 L254 148 L250 162 L228 148Z" fill="#dc2626" />
        <path d="M208 40 C238 70 240 116 228 154 H188 C176 116 178 70 208 40Z" fill="#f8fafc" />
        <path d="M208 40 C221 53 229 69 232 86 H184 C187 69 195 53 208 40Z" fill="#dc2626" />
        <circle cx="208" cy="106" r="12" fill="#60a5fa" stroke="#94a3b8" strokeWidth="5" />
      </g>
      <g fill="#dbeafe"><circle cx="60" cy="256" r="40" /><circle cx="120" cy="232" r="42" /><circle cx="292" cy="230" r="44" /><circle cx="352" cy="252" r="42" /></g>
      <g fill="#fff"><circle cx="24" cy="282" r="38" /><circle cx="90" cy="268" r="38" /><circle cx="158" cy="254" r="40" /><circle cx="208" cy="268" r="36" /><circle cx="256" cy="254" r="40" /><circle cx="322" cy="270" r="38" /><circle cx="384" cy="282" r="38" /><rect y="270" width="400" height="30" /></g>
    </svg>
  );
}

/* Corners of each laptop's lid and the outline of its base, in the 540 × 312 picture. */
const scenes = {
  apps: { lid: [[40, 14], [444, 5], [512, 262], [98, 298]], base: [[98, 292], [512, 258], [580, 278], [580, 340], [104, 340]], plant: 20, Screen: AppMarket },
  growth: { lid: [[62, 12], [400, 22], [452, 234], [112, 264]], base: [[112, 258], [452, 230], [556, 254], [330, 306]], plant: 480, Screen: Growth },
  launch: { lid: [[168, 24], [494, 6], [464, 262], [130, 250]], base: [[130, 246], [464, 258], [404, 300], [-16, 282]], plant: 36, Screen: Launch, logo: true },
};

const leaves = [[-44, 70], [-26, 44], [-6, 30], [16, 34], [36, 50], [48, 78], [-36, 100], [42, 104]];

/* A laptop on a desk in a softly blurred room. Fills its 540 × 312 parent.
   Other pages pass their own `view`; `scene` then only keeps its gradients apart. */
export function DeskLaptop({ scene, view = scenes[scene] }) {
  const { lid, base, plant, Screen, logo } = view;
  const id = `wix-${scene}`;
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <svg viewBox="0 0 540 312" className={fill}>
        <defs>
          <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="1" y2="0.4"><stop stopColor="#8f8378" /><stop offset="0.5" stopColor="#cfc4b8" /><stop offset="1" stopColor="#a89a8c" /></linearGradient>
          <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#a87a54" /><stop offset="1" stopColor="#d0a47a" /></linearGradient>
          <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a8a29e" /><stop offset="1" stopColor="#f5f5f4" /></linearGradient>
          <filter id={`${id}-blur`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
        </defs>
        <rect width="540" height="312" fill={`url(#${id}-wall)`} />
        <g filter={`url(#${id}-blur)`}>
          <path d="M-10 -10 H30 V230 H-10Z M118 -10 H134 V230 H118Z M506 -10 H522 V230 H506Z" fill="#6b5d51" opacity="0.5" />
          <rect x="30" y="-10" width="88" height="220" fill="#ece5dc" opacity="0.55" />
          <rect x="-20" y="216" width="580" height="110" fill={`url(#${id}-wood)`} />
          {leaves.map(([x, y], i) => <path key={i} d={`M${plant - 5} 176 Q${plant + x / 2 - 12} ${(176 + y) / 2} ${plant + x} ${y + 30} Q${plant + x / 2 + 12} ${(176 + y) / 2 + 12} ${plant + 5} 176Z`} fill={i % 2 ? "#5b8c47" : "#3f6b35"} />)}
          <path d={`M${plant - 30} 168 H${plant + 30} L${plant + 24} 232 H${plant - 24}Z`} fill="#efebe7" />
        </g>
        <path d={roundedPath(base.map(([x, y]) => [x, y + 9]), 8)} fill="#44403c" />
        <path d={roundedPath(base, 8)} fill={`url(#${id}-metal)`} />
        {/* Keyboard: the base pulled in towards its middle */}
        <path d={roundedPath(base.slice(0, 4).map(([x, y], i, p) => { const cx = (p[0][0] + p[1][0] + p[2][0] + p[3][0]) / 4; const cy = (p[0][1] + p[1][1] + p[2][1] + p[3][1]) / 4; return [cx + (x - cx) * 0.8, cy - 6 + (y - cy) * 0.55]; }), 4)} fill="#292524" opacity="0.85" />
      </svg>
      <div className="absolute left-0 top-0 rounded-[16px] bg-[#1c1917] p-3" style={onQuad(430, 300, lid)}>
        <div className="relative h-full overflow-hidden rounded-[5px]">
          <Screen />
          {logo && <SiWix size={44} className="absolute left-5 top-2 text-white" />}
        </div>
      </div>
    </div>
  );
}
