// ============================================================================
// Tender Mercies packing game: data. Edit here; no code knowledge needed.
//
// Facts come from MFB's own blog posts on midwestfoodbank.org (Tender Mercies
// articles). ⚠ PLACEHOLDERS are marked: ops/finance must confirm before public.
// ============================================================================

window.TM_CONFIG = {
  // Cost per serving, raw ingredients only (MFB blog: "25¢ per serving").
  // PLACEHOLDER: confirm the current price with finance.
  costPerServing: 0.25,

  // Shifts are 1 or 1½ hours. The clock runs fast: real seconds per shift minute.
  secondsPerMinute: 1,
  starsPerHour: [8, 14, 20], // good bags per shift hour for ★ / ★★ / ★★★  (tuning)
  singleServeEvery: 4,       // every Nth bag is a single-serving order
  kioskIdleSeconds: 90,
};

// Bins at the packing station. Key = keyboard shortcut.
window.TM_INGREDIENTS = [
  { id: "rice",    name: "Rice",            key: "1", color: "#f4efe3", dot: "#d9d0bb" },
  { id: "instant", name: "Instant Rice",    key: "2", color: "#fff6d6", dot: "#e6d48f" },
  { id: "beans",   name: "Pinto Beans",     key: "3", color: "#b8714a", dot: "#7d4429" },
  { id: "soy",     name: "Soy Protein",     key: "4", color: "#d6b47c", dot: "#a9844a" },
  { id: "season",  name: "Seasoning",       key: "5", color: "#e9a93a", dot: "#b97a12",
    note: "Chicken-flavored, fortified with vitamins and minerals" },
];

// Bag types. `recipe` = exactly one scoop of each, any order.
window.TM_BAGS = {
  family: {
    name: "Family bag",
    servings: 6, // PLACEHOLDER: confirm servings per family-size bag
    recipe: ["rice", "beans", "soy", "season"],
    tip: "Family bags use regular rice.",
  },
  single: {
    name: "Single-serving bag",
    servings: 1,
    recipe: ["instant", "beans", "soy", "season"],
    tip: "Single-serving bags use instant rice so they cook in the microwave.",
  },
};

// Shown between bags and on the results screen (from MFB's blog posts).
window.TM_FACTS = [
  "Tender Mercies is rice, pre-cooked pinto beans, soy protein and a fortified chicken-flavored seasoning.",
  "Dieticians designed Tender Mercies to be more than rice and beans: there's nutrition in every bag.",
  "Single-serving bags go home in school backpacks, so they're built to be tough.",
  "Tender Mercies is coordinated at MFB Morton, where a volunteer crew runs the packing machine.",
  "The price covers the ingredients only. MFB doesn't add overhead.",
];
