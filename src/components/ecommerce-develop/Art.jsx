"use client";

/* The E-commerce page's drawn devices and products. All decorative, hidden from screen readers. */

import Image from "next/image";
import { MonitorSmartphone, ShoppingCart, TrendingUp } from "lucide-react";
import { photo } from "@/components/web-develop/Sections";
import { Clipped, Stage, onQuad, roundedPath } from "@/components/wordpress-development/shapes";
import motion from "@/components/ui/SectionMotion.module.css";

const fill = "absolute inset-0 h-full w-full overflow-visible";

export const Headphones = () => (
  <svg viewBox="0 0 100 100" className="h-full w-full" fill="none">
    <path d="M18 62 C12 10 84 4 84 58" stroke="#292524" strokeWidth="9" strokeLinecap="round" />
    <path d="M25 50 C26 22 74 18 77 48" stroke="#78716c" strokeWidth="2.5" strokeLinecap="round" />
    <rect x="11" y="52" width="23" height="36" rx="11" transform="rotate(-8 22 70)" fill="#1c1917" />
    <rect x="68" y="50" width="23" height="36" rx="11" transform="rotate(8 80 68)" fill="#1c1917" />
    <rect x="27" y="54" width="10" height="31" rx="5" transform="rotate(-8 32 70)" fill="#57534e" />
    <rect x="65" y="52" width="10" height="31" rx="5" transform="rotate(8 70 68)" fill="#57534e" />
  </svg>
);

export const Sneaker = () => (
  <svg viewBox="0 0 100 100" className="h-full w-full" fill="none">
    <path d="M6 66 C8 52 10 44 12 36 C18 42 26 42 32 34 C36 30 40 30 43 34 C52 46 62 52 78 55 C90 57 95 62 95 70 L6 74Z" fill="#a8a29e" />
    <path d="M12 36 C18 42 26 42 32 34 L40 48 C30 56 18 58 8 57Z" fill="#78716c" />
    <path d="M44 62 C56 62 66 58 72 54 L80 56 C72 64 58 68 46 68Z" fill="#fff" />
    <path d="M43 36 L36 42 M49 42 L42 48 M55 46 L49 53 M62 50 L57 56" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    <path d="M4 68 C30 72 70 70 96 67 C97 74 94 79 86 79 H14 C7 79 4 75 4 68Z" fill="#f5f5f4" stroke="#d6d3d1" />
  </svg>
);

