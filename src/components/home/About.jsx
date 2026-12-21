"use client";

import React, { useState } from "react";
import Image from "next/image";
import CtaButton from "../ui/CtaButton";
import { BsPeople, BsGraphUpArrow } from "react-icons/bs";
import {
  FiAward,
  FiCpu,
  FiFileText,
  FiPhoneCall,
} from "react-icons/fi";
import { Reveal, TiltCard } from "./fx";

const features = [
  { Icon: FiCpu, title: "Smart & AI-driven", text: "Modern tools and data guide every campaign." },
  { Icon: FiFileText, title: "Transparent reports", text: "See exactly what your budget earns." },
  { Icon: FiAward, title: "Built for results", text: "Leads and sales, not vanity metrics." },
];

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
          {/* Left: About image */}
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[28px] border border-gray-100 bg-[#FAF7F5] shadow-[0_25px_60px_-20px_rgba(122,105,96,0.3)]">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/about-section.webp"
                  alt="RankMantra digital marketing team"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                  priority
                />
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
