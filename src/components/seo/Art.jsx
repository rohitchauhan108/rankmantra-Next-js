"use client";

/* The four illustrations beside the SEO page's text. All are drawings, hidden from screen readers. */

import Image from "next/image";
import { Check, Search } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaMeta } from "react-icons/fa6";
import { SiGoogleanalytics, SiGooglesearchconsole } from "react-icons/si";
import { photo } from "@/components/web-develop/Sections";
import { Clipped, Stage, onQuad, roundedPath } from "@/components/wordpress-development/shapes";

const scale = "mx-auto [--s:0.56] min-[420px]:[--s:0.62] sm:[--s:1] lg:[--s:0.8] xl:[--s:1]";
const fill = "absolute inset-0 h-full w-full overflow-visible";

/* A search results page with the first result picked out. */
export function SerpWindow() {
  const logo = [["G", "#4285F4"], ["o", "#EA4335"], ["o", "#FBBC05"], ["g", "#4285F4"], ["l", "#34A853"], ["e", "#EA4335"]];
  const result = (tone, widths) => (
    <span className="block space-y-2.5">
      {widths.map((w, i) => <span key={w} style={{ width: w }} className={`block rounded-full ${i ? "h-[7px] opacity-50" : "h-[10px]"} ${tone}`} />)}
    </span>
  );
  return (
    <Stage width={600} height={470} className={scale}>
      <div aria-hidden="true">
        <svg viewBox="0 0 600 470" className={fill}>
          <defs><linearGradient id="seo-serp" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#f87171" /><stop offset="1" stopColor="#fecaca" /></linearGradient></defs>
          <path d={roundedPath([[-16, 150], [550, -22], [620, 330], [110, 440]], 66)} fill="url(#seo-serp)" />
        </svg>
        <div className="absolute left-[72px] top-[46px] h-[404px] w-[520px] overflow-hidden rounded-[24px] bg-white shadow-[0_24px_50px_rgba(127,29,29,0.22)]">
          <div className="flex h-12 items-center gap-2.5 bg-[#f6eeec] px-8">
            {["#ef4444", "#f59e0b", "#22c55e"].map((c) => <span key={c} style={{ backgroundColor: c }} className="h-3.5 w-3.5 rounded-full" />)}
          </div>
          <div className="flex items-center gap-8 px-10 pt-5">
            <span className="text-[32px] font-bold leading-none tracking-tight">{logo.map(([l, c], i) => <span key={i} style={{ color: c }}>{l}</span>)}</span>
            <span className="flex h-10 flex-1 items-center justify-end rounded-full border border-gray-200 px-4 text-gray-500 shadow-sm"><Search size={18} /></span>
          </div>
          <div className="relative mx-9 mt-6 rounded-lg border-2 border-red-400 bg-red-50 px-8 py-5">
            {result("bg-indigo-700", [170, 290, 250])}
            <span className="absolute -right-5 -top-5 rounded-lg bg-red-600 px-4 py-1.5 text-lg font-bold text-white shadow-lg">#1</span>
          </div>
          <div className="mt-6 space-y-7 px-[70px]">
            {result("bg-slate-500", [172, 318, 252])}
            {result("bg-slate-500", [168, 320, 254])}
          </div>
        </div>
      </div>
    </Stage>
  );
}

/* A page speed report on a laptop, in front of a softened office photo. */
export function SpeedLaptop() {
  const shape = [[48, 128], [706, -14], [618, 572], [-16, 482]];
  const ring = 2 * Math.PI * 70;
  return (
    <Stage width={700} height={560} className="mx-auto [--s:0.5] min-[420px]:[--s:0.56] sm:[--s:0.95] lg:[--s:0.76] xl:[--s:0.98]">
      <div aria-hidden="true">
        <svg viewBox="0 0 700 560" className={fill}>
          <path d={roundedPath([[-6, 84], [640, 40], [560, 420], [20, 440]], 72)} fill="#fee2e2" />
        </svg>
        <Clipped id="seo-speed" width={700} height={560} points={shape} radius={78} className="absolute inset-0 bg-[#d6c5bd]">
          <Image src={photo("photo-1497215728101-856f4ea42174")} alt="" fill sizes="700px" className="scale-110 object-cover blur-[5px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#7A6960]/50 via-transparent to-red-200/50" />
          <div className="absolute -inset-x-10 -bottom-10 h-[168px] bg-gradient-to-b from-[#e7d3c8] to-[#c9ada0]" />
        </Clipped>
        <svg viewBox="0 0 700 560" className={fill}>
          <defs>
            <linearGradient id="seo-deck" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#78716c" /><stop offset="1" stopColor="#d6d3d1" /></linearGradient>
            <filter id="seo-deck-shadow" x="-20%" y="-60%" width="140%" height="260%"><feGaussianBlur stdDeviation="10" /></filter>
          </defs>
          <path d="M60 470 L560 474 L470 540 L230 536Z" fill="#450a0a" opacity="0.45" filter="url(#seo-deck-shadow)" />
          <path d={roundedPath([[92, 446], [528, 462], [470, 512], [34, 480]], 10)} fill="url(#seo-deck)" />
          <path d={roundedPath([[92, 452], [524, 466], [494, 482], [70, 466]], 4)} fill="#292524" />
        </svg>
        <div className="absolute left-0 top-0 rounded-[18px] bg-[#0c0a09] p-3.5" style={onQuad(520, 380, [[152, 164], [566, 100], [524, 464], [92, 448]])}>
          <div className="flex h-full items-center gap-9 rounded-[6px] bg-gradient-to-br from-[#eff6ff] to-white px-9">
            <span className="relative grid h-[176px] w-[176px] shrink-0 place-items-center">
              <svg viewBox="0 0 176 176" fill="none" className="absolute inset-0 -rotate-90">
                <circle cx="88" cy="88" r="70" stroke="#bbf7d0" strokeWidth="15" />
                <circle cx="88" cy="88" r="70" stroke="#16a34a" strokeWidth="15" strokeLinecap="round" strokeDasharray={`${(ring * 0.96).toFixed(2)} ${ring.toFixed(2)}`} />
              </svg>
              <span className="text-center text-sm font-semibold text-gray-700">Page Speed<span className="block text-[50px] font-bold leading-none text-gray-900">96</span></span>
            </span>
            <span className="space-y-5 text-[17px] font-semibold text-gray-800">
              {["Core Web Vitals", "Page Speed", "Mobile Friendly", "Technical SEO"].map((t) => (
                <span key={t} className="flex items-center gap-2.5 whitespace-nowrap"><Check size={20} strokeWidth={3.5} className="text-green-600" /> {t}</span>
              ))}
            </span>
          </div>
        </div>
      </div>
    </Stage>
  );
}

