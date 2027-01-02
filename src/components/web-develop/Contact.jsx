"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Heading, focusRing } from "./ui";

export const details = [
  { Icon: Phone, label: "Call us", value: "+91 8979249912", href: "tel:+918979249912" },
  { Icon: Mail, label: "Email us", value: "info@rankmantra.com", href: "mailto:info@rankmantra.com" },
  { Icon: MapPin, label: "Address", value: "Shyam Tower, Shimla Bypass Road, Dehradun 248171" },
];

const field =
  "mt-2 w-full rounded-2xl border border-[#eadfd9] bg-white px-5 py-4 font-normal text-gray-900 shadow-[0_3px_0_#f3ece8] outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100";
const label = "block font-semibold text-gray-800";

/* Form state and sending, shared with the WordPress page's own contact section. */
export function useContactForm() {
  const form = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const sendEmail = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      await emailjs.sendForm("service_dp4k7xw", "template_t0fhv2q", form.current, "rWWHLzNsyDThId7TW");
      form.current?.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  return { form, status, sendEmail };
}

export default function Contact() {
  const { form, status, sendEmail } = useContactForm();

  return (
    <section id="contact" className="scroll-mt-16 bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <Heading title="Contact" highlight="us">
            Have questions or need assistance? Our team is ready to support you. Reach out to us today and let&apos;s discuss
            how we can boost your online presence.
          </Heading>
          <ul className="mt-10 space-y-6">
            {details.map(({ Icon, label: name, value, href }) => (
              <li key={name} className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white shadow-[0_5px_0_#7f1d1d]">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-gray-600">{name}</span>
                  {href ? <a href={href} className={`font-bold text-gray-900 hover:text-red-600 ${focusRing}`}>{value}</a> : <span className="font-bold text-gray-900">{value}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <form ref={form} onSubmit={sendEmail} className="rounded-[32px] border border-[#eadfd9] bg-[#FAF7F5] p-5 shadow-[0_10px_0_#eadfd9] sm:p-9">
          <div className="grid gap-6 md:grid-cols-2">
            <label className={label}>Name<input type="text" name="name" autoComplete="name" required className={field} /></label>
            <label className={label}>Email<input type="email" name="email" autoComplete="email" required className={field} /></label>
            <label className={label}>
              Service
              <select name="service" defaultValue="" required className={field}>
                <option value="" disabled>Select service</option>
                <option value="web-development">Website development and hosting</option>
                <option value="seo">Search engine optimization (SEO)</option>
                <option value="digital-marketing">Social media marketing (SMM)</option>
                <option value="ui-ux-design">Meta Ads / Google Ads</option>
              </select>
            </label>
            <label className={label}>Subject<input type="text" name="subject" className={field} /></label>
          </div>
          <label className={`${label} mt-6`}>Message<textarea name="message" rows="5" required className={`${field} resize-y`} /></label>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <button
              type="submit"
              disabled={status === "sending"}
              className={`inline-flex items-center gap-2 rounded-full bg-red-600 px-9 py-4 font-bold text-white shadow-[0_6px_0_#7f1d1d] transition hover:translate-y-0.5 hover:shadow-[0_3px_0_#7f1d1d] disabled:opacity-60 ${focusRing}`}
            >
              {status === "sending" ? "Sending…" : "Send message"} <Send size={18} aria-hidden="true" />
            </button>
            <p role="status" className={`font-semibold ${status === "failed" ? "text-red-700" : "text-green-800"}`}>
              {status === "sent" && "Message sent. We'll get back to you soon."}
              {status === "failed" && "Your message didn't send. Try again, or call +91 8979249912."}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
