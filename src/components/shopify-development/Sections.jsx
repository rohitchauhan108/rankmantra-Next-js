"use client";

import { CalendarCheck, Layers, Rocket } from "lucide-react";
import { CheckList } from "@/components/seo/Sections";
import { Grid } from "@/components/wordpress-development/shapes";
import { ServiceArt } from "./Art";

const red = "text-red-600";
const bigHeading = "text-3xl leading-[1.15] text-gray-900 sm:text-4xl lg:text-5xl lg:leading-[1.15]";

const Line = ({ flip }) => <span aria-hidden="true" className={`hidden h-[3px] w-[110px] shrink-0 rounded-full from-transparent to-red-400 lg:block ${flip ? "bg-gradient-to-l" : "bg-gradient-to-r"}`} />;

export function Intro() {
  return (
    <section className="bg-white px-5 pb-16 pt-4 sm:px-8 lg:pb-20">
      <div data-motion="intro" className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-16 lg:px-8">
        <h2 className={bigHeading}>Build a Powerful <br />E-commerce Store <br />with <span className={red}>Shopify</span></h2>
        <p className="text-base leading-relaxed text-gray-600 lg:border-l-[6px] lg:border-gray-200 lg:py-2 lg:pl-16 lg:text-lg lg:leading-relaxed">
          We specialize in delivering custom Shopify development services tailored to your business goals. From store setup
          and theme customization to app integrations and performance optimization, we create Shopify stores that are
          visually stunning, easy to manage, and built for growth.
        </p>
      </div>
    </section>
  );
}

const services = [
  {
    scene: "theme", title: ["Custom Shopify", "Theme Design"],
    text: "We craft unique, brand-focused Shopify themes that look stunning, are mobile-responsive, and deliver a seamless shopping experience.",
    points: ["Custom & brand-aligned design", "Fully responsive (desktop, tablet, mobile)"],
  },
  {
    scene: "inventory", title: ["Product &", "Inventory Setup"],
    text: "We help you organize your products, categories, variants, and inventory for a smooth and efficient shopping experience.",
    points: ["Product upload & categorization", "Inventory management & optimization"],
  },
  {
    scene: "apps", title: ["Shopify App", "Integrations"],
    text: "We integrate the right Shopify apps to extend your store's functionality, from marketing and analytics to automation and customer support.",
    points: ["Third-party app setup & configuration", "Payment, marketing & CRM integrations"],
  },
  {
    scene: "checkout", title: ["Payment &", "Checkout Optimization"],
    text: "We set up secure payment gateways and optimize the checkout process to reduce cart abandonment and increase conversions.",
    points: ["Multiple payment gateway integration", "Streamlined & user-friendly checkout"],
  },
  {
    scene: "updates", title: ["Ongoing Support &", "Updates"],
    text: "We provide continuous support, maintenance, and regular updates to keep your Shopify store secure, up-to-date, and performing at its best.",
    points: ["Technical support & troubleshooting", "Store updates & performance monitoring"],
  },
];

export function Services() {
  return (
    <section data-motion="services" className="relative overflow-hidden bg-white px-5 pb-24 sm:px-8 lg:pb-32">
      <Grid />
      <div className="relative mx-auto max-w-7xl">
        <div data-motion="services-title" className="flex items-center justify-center gap-8">
          <Line />
          <h2 className={`text-center ${bigHeading}`}>Our <span className={red}>Shopify</span> Development Services</h2>
          <Line flip />
        </div>
        <ul className="mt-12 space-y-16 lg:mt-14 lg:space-y-10">
          {services.map(({ scene, title, text, points }, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={scene} data-row className={`mx-auto grid max-w-[640px] items-center gap-8 lg:max-w-none lg:gap-12 xl:gap-20 ${flip ? "lg:grid-cols-[1fr_auto]" : "lg:grid-cols-[auto_1fr]"}`}>
                <div className={flip ? "lg:order-2" : ""}><ServiceArt scene={scene} /></div>
                <div className={flip ? "lg:pl-4" : ""}>
                  <h3 className="text-3xl font-bold leading-[1.15] text-gray-900 sm:text-4xl lg:text-3xl xl:text-[2.6rem] xl:leading-[1.15]">{title[0]} <br /><span className={red}>{title[1]}</span></h3>
                  <p className="mt-4 max-w-[31rem] text-base leading-relaxed text-gray-600 xl:text-lg xl:leading-relaxed">{text}</p>
                  <CheckList items={points} />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const steps = [
  { title: "Schedule a Call", text: "Discuss your business goals and Shopify requirements.", Icon: CalendarCheck },
  { title: "Get Your Plan", text: "Receive a tailored Shopify solution and project roadmap.", Icon: Layers },
  { title: "Launch & Grow", text: "We build, launch, and support your store for long-term growth.", Icon: Rocket },
];

export function Steps() {
  return (
    <section className="bg-white px-5 pb-12 pt-6 sm:px-8 lg:pb-14">
      <div data-motion="steps-title" className="flex items-start justify-center gap-9">
        <span className="pt-7"><Line /></span>
        <h2 className={`text-center ${bigHeading}`}>3-Steps to Make Your Business <br className="hidden sm:block" />an <span className={red}>Online Powerhouse</span></h2>
        <span className="pt-7"><Line flip /></span>
      </div>
      <ol data-motion="steps" className="mx-auto mt-16 grid max-w-[78rem] gap-14 md:grid-cols-3 md:gap-12 lg:gap-[76px]">
        {steps.map(({ title, text, Icon }, i) => (
          <li key={title} className="relative flex flex-col items-center rounded-[28px] border border-[#f3ece8] bg-gradient-to-b from-[#fdf8f7] to-white px-5 pb-8 pt-10 text-center shadow-[0_16px_30px_-10px_rgba(127,29,29,0.18)]">
            <span className="absolute -top-7 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-red-500 to-red-700 text-xl font-bold text-white shadow-[0_4px_0_#7f1d1d]">{i + 1}</span>
            <Icon size={46} strokeWidth={1.9} aria-hidden="true" className={red} />
            <h3 className="mt-3 text-xl font-bold text-gray-900 lg:text-2xl">{title}</h3>
            <p className="mt-2 max-w-[18rem] leading-relaxed text-gray-600">{text}</p>
            {i < steps.length - 1 && (
              <svg aria-hidden="true" viewBox="0 0 64 14" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="absolute left-[calc(100%+4px)] top-1/2 hidden w-10 -translate-y-1/2 md:block lg:left-[calc(100%+6px)] lg:w-16">
                <path d="M2 7 H56" strokeDasharray="5 6" /><path d="M55 1 L62 7 L55 13" />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
