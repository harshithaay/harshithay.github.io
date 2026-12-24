// bookshelf.js — "On My Shelf": her books on two red metal wall shelves, "Read & loved" and "Up next".
// Click (or Enter / Space) a spine: the book tips forward from its top, its neighbours
// lean into the gap, it slides out toward you and turns so the front cover faces you.
// Close (×, Esc, click outside): the same motion in reverse, neighbours settle upright.
// Drag a book (mouse: press and move; touch: press and hold) to another place on its shelf or onto the
// other shelf. The open book's view has the same move as a button ("Move to Up next"), for keyboards.
// Nothing is saved: a refresh puts every book back.
// Book data: content.js `books`. Covers: assets/covers/<slug>.jpg, loaded only when a book is opened.
// Spines: her own photo (assets/spines/<slug>.jpg, `spine` in content.js) where there is one, else drawn
// (spine colour + title + author). A photo spine keeps the drawn one underneath, shown if the photo fails.

// ---------- tunables (degrees / seconds) ----------------------------------------
const TIP = -16;               // book tips toward you, pivoting on its bottom front edge (rotateX)
const LEAN = 4;                // direct neighbours lean into the gap (rotateZ)
const LEAN_FAR = 1;            // books two places away
const TIP_DUR = 0.24;          // a) tip forward
const SLIDE_AT = 0.2, SLIDE_DUR = 0.6;   // c) slide out toward the viewer (+ scale up)
const TURN_AT = 0.36, TURN_DUR = 0.5;    // c) turn 90° so the cover faces you
const CAPTION_AT = 0.6;        // d) title + author fade in
const EASE_SLIDE = "power3.inOut";
const EASE_TURN = "power2.inOut";
const EASE_SETTLE = "back.out(3)";       // neighbours settle with a small overshoot
const CLOSE_SPEED = 1.15;      // closing plays the same timeline backwards, a little faster
const LONG_PRESS = 320;        // ms a finger rests on a book before it lifts (a quicker swipe scrolls the page)
const SHIFT = 0.3;             // books sliding aside while one is dragged

// Spine width (px at desktop scale) from the page count: a thicker book, a wider spine. Linear, kept
// between 22 px (still readable) and 56 px; the whole shelf then scales with --fit.
export const spineWidth = (pages = 300) => Math.min(56, Math.max(22, Math.round(pages * 0.085)));
const widthOf = (b) => b.thickness || spineWidth(b.pages);   // a book's own `thickness` (content.js) wins
const NARROW = 26;             // spines thinner than this get one-line, slightly smaller text (.spine--narrow)
// each shelf, as a share of the shelf height (--shelf-h, 250px): the side wall's inner face and the air
// between it and the books, at each end (main.css .rack uses the same numbers)
const SHELF_H = 250, WALL = 0.065, AIR = 0.03;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const SHELVES = [{ id: "read", label: "Read & loved", aria: "read" }, { id: "tbr", label: "Up next", aria: "to be read" }];
const SHELF = Object.fromEntries(SHELVES.map((s) => [s.id, s]));
const otherOf = (id) => (id === "read" ? "tbr" : "read");

