# Harshitha Yeduvaka — Portfolio

Personal portfolio for Harshitha Yeduvaka (MSc International Marketing & Business
Development, SKEMA Paris). Goal: land a **marketing internship in Paris, 2026**.
Audience: marketing hiring managers and recruiters (FR/EU), plus startup founders.

Concept: **a coffee-coded desk**. The first screen is a desk (ref: jackiehu.design):
an open notebook with her name, title and tagline written on it, plus headphones (her Spotify playlist pops out of them, scripts/music.js),
an instax camera (click = her photo slides out as a print), a pen, a cappuccino, an alarm clock (click = short ring + shake) and a binder clip (click = snap), both where the vinyl card used to be, and a stained-glass lamp partly behind the notebook (click = lights up 1s + switch click; kit item listed first so it sits under the notebook). The music also has its floating
mini player (cover + ⏮ ▶ ⏭ + site sound on/off), fixed on the right edge, draggable (music.js). Phones (≤860px,
2026-12-24): folded into one 44px round button (the cover, .mini__disc, aria-expanded) bottom right; a tap opens the
controls beside it, a tap elsewhere or Esc folds it (it used to cover the case card's button). It was
removed on 2026-12-23 and put back the same day at her request; keep it. The headphones nod while a song plays. Playlist data lives in content.js `playlist`; audio via Spotify's official
iFrame embed (loaded on first play; 30s previews unless logged in). Vinyl record card removed.
Below it: "The Story So Far" badges, case studies, About (a letter on ruled paper, same cream #FBF6EC as the notebook and case-study covers, soft tone, no specks: text from content.js `about`, no photo (removed at her request), signature.png, her wooden knight photo cut out as assets/objects/knight.avif; the ruled lines follow `--lh`, so keep paragraph spacing at one line), "On My Shelf" (scripts/bookshelf.js: books from content.js `books`, covers in assets/covers/<slug>.jpg; click a spine = tip, neighbours lean, slide out + turn to the cover in a <dialog>; tunables at the top of bookshelf.js), contact. (ohmyATS demo removed: its badge
links to the real product instead.) She asked for: no CV-copy intro, no object labels/numbers,
no Spotify, warm coffee palette, no em dashes (—) in visible copy, no skills section,
no "PASS" rail labels. Experience = "The Story So Far ✦" (2026-11-19, replaced the coffee bags): a flip-book notebook, one spread per entry with a `book`:
SKEMA master's, Nomad X, Keka (ohmyATS removed 2026-12-26 at her request, SKEMA took its place), newest first (content.js `experience[].book`: company, meta "dates · city", logo, result, line, doodle, tilt).
Left page = the company's logo tile (assets/logos/*-tile.avif, her files; ohmyATS converted from Display P3 to sRGB), taped
and tilted, alt="" because the company name is written under it, then dates · city in small caps. Right page = role (h3),
result (Fraunces italic, dark caramel; one-font rule, so no Caveat), one line, doodle (scripts/doodles.js, inlined from her
~/Downloads/doodles); ohmyATS has a plain underlined "Visit ohmyATS" link (no icon). Screenshots/photos removed at her request.
DOM: page1 | leaf1[text1|page2] | leaf2[text2|page3] | text3. Desktop >=900px + motion: open notebook; #p03 pins for about 1
screen (2026-12-23, was 2.5) and the scroll (scrub) turns leaf 1 then leaf 2 (rotateY 0..-180, transformPerspective 1600, shade sweep); dots 1-3
scroll to each spread; z-index/inert/aria-current follow the timeline. Phones / reduced motion: leaves are display:contents and
the six faces stack as three single pages (CSS order). Pages stay cream in both themes.
Case Studies = a recipe box of index cards (2026-12-23, see "Redesign pass" below). Case studies open in an on-page deck viewer (<dialog>); real decks = `slides` image list
per project in content.js, otherwise slides are built from the project's text.
Reading modes (2026-12-24, replaced the pencil/broom notebook vs "tidy"/chaos desk modes, which are gone with
kit[].chaos and #chaosInk): two icon tiles under the desk (her icons, 2026-12-24: a page = Quick read, an open book =
Deep dive; 52px, the chosen one caramel-filled; the name shows under the tile on hover/focus; aria-label) (aria-pressed; default
Deep dive; saved in localStorage "hy-read"; app.js setRead/onReadChange sets <html data-read>). The desk looks the same
in both. Quick read: The Story So Far shows the three roles side by side (.roles-quick: logo, role, company, dates,
result; stacked under 1100px) instead of the flip notebook, and the #p03 pin is not built (pass03 rebuilds its
gsap.matchMedia on each switch); case cards hide "What I did" and Frameworks (question, role, result, deck stay);
the letter shows its first paragraph. No text under the icons (she asked 2026-12-24): only the hover name.
The tiles must be on the FIRST screen (she asked 2026-12-24; they were cut off): ≥861px the desk's width is capped at
(100svh - 106px - top padding) × 1.45, i.e. room for the 18px gap, the 52px tiles and 36px under them (their hover
name fits). Checked 1106x801 to 1920x960: always 36px clear. Phones: they are on the first screen too.
Menu (2026-12-24, her layout): .topnav = a box (pill) in the middle with Work (#p03), Case studies (#p05), About
(#about), and on the right Contact (#close) + CV (caramel pill, meta.resume, download). Not sticky: scrolls away like
the HY mark; links glide (glideLinks, shared with the letter's links) and focus the section heading. ≥861px it sits
level with the top of the HY mark and the desk starts lower and is shorter (keeps it clear of the lamp in the
desk's top-right corner). Phones ≤640px: Contact + CV beside the HY mark, the box centred on a row below.
The menu's CV pill OPENS the PDF in a new tab (her request, 2026-12-24: no automatic download; the browser's PDF
viewer has its own download button): target=_blank, no download attribute. Contact's "Download CV" still downloads.
Availability tag (2026-12-24): meta.availability is no longer written in the notebook; it's on a small paper tag with
washi tape (.kit__tag, italic), on the desk's left between the headphones and the camera (clear of the tools fan).
Her three lines, centred, always (meta.availability is a list: "Open to" / "marketing & growth internships" / "from May 2027"; the
middle one never splits): the tag is as wide as its longest line and grows LEFT from a right edge at 16.5% of the
desk (clear of the notebook), into the margin beside the desk; text 13-19px with the desk. .kit__grid > .kit__tag
must stay position:absolute (.is-draggable's relative would shift it by its `right`). Up to 860px wide there's no
margin to grow into, so app.js (tagBelow) moves it just under the desk. Draggable on desktop (draggables()).
Phone desk (≤640px, 2026-12-24): taller desk (aspect .8) and each kit item has a `phone` spot (content.js), so the
notebook is ~96% of the screen width and the handwriting can be read; objects move when crossing 640px. The hero
clips sideways there (the bigger lamp's light cone would widen the page).
Text size: nothing under 13px except the book spines (spine art): .mono = --fs-13, folder/tool names, flip dates
(max(13px, cqi)), playlist card times.
Desk extras: a blue "my tools" folder (renamed from "stack" 2026-12-24; below the notebook) pops `tools` (content.js) out sideways, 4 each side; tool logos are
PNGs she supplied in assets/tools/ (tile: "full" for square app icons, else a light tile).
Folder click = assets/sounds/click.mp3 if present (her Pixabay click), else a synthesized click.
Coffee cup = assets/sounds/sip.mp3 (Pixabay "slurp" by freesound_community, Pixabay licence): plays the first sip only (offset 0.09s, 0.75s long, set in app.js).
Brand mark (2026-12-23): assets/logo-hy-script.avif/.png = her new handwritten "hy" with a small star (cut out from her
image: transparent, her ink #3A1D0E, 352x598), top left, sized by height (.brand), scrolls with content (not fixed); dark
theme turns it cream via --brand-filter (on .brand__mark). It WRITES ITSELF on every visit (2026-12-24, she asked):
an inline <svg> shows her image through a mask whose pen path (.brand__pen, 20 wide, round caps) follows her stroke
in writing order: down the h, back up over the hump, down to the point, up to the y, then the tail; the star (its own
clipped copy, .brand__star) twinkles in last. CSS only (no JS, no flash): stroke-dashoffset keyframes, one eased leg
per stroke so the pen slows into each sharp turn; ~0.35s wait, 1.55s writing, star at 1.95s. Fill mode backwards,
so the finished mark IS her image (pixel-identical, tested). The pen covers every inked pixel (checked). Reduced
motion / no CSS: simply there. If the logo image changes, the pen path must be traced again (it was traced with a one-off script, not kept in the repo).
The favicon is still the old HY monogram (assets/logo-hy.png); sound on/off = the floating mini player's speaker button (music.js; off also pauses the music). Under the desk: only the Quick read | Deep dive pill. A top-down cappuccino (kit item `cup`, latte art in
assets/objects/crema.avif) replaced the coffee-ring stain; click = a short sip (sip.mp3 if present, capped 1.5s; else synth `sip`) + steam wisps only (the cup
never hops or lifts; she found that weird).
Testing note: reduced-motion CSS gives every element a 0.15s transition, which headless Chrome
never advances; inject `*{transition:none!important}` in test harnesses to see final states.

## Iced Coffee & Glass refactor (2026-11-18)
- Themes: Iced Latte (light, default) / Espresso (dark). Tokens at the top of main.css: theme tokens (--bg, --text, --accent, --link, --border, --glass-*) vs a fixed material palette (--espresso, --cream, --roast... for paper, wood, badges, deck). Saved in localStorage "theme" ("iced-latte"/"espresso"; legacy "light"/"dark" migrated by the inline <head> script, which also prevents a flash). No saved choice = prefers-color-scheme. Switch = .theme-switch top right; cross-fade via View Transitions.
- Fonts: Fraunces only, everywhere (her request, 2026-11-18). Her handwriting on the notebook is an image. Token: --font.
- Case Studies (was "Featured Work") = glass card grid (pass05): thumb, title, kind, The Stack (content.js projects[].stack, pulled from each project's text), The Impact (projects[].impact), Open deck. Blurred caramel blobs drift behind (#p05::before/::after).
- "What makes me, me?" + "On My Shelf" merged into "Off the Menu" (#about): marquee (content.js `marquee`), letter (the knight and the desk photo slot were both removed at her request), shelf (#books kept for the in-text link).
- Reveals for new elements: IntersectionObserver reveal() in app.js (existing GSAP reveals kept). Footer: "Designed & built by Harshitha in Paris. Say hi." ("Fueled by..." removed at her request); "Say hi." = mailto.

## Time of day + lamp (2026-11-18)
- Alarm clock = real Paris time: app.js clockFace() draws an SVG face (Fraunces numerals) over the photo's dial (.clock-face: left 11.76% / top 30.24% / width 78.43% of the image); hands set every second; aria-label says the time. Reduced motion: no second hand.
- Lamp = the ONLY dark-mode switch (the Iced Latte/Espresso pill was removed at her request). Theme values are data-theme="light"/"dark" (saved "iced-latte"/"espresso" are migrated by the <head> script). Lit (shade glow, .lamp-glow pool, .lamp-cone light wedge on the desk above the objects, placed by placeCone()) whenever dark; click = the bead pull-chain (.lamp-chain SVG under the shade) swings ~0.4s + theme toggles + saves. aria-label "Toggle lamp (dark mode)", aria-pressed.
- data-daylight on <html> (Paris time: morning 6-11, day 11-18, evening 18-22, night 22-6), set by the <head> script and re-checked every 30s. Morning + Iced Latte: soft blurred window shadows on the desk (.kit__grid::after). Evening/night: warm tint over the page (.ambient) and, if the visitor hasn't chosen a theme, the lamp switches on (Espresso). Saved choice always wins.

## Desk intro (animations brief, Phase 1, 2026-11-18)
- First visit of the browser session only (sessionStorage "hy-booted"; `firstVisit` in app.js). After the loader: the desk is empty, objects arrive one by one (notebook, pen, cup, camera, lamp, headphones, alarm, clip, then the folder), each 0.4s, 0.13s apart; shadows fade in as each lands (.is-airborne). Then the pen is clicked (plunger dips + springs back; click sound only if the visitor has already interacted, navigator.userActivation), lifts and writes her handwriting images (signature, title, tagline 1+2) left to right, its tip on the reveal edge, returns to rest. Pen = her photo of a clear MUJI-style gel pen with clip (assets/objects/pen.avif, 86x788, nib out; the point is 34.9% across, at the very bottom). During the intro its metal tip (last 3.6%) is clipped off and revealed on the click; it stays out. Positions are measured at write time (works at any desk size). Reduced motion or a repeat visit: final desk at once.
- The intro line is also real text: a visually-hidden <p> under the hidden <h1> in the hero.
- Phase 2 done (lamp, see above). Phase 3 done: scripts/cup.js = fixed coffee cup bottom left (SVG; liquid group translateY 0..36 = scroll progress; slosh once ~0.5s when scrolling stops; steam loop 3.6s; appears after 35% of the hero; "Refill?" button above it when empty, focusable only then, scrolls to top and focuses .brand). Footer: 40px bottom padding, left padding >= 210px (clear of the cup + Refill); phones 120px bottom so its text clears the cup. Remaining (needs her OK): 4 wax-sealed envelope after a successful contact form send.

## Case Studies cards (2026-11-19, reviewer feedback) [SUPERSEDED 2026-12-23 by the recipe box]
- Every card: one cover template (cream ruled paper, brand name in the serif, kind in italic; no deck images, the
  brands' logos/colours stay inside the decks), then title, "SKEMA case study · kind" (projects[].tag), the question
  (projects[].question, one italic line), The Stack, The Impact, Open deck.
- Impacts from her CV (2026-11-19 version): Comintelli = partner-led US entry avoiding a sales hire costing 92% of cash reserves
  (also deck slides 11/12/16); Dior = 3 critical gaps in CRM segmentation. Coop + Eco-Packaging impacts unchanged, waiting for her
  (they're not on her newest CV). No years on the tags (newest CV has no project dates).
- Active state = hover or :focus-visible only (focus returning to a card's button after closing its deck no longer lifts it).
  .reveal only hides until .is-in (it used to set transform:none and cancel the cards' hover lift).

## Background doodles (2026-11-19)
- app.js bgDoodles(): 7 of her doodles (scripts/doodles.js) placed in the side margins of #p05, #about, #close (not the pinned #p03), opacity .24 in var(--text), slight tilt, z-index -1 (behind content); shown from 900px; the croissant is her own drawing (assets/doodles/croissant.png = ink mask, filled with the ink colour via CSS mask, opacity .34 + larger since its lines are finer); aria-hidden.

## Fluid motion pass (2026-11-20)
- Notebook: leaf turns with sine.inOut, flat at rest (short hold per spread), lifts toward the reader (z 32) and bows (skewY -1.6) only around mid-turn; its shadow (.flip__cast--r/--l,
  z-index set in sync()) falls on the page beneath; scrub 1.1. Page-flip sound when a leaf crosses the spine (either way):
  assets/sounds/pageflip.mp3 if added, else synth "pageflip" (swoosh + paper crackle + landing slap, sound.js); only after the visitor has interacted (navigator.userActivation).
- Coffee cup: level glides (gsap.quickTo y, 0.8s), coffee leans with scroll speed (max 9deg) and settles with an elastic wobble;
  surface ripple = CSS .cup-progress__wave loop.
- Desk intro: objects arrive slightly turned, settle with back.out(1.15); pen writes with power1.inOut and rocks gently around its point.
- Lamp: chain pulled down, springs back, pendulum swing (elastic, 1.8s); turning on flickers the glow + cone before holding.
- Letter paper: fine even grain (high-frequency noise, low alpha), darker handled edges, clean cut edge, lifted bottom-right corner.

## Draggable objects (2026-11-20)
- app.js draggables(): .flip__book and .letter-wrap can be dragged anywhere (the shelves no longer: their books are dragged, see On My Shelf) (mouse/trackpad only, canDrag). CSS `translate` (separate from their transforms), z-index rises for the last one picked up, scale 1.015 while held. 6px threshold: a press without movement still clicks; the click that ends a drag is swallowed once. Nothing saved: refresh resets.

## REMOVED from the desk 2026-12-23 at her request: the Paris postcard, the gallery print and the folded cafe menu
Their desk entries, dialogs, app.js code and CSS are gone; Caveat is no longer loaded (Fraunces only). The files below are
kept, unused (scripts/postcards.js, scripts/gallery.js, styles/gallery.css, assets/gallery/, content.js `gallery`), so the
two sections below describe code that is NOT on the page. Don't bring any of it back unless she asks.

## Paris postcard (2026-12-15)
- The desk postcard is a draggable `kit` item with its own `desk` and `chaos` placements. It opens `#postcards`, a native dialog with a message, a fan of case-study postcards, and a detail side for each existing project.
- `scripts/postcards.js` is the single source for postcard copy, postmarks, asset paths, paper/ink styles, and fan placement. `scripts/content.js` keeps only the desk placement and the case-study deck content. `projectId` in the postcard data maps a card to its existing deck.
- Replace `TODO:` values in the postcard data as copy and assets are supplied. Asset paths use `assets/postcards/<id>/`: `title.png`, `headline.png`, `note.png` for transparent handwriting; `stamp.webp` for postage; and `artwork.webp` for a project visual. PNG, SVG, WebP, and AVIF are supported. Missing paths keep a plain text or neutral artwork fallback.
- Coop Atlantique’s chart gallery uses `public/trade-map/saintes/five-forces.png`, `positioning.png`, `trajectory.png`, and `bcg.png`. Its case-study URL remains a TODO and falls back to the existing in-page deck viewer; the ROA figure is explicitly marked for verification and is not shown as a result.
- Available `paperStyle` values are `plain-cream`, `yellowed`, `lined`, `deckled`, `coffee-ring`, `taped`, and `clipped-note`. Each card can also set its postmark, stamp shape/colour, ink, rotation, size, offset, and back layout.
- Postcard paper and ink styles live in `main.css`; Caveat remains the fallback handwriting font. The fan stays a horizontal swipe deck on mobile. Native dialog provides Esc-to-close and focus restoration; reduced-motion preferences disable postcard movement.

## Gallery print (2026-12-22; 2026-12-23: four paintings, one print)
- A small gilt-framed art print is a draggable `kit` item (`id: "artprint"`, `art: "coop"` = the painting it shows first, a key of content.js `gallery`), left of the notebook; own `chaos` spot (next to the lamp). It arrives in the desk intro. Same drag code as every object; a click (not a drag) opens the gallery.
- Gallery = `<dialog id="gallery">` (scripts/gallery.js, styles/gallery.css). Its frame zooms off the desk (FLIP with GSAP: measured from the print's on-screen centre, width and tilt) to full screen; ×, Esc, or a click on the wall zooms back. The desk print is never moved: its `--dx/--dy/--r` stay as they were; it only gets `.is-lent` (hidden) while the dialog is open.
- One print, four paintings (her choice: the Paris-postcard set), walked in `gallery` order with ← → (buttons, arrow keys, swipe on touch): Coop Atlantique, Comintelli, Dior, Eco-Packaging. Kicker "Case study · n of 4"; a visually-hidden live region announces each. On close, the desk print shows the painting last looked at (`data-art` on the button) and reopens there. Shared words in content.js `galleryUi`.
- Paintings = 3 transparent SVG layers each in assets/gallery/<id>/back|middle|front.svg, all original artwork "in the Renaissance manner": coop = a loggia over the Charente near Saintes (Roman arch, basket of local produce, sealed letter, painted fly); comintelli = a galleon leaving harbour for the West from a cartographer's window (globe, chart, dividers, quill); dior = three garden paths meeting at one domed pavilion, from a marble terrace (roses, hand mirror); eco-packaging = still life with a kraft-paper parcel tied with twine between a terracotta jar and a new glazed vessel (MAYA). Each file is 928x1160 = the 800x1000 picture + 8% bleed on every side, because layers move. `depth` per layer in content.js. Mouse = small shift against the pointer; scroll (the dialog's own scroller, `data-lenis-prevent`) = "step inside" (near layers grow and sink faster). Canvas grain, varnish and vignette are a static CSS overlay (`.gilt__canvas::after`).
- Label text = her case-study copy only (content.js `gallery.<id>.label`): no Coop ROA or 10% claims, no Dior "projected 15% lift", no "19-slide" line (removed at her request). Coop's link reads "Explore the niche advantage" (her wording); the others "Open the case study". "Open the case study" opens the real deck on top of the gallery; closing the deck returns to the gallery.
- Lenis restarts only when no dialog is open (`anyDialogOpen()` in app.js; the deck viewer uses it).
- Reduced motion: no zoom, no parallax, no hint. Phones: painting on top, label below; scrolling through the label is the parallax.
- To add another painting: add a `gallery` entry (its place in the object = its place in the walk) + its layer files. No new desk object needed.

## Redesign pass (2026-12-23, her list "make these changes")
- Case Studies = recipe box (scripts/recipe-box.js, CSS "PASS 05" in main.css). Manila file folder (her pick; tokens
  --manila* on .cases); divider tabs = one per `work` value in content.js projects (All + each type, built from the data,
  one row: if they don't fit, recipe-box.js adds .is-tight (counts hidden), then .is-tighter (narrower tabs), and only then
  does the row scroll); card edges inside (client + kind, which wrap to a second line, never cut with "..."), a vertical tablist (↑ ↓ Home End); the chosen card lifts and is read beside the box
  (below on phones; a tap scrolls to it). One template for every card: question, role, What I did (audited/found/recommended,
  labels casesUi.steps or the project's stepLabels), result (VERIFIED only), frameworks (ALL of them, one per line: her
  lists, 2026-12-24: Comintelli 9, FIA WEC 6), the button (cta) + Copy link.
  Line breaks (2026-12-24, her rules): `question` and `role` may be a LIST of lines (content.js), each its own block;
  her questions break after the colon (Comintelli: after its first sentence), Coop's role is her five lines. A line
  too long for the card still wraps, evenly (FIA WEC's "which partner should sell WEC’s merchandise worldwide?" always
  does: ~650px at question size). Question size follows the card's width (clamp(20px, 5.15cqi, 24px); .case-card is a
  size container), so her lines fit from ~1106px up. Hyphenated words/ranges never split (recipe-box.js tidy():
  e-shop, Sweden–US, 18–20%; SOC 2 / ISO 27001 keep their numbers); text-wrap pretty in the rows, balance on the
  result, kicker and button. Side headings: a column as wide as the longest one (subgrid, so every row's text starts
  together), 18-28px gap; ≤1180px (card half-width) and phones: the heading above its text.
  Comintelli's "Looked at" step still names Value chain (from her deck), which her new framework list doesn't.
  Roles in her words: Comintelli "Business Strategy Consultant", Dior "Omnichannel Analyst"; from her CV (2026-12-24, her yes): AI
  Brand Perception "Cuvée Noire’s brand audit and AI search visibility.", FIA WEC "Marketing and digital strategy: the
  audience segments, the e-shop launch plan and app sign-ups."
  A missing field is hidden (dev console lists them on localhost), never a placeholder. Adding a case = one block in
  content.js `projects`. Links: #case/<slug> (slug, else id). GitHub Pages has
  no rewrites, so hash links, not /case/coop. On load the jump is redone after each ScrollTrigger refresh (lenis.resize()
  first) until the visitor scrolls. Auto-built decks (a case without `slides`; none since ohmyATS/Keka left) skip score "TODO" and the "pending" impact line:
  the last slide shows `result` only if set.
- X-Ray cards removed: scripts/xray-cards.js, scripts/xray-layers.js and scripts/case-studies/ are no longer imported
  (left on disk, untracked); their CSS, the p05 Notebook/Tidy switch, the drifting blobs and the glass tokens are gone.
  (setSharedMode/data-mode removed 2026-12-24; <html data-read> = Quick read / Deep dive now.)
- Story So Far: pinned ~1 screen, scrub 0.8. Text on the rules: --rl (rule spacing, 7cqi phones / 6cqi desktop), every
  line-height and gap is whole rules, and `top: calc(n*rl/2 - --k * font-size)` drops each baseline onto its rule
  (--k .36 measured for Fraunces; baselines within 1px). Logo tile 4 rules on desktop; phones = a short header (logo left,
  company + dates beside it, a whole number of rules tall).
- Heading marks (2026-12-23): ✦ Story So Far twinkles (shape = the star in her logo), ⌘ Case Studies draws itself
  as one pen line, Off the Menu's face goes -_- → ^_^ (each dash splits, the halves swing up into a caret). Inline SVGs
  in index.html, still state in their attributes; loops = app.js liveMarks() (GSAP tweening SVG attributes; CSS
  keyframes froze in Safari until hovered), running only near the screen; reduced motion keeps them still.
- Off the Menu: heading face "^_^" (was ☺︎). Ticker removed (content.js `marquee` kept, unused). Two metal wall shelves
  (2026-12-24, after her photo of a pair of U-shaped wall shelves): "Read & loved" and "Up next", side by side
  (stacked on phones), each a back plate with two screw holes, side walls round at the top front corner, a floor with
  a lip and a soft wall shadow (main.css .rack, all CSS). Colour (her pick, 2026-12-24): caramel #D4A373 (the site's
  accent; her swatch was a screenshot of it, which reads #CBA073 raw because of the Mac display profile) in BOTH
  themes, every shade from that hue; dark theme only deepens the shadows. (Earlier the same day: red, then taupe
  #7D6A5A / #9A8675.) --rack-* in .shelves. LEATHER (2026-12-24, her ask: same colour, more premium), shared with the
  case-file box: --leather-grain (fine pebble) + --leather-mottle (soft tone), two small SVG noise tiles in :root;
  soft sheen; cream saddle stitching (--stitch) along the plate's top and sides and the floor's front edge; darker
  painted edges (--leather-edge) on the lip and walls; brass studs instead of the screw holes. Label above each shelf,
  NO book count (removed 2026-12-24 at her request; the aria-live move messages stay).
  Books DRAG (bookshelf.js): mouse/pen press + 6px, touch press-and-hold 320ms (a quicker swipe still scrolls); a lifted
  copy follows, the book's gap moves to where it would land (neighbours slide, FLIP), drop far from both shelves = back
  home; the click after a drag is swallowed. Keyboard/one-tap way: "Move to …" in the open book's view (the book is
  moved behind the view and the close flight goes to its new place). aria-live messages. Not saved: refresh resets.
  Both shelves share one scale (fit(), up to 1.2×, eased after a move), so no shelf ever scrolls sideways. Covers load only when a book is opened (content.js coverRatio gives each book its shape first).
- Shelf spines = her own photos where she sent one (2026-12-23): assets/spines/<slug>.jpg, straightened from her
  pictures and cropped to the spine only (list: content.js `spinePhotos`); spineColor = the photo's colour.
  Spine WIDTH comes from her page counts (content.js `pages`, her numbers; Da Vinci Code 590, AGGTM 424):
  bookshelf.js spineWidth() = round(pages × 0.085) px, kept 22–56. Each photo file is exactly that width × (250 × height),
  but the spine art inside keeps its own printed proportions (text never stretched: she asked for this): the spine's
  background is extended at the sides for thicker books, or at top and bottom when the book is thinner than its art
  (Buyology). Re-make a file if pages/height change. EXCEPTIONS (`thickness`, content.js, wins over pages):
  As Good as Dead 30 and It Ends with Us 27: only the sharp part of her photo, no added sides (she asked: the widened
  sides looked blurry). How Brands Grow 21: her copy is 16 x 2 x 24 cm (she gave it), so 2/24 of its 250px; the photo
  is trimmed at the rounded hinges to those proportions (OXFORD at the foot, bird at the top, nothing added), and its
  cover shows at 16:24 (coverRatio 0.667; the cover file's red side margins are what's trimmed).
  Spine files are 900px tall (sharp on retina at the 1.2× shelf), resampled from 2× and lightly sharpened; One Indian
  Girl's spine is DRAWN, not a photo (her photo was motion-blurred): her copy's layout, lettering after a clear photo
  she sent of the same edition (a shop's product photo, watermarked, spine only ~45px wide, so not used directly):
  Avenir Next Bold / Avenir Light, letters never stretched, Rupa mark, red skyline (drawn with a one-off script, not kept in the repo).
  Buyology's spine was RE-MADE straight (2026-12-24, she said it looked bent/folded): her photo turned upright by the
  spine's own edges (the lettering is then vertical), cut inside the hinge (the old cut kept a strip of the front
  cover's edge + the hinge line: the "fold"), a gentle sideways remap so the lettering is centred (the round spine
  squeezes its far side in the photo), the light evened out (each pixel ÷ the yellow's own local brightness), the
  crumpled top of the jacket left off, the ends one even yellow. Per-book spineV (like coverV) so only it reloads.
- Marketing Management is HER copy now: the 17th edition, Pearson India, 5 authors (Kotler, Keller, Chernev, Sheth,
  Shainesh); spine = her flat spine image, cover = her front image (coverV "20261223": a per-book cover version, so only
  that cover is fetched again). 672 pages per the Flipkart listing (ISBN 9789367138199); her 608 was the 16th edition.
- Page tops (.book__top): a thin 2D sliver (1.6% of the shelf height) sitting on the spine, a touch narrower at the
  back, darker at the back and lit at the front, faintest page grain, per-book paper tint (--paper, from the slug),
  slightly dimmer in the dark theme. NO outlines anywhere: she disliked the earlier flared strip with cover-coloured
  edges ("lines drawn to connect the edges") and before that bold stripes ("AI-made"). Spines likewise have no inset
  rings or drawn bands: only soft round-spine light, darker at both edges, and a soft shadow.
  Spines under 26px get .spine--narrow (one-line title); drawn titles that still don't fit shrink a little (--ts, ≥ 72%).
  The drawn spine stays underneath and shows if a photo fails. Books stand centred between the walls, up to 1.2×
  (phones ~0.9×: each shelf fits the screen width).
  Still drawn: The Fault in Our Stars (no photo), Life Is What You Make It (title cut off in her photo), The Mountain Is
  You (photo too small and angled), The Art of Enduring (photo to come). Her Da Vinci Code is the Corgi paperback
  (from her shelf photo; the first image she sent was a watermarked stock photo, not used).
- Contact: the email large with a Copy button, then Download CV (download attribute) + LinkedIn/GitHub; form second;
  no ▸ on "Send it my way". The old email menu (#emailPop) is gone.
- Floating: the cup (+ its Refill? button) and, again, the music mini player (see top; one round button on phones).
- Case cards (2026-12-24): five cases, in her order (= their order in content.js `projects`): Comintelli, AI Brand
  Perception, FIA WEC, Dior, Coop Atlantique. ohmyATS and
  Keka were removed at her request (they're her jobs, already in The Story So Far, with no deck); Samsung and
  Eco-Packaging (id maya) too, the same day ("ill add smth else"): their deck images stay in assets/decks/samsung and
  assets/decks/maya, not loaded. FIA WEC (global merchandising partner selection, Marketing): her UPDATED deck ("Copy
  of FIA WEC - GroupA-Team 3 - global merchandising partner.pdf", replaced the first one the same day), rendered with
  PyMuPDF to assets/decks/fia-wec/NN.jpg 1600x900; every line on its card is from the slides; button (her words):
  "Take the merch beyond the track". Not in the deck, so not shown: a school tag (role: from her CV). Its forecasts disagree
  between slides (2029 net €3.27M on slides 2/15 vs €2.84M on slide 10; online share 33% vs 24%), so the card quotes
  none. Decks replaced 2026-12-25 (her files): Coop Atlantique, redesigned ("Coop Atlantique Strategy (1).pdf", 19
  slides; every card line still matches it except "an SEO/SEM keyword strategy", which is from her CV), and FIA WEC
  (new cover, other slides unchanged). Their slide URLs carry ?v=20261225: change it when the images are replaced.
  AI Brand Perception (id ai-brand-perception, link #case/ai-brand-perception, Marketing): her UPDATED deck
  "espresso yourself (4).pdf" (14 slides; replaced (3) the same day) rendered the same way to
  assets/decks/ai-brand-perception/; her TITLE everywhere (box, card, deck viewer), not the deck's own name; button
  (her words) "Spot the perception gap"; frameworks her six; kicker = slide 3's title "Paris Coffee Market"; question =
  her cover line ("Six brands, six identities:" / "does AI really know your café?"); every other line is from the slides. Not in the deck, so not shown:
  a school tag (role: from her CV). Slide 11 calls Kitsuné's idea "brand stretching", which her framework list leaves out.
  The box's front has NO label (2026-12-24: first its number went, then "Case files" and its brass holder, at
  her request; the section heading already says Case Studies). The divider tabs keep their counts.
  The box is caramel leather like the shelves (was manila; --file-* in .cases): grain on the box, tabs and front,
  stitching round the front panel (no label); the chosen divider tab stays paper. Each card's button has its own words (content.js projects[].cta;
  else casesUi.open "Open the deck"), and NO slide count (she asked: only the CTA under each case). Cards with a real
  deck show its cover slide (slides[0]) under the question, like a printout; a click opens the deck (tabindex -1,
  aria-hidden; the button is the accessible way, and focus returns to it).

## Stack
- Plain HTML + CSS + ES modules. No build step, no framework.
- Vendored libraries in `vendor/` (no CDN): GSAP 3.13 + ScrollTrigger, Lenis 1.1.13. (Three.js removed
  with the globe.)
- Hosting (2026-12-24): repo `harshithaay/harshithay.github.io` (she renamed her GitHub account harshithayeduvaka →
  harshithaay and the repo). A push to `main` deploys BOTH: Vercel, https://harshithay.vercel.app/ (the address on her
  CV), and GitHub Pages, https://harshithaay.github.io/harshithay.github.io/. Her links: linkedin.com/in/harshithaay,
  github.com/harshithaay. CV = resume.pdf (meta.resume has a ?v=: change it when the file is replaced).

## Run locally
```
cd ~/Desktop/harshitha-yeduvaka.github.io
python3 serve.py               # then open http://localhost:8000 (no-cache dev server)
```
A server is required: ES modules don't load from `file://`.
Cache busting: index.html, app.js imports and ASSET_V (desk images + signature) carry `?v=YYYYMMDDx`. Bump all
after editing CSS/JS so browsers fetch fresh files.

## Files
```
index.html          markup skeleton for every pass (sections are filled by JS)
styles/main.css     all styles; design tokens live in :root at the top
scripts/content.js  ALL editable content (desk objects, jobs, projects, skills, links)
scripts/app.js      animation orchestration + section rendering + ohmyATS demo
scripts/sound.js    Web Audio synth: desk click sounds (lo-fi loop no longer used)
scripts/music.js    playlist: pop-out now-playing card, swipeable covers, Spotify embed (headphones get .is-playing)
scripts/recipe-box.js  Case Studies: index cards in a recipe box, divider tabs, #case/<slug> links
assets/             images are AVIF (small, transparent): her photo (instax print) + desk objects (assets/objects/; notebook
                    and camera are transparent PNG cut-outs)
vendor/             third-party libs, never edit
resume.pdf          downloadable CV (linked from meta.resume)
```

## Conventions
- **Content changes go in `scripts/content.js` only.** Components read from it.
- Never invent facts. Missing content = `[TODO: ...]` placeholder.
- Every animation must have a `prefers-reduced-motion` path (`reduced` flag in app.js,
  `@media (prefers-reduced-motion: reduce)` in CSS) that shows the final static state.
- Each pass in app.js is wrapped in try/catch at init, so one failure can't blank the page.
- Mobile breakpoint: 860px (`isMobile` in JS, `@media (max-width: 860px)` in CSS).
  Desk objects drag anywhere on the page (desktop); dragging near the window edge auto-scrolls.
  Phones show the same layouts as the laptop, scaled down (the desk scene, letter, split Featured Work). Only dragging is laptop-only (`canDrag` = mouse/trackpad), so touch scrolling works.
- Targeted edits over rewrites. Commit after each phase.

## Design tokens ("Coffee")
| Token        | Value     | Use                                   |
|--------------|-----------|---------------------------------------|
| `--espresso` | `#5A3825` | primary ink, headings, links          |
| `--cream`    | `#F6EFE6` | page background                       |
| `--roast`    | `#2B1D16` | body text, dark panels                |
| `--caramel`  | `#A8692E` | metrics, highlights, focus ring       |
| `--latte`    | `#DCC9B4` | rules, borders, muted fills           |
| `--cherry`   | `#B4432F` | used sparingly: "missing"             |

Type: **Fraunces everywhere** (headings, body, labels; her choice). Title + tagline on the notebook are HER handwriting from her clean scan (assets/hand-title.png, hand-tagline-1/2.png; kit.ink.hand in content.js, per-line `tilt` straightens them; ink kept as written). If `hand` is removed they fall back to Fraunces text. Martian Mono removed. (Formerly: Fraunces display, Inter Tight body, Martian Mono
(labels, uppercase, 0.08em tracking), **her own handwriting** for the name (assets/signature.png, transparent, ink #3A2618; Allura font no longer used for it).
Fluid scale `--fs-11` → `--fs-hero`.
Spacing: `--gutter`, `--rail-w`, `--pass-pad` (all clamp-based). Easing: `--ease-parse`.

## Phase plan (approve each with "next"; commit at the end of each)
- **Phase 0, Plan** ✅ Stack stays plain HTML/CSS/ES modules (already built; Astro adds a
  build step for no gain on a one-page site on GitHub Pages).
- **Phase 1, Baseline** ✅ commit the existing build; add `.gitignore` entries; fix the
  relative `canonical` (needs the absolute `https://harshithayeduvaka.github.io/` URL).
- **Phase 2, Missing sections** ✅ About pass with photo (`assets/`), SKEMA as an
  `type: "education"` timeline panel, `mine`/`link` fields on projects, FormSubmit form
  (`meta.formEndpoint`; needs one-time activation from the inbox). Original notes:
  - About + photo: a short bio block in Pass 02 or the hero. Needs her photo (`[TODO]`).
  - Education: SKEMA MSc in the Pass 03 timeline. Dates and details come from resume.pdf.
  - Project links/images: optional `link`/`image` fields in `projects`, hidden when empty.
  - Contact form: Formspree in the Close section. Needs her form ID (`[TODO]`).
- **Phase 3, Polish**: dark mode (tokens swap under `prefers-color-scheme` + toggle),
  responsive QA at 375/768/1280, hover/focus audit, reduced-motion audit.
- **Phase 4, Quality**: OG image (1200×630), favicon (SVG + PNG), sitemap.xml, robots.txt,
  WCAG AA contrast check of every token pair, Lighthouse 90+.
- **Phase 5, Deploy**: GitHub Pages from `main`, custom domain via CNAME (optional).

## Known gaps
Open TODOs: `meta.portfolio` URL, more projects
and their links, FormSubmit activation, OG image, favicon, sitemap, absolute canonical URL.
Note: repo `harshithay.github.io` under user `harshithaay`: the names differ, so GitHub Pages serves it as a project
site (see Hosting). Her CV links the Vercel address.
Headless-Chrome testing: the window can't go below 500px wide; test phones via an iframe of fixed width.
Headless Chrome doesn't advance GSAP's ticker here: screenshot with --force-prefers-reduced-motion
to see the composed final state.

## Cookie consent + GA4 (2026-12-08)
- scripts/consent.js (classic script in <head>): GA4 G-ESRMM367XX via gtag.js (the GTM container GTM-K5LQKK34 is NOT on the page: one Google tag only). Consent Mode v2 defaults all "denied"; gtag.js only loads after Accept (CNIL: nothing reaches Google before consent). Google signals + ad personalisation off.
- Banner copy is hers ("Hi! Quick favour?" ... "Happy to help! 🍪" / "No thanks"). Her rules: both buttons the same size and style (never a tiny grey "no"), and keep the "Saying no is totally okay too" line.
- Choice in localStorage "hy-consent" ({v, t}), re-asked after ~6 months. Footer "Cookie settings" reopens it; No thanks clears _ga cookies. Empty TAG_ID = no banner, no tag.
- Testing note: headless Chrome's viewport is never narrower than 500px; a 390px screenshot is a crop, not the layout.
