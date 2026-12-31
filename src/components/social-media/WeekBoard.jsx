"use client";

/* An example posting week. Pick a plan and its posts land on the days.
   Posts a week per plan match the packages on /smm. */

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { WEEK } from "./posts";

const PLANS = [
  { id: "silver", label: "Silver", count: 3 },
  { id: "gold", label: "Gold", count: 5 },
];

export default function WeekBoard() {
  const [plan, setPlan] = useState("silver");
  const reduce = useReducedMotion();
  const { label, count } = PLANS.find((p) => p.id === plan);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
        <div role="group" aria-label="Plan" className="flex gap-2 rounded-[22px] bg-white p-2 shadow-[0_8px_0_#dccbc3]">
          {PLANS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={plan === p.id}
              onClick={() => setPlan(p.id)}
              className={`rounded-2xl px-6 py-3 font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 sm:px-8 ${
                plan === p.id
                  ? "translate-y-0.5 bg-red-600 text-white shadow-[0_2px_0_#7f1d1d]"
                  : "bg-[#FEFAF8] text-gray-700 shadow-[0_4px_0_#eadfd9] hover:text-red-600"
              }`}
            >
              {p.label} plan
            </button>
          ))}
        </div>
        <p role="status" className="text-lg font-semibold text-white sm:text-xl">
          <span className="sr-only">{label} plan: </span>
          {count} posts a week on each network
        </p>
      </div>

      <ol aria-label={`Example week on the ${label} plan`} className="mt-10 grid grid-cols-4 gap-x-3 gap-y-6 lg:grid-cols-7 lg:gap-4">
        {WEEK.map(({ day, name, post, gold }, i) => {
          const on = post && (!gold || plan === "gold");
          return (
            <li key={day}>
              <span className="block font-semibold text-red-100/80">
                <span aria-hidden="true">{day}</span>
                <span className="sr-only">{name}{on ? "" : ", no post"}</span>
              </span>
              <div className="relative mt-2.5 aspect-[4/5] rounded-xl bg-white/[0.06] shadow-[inset_0_3px_8px_rgba(0,0,0,0.5)] [perspective:900px] sm:rounded-2xl">
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      key="post"
                      className="absolute inset-0 overflow-hidden rounded-xl shadow-[0_5px_0_#7f1d1d,0_24px_34px_-14px_rgba(0,0,0,0.8)] sm:rounded-2xl sm:shadow-[0_8px_0_#7f1d1d,0_30px_40px_-14px_rgba(0,0,0,0.8)]"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, z: 260, rotateX: -28, y: -40 }}
                      animate={{ opacity: 1, z: 0, rotateX: 0, y: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, z: 160, y: -30 }}
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 210, damping: 21, delay: i * 0.03 }}
                    >
                      <Image src={post.src} alt={post.alt} fill sizes="(min-width: 1024px) 170px, 25vw" className="object-cover" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-7 text-sm text-red-100/70">An example week, using posts we&apos;ve made for our clients.</p>
    </div>
  );
}
