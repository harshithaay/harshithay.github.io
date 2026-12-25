// content.js — all CV content lives here as typed data.
// Harshitha can update the whole site by editing this one object.

export const meta = {
  name: "Harshitha Yeduvaka",
  first: "HARSHITHA",
  last: "YEDUVAKA",
  role: "Marketing · B2B Implementation · Paris",
  location: "Paris, France",
  coords: "48.8566° N · 2.3522° E",
  email: "yeduvakaharshitha@gmail.com",
  // her new handles (her CV, 2026-12-24; the old GitHub address no longer exists)
  linkedin: "https://www.linkedin.com/in/harshithaay/",
  github: "https://github.com/harshithaay",
  portfolio: "#", // TODO: real portfolio/repo URL
  resume: "resume.pdf?v=20261224", // her CV (FlowCV, 2026-12-24); change the ?v= when the file is replaced
  positioning:
    "B2B implementation professional with 2+ years managing onboarding for 65+ enterprise accounts. Cut client churn 15% and reduced onboarding cycles 30% through CRM optimisation and structured account management.",
  title: "Marketing & Growth", // written under her name on the notebook
  tagline: "Helping businesses turn marketing efforts into measurable growth.",
  // the tag on the desk, one entry per line (her lines, 2026-12-24: "marketing & growth" never split)
  availability: ["Open to", "marketing & growth roles", "from May 2027"],
  // Contact form. FormSubmit forwards submissions to the email in the URL.
  // The FIRST submission sends an activation email to that inbox: click it once.
  formEndpoint: "https://formsubmit.co/ajax/yeduvakaharshitha@gmail.com",
};

// Her photo: shown on the desk as an instax print that comes out of the camera.
export const about = {
  photo: { src: "assets/harshitha.avif", w: 300, h: 400,
           alt: "Harshitha Yeduvaka smiling, standing on a tree-lined street in a yellow dress" },
  // Her photo taped to the About letter, and the one on the SKEMA student card
  // The "About ⌘" section near the bottom of the page (her words).
  title: "About",
  paragraphs: [
    "I’m a marketing and business development professional based in Paris, and I do my best work when something doesn’t add up yet.",
    "It might be a campaign that should have worked and didn’t, or a market nobody has cracked. That’s where I get curious. I like taking the problem apart and asking the slightly annoying questions until it fits back together as something a team can act on. My favourite part is the moment everyone finally sees the problem clearly and knows what to do next.",
    "Good marketing starts with listening, to the data and to the people behind it. The data shows me what’s happening, and talking to people usually explains why. I enjoy this enough that I went back to study it properly. I’m currently doing a master’s in International Marketing & Business Development.",
    "When I’m not working, I’m either <a class='inline-link' href='#books'>reading fiction</a> or losing at chess online.",
  ],
};

