"use client";

import { CalendarCheck, Layers, Rocket } from "lucide-react";
import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import SectionMotion from "@/components/ui/SectionMotion";
import motion from "@/components/ui/SectionMotion.module.css";
import Hero from "@/components/website-redesign/Hero";
import { Impact, Includes, Intro } from "@/components/website-redesign/Sections";
import { Steps } from "@/components/ecommerce-develop/Sections";
import { details } from "@/components/web-develop/Contact";
import Contact from "@/components/seo/Contact";

const steps = [
  { title: "Schedule a Call", text: "Get in touch with us to discuss your current website, goals, and redesign requirements.", Icon: CalendarCheck },
  { title: "Get Your Plan", text: "We analyze, plan, and propose a tailored redesign strategy for your business.", Icon: Layers },
  { title: "Win Online", text: "Launch your redesigned website and attract more visitors, leads, and business growth.", Icon: Rocket },
];

const services = [
  ["website-redesign", "Website redesign"],
  ["web-development", "Website development and hosting"],
  ["seo", "Search engine optimization (SEO)"],
  ["digital-marketing", "Social media marketing (SMM)"],
  ["ui-ux-design", "Meta Ads / Google Ads"],
];

const [phone, email, address] = details;

export default function WebsiteRedesignPage() {
  return (
    <div className={`${motion.page} clean-type secondary-font overflow-x-clip bg-white text-zinc-800 selection:bg-red-100 selection:text-red-700`}>
      <NavBar />
      <Hero />
      <Intro />
      <Includes />
      <Impact />
      <Steps items={steps} cta="Get Your Plan" topGlow />
      <Contact
        plain
        stretch
        lead="Have questions or need assistance? Our team is ready to support you. Reach out to us today and let's discuss how we can revamp your website."
        services={services}
        serviceLabel="Select Service"
        messageLabel="Message"
        items={[address, phone, email]}
      />
      <Footer />
      <SectionMotion />
    </div>
  );
}
