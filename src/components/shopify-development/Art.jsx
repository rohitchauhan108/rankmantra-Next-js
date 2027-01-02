"use client";

/* The Shopify page's drawings. All decorative, hidden from screen readers. */

import Image from "next/image";
import { BarChart3, Check, ChevronLeft, CreditCard, Mail, Menu, Search, ShoppingBag, Star, Truck, Users } from "lucide-react";
import { SiPaypal, SiShopify, SiVisa } from "react-icons/si";
import { photo } from "@/components/web-develop/Sections";
import { Headphones, Sneaker, Watch } from "@/components/ecommerce-develop/Art";
import { Stage, onQuad, roundedPath } from "@/components/wordpress-development/shapes";
import motion from "./phones.module.css";

const fill = "absolute inset-0 h-full w-full overflow-visible";
const green = "text-[#5e8e3e]";

const Bars = ({ widths, className = "bg-gray-300" }) => widths.map((w, i) => <span key={i} style={{ width: w }} className={`block h-1.5 rounded-full ${className}`} />);

/* ---------- Hero: a shopper's path across three phones ---------- */

function Phone({ className, children }) {
  return (
    <div className={`absolute rounded-[42px] border-2 border-[#57534e] bg-[#0c0a09] p-2.5 shadow-[0_30px_60px_rgba(0,0,0,0.6)] ${className}`}>
      <div className="relative h-full overflow-hidden rounded-[32px] bg-white pt-9 text-gray-900">
        <span className="absolute left-1/2 top-2.5 h-5 w-20 -translate-x-1/2 rounded-full bg-[#0c0a09]" />
        {children}
      </div>
    </div>
  );
}

const ProductScreen = () => (
  <>
    <div className="flex items-center justify-between px-4 pb-2"><ChevronLeft size={20} /><ShoppingBag size={18} /></div>
    <div className="mx-4 grid h-[170px] place-items-center rounded-2xl bg-gradient-to-br from-red-50 to-red-200"><span className="h-36 w-36"><Sneaker /></span></div>
    <div className="px-4 pt-4">
      <span className="flex items-center justify-between"><b className="text-[17px]">Street Runner</b><b className="text-[17px] text-red-600">₹2,499</b></span>
      <span className="mt-1.5 flex gap-0.5 text-amber-400">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={13} fill="currentColor" />)}</span>
      <span className="mt-4 flex gap-2">{[7, 8, 9, 10].map((n) => <span key={n} className={`grid h-9 w-9 place-items-center rounded-lg text-[13px] font-bold ${n === 8 ? "bg-gray-900 text-white" : "bg-gray-100"}`}>{n}</span>)}</span>
      <span className="mt-4 block rounded-xl bg-red-600 py-3 text-center text-[14px] font-bold text-white">Add to cart</span>
    </div>
  </>
);

const StoreScreen = () => (
  <>
    <div className="flex items-center justify-between px-5 pb-3"><Menu size={20} /><span className="flex items-center gap-1.5 text-[17px] font-bold"><SiShopify size={22} className={green} /> Your Store</span><Search size={18} /></div>
    <div className="relative mx-4 h-[164px] overflow-hidden rounded-2xl bg-[#e7e0da]">
      <Image src={photo("photo-1490481651871-ab68de25d43d")} alt="" fill sizes="280px" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#161110]/85 to-transparent" />
      <span className="absolute left-4 top-7 text-[23px] font-bold leading-[1.1] text-white">New<br />Collection</span>
      <span className="absolute bottom-5 left-4 rounded-lg bg-red-600 px-4 py-2 text-[12px] font-bold leading-none text-white">Shop now</span>
    </div>
    <div className="px-4 pt-4">
      <span className="flex items-center justify-between"><b className="text-[16px]">Best sellers</b><span className="text-[12px] font-semibold text-red-600">See all</span></span>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {[[Headphones, "Headphones", "₹3,999"], [Watch, "Smart watch", "₹4,499"]].map(([P, name, price]) => (
          <span key={name} className="rounded-xl border border-gray-100 p-2 shadow-sm"><span className="grid h-[92px] place-items-center rounded-lg bg-gray-100"><span className="h-20 w-20"><P /></span></span><b className="mt-2 block text-[13px]">{name}</b><span className="text-[13px] font-semibold text-red-600">{price}</span></span>
        ))}
      </div>
    </div>
  </>
);