export const Watch = () => (
  <svg viewBox="0 0 100 100" className="h-full w-full" fill="none">
    <path d="M34 28 L38 4 H62 L66 28Z M34 72 L38 96 H62 L66 72Z" fill="#44403c" />
    <rect x="25" y="22" width="50" height="56" rx="15" fill="#1c1917" />
    <rect x="31" y="28" width="38" height="44" rx="10" fill="#0c0a09" stroke="#57534e" />
    <rect x="75" y="42" width="4" height="13" rx="2" fill="#78716c" />
    <path d="M50 38 V51 L59 56" stroke="#f87171" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const products = [Headphones, Sneaker, Watch];

function CartBadge({ Icon = ShoppingCart, className, size, style }) {
  return (
    <span style={style} className={`absolute grid place-items-center rounded-[24px] bg-gradient-to-br from-red-500 to-red-700 text-white shadow-[0_6px_0_#7f1d1d,0_20px_34px_rgba(127,29,29,0.45)] ${className}`}>
      <Icon size={size} strokeWidth={1.9} />
    </span>
  );
}

/* Shop awning, drawn from the back edge (on the lid) to the front edge. */
function Awning() {
  const n = 8;
  const top = (t) => [222 + 384 * t, 74 - 26 * t];
  const low = (t) => [180 + 392 * t, 124 - 8 * t];
  return (
    <g className="drop-shadow-[0_8px_7px_rgba(69,10,10,0.4)]">
      {Array.from({ length: n }, (_, i) => {
        const [a, b] = [top(i / n), top((i + 1) / n)];
        const [d, c] = [low(i / n), low((i + 1) / n)];
        return (
          <path
            key={i}
            d={`M${a} L${b} L${c} V${c[1] + 6} A24.5 20 0 0 1 ${d[0]} ${d[1] + 6} V${d[1]}Z`}
            fill={i % 2 ? "#fdeeee" : "#dc2626"}
          />
        );
      })}
      <path d={`M${top(0)} L${top(1)} L${low(1)} L${low(0)}Z`} fill="url(#shop-awning)" />
    </g>
  );
}

export function StoreLaptop() {
  return (
    <Stage width={720} height={480} className={`${motion.center} mx-auto [--s:0.48] min-[420px]:[--s:0.54] sm:[--s:0.92] lg:[--s:0.7] xl:[--s:1]`}>
      <div aria-hidden="true">
        <svg viewBox="0 0 720 480" fill="none" className={fill}>
          <defs>
            <linearGradient id="shop-deck" x1="0" y1="0" x2="1" y2="0.3"><stop stopColor="#a8a29e" /><stop offset="0.5" stopColor="#e7e5e4" /><stop offset="1" stopColor="#78716c" /></linearGradient>
            <filter id="shop-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="38" /></filter>
          </defs>
          <ellipse cx="410" cy="250" rx="270" ry="170" fill="#dc2626" opacity="0.5" filter="url(#shop-glow)" />
          <path d="M84 150 C88 40 190 -40 300 -30 C350 -26 390 0 420 30" stroke="#ef4444" strokeWidth="2" strokeOpacity="0.75" />
          <path d="M640 90 C676 160 672 220 650 300 M712 380 C700 410 670 424 630 420" stroke="#ef4444" strokeWidth="2" strokeOpacity="0.6" />
          <path d={roundedPath([[190, 356], [600, 392], [446, 474], [6, 404]], 12)} fill="#57534e" />
          <path d={roundedPath([[190, 346], [600, 382], [444, 464], [6, 394]], 12)} fill="url(#shop-deck)" />
          <path d="M206 356 L566 388 L498 422 L128 378Z" fill="#292524" opacity="0.85" />
          <path d="M206 412 L330 430 L372 412 L256 396Z" fill="#a8a29e" opacity="0.7" />
          <path d={roundedPath([[230, 50], [630, 22], [602, 394], [194, 352]], 20)} fill="#57534e" />
        </svg>
        <div className="absolute left-0 top-0 rounded-[18px] bg-[#0c0a09] p-3.5" style={onQuad(480, 360, [[224, 56], [622, 30], [595, 388], [190, 350]])}>
          <div className="flex h-full flex-col rounded-[6px] bg-gradient-to-b from-white to-[#f5f5f4] px-5 pb-4 pt-[112px]">
            <div className="mb-3 flex items-center gap-4">
              <span className="h-2.5 w-14 rounded-full bg-red-600" /><span className="h-1.5 w-10 rounded-full bg-gray-300" /><span className="h-1.5 w-10 rounded-full bg-gray-300" />
              <span className="ml-auto h-3.5 w-9 rounded bg-gray-800" />
            </div>
            <div className="grid flex-1 grid-cols-3 gap-3">
              {products.map((Product, i) => (
                <div key={i} className="flex flex-col items-center rounded-lg bg-white px-3 pb-3 pt-2 shadow-[0_2px_10px_rgba(0,0,0,0.12)]">
                  <div className="h-[92px] w-[92px]"><Product /></div>
                  <span className="text-[13px] leading-none tracking-widest text-amber-500">★★★★★</span>
                  <span className="mt-2.5 w-full rounded-md bg-red-600 py-1.5 text-center text-[11px] font-bold text-white">Add to Cart</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <svg viewBox="0 0 720 480" fill="none" className={fill}>
          <defs>
            <linearGradient id="shop-awning" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#000" stopOpacity="0.25" /><stop offset="0.5" stopOpacity="0" /></linearGradient>
            <linearGradient id="shop-bag"><stop stopColor="#fdba9a" /><stop offset="0.72" stopColor="#f6a582" /><stop offset="0.73" stopColor="#d97f5c" /><stop offset="1" stopColor="#e08f6d" /></linearGradient>
          </defs>
          <Awning />
          <g className={motion.side} style={{ "--from": "170px 0" }}>
            <ellipse cx="112" cy="392" rx="76" ry="9" fill="#000" opacity="0.35" />
            <path d="M70 290 V252 C70 216 112 216 112 252 V290" stroke="#991b1b" strokeWidth="4" />
            <path d="M44 268 H172 L178 384 L140 394 L36 388Z" fill="url(#shop-bag)" />
            <path d="M92 290 V250 C92 212 142 212 142 250 V290" stroke="#dc2626" strokeWidth="4.5" />
            <path d="M132 288 L152 300 L156 326 L142 340 L124 326 L122 300Z" fill="#dc2626" /><circle cx="134" cy="301" r="3.5" fill="#fff" />
          </g>
        </svg>
        <CartBadge className={`${motion.side} left-[556px] top-[258px] h-[118px] w-[124px]`} style={{ "--from": "-170px 0" }} size={70} />
      </div>
    </Stage>
  );
}

/* Sales dashboard on a laptop, in front of a softened office photo. */
export function SalesLaptop() {
  const bars = (key) => (
    <span className="flex h-[58px] items-end gap-[5px]">
      {[18, 30, 24, 40, 34, 52, 44, 58, 38, 48].map((h, i) => <span key={key + i} style={{ height: h }} className={`w-2 rounded-t-sm ${i % 2 ? "bg-sky-500" : "bg-sky-300"}`} />)}
    </span>
  );
  const side = ["w-16", "w-12", "w-14", "w-10", "w-14", "w-12"];
  return (
    <Stage width={640} height={460} className="mx-auto [--s:0.53] min-[420px]:[--s:0.6] sm:[--s:1] lg:[--s:0.8] xl:[--s:1]">
      <div aria-hidden="true">
        <svg viewBox="0 0 640 460" className={fill}>
          <path d="M280 20 C340 -20 400 -36 440 -18 C474 -2 480 30 486 60 H260Z" fill="#fca5a5" />
          <path d="M40 320 C-14 330 -26 400 -14 440 C0 492 40 490 80 482 C150 466 190 446 270 420Z" fill="#dc2626" />
        </svg>
        <Clipped id="shop-sales" width={640} height={460} points={[[0, 0], [626, 26], [636, 452], [10, 424]]} radius={46} className="absolute inset-0 bg-[#cdb8ac]">
          <Image src={photo("photo-1497215728101-856f4ea42174")} alt="" fill sizes="640px" className="scale-110 object-cover blur-[5px]" />
          <div className="absolute inset-0 bg-[#7A6960]/25" />
          <div className="absolute -inset-x-4 -bottom-4 h-[140px] bg-gradient-to-b from-[#b98a6c] to-[#8a5f45]" />
          <svg viewBox="0 0 640 460" className={fill}>
            <defs>
              <linearGradient id="shop-sales-deck" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a8a29e" /><stop offset="1" stopColor="#f5f5f4" /></linearGradient>
              <filter id="shop-sales-shadow" x="-20%" y="-60%" width="140%" height="260%"><feGaussianBlur stdDeviation="9" /></filter>
            </defs>
            <path d="M130 396 L560 360 L650 400 L450 452Z" fill="#1c0f0a" opacity="0.55" filter="url(#shop-sales-shadow)" />
            <path d={roundedPath([[114, 378], [534, 342], [660, 372], [450, 438]], 8)} fill="#78716c" />
            <path d={roundedPath([[114, 370], [534, 334], [660, 364], [450, 428]], 8)} fill="url(#shop-sales-deck)" />
            <path d="M160 374 L528 343 L596 358 L372 396Z" fill="#292524" opacity="0.9" />
          </svg>
          <div className="absolute left-0 top-0 rounded-[16px] bg-[#0c0a09] p-3" style={onQuad(520, 370, [[58, 6], [470, 34], [536, 336], [114, 374]])}>
            <div className="flex h-full overflow-hidden rounded-[6px] bg-[#f5f5f4]">
              <div className="w-[104px] shrink-0 space-y-6 bg-[#1f2937] px-4 pt-16">
                {side.map((w, i) => <span key={i} className={`block h-2 rounded-full ${w} ${i ? "bg-white/30" : "bg-red-500"}`} />)}
              </div>
              <div className="flex-1 p-4">
                <div className="flex items-center rounded-md bg-white px-4 py-3"><span className="h-2.5 w-16 rounded-full bg-red-600" /><span className="ml-auto h-4 w-4 rounded-full bg-gray-300" /></div>
                <div className="mt-3 flex items-center rounded-md bg-white px-4 py-4">
                  <span>
                    <span className="block text-[11px] font-semibold text-gray-500">Total sales</span>
                    <span className="block text-[30px] font-bold leading-tight text-gray-900">₹12,48,000</span>
                    <span className="flex items-center gap-1 text-[12px] font-bold text-green-600"><TrendingUp size={14} /> Growing</span>
                  </span>
                  <svg viewBox="0 0 110 50" fill="none" className="ml-auto h-14 w-28"><path d="M2 42 L16 32 L28 36 L44 22 L58 27 L76 12 L90 16 L108 3" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {["Orders", "Visitors"].map((t) => <span key={t} className="rounded-md bg-white p-4"><span className="mb-3 block text-[11px] font-semibold text-gray-500">{t}</span>{bars(t)}</span>)}
                </div>
              </div>
            </div>
          </div>
        </Clipped>
        <CartBadge className="left-[34px] top-[-44px] h-[102px] w-[108px]" size={58} />
      </div>
    </Stage>
  );
}

/* The same store on a laptop and a phone. */
export function StoreDevices() {
  const item = (Product, key, big) => (
    <span key={key}>
      <span className={`grid place-items-center rounded-md bg-[#f1f0ef] ${big ? "h-[92px]" : "h-[46px]"}`}><span className={big ? "h-[74px] w-[74px]" : "h-9 w-9"}><Product /></span></span>
      <span className={`mt-2 block rounded-full bg-gray-300 ${big ? "h-1.5 w-16" : "h-1 w-8"}`} />
      <span className={`mt-1.5 block rounded-full bg-red-300 ${big ? "h-1.5 w-9" : "h-1 w-5"}`} />
    </span>
  );
  return (
    <Stage width={610} height={430} className="mx-auto [--s:0.48] min-[420px]:[--s:0.54] sm:[--s:0.95] lg:[--s:0.8] xl:[--s:1]">
      <div aria-hidden="true">
        <svg viewBox="0 0 610 430" className={fill}>
          <defs>
            <linearGradient id="shop-blob" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fda4af" /><stop offset="1" stopColor="#dc2626" /></linearGradient>
            <linearGradient id="shop-base" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e7e5e4" /><stop offset="1" stopColor="#78716c" /></linearGradient>
          </defs>
          <path d="M10 190 C10 120 60 92 120 112 C260 150 400 270 540 244 C600 250 616 320 600 366 C570 420 420 392 290 410 C180 420 130 380 90 340 C40 310 10 270 10 190Z" fill="url(#shop-blob)" />
          <path d="M62 366 H598 C598 384 580 394 556 394 H104 C80 394 62 384 62 366Z" fill="url(#shop-base)" />
          <path d="M280 366 H384 C384 374 378 377 370 377 H294 C286 377 280 374 280 366Z" fill="#a8a29e" />
        </svg>
        <div className="absolute left-[120px] top-[54px] h-[313px] w-[430px] rounded-t-[20px] bg-[#161110] p-3.5 pb-4">
          <div className="h-full bg-white">
            <div className="flex items-center gap-3 border-b border-gray-200 px-7 py-3"><span className="h-2.5 w-14 rounded-full bg-red-600" /><span className="h-1.5 w-10 rounded-full bg-gray-300" /><span className="ml-auto h-3 w-3 rounded-full bg-red-300" /></div>
            <div className="px-7 pt-5">
              <div className="mb-4 flex items-center justify-between"><span className="text-[22px] font-bold leading-none text-gray-900">Online Store</span><span className="rounded bg-gray-900 px-3 py-1.5 text-[10px] font-bold text-white">Shop</span></div>
              <div className="grid grid-cols-3 gap-4">{products.map((p, i) => item(p, i, true))}</div>
            </div>
          </div>
        </div>
        <div className="absolute left-[46px] top-[168px] h-[258px] w-[130px] rounded-[24px] bg-[#161110] p-[6px] shadow-[0_16px_30px_rgba(69,10,10,0.4)]">
          <div className="relative h-full overflow-hidden rounded-[18px] bg-white px-2.5 pt-7">
            <span className="absolute left-1/2 top-0 h-4 w-14 -translate-x-1/2 rounded-b-xl bg-[#161110]" />
            <span className="block text-[13px] font-bold leading-none text-gray-900">Online Store</span>
            <span className="mt-2 block h-1.5 w-12 rounded-full bg-red-600" />
            <div className="mt-3 grid grid-cols-2 gap-x-2 gap-y-3">{[Headphones, Watch, Sneaker, Watch].map((p, i) => item(p, i, false))}</div>
          </div>
        </div>
        <CartBadge Icon={MonitorSmartphone} className="left-[488px] top-[4px] h-[98px] w-[108px]" size={56} />
      </div>
    </Stage>
  );
}