// The desk = the first screen (layout ref: jackiehu.design).
// The open notebook is the centrepiece with her name written across both pages;
// the other objects sit around it. Order = stacking order (first is at the bottom).
// desk: starting spot on the desktop layout, in % of the desk (x, y, width) + tilt in degrees.
// phone: its spot on a phone (up to 640px wide), same units. The phone desk is taller than it is
// wide, so the notebook can be almost the full width of the screen and her writing stays readable.
// sound: shutter | click | page | music.
// note: optional line in your words, shown under the desk on click. Leave "" to show nothing.
export const kit = [
  // A stained-glass table lamp, a little behind the notebook (listed first so it sits under it).
  // It's the dark-mode switch: lit = Espresso theme. Click = switch click + theme toggles (saved).
  // It also switches itself on in the evening (Paris time) if the visitor hasn't chosen.
  { id: "lamp", label: "LAMP", name: "Table lamp", sound: "lamp",
    img: "assets/objects/lamp.avif", w: 418, h: 640, // cut out of her photo
    alt: "Stained-glass table lamp with blue and yellow flowers",
    desk: { x: 67, y: -2, w: 16, r: 0 },
    phone: { x: 68, y: -3, w: 28, r: 0 },
    note: "" },
  { id: "notebook", label: "NOTEBOOK", name: "Plain notebook", sound: "page",
    img: "assets/objects/notebook.avif", w: 960, h: 694, // transparent cut-out (ruled MUJI notebook)
    alt: "Open cream notebook with a red ribbon bookmark",
    ink: { name: meta.name, lines: [meta.title, meta.tagline], // written on the pages
      // her own handwriting for the title and tagline (transparent PNGs, ink #3A2618, from her scan).
      // Each entry = the lines of one block; the text above stays for screen readers / search.
      hand: [
        [{ src: "assets/hand-title.png", w: 960, h: 173, tilt: -0.85 }],
        [{ src: "assets/hand-tagline-1.png", w: 1973, h: 203, tilt: 0.7 }, { src: "assets/hand-tagline-2.png", w: 1179, h: 170, tilt: 1 }],
      ] },
    desk: { x: 19, y: 12, w: 58, r: -10 },
    phone: { x: 2, y: 20, w: 96, r: -3 },
    note: "" },
  // Her photo as an instax print. Hidden until the camera is clicked; it slides out of
  // the camera and lands here (relative to wherever the camera is).
  { id: "print", label: "PHOTO", name: "instax print", sound: "",
    print: true, img: about.photo.src, w: about.photo.w, h: about.photo.h,
    alt: about.photo.alt,
    desk: { x: 23, y: 57, w: 11, r: -9 },
    phone: { x: 33, y: 73, w: 17, r: -9 },
    note: "" },
  { id: "camera", label: "CAMERA", name: "instax mini Evo", sound: "shutter",
    img: "assets/objects/camera.avif", w: 361, h: 259, // transparent cut-out
    alt: "Brown and silver instant camera",
    desk: { x: 5, y: 67, w: 18, r: 8 },
    phone: { x: 2, y: 79, w: 31, r: 8 },
    note: "" },
  { id: "headphones", label: "HEADPHONES", name: "Over-ears", sound: "music",
    img: "assets/objects/headphones.avif", w: 236, h: 320, // transparent cut-out
    alt: "Black over-ear wireless headphones",
    desk: { x: 6, y: 12, w: 10.5, r: -18 },
    phone: { x: 3, y: 0, w: 17, r: -18 },
    note: "" },
  { id: "pen", label: "PEN", name: "Gel pen", sound: "click",
    img: "assets/objects/pen.avif", w: 86, h: 788, // transparent cut-out of her clear gel pen (with clip); nib out
    alt: "Clear retractable gel pen with black ink",
    desk: { x: 67.1, y: 35.5, w: 1.95, r: 18 }, // on the right page, just past the tagline (same length as before)
    phone: { x: 88, y: 45, w: 3.2, r: 16 },
    note: "" },
  // A little twin-bell alarm clock where the vinyl card used to sit. Shows the real time in Paris
  // (a live face drawn over the photo's dial, app.js clockFace). Click: a short ring + a shake.
  { id: "alarm", label: "ALARM", name: "Alarm clock", sound: "ring",
    img: "assets/objects/alarm.avif", w: 306, h: 420, // transparent cut-out
    alt: "Black twin-bell alarm clock",
    desk: { x: 84, y: 9, w: 10, r: 8 },
    phone: { x: 26, y: 2, w: 14, r: 8 },
    note: "" },
  // A binder clip, smaller than the alarm. Click: a metal snap.
  { id: "clip", label: "CLIP", name: "Binder clip", sound: "snap",
    img: "assets/objects/clip.avif", w: 153, h: 192, // cut out of a white background
    alt: "Silver binder clip",
    desk: { x: 84, y: 36, w: 5.2, r: -14 },
    phone: { x: 47, y: 7, w: 8, r: -14 },
    note: "" },
  // A cappuccino seen from above (latte art from assets/objects/crema.avif, cup drawn in CSS).
  // Click: a 2s slurp (assets/sounds/slurp.mp3 if present) + steam wisps. r = handle direction.
  { id: "cup", label: "CAPPUCCINO", name: "Cappuccino", sound: "slurp",
    cup: true, img: "assets/objects/crema.avif", w: 360, h: 360,
    alt: "A cappuccino with a rosetta in the foam",
    desk: { x: 77, y: 52, w: 16, r: -20 },
    phone: { x: 72, y: 78, w: 25, r: -20 },
    note: "" },
  // Removed 2026-12-23 at her request: the folded cafe menu ("today's special" / Le menu), the Paris
  // postcard and the framed art print (gallery view). Their code is kept, unused: scripts/postcards.js,
  // scripts/gallery.js, styles/gallery.css, assets/gallery/ and `gallery` below.
];