/* Close-up of a keyboard. x, y: a key's centre. */
export function KeywordKeys() {
  const shape = [[4, 6], [508, -2], [530, 330], [62, 322]];
  const keys = [
    [20, -2, 190, 90], [165, -16, 150, 80], [136, 102, 236, 112, "SEO"], [352, 46, 172, 98, "Rank"], [530, 10, 150, 104], [545, 128, 170, 108],
    [24, 232, 170, 116], [210, 318, 190, 110], [398, 284, 210, 112, "Traffic"], [565, 262, 110, 112],
  ];
  return (
    <Stage width={530} height={340} className={`${scale} drop-shadow-[0_20px_24px_rgba(127,29,29,0.25)]`}>
      <div aria-hidden="true">
        <svg viewBox="0 0 530 340" className={fill}>
          <path d={roundedPath([[-10, 42], [470, 30], [544, 342], [60, 330]], 34)} fill="#dc2626" />
        </svg>
        <Clipped id="seo-keys" width={530} height={340} points={shape} radius={34} className="absolute inset-0 bg-gradient-to-br from-[#57534e] to-[#292524]">
          {keys.map(([x, y, w, h, text]) => (
            <span
              key={`${x}-${y}`}
              style={{ left: x - w / 2, top: y - h / 2, width: w, height: h }}
              className="absolute grid -rotate-[9deg] place-items-center rounded-[16px] bg-gradient-to-br from-white to-[#d6d3d1] text-[32px] font-bold text-[#292524] shadow-[0_9px_0_#a8a29e,0_16px_14px_rgba(0,0,0,0.5)]"
            >
              {text}
            </span>
          ))}
          <span className="absolute left-[116px] top-[132px] flex h-[116px] w-[322px] -rotate-[9deg] items-center justify-center gap-3 rounded-[16px] bg-gradient-to-br from-red-500 to-red-700 text-[36px] font-bold text-white shadow-[0_11px_0_#7f1d1d,0_20px_18px_rgba(0,0,0,0.55)]">
            <Search size={48} strokeWidth={2.8} /> Keywords
          </span>
        </Clipped>
      </div>
    </Stage>
  );
}

/* A chip wired to the tools it connects. */
export function ApiChip() {
  const tile = "absolute grid h-[92px] w-[92px] place-items-center rounded-[20px] bg-white shadow-[0_16px_30px_rgba(127,29,29,0.22)]";
  return (
    <Stage width={600} height={410} className={scale}>
      <div aria-hidden="true">
        <svg viewBox="0 0 600 410" fill="none" className={fill}>
          <defs>
            <linearGradient id="seo-api" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#fca5a5" /><stop offset="1" stopColor="#fecaca" /></linearGradient>
            <filter id="seo-chip-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="14" /></filter>
          </defs>
          <path d={roundedPath([[-16, 134], [614, -30], [522, 420], [48, 414]], 84)} fill="url(#seo-api)" />
          <g stroke="#ef4444" strokeWidth="2.5" strokeOpacity="0.7">
            <path d="M150 110 C160 150 190 152 232 152" /><path d="M470 110 C460 156 430 158 386 160" />
            <path d="M120 250 C140 200 170 200 222 198" /><path d="M462 262 C450 206 420 204 380 204" />
          </g>
          <path d={roundedPath([[232, 116], [404, 116], [372, 272], [192, 260]], 24)} fill="#ef4444" filter="url(#seo-chip-glow)" opacity="0.8" />
          <path d={roundedPath([[236, 112], [404, 112], [372, 268], [196, 257]], 22)} fill="#dc2626" />
        </svg>
        <div className="absolute left-0 top-0 grid place-items-center rounded-[20px] bg-gradient-to-br from-[#44302f] to-[#161110] text-[62px] font-extrabold text-red-50 [text-shadow:0_0_16px_rgba(248,113,113,0.8)]" style={onQuad(180, 160, [[237, 102], [397, 102], [366, 250], [200, 240]])}>
          API
        </div>
        <span className={`${tile} left-[92px] top-[28px] -rotate-3`}><FcGoogle size={54} /></span>
        <span className={`${tile} left-[436px] top-[24px] rotate-3`}><SiGoogleanalytics size={46} className="text-[#E37400]" /></span>
        <span className={`${tile} left-[42px] top-[226px] rotate-3`}><SiGooglesearchconsole size={48} className="text-[#458CF5]" /></span>
        <span className={`${tile} left-[418px] top-[238px] rotate-2`}><FaMeta size={56} className="text-[#0866FF]" /></span>
      </div>
    </Stage>
  );
}
