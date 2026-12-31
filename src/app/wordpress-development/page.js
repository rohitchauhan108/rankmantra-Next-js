import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import Hero from "@/components/wordpress-development/Hero";
import { ContentSetup, Discovery, Ecommerce, Intro, Plugins, SeoLaunch, ThemeDesign } from "@/components/wordpress-development/Sections";
import Steps from "@/components/web-develop/Steps";
import Contact from "@/components/web-develop/Contact";

export default function WordPressDevelopmentPage() {
  return (
    <div className="clean-type secondary-font overflow-x-clip bg-white text-zinc-800 selection:bg-red-100 selection:text-red-700">
      <NavBar />
      <Hero />
      <Intro />
      <Discovery />
      <ThemeDesign />
      <ContentSetup />
      <Plugins />
      <Ecommerce />
      <SeoLaunch />
      <Steps />
      <Contact />
      <Footer />
    </div>
  );
}
