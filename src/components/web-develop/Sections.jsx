"use client";

/* The four text sections between the hero and the three steps. */

import Link from "next/link";
import Image from "next/image";
import { Heading } from "./ui";

export const photo = (id) => `https://images.unsplash.com/${id}?q=80&w=1000`;

export function ContactLink({ dark = false, label = "Contact us" }) {
  return (
    <Link
      href="/contact-us/"
      className={`mt-8 inline-block rounded-full px-8 py-4 font-bold transition hover:translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${
        dark
          ? "bg-white text-red-700 shadow-[0_6px_0_#7f1d1d] hover:shadow-[0_3px_0_#7f1d1d] focus-visible:outline-white"
          : "bg-red-600 text-white shadow-[0_6px_0_#7f1d1d] hover:shadow-[0_3px_0_#7f1d1d] focus-visible:outline-red-600"
      }`}
    >
      {label}
    </Link>
  );
}

export const body = "mt-6 max-w-xl space-y-5 text-base leading-relaxed md:text-lg";

/* Thick red panel: photo on the left, white text on the right. */
export function RedPanel({ image, alt, title, eyebrow, linkLabel, children }) {
  return (
    <div data-motion="panel" className="mx-auto grid max-w-7xl items-center gap-4 rounded-[36px] bg-gradient-to-br from-red-600 to-red-800 p-3 shadow-[0_14px_0_#7f1d1d] sm:p-4 lg:grid-cols-2 lg:gap-14">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[26px] lg:aspect-auto lg:h-full lg:min-h-[520px]">
        <Image src={photo(image)} alt={alt} fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
      </div>
      <div className="px-4 py-8 sm:px-6 lg:py-14 lg:pl-0 lg:pr-12">
        {eyebrow && <p className="mb-3 font-semibold text-red-100">{eyebrow}</p>}
        <Heading dark title={title} />
        <div className={`${body} text-red-50`}>{children}</div>
        <ContactLink dark label={linkLabel} />
      </div>
    </div>
  );
}

