"use client";

import { useCallback, useEffect, useRef } from "react";

const DURATION = 1700;
const SPREAD = 350; // how far apart the first and last photo set off
const PAUSE = 300; // lets the globe be seen before it opens
const SPIN = 0.00045; // radians per millisecond
const TILT = 0.32;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

const easeInOut = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
const mix = (from, to, t) => from + (to - from) * t;

/* Gathers the `[data-photo]` tiles inside the returned ref into a turning globe, then
   unfolds them into the grid once the visitor scrolls there. Each photo is a circle in the
   globe and opens to its full shape on the way out. The page layout never changes, and
   without JavaScript, or with reduced motion, the photos simply stay in the grid. */
export default function usePhotoBall() {
  const gridRef = useRef(null);
  const openRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tiles = [...grid.querySelectorAll("[data-photo]")];
    let radius, centreY, places;
    let frame = 0;
    let timer;
    let openedAt = null;

    const measure = () => {
      radius = Math.min(200, grid.offsetWidth * 0.42);
      centreY = radius + 12;
      places = tiles.map((tile, i) => {
        const { offsetWidth: w, offsetHeight: h, offsetLeft, offsetTop } = tile;
        // Points spread evenly over a sphere.
        const y = 1 - (2 * (i + 0.5)) / tiles.length;
        const side = Math.min(w, h);
        const ring = tile.querySelector("[data-ring]");
        const scale = (radius * 0.6) / side;
        ring.style.width = ring.style.height = `${side}px`;
        ring.style.borderWidth = `${3 / scale}px`;
        return {
          dx: grid.offsetWidth / 2 - (offsetLeft + w / 2),
          dy: centreY - (offsetTop + h / 2),
          scale,
          ringEl: ring,
          insetX: (w - side) / 2,
          insetY: (h - side) / 2,
          round: side / 2,
          corner: parseFloat(getComputedStyle(tile).borderTopLeftRadius),
          y,
          girth: Math.sqrt(1 - y * y),
          angle: i * GOLDEN_ANGLE,
        };
      });
    };

    const draw = (now) => {
      const elapsed = openedAt === null ? 0 : now - openedAt;
      tiles.forEach((tile, i) => {
        const p = places[i];
        const angle = p.angle + now * SPIN;
        const x = Math.cos(angle) * p.girth;
        const depth = Math.sin(angle) * p.girth;
        const y = p.y * Math.cos(TILT) - depth * Math.sin(TILT);
        const z = p.y * Math.sin(TILT) + depth * Math.cos(TILT);
        const near = 1 / (1 - z * 0.22);
        const reach = radius * 0.72 * near;

        const delay = (i / (tiles.length - 1)) * SPREAD;
        const t = easeInOut(Math.min(1, Math.max(0, (elapsed - delay) / DURATION)));
        const away = 1 - t;

        tile.style.transform =
          `translate3d(${(p.dx + x * reach) * away}px, ${(p.dy + y * reach) * away}px, 0) ` +
          `perspective(900px) rotateY(${x * 40 * away}deg) rotateX(${-y * 34 * away}deg) ` +
          `scale(${mix(p.scale * near, 1, t)})`;
        tile.style.clipPath =
          `inset(${p.insetY * away}px ${p.insetX * away}px round ${mix(p.round, p.corner, t)}px)`;
        p.ringEl.style.opacity = Math.max(0, 1 - t * 4);
        tile.style.zIndex = Math.round((z + 1) * 50);
      });
      return elapsed >= DURATION + SPREAD;
    };

    const finish = () => {
      cancelAnimationFrame(frame);
      tiles.forEach((tile) => {
        ["transform", "clip-path", "z-index", "will-change"].forEach((name) => tile.style.removeProperty(name));
        tile.querySelector("[data-ring]").style.opacity = 0;
      });
      openRef.current = null;
    };

    const onScreen = () => grid.getBoundingClientRect().top < window.innerHeight;
    const reached = () =>
      grid.getBoundingClientRect().top + centreY < window.innerHeight * 0.64;

    const loop = (now) => {
      if (openedAt !== null || onScreen()) {
        if (draw(now)) return finish();
      }
      frame = requestAnimationFrame(loop);
    };

    const stopListening = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
    const open = () => {
      if (openedAt !== null) return;
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      openedAt = performance.now();
    };
    const onScroll = () => {
      if (!reached()) return;
      window.removeEventListener("scroll", onScroll);
      timer = setTimeout(open, PAUSE);
    };
    const onResize = () => measure();

    measure();
    // Reloaded part-way down the page: leave the photos where they are.
    if (reached()) return;

    tiles.forEach((tile) => { tile.style.willChange = "transform, clip-path"; });
    openRef.current = open;
    draw(performance.now());
    frame = requestAnimationFrame(loop);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      stopListening();
      clearTimeout(timer);
      finish();
    };
  }, []);

  const onFocusCapture = useCallback(() => openRef.current?.(), []);
  // A click on the globe opens the globe, not the photo under the pointer.
  const onClickCapture = useCallback((e) => {
    if (!openRef.current) return;
    e.stopPropagation();
    openRef.current();
  }, []);

  return { ref: gridRef, onFocusCapture, onClickCapture };
}
