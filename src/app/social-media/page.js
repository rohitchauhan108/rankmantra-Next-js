import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import Hero from "@/components/social-media/Hero";
import { ContentSystem, Intro, Schedule, SeoHelp, WhatYouGet } from "@/components/social-media/Sections";
import Steps from "@/components/web-develop/Steps";
import EnvelopeContact from "@/components/social-media/EnvelopeContact";

const steps = [
  { title: "Schedule a call", text: "Tell us about your business, your audience and which networks matter to you.", img: "/assets/call.jpg", btn: "Schedule now" },
  { title: "Get your plan", text: "We recommend the package that fits your goals and budget.", img: "/assets/plan.jpg", btn: "Get plan" },
  { title: "Grow your audience", text: "We create and publish your content, manage your accounts and report on progress every month.", img: "/assets/win.jpg", btn: "Get started" },
];

export default function SocialMediaPage() {
  return (
    <div className="clean-type secondary-font overflow-x-clip bg-white text-zinc-800 selection:bg-red-100 selection:text-red-700">
      <NavBar />
      <Hero />
      <Intro />
      <WhatYouGet />
      <Schedule />
      <ContentSystem />
      <SeoHelp />
      <Steps title="How" highlight="it works" items={steps} />
      <EnvelopeContact />
      <Footer />
    </div>
  );
}