export function FramedPhoto({ image, alt, className = "" }) {
  return (
    <div className={`relative aspect-[4/3] overflow-hidden rounded-[32px] border-[10px] border-white shadow-[0_0_0_1px_#eadfd9,0_12px_0_1px_#eadfd9] ${className}`}>
      <Image src={photo(image)} alt={alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="rounded-[22px] object-cover" />
    </div>
  );
}

/* Text beside a framed photo. `paper` is the tinted band with the photo on the right. */
export function PhotoRow({ image, alt, title, highlight, paper = false, children }) {
  return (
    <section className={`px-5 py-20 sm:px-8 lg:py-28 ${paper ? "border-y border-[#eadfd9] bg-[#FAF7F5]" : "bg-white"}`}>
      <div data-motion="split" className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <FramedPhoto image={image} alt={alt} className={paper ? "lg:order-2" : ""} />
        <div>
          <Heading title={title} highlight={highlight} />
          <div className={`${body} text-gray-600`}>{children}</div>
          <ContactLink />
        </div>
      </div>
    </section>
  );
}

export function CustomApps() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div data-motion="intro" className="mx-auto grid max-w-7xl gap-x-20 lg:grid-cols-[1fr_1.2fr]">
        <Heading title="Custom Web" highlight="Applications" />
        <div className={`${body} !max-w-2xl text-gray-600 lg:mt-1`}>
          <p>
            RankMantra specializes in crafting custom web applications that help businesses unlock their full potential.
            Our expert team focuses on creating scalable, secure, and high-performance applications tailored to your
            business&apos;s specific needs.
          </p>
          <p>
            By designing solutions that streamline operations and enhance user experience, we help you stay ahead in a
            competitive market. Whether you&apos;re aiming to boost efficiency, improve workflows, or offer unique
            features, RankMantra delivers web applications that support your goals and drive success. Trust us to deliver
            innovative, reliable, and user-friendly solutions that make a real impact on your business.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Transform() {
  return (
    <section className="bg-white px-5 pb-24 sm:px-8 lg:pb-32">
      <RedPanel image="photo-1547658719-da2b51169166" alt="Web Application Services" title="How Our Web Application Services Transform Your Business">
        <p>
          You can create your website From the beginning and fit your brand correctly. We take care of web design and
          development work from start to finish and built through creative a SEO friendly website.
        </p>
        <p>
          Without a strong foundation, your building is limited and so we&apos;ll help you get the ground work in
          place. Through SEO campaigns we entail to use different tools and improve your website visibility.
        </p>
      </RedPanel>
    </section>
  );
}

/* The Uttrayan's website on its three screen sizes. Each frame has its screenshot's proportions. */
function Devices() {
  const shot = (name) => `/our-work/web/responsive/uttrayan-${name}.webp`;
  const frame = "absolute overflow-hidden border-[#1A0709] bg-[#1A0709]";
  return (
    <div data-motion="sequence" className="relative mx-auto aspect-[1.16] w-full max-w-[640px]">
      <div data-move="riseFar 0" className={`${frame} left-0 top-0 aspect-[1118/743] w-[92%] rounded-[16px] border-[6px] shadow-[0_12px_0_#dccbc3] sm:rounded-[22px] sm:border-[9px]`}>
        <Image src={shot("desktop")} alt="The Uttrayan hotel website on a desktop screen" fill sizes="590px" className="object-cover object-top" />
      </div>
      <div data-move="riseFar 900" className={`${frame} bottom-0 right-0 aspect-[582/777] w-[36%] rounded-[14px] border-[5px] shadow-[0_10px_0_#dccbc3] sm:rounded-[20px] sm:border-[8px]`}>
        <Image src={shot("tablet")} alt="The same website on a tablet" fill sizes="230px" className="object-cover object-top" />
      </div>
      <div data-move="riseFar 1700" className={`${frame} bottom-0 left-[40%] aspect-[342/566] w-[21%] rounded-[12px] border-[4px] shadow-[0_8px_0_#dccbc3] sm:rounded-[18px] sm:border-[6px]`}>
        <Image src={shot("mobile")} alt="The same website on a phone" fill sizes="135px" className="object-cover object-top" />
      </div>
    </div>
  );
}

export function Responsive() {
  return (
    <section className="border-y border-[#eadfd9] bg-[#FAF7F5] px-5 py-20 sm:px-8 lg:py-28">
      <div data-motion="split" className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Heading title="Responsive" highlight="Web Design" />
          <div className={`${body} text-gray-600`}>
            <p>
              Responsive website design is an approach that makes web pages render well on different devices and window or
              screen sizes.
            </p>
            <p>
              Responsive websites are the future and they allow your website adapt to different screen sizes which mean
              that whatever device your web visitor are using.
            </p>
            <p>
              We create this through free tools and you can check if your website fits and adapts to desktop, tablets, or
              mobile screen sizes.
            </p>
          </div>
          <ContactLink />
        </div>
        <Devices />
      </div>
    </section>
  );
}

export function SeoFriendly() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div data-motion="split" className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <FramedPhoto image="photo-1460925895917-afdab827c52f" alt="SEO Friendly" />
        <div>
          <Heading title="Drag, Drop, and Go Are" highlight="SEO Friendly" />
          <div className={`${body} text-gray-600`}>
            <p>
              Website builder drag drop tool with most powerful features like readymade to read your website and go
              through you work.
            </p>
            <p>
              If SEO doesn&apos;t do well, you&apos;ll have to need several plug-ins for that. The URLs aren&apos;t
              humanly readable, you&apos;ll need to customize them.
            </p>
            <p>We lead drag and drop website builders and make best use of robust SEO capabilities.</p>
          </div>
          <ContactLink />
        </div>
      </div>
    </section>
  );
}
