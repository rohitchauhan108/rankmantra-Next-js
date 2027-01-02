"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { details, useContactForm } from "@/components/web-develop/Contact";
import { focusRing } from "@/components/web-develop/ui";
import { Field } from "@/components/wordpress-development/Contact";
import { Grid, primaryButton } from "@/components/wordpress-development/shapes";

const seoServices = [
  ["seo", "Search engine optimization (SEO)"],
  ["digital-marketing", "Social media marketing (SMM)"],
  ["ui-ux-design", "Meta Ads / Google Ads"],
  ["web-development", "Website development and hosting"],
];

const seoLead =
  "Have a project or want to grow your online presence? Get in touch with our team and let's create a winning SEO & marketing strategy for your business.";

/* `arrows` turns the lines beside the heading into arrows; `plain` makes the form white;
   `stretch` makes both cards the same height; `lines={false}` drops the heading lines. */
export default function Contact({ lead = seoLead, services = seoServices, serviceLabel = "Service Interested In", items = details, messageLabel = "Your Message", arrows = false, plain = false, stretch = false, lines = true }) {
  const { form, status, sendEmail } = useContactForm();
  const line = (flip) =>
    arrows ? (
      <svg aria-hidden="true" viewBox="0 0 64 14" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`hidden w-16 sm:block ${flip ? "-scale-x-100" : ""}`}>
        <path d="M1 7 H62 M56 1 L62 7 L56 13" />
      </svg>
    ) : (
      <span aria-hidden="true" className="hidden h-[3px] w-20 rounded-full bg-red-400 sm:block" />
    );

  return (
    <section id="contact" className="relative scroll-mt-16 overflow-hidden bg-gradient-to-b from-white to-[#FAF7F5] px-5 pb-20 pt-8 sm:px-8 lg:pb-28">
      <Grid />
      <svg aria-hidden="true" viewBox="0 0 1440 600" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M0 440 C140 470 300 540 420 600 H0Z M1440 260 C1330 330 1290 400 1180 440 C1080 480 1020 540 990 600 H1440Z" fill="#fecaca" opacity="0.45" />
      </svg>
      <div className="relative mx-auto max-w-6xl">
        <div className="text-center">
          <div className="flex items-center justify-center gap-8">
            {lines && line()}
            <h2 className="text-3xl leading-[1.15] text-gray-900 sm:text-4xl lg:text-5xl">Contact <span className="text-red-600">Us</span></h2>
            {lines && line(true)}
          </div>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-gray-600 md:text-lg">
            {lead}
          </p>
        </div>

        <div className={`mt-12 grid ${stretch ? "" : "items-start"} gap-8 lg:grid-cols-[1fr_1.85fr] lg:gap-16`}>
          <ul className="space-y-8 rounded-[28px] border border-white bg-white/90 p-8 shadow-[0_24px_50px_-12px_rgba(127,29,29,0.25)] sm:p-10">
            {items.map(({ Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-5 font-semibold text-gray-800">
                <Icon size={28} aria-hidden="true" className="shrink-0 text-red-600" />
                <span className="sr-only">{label}: </span>
                {href ? <a href={href} className={`hover:text-red-600 ${focusRing}`}>{value}</a> : <span>{value}</span>}
              </li>
            ))}
          </ul>

          <form ref={form} onSubmit={sendEmail} className={`rounded-[28px] border border-white p-5 shadow-[0_24px_50px_-12px_rgba(127,29,29,0.25)] sm:p-9 ${plain ? "bg-white" : "bg-[#f6eeec]/95"}`}>
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Name" name="name" type="text" autoComplete="name" required />
              <Field label="Email" name="email" type="email" autoComplete="email" required />
              <div className="relative md:col-span-2">
                <select
                  id="contact-service" name="service" defaultValue="" required
                  className="h-[58px] w-full appearance-none rounded-xl border border-[#eadfd9] bg-white px-4 pb-2 pr-10 pt-6 text-gray-900 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100"
                >
                  <option value="" disabled>Choose a service</option>
                  {services.map(([value, name]) => <option key={value} value={value}>{name}</option>)}
                </select>
                <label htmlFor="contact-service" className="pointer-events-none absolute left-4 top-2 text-xs font-semibold text-gray-600">{serviceLabel} <span className="text-red-600">*</span></label>
                <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-5 text-gray-700" />
              </div>
              <Field label={messageLabel} name="message" as="textarea" required className="md:col-span-2" />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <button type="submit" disabled={status === "sending"} className={`${primaryButton} focus-visible:outline-red-600`}>
                {status === "sending" ? "Sending…" : "Send Message"} <ArrowUpRight size={18} aria-hidden="true" />
              </button>
              <p role="status" className={`font-semibold ${status === "failed" ? "text-red-700" : "text-green-800"}`}>
                {status === "sent" && "Message sent. We'll get back to you soon."}
                {status === "failed" && "Your message didn't send. Try again, or call +91 8979249912."}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
