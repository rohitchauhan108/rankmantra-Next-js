"use client";

import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import SectionMotion from "@/components/ui/SectionMotion";
import motion from "@/components/ui/SectionMotion.module.css";
import Hero from "@/components/wix-development/Hero";
import { Process, WhyBand } from "@/components/wix-development/Sections";
import { details } from "@/components/web-develop/Contact";
import Contact from "@/components/seo/Contact";

const services = [
  ["wix-development", "Wix development"],
  ["web-development", "Website development and hosting"],
  ["seo", "Search engine optimization (SEO)"],
  ["digital-marketing", "Social media marketing (SMM)"],
  ["ui-ux-design", "Meta Ads / Google Ads"],
];

const [phone, email, address] = details;

export default function WixDevelopmentPage() {
  return (
    <div className={`${motion.page} clean-type secondary-font overflow-x-clip bg-white text-zinc-800 selection:bg-red-100 selection:text-red-700`}>
      <NavBar />
      <Hero />
      <Process />
      <WhyBand />
      <Contact
        plain
        stretch
        lead={<>Have questions or want to build a Wix website for your business? <br className="hidden sm:block" />Get in touch with us today!</>}
        services={services}
        serviceLabel="Select Service"
        items={[address, phone, email]}
      />
      <Footer />
      <SectionMotion />
    </div>
  );
}
