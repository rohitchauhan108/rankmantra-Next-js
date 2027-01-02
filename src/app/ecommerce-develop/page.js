"use client";

import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import SectionMotion from "@/components/ui/SectionMotion";
import motion from "@/components/ui/SectionMotion.module.css";
import Hero from "@/components/ecommerce-develop/Hero";
import { Delivered, Responsive, Services, Steps, Transform } from "@/components/ecommerce-develop/Sections";
import { details } from "@/components/web-develop/Contact";
import Contact from "@/components/seo/Contact";

const services = [
  ["ecommerce-development", "E-commerce development"],
  ["web-development", "Website development and hosting"],
  ["seo", "Search engine optimization (SEO)"],
  ["digital-marketing", "Social media marketing (SMM)"],
  ["ui-ux-design", "Meta Ads / Google Ads"],
];

const [phone, email, address] = details;

export default function EcommerceDevelopPage() {
  return (
    <div className={`${motion.page} clean-type secondary-font overflow-x-clip bg-white text-zinc-800 selection:bg-red-100 selection:text-red-700`}>
      <NavBar />
      <Hero />
      <Services />
      <Delivered />
      <Transform />
      <Responsive />
      <Steps />
      <Contact
        arrows
        plain
        lead="Have questions or need assistance? Our team is ready to support you. Reach out to us today and let's discuss how we can boost your online presence."
        services={services}
        serviceLabel="Select Service"
        items={[address, phone, email]}
      />
      <Footer />
      <SectionMotion />
    </div>
  );
}