// ------------------------------------------------------------------
// NOT SHOWN (the framed print was removed from the desk 2026-12-23). Gallery view: one framed print on the desk opens a gallery of paintings, one per case study, in
// this order (← → to walk between them). The desk print shows the last painting looked at.
// The painting is 2-3 transparent layers on the same canvas (back to front). `depth` = how far each
// layer moves with the mouse and the scroll (0 = still, 1 = the most). Layer files are 928x1160:
// the 800x1000 picture plus 8% bleed on every side, because the layers move.
// To swap the artwork: replace the files in assets/gallery/<id>/ (SVG, PNG, WebP or AVIF).
// Label text comes from her case-study copy; no figure here that isn't in her deck or CV.
// ------------------------------------------------------------------
export const gallery = {
  coop: {
    projectId: "coop", // opens this deck from `projects` (the real 19-slide deck)
    painting: {
      title: "View of the Charente from a Loggia",
      credit: "In the Renaissance manner. Painted in three layers for this site.",
      alt: "A painting in the Renaissance manner: through a stone arch with a red velvet drape, a valley with a winding river, a walled town with a church tower, cypress trees and the sea at sunset. On the ledge: a basket of fruit, a sealed letter and a small painted fly.",
      layers: [
        { src: "assets/gallery/coop/back.svg", depth: 0.15 },
        { src: "assets/gallery/coop/middle.svg", depth: 0.5 },
        { src: "assets/gallery/coop/front.svg", depth: 1 },
      ],
    },
    label: {
      title: "Coop Atlantique",
      kind: "Strategic diagnosis · Business simulation",
      maker: "SKEMA case study, team of four",
      summary: "Benchmarking a 185-store cooperative against Carrefour, Auchan, Casino and Aldi, and narrowing its focus toward core retail.",
      results: [
        "Competitive advantage only in niche segments: the cooperative model and local, ethical sourcing are rare and hard to copy.",
        "Five Forces: rivalry 2.875/3 and buyer power 2/3, both high.",
      ],
      linkLabel: "Explore the niche advantage",
    },
  },
  comintelli: {
    projectId: "comintelli",
    painting: {
      title: "The Western Voyage, from a Cartographer’s Window",
      credit: "In the Renaissance manner. Painted in three layers for this site.",
      alt: "A painting in the Renaissance manner: through a carved stone window with a blue velvet drape, a galleon under full sail leaves a harbour with a lighthouse, heading west across the open sea. On the sill: a globe, an inkwell with a quill, a rolled chart and a pair of dividers.",
      layers: [
        { src: "assets/gallery/comintelli/back.svg", depth: 0.15 },
        { src: "assets/gallery/comintelli/middle.svg", depth: 0.5 },
        { src: "assets/gallery/comintelli/front.svg", depth: 1 },
      ],
    },
    label: {
      title: "Comintelli",
      kind: "International business development strategy",
      maker: "SKEMA case study",
      summary: "A Swedish competitive-intelligence SaaS: SEK 30m ARR, flat for a year, with half its customers in North America and every decision made in Kista.",
      results: [
        "A partner-led US entry that avoided a sales hire costing 92% of cash reserves.",
        "Found the blocker: nobody in America can approve a price or sign a partner, and missing SOC 2 / ISO 27001 stalls US deals.",
      ],
      linkLabel: "Open the case study",
    },
  },
  dior: {
    projectId: "dior",
    painting: {
      title: "The Garden of Three Paths",
      credit: "In the Renaissance manner. Painted in three layers for this site.",
      alt: "A painting in the Renaissance manner: from a marble terrace hung with a garland of roses and a pale pink drape, three gravel paths cross a formal garden of box hedges, roses and topiary and meet at one domed pavilion. On the balustrade: an urn of roses, a cut rose and a gilt hand mirror.",
      layers: [
        { src: "assets/gallery/dior/back.svg", depth: 0.15 },
        { src: "assets/gallery/dior/middle.svg", depth: 0.5 },
        { src: "assets/gallery/dior/front.svg", depth: 1 },
      ],
    },
    label: {
      title: "Dior",
      kind: "Omnichannel analysis",
      maker: "SKEMA case study",
      summary: "Retail, e-commerce and mobile: does Dior see one customer, or three? An audit of cross-platform personalisation and the CRM layer underneath.",
      results: [
        "Found 3 critical gaps in Dior’s CRM segmentation, limiting cross-platform personalisation.",
        "A digital optimisation roadmap, presented to a faculty panel.",
      ],
      linkLabel: "Open the case study",
    },
  },
  "eco-packaging": {
    projectId: "maya",
    painting: {
      title: "Still Life with a Parcel",
      credit: "In the Renaissance manner. Painted in three layers for this site.",
      alt: "A painting in the Renaissance manner: on a table with a linen cloth, a parcel wrapped in kraft paper and tied with twine and an olive sprig, between a terracotta jar and a simple pale-green glazed vessel, with a halved lemon. Behind, an arched window onto green hills and a shelf of old jugs and bottles.",
      layers: [
        { src: "assets/gallery/eco-packaging/back.svg", depth: 0.15 },
        { src: "assets/gallery/eco-packaging/middle.svg", depth: 0.5 },
        { src: "assets/gallery/eco-packaging/front.svg", depth: 1 },
      ],
    },
    label: {
      title: "Eco-Packaging",
      kind: "Strategic branding · The MAYA principle",
      maker: "SKEMA case study",
      summary: "Sustainable packaging that looks too new to trust: how do you make it feel familiar? A comparative analysis of sustainable-packaging positioning and accessibility.",
      results: [
        "Found the tension between novelty and familiarity blocking mainstream adoption.",
        "A MAYA-optimised brand strategy balancing advanced design with market familiarity, for sharper GTM execution and market accessibility.",
      ],
      linkLabel: "Open the case study",
    },
  },
};

// Words around the gallery (shared by every painting).
export const galleryUi = {
  kicker: "Case study",
  of: "of", // "Case study · 2 of 4"
  hint: "Move the mouse or scroll to step inside",
  hintTouch: "Scroll to step inside",
  prev: "Previous painting",
  next: "Next painting",
};

// The "stack" folder below the notebook: click it and these pop out (all together).
// To add a tool: put its logo in assets/tools/ and add a line here.
// tile: "full" = the logo is already a coloured square (it fills the tile);
//       otherwise the logo sits on a small light tile (`bg` sets its colour).
export const tools = [
  { name: "HubSpot", icon: "assets/tools/hubspot.avif", tile: "full" },
  { name: "GA4", icon: "assets/tools/ga4.avif" },
  { name: "Power BI", icon: "assets/tools/powerbi.avif" },
  { name: "SQL", icon: "assets/tools/sql.avif" },
  { name: "Excel", icon: "assets/tools/excel.avif" },
  { name: "Apollo.io", icon: "assets/tools/apollo.avif", tile: "full" },
  { name: "Notion", icon: "assets/tools/notion.avif" },
  { name: "Asana", icon: "assets/tools/asana.avif", bg: "#F2F2F2" },
  { name: "Canva", icon: "assets/tools/canva.avif", tile: "full" },
  { name: "Brandwatch", icon: "assets/tools/brandwatch.avif" },
];

