"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { details, useContactForm } from "@/components/web-develop/Contact";
import { focusRing } from "@/components/web-develop/ui";
import { Grid, primaryButton } from "./shapes";

const box =
  "peer w-full rounded-xl border border-[#eadfd9] bg-white px-4 pb-2 pt-6 text-gray-900 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100";

/* The label sits in the box like a placeholder, and moves up once the field is in use. */
export function Field({ label, name, required, as: Tag = "input", className = "", ...props }) {
  return (
    <div className={`relative ${className}`}>
      <Tag id={`wp-${name}`} name={name} required={required} placeholder=" " className={`${box} ${Tag === "textarea" ? "block min-h-[140px] resize-y" : "h-[58px]"}`} {...props} />
      <label
        htmlFor={`wp-${name}`}
        className="pointer-events-none absolute left-4 top-2 text-xs font-semibold text-gray-600 transition-all peer-placeholder-shown:top-[18px] peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs"
      >
        {label} {required && <span className="text-red-600">*</span>}
      </label>
    </div>
  );
}

export default function Contact() {
  const { form, status, sendEmail } = useContactForm();

  return (
    <section id="contact" className="relative scroll-mt-16 overflow-hidden bg-gradient-to-b from-white to-[#FAF7F5] px-5 pb-20 pt-12 sm:px-8 lg:pb-28">
      <Grid />
      <svg aria-hidden="true" viewBox="0 0 1440 500" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M520 500 C640 380 820 400 980 380 C1180 350 1320 240 1440 90 V500Z" fill="#fecaca" opacity="0.55" />
      </svg>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div>
          <h2 className="text-3xl leading-[1.15] text-gray-900 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
            Let&apos;s Build<br />Your <span className="text-red-600">Next Project</span>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-gray-600 md:text-lg">
            Have a project in mind? Get in touch with us and let&apos;s create something exceptional together.
          </p>
          <ul className="mt-8 space-y-4">
            {details.map(({ Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4 font-semibold text-gray-800">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-red-600 text-white"><Icon size={20} aria-hidden="true" /></span>
                <span className="sr-only">{label}: </span>
                {href ? <a href={href} className={`hover:text-red-600 ${focusRing}`}>{value}</a> : <span>{value}</span>}
              </li>
            ))}
          </ul>
        </div>

        <form ref={form} onSubmit={sendEmail} className="rounded-[28px] border border-white bg-[#f6eeec]/95 p-5 shadow-[0_24px_50px_-12px_rgba(127,29,29,0.25)] sm:p-9">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Name" name="name" type="text" autoComplete="name" required />
            <Field label="Email" name="email" type="email" autoComplete="email" required />
            <div className="relative">
              <select id="wp-service" name="service" defaultValue="" required className={`${box} h-[58px] appearance-none pr-10`}>
                <option value="" disabled>Select service</option>
                <option value="wordpress-development">WordPress development</option>
                <option value="web-development">Website development and hosting</option>
                <option value="seo">Search engine optimization (SEO)</option>
                <option value="digital-marketing">Social media marketing (SMM)</option>
                <option value="ui-ux-design">Meta Ads / Google Ads</option>
              </select>
              <label htmlFor="wp-service" className="pointer-events-none absolute left-4 top-2 text-xs font-semibold text-gray-600">Service Required <span className="text-red-600">*</span></label>
              <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-5 text-gray-700" />
            </div>
            <Field label="Subject (Optional)" name="subject" type="text" />
            <Field label="Project Details" name="message" as="textarea" required className="md:col-span-2" />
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
    </section>
  );
}
