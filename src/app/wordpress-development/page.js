import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import Hero from "@/components/wordpress-development/Hero";
import { Intro, Steps, WhyChoose } from "@/components/wordpress-development/Sections";
import Phases from "@/components/wordpress-development/Phases";
import Services from "@/components/wordpress-development/Services";
import Contact from "@/components/wordpress-development/Contact";

export default function WordPressDevelopmentPage() {
  return (
    <div className="clean-type secondary-font overflow-x-clip bg-white text-zinc-800 selection:bg-red-100 selection:text-red-700">
      <NavBar />
      <Hero />
      <Intro />
      <Phases />
      <Services />
      <Steps />
      <WhyChoose />
      <Contact />
      <Footer />
    </div>
  );
}
