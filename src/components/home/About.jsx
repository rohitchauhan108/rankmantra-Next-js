"use client";

import React, { useState } from "react";
import Link from "next/link";
import CtaButton from "../ui/CtaButton";
import { BsPeople, BsGraphUpArrow } from "react-icons/bs";
import {
  FiSearch,
  FiTarget,
  FiShare2,
  FiMonitor,
  FiBarChart2,
  FiGlobe,
  FiArrowRight,
  FiAward,
  FiCpu,
  FiFileText,
  FiPhoneCall,
} from "react-icons/fi";
import { Reveal, TiltCard } from "./fx";

const topIcons = [
  { Icon: FiSearch, label: "SEO", tone: "border-red-500" },
  { Icon: FiTarget, label: "PPC", tone: "border-[#7A6960]" },
  { Icon: FiShare2, label: "Social Media", tone: "border-red-400" },
  { Icon: FiMonitor, label: "Web Development", tone: "border-[#7A6960]" },
  { Icon: FiBarChart2, label: "Analytics", tone: "border-red-500" },
  { Icon: FiGlobe, label: "Global Reach", tone: "border-[#7A6960]" },
];

const services = [
  {
    Icon: FiSearch,
    title: "SEO Services",
    desc: "Rank higher on Google and turn searches into steady leads.",
    tags: ["On-Page", "Local", "Technical"],
    href: "/seo",
    progress: 75,
  },
  {
    Icon: FiTarget,
    title: "Pay Per Click",
    desc: "Targeted ad campaigns that make every rupee of budget count.",
    tags: ["Google Ads", "Meta Ads"],
    href: "/pay-per-click",
    progress: 60,
  },
  {
    Icon: FiShare2,
    title: "Social Media",
    desc: "Content and campaigns that build engagement and brand trust.",
    tags: ["Instagram", "Facebook", "LinkedIn"],
    href: "/social-media",
    progress: 70,
  },
  {
    Icon: FiMonitor,
    title: "Web Development",
    desc: "Fast, modern websites built to convert visitors into clients.",
    tags: ["WordPress", "Shopify", "Custom"],
    href: "/web-develop",
    progress: 85,
  },
];

const features = [
  { Icon: FiCpu, title: "Smart & AI-driven", text: "Modern tools and data guide every campaign." },
  { Icon: FiFileText, title: "Transparent reports", text: "See exactly what your budget earns." },
  { Icon: FiAward, title: "Built for results", text: "Leads and sales, not vanity metrics." },
];

const RING = 207; // circumference of the r=33 progress ring

