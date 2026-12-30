'use client'

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import emailjs from "@emailjs/browser";
import NavBar from '@/components/ui/NavBar'
import Footer from '@/components/ui/Footer'
import StatsBand from "@/components/home/StatsBand";
import { AboutFaq, Leadership, WhyUs } from "./sections";
import { Reveal, SectionHeading, TiltCard } from "@/components/home/fx";
import { IoLocationOutline, IoCallOutline } from "react-icons/io5";
import { TfiEmail } from "react-icons/tfi";
import { FaWhatsapp } from "react-icons/fa";
import { ArrowRight, Award, CheckCircle2, ChevronRight, Globe2, Megaphone, MonitorSmartphone, Search, Send, Share2, Users } from "lucide-react";

const YEARS = new Date().getFullYear() - 2015;

const textLink =
  "font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition hover:decoration-red-600";

const capabilities = [
  {
    title: "Website design and development",
    desc: "Business websites, online stores and redesigns, including WordPress, Shopify and Wix.",
    Icon: MonitorSmartphone,
  },
  {
    title: "Search engine optimisation",
    desc: (
      <>
        On-page SEO, technical fixes, local listings and link building to help
        customers find you on Google. See our{" "}
        <Link href="/seo-package/" className={textLink}>SEO packages</Link>.
      </>
    ),
    Icon: Search,
  },
  {
    title: "Paid advertising",
    desc: (
      <>
        Search engine marketing and{" "}
        <Link href="/pay-per-click/" className={textLink}>PPC campaigns</Link>{" "}
        planned around enquiries and budget.
      </>
    ),
    Icon: Megaphone,
  },
  {
    title: "Social media marketing",
    desc: "Social media optimisation and marketing that keeps your brand active and recognisable.",
    Icon: Share2,
  },
];

const steps = [
  { title: "Schedule a call", desc: "Tell us about your business, your customers and what you want to improve.", img: "/assets/call.jpg", btn: "Schedule Now" },
  { title: "Get your plan", desc: "We suggest the services and package that fit your goal. The growth plan is free, with no obligation.", img: "/assets/plan.jpg", btn: "Get Plan" },
  { title: "Grow online", desc: "We carry out the work across search, ads and business listings.", img: "/assets/win.jpg", btn: "Start Growing" },
];

const trustPoints = ["Since 2015", "150+ brands served", "16 services under one roof", "India and overseas"];

const contactCards = [
  {
    Icon: IoLocationOutline,
    title: "Address",
    body: <p>Shyam Tower, Shimla Bypass Road, Dehradun 248171</p>,
  },
  {
    Icon: IoCallOutline,
    title: "Call Us",
    body: (
      <div className="flex flex-col">
        <a href="tel:+918979249912" className="hover:text-red-600">+91 8979249912</a>
        <a href="tel:+917500744458" className="hover:text-red-600">+91 7500744458</a>
        <a href="tel:+917055596464" className="hover:text-red-600">+91 7055596464</a>
      </div>
    ),
  },
  {
    Icon: TfiEmail,
    title: "Email Us",
    body: <a href="mailto:info@rankmantra.com" className="hover:text-red-600">info@rankmantra.com</a>,
  },
];

const inputClass =
  "w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-gray-900 shadow-[0_3px_0_#f3ece8] outline-none transition-all placeholder:text-gray-400 focus:border-red-500 focus:shadow-[0_3px_0_#fecaca] focus:ring-4 focus:ring-red-100";

const scrollToContact = () =>
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