export function initBookshelf({ root, books, gsap, reduced, getLenis = () => null }) {
  const byId = new Map(books.map((b) => [b.slug, b]));
  const html = document.documentElement;

  // ---------- shelves ----------
  const spineHTML = (b, photo = !!b.spine) => (photo ? `<img class="spine__img" src="${esc(b.spine)}" alt="" loading="lazy" decoding="async" draggable="false" />` : "")
    + `<span class="spine__title">${esc(b.spineTitle || b.title)}</span><span class="spine__author">${esc(b.spineAuthor || b.author)}</span>`;
  const spineClass = (b, photo = !!b.spine) => `spine${photo ? " spine--photo" : ""}${widthOf(b) < NARROW ? " spine--narrow" : ""}`;
  // a spine photo that fails to load: drop it, the drawn spine underneath shows instead
  const dropBrokenSpine = (e) => {
    const im = e.target;
    if (!im.classList?.contains("spine__img")) return;
    const sp = im.parentElement;
    sp.classList.remove("spine--photo");
    im.remove();
    if (root.contains(sp)) fitSpineText([sp]);
  };
  // paper isn't one colour: each book gets one of a few real page tints (picked from its slug, so it never changes)
  const PAPERS = ["#efe7d6", "#f2ece0", "#ebe2cd", "#f4f0e6", "#e9dfc8"];
  const paperOf = (slug) => PAPERS[[...slug].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % PAPERS.length];
  const slotHTML = (b, s) => `
          <div class="book-slot" style="--w:${widthOf(b)};--h:${b.height};--spine:${b.spineColor};--ink:${b.textColor};--paper:${paperOf(b.slug)}">
            <button type="button" class="book" data-slug="${b.slug}" aria-haspopup="dialog"
              aria-label="${esc(b.title)} by ${esc(b.author)}, ${s.aria}">
              <span class="book__body" aria-hidden="true">
                <span class="book__top"></span>
                <span class="book__spine ${spineClass(b)}">${spineHTML(b)}</span>
              </span>
            </button>
          </div>`;
  // two wall shelves like hers: a back plate with two screw holes, a side wall at each end, a floor with a lip
  root.innerHTML = SHELVES.map((s) => {
    const list = books.filter((b) => b.shelf === s.id);
    return `
    <div class="rack" role="group" aria-labelledby="shelf-${s.id}">
      <h3 class="rack__label mono" id="shelf-${s.id}">${s.label}</h3>
      <div class="rack__unit">
        <span class="rack__plate" aria-hidden="true"><i></i><i></i></span>
        <span class="rack__floor" aria-hidden="true"></span>
        <span class="rack__wall rack__wall--l" aria-hidden="true"></span>
        <span class="rack__wall rack__wall--r" aria-hidden="true"></span>
        <div class="rack__books" data-shelf="${s.id}">${list.map((b) => slotHTML(b, s)).join("")}
        </div>
      </div>
    </div>`;
  }).join("") + `
    <p class="shelves__hint"><span class="shelves__hint-mouse">Drag a book to move it between the shelves.</span><span class="shelves__hint-touch">Press and hold a book to move it between the shelves.</span></p>
    <p class="visually-hidden" aria-live="polite" data-live></p>`;
  const racks = [...root.querySelectorAll(".rack")];
  const rowOf = (id) => root.querySelector(`.rack__books[data-shelf="${id}"]`);
  const live = root.querySelector("[data-live]");

  // ---------- the open view (one shared <dialog>: focus stays inside, Esc closes) ----------
  const dlg = document.createElement("dialog");
  dlg.className = "bookview";
  dlg.setAttribute("aria-labelledby", "bvTitle");
  dlg.innerHTML = `
    <div class="bookview__dim"></div>
    <div class="bookview__stage">
      <div class="bookview__fly"><div class="bookview__box">
        <span class="bookview__spine spine"></span>
        <span class="bookview__cover"><span class="bookview__ph"><b></b><i></i></span><img alt="" decoding="async" /></span>
      </div></div>
      <div class="bookview__cap">
        <p class="bookview__shelf mono"></p>
        <h3 id="bvTitle" class="bookview__title"></h3>
        <p class="bookview__author"></p>
        <button type="button" class="bookview__move"></button>
        <p class="visually-hidden" aria-live="polite" data-live></p>
      </div>
    </div>
    <button type="button" class="bookview__close" aria-label="Close" autofocus>×</button>`;
  document.body.appendChild(dlg);
  root.addEventListener("error", dropBrokenSpine, true);  // image errors don't bubble: listen while capturing
  dlg.addEventListener("error", dropBrokenSpine, true);

  // every book on its shelf, both shelves at one scale: when there's room the books stand a little larger
  // (up to GROW×, so the photographed spines stay readable); a shelf holding more than fits makes them all
  // a little smaller. After a move the change eases in (animate), so nothing jumps.
  const GROW = 1.2;
  const fitNow = () => parseFloat(root.style.getPropertyValue("--fit")) || 1;
  let fitTween = null;
  const fit = (animate = false) => {
    let k = matchMedia("(max-width: 860px)").matches ? 1 : GROW;
    racks.forEach((rack) => {
      const slots = rack.querySelectorAll(".book-slot");
      const sum = [...slots].reduce((a, el) => a + parseFloat(el.style.getPropertyValue("--w")), 0);
      const room = rack.querySelector(".rack__unit").clientWidth - 2 * Math.max(0, slots.length - 1);   // 2px gaps
      k = Math.min(k, room / (sum + 2 * (WALL + AIR) * SHELF_H));
    });
    k = +Math.max(0.6, k).toFixed(3);
    fitTween?.kill(); fitTween = null;
    if (animate && !reduced && Math.abs(k - fitNow()) > 0.004) {
      fitTween = gsap.to(root, { "--fit": k, duration: 0.3, ease: "power2.out", onComplete: () => fitSpineText() });
    } else if (k !== fitNow() || !root.style.getPropertyValue("--fit")) {
      root.style.setProperty("--fit", k);
      fitSpineText();
    }
  };
  // drawn spines: if a title + author still don't fit their spine (a thin book, a long title), the text
  // shrinks in small steps (--ts, down to 70%) until nothing is cut off. Photo spines carry their own text.
  function fitSpineText(list = root.querySelectorAll(".book__spine:not(.spine--photo)")) {
    list.forEach((sp) => {
      let ts = 1;
      sp.style.removeProperty("--ts");
      const over = () => sp.scrollHeight > sp.clientHeight + 0.5 || sp.scrollWidth > sp.clientWidth + 0.5;
      while (over() && ts > 0.72) { ts -= 0.04; sp.style.setProperty("--ts", ts.toFixed(2)); }
    });
  }
  fit();
  let seenW = 0;   // only a change of width matters (the shelves' own height follows --fit)
  new ResizeObserver(() => { if (root.clientWidth !== seenW) { seenW = root.clientWidth; fit(); } }).observe(root);
  document.fonts?.ready.then(() => fitSpineText());   // measure again with Fraunces itself
  const $ = (s) => dlg.querySelector(s);
  const dim = $(".bookview__dim"), fly = $(".bookview__fly"), box = $(".bookview__box");
  const vSpine = $(".bookview__spine"), cover = $(".bookview__cover"), img = $(".bookview__cover img");
  const cap = $(".bookview__cap"), moveBtn = $(".bookview__move"), dLive = $("[data-live]");

  // each cover's own proportions, so the pulled-out book is shaped like it and nothing is cropped.
  // Known up front from content.js (`ratio`), so no cover is downloaded until its book is opened.
  const stage = $(".bookview__stage");
  const ratioOf = (w, h) => Math.max(0.55, Math.min(0.85, w / h)); // within real book shapes
  const ratios = new Map(books.filter((b) => b.ratio).map((b) => [b.slug, ratioOf(b.ratio, 1)]));
  const shape = (b) => stage.style.setProperty("--cw", `calc(var(--ch) * ${ratios.get(b.slug) || 0.66})`);

  // cover: her file → Open Library (ISBN, else title + author search) → typographic cover
  let coverToken = 0;
  function loadCover(b) {
    const token = ++coverToken;
    cover.classList.remove("has-img");
    $(".bookview__ph b").textContent = b.title;
    $(".bookview__ph i").textContent = b.author;
    const tries = [b.cover];
    if (b.isbn) tries.push(`https://covers.openlibrary.org/b/isbn/${encodeURIComponent(b.isbn)}-L.jpg?default=false`);
    let k = 0, searched = !!b.isbn;
    const next = async () => {
      if (token !== coverToken) return;
      if (k < tries.length) { img.src = tries[k++]; return; }
      if (!searched) {
        searched = true;
        try {
          const q = `title=${encodeURIComponent(b.title)}&author=${encodeURIComponent(b.author)}&limit=1&fields=cover_i`;
          const j = await (await fetch(`https://openlibrary.org/search.json?${q}`)).json();
          const id = j.docs?.[0]?.cover_i;
          if (id && token === coverToken) { img.src = `https://covers.openlibrary.org/b/id/${id}-L.jpg`; return; }
        } catch {}
      }
      // nothing found: the typographic cover stays
    };
    img.onload = () => {
      if (token !== coverToken) return;
      if (!ratios.has(b.slug)) { ratios.set(b.slug, ratioOf(img.naturalWidth, img.naturalHeight)); shape(b); }
      cover.classList.add("has-img");
    };
    img.onerror = next;
    next();
  }

  // ---------- neighbours lean into the gap / settle back ----------
  function lean(slot, on) {
    const row = [...slot.parentElement.children], i = row.indexOf(slot);
    [[i - 1, LEAN, "100% 100%"], [i + 1, -LEAN, "0% 100%"], [i - 2, LEAN_FAR, "100% 100%"], [i + 2, -LEAN_FAR, "0% 100%"]]
      .forEach(([k, deg, origin]) => {
        const el = row[k];
        if (!el) return;
        gsap.killTweensOf(el, "rotation");   // only its lean: a book sliding aside keeps sliding
        if (on) gsap.to(el, { rotation: deg, transformOrigin: origin, duration: 0.45, delay: 0.1, ease: "power2.out" });
        else gsap.to(el, { rotation: 0, duration: 0.6, ease: EASE_SETTLE });
      });
  }

  // ---------- moving a book (drag, or the open view's button) ----------
  const say = (el, msg) => { el.textContent = ""; setTimeout(() => { el.textContent = msg; }, 60); };   // a fresh line, so it's read
  // (no book counts beside the shelf names: removed 2026-12-24 at her request)
  const setShelf = (slot, id) => {
    const btn = slot.querySelector(".book"), b = byId.get(btn.dataset.slug);
    b.shelf = id;
    btn.setAttribute("aria-label", `${b.title} by ${b.author}, ${SHELF[id].aria}`);
  };
  // put `slot` before `before` in `row` (null: at the end); the books around it slide over to their new places
  function place(slot, row, before) {
    const all = [...root.querySelectorAll(".book-slot")].filter((el) => el !== slot);
    const was = reduced ? null : all.map((el) => el.getBoundingClientRect().left);
    row.insertBefore(slot, before);
    if (!was) return;
    all.forEach((el) => { gsap.killTweensOf(el, "x"); gsap.set(el, { x: 0 }); });
    const dx = all.map((el, i) => was[i] - el.getBoundingClientRect().left);
    all.forEach((el, i) => { if (Math.abs(dx[i]) > 0.5) gsap.fromTo(el, { x: dx[i] }, { x: 0, duration: SHIFT, ease: "power2.out" }); });
  }

  // drag: the book lifts (a copy follows the pointer) and its place, a soft gap, moves to where it would land
  let drag = null;
  function rowAt(x, y) {   // the shelf under the pointer, or the nearest one close by; else none
    let best = null, gap = Infinity;
    racks.forEach((rack) => {
      const r = rack.getBoundingClientRect();
      const d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
      if (d < gap) { gap = d; best = rack; }
    });
    return gap <= 90 ? best.querySelector(".rack__books") : null;
  }
  function track() {
    const d = drag;
    gsap.set(d.ghost, { x: d.x - d.x0, y: d.y - d.y0 });
    let row = rowAt(d.x, d.y), before = null;
    if (!row) { row = d.home.row; before = d.home.next; }   // carried away from both shelves: its place goes home
    else {
      const left = row.getBoundingClientRect().left;
      for (const el of row.children) {
        if (el === d.slot) continue;
        if (d.x < left + el.offsetLeft + el.offsetWidth / 2) { before = el; break; }   // layout, not mid-slide, positions
      }
    }
    racks.forEach((r) => r.classList.toggle("is-target", r.contains(row)));
    if (d.slot.parentElement === row && d.slot.nextElementSibling === before) return;
    const crossed = d.slot.parentElement !== row;
    place(d.slot, row, before);
    if (crossed) fit(true);
  }
  function lift() {
    const d = drag;
    clearTimeout(d.timer);
    d.on = true;
    const r = d.slot.getBoundingClientRect();
    d.home = { row: d.slot.parentElement, next: d.slot.nextElementSibling, shelf: d.slot.parentElement.dataset.shelf };
    const g = d.ghost = document.createElement("div");
    g.className = "book-ghost";
    g.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;--fit:${fitNow()}`;
    const copy = d.slot.cloneNode(true);
    ["transform", "translate", "rotate"].forEach((p) => copy.style.removeProperty(p));
    copy.inert = true;
    g.appendChild(copy);
    document.body.appendChild(g);
    d.slot.classList.add("is-placeholder");
    root.classList.add("is-sorting");
    html.classList.add("is-dragging-book");
    getSelection()?.removeAllRanges();
    if (!reduced) gsap.to(g, { scale: 1.05, rotation: -3, duration: 0.18, ease: "power2.out" });
    if (d.type === "touch") navigator.vibrate?.(8);
    d.raf = requestAnimationFrame(edgeScroll);
    track();
  }
  // held near the top or bottom of the screen: the page scrolls (a finger holding a book can't scroll it)
  function edgeScroll() {
    const d = drag;
    if (!d?.on) return;
    const e = 64, v = d.y < e ? -(e - d.y) / 3 : d.y > innerHeight - e ? (d.y - innerHeight + e) / 3 : 0;
    if (v) {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(scrollY + v, { immediate: true, force: true }); else scrollBy(0, v);
      track();
    }
    d.raf = requestAnimationFrame(edgeScroll);
  }
  function drop(e) {
    const d = drag;
    if (!d || (e && e.pointerId !== d.id)) return;
    clearTimeout(d.timer);
    drag = null;
    if (!d.on) return;                                  // a click or a tap: the book opens as usual
    cancelAnimationFrame(d.raf);
    // the click that ends a drag lands on a book: swallow that one only
    const eat = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
    addEventListener("click", eat, { capture: true, once: true });
    setTimeout(() => removeEventListener("click", eat, true), d.type === "mouse" ? 0 : 400);   // a touch click comes later
    const { slot, ghost } = d, row = slot.parentElement, to = row.dataset.shelf;
    const b = byId.get(slot.querySelector(".book").dataset.slug);
    racks.forEach((r) => r.classList.remove("is-target"));
    if (to !== d.home.shelf) { setShelf(slot, to); say(live, `${b.title} moved to ${SHELF[to].label}.`); }
    else if (row !== d.home.row || slot.nextElementSibling !== d.home.next) {
      say(live, `${b.title} moved to place ${[...row.children].indexOf(slot) + 1} of ${row.children.length} on ${SHELF[to].label}.`);
    }
    const settle = () => {
      ghost.remove();
      slot.classList.remove("is-placeholder");
      root.classList.remove("is-sorting");
    };
    html.classList.remove("is-dragging-book");
    gsap.killTweensOf(slot, "x"); gsap.set(slot, { x: 0 });
    if (reduced) { settle(); return; }
    const r = slot.getBoundingClientRect();
    gsap.to(ghost, {
      x: r.left - parseFloat(ghost.style.left), y: r.top - parseFloat(ghost.style.top), scale: 1, rotation: 0,
      duration: 0.26, ease: "power2.out", onComplete: settle,
    });
  }
  root.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest(".book");
    if (!btn || drag || cur || !e.isPrimary || e.button !== 0) return;
    drag = { slot: btn.parentElement, id: e.pointerId, type: e.pointerType, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, on: false };
    if (e.pointerType !== "mouse") drag.timer = setTimeout(lift, LONG_PRESS);
  });
  addEventListener("pointermove", (e) => {
    const d = drag;
    if (!d || e.pointerId !== d.id) return;
    d.x = e.clientX; d.y = e.clientY;
    if (d.on) { track(); return; }
    const moved = Math.hypot(d.x - d.x0, d.y - d.y0);
    if (d.type === "mouse") { if (moved >= 6) lift(); }        // below 6px it's still a click
    else if (moved > 10) { clearTimeout(d.timer); drag = null; } // a swipe before the hold: the page scrolls
  });
  addEventListener("pointerup", drop);
  addEventListener("pointercancel", drop);
  addEventListener("scroll", () => { if (drag?.on) track(); }, { passive: true });
  root.addEventListener("touchmove", (e) => { if (drag?.on) e.preventDefault(); }, { passive: false }); // the page stays put under a held book
  root.addEventListener("contextmenu", (e) => { if (drag && drag.type !== "mouse") e.preventDefault(); }); // no long-press menu
  root.addEventListener("dragstart", (e) => e.preventDefault());

  // ---------- open / close ----------
  let cur = null, tl = null, busy = false;

  // the flight from a spine at rect `r` to the middle of the screen, as one timeline (played forward to open,
  // backward to close)
  function flight(r) {
    const { btn, slot, fs } = cur;
    gsap.set([fly, box], { clearProps: "transform" });
    const f = fly.getBoundingClientRect();                // final (centred) position
    const s = r.height / f.height;                        // start scale: cover height = spine height
    fly.style.setProperty("--t", r.width / s + "px");     // spine depth so it matches on screen
    vSpine.style.fontSize = fs / s + "px";
    gsap.set(dim, { opacity: 0 });
    gsap.set(cap, { opacity: 0, y: 10 });
    gsap.set(fly, { x: r.left + r.width / 2 - (f.left + f.width / 2), y: r.top + r.height / 2 - (f.top + f.height / 2), scale: s, opacity: 0 });
    gsap.set(box, { rotationY: 90, rotationX: TIP, z: -f.width / 2 });   // spine faces you, tipped like the shelf copy
    gsap.set(btn, { transformOrigin: "50% 100%" });
    lean(slot, true);

    const line = gsap.timeline({
      onComplete: () => { busy = false; },
      onReverseComplete: finishClose,
    })
      .to(btn, { rotationX: TIP, duration: TIP_DUR, ease: "power2.out" }, 0)       // a) finger hooks the top
      .to(dim, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0.1)
      .set(fly, { opacity: 1 }, SLIDE_AT).set(btn, { opacity: 0 }, SLIDE_AT)        // hand over to the flying copy
      .to(fly, { x: 0, y: 0, scale: 1, duration: SLIDE_DUR, ease: EASE_SLIDE }, SLIDE_AT) // c) slide out
      .to(box, { rotationX: 0, duration: 0.35, ease: "power2.out" }, SLIDE_AT + 0.02)
      .to(box, { rotationY: 0, z: 0, duration: TURN_DUR, ease: EASE_TURN }, TURN_AT)       // c) cover turns to you
      .to(cap, { opacity: 1, y: 0, duration: 0.3 }, CAPTION_AT)                            // d) caption
      .call(() => { if (line.reversed()) lean(slot, false); }, null, SLIDE_AT + 0.05);       // closing: neighbours settle
    return line;
  }

  function open(btn) {
    if (cur || busy) return;
    const b = byId.get(btn.dataset.slug);
    busy = true;
    const slot = btn.parentElement;
    dlg.style.setProperty("--spine", b.spineColor);
    dlg.style.setProperty("--ink", b.textColor);
    const shelfSpine = btn.querySelector(".book__spine");
    const photo = shelfSpine.classList.contains("spine--photo");   // false if her photo failed to load
    vSpine.className = `bookview__spine ${spineClass(b, photo)}`;
    vSpine.innerHTML = spineHTML(b, photo);
    vSpine.querySelector("img")?.removeAttribute("loading");   // already cached from the shelf: show it at once
    $(".bookview__shelf").textContent = SHELF[b.shelf].label;
    $(".bookview__title").textContent = b.title;
    $(".bookview__author").textContent = b.author;
    moveBtn.textContent = `Move to ${SHELF[otherOf(b.shelf)].label}`;
    shape(b);
    loadCover(b);

    const r = shelfSpine.getBoundingClientRect();         // measured upright, before tipping
    cur = { btn, slot, fs: parseFloat(getComputedStyle(shelfSpine.querySelector(".spine__title")).fontSize) };
    dlg.showModal();
    getLenis()?.stop();
    html.classList.add("book-open");

    if (reduced) {                                         // reduced motion: a simple fade
      gsap.set([fly, box], { clearProps: "transform" });
      gsap.set(fly, { opacity: 1 }); gsap.set(cap, { opacity: 1, y: 0 });
      gsap.fromTo([dim, fly, cap], { opacity: 0 }, { opacity: 1, duration: 0.2, onComplete: () => { busy = false; } });
      return;
    }
    tl = flight(r);
  }

  // the open book goes to the other shelf (the keyboard / one-pointer way to do what dragging does).
  // It's put at the end of that shelf at once, behind the view; closing then flies it back to its new place.
  function moveOpen() {
    if (!cur || busy) return;
    const { btn, slot } = cur, b = byId.get(btn.dataset.slug), to = otherOf(b.shelf);
    if (tl) { tl.kill(); tl = null; lean(slot, false); }  // its old neighbours stand up again
    place(slot, rowOf(to), null);
    setShelf(slot, to); fit();
    $(".bookview__shelf").textContent = SHELF[to].label;
    moveBtn.textContent = `Move to ${SHELF[otherOf(to)].label}`;
    say(dLive, `Moved to ${SHELF[to].label}.`);
    if (reduced) return;
    gsap.set(btn, { rotationX: 0, opacity: 1 });
    tl = flight(slot.getBoundingClientRect()).progress(1);   // already open, now starting from the new place
  }

  function close() {
    if (!cur || busy) return;
    busy = true;
    if (reduced) { gsap.to([dim, fly, cap], { opacity: 0, duration: 0.2, onComplete: finishClose }); return; }
    tl.timeScale(CLOSE_SPEED).reverse();
  }

  function finishClose() {
    if (!cur) return;
    const { btn, slot } = cur;
    cur = null; if (tl) tl.kill(); tl = null; busy = false;
    gsap.killTweensOf(btn);
    gsap.set(btn, { clearProps: "transform,opacity" });
    if (reduced) lean(slot, false);
    if (dlg.open) dlg.close();
    html.classList.remove("book-open");
    getLenis()?.start();
    btn.focus({ preventScroll: true });
  }

  root.addEventListener("click", (e) => {
    const btn = e.target.closest(".book");
    if (btn) { if (e.detail) btn.blur(); open(btn); }
  });
  moveBtn.addEventListener("click", moveOpen);
  $(".bookview__close").addEventListener("click", close);
  dim.addEventListener("click", close);
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); close(); });             // Esc
  dlg.addEventListener("close", () => {                  // closed some other way: snap everything back
    if (!cur) return;
    if (tl) tl.progress(0).kill();
    lean(cur.slot, false);
    finishClose();
  });
}
