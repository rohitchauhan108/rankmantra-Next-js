'use client'

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { IoLogoFacebook, IoLogoInstagram } from "react-icons/io5";
import { IoLogoLinkedin } from "react-icons/io";
import { FiMapPin, FiPhone, FiMail, FiHeadphones, FiArrowUp, FiChevronRight } from "react-icons/fi";

const services = [
  { href: "/web-develop", label: "Web Development" },
  { href: "/website-redesign", label: "Website Redesigning" },
  { href: "/ecommerce-develop", label: "Ecommerce Development" },
  { href: "/shopify-development", label: "Shopify Development" },
  { href: "/wordpress-development", label: "Wordpress Development" },
  { href: "/wix-development", label: "Wix Development" },
  { href: "/smm", label: "Social Media Marketing" },
  { href: "/web-hosting-package", label: "Web Hosting" },
  { href: "/seo", label: "SEO Development" },
];

const quickLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/faqs", label: "FAQs" },
];

const portfolio = [
  { href: "/our-work/web-development/", label: "Web Development" },
  { href: "/our-work/seo/", label: "SEO & GMB" },
  { href: "/our-work/social-media-marketing/", label: "Social Media Marketing" },
];

const international = [
  { href: "/uk/seo-services", label: "SEO Services UK" },
  { href: "/us/seo-services", label: "SEO Company USA" },
  { href: "/uae/seo-services", label: "SEO Services Dubai & UAE" },
  { href: "/seo/dubai-packages", label: "SEO Packages Dubai & UAE" },
];

const socials = [
  { href: "https://www.facebook.com/rankmantra/", label: "Facebook", Icon: IoLogoFacebook },
  { href: "https://www.instagram.com/rank_mantra/", label: "Instagram", Icon: IoLogoInstagram },
  { href: "https://www.linkedin.com/company/rankmantra/", label: "LinkedIn", Icon: IoLogoLinkedin },
];

const linkClass =
  "group inline-flex items-center gap-1.5 text-sm text-gray-400 transition-colors hover:text-white";

const Heading = ({ children }) => (
  <h3 className="mb-5 text-base font-bold uppercase tracking-[0.14em] text-white">
    {children}
    <span className="mt-2 block h-[3px] w-10 rounded-full bg-gradient-to-r from-red-500 to-red-700" />
  </h3>
);

const FooterLink = ({ href, label, onClick }) => (
  <li>
    <Link href={href} onClick={onClick} className={linkClass}>
      <FiChevronRight
        size={14}
        className="text-red-500 transition-transform group-hover:translate-x-0.5"
      />
      {label}
    </Link>
  </li>
);

const ContactRow = ({ Icon, title, children }) => (
  <li className="flex items-start gap-3">
    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-red-500 ring-1 ring-white/10">
      <Icon size={17} />
    </span>
    <div className="text-sm leading-relaxed">
      <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{title}</p>
      <div className="text-gray-300">{children}</div>
    </div>
  </li>
);

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[#161110] text-gray-300 secondary-font">
      {/* Top accent line + soft glows */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-700 via-red-500 to-red-700" />
      <div aria-hidden="true" className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-red-600/15 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#7A6960]/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        {/* Brand */}
        <div className="lg:col-span-4">
          <Link
            href="/"
            onClick={scrollToTop}
            aria-label="RankMantra home"
            className="inline-flex rounded-2xl bg-white px-5 py-4 shadow-[0_6px_0_rgba(255,255,255,0.08),0_20px_40px_-15px_rgba(0,0,0,0.6)] transition-transform hover:-translate-y-0.5"
          >
            <Image
              src="/images/logo.png"
              alt="RankMantra logo"
              width={1027}
              height={183}
              className="h-auto w-48"
            />
          </Link>

          <p className="mt-6 max-w-sm text-sm leading-relaxed text-gray-400 primary-font">
            Starting in 2015 with only one customer, we&apos;ve expanded into a
            full-blown digital marketing agency providing outstanding services
            to thousands of companies.
          </p>

          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Follow us for daily digital marketing insights
          </p>
          <div className="mt-3 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={`RankMantra on ${label}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] text-gray-300 ring-1 ring-white/10 transition-all hover:-translate-y-1 hover:bg-red-600 hover:text-white hover:ring-red-500"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="lg:col-span-3">
          <Heading>Our Services</Heading>
          <ul className="space-y-3">
            {services.map((l) => (
              <FooterLink key={l.href} {...l} onClick={scrollToTop} />
            ))}
          </ul>
        </div>

        {/* Quick links + international */}
        <div className="lg:col-span-2">
          <Heading>Quick Links</Heading>
          <ul className="space-y-3">
            <li>
              <a
                href="https://www.google.com/search?q=RankMantra"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                <FiChevronRight size={14} className="text-red-500 transition-transform group-hover:translate-x-0.5" />
                Google Reviews
              </a>
            </li>
            {quickLinks.map((l) => (
              <FooterLink key={l.href} {...l} onClick={scrollToTop} />
            ))}
          </ul>

          <div className="mt-10">
            <Heading>Our Portfolio</Heading>
            <ul className="space-y-3">
              {portfolio.map((l) => (
                <FooterLink key={l.href} {...l} onClick={scrollToTop} />
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <Heading>International SEO</Heading>
            <ul className="space-y-3">
              {international.map((l) => (
                <FooterLink key={l.href} {...l} onClick={scrollToTop} />
              ))}
            </ul>
          </div>
        </div>

        {/* Contact */}
        <div className="lg:col-span-3">
          <Heading>Get in Touch</Heading>
          <ul className="space-y-5">
            <ContactRow Icon={FiMapPin} title="Address">
              Shyam Tower, Shimla Bypass Road, Dehradun 248171
            </ContactRow>
            <ContactRow Icon={FiPhone} title="Phone">
              <a href="tel:+918979249912" className="hover:text-red-400">+91 8979249912</a>
            </ContactRow>
            <ContactRow Icon={FiHeadphones} title="Support Numbers">
              <a href="tel:+917500744458" className="block hover:text-red-400">+91 7500744458</a>
              <a href="tel:+917055596464" className="block hover:text-red-400">+91 7055596464</a>
            </ContactRow>
            <ContactRow Icon={FiMail} title="Email">
              <a href="mailto:info@rankmantra.com" className="hover:text-red-400">info@rankmantra.com</a>
            </ContactRow>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-gray-500 md:flex-row">
          <p>© {new Date().getFullYear()} RankMantra. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" onClick={scrollToTop} className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" onClick={scrollToTop} className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-700 text-white shadow-[0_4px_0_#7f1d1d] transition-transform hover:-translate-y-1"
            >
              <FiArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
