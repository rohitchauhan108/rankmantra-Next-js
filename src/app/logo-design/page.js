"use client";

import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import SectionMotion from "@/components/ui/SectionMotion";
import motion from "@/components/ui/SectionMotion.module.css";
import Hero from "@/components/logo-design/Hero";
import { Identity, Services, Showcase, Steps, Work } from "@/components/logo-design/Sections";
import { details } from "@/components/web-develop/Contact";
import Contact from "@/components/seo/Contact";

const services = [
  ["logo-design", "Logo design"],
  ["web-development", "Website development and hosting"],
  ["seo", "Search engine optimization (SEO)"],
  ["digital-marketing", "Social media marketing (SMM)"],
  ["ui-ux-design", "Meta Ads / Google Ads"],
];

const [phone, email, address] = details;

export default function LogoDesignPage() {
  return (
    <div className={`${motion.page} clean-type secondary-font overflow-x-clip bg-white text-zinc-800 selection:bg-red-100 selection:text-red-700`}>
      <NavBar />
      <Hero />
      <Services />
      <Showcase />
      <Identity />
      <Steps />
      <Work />
      <Contact
        plain
        stretch
        lines={false}
        lead={<>Have questions or need a custom logo for your business? <br className="hidden sm:block" />Get in touch with us today!</>}
        services={services}
        serviceLabel="Select Service"
        items={[address, phone, email]}
      />
      <Footer />
      <SectionMotion />
    </div>
  );
}