const ConfirmedScreen = () => (
  <div className="flex flex-col items-center px-4 pt-5">
    <span className="grid h-[76px] w-[76px] place-items-center rounded-full bg-[#95bf47]/25"><span className={`grid h-14 w-14 place-items-center rounded-full bg-[#5e8e3e] text-white`}><Check size={32} strokeWidth={3} /></span></span>
    <b className="mt-3 text-[18px]">Order confirmed</b>
    <span className="mt-1 text-[12px] text-gray-500">Thank you for shopping!</span>
    <div className="mt-4 w-full space-y-3 rounded-xl bg-gray-100 p-3">
      {[[Sneaker, "Street Runner", "₹2,499"], [Headphones, "Headphones", "₹3,999"]].map(([P, name, price]) => <span key={name} className="flex items-center gap-2.5 text-[12px]"><span className="h-10 w-10 rounded-lg bg-white p-1"><P /></span><b>{name}</b><span className="ml-auto font-semibold">{price}</span></span>)}
      <span className="flex justify-between border-t border-gray-300 pt-2.5 text-[14px] font-bold"><span>Total</span><span className="text-red-600">₹6,498</span></span>
    </div>
    <span className="mt-4 w-full rounded-xl bg-gray-900 py-3 text-center text-[14px] font-bold text-white">Track order</span>
  </div>
);

