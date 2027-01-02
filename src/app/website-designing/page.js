"use client";

import { CalendarCheck, ClipboardList, Rocket } from "lucide-react";
import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import SectionMotion from "@/components/ui/SectionMotion";
import motion from "@/components/ui/SectionMotion.module.css";
import Hero from "@/components/website-designing/Hero";
import { Intro, Services } from "@/components/website-designing/Sections";
import { Steps } from "@/components/ecommerce-develop/Sections";
import { details } from "@/components/web-develop/Contact";
import Contact from "@/components/seo/Contact";

const steps = [
  { title: "Schedule a Call", text: "Discuss your requirements, goals, and design preferences.", Icon: CalendarCheck },
  { title: "Get Your Plan", text: "We create a customized design plan tailored to your business.", Icon: ClipboardList },
  { title: "Go Online", text: "We design, develop, and launch your website, ready to grow your business.", Icon: Rocket },
];

const services = [
  ["ui-ux-design", "Website designing (UI/UX)"],
  ["web-development", "Website development and hosting"],
  ["seo", "Search engine optimization (SEO)"],
  ["digital-marketing", "Social media marketing (SMM)"],
  ["ads", "Meta Ads / Google Ads"],
];

const [phone, email, address] = details;

export default function WebsiteDesigningPage() {
  return (
    <div className={`${motion.page} clean-type secondary-font overflow-x-clip bg-white text-zinc-800 selection:bg-red-100 selection:text-red-700`}>
      <NavBar />
      <Hero />
      <Intro />
      <Services />
      <Steps items={steps} cta="" topGlow roundIcons />
      <Contact
        plain
        stretch
        lines={false}
        lead={<>Have questions or need a custom website design? <br className="hidden sm:block" />Get in touch with us today!</>}
        services={services}
        serviceLabel="Select Service"
        items={[address, phone, email]}
      />
      <Footer />
      <SectionMotion />
    </div>
  );
}
