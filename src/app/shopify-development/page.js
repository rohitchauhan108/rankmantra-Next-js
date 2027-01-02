"use client";

import { FaAward, FaHeadset, FaLayerGroup, FaRocket } from "react-icons/fa6";
import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import Hero from "@/components/shopify-development/Hero";
import { Intro, Services, Steps } from "@/components/shopify-development/Sections";
import SectionMotion from "@/components/ui/SectionMotion";
import motion from "@/components/ui/SectionMotion.module.css";
import { WhyBand } from "@/components/wix-development/Sections";
import { details } from "@/components/web-develop/Contact";
import Contact from "@/components/seo/Contact";

const reasons = [
  { Icon: FaAward, label: ["Shopify Experts"] },
  { Icon: FaLayerGroup, label: ["Tailored Solutions"] },
  { Icon: FaRocket, label: ["Growth-Focused"] },
  { Icon: FaHeadset, label: ["Reliable Support"] },
];

const services = [
  ["shopify-development", "Shopify development"],
  ["web-development", "Website development and hosting"],
  ["seo", "Search engine optimization (SEO)"],
  ["digital-marketing", "Social media marketing (SMM)"],
  ["ui-ux-design", "Meta Ads / Google Ads"],
];

const [phone, email, address] = details;

export default function ShopifyDevelopmentPage() {
  return (
    <div className={`${motion.page} clean-type secondary-font overflow-x-clip bg-white text-zinc-800 selection:bg-red-100 selection:text-red-700`}>
      <NavBar />
      <Hero />
      <Intro />
      <Services />
      <WhyBand product="Shopify" items={reasons} redEdges />
      <Steps />
      <Contact
        plain
        stretch
        lines={false}
        lead={<>Have questions or want to build your Shopify store? <br className="hidden sm:block" />Get in touch with us today!</>}
        services={services}
        serviceLabel="Select Service"
        items={[address, phone, email]}
      />
      <Footer />
      <SectionMotion />
    </div>
  );
}