function Chip({ Icon, title, text, tone, className }) {
  return (
    <div className={`${motion.card} absolute hidden items-center gap-3.5 whitespace-nowrap rounded-2xl bg-white py-3.5 pl-4 pr-6 text-gray-900 shadow-[0_6px_0_#7f1d1d,0_22px_36px_rgba(0,0,0,0.45)] xl:flex ${className}`}>
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white ${tone}`}><Icon size={25} /></span>
      <span><b className="block text-[17px] leading-tight">{title}</b><span className="text-[14px] text-gray-500">{text}</span></span>
    </div>
  );
}

/* Phones run past the bottom of the scene, where the hero's wave cuts them off. */
export function ShopperPhones() {
  return (
    <Stage width={700} height={490} className="mx-auto [--s:0.48] min-[420px]:[--s:0.55] sm:[--s:0.95] lg:mr-6 lg:[--s:0.68] xl:mr-12 xl:[--s:0.84] min-[1440px]:mr-10 min-[1440px]:[--s:0.9]">
      <div aria-hidden="true">
        <svg viewBox="0 0 700 470" fill="none" className={fill}>
          <defs><filter id="shopify-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="45" /></filter></defs>
          <ellipse cx="350" cy="330" rx="400" ry="210" fill="#dc2626" opacity="0.6" filter="url(#shopify-glow)" />
          <circle cx="350" cy="330" r="330" stroke="#ef4444" strokeWidth="2" strokeOpacity="0.55" /><circle cx="350" cy="330" r="430" stroke="#ef4444" strokeWidth="1.5" strokeOpacity="0.25" />
        </svg>
        <Phone className={`${motion.left} left-[-18px] top-[92px] h-[520px] w-[256px] -rotate-[9deg]`}><ProductScreen /></Phone>
        <Phone className={`${motion.right} left-[462px] top-[92px] h-[520px] w-[256px] rotate-[9deg]`}><ConfirmedScreen /></Phone>
        <Phone className={`${motion.center} left-[206px] top-[8px] h-[590px] w-[288px]`}><StoreScreen /></Phone>
        <Chip Icon={ShoppingBag} title="New order" text="2 items" tone="bg-red-600" className="left-[-84px] top-[44px] -rotate-3" />
        <Chip Icon={Truck} title="Ready to ship" text="Packed today" tone="bg-gray-900" className="left-[-96px] top-[356px] rotate-2" />
        <Chip Icon={CreditCard} title="Payment received" text="Card" tone="bg-[#5e8e3e]" className="left-[524px] top-[36px] rotate-3" />
        <span className={`${motion.card} absolute left-[650px] top-[330px] hidden h-[124px] w-[124px] -rotate-6 place-items-center rounded-[30px] bg-white shadow-[0_6px_0_#d6d3d1,0_22px_36px_rgba(0,0,0,0.45)] xl:grid`}><SiShopify size={78} className={green} /></span>
      </div>
    </Stage>
  );
}

/* ---------- Service pictures, each drawn in a 640 × 330 box ---------- */

const Brand = ({ size = 20 }) => <span className="flex items-center gap-1.5 font-bold italic leading-none text-gray-900" style={{ fontSize: size }}><SiShopify size={size * 1.25} className={green} /> shopify</span>;

const Tile = ({ className }) => <span data-tile className={`absolute grid h-[112px] w-[118px] place-items-center rounded-[26px] bg-white shadow-[0_16px_30px_rgba(69,10,10,0.22)] ${className}`}><SiShopify size={74} className={green} /></span>;

const ThemeScreen = () => (
  <div className="h-full bg-white px-5 pt-3">
    <div className="flex items-center"><Brand size={17} /><span className="ml-auto flex gap-3"><Bars widths={[26, 26, 18]} /></span></div>
    <div className="relative mt-3 h-[206px] overflow-hidden bg-[#e5e5df]">
      <Image src={photo("photo-1483985988355-763728e1935b")} alt="" fill sizes="420px" className="translate-x-[24%] object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#efefea] from-40% to-transparent to-65%" />
      <span className="absolute left-5 top-9 text-[29px] font-bold leading-[1.15] text-gray-900">New<br />Collection</span>
      <span className="absolute bottom-10 left-5 rounded-md bg-red-600 px-5 py-2.5 text-[13px] font-bold leading-none text-white">Shop Now</span>
    </div>
  </div>
);

const AppsScreen = () => (
  <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-white to-[#f5f5f4]">
    <span className="flex items-center gap-2.5 text-[33px] font-bold leading-none text-gray-900"><SiShopify size={46} className={green} /> App Store</span>
    <span className="mt-9 flex gap-6">
      {[[Star, "from-teal-400 to-teal-600"], [Mail, "from-sky-500 to-blue-700"], [BarChart3, "from-amber-400 to-orange-600"], [Users, "from-sky-700 to-slate-800"]].map(([Icon, tone]) => <span key={tone} className={`grid h-[60px] w-[60px] place-items-center rounded-xl bg-gradient-to-b text-white shadow-md ${tone}`}><Icon size={32} strokeWidth={2.4} /></span>)}
    </span>
  </div>
);

const UpdateScreen = () => (
  <div className="grid h-full place-items-center bg-[#f1f1ef]">
    <div className="flex h-[226px] w-[272px] flex-col items-center justify-center rounded-2xl bg-white shadow-lg">
      <SiShopify size={104} className={green} />
      <span className="mt-5 h-4 w-[206px] rounded-full bg-gray-300"><span className="block h-full w-[45%] rounded-full bg-[#14532d]" /></span>
      <span className="mt-3 text-[15px] font-semibold text-gray-700">Updating…</span>
    </div>
  </div>
);

const laptops = {
  theme: {
    blob: "M36 70 C50 -6 140 -10 236 10 C340 32 420 16 504 58 C584 98 616 186 610 246 C602 312 556 332 480 326 L80 322 C52 250 18 140 36 70Z",
    lid: [[161, 33], [558, 52], [533, 314], [131, 298]], deck: [[131, 292], [533, 308], [490, 332], [4, 312]], plant: 42, pot: "#f1eeec", Screen: ThemeScreen,
  },
  apps: {
    blob: "M20 220 C-20 130 20 20 130 4 C230 -10 330 20 430 20 C540 30 630 130 632 200 C630 280 590 320 500 322 C380 330 260 316 140 310 C70 304 40 270 20 220Z",
    lid: [[160, 14], [568, 39], [540, 316], [133, 283]], deck: [[133, 278], [540, 310], [486, 330], [40, 300]], plant: 92, pot: "#7c4a30", room: true, Screen: AppsScreen,
  },
  updates: {
    blob: "M30 250 C0 170 20 30 120 6 C260 -10 380 10 480 16 C590 24 640 90 636 160 C630 240 580 300 480 304 C360 316 220 290 110 300 C60 300 40 280 30 250Z",
    lid: [[143, 10], [510, 10], [526, 266], [163, 280]], deck: [[163, 275], [526, 261], [612, 274], [270, 304]], plant: 574, pot: "#9a5a38", room: true, Screen: UpdateScreen,
  },
};

const leaves = [[-44, 96], [-30, 62], [-10, 44], [12, 46], [32, 64], [46, 98], [-38, 128], [40, 130], [0, 72]];

function Laptop({ scene }) {
  const { blob, lid, deck, plant, pot, room, Screen } = laptops[scene];
  const id = `shopify-${scene}`;
  return (
    <>
      <svg viewBox="0 0 640 330" className={fill}>
        <defs>
          <clipPath id={`${id}-clip`}><path d={blob} /></clipPath>
          <linearGradient id={`${id}-room`} x1="0" y1="0" x2="1" y2="0.3"><stop offset="0.25" stopColor="#f9b9bb" /><stop offset="0.75" stopColor="#e3dcd6" /></linearGradient>
          <linearGradient id={`${id}-deck`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a8a29e" /><stop offset="1" stopColor="#e7e5e4" /></linearGradient>
          <filter id={`${id}-shade`} x="-20%" y="-60%" width="140%" height="260%"><feGaussianBlur stdDeviation="8" /></filter>
        </defs>
        <g clipPath={`url(#${id}-clip)`}>
          <rect x="-20" y="-20" width="680" height="370" fill={room ? `url(#${id}-room)` : "#f9b9bb"} />
          {room && <rect x="-20" y="262" width="680" height="90" fill="#d9b595" />}
        </g>
        {leaves.map(([x, y], i) => <path key={i} d={`M${plant - 4} 204 Q${plant + x / 2 - 14} ${(204 + y) / 2} ${plant + x} ${y + 22} Q${plant + x / 2 + 14} ${(204 + y) / 2 + 14} ${plant + 4} 204Z`} fill={["#4d8a3a", "#6fae4b", "#3f7331"][i % 3]} />)}
        <path d={`M${plant - 38} 200 H${plant + 38} L${plant + 30} 282 Q${plant + 28} 290 ${plant + 20} 290 H${plant - 20} Q${plant - 28} 290 ${plant - 30} 282Z`} fill={pot} />
        <path d={`M${plant - 38} 200 H${plant + 38} L${plant + 37} 212 H${plant - 37}Z`} fill="#000" opacity="0.1" />
        <path d={roundedPath(deck.map(([x, y]) => [x, y + 12]), 8)} fill="#450a0a" opacity="0.35" filter={`url(#${id}-shade)`} />
        <path d={roundedPath(deck.map(([x, y]) => [x, y + 7]), 8)} fill="#44403c" /><path d={roundedPath(deck, 8)} fill={`url(#${id}-deck)`} />
      </svg>
      <div className="absolute left-0 top-0 rounded-[18px] bg-[#1c1917] p-3.5" style={onQuad(460, 300, lid)}>
        <div className="h-full overflow-hidden rounded-[5px]"><Screen /></div>
      </div>
    </>
  );
}

const sideBlob = "M30 130 C0 40 60 0 140 8 C260 20 380 -10 480 2 C570 16 630 140 634 210 C632 280 580 316 520 320 L90 300 C60 250 50 190 30 130Z";

const Bag = () => <svg viewBox="0 0 100 100" className="h-full w-full" fill="none"><path d="M34 40 V28 C34 10 66 10 66 28 V40" stroke="#1c1917" strokeWidth="6" /><path d="M14 38 H86 L92 88 H8Z" fill="#292524" /><path d="M14 38 H86 L87 46 H13Z" fill="#57534e" /></svg>;

function Inventory() {
  return (
    <>
      <svg viewBox="0 0 640 330" className={fill}><path d={sideBlob} fill="#f9b9bb" /></svg>
      <div className="absolute left-0 top-0 flex flex-col overflow-hidden rounded-[14px] bg-[#1f2937] shadow-[0_20px_36px_rgba(69,10,10,0.25)]" style={onQuad(480, 290, [[50, 24], [540, 22], [532, 312], [76, 306]])}>
        <div className="flex h-9 shrink-0 items-center gap-2.5 px-4"><SiShopify size={17} className="text-[#95bf47]" /><Bars widths={[60]} className="bg-white/40" /></div>
        <div className="flex flex-1">
          <div className="w-9 space-y-5 pl-3.5 pt-5"><Bars widths={[10, 10, 10, 10]} className="bg-white/50" /></div>
          <div className="flex-1 rounded-tl-[10px] bg-white px-5 pt-4">
            <b className="text-[18px] leading-none text-gray-900">Products</b>
            <div className="mt-2 divide-y divide-gray-200">
              {[[Sneaker, "Street Runner", "24 in stock"], [Headphones, "Headphones", "18 in stock"], [Bag, "Leather bag", "12 in stock"]].map(([P, name, stock]) => (
                <span key={name} className="flex items-center gap-4 py-2"><span className="h-3.5 w-3.5 rounded border-2 border-gray-300" /><span className="h-[50px] w-[52px] rounded-lg bg-gray-100 p-1.5"><P /></span><span><b className="block text-[14px] text-gray-900">{name}</b><span className="text-[12px] text-gray-500">{stock}</span></span><span className="ml-auto rounded-lg bg-[#bbf7d0] px-3.5 py-1.5 text-[12px] font-bold text-[#14532d]">Active</span></span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Tile className="left-[466px] top-[2px]" />
    </>
  );
}

function Checkout() {
  const row = "flex items-center gap-3.5 px-4 py-3 text-[15px] font-bold text-gray-900";
  const dot = (on) => <span className={`h-4 w-4 rounded-full border-2 ${on ? "border-[5px] border-gray-900" : "border-gray-300"}`} />;
  return (
    <>
      <svg viewBox="0 0 640 330" className={fill}><path d="M60 92 C160 40 300 30 380 6 C480 -16 600 -12 616 70 C630 150 606 230 596 290 C560 330 480 310 400 314 L60 300 C0 262 -8 160 60 92Z" fill="#f9b9bb" /></svg>
      <div className="absolute left-[52px] top-[14px] h-[300px] w-[514px] rounded-[18px] bg-white px-8 pt-5 shadow-[0_20px_36px_rgba(69,10,10,0.2)]">
        <b className="text-[24px] leading-none text-gray-900">Checkout</b>
        <div className="mt-5 flex w-[360px] items-start">
          {["Cart", "Information", "Payment"].map((t, i) => (
            <span key={t} className="relative flex flex-1 flex-col items-center text-[12px] font-semibold text-gray-600">
              {i > 0 && <span className="absolute right-1/2 top-[7px] h-0.5 w-full bg-gray-300" />}
              <span className={`relative z-10 h-4 w-4 rounded-full border-[3px] ${i < 2 ? "border-gray-900 bg-gray-900" : "border-red-600 bg-white"}`} /><span className="mt-1.5">{t}</span>
            </span>
          ))}
        </div>
        <div className="mt-4 divide-y divide-gray-200 rounded-xl border border-gray-200">
          <span className={row}>{dot(true)} Credit / Debit Card <span className="ml-auto flex items-center gap-2.5"><span className="grid h-6 w-10 place-items-center rounded bg-[#1434cb] text-white"><SiVisa size={30} /></span><svg viewBox="0 0 40 24" className="h-6 w-10"><circle cx="14" cy="12" r="11" fill="#eb001b" /><circle cx="26" cy="12" r="11" fill="#f79e1b" fillOpacity="0.88" /></svg></span></span>
          <span className={row}>{dot()} <SiPaypal size={19} className="text-[#003087]" /><span className="-ml-2 italic text-[#003087]">Pay<span className="text-[#0079c1]">Pal</span></span></span>
          <span className={row}>{dot()} <span className="italic tracking-tight text-gray-600">UPI</span><svg viewBox="0 0 14 16" className="-ml-2 h-4"><path d="M2 0 L8 8 L0 16Z" fill="#f47920" /><path d="M6 0 L13 8 L4 16Z" fill="#1b8a3f" /></svg></span>
        </div>
      </div>
      <Tile className="left-[478px] top-[8px]" />
    </>
  );
}

export function ServiceArt({ scene }) {
  return (
    <Stage width={640} height={330} className="mx-auto [--s:0.53] min-[420px]:[--s:0.58] sm:[--s:1] lg:[--s:0.72] xl:[--s:0.94]">
      <div aria-hidden="true">{scene === "inventory" ? <Inventory /> : scene === "checkout" ? <Checkout /> : <Laptop scene={scene} />}</div>
    </Stage>
  );
}
