"use client";

/* The Website Redesign page's before/after drawings. All decorative, hidden from screen readers. */

import { Image as ImageIcon } from "lucide-react";
import { Clipped, Stage, onQuad, roundedPath } from "@/components/wordpress-development/shapes";
import motion from "@/components/ui/SectionMotion.module.css";

const fill = "absolute inset-0 h-full w-full overflow-visible";

const skies = {
  night: { sky: ["#16324a", "#4d86a5", "#1c3b54"], far: "#31617f", peak: ["#7fa9c2", "#17344c"], snow: "#e2eef5", near: "#0e2233" },
  dusk: { sky: ["#8f86c4", "#f3b6c4", "#f9d6cf"], far: "#a48dbb", peak: ["#8a7fb0", "#33406f"], snow: "#fbe3e6", near: "#26325c" },
};

/* `id` keeps each drawing's gradients apart on the page. */
export function Mountain({ id, tone }) {
  const c = skies[tone];
  return (
    <svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={c.sky[0]} /><stop offset="0.5" stopColor={c.sky[1]} /><stop offset="1" stopColor={c.sky[2]} /></linearGradient>
        <linearGradient id={`${id}-peak`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={c.peak[0]} /><stop offset="1" stopColor={c.peak[1]} /></linearGradient>
        <filter id={`${id}-mist`} x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
      <rect width="200" height="160" fill={`url(#${id}-sky)`} />
      <ellipse cx="60" cy="38" rx="70" ry="12" fill="#fff" opacity="0.22" filter={`url(#${id}-mist)`} />
      <path d="M0 112 L26 92 L44 102 L72 78 L96 98 L140 84 L168 98 L200 80 V160 H0Z" fill={c.far} />
      <path d="M8 138 L44 106 L58 98 L84 66 L94 58 L104 48 L116 62 L128 72 L142 92 L160 104 L196 138Z" fill={`url(#${id}-peak)`} />
      <path d="M104 48 L116 62 L128 72 L142 92 L160 104 L196 138 H122 L112 112 L118 92 L106 76Z" fill={c.near} opacity="0.5" />
      <path d="M104 48 L94 58 L84 66 L74 79 L86 76 L92 84 L99 72 L106 80 L112 70 L124 78 L119 65 L116 62Z" fill={c.snow} opacity="0.85" />
      <ellipse cx="100" cy="126" rx="110" ry="9" fill="#fff" opacity="0.22" filter={`url(#${id}-mist)`} />
      <path d="M0 134 L30 122 L62 136 L98 126 L136 138 L170 122 L200 132 V160 H0Z" fill={c.near} />
    </svg>
  );
}

const Tag = ({ children, className }) => (
  <span className={`absolute grid place-items-center rounded-full font-bold ${className}`}>{children}</span>
);

const afterTag = "bg-gradient-to-r from-red-600 to-red-700 text-white shadow-[0_5px_0_#7f1d1d,0_14px_24px_rgba(127,29,29,0.4)]";

const Lines = ({ widths, className = "bg-gray-300" }) => widths.map((w, i) => <span key={i} style={{ width: w }} className={`block h-1.5 rounded-full ${className}`} />);

/* The old site, tilted behind a laptop showing the new one. */
export function RedesignLaptop() {
  return (
    <Stage width={720} height={480} className={`${motion.center} mx-auto [--s:0.48] min-[420px]:[--s:0.54] sm:[--s:0.92] lg:[--s:0.7] xl:[--s:1]`}>
      <div aria-hidden="true">
        <svg viewBox="0 0 720 480" className={fill}>
          <defs><filter id="redo-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="38" /></filter></defs>
          <ellipse cx="450" cy="270" rx="270" ry="180" fill="#dc2626" opacity="0.4" filter="url(#redo-glow)" />
        </svg>

        <div className={`${motion.side} absolute left-0 top-0 overflow-hidden rounded-[14px] bg-[#d6d3d1] shadow-2xl`} style={{ ...onQuad(300, 180, [[26, 52], [314, 38], [302, 212], [8, 216]]), "--from": "240px 60px" }}>
          <div className="flex h-5 items-center gap-1.5 bg-[#a8a29e] px-3">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#57534e]" />)}</div>
          <div className="px-7 pt-5">
            <span className="block font-serif text-[17px] font-bold leading-none text-[#44403c]">Welcome to our website</span>
            <div className="mt-3 space-y-1.5"><Lines widths={[190, 170, 120]} className="bg-[#a8a29e]" /></div>
            <div className="mt-4 flex h-4 w-[236px] bg-[#a8a29e]"><span className="w-16 bg-[#78716c]" /></div>
            <div className="mt-4 grid w-[236px] grid-cols-3 gap-4">{[0, 1, 2].map((i) => <span key={i} className="space-y-1.5"><Lines widths={[44, 60, 52]} className="bg-[#b8b3af]" /></span>)}</div>
          </div>
        </div>

        <svg viewBox="0 0 720 480" fill="none" className={fill}>
          <defs>
            <linearGradient id="redo-deck" x1="0" y1="0" x2="1" y2="0.2"><stop stopColor="#a8a29e" /><stop offset="0.5" stopColor="#f5f5f4" /><stop offset="1" stopColor="#a8a29e" /></linearGradient>
            <filter id="redo-rim" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="8" /></filter>
          </defs>
          <path d={roundedPath([[228, 82], [704, 58], [658, 438], [172, 402]], 22)} stroke="#ef4444" strokeWidth="12" filter="url(#redo-rim)" />
          <path d={roundedPath([[176, 402], [662, 440], [530, 474], [4, 444]], 10)} fill="#57534e" />
          <path d={roundedPath([[176, 394], [662, 432], [530, 464], [4, 434]], 10)} fill="url(#redo-deck)" />
          <path d="M190 403 L628 435 L578 447 L126 418Z" fill="#292524" opacity="0.85" />
          <path d="M226 434 L352 443 L386 438 L268 428Z" fill="#a8a29e" opacity="0.8" />
          <path d={roundedPath([[228, 82], [704, 58], [658, 438], [172, 402]], 22)} fill="#1c1917" stroke="#ef4444" strokeWidth="2.5" />
        </svg>

        <div className="absolute left-0 top-0 rounded-[18px] bg-[#0c0a09] p-3" style={onQuad(520, 380, [[232, 86], [699, 63], [654, 433], [177, 398]])}>
          <div className="flex h-full flex-col overflow-hidden rounded-[8px] bg-white">
            <div className="flex h-4 shrink-0 items-center gap-1.5 px-3">{["bg-red-500", "bg-gray-300", "bg-gray-300"].map((c, i) => <span key={i} className={`h-1.5 w-1.5 rounded-full ${c}`} />)}</div>
            <div className="relative h-[222px] shrink-0 bg-[#1b1a22]">
              <div className="absolute bottom-0 right-0 top-0 w-[250px]" style={{ maskImage: "linear-gradient(90deg, transparent, #000 22%)" }}><Mountain id="redo-night" tone="night" /></div>
              <div className="absolute inset-x-0 top-0 flex items-center gap-4 px-6 pt-3.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500" /><span className="h-1.5 w-9 rounded-full bg-white/70" />
                <span className="ml-auto flex gap-4"><Lines widths={[24, 24, 24, 24]} className="bg-white/50" /></span>
              </div>
              <div className="absolute left-9 top-[62px]">
                <span className="block text-[34px] font-bold leading-[1.08] text-white">Modern<br />Website</span>
                <span className="mt-3 block space-y-1.5"><Lines widths={[140, 110]} className="bg-white/30" /></span>
                <span className="mt-4 block w-fit rounded-md bg-red-600 px-5 py-2 text-[11px] font-bold leading-none text-white">Get Started</span>
              </div>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-3 px-6 py-3.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="flex flex-col items-center rounded-lg bg-gradient-to-b from-red-200/80 to-red-50 pt-1.5">
                  <span className="h-4 w-11 rounded bg-red-600" /><span className="mt-4 flex flex-col items-center space-y-1.5"><Lines widths={[62, 80, 48]} className="bg-red-200" /></span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <svg viewBox="0 0 720 480" fill="none" className={fill} stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
          <path className={motion.pop} d="M66 234 C70 272 96 298 146 300 M122 280 L148 300 L120 316" />
        </svg>
        <Tag className={`${motion.pop} left-[64px] top-[10px] h-[42px] w-[104px] -rotate-3 bg-[#e7e5e4] text-[19px] text-[#1c1917] shadow-lg`}>Before</Tag>
        <Tag className={`${motion.pop} left-[532px] top-[40px] h-[46px] w-[108px] -rotate-2 text-[20px] ${afterTag}`}>After</Tag>
      </div>
    </Stage>
  );
}

/* Leaves as [tip x, tip y, width], all growing from the pot. */
const leaves = [[492, 176, 9], [508, 146, 10], [530, 126, 10], [552, 116, 10], [576, 122, 10], [598, 140, 10], [618, 170, 9], [500, 206, 8], [614, 204, 8], [520, 164, 9], [544, 146, 10], [568, 144, 10], [590, 164, 9]];

/* Laptop on a desk, with a red slab showing behind two corners. */
export function DeskScene() {
  return (
    <Stage width={620} height={460} className="mx-auto [--s:0.53] min-[420px]:[--s:0.6] sm:[--s:1] lg:[--s:0.8] xl:[--s:1]">
      <div aria-hidden="true">
        <svg viewBox="0 0 620 460" className={fill}>
          <defs><linearGradient id="redo-slab" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ef4444" /><stop offset="1" stopColor="#b91c1c" /></linearGradient></defs>
          <path d={roundedPath([[8, 0], [586, 46], [604, 460], [48, 400]], 46)} fill="url(#redo-slab)" />
        </svg>
        <Clipped id="redo-desk" width={620} height={460} points={[[42, 34], [618, 14], [582, 424], [2, 440]]} radius={48} className="absolute inset-0 bg-[#b5aca5]">
          <svg viewBox="0 0 620 460" className={fill}>
            <defs>
              <linearGradient id="redo-wall" x1="0" y1="0" x2="1" y2="0.5"><stop stopColor="#9d948d" /><stop offset="0.55" stopColor="#c2bab4" /><stop offset="1" stopColor="#d3ccc7" /></linearGradient>
              <linearGradient id="redo-wood" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#b88960" /><stop offset="1" stopColor="#d9ae82" /></linearGradient>
              <linearGradient id="redo-pot"><stop stopColor="#d6d3d1" /><stop offset="0.4" stopColor="#fff" /><stop offset="1" stopColor="#cfcac6" /></linearGradient>
              <linearGradient id="redo-metal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a8a29e" /><stop offset="1" stopColor="#f5f5f4" /></linearGradient>
              <filter id="redo-soft" x="-30%" y="-60%" width="160%" height="260%"><feGaussianBlur stdDeviation="9" /></filter>
            </defs>
            <rect width="620" height="460" fill="url(#redo-wall)" />
            <rect y="238" width="120" height="110" fill="#857a72" opacity="0.55" filter="url(#redo-soft)" />
            <rect y="342" width="620" height="118" fill="url(#redo-wood)" />
            <path d="M0 366 L620 358 M0 404 L620 392 M0 436 L620 424" stroke="#8a5f3c" strokeWidth="1.5" opacity="0.35" />
            <ellipse cx="560" cy="348" rx="62" ry="9" fill="#3b2415" opacity="0.5" filter="url(#redo-soft)" />
            {leaves.map(([x, y, w], i) => (
              <path key={i} d={`M${556 - w / 2} 262 Q${(556 + x) / 2 - w} ${(262 + y) / 2 - 12} ${x} ${y} Q${(556 + x) / 2 + w} ${(262 + y) / 2 - 2} ${556 + w / 2} 262Z`} fill={["#3f6b35", "#5b8c47", "#4b7a3c"][i % 3]} />
            ))}
            <path d="M512 250 H602 L592 340 Q591 347 583 347 H531 Q523 347 522 340Z" fill="url(#redo-pot)" />
            <ellipse cx="557" cy="250" rx="45" ry="6" fill="#57443a" />
            <path d="M110 384 L560 344 L640 372 L320 430Z" fill="#2b170b" opacity="0.5" filter="url(#redo-soft)" />
            <path d={roundedPath([[96, 372], [516, 343], [650, 370], [300, 424]], 8)} fill="#78716c" />
            <path d={roundedPath([[96, 364], [516, 335], [650, 361], [300, 414]], 8)} fill="url(#redo-metal)" />
            <path d="M138 368 L512 341 L584 354 L268 388Z" fill="#292524" opacity="0.9" />
          </svg>
          <div className="absolute left-0 top-0 rounded-[18px] bg-[#1c1917] p-3.5" style={onQuad(520, 360, [[74, 66], [480, 70], [518, 338], [96, 368]])}>
            <div className="h-full rounded-[5px] bg-gradient-to-br from-white to-[#e7e5e4]">
              <div className="flex h-5 items-center gap-1.5 bg-[#57534e] px-3">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-white/60" />)}<span className="ml-auto h-2 w-16 rounded-full bg-white/25" /></div>
              <div className="flex items-center gap-4 px-6 pt-4"><span className="h-3 w-3 bg-gray-900" /><Lines widths={[54]} className="bg-gray-400" /><span className="ml-auto space-y-1"><Lines widths={[16, 16]} className="!h-0.5 bg-gray-700" /></span></div>
              <p className="ml-[62px] mt-8 text-[33px] leading-[1.38] text-gray-900">I design and develop<br />experiences that make<br />people&apos;s lives <b>simple.</b></p>
              <span className="ml-[62px] mt-6 block w-fit bg-gray-900 px-6 py-2.5 text-[11px] leading-none text-white">See my work</span>
            </div>
          </div>
        </Clipped>
      </div>
    </Stage>
  );
}

/* A grey wireframe of the old site beside the finished new one. */
export function BeforeAfter() {
  return (
    <Stage width={640} height={440} className="mx-auto [--s:0.48] min-[420px]:[--s:0.54] sm:[--s:0.92] lg:[--s:0.76] xl:[--s:1]">
      <div aria-hidden="true">
        <div className="absolute left-[5px] top-[66px] h-[234px] w-[270px] overflow-hidden rounded-[16px] bg-[#f0efee] shadow-[0_16px_34px_rgba(69,10,10,0.18)]">
          <div className="flex h-7 items-center gap-2 bg-[#d6d3d1] px-4">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-[#78716c]" />)}</div>
          <div className="px-7 pt-4">
            <Lines widths={[70]} />
            <svg viewBox="0 0 214 110" className="mt-3 w-full"><rect width="214" height="110" fill="#bdb9b6" /><path d="M40 110 L88 58 L112 84 L140 50 L184 110Z" fill="#96918d" /><circle cx="78" cy="36" r="10" fill="#e7e5e4" /><circle cx="126" cy="36" r="7" fill="#e7e5e4" /></svg>
            <div className="mt-4 space-y-1.5"><Lines widths={[200, 180, 110]} className="bg-[#d0ccc9]" /></div>
          </div>
        </div>

        <div className="absolute left-0 top-0 overflow-hidden rounded-[26px] border-2 border-red-500 bg-white shadow-[0_24px_44px_rgba(127,29,29,0.28)]" style={onQuad(390, 320, [[242, 99], [626, 82], [602, 424], [212, 404]])}>
          <div className="flex items-center gap-2 px-6 pb-3 pt-4">
            {["bg-red-600", "bg-amber-500", "bg-gray-900"].map((c) => <span key={c} className={`h-3 w-3 rounded-full ${c}`} />)}
            <span className="ml-auto flex items-center gap-3"><Lines widths={[28, 18, 18]} /><span className="h-3 w-10 rounded-full bg-gray-900" /></span>
          </div>
          <div className="relative mx-4 h-[164px] rounded-lg bg-gradient-to-r from-red-50 to-white">
            <div className="absolute left-4 top-5">
              <Lines widths={[40]} className="bg-red-300" />
              <span className="mt-4 block text-[25px] font-bold leading-[1.1] text-gray-900">Modern<br />Website</span>
              <span className="mt-2 block"><Lines widths={[96]} /></span>
              <span className="mt-3 block w-fit rounded-md bg-red-600 px-5 py-2 text-[10px] font-bold leading-none text-white">Get Started</span>
            </div>
            <div className="absolute right-0 top-1 h-[152px] w-[176px] overflow-hidden rounded-lg"><Mountain id="redo-dusk" tone="dusk" /></div>
          </div>
          <div className="mx-5 mt-4 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => <span key={i} className="flex h-[80px] flex-col items-center rounded-lg bg-[#f5f5f4] pt-3"><ImageIcon size={24} strokeWidth={2.4} className="text-red-600" /><span className="mt-2.5 flex flex-col items-center space-y-1.5"><Lines widths={[54, 40]} /></span></span>)}
          </div>
        </div>

        <svg viewBox="0 0 640 440" fill="none" className={fill} stroke="#dc2626" strokeLinecap="round" strokeLinejoin="round">
          <path d="M120 284 C124 312 146 328 184 330 M164 314 L186 330 L162 344" strokeWidth="6" />
          <path d="M566 22 L572 38 M594 44 L608 30 M606 60 L622 58" strokeWidth="4" />
        </svg>
        <Tag className="left-[72px] top-[26px] h-[44px] w-[110px] bg-[#161110] text-[19px] text-white shadow-lg">Before</Tag>
        <Tag className={`left-[416px] top-[36px] h-[50px] w-[128px] -rotate-2 text-[21px] ${afterTag}`}>After</Tag>
      </div>
    </Stage>
  );
}
