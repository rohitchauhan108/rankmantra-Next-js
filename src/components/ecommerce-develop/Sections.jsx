"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarCheck, CodeXml, GraduationCap, Layers, Monitor, Rocket } from "lucide-react";
import { SiShopify, SiWordpress } from "react-icons/si";
import { focusRing, scrollToContact } from "@/components/web-develop/ui";
import { CheckList } from "@/components/seo/Sections";
import { Grid, primaryButton } from "@/components/wordpress-development/shapes";
import { SalesLaptop, StoreDevices } from "./Art";

const heading = "text-3xl leading-[1.15] text-gray-900 sm:text-4xl xl:text-[2.75rem] xl:leading-[1.15]";
const red = "text-red-600";

const services = [
  { name: "Mern Stack", Icon: Layers, tone: red, href: "/web-develop/" },
  { name: "WordPress", Icon: SiWordpress, tone: "text-[#21759b]", href: "/wordpress-development/" },
  { name: "PHP", Icon: CodeXml, tone: red, href: "/web-develop/" },
  { name: "Shopify", Icon: SiShopify, tone: "text-[#7ab55c]", href: "/shopify-development/" },
  { name: "Web", Icon: Monitor, tone: red, href: "/web-develop/" },
];

export function Services() {
  return (
    <section className="bg-white px-5 pb-16 pt-4 sm:px-8 lg:pb-20">
      <div className="mx-auto max-w-7xl">
        <div data-motion="intro" className="grid gap-6 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-24 lg:px-6">
          <h2 className="text-3xl leading-[1.15] text-gray-900 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
            Services<br /><span className={red}>We Provide</span>
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-gray-600 lg:border-l-2 lg:border-gray-200 lg:py-4 lg:pl-20 lg:text-lg">
            End-to-end e-commerce solutions to build, customize, and grow your online store with the right technology and expertise.
          </p>
        </div>
        <ul data-motion="row" className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-7">
          {services.map(({ name, Icon, tone, href }) => (
            <li key={name} className="last:col-span-2 sm:last:col-span-1">
              <Link
                href={href}
                className={`flex h-full flex-col items-center rounded-[28px] border border-[#f3ece8] bg-white px-4 py-7 text-center font-bold leading-snug text-gray-900 shadow-[0_16px_30px_-10px_rgba(127,29,29,0.16)] transition hover:-translate-y-1 hover:border-red-200 ${focusRing}`}
              >
                <Icon size={56} strokeWidth={1.8} aria-hidden="true" className={`mb-5 ${tone}`} />
                {name}<br />Development
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const faces = ["1494790108377-be9c29b29330", "1507003211169-0a1dd7228f2d", "1438761681033-6461ffad8d80", "1500648767791-00dcc994a43e"];

export function Delivered() {
  return (
    <section className="bg-white px-5 pb-24 pt-4 text-center sm:px-8 lg:pb-28">
      <div data-motion="parts" className="relative mx-auto max-w-[800px]">
        <svg data-move="fade 800" aria-hidden="true" viewBox="0 0 800 84" fill="none" className="absolute inset-x-0 top-0 hidden h-[84px] w-full sm:block">
          <path d="M8 80 C40 50 80 40 130 40 H670 C720 40 760 50 792 80" stroke="#a8a29e" strokeWidth="2" strokeDasharray="7 7" />
        </svg>
        <div data-motion="row" className="relative flex justify-center gap-4 sm:gap-12">
          {faces.map((id) => (
            <Image key={id} src={`https://images.unsplash.com/photo-${id}?q=80&w=170&h=170&fit=crop&crop=faces`} alt="" width={84} height={84} className="h-16 w-16 rounded-full border-4 border-white object-cover sm:h-[84px] sm:w-[84px]" />
          ))}
        </div>
      </div>
      <h2 data-motion="rise" className="mt-9 text-3xl leading-[1.2] text-gray-900 sm:text-4xl lg:text-5xl lg:leading-[1.2]">
        100+ E-commerce are Done by using the <span className={`block ${red}`}>Web Development Technologies</span>
      </h2>
      <div data-motion="rise" className="relative mx-auto mt-9 w-fit">
        <button type="button" onClick={scrollToContact} className={`${primaryButton} focus-visible:outline-red-600`}>
          Contact Us <ArrowUpRight size={18} aria-hidden="true" />
        </button>
        <svg data-move="openRight 500" aria-hidden="true" viewBox="0 0 28 28" className="absolute -right-8 -top-4 h-7 w-7" stroke="#ef4444" strokeWidth="3" strokeLinecap="round"><path d="M4 14 L12 4 M10 22 L24 19" /></svg>
        <svg data-move="openLeft 500" aria-hidden="true" viewBox="0 0 28 28" className="absolute -bottom-5 -left-8 h-7 w-7" stroke="#ef4444" strokeWidth="3" strokeLinecap="round"><path d="M4 8 L18 9 M14 24 L24 14" /></svg>
      </div>
    </section>
  );
}

export function Transform() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAF7F5] to-white px-5 pb-20 pt-10 sm:px-8 lg:pb-24">
      <Grid />
      <div data-motion="split" className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[auto_1fr]">
        <SalesLaptop />
        <div>
          <h2 className={heading}>How Our Web Application Services <span className={red}>Transform Your&nbsp;Business</span></h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600 md:text-lg">
            We build e-commerce web applications that help you start selling online quickly and grow with confidence. From a
            solid, scalable foundation to modern features and seamless performance, our solutions are designed to boost sales
            and improve customer experience.
          </p>
          <CheckList items={["Custom, scalable store development", "SEO-friendly and performance optimized", "Easy product, order, and inventory management", "Integration with secure payment gateways"]} />
          <Link href="/contact-us/" className={`mt-7 inline-flex items-center gap-2 text-lg font-bold text-red-600 hover:text-red-800 ${focusRing}`}>
            Contact Us <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Responsive() {
  return (
    <section className="bg-white px-5 pb-20 sm:px-8 sm:pb-24 lg:pb-32">
      <div data-motion="panel" className="relative mx-auto grid max-w-[82rem] items-center gap-12 overflow-hidden rounded-[36px] bg-gradient-to-br from-red-50 to-[#fdeaea] px-5 py-12 sm:px-10 lg:grid-cols-[1fr_auto] lg:gap-8 lg:px-12 lg:py-10 xl:px-16">
        <Grid />
        <div className="relative">
          <h2 className={heading}>Responsive<br /><span className={red}>Web Design</span></h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-600 md:text-lg">
            A responsive e-commerce website ensures a seamless shopping experience on every device — from desktops to tablets
            and smartphones. We design and develop mobile-friendly stores that look great, load fast, and convert better.
          </p>
          <CheckList items={["Mobile-first, user-friendly design", "Consistent experience across devices", "Faster loading and better performance", "Higher engagement and conversions"]} />
        </div>
        <div className="relative"><StoreDevices /></div>
      </div>
    </section>
  );
}

const steps = [
  { title: "Schedule a Call", text: "Tell us about your e-commerce goals and requirements.", Icon: CalendarCheck },
  { title: "Get Your Plan", text: "Receive a tailored solution with the right features and technology.", Icon: GraduationCap },
  { title: "Win Online", text: "We build, launch, and help you grow your online store with ongoing support.", Icon: Rocket },
];

/* Pulled up over the section before it, so the wavy top edge has something to cut into.
   `roundIcons` puts each icon in a red circle; an empty `cta` leaves the button out. */
export function Steps({ items = steps, cta = "View Plans", topGlow = false, roundIcons = false }) {
  const wave = "absolute inset-x-0 h-[50px] w-full sm:h-[70px] lg:h-[90px]";
  return (
    <section className="relative -mt-[50px] text-white sm:-mt-[70px] lg:-mt-[90px]">
      <svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" className={`${wave} top-0`}>
        <path d="M1180 60 C1300 50 1380 30 1440 2 V91 H1100Z" fill="#fecaca" />
        <path d="M0 2 C60 34 130 54 220 54 C380 54 520 14 720 14 C920 14 1100 54 1250 54 C1330 54 1390 38 1440 20 V91 H0Z" fill="#161110" />
      </svg>
      <div className="pt-[49px] sm:pt-[69px] lg:pt-[89px]">
        <div className="relative bg-[#161110] px-5 pb-28 sm:px-8 sm:pb-36 lg:pb-40">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
            <Grid dark />
            {topGlow && <span className="absolute -left-64 top-32 h-72 w-96 rounded-full bg-red-600/50 blur-3xl" />}
            <span className="absolute -bottom-40 -left-48 h-[30rem] w-[30rem] rounded-full bg-red-600/60 blur-3xl" />
            <span className="absolute -bottom-40 -right-48 h-[30rem] w-[30rem] rounded-full bg-red-600/60 blur-3xl" />
          </div>
          <div className="relative mx-auto max-w-7xl">
            <h2 data-motion="rise" className="text-center text-3xl leading-[1.2] text-white sm:text-4xl lg:text-5xl lg:leading-[1.2]">
              3-Steps to Make Your Business <br className="hidden sm:block" />an <span className="text-red-500">Online Powerhouse</span>
            </h2>
            <ol data-motion="row" className="mt-16 grid gap-14 md:grid-cols-3 md:gap-10 lg:gap-[72px]">
              {items.map(({ title, text, Icon }, i) => (
                <li key={title} className="relative flex flex-col items-center rounded-[28px] border border-white/15 bg-white/[0.07] px-6 pb-12 pt-4 text-center">
                  <span className={`absolute grid place-items-center rounded-full font-bold ${roundIcons ? "-top-[54px] z-10 h-9 w-9 bg-white text-red-600" : "-top-8 h-11 w-11 bg-red-600 text-lg"}`}>{i + 1}</span>
                  <span className={`grid h-20 w-20 place-items-center ${roundIcons ? "-mt-11 rounded-full bg-gradient-to-br from-red-500 to-red-700 text-white shadow-[0_5px_0_#7f1d1d]" : "rounded-[22px] bg-gradient-to-b from-white to-red-100 text-red-600 shadow-[0_6px_0_#7f1d1d]"}`}>
                    <Icon size={42} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <h3 className="mt-7 text-xl font-bold text-white lg:text-2xl">{title}</h3>
                  <p className="mt-3 max-w-[17rem] leading-relaxed text-red-100/80">{text}</p>
                  {i < items.length - 1 && <ArrowRight data-link aria-hidden="true" size={30} className="absolute left-[calc(100%+5px)] top-1/2 hidden -translate-y-1/2 text-red-500 md:block lg:left-[calc(100%+21px)]" />}
                </li>
              ))}
            </ol>
            {cta && (
              <div data-motion="rise" className="relative mt-8 text-center md:-mt-5">
                <button type="button" onClick={scrollToContact} className={`${primaryButton} focus-visible:outline-white`}>
                  {cta} <ArrowUpRight size={18} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
          <svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" className={`${wave} -bottom-px`}>
            <path d="M0 56 C80 26 130 8 220 12 C320 16 400 38 500 40 L440 91 H0Z M940 44 C1060 2 1240 40 1440 50 V91 H960Z" fill="#fca5a5" opacity="0.6" />
            <path d="M0 76 C80 48 140 28 240 28 C360 28 430 40 590 42 C760 44 940 22 1080 24 C1220 26 1290 70 1440 62 V91 H0Z" fill="#fff" />
          </svg>
        </div>
      </div>
    </section>
  );
}