const AboutUsPage = () => {
  // email send part
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "service_dp4k7xw",
        "template_t0fhv2q",
        form.current,
        "rWWHLzNsyDThId7TW",
      )
      .then(() => {
        alert("Message Send");
      })
      .catch(() => {
        alert("message not send");
      });
  };

  return (
    <div className="clean-type secondary-font overflow-x-hidden bg-white text-zinc-800 selection:bg-red-50 selection:text-red-600 relative">
      <NavBar />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-[#161110] px-6 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div aria-hidden="true" className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-red-600/30 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-[#7A6960]/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <Reveal className="text-center lg:text-left">
            <nav aria-label="Breadcrumb" className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm text-gray-300">
              <Link href="/" className="hover:text-white">Home</Link>
              <ChevronRight size={14} />
              <span className="font-semibold text-white">About Us</span>
            </nav>

            <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight text-white">
              About <span className="text-red-500">RankMantra</span>: Digital Marketing Agency in Dehradun
            </h1>

            <p className="mx-auto lg:mx-0 mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-gray-300 primary-font">
              RankMantra is a digital marketing and web development agency based
              in Dehradun, Uttarakhand. Since 2015, we have helped businesses in
              India and overseas get found online through website development,{" "}
              <Link href="/seo/" className="font-semibold text-white underline decoration-red-500 underline-offset-4 hover:text-red-300">search engine optimisation</Link>{" "}
              (SEO), paid advertising and{" "}
              <Link href="/social-media/" className="font-semibold text-white underline decoration-red-500 underline-offset-4 hover:text-red-300">social media marketing</Link>.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={scrollToContact}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-500 to-red-700 px-7 py-4 font-bold text-white shadow-[0_6px_0_#7f1d1d] transition-transform hover:-translate-y-1"
              >
                Get a Free Growth Plan
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href="https://wa.me/918979249912"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/25 px-7 py-[14px] font-bold text-white transition-colors hover:bg-white/10"
              >
                <FaWhatsapp size={20} /> WhatsApp Us
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm font-semibold text-gray-300">
              {trustPoints.map((point) => (
                <li key={point} className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-red-500" /> {point}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Layered 3D photo */}
          <Reveal delay={0.15} className="relative mx-auto w-full max-w-lg">
            <div aria-hidden="true" className="absolute inset-0 translate-x-5 translate-y-5 rounded-[36px] bg-gradient-to-br from-red-600 to-red-800" />
            <div aria-hidden="true" className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[36px] border-2 border-white/20" />
            <TiltCard max={8} className="rounded-[36px]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[36px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2084"
                  alt="People working together on laptops around a shared table"
                  fill
                  priority
                  sizes="(min-width: 1024px) 512px, 90vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
            </TiltCard>

            <div className="absolute -left-4 sm:-left-10 top-8 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_6px_0_#eadfd9,0_20px_35px_-12px_rgba(0,0,0,0.5)] animate-[floatY_5s_ease-in-out_infinite]">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600"><Award size={20} /></span>
              <div className="leading-tight">
                <p className="text-sm font-bold text-gray-900">Since 2015</p>
                <p className="text-xs text-gray-500">{YEARS}+ years of growth</p>
              </div>
            </div>
            <div className="absolute -right-2 sm:-right-8 bottom-10 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_6px_0_#eadfd9,0_20px_35px_-12px_rgba(0,0,0,0.5)] animate-[floatY_5s_ease-in-out_infinite] [animation-delay:1.2s]">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600"><Globe2 size={20} /></span>
              <div className="leading-tight">
                <p className="text-sm font-bold text-gray-900">150+ brands</p>
                <p className="text-xs text-gray-500">India &amp; overseas</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Our story ---------- */}
      <section className="relative overflow-hidden bg-white px-6 py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-xl">
            <div aria-hidden="true" className="absolute -left-5 -top-5 h-40 w-40 rounded-[32px] bg-red-100" />
            <div aria-hidden="true" className="absolute -right-5 -bottom-5 h-40 w-40 rounded-[32px] border-[6px] border-[#7A6960]/20" />
            <TiltCard max={6} className="rounded-[32px]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] shadow-[0_30px_60px_-25px_rgba(122,105,96,0.7)]">
                <Image
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070"
                  alt="People working on laptops at a shared desk"
                  fill
                  sizes="(min-width: 1024px) 576px, 90vw"
                  className="object-cover"
                />
              </div>
            </TiltCard>
            <div className="absolute -bottom-8 left-6 sm:left-10 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 px-5 py-4 text-white shadow-[0_6px_0_#7f1d1d,0_25px_40px_-15px_rgba(220,38,38,0.6)]">
              <Users size={26} />
              <div className="leading-tight">
                <p className="font-bold">Clients in India &amp; abroad</p>
                <p className="text-sm text-red-100">Web, SEO, SMO, SEM &amp; PPC</p>
              </div>
            </div>
          </Reveal>

          <div className="mt-6 lg:mt-0">
            <SectionHeading
              align="left"
              eyebrow="Since 2015"
              title="Our"
              highlight="story"
            />
            <Reveal delay={0.1}>
              <blockquote className="mt-8 rounded-r-2xl border-l-4 border-red-600 bg-red-50/60 p-6 text-base lg:text-lg italic leading-relaxed text-gray-700 primary-font">
                RankMantra started in 2015 with a single customer.
              </blockquote>
              <p className="mt-6 text-base lg:text-lg leading-relaxed text-gray-600 primary-font">
                Our work today covers{" "}
                <Link href="/website-designing/" className={textLink}>website design and development</Link>,
                SEO, local listings, link building, social media and pay-per-click
                campaigns. Today we have served more than 150 brands in India and
                abroad. Take a look at{" "}
                <Link href="/our-clients/" className={textLink}>our clients</Link> and{" "}
                <Link href="/our-work/seo/" className={textLink}>our SEO work</Link>.
              </p>
              <button
                type="button"
                onClick={scrollToContact}
                className="group mt-8 inline-flex items-center gap-2 font-bold text-red-600 hover:text-red-700"
              >
                Work with us
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Stats (shared with the home page) ---------- */}
      <StatsBand showRating={false} />

      {/* ---------- What we do ---------- */}
      <section className="relative bg-white px-6 py-20 lg:py-24">
        <SectionHeading eyebrow="Our Services" title="What" highlight="we do" />
        <div className="mx-auto mt-14 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {capabilities.map(({ title, desc, Icon }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <TiltCard max={8} className="h-full rounded-3xl">
                <div className="group h-full rounded-3xl border border-gray-100 bg-gradient-to-b from-white to-[#FAF7F5] p-8 shadow-[0_8px_0_#f3ece8,0_30px_60px_-25px_rgba(122,105,96,0.5)]">
                  <div className="flex items-center justify-between">
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-red-700 text-white shadow-[0_6px_0_#7f1d1d,0_15px_25px_-10px_rgba(220,38,38,0.6)] transition-transform duration-300 group-hover:-translate-y-1">
                      <Icon size={30} />
                    </span>
                    <span className="text-5xl font-extrabold text-[#7A6960]/15">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-7 text-xl font-bold text-gray-900">{title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-gray-600 primary-font">{desc}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- How we work ---------- */}
      <section className="relative overflow-hidden bg-[#FAF7F5] px-6 py-20 lg:py-24 border-b border-orange-100">
        <SectionHeading
          eyebrow="Get Started"
          title="How"
          highlight="we work"
        />

        <div className="relative mx-auto mt-16 max-w-6xl">
          <div aria-hidden="true" className="hidden md:block absolute left-[16%] right-[16%] top-[52px] h-[3px] rounded-full bg-gradient-to-r from-red-200 via-red-500 to-red-200" />
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12}>
                <div className="flex h-full flex-col items-center text-center">
                  <div className="relative z-10 flex h-[104px] w-[104px] items-center justify-center rounded-full bg-white shadow-[0_8px_0_#fecaca,0_25px_40px_-15px_rgba(220,38,38,0.45)]">
                    <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-700 text-white shadow-[inset_0_3px_8px_rgba(255,255,255,0.35)]">
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-red-100">Step</span>
                      <span className="text-2xl font-extrabold leading-none">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                  </div>

                  <TiltCard max={8} className="mt-8 w-full flex-1 rounded-3xl">
                    <div className="group flex h-full flex-col items-center rounded-3xl border border-gray-100 bg-white p-7 shadow-[0_20px_45px_-22px_rgba(122,105,96,0.45)]">
                      <div className="relative h-20 w-20 overflow-hidden rounded-2xl ring-4 ring-red-50">
                        <Image src={s.img} alt="" fill sizes="80px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                      </div>
                      <h3 className="mt-5 text-xl font-bold text-gray-900">{s.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600 primary-font">{s.desc}</p>
                      <button
                        type="button"
                        onClick={scrollToContact}
                        className="mt-6 w-full rounded-full border-2 border-red-100 py-3 text-sm font-bold text-red-600 transition-colors group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white"
                      >
                        {s.btn}
                      </button>
                    </div>
                  </TiltCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Leadership />
      <WhyUs />
      <AboutFaq />

      {/* ---------- Contact ---------- */}
      <section id="contact" className="bg-white px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Contact Us"
            title="Talk to"
            highlight="our team"
            lead={
              <>
                Want to know what is holding your website back? Ask for your{" "}
                <Link href="/contact-us/" className={textLink}>free growth plan</Link>. Call{" "}
                <a href="tel:+918979249912" className={textLink}>+91 8979249912</a> or email{" "}
                <a href="mailto:info@rankmantra.com" className={textLink}>info@rankmantra.com</a>.
              </>
            }
          />

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-4">
              {contactCards.map(({ Icon, title, body }, i) => (
                <Reveal key={title} delay={i * 0.08}>
                  <div className="group flex items-start gap-5 rounded-3xl border border-gray-100 bg-gradient-to-br from-white to-[#FAF7F5] p-6 shadow-[0_5px_0_#f3ece8,0_20px_40px_-25px_rgba(122,105,96,0.5)] transition-transform hover:-translate-y-1">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-red-700 text-white shadow-[0_5px_0_#7f1d1d]">
                      <Icon size={24} />
                    </span>
                    <div className="text-gray-700 font-medium">
                      <h3 className="mb-1 text-xs font-bold uppercase tracking-widest text-gray-500">{title}</h3>
                      {body}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1} className="lg:col-span-8">
              <form
                ref={form}
                onSubmit={sendEmail}
                className="rounded-[36px] border border-gray-100 bg-[#FAF7F5] p-6 sm:p-10 shadow-[0_8px_0_#f3ece8,0_40px_70px_-35px_rgba(122,105,96,0.6)]"
              >
                <div className="grid gap-6 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 ml-1 block text-xs font-bold uppercase tracking-widest text-gray-500">Name</span>
                    <input type="text" name="name" placeholder="Your Name" className={inputClass} />
                  </label>
                  <label className="block">
                    <span className="mb-2 ml-1 block text-xs font-bold uppercase tracking-widest text-gray-500">Email</span>
                    <input type="email" name="email" placeholder="Your Email" className={inputClass} />
                  </label>
                </div>
                <label className="mt-6 block">
                  <span className="mb-2 ml-1 block text-xs font-bold uppercase tracking-widest text-gray-500">Subject</span>
                  <input type="text" name="subject" placeholder="Subject" className={inputClass} />
                </label>
                <label className="mt-6 block">
                  <span className="mb-2 ml-1 block text-xs font-bold uppercase tracking-widest text-gray-500">Message</span>
                  <textarea name="message" rows="5" placeholder="Your Message" className={`${inputClass} resize-none`} />
                </label>
                <button
                  type="submit"
                  className="group mt-8 inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-500 to-red-700 px-10 py-4 font-bold text-white shadow-[0_6px_0_#7f1d1d] transition-transform hover:-translate-y-1"
                >
                  Send Message
                  <Send size={18} className="transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUsPage;
