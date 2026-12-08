// ============================================================================
// MFB Food Run: game data
// Edit this file to change stops, items, orders, agencies and the disaster
// load. No code knowledge needed: change the text in quotes or the numbers,
// save, and refresh the page. Products for the packing stage come from
// products.js (shared with Build a Box).
//
// ⚠ PLACEHOLDER NUMBERS: weights, capacities, pallet counts and "boxes per
// pallet" are prototype estimates. Confirm with operations before showing
// publicly.
// ============================================================================

window.RUN_CONFIG = {
  donateUrl: "https://midwestfoodbank.org/donate/",   // PLACEHOLDER: swap for the Food Run iDonate campaign form
  volunteerUrl: "https://midwestfoodbank.org/",        // PLACEHOLDER: volunteer page URL
  utmSource: "food-run-game",
  kioskIdleSeconds: 90,
};

// ---------- Stage 1: Pick Up ----------
// Map is 100 wide by 62 tall. x/y place each stop on it.
window.PICKUP = {
  shiftMinutes: 480,   // 8:00 AM to 4:00 PM
  loadMinutes: 30,     // time to load at each stop
  warehouse: { x: 50, y: 34 },
  trucks: [
    { id: "box",  name: "Box Truck", icon: "🚚", capacity: 8000,  minPerUnit: 2.6, color: "#ed4056", fitsSmallDocks: true },
    { id: "semi", name: "Semi",      icon: "🚛", capacity: 40000, minPerUnit: 3.2, color: "#293a2c", fitsSmallDocks: false },
  ],
  stops: [
    { id: "grocery", name: "Grocery Store",        icon: "🏪", lbs: 3500,  x: 38, y: 22, small: true  },
    { id: "bakery",  name: "Bakery",               icon: "🥖", lbs: 2000,  x: 64, y: 24, small: true  },
    { id: "church",  name: "Church Food Drive",    icon: "⛪", lbs: 2500,  x: 72, y: 52, small: true  },
    { id: "farm",    name: "Apple Orchard",        icon: "🍎", lbs: 9000,  x: 12, y: 10, small: false },
    { id: "mfr",     name: "Food Manufacturer",    icon: "🏭", lbs: 22000, x: 88, y: 8,  small: false },
    { id: "dc",      name: "Distribution Center",  icon: "📦", lbs: 18000, x: 18, y: 54, small: false },
  ],
};

// ---------- Stage 2: Unload & Sort ----------
window.SORT = {
  itemSeconds: 5,
  itemsPerRound: 16,
  zones: [
    { id: "dry",     label: "Dry Storage",  icon: "📦" },
    { id: "cooler",  label: "Cooler",       icon: "❄️" },
    { id: "freezer", label: "Freezer",      icon: "🧊" },
    { id: "repack",  label: "Tender Mercies Line", icon: "🍲" },
    { id: "discard", label: "Unsafe: Discard",     icon: "🗑️" },
  ],
  items: [
    { name: "Canned Corn",        icon: "🌽", zone: "dry" },
    { name: "Pasta",              icon: "🍝", zone: "dry" },
    { name: "Peanut Butter",      icon: "🥜", zone: "dry" },
    { name: "Cereal",             icon: "🥣", zone: "dry" },
    { name: "Crackers",           icon: "🍘", zone: "dry" },
    { name: "Milk",               icon: "🥛", zone: "cooler" },
    { name: "Fresh Apples",       icon: "🍎", zone: "cooler" },
    { name: "Cheese",             icon: "🧀", zone: "cooler" },
    { name: "Eggs",               icon: "🥚", zone: "cooler" },
    { name: "Lettuce",            icon: "🥬", zone: "cooler" },
    { name: "Frozen Chicken",     icon: "🍗", zone: "freezer" },
    { name: "Ice Cream",          icon: "🍨", zone: "freezer" },
    { name: "Frozen Pizza",       icon: "🍕", zone: "freezer" },
    { name: "Bulk Rice Tote",     icon: "🍚", zone: "repack" },
    { name: "Bulk Pinto Beans",   icon: "🫘", zone: "repack" },
    { name: "Bulk Dried Veggies", icon: "🥕", zone: "repack" },
    { name: "Bulging Can",        icon: "🥫", zone: "discard", warn: "The can is swollen" },
    { name: "Torn Flour Bag",     icon: "🐛", zone: "discard", warn: "Bugs got in" },
    { name: "Leaking Milk Jug",   icon: "💧", zone: "discard", warn: "Seal is broken" },
    { name: "Thawed Meat",        icon: "🥩", zone: "discard", warn: "It thawed on the truck" },
  ],
};

