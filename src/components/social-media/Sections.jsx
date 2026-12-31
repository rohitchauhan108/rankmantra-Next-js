"use client";

/* The Social Media page between the hero and the three steps. */

import Image from "next/image";
import Link from "next/link";
import { BarChart3, CalendarDays, MessagesSquare, PenTool, UserRoundCog } from "lucide-react";
import { Heading, focusRing, scrollToContact } from "@/components/web-develop/ui";
import { body } from "@/components/web-develop/Sections";
import WeekBoard from "./WeekBoard";
import { FAN, ONE_CLIENT, SEARCH_POST } from "./posts";

export function Intro() {
  return (
    <section className="bg-[#FEFAF8] px-5 pb-20 pt-20 sm:px-8 lg:pb-28 lg:pt-28">
      <div className="mx-auto max-w-7xl">
        <Heading title="Social media" highlight="made easy" />
        <div className="mt-10 grid gap-x-20 gap-y-8 lg:grid-cols-[1fr_1.2fr]">
          <p className="text-xl font-semibold leading-relaxed text-gray-900 md:text-2xl md:leading-relaxed">
            Results-driven social media services attract your audience and make them tick. Engage them with intriguing,
            relevant posts that appeal to what they want, and grow your audience.
          </p>
          <div className="space-y-5 text-base leading-relaxed text-gray-600 md:text-lg">
            <p>
              Our social media marketing experience spans all the major social networks, including X (Twitter), Facebook,
              Tumblr, Instagram, Pinterest and YouTube. We focus on social media tactics that develop long-term value in
              your brand.
            </p>
            <p>
              Our service aims to help you listen in to what people are talking about, know when and how you can chime
              in, and direct and manage those conversations. These tactics work on every social media network that is
              appropriate for your business or brand.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const card = "rounded-[32px] border border-[#eadfd9] bg-white p-8 shadow-[0_8px_0_#eadfd9]";

function CardIcon({ Icon }) {
  return (
    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600 text-white shadow-[0_5px_0_#7f1d1d]">
      <Icon size={24} aria-hidden="true" />
    </span>
  );
}

const fanPose = [
  "left-0 top-10 -rotate-[10deg]",
  "left-1/2 top-0 z-10 -translate-x-1/2",
  "right-0 top-10 rotate-[10deg]",
];

/* Posting days in a week on each plan. */
const RHYTHM = [
  { plan: "Silver", days: [1, 0, 1, 0, 1, 0, 0] },
  { plan: "Gold", days: [1, 1, 1, 1, 1, 0, 0] },
];

const SERVICE_CARDS = [
  { Icon: UserRoundCog, title: "Accounts set up and optimised", text: "We create or tidy your business pages so they look professional and are easy to find." },
  { Icon: MessagesSquare, title: "Active account management", text: "We manage your pages day to day, with comment and spam monitoring on the Gold plan." },
  { Icon: BarChart3, title: "Monthly progress report", text: "Get a clear summary of what was published and how your accounts are growing." },
];

export function WhatYouGet() {
  return (
    <section className="border-t border-[#eadfd9] bg-[#FAF7F5] px-5 pb-24 pt-20 sm:px-8 lg:pb-32 lg:pt-28">
      <div className="mx-auto max-w-7xl">
        <Heading title="What you get" highlight="with RankMantra" />

        <ul className="mt-12 grid gap-x-6 gap-y-8 md:grid-cols-6">
          <li className="grid items-center gap-10 overflow-hidden rounded-[32px] bg-gradient-to-br from-red-600 to-red-800 p-8 text-white shadow-[0_10px_0_#7f1d1d] md:col-span-6 lg:col-span-4 lg:grid-cols-[1fr_1.15fr] lg:p-10">
            <div>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-red-600 shadow-[0_5px_0_#fecaca]">
                <PenTool size={24} aria-hidden="true" />
              </span>
              <h3 className="mt-7 text-balance text-2xl font-bold text-white sm:text-3xl">Content created for you</h3>
              <p className="mt-3 text-base leading-relaxed text-red-50 md:text-lg">
                Posts are written and designed by our team, so you do not need to find the time.
              </p>
              <Link
                href="/our-work/social-media-marketing/"
                className="mt-6 inline-block font-bold text-white underline decoration-white/50 decoration-2 underline-offset-8 transition hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                See posts we&apos;ve made
              </Link>
            </div>
            <div className="relative mx-auto h-[250px] w-full max-w-[380px] sm:h-[290px]">
              {FAN.map((p, i) => (
                <div
                  key={p.src}
                  className={`absolute aspect-[4/5] w-[46%] overflow-hidden rounded-2xl border-4 border-white shadow-[0_24px_40px_-14px_rgba(60,8,8,0.8)] ${fanPose[i]}`}
                >
                  <Image src={p.src} alt={p.alt} fill sizes="190px" className="object-cover" />
                </div>
              ))}
            </div>
          </li>

          <li className={`${card} flex flex-col md:col-span-6 lg:col-span-2`}>
            <CardIcon Icon={CalendarDays} />
            <h3 className="mt-7 text-2xl font-bold text-gray-900">Regular posting</h3>
            <p className="mt-3 leading-relaxed text-gray-600">
              Get three or five posts a week on each network, depending on your plan.
            </p>
            <div aria-hidden="true" className="mt-auto space-y-3 pt-8">
              {RHYTHM.map(({ plan, days }) => (
                <div key={plan} className="flex items-center gap-4">
                  <span className="w-12 text-sm font-semibold text-gray-700">{plan}</span>
                  <span className="flex flex-1 gap-1.5">
                    {days.map((on, i) => (
                      <span key={i} className={`h-7 max-w-9 flex-1 rounded-md ${on ? "bg-red-600 shadow-[0_3px_0_#7f1d1d]" : "bg-[#f1e8e3]"}`} />
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </li>

          {SERVICE_CARDS.map(({ Icon, title, text }) => (
            <li key={title} className={`${card} md:col-span-2`}>
              <CardIcon Icon={Icon} />
              <h3 className="mt-7 text-xl font-bold text-gray-900">{title}</h3>
              <p className="mt-3 leading-relaxed text-gray-600">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const whiteRing = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function Schedule() {
  return (
    <section className="relative overflow-hidden bg-[#1A0709] px-5 py-20 sm:px-8 lg:py-28">
      <div aria-hidden="true" className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-red-600/25 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-x-20 gap-y-6 lg:grid-cols-2">
          <Heading dark title="Maintain a consistent" highlight="schedule calendar" />
          <div className="space-y-4 text-base leading-relaxed text-red-100/80 md:text-lg">
            <p>
              It&apos;s time to make the move from a paper calendar to a web-based schedule. Schedule, create and stick
              to a to-do list that is easy to use.
            </p>
            <p>
              A content calendar is a great way to plan and organize your content well in advance. It helps you maintain
              a consistent content production schedule and other assets that tell your brand story, drive SEO and win
              sales.
            </p>
          </div>
        </div>

        <div className="mt-14 lg:mt-16">
          <WeekBoard />
        </div>

        <div className="mt-16 grid gap-x-20 gap-y-6 border-t border-white/15 pt-16 lg:mt-20 lg:grid-cols-2 lg:pt-20">
          <Heading dark title="Plans & signup:" highlight="Post Planner" />
          <div>
            <div className="space-y-4 text-base leading-relaxed text-red-100/80 md:text-lg">
              <p>Use Post Planner to find, plan and post better content to boost your reach and social media marketing.</p>
              <p>Bring clarity to your chaos and eliminate guesswork with a custom plan.</p>
              <p>
                View daily, weekly and monthly planned posts in a smart calendar, and make beautiful custom images to
                help your posts stand out.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={scrollToContact}
                className={`rounded-full bg-white px-8 py-4 font-bold text-red-700 shadow-[0_6px_0_#7f1d1d] transition hover:translate-y-0.5 hover:shadow-[0_3px_0_#7f1d1d] ${whiteRing}`}
              >
                Schedule a call
              </button>
              <Link href="/smm/" className={`rounded-full border border-white/30 px-8 py-4 font-bold text-white transition hover:bg-white/10 ${whiteRing}`}>
                Compare packages
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const standPose = [
  "left-0 bottom-0 w-[36%] aspect-[4/5] [transform:rotateY(30deg)]",
  "left-1/2 bottom-[7%] z-10 w-[44%] aspect-[4/5] -translate-x-1/2",
  "right-0 bottom-0 w-[36%] aspect-square [transform:rotateY(-30deg)]",
];

export function ContentSystem() {
  return (
    <section className="bg-[#FEFAF8] px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Heading title="Specialized content" highlight="management system" />
          <div className={`${body} text-gray-600`}>
            <p>
              With limited resources and time, creating a unique post for each social media channel can be challenging,
              but it is well worth the effort.
            </p>
            <p>Under these conditions, specialized content management systems have developed into central technologies.</p>
            <p>
              Expand your reach on social media sites by getting more likes on your posts. Create compelling, unique and
              insightful content that people want to know about.
            </p>
          </div>
        </div>
        <figure>
          <div className="relative mx-auto aspect-[1.45] w-full max-w-[620px] [perspective:1100px]">
            {ONE_CLIENT.map((p, i) => (
              <div
                key={p.src}
                className={`absolute overflow-hidden rounded-2xl shadow-[0_10px_0_#dccbc3,0_40px_50px_-24px_rgba(90,15,15,0.6)] sm:rounded-3xl ${standPose[i]}`}
              >
                <Image src={p.src} alt={p.alt} fill sizes="280px" className="object-cover" />
              </div>
            ))}
          </div>
          <figcaption className="mt-10 text-center text-gray-600">Three different posts for one client, Hotel NJ Portico</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function SeoHelp() {
  return (
    <section className="border-t border-[#eadfd9] bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <figure className="order-last lg:order-none">
          <div className="relative mx-auto w-[82%] max-w-[400px]">
            <div aria-hidden="true" className="absolute inset-0 -rotate-6 rounded-[32px] bg-gradient-to-br from-red-600 to-red-800 shadow-[0_10px_0_#7f1d1d]" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border-[10px] border-white shadow-[0_0_0_1px_#eadfd9,0_12px_0_1px_#eadfd9]">
              <Image src={SEARCH_POST.src} alt={SEARCH_POST.alt} fill sizes="400px" className="rounded-[22px] object-cover" />
            </div>
          </div>
          <figcaption className="mt-12 text-center text-gray-600">A post we made for Hotel City Green</figcaption>
        </figure>
        <div>
          <Heading title="An SEO expert can help" highlight="your website get noticed" />
          <div className={`${body} text-gray-600`}>
            <p>Let your face be seen everywhere across several platforms. We conduct keyword research and know how to use it.</p>
            <p>SEO begins with keyword research, so we develop content to target the best keywords.</p>
            <p>We also distribute content through various marketing channels, which quickly brings customers to you.</p>
          </div>
          <Link
            href="/seo/"
            className={`mt-8 inline-block rounded-full bg-red-600 px-8 py-4 font-bold text-white shadow-[0_6px_0_#7f1d1d] transition hover:translate-y-0.5 hover:shadow-[0_3px_0_#7f1d1d] ${focusRing}`}
          >
            See our SEO services
          </Link>
        </div>
      </div>
    </section>
  );
}
