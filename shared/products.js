// ============================================================================
// MFB Box Builder: game data
// This is the ONLY file that needs editing to change products, numbers, or
// challenges. No code knowledge needed: change the values between the quotes
// or the numbers, save, and refresh the page.
//
// ⚠ PLACEHOLDER NUMBERS: every weight, value, and the meal math below are
// prototype estimates. Marketing/finance must confirm them before this
// is shown publicly.
// ============================================================================

window.BOX_CONFIG = {
  // Pounds of food that count as one meal. 1.2 is a common industry
  // convention. PLACEHOLDER: confirm the number MFB uses publicly.
  lbsPerMeal: 1.2,

  mealsPerPersonPerDay: 3,
  familySize: 4,

  // Max weight the box can hold (lbs).
  boxCapacityLbs: 30,

  donateUrl: "https://midwestfoodbank.org/donate/",
  volunteerUrl: "https://midwestfoodbank.org/", // PLACEHOLDER: volunteer page URL

  // Kiosk mode (add ?kiosk=1 to the URL): reset after this many idle seconds.
  kioskIdleSeconds: 90,
};

// Food groups shown on the "balanced box" checklist.
window.FOOD_GROUPS = {
  protein:   { label: "Protein",    color: "#ed4056" },
  grain:     { label: "Grains",     color: "#c98a00" },
  vegetable: { label: "Vegetables", color: "#3f7a4a" },
  fruit:     { label: "Fruit",      color: "#d4682a" },
  dairy:     { label: "Dairy",      color: "#4a6fa5" },
};

// Products on the shelf.
//   lbs        = weight of one item
//   value      = estimated retail value in dollars (PLACEHOLDER)
//   group      = one of the food groups above
//   noCook     = true if it can be eaten without a stove (used by the disaster challenge)
window.PRODUCTS = [
  { id: "pb",       name: "Peanut Butter",        icon: "🥜", lbs: 1.0,  value: 3.49, group: "protein",   noCook: true  },
  { id: "tuna",     name: "Canned Tuna",          icon: "🐟", lbs: 0.31, value: 1.29, group: "protein",   noCook: true  },
  { id: "chicken",  name: "Canned Chicken",       icon: "🍗", lbs: 0.78, value: 3.99, group: "protein",   noCook: true  },
  { id: "beans",    name: "Dry Pinto Beans",      icon: "🫘", lbs: 2.0,  value: 2.79, group: "protein",   noCook: false },
  { id: "tm",       name: "Tender Mercies Pack",  icon: "🍲", lbs: 1.0,  value: 2.00, group: "protein",   noCook: false, mfb: true }, // PLACEHOLDER weight/value: verify
  { id: "rice",     name: "Rice",                 icon: "🍚", lbs: 2.0,  value: 2.49, group: "grain",     noCook: false },
  { id: "pasta",    name: "Pasta",                icon: "🍝", lbs: 1.0,  value: 1.49, group: "grain",     noCook: false },
  { id: "cereal",   name: "Cereal",               icon: "🥣", lbs: 1.1,  value: 3.99, group: "grain",     noCook: true  },
  { id: "oats",     name: "Oatmeal",              icon: "🌾", lbs: 2.6,  value: 4.29, group: "grain",     noCook: false },
  { id: "crackers", name: "Crackers",             icon: "🍘", lbs: 0.9,  value: 2.99, group: "grain",     noCook: true  },
  { id: "greenbn",  name: "Canned Green Beans",   icon: "🥫", lbs: 0.9,  value: 1.09, group: "vegetable", noCook: true  },
  { id: "corn",     name: "Canned Corn",          icon: "🌽", lbs: 0.9,  value: 1.09, group: "vegetable", noCook: true  },
  { id: "sauce",    name: "Pasta Sauce",          icon: "🍅", lbs: 1.5,  value: 2.29, group: "vegetable", noCook: true  },
  { id: "peaches",  name: "Canned Peaches",       icon: "🍑", lbs: 0.95, value: 1.79, group: "fruit",     noCook: true  },
  { id: "apple",    name: "Applesauce Cups",      icon: "🍎", lbs: 1.5,  value: 2.79, group: "fruit",     noCook: true  },
  { id: "raisins",  name: "Raisins",              icon: "🍇", lbs: 1.0,  value: 3.49, group: "fruit",     noCook: true  },
  { id: "milk",     name: "Shelf-Stable Milk",    icon: "🥛", lbs: 2.2,  value: 2.99, group: "dairy",     noCook: true  },
  { id: "mac",      name: "Mac & Cheese",         icon: "🧀", lbs: 0.45, value: 1.19, group: "dairy",     noCook: false },
];

// Game modes. Each challenge lists its goals; the game checks them live.
//   minGroups   = how many different food groups the box needs
//   minLbs/maxLbs = weight window
//   noCookOnly  = every item must be noCook
window.MODES = [
  {
    id: "free",
    name: "Free Build",
    blurb: "Fill a box any way you like and see how many meals it makes.",
    goals: {},
  },
  {
    id: "family",
    name: "Family Box",
    blurb: "Build a balanced box for a family of four: all five food groups, 20 to 30 lbs.",
    goals: { minGroups: 5, minLbs: 20, maxLbs: 30 },
  },
  {
    id: "disaster",
    name: "Disaster Relief Box",
    blurb: "The power is out. Pack a box with only no-cook foods, at least 4 food groups, 15 to 25 lbs.",
    goals: { minGroups: 4, minLbs: 15, maxLbs: 25, noCookOnly: true },
  },
  {
    id: "shift",
    name: "Volunteer Shift",
    blurb: "Your volunteer group has the warehouse for a shift. Follow the pick list, fill as many boxes as you can, and stack them on the pallet before time runs out.",
    goals: {},
    shift: true,
  },
];

// Volunteer Shift mode.
// The clock runs fast: one real second = one shift minute, so a 1½-hour
// shift plays in 90 seconds. Results multiply what you packed by
// 60 / secondsPerMinute to show that pace over the real shift.
window.SHIFT = {
  lengths: [60, 90],            // shift choices, in minutes
  secondsPerMinute: 1,          // real seconds per shift minute
  // The standard box everyone packs. PLACEHOLDER: ops to confirm a real box.
  boxName: "Family Food Box",
  pickList: [
    { id: "pb",      qty: 1 },
    { id: "tuna",    qty: 2 },
    { id: "rice",    qty: 1 },
    { id: "pasta",   qty: 1 },
    { id: "sauce",   qty: 1 },
    { id: "greenbn", qty: 1 },
    { id: "corn",    qty: 1 },
    { id: "peaches", qty: 1 },
    { id: "mac",     qty: 1 },
  ],
  boxesPerPallet: 40,           // PLACEHOLDER: ops to confirm
  starsPerHour: [4, 7, 10],     // your boxes per shift hour for ★ / ★★ / ★★★
};
