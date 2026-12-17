"use client";

import React from 'react'
import NavBar from '@/components/ui/NavBar'
import Hero from './Hero'
import About from './About'
import Services from '@/components/services/Services'
import Clients from './Clients'
import Team from './Team'
import Contact from '@/components/contact/Contact'
import Footer from '@/components/ui/Footer'
import Newsletter from './Newsletter'
import Review from './Review';
import WhyChooseUs from "./WhyChooseUs";
import ServicesGlobe from "./ServicesGlobe";

const Home = () => {
  return (
    <div className="w-full min-h-lvh secondary-font">
      <NavBar variant="home" />
      
      <section className="relative w-full overflow-hidden">
        <Hero />
      </section>

      <section id="about" className="w-full lg:px-2 py-20 overflow-hidden bg-[#ffffff] border-b border-orange-100">
        <div className="mx-auto w-full max-w-7xl">
          <About />
        </div>
      </section>

      <ServicesGlobe />


      <section id="services" className="w-full py-20 lg:px-10 overflow-hidden pink-dot-pattern border-b border-orange-100">
        <Services />
      </section>

      <WhyChooseUs />

      <section className="w-full max-h-fit py-16 lg:px-32 overflow-hidden border-b border-orange-100">
        <div className="mx-auto w-full max-w-7xl">
          <Team />
        </div>
      </section>

      <section className="w-full max-h-fit py-16 lg:px-32 overflow-hidden border-b border-orange-100">
        <div className="mx-auto w-full max-w-7xl">
          <Review/>
        </div>
      </section>

      <section className="w-full max-h-fit py-16 lg:px-32 overflow-hidden pink-dot-pattern border-b border-orange-100">
        <div className="mx-auto w-full max-w-7xl">
          <Clients />
        </div>
      </section>

      <section id="contact" className="w-full max-h-fit py-16 lg:px-32 overflow-hidden border-b border-orange-100">
        <div className="mx-auto w-full max-w-7xl">
          <Contact />
        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  )
}

export default Home
