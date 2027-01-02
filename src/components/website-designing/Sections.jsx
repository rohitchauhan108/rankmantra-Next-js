"use client";

import { ChartNoAxesColumnIncreasing, PanelsTopLeft, Settings, ShieldCheck, UserRound } from "lucide-react";
import { CheckList } from "@/components/seo/Sections";
import { Grid } from "@/components/wordpress-development/shapes";
import { ServicePicture } from "./Art";

const red = "text-red-600";
const bigHeading = "text-3xl leading-[1.15] text-gray-900 sm:text-4xl lg:text-5xl lg:leading-[1.15]";

export function Intro() {
  return (
    <section className="bg-white px-5 pb-16 pt-4 sm:px-8 lg:pb-20">
      <div data-motion="intro" className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-16 lg:px-8">
        <h2 className={bigHeading}>Designing Websites <br />that Grow <span className={red}>Your <br className="hidden lg:block" />Business</span></h2>
        <p className="text-base leading-relaxed text-gray-600 lg:border-l-[6px] lg:border-gray-200 lg:py-4 lg:pl-16 lg:text-lg lg:leading-relaxed">
          Your website is the first point of contact for potential customers. We create custom website designs that not
          only look great but also deliver a seamless experience, build trust, and drive meaningful results for your business.
        </p>
      </div>
    </section>
  );
}

const services = [
  {
    scene: "ux", Icon: UserRound, title: <>User Experience <br /><span className={red}>(UX)</span> Design</>,
    text: "We design intuitive and engaging user experiences that make it easy for your visitors to browse, interact, and take action.",
    points: ["User-friendly & goal-oriented design", "Better engagement & conversions"],
  },
  {
    scene: "ui", Icon: PanelsTopLeft, title: <>User Interface <br /><span className={red}>(UI)</span> Design</>,
    text: "We craft clean, modern, and visually appealing interfaces that reflect your brand and create a lasting impression.",
    points: ["Brand-focused & modern layouts", "Consistent and visually striking design"],
  },
  {
    scene: "security", Icon: ShieldCheck, title: "Security",
    text: "We build secure websites with best practices to protect your data, users, and business from potential threats.",
    points: ["Secure and up-to-date setup", "Protection against common risks"],
  },
  {
    scene: "analytics", Icon: ChartNoAxesColumnIncreasing, title: "Analytics & Testing",
    text: "We analyze user behavior, test performance, and make data-driven improvements to ensure your website delivers the best results.",
    points: ["Performance & user behavior analysis", "Continuous testing & optimization"],
  },
  {
    scene: "maintenance", Icon: Settings, title: "Maintenance",
    text: "We keep your website running smoothly with regular updates, security checks, and ongoing technical support.",
    points: ["Regular updates & backups", "Quick issue resolution & support"],
  },
];

export function Services() {
  const line = <span aria-hidden="true" className="hidden h-[3px] w-[90px] shrink-0 rounded-full bg-red-400 xl:block" />;
  return (
    <section className="relative overflow-hidden bg-white px-5 pb-28 pt-2 sm:px-8 sm:pb-36 lg:pb-44">
      <Grid />
      <div className="relative">
        <div data-motion="title" className="flex items-center justify-center gap-9">
          {line}
          <h2 className={`text-center ${bigHeading}`}>Our <span className={red}>Website Designing</span> Services</h2>
          {line}
        </div>
        <ul className="mx-auto mt-14 max-w-7xl space-y-16 lg:mt-16 lg:space-y-14">
          {services.map(({ scene, Icon, title, text, points }, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={scene} data-motion="split" className="mx-auto grid max-w-[540px] items-center gap-10 lg:max-w-none lg:grid-cols-2 lg:gap-14 xl:gap-20">
                <div className={flip ? "lg:order-2" : ""}><ServicePicture scene={scene} flip={flip} /></div>
                <div className={flip ? "lg:pl-6" : ""}>
                  <h3 className="flex items-center gap-5 text-3xl font-bold leading-[1.15] text-gray-900 sm:text-4xl lg:text-3xl xl:text-[2.6rem] xl:leading-[1.15]">
                    <span aria-hidden="true" className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-red-50 text-red-600 shadow-[0_8px_18px_rgba(220,38,38,0.18)] sm:h-20 sm:w-20"><Icon className="h-8 w-8 sm:h-10 sm:w-10" strokeWidth={1.8} /></span>
                    <span>{title}</span>
                  </h3>
                  <p className="mt-5 max-w-[32rem] text-base leading-relaxed text-gray-600 xl:text-lg xl:leading-relaxed">{text}</p>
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
