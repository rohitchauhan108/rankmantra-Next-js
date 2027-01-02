"use client";

/* Website Designing's own text and photos, in the Web Development page's section styles. */

import { PhotoRow, RedPanel } from "@/components/web-develop/Sections";

export function Intro() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div data-motion="parts" className="mx-auto grid max-w-7xl gap-x-20 gap-y-8 lg:grid-cols-[1fr_1.2fr]">
        <p data-move="rise 0" className="text-xl font-semibold leading-relaxed text-gray-900 md:text-2xl md:leading-relaxed">
          Your website is often the first point of contact potential customers have with your business, making it a
          critical tool for creating a strong first impression. We specialize in custom website design services that are
          tailored to meet your specific business needs.
        </p>
        <div data-move="openRight 350" className="space-y-5 text-base leading-relaxed text-gray-600 md:text-lg">
          <p>
            Our team designs websites with a user-first approach, ensuring easy navigation and seamless functionality
            across all devices. We focus on creating responsive, mobile-friendly designs that deliver an exceptional
            experience for visitors, whether they&apos;re browsing on a desktop or smartphone. With built-in SEO
            optimization, your site will be positioned to rank higher on search engines, attracting more organic traffic.
          </p>
          <p>
            From stunning visuals to intuitive user interfaces, our goal is to ensure your website not only looks amazing
            but also drives results. Whether you need a simple landing page or a fully functional e-commerce site,
            we&apos;re here to bring your vision to life and help your business thrive online. Let us create a website
            that leaves a lasting impression.
          </p>
        </div>
      </div>
    </section>
  );
}

export function UxDesign() {
  return (
    <section className="bg-white px-5 pb-24 sm:px-8 lg:pb-32">
      <RedPanel image="photo-1545235617-9465d2a55698" alt="UX Design" title="User Experience (UX) Design">
        <p>Clear, intuitive menus and search options make it easy for users to find what they need.</p>
        <p>
          Your website will adapt seamlessly to all devices—smartphones, tablets, and desktops. Fast-loading pages to
          retain visitors and improve overall performance.
        </p>
        <p>
          We ensure your site is accessible to all, including those with disabilities, using screen readers, and
          high-contrast text.
        </p>
      </RedPanel>
    </section>
  );
}

export function UiDesign() {
  return (
    <PhotoRow paper image="photo-1558655146-d09347e92766" alt="UI Design" title="User Interface" highlight="(UI) Design">
      <p>A cohesive design with consistent colors, fonts, and elements across the site.</p>
      <p>Important elements like headlines and calls-to-action (CTAs) will grab attention.</p>
      <p>Proper spacing between elements to prevent clutter and enhance readability.</p>
    </PhotoRow>
  );
}

export function Security() {
  return (
    <PhotoRow image="photo-1550751827-4bd374c3f58b" alt="Security" title="Security">
      <p>
        Protect your users&apos; data with secure Socket Layer encryption, building trust. Regular backups ensure your
        data is safe.
      </p>
      <p>We implement measures to protect against hacking and other vulnerabilities.</p>
      <p>We lead drag and drop website builders and make best use of robust SEO capabilities.</p>
    </PhotoRow>
  );
}

export function Analytics() {
  return (
    <PhotoRow paper image="photo-1460925895917-afdab827c52f" alt="Analytics" title="Analytics" highlight="& Testing">
      <p>Tools like Google Analytics help monitor performance and improve your website.</p>
      <p>We test different page versions to ensure the best user experience and conversion rates.</p>
    </PhotoRow>
  );
}

export function Maintenance() {
  return (
    <section className="bg-white px-5 pb-24 pt-20 sm:px-8 lg:pb-32 lg:pt-28">
      <RedPanel image="photo-1517245386807-bb43f82c33c4" alt="Maintenance" title="Maintenance">
        <p>Keep your website’s content, software, and plugins up-to-date.</p>
        <p>We constantly monitor for issues, ensuring a smooth and error-free experience for your visitors.</p>
        <p>
          We continuously monitor and improve your website’s performance to ensure fast loading times, seamless user
          experiences, and high efficiency, even as traffic grows.
        </p>
      </RedPanel>
    </section>
  );
}
