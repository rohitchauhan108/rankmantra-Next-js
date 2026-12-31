import Image from "next/image";
import { FaLinkedinIn } from "react-icons/fa";
import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";

export const metadata = {
  title: "Our Team | RankMantra",
  description:
    "Meet the RankMantra team: the developers, designers, video editors and SEO specialists behind our work.",
  alternates: { canonical: "https://rankmantra.com/our-team/" },
};

/* To use a real photo, save it in public/team and add `photo: "/team/file-name.webp"`.
   Add `linkedin: "https://..."` to link straight to a profile instead of a name search.
   `hideLinkedin: true` leaves out the LinkedIn button. */
const rows = [
  {
    card: "w-[calc(50%-6px)] aspect-[3/4] sm:aspect-[7/6] md:w-[calc(50%-10px)] md:max-w-[400px]",
    members: [
      { id: "uzma-parveen", name: "Uzma Parveen", tag: "HR" },
      { id: "kavita-arora", name: "Kavita Arora", tag: "BDM" },
    ],
  },
  {
    // Four per row on desktop, three on tablet, two on phones; the last row is centred.
    card: "w-[calc(50%-6px)] aspect-[3/4] sm:aspect-[7/6] md:aspect-[4/5] md:w-[calc((100%-40px)/3)] lg:aspect-[7/6] lg:w-[calc((100%-60px)/4)]",
    members: [
      { id: "rohit-chauhan", name: "Rohit Chauhan", tag: "Developer" },
      { id: "anuj-kaundal", name: "Anuj Kaundal", tag: "Developer" },
      { id: "salamat-khan", name: "Salamat Khan", tag: "Graphic Designer" },
      { id: "mahiman-rathore", name: "Mahiman Siingh Rathore", tag: "Video Editor" },
      { id: "piyush-khanna", name: "Piyush Khanna", tag: "Video Editor" },
      { id: "hemant-kumar", name: "Hemant Kumar", tag: "Ads Specialist" },
      { id: "arpita-rawat", name: "Arpita Rawat", tag: "Lead SEO" },
      { id: "abhay-rana", name: "Abhay Sigh Rana", tag: "SEO" },
      { id: "ayan-siddiqui", name: "Ayan Siddiqui", tag: "SEO" },
      { id: "yogita", name: "Yogita Rawat", tag: "SEO Intern", hideLinkedin: true },
      { id: "sunaina", name: "Sunaina Singh", tag: "SEO Intern", hideLinkedin: true },
    ],
  },
];

function MemberCard({ member, className }) {
  const { id, name, tag, photo, linkedin, hideLinkedin } = member;
  const linkedinUrl =
    linkedin ||
    `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(`${name} RankMantra`)}`;

  return (
    <li
      className={`group relative overflow-hidden rounded-2xl bg-[#0b0d17] shadow-[0_18px_35px_-18px_rgba(11,13,23,0.55)] ring-red-600 transition-shadow duration-300 hover:ring-2 md:rounded-3xl ${className}`}
    >
      {/* Red studio light behind the person */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_75%_70%_at_50%_38%,#dc2626_0%,#7f1d1d_48%,#1c0c14_100%)]"
      />
      {/* Photos fill the card; the drawn avatars sit above the text. */}
      <div className={`absolute inset-x-0 ${photo ? "inset-y-0" : "top-[4%] h-[66%] sm:h-[74%]"}`}>
        <Image
          src={photo || `/team/avatars/${id}.svg`}
          alt={photo ? name : ""}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className={`transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none ${
            photo ? "object-cover object-top" : "origin-bottom object-contain object-bottom"
          }`}
        />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#0b0d17] from-25% via-[#0b0d17]/80 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 md:p-4">
        <div className="min-w-0">
          <span className="inline-block whitespace-nowrap rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-semibold leading-none text-white md:px-3 md:py-1.5 md:text-xs">
            {tag}
          </span>
          <h2 className="mt-2 text-[15px] font-bold leading-tight text-white md:text-lg">{name}</h2>
        </div>
        {!hideLinkedin && (
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Find ${name} on LinkedIn (opens in a new tab)`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm text-white transition hover:border-red-600 hover:bg-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <FaLinkedinIn aria-hidden="true" />
          </a>
        )}
      </div>
    </li>
  );
}

/* Glowing ribbons in the top corners. */
function Ribbons() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 520"
      preserveAspectRatio="xMidYMin slice"
      className="pointer-events-none absolute inset-x-0 top-16 h-[420px] w-full md:h-[520px]"
    >
      <defs>
        <linearGradient id="ribbon-left" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#dc2626" stopOpacity="0.6" />
          <stop offset="1" stopColor="#dc2626" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ribbon-right" x1="1" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor="#dc2626" stopOpacity="0.65" />
          <stop offset="1" stopColor="#dc2626" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path fill="url(#ribbon-left)" d="M0 205c90 34 180 26 262-26C214 250 120 306 0 372z" />
      <path fill="none" stroke="#f87171" strokeWidth="2" strokeOpacity="0.8" d="M0 205c90 34 180 26 262-26" />
      <path fill="url(#ribbon-right)" d="M1440 0c-96 44-118 128-172 190-44 50-104 74-176 72 150 34 262 6 348-92z" />
      <path fill="none" stroke="#f87171" strokeWidth="2" strokeOpacity="0.8" d="M1440 0c-96 44-118 128-172 190-44 50-104 74-176 72" />
    </svg>
  );
}

function Dots({ className }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute hidden h-44 w-16 bg-[radial-gradient(circle,#fca5a5_2px,transparent_2.5px)] bg-[length:16px_16px] xl:block ${className}`}
    />
  );
}

export default function OurTeamPage() {
  return (
    <div className="secondary-font overflow-x-hidden bg-white text-zinc-800 selection:bg-red-600 selection:text-white">
      <NavBar />
      <main>
        {/* Dark hero with the same curved edge as the gallery page */}
        <header className="relative overflow-hidden bg-[#0b0d17] px-4 pb-24 pt-28 text-center text-white sm:px-6 md:pb-36 md:pt-32">
          <Ribbons />
          <div className="relative">
            <p className="inline-block rounded-full border border-red-500/60 bg-red-600/15 px-5 py-2 text-sm font-semibold text-white">
              About Us
            </p>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-7xl">
              Meet Our{" "}
              <span className="relative inline-block text-red-600">
                Team
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 16"
                  fill="none"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-2.5 w-full md:-bottom-3 md:h-4"
                >
                  <path d="M4 12C56 3 134 2 196 8" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-zinc-300 md:mt-9 md:text-lg">
              A passionate and skilled team working together to deliver creative, technical, and result-driven solutions.
            </p>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            className="absolute inset-x-0 -bottom-px h-10 w-full text-white md:h-[72px]"
          >
            <path fill="currentColor" d="M0 22c190-34 360 0 610 34s560 34 830-24v58H0z" />
          </svg>
        </header>

        {/* Cards on white */}
        <section aria-label="Team members" className="relative px-4 pb-20 pt-6 sm:px-6 md:pb-28 md:pt-8">
          <Dots className="left-3 top-8" />
          <Dots className="bottom-20 right-3" />
          <div className="relative mx-auto max-w-7xl space-y-3 md:space-y-5">
            {rows.map((row) => (
              <ul key={row.members[0].id} className="flex flex-wrap justify-center gap-3 md:gap-5">
                {row.members.map((member) => (
                  <MemberCard key={member.id} member={member} className={row.card} />
                ))}
              </ul>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
