"use client";

/* The enquiry form, written on a letter that sits in an open envelope. The letter slides out
   when the visitor reaches the section, and drops back in once it's sent. */

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import emailjs from "@emailjs/browser";
import { motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, Mail, Megaphone, Phone, Send, User } from "lucide-react";
import { Heading, focusRing } from "@/components/web-develop/ui";
import { STAMP_POST } from "./posts";

const PHONE = "+91 8979249912";

const SERVICES = [
  { value: "web-development", label: "Website development" },
  { value: "seo", label: "SEO" },
  { value: "digital-marketing", label: "Social media" },
  { value: "ui-ux-design", label: "Meta / Google Ads" },
];

const label = "block font-semibold text-gray-900";
const field =
  "w-full rounded-2xl border border-[#eadfd9] bg-[#FDF8F6] py-4 font-normal text-gray-900 outline-none transition placeholder:text-[#736a66] focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100";
const inlineLink = `font-bold text-red-700 underline decoration-red-300 decoration-2 underline-offset-4 transition hover:decoration-red-700 ${focusRing}`;

function Field({ text, Icon, children }) {
  return (
    <label className={label}>
      {text}
      <span className="relative mt-2 block">
        <Icon size={20} aria-hidden="true" className="pointer-events-none absolute left-[1.125rem] top-1/2 -translate-y-1/2 text-red-600" />
        {children}
      </span>
    </label>
  );
}

/* Half-circles bitten out of the edge every 20px, so the stamp's sides must be multiples of 20. */
const PERFORATION =
  "radial-gradient(circle 6px, transparent 96%, #000) -10px -10px / 20px 20px, linear-gradient(#000 0 0) center / calc(100% - 12px) calc(100% - 12px) no-repeat";

function Stamp() {
  return (
    <div className="hidden w-fit shrink-0 -rotate-[4deg] md:block lg:mt-12" style={{ filter: "drop-shadow(0 14px 18px rgba(90,15,15,0.28))" }}>
      <div className="h-[200px] w-[200px] bg-white p-4 lg:h-[280px] lg:w-[280px] lg:p-5" style={{ mask: PERFORATION, WebkitMask: PERFORATION }}>
        <div className="relative h-full w-full">
          <Image src={STAMP_POST.src} alt={STAMP_POST.alt} fill sizes="240px" className="object-cover" />
        </div>
      </div>
    </div>
  );
}

/* The envelope's front: two side flaps over the bottom flap. The letter shows in the V between them. */
function Pocket({ children }) {
  return (
    <div className="pointer-events-none relative -mt-[130px] h-[250px] rounded-b-[30px] shadow-[0_12px_0_#7f1d1d,0_50px_60px_-20px_rgba(127,29,29,0.55)] sm:-mt-[150px] sm:h-[290px]">
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-b-[30px]">
        <div className="absolute inset-0 bg-red-700 [clip-path:polygon(0_0,50%_42%,100%_0,100%_100%,0_100%)]" />
        <div className="absolute inset-0 bg-red-600 [clip-path:polygon(0_0,45%_37.8%,0_100%)]" />
        <div className="absolute inset-0 bg-red-600 [clip-path:polygon(100%_0,55%_37.8%,100%_100%)]" />
      </div>
      <div className="absolute inset-x-0 bottom-9 flex justify-center sm:bottom-11">{children}</div>
    </div>
  );
}

/* Puts the letter in the envelope while the form is off the screen and lets it out when the visitor
   gets there, every time. It's only ever tucked in out of sight, so nobody sees it jump, and without
   JavaScript or with reduced motion the letter is simply out. */
function useTuckedLetter(form) {
  const [tucked, setTucked] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let from = "above"; // the side the visitor is coming from

    const check = () => {
      const { top, bottom } = form.current.getBoundingClientRect();
      const screen = window.innerHeight;
      if (top > screen || bottom < 0) {
        from = top > screen ? "above" : "below";
        setTucked(true);
        return;
      }
      // Phones start sooner: the form is taller there, and waiting for the envelope would leave a blank screen.
      const line = screen * (window.innerWidth >= 1024 ? 0.4 : 0.7);
      const arrived = from === "above" ? top < line : bottom > Math.min(screen, ENVELOPE_IN_VIEW);
      if (arrived) setTucked(false);
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [form]);

  return [tucked, setTucked];
}

/* Coming back up from the footer: the envelope's height plus the menu bar. */
const ENVELOPE_IN_VIEW = 440;

/* How far down the letter goes: all but --peek of it, which shows above the envelope's front. */
const TUCK = "calc(100% - var(--peek))";
const SLIDE = "1.5s cubic-bezier(0.5, 0, 0.15, 1) 0.2s";

