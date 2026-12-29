'use client'

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { SectionHeading } from "./fx";

const teamMembers = [
  {
    name: "Priyanka Anand",
    role: "CEO",
    linkedin: "https://www.linkedin.com/in/priyanka-anand-13a359b6/",
    img: "/team/priyanka-anand.jpg"
  },
  {
    name: "Abhishek Anand",
    role: "Co-Founder",
    linkedin: "https://www.linkedin.com/in/abhishek-anand-47265815/",
    img: "/our-team/1.webp"
  },
  {
    name: "Paras Arora",
    role: "Director",
    linkedin: "https://www.linkedin.com/in/paras-arora-7289253b/",
    img: "/team/director.jpg"
  }
];

// useLayoutEffect warns during SSR; fall back to useEffect on the server.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const CENTER_INDEX = 1;

const Team = () => {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const isInView = useInView(containerRef, { once: true, amount: 0.4 });

  // Offset of each card from the centre card, so every card can start stacked on it.
  const [offsets, setOffsets] = useState(teamMembers.map(() => ({ x: 0, y: 0 })));
  const [measured, setMeasured] = useState(false);
  const [spread, setSpread] = useState(false);

  useIsoLayoutEffect(() => {
    const measure = () => {
      const center = cardRefs.current[CENTER_INDEX];
      if (!center) return;
      const c = { x: center.offsetLeft, y: center.offsetTop };
      setOffsets(
        cardRefs.current.map((el) =>
          el ? { x: c.x - el.offsetLeft, y: c.y - el.offsetTop } : { x: 0, y: 0 }
        )
      );
      setMeasured(true);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Step 1: section enters view -> first member appears in the centre.
  // Step 2: after a short pause, the cards spread out to their own places.
  useEffect(() => {
    if (!isInView) return;
    const t = setTimeout(() => setSpread(true), 900);
    return () => clearTimeout(t);
  }, [isInView]);

  const getAnimate = (index) => {
    if (spread) return { x: 0, y: 0, opacity: 1, scale: 1 };
    const atCenter = { x: offsets[index].x, y: offsets[index].y };
    if (index === 0) {
      // First member shows alone in the centre once in view.
      return isInView ? { ...atCenter, opacity: 1, scale: 1 } : { ...atCenter, opacity: 0, scale: 0.8 };
    }
    // Others wait hidden behind the first one.
    return { ...atCenter, opacity: 0, scale: 0.9 };
  };

  return (
    <div className="text-[#7A6960]">
      <div className="mb-12">
        <SectionHeading
          eyebrow="Meet the Team"
          title="Our"
          highlight="Leadership"
          lead="The people behind RankMantra, guiding the strategy and growth of every client since 2015."
        />
      </div>

      <div
        ref={containerRef}
        className="relative flex flex-wrap justify-center items-center gap-28 p-5 lg:p-0"
      >
        {teamMembers.map((member, index) => (
          <motion.div
            key={member.name}
            ref={(el) => (cardRefs.current[index] = el)}
            className="relative w-full sm:w-[250px]"
            style={{
              zIndex: index === 0 ? 30 : index === CENTER_INDEX ? 20 : 10,
              visibility: measured ? "visible" : "hidden"
            }}
            initial={false}
            animate={getAnimate(index)}
            transition={{
              type: "spring",
              stiffness: 70,
              damping: 16,
              opacity: { duration: 0.5, delay: spread && index !== 0 ? 0.15 : 0 }
            }}
          >
            <Image
              src={member.img}
              alt={member.name}
              width={250}
              height={250}
              className="w-full h-[250px] sm:h-[250px] rounded-full object-cover"
            />
            <div className="absolute top-0 left-0 right-0 bottom-0 flex justify-center items-center opacity-0 hover:opacity-100 transition-opacity">
              <a
                href={member.linkedin}
                aria-label={`View ${member.name}'s LinkedIn profile`}
                className="text-blue-600 text-4xl mx-3 p-2 rounded-full bg-white hover:bg-blue-600 hover:text-white transition-all duration-300"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin />
              </a>
            </div>
            <div className="mt-4 text-center">
              <h3 className="text-lg font-semibold text-zinc-900">{member.name}</h3>
              <p className="text-sm text-gray-600">{member.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Team;
