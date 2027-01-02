"use client";

/* The enquiry form, written on a letter that sits in an open envelope. The letter slides out
   when the visitor reaches the section, and drops back in once it's sent. With `sealed`, the
   envelope is fully closed first: the flap opens, then the letter slides out. */

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import emailjs from "@emailjs/browser";
import { motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, Mail, Megaphone, Phone, Send, User } from "lucide-react";
import { RmMark } from "@/components/logo-design/Logos";

export const PHONE = "+91 8979249912";

const label = "block font-semibold text-gray-900";
const field =
  "w-full rounded-2xl border border-[#eadfd9] bg-[#FDF8F6] py-4 font-normal text-gray-900 outline-none transition placeholder:text-[#736a66] focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100";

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

/* The envelope's front: two side flaps over the bottom flap. The letter shows in the V between them. */
function Pocket({ style, children }) {
  return (
    <div className="pointer-events-none relative -mt-[130px] h-[250px] rounded-b-[30px] shadow-[0_12px_0_#7f1d1d,0_50px_60px_-20px_rgba(127,29,29,0.55)] sm:-mt-[150px] sm:h-[290px]">
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-b-[30px]">
        <div className="absolute inset-0 bg-red-700 [clip-path:polygon(0_0,50%_42%,100%_0,100%_100%,0_100%)]" />
        <div className="absolute inset-0 bg-red-600 [clip-path:polygon(0_0,45%_37.8%,0_100%)]" />
        <div className="absolute inset-0 bg-red-600 [clip-path:polygon(100%_0,55%_37.8%,100%_100%)]" />
      </div>
      <div className="absolute inset-x-0 bottom-9 flex justify-center sm:bottom-11" style={style}>{children}</div>
    </div>
  );
}

/* The flap of a sealed envelope, with a wax seal on its tip. It swings up around the envelope's top
   edge, and once past halfway it drops behind the letter. It fades out behind the letter at the end. */
function Flap({ closed, moving }) {
  const face = "absolute inset-0 [backface-visibility:hidden]";
  const shape = "absolute inset-0 rounded-t-[30px] [clip-path:polygon(0_0,100%_0,100%_39%,50%_100%,0_39%)]";
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-[calc(var(--envelope)-200px)] h-[200px] [perspective:1400px] sm:bottom-[calc(var(--envelope)-240px)] sm:h-[240px]"
      style={{ zIndex: closed ? 2 : 0, opacity: closed ? 1 : 0, transition: moving("z-index 0s 0.95s, opacity 0.4s 1.9s") }}
    >
      <div
        className="absolute inset-0 origin-top [transform-style:preserve-3d]"
        style={{ transform: closed ? "rotateX(0deg)" : "rotateX(180deg)", transition: moving("transform 0.9s cubic-bezier(0.45, 0, 0.3, 1) 0.5s") }}
      >
        <div className={face}>
          <div className="absolute inset-0 translate-y-2 opacity-40 blur-[6px]"><div className={`${shape} bg-[#450a0a]`} /></div>
          <div className={`${shape} bg-gradient-to-b from-red-600 to-red-500`} />
          <span className="absolute bottom-3 left-1/2 grid h-16 w-16 -translate-x-1/2 place-items-center rounded-full border-4 border-red-900/40 bg-red-800 shadow-[0_4px_0_#450a0a,0_10px_18px_rgba(69,10,10,0.45)] sm:h-[76px] sm:w-[76px]">
            <span className="h-4 w-10 brightness-0 invert sm:h-[18px] sm:w-[46px]"><RmMark /></span>
          </span>
        </div>
        <div className={`${face} [transform:rotateX(180deg)]`}>
          <div className={`${shape} -scale-y-100 bg-red-900`} />
          {/* fills the rounded corners at the fold */}
          <div className="absolute inset-x-0 -bottom-[30px] h-[60px] bg-red-900" />
        </div>
      </div>
    </div>
  );
}

/* Puts the letter in the envelope while the form is off the screen and lets it out when the visitor
   gets there, every time. It's only ever tucked in out of sight, so nobody sees it jump, and with
   reduced motion the letter is simply out. A sealed envelope also starts closed on page load. */