// Her Spotify playlist. Clicking the headphones pops it out as a "now playing" card
// (swipe the covers to change song); a small player stays fixed on the right of the page.
// Audio plays through Spotify's official embed (scripts/music.js): visitors logged in to
// Spotify hear full songs, others hear Spotify's 30-second previews.
// To change songs: edit the playlist on Spotify, then update this list (title, artist,
// track uri from Share > Copy Song Link, length in ms, cover from the song's page).
export const playlist = {
  name: "tracks i dont skip",
  url: "https://open.spotify.com/playlist/4aRTrJLBB0yLSa9K1L9DTw",
  tracks: [
    { title: "Écoute Chérie", artist: "Vendredi sur Mer", uri: "spotify:track:0qPRYrfn8GqotCTTd5YnhB", ms: 226373,
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02520ad86f1b1aee23e3597a83" },
    { title: "Kho Gaye Hum Kahan", artist: "Jasleen Royal, Prateek Kuhad", uri: "spotify:track:7nPCAO0Q9AHbM7PWyj9O98", ms: 213055,
      cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02563e078ad6506c79c9f3292a" },
    { title: "Les Champs-Elysées", artist: "Joe Dassin", uri: "spotify:track:4VWbPQUPvLes814r6T11Jz", ms: 157626,
      cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02159a5ce13b0c1657c87b96bc" },
    { title: "Inthandham", artist: "Vishal Chandrashekhar, S.P. Charan, Krishna Kanth", uri: "spotify:track:0gE8ZP2cTXpRDz53bTkpu6", ms: 218808,
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02c718a804cc2f93fd94f03788" },
    { title: "Apocalypse", artist: "Cigarettes After Sex", uri: "spotify:track:1oAwsWBovWRIp7qLMGPIet", ms: 290146,
      cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02dfed999f959177dfc4f33cdc" },
    { title: "Ditto", artist: "NewJeans", uri: "spotify:track:3r8RuvgbX9s7ammBn07D3W", ms: 185506,
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02edf5b257be1d6593e81bb45f" },
  ],
};

// Order shown on the site: education first, then work experience (newest first).
// type: "work" | "education" (education panels get their own label).
// "The Story So Far": each entry is an ID badge hanging from a lanyard (a student card for
// education). Front: organisation, role, dates. Click/tap flips it to the back:
//   result = the one line on the back (keep it short, it's the headline)
//   detail = optional second line under it
//   link   = optional; shown as a link on the back (opens in a new tab)
//   logo   = optional image path (e.g. "assets/logos/keka.png"); without it the badge
//            shows a monogram tile using `mark`
//   accent = lanyard + badge colour: "espresso" | "caramel" | "cherry" | "roast"
// Order here = order on the page, left to right.
// Order: strongest first (newest job), education last.
export const experience = [
  {
    dates: "Mar 2026 – Present",
    type: "work",
    org: "ohmyATS",
    logo: "assets/logos/ohmyats.png",
    mark: "oA",
    link: "https://ohmyats.lovable.app/",
    role: "Founder & Developer",
    city: "Paris",
    accent: "cherry",
    result: "Built a CV-screening tool from scratch, solo.",
    // "The Story So Far" notebook spread: logo + company on the left page, what she did on the right
    book: { company: "ohmyATS", meta: "Mar 2026 – Present · Paris", logo: "assets/logos/ohmyats-tile.avif",
      result: "built it solo, in 3 languages", line: "Tuned on 100+ real CVs, in English, French and German.",
      doodle: "laptop", tilt: -2 },
    detail: "It scores graduate CVs against ATS filters in English, French and German, tuned on 100+ real profiles.",
  },
  {
    dates: "Aug 2025 – Jan 2026",
    type: "work",
    org: "NOMAD X COLLECTIVE",
    logo: "assets/logos/nomad-x.png",
    mark: "NX",
    role: "Marketing Intern",
    city: "Berlin",
    accent: "nomadx",
    result: "Lifted email open rates 15% by A/B testing.",
    book: { company: "Nomad X Collective", meta: "Aug 2025 – Jan 2026 · Berlin", logo: "assets/logos/nomadx-tile.avif",
      result: "A/B tests lifted email opens +15%", line: "Followers +12%, engagement +17%, Google Ads tracked for ROI.", // Google Ads: her CV + her answer, 2026-12-24
      doodle: "envelope-ab", tilt: 1.6 },
    detail: "Found the message that drove sign-ups. Grew followers 12% and engagement 17%, and ran Google Ads.",
  },
  {
    dates: "Jan 2023 – Jul 2024",
    type: "work",
    org: "Keka HR Technologies",
    logo: "assets/logos/keka.png",
    mark: "K",
    role: "Implementation Consultant",
    city: "Hyderabad",
    accent: "keka",
    result: "Cut client churn 15% in one quarter.",
    book: { company: "Keka HR", meta: "Jan 2023 – Jul 2024 · Hyderabad", logo: "assets/logos/keka-tile.avif",
      result: "cut client churn 15% in one quarter", line: "65+ enterprise accounts onboarded and trained to run it alone.",
      doodle: "clipboard", tilt: -1.2 },
    detail: "Across 25+ SME accounts. Also onboarded 65+ enterprise clients, including Zivame and Future Group.",
  },
  {
    dates: "2024 – 2027",
    type: "education",
    org: "SKEMA Business School",
    logo: "assets/logos/skema.png",
    mark: "S",
    role: "MSc International Marketing & Business Development",
    city: "Paris",
    accent: "skema",
    result: "Coursework in brand strategy, GTM strategy and market research.",
    detail: "Plus design-led marketing and ROI analysis.",
  },
];

// Case studies: index cards in a recipe box (scripts/recipe-box.js). Every card uses the same template:
//   question · role (my role) · what I did (audited → found → recommended, 3 steps;
//   `stepLabels` renames them) · result (VERIFIED figures only) · frameworks (all shown) · open the deck
//   (the button reads `cta`, e.g. "Explore the niche advantage"; without one, casesUi.open).
//   work = its divider tab in the box (type of work). A field left out is simply not shown.
//   question / role: a plain string, or a list of lines ["line one", "line two"] to choose where each line breaks
//   (a line too long for a small screen still wraps, at a space). Hyphenated words (e-shop) never split.
//   Each card has its own link: #case/<slug> (slug, else id), e.g. /#case/coop.
// To add a case study: copy one { ... } block below and change the text. Nothing else to edit.
// Clicking "Open the deck" shows the deck in a viewer on the same page.
// To show your REAL deck instead of the auto-built one:
//   1. Export the deck as images (Canva/PowerPoint/Keynote/Google Slides: File → Download → PNG or JPG).
//   2. Put them in assets/decks/<id>/ (e.g. assets/decks/coop/01.jpg, 02.jpg, ...).
//   3. Add to the project:  slides: ["assets/decks/coop/01.jpg", "assets/decks/coop/02.jpg"],
// Without `slides`, the deck is built from context / audited / found / recommended / impact.
// To add a new case study, copy one { ... } block and change the text.
// The order below is the order in the box (hers, 2026-12-24).
export const projects = [
  {
    id: "comintelli",
    // the real deck (PDF exported to images, assets/decks/comintelli/01..24.jpg)
    slides: Array.from({ length: 24 }, (_, i) => `assets/decks/comintelli/${String(i + 1).padStart(2, "0")}.jpg`),
    client: "Comintelli",
    tag: "SKEMA case study", // shown under the name, so nobody thinks she worked for the brand
    // the question, one line under the cover (from her deck’s cover slide)
    question: ["Half its customers are in America.", "Every decision is made in Kista."],
    work: "Strategy",
    role: "Business Strategy Consultant.", // her words, 2026-12-23
    cta: "Follow the American leap", // the card’s button (her words, 2026-12-24); without one: casesUi.open
    frameworks: ["Ecosystem Strategy (Jacobides)", "Value Net", "CAGE Distance Framework", "Porter’s Diamond", "FSA–CSA Matrix",
      "OLI Paradigm (Dunning)", "Market Entry Modes", "Uppsala Internationalisation Model", "Hofstede’s Cultural Dimensions"], // her list, 2026-12-24
    // result: her CV (2026-11-19) + deck slides 11, 12, 16
    result: "A partner-led US entry that avoided a sales hire costing 92% of cash reserves.",
    kind: "International Business Development Strategy",
    when: "", // no date shown
    score: "12 mo",
    scoreLabel: "US ENTRY ROADMAP",
    context: "Swedish competitive-intelligence SaaS: SEK 30m ARR, flat for a year, with half its customers in North America and every decision made in Kista.",
    audited: "Value chain, Porter’s Diamond, CAGE distance, decision rights and the Sweden–US culture gap.",
    found: "A method rivals can’t copy, run entirely from one office: nobody in America can approve a price or sign a partner, and missing SOC 2 / ISO 27001 stalls US deals.",
    recommended: "Keep the method in Kista, let certified partners sell and serve, and give a Head of the Americas written decision rights.",
    // her CV (2026-11-19) + deck slides 11, 12, 16: a partner-led plan instead of a sales hire costing 92% of cash
    impact: "A partner-led US entry that avoided a sales hire costing 92% of cash reserves.",
  },
  // Added 2026-12-24 from her deck, replaced the same day by her updated one, "espresso yourself (4).pdf" (14 slides;
  // new cover line, Kitsuné's "never heard of it" now 30%, slide subtitles, slide 7's gluten-free line). Shown as
  // "AI Brand Perception" everywhere (box, card, deck viewer): her title. Every line below is from the slides. Not in
  // the deck, so not shown yet: a school/course tag. Her role: from her CV (2026-12-24), her yes the same day.
  {
    id: "ai-brand-perception",
    // her deck (PDF exported to images, assets/decks/ai-brand-perception/01..14.jpg)
    slides: Array.from({ length: 14 }, (_, i) => `assets/decks/ai-brand-perception/${String(i + 1).padStart(2, "0")}.jpg`),
    client: "AI Brand Perception", // her title (2026-12-24); the deck itself is called "espresso yourself?"
    cta: "Spot the perception gap", // her words, 2026-12-24
    role: "Cuvée Noire’s brand audit and AI search visibility.", // her CV: "Brand Audit and AI Search Visibility, Cuvée Noire"
    // her cover, slide 1 (updated deck: "Six brands, six identities, does AI really know your café?")
    question: ["Six brands, six identities:", "does AI really know your café?"],
    work: "Marketing",
    frameworks: ["Positioning map", "Consumer decision journey", "Primary research", "GEO (AI visibility)", "Co-branding",
      "Brand storytelling"], // her list, 2026-12-24
    // slide 13 ("Looking right ≠ being right: convincing visuals and confident answers sometimes concealed inaccurate
    // information and missed brand details")
    result: "Looking right isn’t being right: confident AI answers and convincing visuals sometimes hid errors and missed brand details.",
    kind: "Paris Coffee Market", // slide 3’s title
    when: "", // no date shown
    context: "Six Paris coffee brands (GoodNews, Cuvée Noire, WHITE Coffee, Noir, Café Kitsuné, Bacha Coffee): what customers say about them, and what AI tools say and show.",
    audited: "The six brands by price and experience (a positioning map), what people told us at each step of the decision journey, and what ChatGPT, Gemini, Claude and Copilot recommend and picture.", // slides 4, 5, 6–8, 12
    found: "AI missed what sets most of them apart: no tool recommended Cuvée Noire for specialty coffee, Noir made no top 5, GoodNews’ gluten-free never came up, and AI images invented store layouts. Café Kitsuné was the exception.", // slides 6, 7, 8
    recommended: "GEO for the cafés AI overlooks (call it specialty everywhere, get reviews about taste, tag the website as a café), and AI-made concepts: campaigns for Cuvée Noire and Bacha, a Café Noir\u00a0×\u00a0Lalique gift set, Café Kitsuné playlists on QR cup sleeves.", // slides 6, 9, 10, 11
  },
  // Added 2026-12-24 from her PDF deck (Marketing, as she asked); the deck was replaced the same day by her updated
  // file ("Copy of FIA WEC - GroupA-Team 3 - global merchandising partner.pdf"). Every line below is from the slides
  // (the slide numbers in the notes are the updated deck’s). Not in the deck, so not shown yet: a school/course
  // tag. Her role: from her CV (2026-12-24, "Marketing and Digital Strategy - FIA WEC"), her yes the same day.
  {
    id: "fia-wec",
    // her updated deck (PDF exported to images, assets/decks/fia-wec/01.jpg onwards; length = its number of pages).
    // 2026-12-25: her new file ("FIA WEC - GroupA-Team 3 - global merchandising partner.pdf"): a new cover, the other
    // 14 slides unchanged. ?v= = the deck's version: change it when the images are replaced.
    slides: Array.from({ length: 15 }, (_, i) => `assets/decks/fia-wec/${String(i + 1).padStart(2, "0")}.jpg?v=20261225`),
    client: "FIA WEC",
    cta: "Take the merch beyond the track", // her words, 2026-12-24
    // her CV: segmented the audience into 3 consumer groups, planned the first official e-shop launch, and a plan to
    // turn 1M+ app users into known customers
    role: "Marketing and digital strategy: the audience segments, the e-shop launch plan and app sign-ups.",
    // slides 1 + 3 ("Selecting the best global merchandising partner"; "€1M royalties a year", "no website/e-shop")
    question: ["€1M a year in royalties and no e-shop:", "which partner should sell WEC’s merchandise worldwide?"], // her line break
    work: "Marketing",
    frameworks: ["TOWS matrix", "Buyclass (B2B buying)", "Benchmarking", "Segmentation and targeting (from STP)", "Weighted scoring model",
      "Revenue model & scenarios"], // her list, 2026-12-24
    // slides 2, 8, 9. (Her forecasts disagree between slides, so none is quoted here: 2029 net €3.27M on
    // slides 2 + 15 but €2.84M on slide 10's chart; 2029 online share 33% on slide 2 but 24% on slide 10.)
    result: "Recommended stichd (77/100, ahead of Fanatics at 74) as preferred bidder, on a revenue share with a €1.0M minimum guarantee.",
    kind: "Global Merchandising Partner Selection",
    when: "", // no date shown
    context: "FIA World Endurance Championship merchandising: €1M royalties a year, no e-shop (every sale made at the circuit), and two races with no merchandise because of transport delays.",
    audited: "F1 and MotoGP as benchmarks, three bidders (stichd, Fanatics, Legends) scored on the same basket, and who buys: manufacturer-first fans.", // slides 4, 7, 8, 5
    found: "A strong brand with a weak sales channel: €1M royalties a year, no e-shop, and two races with no merchandise because of transport delays.", // slide 3
    recommended: "Appoint stichd on a revenue share (15% in 2027, rising to 18–20%), launch the e-shop in April 2027, and have regional stock ready 3 days before each race.", // slides 9, 5/6, 15
  },
  {
    id: "dior",
    // the real deck (PDF exported to images, assets/decks/dior/01..16.jpg)
    slides: Array.from({ length: 16 }, (_, i) => `assets/decks/dior/${String(i + 1).padStart(2, "0")}.jpg`),
    client: "Dior",
    tag: "SKEMA case study",
    question: ["Retail, e-commerce and mobile:", "does Dior see one customer, or three?"], // her line break
    work: "Marketing",
    role: "Omnichannel Analyst.", // her words, 2026-12-23
    cta: "Trace the friction points", // her words, 2026-12-24
    frameworks: ["CRM segmentation", "Omnichannel audit (retail, e-commerce, mobile)"],
    result: "Found 3 critical gaps in Dior’s CRM segmentation.", // her CV: "Identified 3 critical gaps in CRM segmentation"
    kind: "Omnichannel Analysis",
    when: "", // no date shown
    score: "15%",
    scoreLabel: "PROJECTED B2C LIFT",
    context: "SKEMA capstone auditing Dior’s retail, e-commerce and mobile ecosystems.",
    audited: "Cross-platform personalisation across three channels and the CRM layer underneath.",
    found: "3 critical gaps in CRM segmentation limiting cross-platform personalisation.",
    recommended: "A digital optimisation roadmap, presented to a faculty panel.",
    impact: "Found 3 critical gaps in Dior’s CRM segmentation.", // her CV: "Identified 3 critical gaps in CRM segmentation"
  },
  {
    id: "coop",
    client: "Coop Atlantique",
    tag: "SKEMA case study",
    question: ["185 stores, revenue stalled near €1.04B:", "is the cooperative model still an advantage?"], // her line break
    work: "Strategy",
    frameworks: ["Porter’s Five Forces", "VRIN", "ROS / ROA / asset turnover"],
    cta: "Explore the niche advantage", // her words, 2026-12-24
    // her wording and her lines (2026-12-24)
    role: ["One of four consultants.", "Mine: resources & capabilities,", "the VRIN analysis, the verdict on", "whether Coop Atlantique has a", "competitive advantage."],
    // the finding her own deck lands on (the 10% `impact` line below is not shown on the card)
    result: "Competitive advantage only in niche segments: the cooperative model and local, ethical sourcing are rare and hard to copy.",
    kind: "Business Simulation",
    when: "", // no date shown
    score: "10%",
    scoreLabel: "DECISION-MAKING EFFICIENCY",
    context: "Four-person consultancy report on Coop Atlantique, a cooperative retailer with 185 stores across western France, for SKEMA’s business simulation.",
    mine: "Resources & capabilities, the VRIN analysis, and the verdict on whether Coop Atlantique has a competitive advantage.",
    audited: "Porter’s Five Forces (rivalry 2.875/3 and buyer power 2/3, both high), VRIN, and ROS/ROA/asset turnover against Carrefour, Auchan, Casino and Aldi.",
    found: "A real but narrow advantage: the cooperative model and local, ethical sourcing are rare and hard to copy, but only for a niche segment. ROA sat at 0% in 2023 and revenue stalled around €1.04B.",
    recommended: "Refocus on related diversification: an organic/local private label, click-and-collect and e-commerce, niche formats (zero-waste stores, a discount banner), and an SEO/SEM keyword strategy.", // slide 16; SEO/SEM: her CV ("Defined actionable SEO/SEM keyword strategies"), not in her 2026-12-25 deck
    impact: "Improved cross-functional decision-making efficiency 10%.",
    // her deck, redesigned (2026-12-25, "Coop Atlantique Strategy (1).pdf"; PDF exported to images,
    // assets/decks/coop/01..19.jpg). ?v= = the deck's version: change it when the images are replaced.
    slides: Array.from({ length: 19 }, (_, i) => `assets/decks/coop/${String(i + 1).padStart(2, "0")}.jpg?v=20261225`),
  },
  // ohmyATS and Keka were removed from the case files on 2026-12-24 at her request: they’re her jobs, already in
  // The Story So Far (experience[] above), with no deck of their own, so they read as duplicates here.
  // Eco-Packaging (id maya, deck assets/decks/maya/) and Samsung (assets/decks/samsung/) were removed the same day,
  // also at her request ("ill add smth else"); their blocks are kept outside the site, their deck images stay on disk.
];

// Words used around the case-study cards (scripts/recipe-box.js)
export const casesUi = {
  filterLabel: "Show case studies by type of work",
  all: "All",
  listLabel: "Case studies",
  role: "My role",
  did: "What I did",
  steps: ["Looked at", "Found", "Proposed"],
  result: "Result",
  frameworks: "Frameworks",
  open: "Open the deck", // a card's button when it has no `cta` of its own (no slide count: just the button)
  copy: "Copy link",
  copied: "Link copied",
  copyFail: "The link is in the address bar",
};



// NOT SHOWN: this fed the scrolling ticker under "Off the Menu", removed at her request (2026-12-23).
// Kept only so the lines aren't lost; nothing imports it.
export const marquee = [
  { label: "Currently Reading", value: "How to Win Friends & Influence People" },
  { label: "On Repeat", value: "Taylor Swift" },
  { label: "Next on the Shelf", value: "How Brands Grow" },
  { label: "Off the Clock", value: "losing at chess online" },
  { label: "Based in", value: "Paris" },
];

// "On My Shelf" (scripts/bookshelf.js), inside the "Off the Menu" section.
// shelf: "read" | "tbr". Order here = order on the shelf (left to right).
// spineColor / textColor: the spine. spineAuthor (optional): shorter author line for the spine. spineTitle (optional): the
// title as printed on the real spine (e.g. "buy·ology"); `title` stays the name screen readers hear. height: 0.85–1 of the shelf height.
// pages: her page count; the spine's width comes from it (spineWidth() in bookshelf.js: pages × 0.085 px, 22–56 px).
// thickness (optional): a fixed spine width in px instead, for a book whose photo shouldn't be widened.
// cover: assets/covers/<slug>.jpg (add/replace the file to change it). If a file is missing, the site tries
// Open Library (by `isbn` if you add one, e.g. isbn: "9781234567890", else by title + author), then
// shows a plain typographic cover in the spine colour.
// Each cover file's width ÷ height (measured from assets/covers/), so a book pulled off the shelf has
// the right shape before its cover has loaded: covers load only when a book is clicked. A new book
// without an entry starts at 0.66 and takes its real shape once its cover arrives.
const coverRatio = {
  "a-good-girls-guide-to-murder": 0.656, "as-good-as-dead": 0.654, "good-girl-bad-blood": 0.661, "how-brands-grow": 0.667,
  "it-ends-with-us": 0.656, "life-is-what-you-make-it": 0.647, "marketing-management": 0.799, "never-lie": 0.626,
  "one-indian-girl": 0.654, "thats-not-my-name": 0.667, "the-art-of-enduring": 0.622, "the-courage-to-be-disliked": 0.652,
  "the-da-vinci-code": 0.59, "the-fault-in-our-stars": 0.68, "the-housemaid": 0.75, "the-housemaids-secret": 0.651,
  "the-mountain-is-you": 0.666, "verity": 0.634, "buyology": 0.649,
};
// Spines photographed from her own copies (2026-12-23), straightened and cropped to the spine only:
// assets/spines/<slug>.jpg. A book listed here shows its photo on the shelf; the others keep the drawn
// spine (spineColor / textColor). For a photo spine, spineColor = the photo's main colour (shown while it
// loads). Each photo keeps the spine's own printed proportions, so its text is never stretched or squashed; to
// reach the width from `pages`, the spine's background is extended at the sides (or, for a book thinner than its
// art, at the top and bottom). If a page count or height changes, re-make that file the same way.
// Still drawn: The Fault in Our Stars (no photo yet), Life Is What You Make It (title cut off in the photo),
// The Mountain Is You (photo too small and angled), The Art of Enduring (photo to come).
// Marketing Management's spine is her flat image of the 17th edition's spine (not a photo of a shelf).
const spinePhotos = new Set([
  "verity", "the-housemaid", "a-good-girls-guide-to-murder", "it-ends-with-us", "one-indian-girl", "the-housemaids-secret",
  "never-lie", "how-brands-grow", "thats-not-my-name", "good-girl-bad-blood", "as-good-as-dead", "the-da-vinci-code",
  "the-courage-to-be-disliked", "marketing-management", "buyology",
]);
export const books = [
  { slug: "verity", title: "Verity", author: "Colleen Hoover", shelf: "read", spineColor: "#101117", textColor: "#E8D88A", height: 0.95, pages: 324 },
  { slug: "the-housemaid", title: "The Housemaid", author: "Freida McFadden", shelf: "read", spineColor: "#35486F", textColor: "#F6E04B", height: 0.97, pages: 338 },
  { slug: "a-good-girls-guide-to-murder", title: "A Good Girl’s Guide to Murder", author: "Holly Jackson", shelf: "read", spineColor: "#DA1B1A", textColor: "#1D1B1A", height: 0.92, pages: 424 },
  { slug: "the-fault-in-our-stars", title: "The Fault in Our Stars", author: "John Green", shelf: "read", spineColor: "#59ABE3", textColor: "#141414", height: 0.88, pages: 318 },
  // only the sharp part of her photo (she asked): its own width, not widened to its 444 pages
  { slug: "it-ends-with-us", title: "It Ends with Us", author: "Colleen Hoover", shelf: "read", spineColor: "#910A13", textColor: "#FFFFFF", height: 1, pages: 444, thickness: 27 },
  // her photo of this spine was motion-blurred, so it is drawn instead: her copy's layout, lettering after a clear photo of the same edition
  { slug: "one-indian-girl", title: "One Indian Girl", author: "Chetan Bhagat", shelf: "read", spineColor: "#F4DC26", textColor: "#1D1B1A", height: 0.9, pages: 280 },
  { slug: "life-is-what-you-make-it", title: "Life Is What You Make It", author: "Preeti Shenoy", shelf: "read", spineColor: "#E38B1F", textColor: "#3A1C08", height: 0.86, pages: 211 },
  { slug: "the-housemaids-secret", title: "The Housemaid’s Secret", author: "Freida McFadden", shelf: "read", spineColor: "#C31F08", textColor: "#F7D94A", height: 0.96, pages: 311 },
  { slug: "never-lie", title: "Never Lie", author: "Freida McFadden", shelf: "read", spineColor: "#5C534A", textColor: "#FFFFFF", height: 0.95, pages: 286 },
  // her copy measures 16 x 2 x 24 cm (she gave the size): 2 cm on a 24 cm book = 21 px on its 250 px spine; cover 16:24 (coverRatio)
  { slug: "how-brands-grow", title: "How Brands Grow", author: "Byron Sharp", shelf: "tbr", spineColor: "#92081D", textColor: "#FFFFFF", height: 1, pages: 228, thickness: 21 },
  { slug: "thats-not-my-name", title: "That’s Not My Name", author: "Megan Lally", shelf: "tbr", spineColor: "#5A393A", textColor: "#FF6B3D", height: 0.93, pages: 296 },
  { slug: "good-girl-bad-blood", title: "Good Girl, Bad Blood", author: "Holly Jackson", shelf: "tbr", spineColor: "#EEEEEE", textColor: "#1D1B1A", height: 0.96, pages: 415 },
  // only the sharp part of her photo (she asked): its own width, not widened to its 576 pages
  { slug: "as-good-as-dead", title: "As Good as Dead", author: "Holly Jackson", shelf: "tbr", spineColor: "#D8D2D6", textColor: "#1D1B1A", height: 0.97, pages: 576, thickness: 30 },
  { slug: "the-da-vinci-code", title: "The Da Vinci Code", author: "Dan Brown", shelf: "tbr", spineColor: "#D8B67C", textColor: "#2A1A10", height: 0.9, pages: 590 },
  { slug: "the-courage-to-be-disliked", title: "The Courage to Be Disliked", author: "Ichiro Kishimi & Fumitake Koga", spineAuthor: "Kishimi & Koga", shelf: "tbr", spineColor: "#E6D1D0", textColor: "#B3161B", height: 0.94, pages: 288, isbn: "1760630721" },
  { slug: "the-mountain-is-you", title: "The Mountain Is You", author: "Brianna Wiest", shelf: "tbr", spineColor: "#141414", textColor: "#E9E4DA", height: 0.88, pages: 248, isbn: "9355434146" },
  { slug: "the-art-of-enduring", title: "The Art of Enduring", author: "Saurabh Mukherjea & Salil Desai", spineAuthor: "Mukherjea & Desai", shelf: "tbr", spineColor: "#FFFFFF", textColor: "#06A350", height: 0.9, pages: 352, isbn: "9377300703" },
  // her copy: the 17th edition, Pearson India (2025); 672 pages per its Flipkart listing (ISBN 9789367138199)
  { slug: "marketing-management", title: "Marketing Management", author: "Philip Kotler, Kevin Lane Keller, Alexander Chernev, Jagdish N. Sheth & G. Shainesh", spineAuthor: "Kotler · Keller · Chernev · Sheth · Shainesh", shelf: "tbr", spineColor: "#FFFFFF", textColor: "#B3262E", height: 1, pages: 672, coverV: "20261223" },
  // spine re-made straight (2026-12-24, she said it looked folded): turned upright by the spine's own edges, cut inside
  // the hinge (the old cut kept a strip of the front cover = the "fold"), lettering centred, light evened out
  { slug: "buyology", title: "Buyology", author: "Martin Lindstrom", spineTitle: "buy·ology", shelf: "tbr", spineColor: "#FACC57", textColor: "#231F20", height: 0.93, pages: 256, spineV: "20261224b" },
].map((b) => ({
  // a replaced cover gets its own coverV, so only that file is fetched again
  cover: `assets/covers/${b.slug}.jpg?v=${b.coverV || "20261120"}`, ratio: coverRatio[b.slug],
  spine: spinePhotos.has(b.slug) ? `assets/spines/${b.slug}.jpg?v=${b.spineV || "20261223g"}` : null, // a re-made spine gets its own spineV
  ...b,
}));
