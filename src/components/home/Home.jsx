"use client";

import React from 'react'
import NavBar from '@/components/ui/NavBar'
import Hero from './Hero'
import About from './About'
import Services from '@/components/services/Services'
import Clients from './Clients'
import Team from './Team'
import Footer from '@/components/ui/Footer'
import Review from './Review';
import WhyChooseUs from "./WhyChooseUs";
import ServicesGlobe from "./ServicesGlobe";
import ServicesTicker from "./ServicesTicker";
import StatsBand from "./StatsBand";
import Process from "./Process";
import HomeFaq from "./HomeFaq";
import CtaBand from "./CtaBand";

const Home = () => {
  return (
    <div className="clean-type w-full min-h-lvh secondary-font text-zinc-800">
      <NavBar variant="home" />
      
      <section className="relative w-full overflow-hidden">
        <Hero />
      </section>

      {/* 3D crossed ribbons listing every service */}
      <ServicesTicker />

      {/* Count-up stats on 3D tilt tiles */}
      <StatsBand />

      <About />

      <ServicesGlobe />

      <section className="w-full py-20 overflow-hidden bg-[#F7F3F1] border-b border-orange-100">
        <Clients />
      </section>

      <section id="services" className="w-full py-20 lg:px-10 overflow-hidden bg-white border-b border-orange-100">
        <Services />
      </section>

      <Process />

      <WhyChooseUs />

      <section className="w-full max-h-fit py-16 lg:px-32 overflow-hidden border-b border-orange-100">
        <div className="mx-auto w-full max-w-7xl">
          <Team />
        </div>
      </section>

      <section className="w-full max-h-fit py-16 lg:px-32 overflow-hidden bg-[#FAF7F5] border-b border-orange-100">
        <div className="mx-auto w-full max-w-7xl">
          <Review/>
        </div>
      </section>

      <HomeFaq />

      <CtaBand />

      <Footer />
    </div>
  )
}

export default Home
