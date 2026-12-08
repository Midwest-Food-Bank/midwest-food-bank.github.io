// ============================================================================
// MFB divisions + "Give through the MFB nearest you" picker.
// Shared by Build a Box and Tender Mercies. Edit the list below; no code needed.
//
// `label` must match the location dropdown on midwestfoodbank.org/donate/
// exactly: the donate page reads ?location=<label> and opens that division's
// iDonate form. (Browsers block location lookups inside embedded pages, so the
// game asks for a state instead; "Find it for me" lets the donate page's own
// nearest-division lookup decide.)
// ============================================================================

window.MFB_DIVISIONS = [
  { label: "Arizona",              name: "Arizona",            code: "AZG", lat: 33.379, lon: -111.816, page: "locations/arizona/" },
  { label: "Florida",              name: "Florida",            code: "FLF", lat: 26.666, lon:  -81.805, page: "locations/florida/" },
  { label: "Georgia",              name: "Georgia",            code: "GAP", lat: 33.356, lon:  -84.554, page: "locations/georgia/" },
  { label: "Illinois-Bloomington", name: "Bloomington-Normal", code: "ILB", lat: 40.546, lon:  -88.989, page: "locations/bloomington-normal/" },
  { label: "Illinois-Morton",      name: "Morton",             code: "ILM", lat: 40.604, lon:  -89.483, page: "locations/morton-illinois/" },
  { label: "Illinois-Peoria",      name: "Peoria",             code: "ILP", lat: 40.797, lon:  -89.627, page: "locations/peoria/" },
  { label: "Indiana",              name: "Indiana",            code: "INI", lat: 39.672, lon:  -86.197, page: "locations/indiana/" },
  { label: "New England",          name: "New England",        code: "NEC", lat: 41.781, lon:  -72.550, page: "locations/new-england/" },
  { label: "Pennsylvania",         name: "Pennsylvania",       code: "PAH", lat: 40.220, lon:  -76.779, page: "locations/pennsylvania/" },
  { label: "Texas",                name: "Texas",              code: "TXD", lat: 32.795, lon:  -97.239, page: "locations/texas/" },
  { label: "Tri-State",            name: "Tri-State (IA/MN/SD)", code: "TRI", lat: 43.500, lon: -96.450, page: "" },
  // International: offered in the list, never picked by state.
  { label: "East Africa",          name: "East Africa",        code: "IEA", intl: true, page: "locations/east-africa/" },
  { label: "Haiti",                name: "Haiti",              code: "IHA", intl: true, page: "locations/haiti/" },
];

// Rough center of each state, used only to suggest the nearest division.
window.MFB_STATES = {
  AL:["Alabama",32.8,-86.8], AK:["Alaska",64,-150], AZ:["Arizona",34.3,-111.7], AR:["Arkansas",34.9,-92.4],
  CA:["California",37.2,-119.5], CO:["Colorado",39,-105.5], CT:["Connecticut",41.6,-72.7], DE:["Delaware",39,-75.5],
  DC:["District of Columbia",38.9,-77], FL:["Florida",28.6,-82.4], GA:["Georgia",32.7,-83.4], HI:["Hawaii",20.8,-156.3],
  ID:["Idaho",44.4,-114.6], IL:["Illinois",40,-89.2], IN:["Indiana",39.9,-86.3], IA:["Iowa",42.1,-93.5],
  KS:["Kansas",38.5,-98.4], KY:["Kentucky",37.5,-85.3], LA:["Louisiana",31.1,-92], ME:["Maine",45.4,-69.2],
  MD:["Maryland",39,-76.8], MA:["Massachusetts",42.3,-71.8], MI:["Michigan",44.3,-85.4], MN:["Minnesota",46.3,-94.3],
  MS:["Mississippi",32.7,-89.7], MO:["Missouri",38.4,-92.5], MT:["Montana",47,-109.6], NE:["Nebraska",41.5,-99.8],
  NV:["Nevada",39.3,-116.6], NH:["New Hampshire",43.7,-71.6], NJ:["New Jersey",40.2,-74.7], NM:["New Mexico",34.4,-106.1],
  NY:["New York",42.9,-75.5], NC:["North Carolina",35.6,-79.4], ND:["North Dakota",47.5,-100.5], OH:["Ohio",40.3,-82.8],
  OK:["Oklahoma",35.6,-97.5], OR:["Oregon",43.9,-120.6], PA:["Pennsylvania",40.9,-77.8], RI:["Rhode Island",41.7,-71.5],
  SC:["South Carolina",33.9,-80.9], SD:["South Dakota",44.4,-100.2], TN:["Tennessee",35.9,-86.4], TX:["Texas",31.5,-99.3],
  UT:["Utah",39.3,-111.7], VT:["Vermont",44.1,-72.7], VA:["Virginia",37.5,-78.9], WA:["Washington",47.4,-120.5],
  WV:["West Virginia",38.6,-80.6], WI:["Wisconsin",44.6,-89.9], WY:["Wyoming",43,-107.6],
};

