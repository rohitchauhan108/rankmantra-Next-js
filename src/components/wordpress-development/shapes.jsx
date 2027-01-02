/* Geometry for the slanted, soft-cornered shapes on the WordPress page.
   Corners are always listed clockwise from the top left. */

const n = (v) => Number(v.toFixed(6));

/* SVG path for a polygon whose corners are rounded by `r`. */
export function roundedPath(points, r) {
  const toward = (from, to) => {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const length = Math.sqrt(dx * dx + dy * dy);
    const k = Math.min(r, length / 2) / length;
    return `${n(from[0] + dx * k)} ${n(from[1] + dy * k)}`;
  };
  return `${points
    .map((p, i) => {
      const before = points[(i + points.length - 1) % points.length];
      const after = points[(i + 1) % points.length];
      return `${i ? "L" : "M"}${toward(p, before)} Q${p[0]} ${p[1]} ${toward(p, after)}`;
    })
    .join(" ")}Z`;
}

/* Style that lays a w × h box onto four corners, in perspective. */
export function onQuad(w, h, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
  const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / den;
  const k = (dx1 * sy - sx * dy1) / den;
  const m = [
    (x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w,
    (x3 - x0 + k * x3) / h, (y3 - y0 + k * y3) / h, 0, k / h,
    0, 0, 1, 0,
    x0, y0, 0, 1,
  ];
  return { width: w, height: h, transformOrigin: "0 0", transform: `matrix3d(${m.map((v) => Number(v.toFixed(9))).join(",")})` };
}

/* A fixed-size drawing that scales as one piece. Set --s (the scale) with a class. */
export function Stage({ width, height, className = "", children }) {
  return (
    <div className={`relative shrink-0 ${className}`} style={{ width: `calc(${width}px * var(--s))`, height: `calc(${height}px * var(--s))` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width, height, transform: "scale(var(--s))" }}>
        {children}
      </div>
    </div>
  );
}

/* Clips its children to a polygon drawn in a w × h space, at any rendered size. */
export function Clipped({ id, width, height, points, radius, className = "", children }) {
  return (
    <div className={className} style={{ clipPath: `url(#${id})` }}>
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path d={roundedPath(points, radius)} transform={`scale(${1 / width} ${1 / height})`} />
        </clipPath>
      </svg>
      {children}
    </div>
  );
}

/* The fine grid from the site's dark heroes. */
export function Grid({ dark = false }) {
  const line = dark ? "#fff" : "#7f1d1d";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${dark ? "opacity-[0.06]" : "opacity-[0.045]"}`}
      style={{
        backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
        backgroundSize: "56px 56px",
        // Light sections sit on white ones, so the grid fades out at their edges.
        maskImage: dark ? undefined : "linear-gradient(transparent, #000 15%, #000 85%, transparent)",
      }}
    />
  );
}

export const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-red-700 px-6 sm:px-7 py-3.5 font-bold text-white shadow-[0_5px_0_#7f1d1d] transition hover:translate-y-0.5 hover:shadow-[0_3px_0_#7f1d1d] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";
