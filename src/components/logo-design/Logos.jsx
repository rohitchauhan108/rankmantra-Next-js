/* Small marks used across the Logo Design page: design-tool tiles and sample logos. */

const svg = { fill: "none", className: "h-full w-full", "aria-hidden": true };

/* RankMantra's own "rm" mark, traced from the favicon so it stays sharp at any size. */
export const RmMark = () => (
  <svg viewBox="24 71.5 150.5 58" {...svg}>
    <path d="M24 129.5 V84.5 Q24 71.5 37 71.5 H73.5 V89 H46.5 Q43.5 89 43.5 92 V129.5Z" fill="#dd0b13" />
    <path d="M85 129.5 V71.5 H161.5 Q174.5 71.5 174.5 84.5 V129.5 H155 V92 Q155 89 152 89 H138 V129.5 H118.5 V89 H105 V129.5Z" fill="#494949" />
  </svg>
);

const LookaMark = ({ className }) => (
  <svg viewBox="0 0 60 56" fill="none" aria-hidden="true" className={className}>
    <path d="M16 0 H44 C54 0 60 6 60 16 V34 C60 40 56 44 51 44 V50 C51 54 47 56 44 53 L36 46 H16 C6 46 0 40 0 30 V16 C0 6 6 0 16 0Z" fill="#6d28d9" />
    <path d="M24 12 C34 12 42 18 42 27 C42 33 38 37 32 37 C23 37 18 29 18 20 C18 15 20 12 24 12Z" fill="#fff" />
  </svg>
);

/* App-icon tiles. Size and position come from `className`. */
export function ToolTile({ tool, className = "" }) {
  const box = `grid place-items-center overflow-hidden font-bold ${className}`;
  if (tool === "ai") return <span aria-hidden="true" className={`${box} border-2 border-[#ff9a00]/70 bg-[#330000] text-[#ff9a00]`}>Ai</span>;
  if (tool === "ps") return <span aria-hidden="true" className={`${box} bg-[#001e36] text-[#31a8ff]`}>Ps</span>;
  if (tool === "canva") return <span aria-hidden="true" className={`${box} bg-gradient-to-br from-[#00c4cc] via-[#3b82f6] to-[#7d2ae8] text-white`}><span className="text-[0.56em] italic">Canva</span></span>;
  return <span aria-hidden="true" className={`${box} bg-white text-[#4c1d95]`}><LookaMark className="w-[54%]" /></span>;
}