export default function EnvelopeContact() {
  const reduce = useReducedMotion();
  const form = useRef(null);
  const [tucked, setTucked] = useTuckedLetter(form);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const [height, setHeight] = useState(); // holds the page still while the letter drops
  const sent = status === "sent";

  // Tabbing to a field inside the envelope: put the letter straight out, so the browser scrolls to the right place.
  const reveal = (e) => {
    if (!tucked) return;
    const letter = e.currentTarget;
    const input = e.target;
    flushSync(() => setTucked(false));
    letter.getAnimations().forEach((slide) => slide.finish());
    input.scrollIntoView({ block: "center" });
  };

  const send = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const service = SERVICES.find((s) => s.value === data.service)?.label;
    setStatus("sending");
    try {
      // The email template has no phone field, so the number goes at the top of the message.
      await emailjs.send(
        "service_dp4k7xw",
        "template_t0fhv2q",
        {
          name: data.name,
          email: data.email,
          service: data.service,
          subject: `Website enquiry: ${service}`,
          message: `Phone: ${data.phone}\n\n${data.message}`,
        },
        "rWWHLzNsyDThId7TW",
      );
      setHeight(form.current?.offsetHeight);
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 overflow-hidden bg-[#FDE4E0] px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div className="flex items-center justify-between gap-12 lg:block lg:pt-10">
          <Heading title="Ready to grow your" highlight="brand on social media?">
            Tell us about your business and we will recommend the right plan. You can also call{" "}
            <a href="tel:+918979249912" className={`whitespace-nowrap ${inlineLink}`}>{PHONE}</a> or email{" "}
            <a href="mailto:info@rankmantra.com" className={inlineLink}>info@rankmantra.com</a>.
          </Heading>
          <Stamp />
        </div>

        <form ref={form} onSubmit={send} style={{ minHeight: height }} className="relative mb-3 flex w-full flex-col justify-end">
          {/* inside of the envelope, behind the letter */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[320px] rounded-[30px] bg-red-900 sm:h-[375px]" />

          {/* The clip hides the end of the letter that would otherwise stick out below the envelope. */}
          <div
            onFocus={reveal}
            onInput={() => setTucked(false)}
            className="relative mx-3 [--peek:170px] sm:mx-10 sm:[--peek:200px]"
            style={{
              transform: `translateY(${tucked ? TUCK : "0px"})`,
              clipPath: `inset(-60px -60px ${tucked ? TUCK : "0px"} -60px)`,
              transition: tucked ? "none" : `transform ${SLIDE}, clip-path ${SLIDE}`,
            }}
          >
            <motion.div
              initial={false}
              animate={{ height: sent ? 370 : "auto" }}
              transition={reduce ? { duration: 0 } : { duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
              className="overflow-hidden rounded-t-[26px] bg-white shadow-[0_-10px_40px_-12px_rgba(90,15,15,0.25)]"
            >
              {sent ? (
                <div className="flex flex-col items-center px-6 pt-9 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600 text-white shadow-[0_5px_0_#7f1d1d]">
                    <Check size={26} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold text-gray-900">Message sent</h3>
                  <p className="mt-2 max-w-xs leading-relaxed text-gray-600">We&apos;ll get back to you soon.</p>
                </div>
              ) : (
                <div className="px-5 pb-[158px] pt-7 sm:px-9 sm:pb-[178px] sm:pt-10">
                  <div className="grid gap-5 md:grid-cols-2 md:gap-6">
                    <Field text="Full name" Icon={User}>
                      <input type="text" name="name" autoComplete="name" required placeholder="Your full name" className={`${field} pl-12 pr-4`} />
                    </Field>
                    <Field text="Phone number" Icon={Phone}>
                      <input type="tel" name="phone" autoComplete="tel" required placeholder="+91 98765 43210" className={`${field} pl-12 pr-4`} />
                    </Field>
                    <Field text="Email address" Icon={Mail}>
                      <input type="email" name="email" autoComplete="email" required placeholder="you@example.com" className={`${field} pl-12 pr-4`} />
                    </Field>
                    <Field text="Service" Icon={Megaphone}>
                      <select name="service" defaultValue="digital-marketing" required className={`${field} cursor-pointer appearance-none truncate pl-12 pr-9`}>
                        {SERVICES.map((s) => (
                          <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                      </select>
                      <ChevronDown size={20} aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-700" />
                    </Field>
                  </div>
                  <label className={`${label} mt-5 md:mt-6`}>
                    How can we help?
                    <textarea
                      name="message"
                      rows="4"
                      required
                      placeholder="Tell us about your business, the networks you use now and the best time to call."
                      className={`${field} mt-2 block resize-y px-5`}
                    />
                  </label>
                  {status === "failed" && (
                    <p role="alert" className="mt-5 text-center font-semibold text-red-700">
                      Your message didn&apos;t send. Try again, or call {PHONE}.
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </div>

          <Pocket>
            <button
              type={sent ? "button" : "submit"}
              onClick={sent ? (e) => { e.preventDefault(); setStatus("idle"); } : undefined}
              aria-disabled={status === "sending"}
              className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full bg-white px-9 py-4 font-bold text-red-700 shadow-[0_6px_0_#7f1d1d] transition hover:translate-y-0.5 hover:shadow-[0_3px_0_#7f1d1d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white aria-disabled:opacity-70"
            >
              {sent ? "Write another message" : status === "sending" ? "Sending…" : "Send message"}
              {!sent && <Send size={18} aria-hidden="true" />}
            </button>
          </Pocket>

          <p role="status" className="sr-only">
            {status === "sending" && "Sending your message"}
            {sent && "Message sent. We'll get back to you soon."}
          </p>
        </form>
      </div>
    </section>
  );
}