// ---------- Stage 3: Pack Boxes ----------
//   minGroups, minLbs, maxLbs = box rules; noCook = no stove; exclude = product ids not allowed
window.PACK_ORDERS = [
  { who: "A family of four",                    need: "A balanced box: all 5 food groups.", minGroups: 5, minLbs: 12, maxLbs: 30 },
  { who: "A man living alone, no stove this week", need: "Only no-cook foods.",           minGroups: 3, minLbs: 8,  maxLbs: 20, noCook: true },
  { who: "A family with a peanut allergy",      need: "No peanut butter.",                minGroups: 4, minLbs: 12, maxLbs: 30, exclude: ["pb"] },
  { who: "A grandmother raising two grandkids", need: "Needs milk for the kids.",         minGroups: 4, minLbs: 10, maxLbs: 25, include: ["milk"] },
];
window.PACK_SECONDS = 75;
window.PACK_BELT_MS = 1300;

// ---------- Stage 4: Agency Pickup ----------
window.AGENCY = {
  seconds: 80,
  spawnSeconds: 5,
  patienceSeconds: 22,
  loadSeconds: { dock: 5, walk: 6 },
  hazardChance: 0.025,  // per 0.1 s while a dock is loading
  names: [
    "Hope Pantry", "Eastside Church Pantry", "After-School Meals", "Senior Center",
    "Family Shelter", "Riverside Food Pantry", "Community Kitchen", "Neighbors Helping Neighbors",
    "Campus Pantry", "Rescue Mission", "Rural Mobile Pantry", "Youth Center",
  ],
  vehicles: {
    car:    { icon: "🚗", label: "Car",              doors: ["walk"] },
    van:    { icon: "🚐", label: "Van",              doors: ["walk", "dock"] },
    pickup: { icon: "🛻", label: "Pickup + trailer", doors: ["dock"] },
    truck:  { icon: "🚚", label: "Box truck",        doors: ["dock"] },
  },
};

// ---------- Stage 5: Disaster Response ----------
window.DISASTER = {
  seconds: 70,
  scenario: "A tornado hit a small town overnight. Families need food, water and cleanup supplies.",
  slots: 26,            // 2 rows x 13 pallets in a 53' trailer
  maxLbs: 44000,        // PLACEHOLDER: legal cargo weight
  balancePct: 0.15,     // front and back halves within 15% of total
  boxesPerPallet: 40,   // PLACEHOLDER: family food boxes per pallet
  pallets: [
    { id: "food",    label: "Family Food Boxes", icon: "📦", lbs: 1200 },
    { id: "tm",      label: "Tender Mercies",    icon: "🍲", lbs: 1000 },
    { id: "water",   label: "Bottled Water",     icon: "💧", lbs: 2200 },
    { id: "clean",   label: "Cleanup Buckets",   icon: "🪣", lbs: 500  },
    { id: "hygiene", label: "Hygiene Kits",      icon: "🧼", lbs: 600  },
  ],
  needs: { food: 8, water: 6, clean: 3, hygiene: 2 },
};

// ---------- Guides & scenarios ----------
// The player picks a guide. Before each stage the guide brings a situation
// and 2-3 choices. A choice's "effects" change the game later in the day:
//   "path": number   -> add to that setting      e.g. "SORT.itemSeconds": 2
//   "=path": value   -> set that setting         e.g. "=PICKUP.stops[grocery].lbs": 5000
//   retry: true      -> it's a teaching moment; the player chooses again
// mood: happy | worried | think
// Voices: blipHz = pitch of the talking blips; kokoroVoice = the Kokoro AI voice
// used to record this guide's lines (re-run ~/Projects/mfb-voice-tools/make-voices.sh
// after changing any line or voice).
// ⚠ PLACEHOLDER: scenario wording should be checked by operations, especially
// the walk-in family (how each division handles walk-ins).
window.GUIDES = [
  { id: "mike",  name: "Midwest Mike",  skin: "#e0ac7e", hair: "#5a3a22", style: "short",
    blipHz: 150, kokoroVoice: "am_eric" },
  { id: "molly", name: "Midwest Molly", skin: "#a8714a", hair: "#2b1a10", style: "ponytail",
    blipHz: 280, kokoroVoice: "af_heart" },
];

window.FINAL_LINE = "Thanks for working the whole shift with me! Want to do it for real? Come volunteer with us, or help fill a truck.";

window.REACTIONS = [
  "Rough one! Happens to all of us. Shake it off.",
  "We got it done. Tomorrow we'll get even better.",
  "Great work! The families we serve will feel that.",
  "Wow! I'm telling everyone in the break room about that one.",
];

