"use client";

/* Scroll animation for the website service pages, in the same style as the Shopify hero:
   the middle part slides up, then the sides open out from it. It plays once per page load,
   when a section comes into view, or straight away if it is already in view (for example
   after refreshing halfway down the page).

   To use it, put `motion.page` from SectionMotion.module.css on the page's wrapper, render
   <SectionMotion /> inside it, and mark the sections:
     data-motion="row"      cards side by side: middle first, then outwards
     data-motion="fan"      the same, but the side cards come out from behind the middle one
     data-motion="split"    a picture beside text: picture rises, text opens out
     data-motion="panel"    a card holding both: the card rises, then its halves open out
     data-motion="intro"    a heading beside its text
     data-motion="title"    a heading between two lines
     data-motion="rise"     the element itself (or "openRight")
     data-motion="parts"    only the parts marked with data-move
     data-motion="sequence" the same, one after another on phones too, once well in view
   Inside any of them, data-move="<move> <delay>" adds a part, and data-link marks the
   arrows or lines between cards, which come last.

   It only adds start positions through the Web Animations API, so nothing is left on the
   elements afterwards and the layout is never changed. Without JavaScript, or with reduced
   motion, the page is simply shown as it is. */

import { useEffect } from "react";
import motion from "./SectionMotion.module.css";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const from = (translate, duration, rest = {}) => ({ keyframes: [{ opacity: 0, translate, ...rest }, {}], duration });

const moves = {
  rise: from("0 90px", 900),
  riseFar: from("0 240px", 1000),
  openLeft: from("90px 0", 900),
  openRight: from("-90px 0", 900),
  grow: from("0 0", 600, { scale: "0.6" }),
  fade: from("0 0", 800),
  /* A side card, starting straight and hidden behind the middle one. */
  fanLeft: { keyframes: [{ opacity: 0, translate: "calc(100% + 60px) 0", rotate: "6deg" }, { opacity: 1, offset: 0.01 }, {}], duration: 900 },
  fanRight: { keyframes: [{ opacity: 0, translate: "calc(-100% - 60px) 0", rotate: "-6deg" }, { opacity: 1, offset: 0.01 }, {}], duration: 900 },
  onTop: { keyframes: [{ zIndex: 1 }, { zIndex: 1 }], duration: 2200 },
};

/* [section, [part, move, delay in ms]...] */
const row = (n) => {
  const text = n % 2 ? "openRight" : "openLeft";
  return [
    `[data-motion="services"] li[data-row]:nth-child(${n})`,
    [":scope > div:first-child", "rise", 0],
    [":scope > div:last-child > :is(h3, p)", text, 350],
    [":scope > div:last-child li", text, 500],
    ["[data-tile]", "grow", 800],
  ];
};

const title = [["h2", "rise", 0], [":scope > :first-child:not(h2)", "openLeft", 450], [":scope > :last-child:not(h2)", "openRight", 450]];

const scenes = [
  ['[data-motion="benefits"]', ["li:is(:nth-child(2), :nth-child(3))", "rise", 0], ["li:first-child", "openLeft", 350], ["li:last-child", "openRight", 350]],
  ['[data-motion="intro"]', ["h2", "rise", 0], ["p", "openRight", 350]],
  ['[data-motion="services-title"]', ...title],
  ['[data-motion="title"]', ...title],
  ...[1, 2, 3, 4, 5].map(row),
  ['[data-motion="why"]', ["h2", "rise", 0], ["li:is(:nth-child(2), :nth-child(3))", "rise", 200], ["li:first-child", "openLeft", 600], ["li:last-child", "openRight", 600]],
  ['[data-motion="steps-title"]', ...title],
  ['[data-motion="steps"]', ["li:nth-child(2)", "rise", 0], ["li:nth-child(2)", "onTop", 0], ["li:first-child", "fanLeft", 700], ["li:last-child", "fanRight", 700], ["li > svg:last-child", "grow", 1400]],
  ["#contact .text-center", ["h2", "rise", 0], ["p", "rise", 200], ["h2 ~ *", "openRight", 450], [":scope > div > :first-child:not(h2)", "openLeft", 450]],
  ["#contact .grid", [":scope > :is(ul, div)", "openLeft", 0], [":scope > form", "openRight", 200]],
];

const middle = (el) => {
  const { left, right } = el.getBoundingClientRect();
  return (left + right) / 2;
};

