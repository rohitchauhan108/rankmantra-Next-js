import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import SectionMotion from "@/components/ui/SectionMotion";
import motion from "@/components/ui/SectionMotion.module.css";
import { StructuredData, webDevelopmentSchema } from "@/components/ui/StructuredData";
import Hero from "@/components/web-develop/Hero";
import { CustomApps, Responsive, SeoFriendly, Transform } from "@/components/web-develop/Sections";
import Steps from "@/components/web-develop/Steps";
import Contact from "@/components/web-develop/Contact";

export default function WebDevelopPage() {
  return (
    <>
      <StructuredData id="web-development-structured-data" schema={webDevelopmentSchema} />
      <div className={`${motion.page} clean-type secondary-font overflow-x-clip bg-white text-zinc-800 selection:bg-red-100 selection:text-red-700`}>
        <NavBar />
        <Hero />
        <CustomApps />
        <Transform />
        <Responsive />
        <SeoFriendly />
        <Steps />
        <Contact />
        <Footer />
        <SectionMotion />
      </div>
    </>
  );
}
