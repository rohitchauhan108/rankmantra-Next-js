"use client";

import React, { useEffect, useState } from "react";
import CtaButton from "../ui/CtaButton";
import { BsPeople } from "react-icons/bs";
import Image from "next/image";

const About = () => {
  const [show, setShow] = useState(false);

  const videoStartHandler = () => {
    const video = document.querySelector("#video");
    if (video) {
      video.currentTime = 0;
      video.load();
      setShow(true);
    }
  };

  const clickHandler = () => {
    const video = document.querySelector("#video");
    if (video) {
      video.pause();
      setShow(false);
    }
  };

  return (
    <div className="relative lg:mx-30">
      <h2 className="mb-10 text-3xl font-semibold text-center text-[#7A6960]">
        ABOUT US.
      </h2>

      <div className="flex flex-col lg:flex-row items-center lg:gap-12 secondary-font">
        <div className="lg:w-1/2 w-full md:w-3/4 py-8 lg:py-12 px-6 md:px-0">
          <Image
            src="/assets/about.png"
            alt="About Rankmantra"
            width={800}
            height={600}
            className="w-full lg:h-[1000px] h-[500px] rounded-2xl shadow-2xl"
          />
        </div>
        <div className="lg:w-1/2 w-full md:w-3/4 px-6 md:p-0">
          <div>
            <h1 className="text-3xl font-semibold text-[#7A6960]">
              Since 2015: Digital Marketing in Dehradun,Builtfor Results
            </h1>
            <p className="text-base lg:text-lg mt-5 text-gray-600 primary-font leading-relaxed">
              RankMantra is a digital marketing company in Dehradun that began
              in 2015 with a single client. Today we help businesses in India
              and overseas grow through SEO, PPC, social media and web
              development, using strategies that are smart, fast and AI-driven,
              with reports that show exactly what your budget earns.
            </p>
            <p className="text-base lg:text-lg mt-5 text-gray-600 primary-font leading-relaxed">
              We, as the Best Digital Marketing Agency in Dehradun, are
              dedicated to providing innovative and effective digital solutions
              to our clients, with a goal of achieving long-lasting success for
              their businesses. Each business has its own specific objectives
              and marketing solutions. Our team works in close partnership with
              each client to grasp their business objectives and develop
              custom-made marketing solutions that lead to quantifiable growth.
              Transparency in all our projects; we have regular performance
              reports and are very clear in our communication.
            </p>
            {/* <p className="text-base lg:text-lg mt-5 text-gray-600 primary-font leading-relaxed">
              We use creativity, industry knowledge and knowledge derived from
              data to give you increased visibility on the web, appropriate
              visitors and more and more conversions. Long-lasting engagement is
              our goal by consistently providing you with results that enable
              your business to succeed in the changing digital world. Select
              RankMantra, the Best Digital Marketing Agency in Dehradun, for
              sustainable growth and long-term success.
            </p> */}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-2xl shadow-md shadow-red-600/20 border border-gray-300 border-b-[5px] border-b-red-600 flex flex-col items-start">
              <div className="bg-red-600 w-fit p-3 lg:p-4 rounded-xl shadow-lg shadow-red-600/20 text-white">
                <BsPeople size={"24px"} />
              </div>
              <h2 className="text-[#7A6960] text-lg lg:text-xl font-bold mt-4">
                Expert Mentorship:
              </h2>
              <p className="text-sm lg:text-base text-gray-500 primary-font mt-2">
                We offer you mentorship on the highest level featuring
                customized strategies for this digital era from industry actual
                specialists. We aim to educate businesses on creating effective
                digital growth systems and to embed them within the
                organization.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-2xl shadow-md shadow-red-600/20 border border-gray-300 border-b-[5px] border-b-red-600 flex flex-col items-start">
              <div className="bg-red-600 w-fit p-3 lg:p-4 rounded-xl shadow-lg shadow-red-600/20 text-white">
                <BsPeople size={"24px"} />
              </div>
              <h2 className="text-[#7A6960] text-lg lg:text-xl font-bold mt-4">
                Skill Development:
              </h2>
              <p className="text-sm lg:text-base text-gray-500 primary-font mt-2">
                Practical skill development is an important and integral part in
                real life scenarios. This helps businesses to not just grow but
                to comprehend the concept of digital success in today's
                challenging marketplace.
              </p>
            </div>
          </div>

          <p className="text-base lg:text-lg mt-8 text-gray-600 primary-font italic leading-relaxed">
            Digital marketing company in Dehradun is often tied in to RankMantra
            objective of working to improve brand visibility, engagement,
            traffic quality, and conversion rates. RankMantra strategies have
            formerly helped boost brand visibility, engagement, site visitors,
            and conversion rates, making it a trusted alternative for Dehradun
            digital marketing.
          </p>
          <div className="flex flex-col justify-center sm:flex-row items-center mb-12 lg:mb-0 lg:flex-row gap-6 mt-10">
            <a href="#contact">
              <CtaButton name={"Get Started"} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
