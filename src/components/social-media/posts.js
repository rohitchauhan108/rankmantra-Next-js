/* Client posts shown on the Social Media page. The files live in /public/our-work/social;
   the full list, with every client, is in components/our-work/PostTower.jsx. */
const post = (file, client) => ({
  src: `/our-work/social/thumbs/${file}.webp`,
  alt: `Social media post for ${client}`,
});

/* The phone in the hero: a 3 x 4 profile grid, read left to right. */
export const PROFILE = [
  post("post-22", "Hotel NJ Portico"),
  post("post-25", "Prasun Energy"),
  post("post-6", "Skyline Kitchen & Spirits"),
  post("post-14", "Arqtrace"),
  post("post-3", "WeCraft"),
  post("post-1", "The Uttrayan"),
  post("post-18", "Pacific Inn"),
  post("post-9", "Vastra by Lara"),
  post("post-21", "Cypress Suzuki"),
  post("post-13", "Hotel City Green"),
  post("post-27", "Cypress Suzuki"),
  post("post-5", "Pacific Inn"),
];

/* The example week, Monday to Sunday. `gold` days are only filled on the Gold plan. */
export const WEEK = [
  { day: "Mon", name: "Monday", post: post("post-1", "The Uttrayan") },
  { day: "Tue", name: "Tuesday", post: post("post-23", "Arqtrace"), gold: true },
  { day: "Wed", name: "Wednesday", post: post("post-9", "Vastra by Lara") },
  { day: "Thu", name: "Thursday", post: post("post-5", "Pacific Inn"), gold: true },
  { day: "Fri", name: "Friday", post: post("post-3", "WeCraft") },
  { day: "Sat", name: "Saturday" },
  { day: "Sun", name: "Sunday" },
];

export const FAN = [post("post-14", "Arqtrace"), post("post-27", "Cypress Suzuki"), post("post-25", "Prasun Energy")];

export const ONE_CLIENT = [
  post("post-12", "Hotel NJ Portico"),
  post("post-22", "Hotel NJ Portico"),
  post("post-2", "Hotel NJ Portico"),
];

export const SEARCH_POST = post("post-13", "Hotel City Green");

/* The stamp beside the enquiry form. */
export const STAMP_POST = post("post-20", "Dr Durgesh's Wellness");