function useTuckedLetter(form, sealed) {
  const [tucked, setTucked] = useState(sealed);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTucked(false);
      return;
    }
    let from = "above"; // the side the visitor is coming from

    const check = () => {
      const { top, bottom } = form.current.getBoundingClientRect();
      const screen = window.innerHeight;
      if (top > screen || bottom < 0) {
        from = top > screen ? "above" : "below";
        setTucked(true);
        return;
      }
      if (sealed) {
        // The closed envelope sits in the middle of the form's space; it opens once that is well in view.
        const middle = (top + bottom) / 2;
        if (from === "above" ? middle < screen * 0.68 : middle > screen * 0.3) setTucked(false);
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
  }, [form, sealed]);

  return [tucked, setTucked];
}

/* Coming back up from the footer: the envelope's height plus the menu bar. */
const ENVELOPE_IN_VIEW = 440;

/* How far down the letter goes: all but --peek of it, which shows above the envelope's front. */
const TUCK = "calc(100% - var(--peek))";
const SLIDE = "1.5s cubic-bezier(0.5, 0, 0.15, 1) 0.2s";
/* A sealed envelope's letter waits for the flap to open. */
const SEALED_SLIDE = "1.4s cubic-bezier(0.5, 0, 0.15, 1) 1.2s";

/* `services` is a list of { value, label }. Without a `defaultService` the visitor has to choose one. */
export default function EnvelopeForm({ services, defaultService = "", placeholder, sealed = false }) {
  const reduce = useReducedMotion();
  const form = useRef(null);
  const [tucked, setTucked] = useTuckedLetter(form, sealed);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const [height, setHeight] = useState(); // holds the page still while the letter drops
  const sent = status === "sent";

  // Tabbing to a field inside the envelope: put the letter straight out, so the browser scrolls to the right place.
  const reveal = (e) => {
    if (!tucked) return;
    const input = e.target;
    flushSync(() => setTucked(false));
    form.current.getAnimations({ subtree: true }).forEach((slide) => slide.finish());
    input.scrollIntoView({ block: "center" });
  };

  const send = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const service = services.find((s) => s.value === data.service)?.label;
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

  const closed = sealed && tucked;
  const tuck = sealed ? "100%" : TUCK;
  const slide = sealed ? SEALED_SLIDE : SLIDE;
  const moving = (transition) => (tucked || reduce ? "none" : transition);

  return (
    <form ref={form} onSubmit={send} style={{ minHeight: height }} className="relative mb-3 flex w-full flex-col justify-end">
      <div
        className="relative [--envelope:320px] sm:[--envelope:375px]"
        style={sealed ? { transform: closed ? "translateY(calc(var(--envelope) / 2 - 50%))" : "none", transition: moving(`transform ${slide}`) } : undefined}
      >
        {/* inside of the envelope, behind the letter */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[--envelope] rounded-[30px] bg-red-900" />
        {sealed && <Flap closed={closed} moving={moving} />}

        {/* The clip hides the end of the letter that would otherwise stick out below the envelope. */}
        <div
          onFocus={reveal}
          onInput={() => setTucked(false)}
          className="relative mx-3 [--peek:170px] sm:mx-10 sm:[--peek:200px]"
          style={{
            transform: `translateY(${tucked ? tuck : "0px"})`,
            clipPath: `inset(-60px -60px ${tucked ? tuck : "0px"} -60px)`,
            transition: moving(`transform ${slide}, clip-path ${slide}`),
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
                    <select name="service" defaultValue={defaultService} required className={`${field} cursor-pointer appearance-none truncate pl-12 pr-9`}>
                      {!defaultService && <option value="" disabled>Select a service</option>}
                      {services.map((s) => (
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
                    placeholder={placeholder}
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

        <Pocket style={sealed ? { opacity: closed ? 0 : 1, visibility: closed ? "hidden" : "visible", transition: moving("opacity 0.5s 2.2s, visibility 0s 2.2s") } : undefined}>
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
      </div>

      <p role="status" className="sr-only">
        {status === "sending" && "Sending your message"}
        {sent && "Message sent. We'll get back to you soon."}
      </p>
    </form>
  );
}