window.SCENARIOS = {
  pickup: {
    time: "7:45 AM", mood: "worried",
    text: "Morning, partner! Quick one before the trucks roll. The Grocery Store just called: their walk-in cooler died overnight. They've got milk and fresh produce that can't wait. What do we do?",
    choices: [
      { label: "Send the box truck there first.", mood: "happy",
        reply: "Great call! Cold food can't sit around. They added even more, so it's 5,000 lb now. I marked it URGENT: it has to be the box truck's FIRST stop, or it spoils. Then send the semi after the big donations. We'll need both trucks to hit today's goal!",
        log: "Rushed the box truck to the grocery store's broken cooler.",
        effects: { "=PICKUP.stops[grocery].lbs": 5000, "=PICKUP.stops[grocery].urgent": true } },
      { label: "Send the semi. It holds more.", mood: "think", retry: true,
        reply: "Good thinking on size, but that store has a small dock. A semi won't fit there! Try again." },
      { label: "Tell them we're full today.", mood: "worried",
        reply: "Oof. That food will probably end up in the dumpster. I'll take the store off today's map.",
        log: "Passed on the grocery store's cooler food.",
        effects: { "=PICKUP.stops[grocery].removed": true } },
    ],
  },
  sort: {
    time: "9:30 AM", mood: "happy",
    text: "The trucks are back, and a youth group of 25 volunteers just walked in ready to work! Where should we put them?",
    choices: [
      { label: "On the sort line with us.", mood: "happy",
        reply: "More hands on the line! You'll get extra seconds to sort each item.",
        log: "Put the youth group on the sort line.",
        effects: { "SORT.itemSeconds": 2 } },
      { label: "Save them for the packing line.", mood: "happy",
        reply: "Smart! They'll be warmed up when we pack boxes: +15 seconds on the packing clock later.",
        log: "Sent the youth group to the packing line.",
        effects: { "PACK.seconds": 15 } },
      { label: "Safety walk-through first.", mood: "happy",
        reply: "Safety first! Everyone learns the forklift lanes, so there will be fewer close calls at the docks this afternoon. And a little extra sorting time, too.",
        log: "Gave the volunteers a safety walk-through.",
        effects: { "SORT.itemSeconds": 1, "AGENCY.hazardChance": -0.012 } },
    ],
  },
  pack: {
    time: "11:00 AM", mood: "think",
    text: "A mom just came in the front door with two kids. She's asking if she can get food here today. What do we tell her?",
    choices: [
      { label: "Hand her a box off our line.", mood: "think",
        reply: "Kind heart! But these boxes are already promised to pantries for families on their lists. We serve families through partner agencies. Let's help her find one close to home.",
        log: "Learned that MFB serves families through partner agencies." },
      { label: "Find her the nearest partner pantry.", mood: "happy",
        reply: "Exactly right! We look up the closest pantry and their hours so she can get help today, and every week after. Our partner agencies are how food reaches families.",
        log: "Connected a walk-in family to a nearby partner pantry." },
    ],
  },
  agency: {
    time: "1:30 PM", mood: "worried",
    text: "Snow is coming tonight. Rural pantries are calling: can they come early so they get home before the roads get bad?",
    choices: [
      { label: "Yes! Open the docks early.", mood: "happy",
        reply: "It's going to be a busy afternoon! More agencies, and a little more time to load them. Keep your eyes on those forklift lanes.",
        log: "Opened the docks early ahead of the snow.",
        effects: { "AGENCY.spawnSeconds": -1.5, "AGENCY.seconds": 10 } },
      { label: "Keep the normal schedule.", mood: "think",
        reply: "Steady and safe. Same pace as always.",
        log: "Kept the normal pickup schedule." },
    ],
  },
  disaster: {
    time: "3:30 PM", mood: "worried",
    text: "Emergency call! A tornado hit a small town about three hours from here. We're loading a semi. What do we do first?",
    choices: [
      { label: "Call the local partner and ask what they need.", mood: "happy",
        reply: "Best first step! They say the water isn't safe to drink, so we need 8 pallets of water, not 6. And they'll hold the road open for us: +10 seconds to load.",
        log: "Called the partner on the ground before loading.",
        effects: { "=DISASTER.needs.water": 8, "DISASTER.seconds": 10 } },
      { label: "Load the usual and go!", mood: "worried",
        reply: "Fast, but we're guessing. Uh oh, the partner just called: the water isn't safe, so they need 8 pallets of water. And we lost time. Hurry!",
        log: "Loaded without checking in first, and had to adjust.",
        effects: { "=DISASTER.needs.water": 8, "DISASTER.seconds": -10 } },
    ],
  },
};
