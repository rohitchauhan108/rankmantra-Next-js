"use client";

import React, { useState } from "react";
import CtaButton from "../ui/CtaButton";
import { BsPeople, BsGraphUpArrow } from "react-icons/bs";
import { FiTrendingUp, FiCpu, FiGlobe, FiCheckCircle } from "react-icons/fi";

const About = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 14, y: x * 14 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <>
      {/* SECTION 1: ABOUT US */}
      <section
        id="about"
        className="relative pt-14 pb-6 lg:pt-20 lg:pb-8 px-6 lg:px-16 overflow-hidden"
      >
        {/* Subtle ambient background glow */}
        <div className="absolute top-16 left-10 -z-10 w-80 h-80 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-12 right-10 -z-10 w-96 h-96 bg-[#7A6960]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16 secondary-font">
          {/* Left Side: Interactive 3D Layered Growth Hub */}
          <div
            className="lg:w-5/12 w-full flex items-center justify-center py-6"
            style={{ perspective: "1200px" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="relative w-full max-w-[440px] transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Back Depth Plate */}
              <div
                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-red-600 to-[#7A6960] opacity-20 blur-sm"
                style={{ transform: "translateZ(-40px) translate(14px, 16px)" }}
              />

              {/* Offset Wireframe Back Layer */}
              <div
                className="absolute inset-0 rounded-3xl border-2 border-red-400/50 bg-red-50/30"
                style={{ transform: "translateZ(-20px) translate(8px, 10px)" }}
              />

              {/* Main 3D Card Body */}
              <div
                className="relative rounded-3xl border border-gray-200/90 bg-gradient-to-br from-[#FAF7F5] via-white to-red-50/50 p-7 sm:p-8 shadow-[0_25px_60px_-15px_rgba(122,105,96,0.28)]"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Dot-Matrix Surface */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-40 pointer-events-none"
                  style={{
                    backgroundImage:
                      "radial-gradient(#7A6960 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
                />

                {/* Top Floating Pill */}
                <div
                  className="relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gray-200 shadow-md text-xs font-semibold uppercase tracking-wider text-[#7A6960]"
                  style={{ transform: "translateZ(35px)" }}
                >
                  <FiGlobe className="text-red-600" size={14} />
                  Dehradun &amp; Global Reach
                </div>

                {/* 3D Floating Year & Growth Header */}
                <div
                  className="relative mt-6"
                  style={{ transform: "translateZ(45px)" }}
                >
                  <p className="text-[11px] uppercase tracking-[0.22em] text-gray-500 font-semibold primary-font">
                    Built For Results Since
                  </p>
                  <div className="flex items-end justify-between mt-1">
                    <span className="text-5xl sm:text-6xl font-extrabold text-[#7A6960] tracking-tight drop-shadow-sm">
                      2015<span className="text-red-600">.</span>
                    </span>
                    <div className="flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg shadow-red-600/30 mb-1.5">
                      <FiTrendingUp size={14} />
                      <span>ROI Focused</span>
                    </div>
                  </div>
                </div>

                {/* Mini 3D Growth Bar Graphic */}
                <div
                  className="relative mt-6 p-4 rounded-2xl bg-white/95 border border-gray-100 shadow-lg"
                  style={{ transform: "translateZ(30px)" }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#7A6960] uppercase tracking-wider">
                      Digital Growth Stack
                    </span>
                    <span className="text-[11px] font-semibold text-red-600">
                      AI-Driven
                    </span>
                  </div>
                  <div className="flex items-end gap-2.5 h-20">
                    {[
                      { label: "SEO", height: "h-10", color: "bg-[#7A6960]/40" },
                      { label: "PPC", height: "h-14", color: "bg-[#7A6960]/70" },
                      { label: "SMM", height: "h-12", color: "bg-red-400" },
                      { label: "WEB", height: "h-16", color: "bg-red-500" },
                      { label: "ROI", height: "h-20", color: "bg-red-600" },
                    ].map((bar) => (
                      <div
                        key={bar.label}
                        className="flex-1 flex flex-col items-center justify-end h-full gap-1"
                      >
                        <div
                          className={`w-full ${bar.height} ${bar.color} rounded-t-lg shadow-sm`}
                        />
                        <span className="text-[10px] font-bold text-gray-500">
                          {bar.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Two Bottom 3D Tiles */}
                <div
                  className="relative grid grid-cols-2 gap-3.5 mt-4"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div
                    className="rounded-2xl bg-white border border-gray-200 p-3.5 shadow-md"
                    style={{ transform: "translateZ(40px)" }}
                  >
                    <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center mb-2">
                      <FiCpu size={16} />
                    </div>
                    <p className="text-sm font-bold text-[#7A6960]">
                      Smart &amp; Fast
                    </p>
                    <p className="text-[11px] text-gray-500 primary-font mt-0.5">
                      Modern AI-driven campaigns
                    </p>
                  </div>

                  <div
                    className="rounded-2xl bg-[#7A6960] text-white p-3.5 shadow-lg"
                    style={{ transform: "translateZ(50px)" }}
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/15 text-red-200 flex items-center justify-center mb-2">
                      <FiCheckCircle size={16} />
                    </div>
                    <p className="text-sm font-bold">100% Clear</p>
                    <p className="text-[11px] text-white/80 primary-font mt-0.5">
                      Transparent budget reports
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="lg:w-7/12 w-full">
            {/* ABOUT US Eyebrow Label on the Right */}
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[2px] w-10 bg-red-600 rounded-full" />
              <span className="text-sm font-bold tracking-[0.2em] uppercase text-red-600">
                About Us
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#7A6960] leading-tight">
              Since 2015: Digital Marketing in Dehradun,{" "}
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
                className="ml-2 inline-flex items-center text-sm font-semibold text-red-600 hover:text-red-700 underline underline-offset-4 cursor-pointer transition-colors"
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

            {/* Highlighted Quote Box */}
            <blockquote className="mt-8 pl-5 py-3 pr-4 border-l-4 border-red-600 bg-gray-50/80 rounded-r-xl text-sm lg:text-base text-gray-600 primary-font italic leading-relaxed">
              Digital marketing company in Dehradun is often tied in to
              RankMantra objective of working to improve brand visibility,
              engagement, traffic quality, and conversion rates. RankMantra
              strategies have formerly helped boost brand visibility, engagement,
              site visitors, and conversion rates, making it a trusted
              alternative for Dehradun digital marketing.
            </blockquote>

            {/* CTA Button */}
            <div className="flex justify-center lg:justify-start items-center mt-8">
              <a href="#contact">
                <CtaButton name="Get Started" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MENTORSHIP & SKILL DEVELOPMENT */}
      <section
        id="mentorship-skills"
        className="pt-4 pb-12 lg:pt-6 lg:pb-16 px-6 lg:px-16 secondary-font"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Expert Mentorship */}
          <div className="group bg-white rounded-2xl p-8 sm:p-10 shadow-[0_12px_35px_-10px_rgba(0,0,0,0.08)] hover:shadow-xl border border-red-400 hover:border-red-500 border-b-4 border-b-red-600 transition-all duration-300 hover:-translate-y-1.5 flex flex-col items-start">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300 flex items-center justify-center">
              <BsPeople size={22} />
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mt-6">
              Expert <span className="text-red-600">Mentorship</span>
            </h3>

            <p className="text-base text-gray-500 primary-font mt-4 leading-relaxed">
              We offer you mentorship on the highest level featuring customized
              strategies for this digital era from industry actual specialists.
              We aim to educate businesses on creating effective digital growth
              systems and to embed them within the organization.
            </p>
          </div>

          {/* Card 2: Skill Development */}
          <div className="group bg-white rounded-2xl p-8 sm:p-10 shadow-[0_12px_35px_-10px_rgba(0,0,0,0.08)] hover:shadow-xl border border-red-400 hover:border-red-500 border-b-4 border-b-red-600 transition-all duration-300 hover:-translate-y-1.5 flex flex-col items-start">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300 flex items-center justify-center">
              <BsGraphUpArrow size={20} />
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mt-6">
              Skill <span className="text-red-600">Development</span>
            </h3>

            <p className="text-base text-gray-500 primary-font mt-4 leading-relaxed">
              Practical skill development is an important and integral part in
              real life scenarios. This helps businesses to not just grow but to
              comprehend the concept of digital success in today&apos;s
              challenging marketplace.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;