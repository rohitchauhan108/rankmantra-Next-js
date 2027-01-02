/* Small marks used across the Logo Design page: design-tool tiles and sample logos. */

const svg = { fill: "none", className: "h-full w-full", "aria-hidden": true };

/* The R mark. `ink` is the colour of everything except the red sweep. */
export const RMark = ({ ink = "#1c1917" }) => (
  <svg viewBox="0 0 100 104" {...svg}>
    <path d="M20 4 H66 C88 4 99 18 97 35 C96 45 90 51 80 54 C83 40 76 28 60 28 H18Z" fill={ink} />
    <path d="M18 32 L36 43 C24 46 17 52 12 62Z" fill={ink} />
    <path d="M56 71 C66 70 74 68 80 65 L96 102 H72Z" fill={ink} />
    <path d="M2 102 C3 72 20 53 48 51 C68 50 84 49 96 40 C96 58 80 67 56 69 C36 71 25 82 24 102Z" fill="#dc2626" />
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
