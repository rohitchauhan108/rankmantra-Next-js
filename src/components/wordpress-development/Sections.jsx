"use client";

/* WordPress Development's own text and photos, in the Web Development page's section styles. */

import { Heading } from "@/components/web-develop/ui";
import { PhotoRow, RedPanel } from "@/components/web-develop/Sections";

export function Intro() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Heading title="Crafting Custom Digital" highlight="Journeys" />
        <div className="mt-10 grid gap-x-20 gap-y-8 lg:grid-cols-[1fr_1.2fr]">
          <p className="text-xl font-semibold leading-relaxed text-gray-900 md:text-2xl md:leading-relaxed">
            We specialize in delivering high-quality WordPress development services tailored to meet the unique needs of
            your business. Whether you&apos;re launching a brand-new website or updating an existing one, our team of
            experts is here to help you build a fully customized, feature-rich site that stands out in the digital world.
          </p>
          <div className="space-y-5 text-base leading-relaxed text-gray-600 md:text-lg">
            <p>
              Our services include custom WordPress theme design, plugin integrations, responsive layouts, and SEO
              optimization, ensuring your site is both visually appealing and easy to navigate on any device. We also
              offer e-commerce solutions using WooCommerce, enabling you to seamlessly sell products and manage orders
              online.
            </p>
            <p>
              We understand the importance of a user-friendly interface and a secure, fast-loading site. That&apos;s why
              we focus on creating websites that not only look great but also deliver excellent performance and
              functionality.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Discovery() {
  return (
    <section className="bg-white px-5 pb-24 sm:px-8 lg:pb-32">
      <RedPanel image="photo-1499951360447-b19be8fe80f5" alt="Discovery & Planning" eyebrow="Phase 01" title="Discovery & Planning" linkLabel="Learn more">
        <p>
          The first step in creating a successful WordPress website is understanding your business goals and audience.
          During this phase, we work closely with you to identify the key features your website needs.
        </p>
        <p>
          We assess your competitors and target market to ensure your website stands out. With a clear strategy in
          place, we create a roadmap to guide the project from start to finish.
        </p>
      </RedPanel>
    </section>
  );
}

export function ThemeDesign() {
  return (
    <PhotoRow paper image="photo-1561070791-2526d30994b5" alt="Custom Theme Design" title="Custom Theme" highlight="Design">
      <p>
        We believe every business is unique, and your website should reflect that. Our team designs custom WordPress
        themes that are visually appealing, on-brand, and optimized for functionality.
      </p>
      <p>
        We focus on creating responsive designs that adapt seamlessly to desktop, tablet, and mobile devices. Whether
        you&apos;re looking for a clean, minimalist design or a bold, modern look, we tailor the theme to fit your
        business identity.
      </p>
    </PhotoRow>
  );
}

export function ContentSetup() {
  return (
    <PhotoRow image="photo-1432888498266-38ffec3eaf0a" alt="Content Management Setup" title="Content Management" highlight="Setup">
      <p>
        Managing content on your website should be simple and intuitive. That&apos;s why we set up a user-friendly
        WordPress content management system (CMS) that allows you to easily update your site without technical knowledge.
      </p>
      <p>
        We upload and organize all essential content, such as text, images, and videos, into a streamlined structure,
        making it easy for you to update and maintain your website.
      </p>
    </PhotoRow>
  );
}

export function Plugins() {
  return (
    <PhotoRow paper image="photo-1551288049-bebda4e38f71" alt="Plugin Integration" title="Plugin" highlight="Integration">
      <p>
        WordPress plugins are powerful tools that extend your website&apos;s functionality. We integrate essential
        plugins that improve your site&apos;s performance, security, and user engagement. Whether it&apos;s adding SEO
        tools like Yoast, optimizing speed with caching plugins, or enhancing security with firewall and backup tools,
        we ensure everything is seamlessly integrated.
      </p>
      <p>
        We also integrate social media plugins, contact forms, and email marketing tools to help your website engage
        visitors and convert them into customers.
      </p>
    </PhotoRow>
  );
}

export function Ecommerce() {
  return (
    <PhotoRow image="photo-1557821552-17105176677c" alt="E-Commerce Integration" title="E-Commerce" highlight="Integration">
      <p>
        If you&apos;re looking to sell products or services online, our WordPress development includes seamless
        e-commerce integration with WooCommerce. We help you set up your online store, from product listings and
        inventory management to payment gateways and order tracking.
      </p>
      <p>
        With secure payment options and easy-to-use checkout systems, we make sure your customers have a smooth shopping
        experience, leading to higher conversion rates and customer satisfaction.
      </p>
    </PhotoRow>
  );
}

export function SeoLaunch() {
  return (
    <section className="bg-white px-5 pb-24 sm:px-8 lg:pb-32">
      <RedPanel image="photo-1460925895917-afdab827c52f" alt="SEO Optimization & Launch" title="SEO Optimization & Launch">
        <p>
          A beautiful website is only effective if it can be found online. We implement best practices for on-page SEO
          during the development phase, ensuring that your website is optimized for search engines. This includes
          optimizing metadata, headings, images, and URL structures for better visibility.
        </p>
        <p>
          We also ensure your website is mobile-friendly, as this is a crucial factor in search engine rankings. After
          thorough testing for functionality and compatibility, we launch your website, ensuring it’s fully responsive
          and performing optimally.
        </p>
      </RedPanel>
    </section>
  );
}
