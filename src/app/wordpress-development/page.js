import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import SectionMotion from "@/components/ui/SectionMotion";
import motion from "@/components/ui/SectionMotion.module.css";
import Hero from "@/components/wordpress-development/Hero";
import { Intro, Steps, WhyChoose } from "@/components/wordpress-development/Sections";
import Phases from "@/components/wordpress-development/Phases";
import Services from "@/components/wordpress-development/Services";
import Contact from "@/components/wordpress-development/Contact";

export default function WordPressDevelopmentPage() {
  return (
    <div className={`${motion.page} clean-type secondary-font overflow-x-clip bg-white text-zinc-800 selection:bg-red-100 selection:text-red-700`}>
      <NavBar />
      <Hero />
      <Intro />
      <Phases />
      <Services />
      <Steps />
      <WhyChoose />
      <Contact />
      <Footer />
      <SectionMotion />
    </div>
  );
}
