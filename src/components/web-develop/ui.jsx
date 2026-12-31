"use client";

/* Small pieces shared by the sections of the Web Development page. */

export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600";

export function scrollToContact() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("contact")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}

export function Heading({ title, highlight, children, dark = false, className = "" }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 className={`text-balance text-3xl leading-[1.1] sm:text-4xl lg:text-5xl ${dark ? "text-white" : "text-gray-900"}`}>
        {title} {highlight && <span className={dark ? "text-red-500" : "text-red-600"}>{highlight}</span>}
      </h2>
      {children && (
        <p className={`mt-5 text-base leading-relaxed md:text-lg ${dark ? "text-red-100/80" : "text-gray-600"}`}>{children}</p>
      )}
    </div>
  );
}