window.MFB_GIVE = {
  donateUrl: "https://midwestfoodbank.org/donate/",
  siteUrl: "https://midwestfoodbank.org/",
};

// ---------------------------------------------------------------------------
// MFBPicker.mount(el, { source, kiosk, onChange })
//   Renders the picker into `el` and returns { giveUrl(extra), volunteerUrl(), division() }.
// ---------------------------------------------------------------------------
window.MFBPicker = (() => {
  const KEY = "mfb-game-division";
  const DIVS = window.MFB_DIVISIONS, STATES = window.MFB_STATES, G = window.MFB_GIVE;
  const byLabel = Object.fromEntries(DIVS.map(d => [d.label, d]));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function miles(a, b, c, d) {
    const r = Math.PI / 180, x = (d - b) * r * Math.cos((a + c) / 2 * r), y = (c - a) * r;
    return Math.sqrt(x * x + y * y) * 3959;
  }
  function nearestTo(st) {
    const s = STATES[st]; if (!s) return [];
    if (st === "IL") return DIVS.filter(d => d.label.startsWith("Illinois-"));
    const best = DIVS.filter(d => !d.intl).map(d => ({ d, mi: miles(s[1], s[2], d.lat, d.lon) }))
      .sort((a, b) => a.mi - b.mi)[0];
    return [best.d];
  }

  function mount(el, opts = {}) {
    let div = "";
    try { if (!opts.kiosk) div = localStorage.getItem(KEY) || ""; } catch (_) {}
    if (div && div !== "All MFB" && !byLabel[div]) div = "";

    const us = DIVS.filter(d => !d.intl), intl = DIVS.filter(d => d.intl);
    el.innerHTML = `
      <label class="pk-row"><span>Give through</span>
        <select class="pk-div" aria-label="Midwest Food Bank location">
          <option value="">The MFB nearest me (the donate page finds it)</option>
          <optgroup label="U.S. locations">${us.map(d => `<option value="${esc(d.label)}">MFB ${esc(d.name)}</option>`).join("")}</optgroup>
          <optgroup label="Around the world">${intl.map(d => `<option value="${esc(d.label)}">MFB ${esc(d.name)}</option>`).join("")}</optgroup>
          <option value="All MFB">All of Midwest Food Bank</option>
        </select></label>
      <label class="pk-row pk-state"><span>Not sure? Your state</span>
        <select class="pk-st" aria-label="Your state"><option value="">Choose a state</option>
          ${Object.entries(STATES).sort((a, b) => a[1][0].localeCompare(b[1][0])).map(([k, v]) => `<option value="${k}">${esc(v[0])}</option>`).join("")}
        </select></label>
      <p class="pk-hint" aria-live="polite"></p>`;
    const sel = el.querySelector(".pk-div"), st = el.querySelector(".pk-st"), hint = el.querySelector(".pk-hint");
    sel.value = div;

    const set = (v, why) => {
      div = v; sel.value = v;
      try { if (!opts.kiosk) localStorage.setItem(KEY, v); } catch (_) {}
      hint.textContent = why || "";
      opts.onChange && opts.onChange(api);
    };
    sel.onchange = () => { st.value = ""; set(sel.value, ""); };
    st.onchange = () => {
      const near = nearestTo(st.value);
      if (!near.length) return set(div, "");
      if (near.length > 1) {
        const pick = near.find(d => d.label === div);
        set(pick ? pick.label : "",`Illinois has three: ${near.map(d => d.name).join(", ")}. Pick the closest one above.`);
      } else set(near[0].label, `MFB ${near[0].name} is the closest to ${STATES[st.value][0]}.`);
    };

    const api = {
      division: () => div ? (div === "All MFB" ? { label: div, name: "Midwest Food Bank", code: "COR" } : byLabel[div]) : null,
      giveUrl(extra = {}) {
        const p = new URLSearchParams();
        if (div) p.set("location", div);
        p.set("utm_source", opts.source || "mfb-game");
        p.set("utm_medium", opts.kiosk ? "kiosk" : "web");
        p.set("utm_campaign", opts.source || "mfb-game");
        Object.entries(extra).forEach(([k, v]) => p.set(k, v));
        return G.donateUrl + "?" + p.toString();
      },
      volunteerUrl() { const d = api.division(); return G.siteUrl + (d && d.page ? d.page : ""); },
      giveLabel() { const d = api.division(); return d ? (d.code === "COR" ? "Give to MFB" : `Give to MFB ${d.name}`) : "Give"; },
    };
    opts.onChange && opts.onChange(api);
    return api;
  }
  return { mount };
})();
