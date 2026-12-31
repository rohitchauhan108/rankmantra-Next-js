import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import Hero from "@/components/website-designing/Hero";
import { Analytics, Intro, Maintenance, Security, UiDesign, UxDesign } from "@/components/website-designing/Sections";
import Steps from "@/components/web-develop/Steps";
import Contact from "@/components/web-develop/Contact";

export default function WebsiteDesigningPage() {
  return (
    <div className="clean-type secondary-font overflow-x-clip bg-white text-zinc-800 selection:bg-red-100 selection:text-red-700">
      <NavBar />
      <Hero />
      <Intro />
      <UxDesign />
      <UiDesign />
      <Security />
      <Analytics />
      <Maintenance />
      <Steps />
      <Contact />
      <Footer />
    </div>
  );
}
