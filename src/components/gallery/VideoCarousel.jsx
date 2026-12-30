"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

const CLOUD = "https://res.cloudinary.com/dxfuimb1a/video/upload";

const cloudVideo = (id) => ({
  src: `${CLOUD}/v1793345638/${id}.mp4`,
  poster: `${CLOUD}/so_1,h_720,q_auto/v1793345638/${id}.jpg`,
});
const localVideo = (name) => ({
  src: `/gallery-videos/${name}.mp4`,
  poster: `/gallery-videos/${name}-poster.webp`,
});

/* Add a video here and it joins the carousel. `pos` keeps faces in the side preview;
   `title` is only read out by screen readers. */
const videos = [
  { ...cloudVideo("v2_b8xpwf"), title: "Inside a Training Session", pos: "50% 45%" },
  { ...cloudVideo("v3_knmgue"), title: "Shubham on Shopify", pos: "50% 45%" },
  { ...localVideo("1"), title: "Candle Blowing Challenge", pos: "50% 0%" },
  { ...localVideo("2"), title: "Blindfold Cup Walk", pos: "50% 20%" },
];

const wrap = (n) => ((n % videos.length) + videos.length) % videos.length;

const centreBox = "aspect-[4/5] w-[82%] sm:aspect-[15/8] sm:w-[66%]";
const controlButton =
  "pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function VideoCarousel() {
  // `position` counts up and down without limit, so the carousel loops with any number of videos.
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);
  const stageRef = useRef(null);
  const videoRefs = useRef(new Map());
  const touchX = useRef(null);

  const active = wrap(position);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.4 }
    );
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  // A video always starts from the beginning when it reaches the centre.
  useEffect(() => {
    const video = videoRefs.current.get(position);
    if (video) video.currentTime = 0;
  }, [position]);

  // Only the centre video plays, and only while it is on screen.
  useEffect(() => {
    videoRefs.current.forEach((video, slot) => {
      if (slot !== position) {
        video.pause();
        return;
      }
      video.muted = muted;
      if (!playing || !inView) {
        video.pause();
        return;
      }
      video.play().catch((error) => {
        if (error.name !== "NotAllowedError") return;
        if (muted) setPlaying(false);
        else setMuted(true);
      });
    });
  }, [position, playing, inView, muted]);

  const move = (by) => setPosition((p) => p + by);
  // Takes the shorter way round the loop.
  const goTo = (index) => {
    const ahead = wrap(index - active);
    move(ahead > videos.length / 2 ? ahead - videos.length : ahead);
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Rankmantra videos">
      <div
        ref={stageRef}
        className="relative flex justify-center overflow-hidden py-3"
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const moved = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(moved) > 50) move(moved < 0 ? 1 : -1);
        }}
      >
        <div className={centreBox} aria-hidden="true" />

        {[-2, -1, 0, 1, 2].map((offset) => {
          const slot = position + offset;
          const video = videos[wrap(slot)];
          const centre = offset === 0;
          return (
            <div
              key={slot}
              aria-hidden={!centre}
              style={{
                transform: `translate(calc(-50% + ${offset * 77}%), -50%) scale(${centre ? 1 : 0.5})`,
                opacity: centre ? 1 : Math.abs(offset) === 1 ? 0.65 : 0,
              }}
              className={`absolute left-1/2 top-1/2 overflow-hidden rounded-2xl bg-[#0b0d17] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${centreBox} ${
                centre ? "z-10 shadow-xl" : ""
              }`}
            >
              {/* The videos are portrait, so a blurred still fills the sides of the frame. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={video.poster} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />
              <video
                ref={(el) => {
                  if (el) videoRefs.current.set(slot, el);
                  else videoRefs.current.delete(slot);
                }}
                src={video.src}
                poster={video.poster}
                aria-label={video.title}
                preload="none"
                muted
                playsInline
                tabIndex={-1}
                onClick={() => centre && setPlaying((p) => !p)}
                onEnded={() => centre && move(1)}
                className="absolute inset-0 h-full w-full object-contain"
              />
              {/* Side previews are filled edge to edge; this fades away as a video reaches the centre. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={video.poster}
                alt=""
                style={{ objectPosition: video.pos }}
                className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${
                  centre ? "opacity-0" : "opacity-100"
                }`}
              />
            </div>
          );
        })}

        {/* The side videos act as the previous and next buttons. */}
        {[
          { by: -1, side: "left-0", label: "Previous video" },
          { by: 1, side: "right-0", label: "Next video" },
        ].map(({ by, side, label }) => (
          <button
            key={label}
            type="button"
            aria-label={`${label}: ${videos[wrap(position + by)].title}`}
            onClick={() => move(by)}
            className={`absolute top-1/2 z-10 h-1/2 w-[8%] -translate-y-1/2 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-red-600 sm:w-[16%] ${side}`}
          />
        ))}

        {/* Controls sit over the centre video and stay put while the videos slide. */}
        <div className={`pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 ${centreBox}`}>
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between sm:inset-x-4 sm:bottom-4">
            <button
              type="button"
              aria-label={playing ? "Pause video" : "Play video"}
              onClick={() => setPlaying((p) => !p)}
              className={controlButton}
            >
              {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
            </button>
            <div className="pointer-events-auto flex rounded-full bg-black/45 px-1.5">
              {videos.map((video, i) => (
                <button
                  key={video.src}
                  type="button"
                  aria-label={`Show video: ${video.title}`}
                  aria-current={i === active}
                  onClick={() => goTo(i)}
                  className="group flex h-7 w-6 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span className={`h-2.5 w-2.5 rounded-full transition ${i === active ? "bg-white" : "bg-white/45 group-hover:bg-white/80"}`} />
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label={muted ? "Turn sound on" : "Turn sound off"}
              onClick={() => setMuted((m) => !m)}
              className={controlButton}
            >
              {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
