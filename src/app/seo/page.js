import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import SectionMotion from "@/components/ui/SectionMotion";
import motion from "@/components/ui/SectionMotion.module.css";
import { StructuredData, seoSchema } from "@/components/ui/StructuredData";
import Hero from "@/components/seo/Hero";
import { Intro, Process, SeoServices } from "@/components/seo/Sections";
import Contact from "@/components/seo/Contact";

export default function SeoPage() {
  return (
    <>
      <StructuredData id="seo-structured-data" schema={seoSchema} />
      <div className={`${motion.page} clean-type secondary-font overflow-x-clip bg-white text-zinc-800 selection:bg-red-100 selection:text-red-700`}>
        <NavBar />
        <Hero />
        <Intro />
        <SeoServices />
        <Process />
        <Contact />
        <Footer />
        <SectionMotion />
      </div>
    </>
  );
}