/* These read the layout, so they also fit sections that change columns with the width. */
const layouts = {
  row(scene) {
    const cards = [...scene.children];
    const columns = [...new Set(cards.map((el) => Math.round(middle(el))))].sort((a, b) => a - b);
    return cards.map((el) => {
      const side = columns.indexOf(Math.round(middle(el))) - (columns.length - 1) / 2;
      const step = Math.floor(Math.abs(side));
      return step ? [el, side < 0 ? "openLeft" : "openRight", 150 + 200 * step] : [el, "rise", 0];
    });
  },
  fan(scene) {
    if (window.innerWidth < 1024) return layouts.row(scene);
    const centre = scene.children[Math.floor(scene.children.length / 2)];
    return [...scene.children].map((el) => {
      if (el === centre) return [el, "rise", 0];
      const start = `${Math.round(middle(centre) - middle(el))}px ${centre.offsetTop - el.offsetTop}px`;
      return [el, { keyframes: [{ opacity: 0, translate: start }, { opacity: 1, offset: 0.01 }, {}], duration: 1000 }, 700];
    });
  },
  split(scene, delay = 0) {
    const centre = middle(scene);
    return [...scene.children].filter((el) => !el.matches('[aria-hidden="true"], [data-motion]')).flatMap((el) => {
      const open = middle(el) < centre ? "openLeft" : "openRight";
      if (!el.querySelector("h2, h3")) return [[el, delay ? open : "rise", delay]];
      return [...el.children].map((part, i) => [part, open, delay + (i < 2 ? 350 : 500)]);
    });
  },
  panel: (scene) => [[scene, "rise", 0], ...layouts.split(scene, 250)],
};

export default function SectionMotion() {
  useEffect(() => {
    if (!Element.prototype.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const page = document.querySelector(`.${motion.page}`);
    if (!page) return;
    const phone = window.innerWidth < 768;
    const waiting = new Map();
    const all = [];
    /* Plays a section once its top is this far up the window. */
    const watch = (margin) => new IntersectionObserver(
      (entries, self) => entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        self.unobserve(target);
        waiting.get(target)?.forEach((a) => a.play());
      }),
      { rootMargin: `0px 0px -${margin}% 0px` },
    );
    const observer = watch(phone ? 8 : 22);
    const later = watch(40);

    const inView = (el) => {
      const { top, bottom } = el.getBoundingClientRect();
      return bottom > 0 && top < window.innerHeight;
    };
    const ready = [];

    const hold = (trigger, part, { keyframes, duration }, delay, now) => {
      const animation = part.animate(keyframes, { duration, delay, easing: EASE, fill: "backwards" });
      animation.pause();
      all.push(animation);
      if (now) return ready.push(animation);
      waiting.set(trigger, [...(waiting.get(trigger) ?? []), animation]);
    };

    /* Everything is measured first: a start position would throw off the next measurement. */
    const found = scenes.map(([selector, ...parts]) => [selector, parts])
      .flatMap(([selector, parts]) => [...page.querySelectorAll(selector)].slice(0, selector.startsWith("#") ? 1 : undefined).map((scene) => [
        scene,
        parts.flatMap(([part, move, delay]) => [...scene.querySelectorAll(part)].map((el) => [el, move, delay])),
      ]));
    page.querySelectorAll("[data-motion]").forEach((scene) => {
      const kind = scene.dataset.motion;
      const own = (selector) => [...scene.querySelectorAll(selector)].filter((el) => el.parentElement.closest("[data-motion]") === scene);
      found.push([scene, [
        ...(layouts[kind]?.(scene) ?? []),
        ...(moves[kind] ? [[scene, kind, 0]] : []),
        ...own("[data-move]").map((el) => {
          const [move, delay = 0] = el.dataset.move.split(" ");
          return [el, move, Number(delay)];
        }),
        ...own("[data-link]").map((el) => [el, "fade", 1100]),
      ]]);
    });

    found
      .map(([scene, parts]) => [scene, inView(scene), parts
        .filter(([el]) => el.getClientRects().length) /* not shown at this width */
        .map(([el, ...rest]) => [el, ...rest, inView(el)])])
      .forEach(([scene, now, parts]) => parts.forEach(([el, move, delay, partNow]) => {
        if (!phone || scene.dataset.motion === "sequence") hold(scene, el, moves[move] ?? move, delay, now);
        /* Sections stack on a phone, so each part slides up as it is reached. */
        else if (move !== "onTop") hold(el, el, moves[move === "grow" || move === "fade" ? move : "rise"], 0, partNow);
      }));

    /* After a refresh further down, the hero's own opening waits until it is scrolled back to. */
    const hero = page.querySelector("h1")?.closest("section");
    const opening = hero && !inView(hero)
      ? hero.getAnimations({ subtree: true }).filter((a) => a.animationName && !a.animationName.includes("wait") && a.effect.getTiming().iterations === 1)
      : [];
    opening.forEach((a) => {
      a.pause();
      a.currentTime = 0;
    });
    if (opening.length) waiting.set(hero, [...(waiting.get(hero) ?? []), ...opening]);

    /* Every start position is set now, so the sections no longer need to be kept hidden. */
    page.dataset.ready = "";
    ready.forEach((a) => a.play());
    waiting.forEach((_, trigger) => (trigger.dataset.motion === "sequence" ? later : observer).observe(trigger));

    return () => {
      observer.disconnect();
      later.disconnect();
      opening.forEach((a) => a.play());
      all.forEach((a) => a.cancel());
      delete page.dataset.ready;
    };
  }, []);

  return null;
}