const About = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <section
        id="about"
        className="relative w-full bg-white py-20 lg:py-24 px-6 lg:px-16 overflow-hidden border-b border-orange-100"
      >
        <div aria-hidden="true" className="absolute top-16 left-10 w-80 h-80 bg-red-600/5 rounded-full blur-3xl" />
        <div aria-hidden="true" className="absolute bottom-12 right-10 w-96 h-96 bg-[#7A6960]/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 items-center gap-12 lg:gap-16 secondary-font">
          {/* Left: service stack */}
          <Reveal className="lg:col-span-5">
            <div className="relative rounded-[28px] bg-gradient-to-br from-red-50/80 via-white to-[#FAF7F5] border border-gray-100 p-4 sm:p-6 shadow-[0_25px_60px_-20px_rgba(122,105,96,0.3)]">
              <div className="flex items-center justify-between gap-2 px-1">
                {topIcons.map(({ Icon, label, tone }, i) => (
                  <div
                    key={label}
                    title={label}
                    className={`w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white flex items-center justify-center shadow-[0_8px_18px_-6px_rgba(122,105,96,0.35)] border-b-[3px] ${tone} animate-[floatY_4s_ease-in-out_infinite]`}
                    style={{ animationDelay: `${i * 0.25}s` }}
                  >
                    <Icon className="text-red-600" size={20} />
                  </div>
                ))}
              </div>

              <div className="relative mt-6 flex flex-col gap-4">
                <div aria-hidden="true" className="hidden sm:block absolute left-[3.25rem] top-10 bottom-10 border-l-2 border-dashed border-red-200" />

                {services.map((item, i) => (
                  <div key={item.title} className={`relative ${i % 2 === 1 ? "sm:ml-10" : ""}`}>
                    {i % 2 === 1 && (
                      <span aria-hidden="true" className="hidden sm:block absolute -left-[1.35rem] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-red-500 ring-4 ring-red-100" />
                    )}
                    <TiltCard max={6} className="rounded-2xl">
                      <div className="group flex items-center gap-4 rounded-2xl bg-white border border-gray-100 p-4 shadow-[0_12px_30px_-14px_rgba(122,105,96,0.35)] hover:shadow-[0_18px_40px_-14px_rgba(220,38,38,0.35)] transition-shadow">
                        <div className="relative shrink-0 w-16 h-16">
                          <svg viewBox="0 0 72 72" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden="true">
                            <circle cx="36" cy="36" r="33" fill="none" stroke="#fee2e2" strokeWidth="3" />
                            <circle
                              cx="36" cy="36" r="33" fill="none" stroke="#dc2626" strokeWidth="3" strokeLinecap="round"
                              strokeDasharray={RING}
                              strokeDashoffset={RING - (RING * item.progress) / 100}
                            />
                          </svg>
                          <div className="absolute inset-[7px] rounded-full bg-gradient-to-br from-[#FAF7F5] to-red-50 flex items-center justify-center">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-500 to-red-700 text-white flex items-center justify-center shadow-md shadow-red-600/30 group-hover:scale-110 transition-transform">
                              <item.Icon size={18} />
                            </div>
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-bold tracking-wider text-red-600">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <h3 className="text-lg font-bold text-gray-900 leading-tight">{item.title}</h3>
                          <p className="text-[13px] text-gray-600 primary-font mt-1 leading-snug">{item.desc}</p>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {item.tags.map((tag) => (
                              <span key={tag} className="px-2 py-0.5 rounded-md bg-red-50 text-red-600 text-[11px] font-semibold">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <Link
                          href={item.href}
                          aria-label={`Explore ${item.title}`}
                          className="shrink-0 w-9 h-9 rounded-full bg-white border border-gray-100 shadow-md flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors"
                        >
                          <FiArrowRight size={16} />
                        </Link>
                      </div>
                    </TiltCard>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right: content */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-100 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-red-600">
              <FiAward size={14} /> About Us · Since 2015
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 leading-[1.1]">
              Digital Marketing in Dehradun,{" "}
              <span className="text-red-600">Built for Results</span>
            </h2>

            <p className="text-base lg:text-lg mt-5 text-gray-600 primary-font leading-relaxed">
              RankMantra is a digital marketing company in Dehradun that began in
              2015 with a single client. Today we help businesses in India and
              overseas grow through SEO, PPC, social media and web development,
              using strategies that are smart, fast and AI-driven, with reports
              that show exactly what your budget earns.
              <button
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                className="ml-2 text-sm font-semibold text-red-600 hover:text-red-700 underline underline-offset-4"
              >
                {isExpanded ? "See less" : "See more"}
              </button>
            </p>

            {isExpanded && (
              <p className="text-base lg:text-lg mt-4 text-gray-600 primary-font leading-relaxed">
                We, as the Best Digital Marketing Agency in Dehradun, are
                dedicated to providing innovative and effective digital solutions
                to our clients, with a goal of achieving long-lasting success for
                their businesses. Each business has its own specific objectives
                and marketing solutions. Our team works in close partnership with
                each client to grasp their business objectives and develop
                custom-made marketing solutions that lead to quantifiable growth.
                Transparency in all our projects; we have regular performance
                reports and are very clear in our communication.
              </p>
            )}

            {/* Feature tiles */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {features.map(({ Icon, title, text }) => (
                <TiltCard key={title} max={8} className="rounded-2xl">
                  <div className="h-full rounded-2xl border border-gray-100 bg-gradient-to-br from-white to-[#FAF7F5] p-5 shadow-[0_15px_35px_-18px_rgba(122,105,96,0.45)]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-red-700 text-white shadow-[0_5px_0_#7f1d1d]">
                      <Icon size={20} />
                    </span>
                    <p className="mt-4 font-bold text-gray-900">{title}</p>
                    <p className="mt-1 text-sm text-gray-600 primary-font">{text}</p>
                  </div>
                </TiltCard>
              ))}
            </div>

            <blockquote className="mt-8 pl-5 py-3 pr-4 border-l-4 border-red-600 bg-gray-50/80 rounded-r-xl text-sm lg:text-base text-gray-600 primary-font italic leading-relaxed">
              Digital marketing company in Dehradun is often tied in to
              RankMantra objective of working to improve brand visibility,
              engagement, traffic quality, and conversion rates. RankMantra
              strategies have formerly helped boost brand visibility, engagement,
              site visitors, and conversion rates, making it a trusted
              alternative for Dehradun digital marketing.
            </blockquote>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 mt-8">
              <a href="/contact-us/">
                <CtaButton name="Get Started" />
              </a>
              <a
                href="tel:+918979249912"
                className="inline-flex items-center gap-2 font-semibold text-gray-900 hover:text-red-600 transition-colors"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
                  <FiPhoneCall size={18} />
                </span>
                +91 89792 49912
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mentorship & skill development */}
      <section className="bg-white pb-20 px-6 lg:px-16 secondary-font">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              Icon: BsPeople,
              a: "Expert",
              b: "Mentorship",
              text: "We offer you mentorship on the highest level featuring customized strategies for this digital era from industry actual specialists. We aim to educate businesses on creating effective digital growth systems and to embed them within the organization.",
            },
            {
              Icon: BsGraphUpArrow,
              a: "Skill",
              b: "Development",
              text: "Practical skill development is an important and integral part in real life scenarios. This helps businesses to not just grow but to comprehend the concept of digital success in today's challenging marketplace.",
            },
          ].map(({ Icon, a, b, text }, i) => (
            <Reveal key={b} delay={i * 0.1}>
              <TiltCard max={6} className="h-full rounded-3xl">
                <div className="group relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-[#2b221e] to-[#141010] p-8 sm:p-10 shadow-[0_30px_60px_-25px_rgba(20,16,16,0.7)]">
                  <div aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-red-600/25 blur-2xl" />
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-red-700 text-white shadow-[0_6px_0_#7f1d1d]">
                    <Icon size={22} />
                  </span>
                  <h3 className="relative mt-6 text-2xl font-bold text-white">
                    {a} <span className="text-red-500">{b}</span>
                  </h3>
                  <p className="relative mt-4 text-base text-gray-300 primary-font leading-relaxed">{text}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
};

export default About;
