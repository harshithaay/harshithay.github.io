// recipe-box.js — Case Studies as index cards in a wooden recipe box.
//
//  • Divider tabs along the top of the box filter the cards by type of work (`work` in content.js).
//    They come from the data, so a new type gets its own tab and a new case just joins its tab.
//  • Inside the box the cards stand one behind another: only their top edges show, each with the
//    client and the kind of work. Choosing one lifts it and the full card is read beside the box
//    (below it on phones).
//  • The full card is one template for every case: question, my role, what I did (3 steps),
//    result, frameworks, open the deck. A missing field is left out, never filled with a placeholder.
//  • Every card has its own link, #case/<slug>. Opening the page on that link shows that card.
//
// Keyboard: the card edges are a vertical tab list (↑ ↓ Home End move between them).

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Card text, escaped, with nothing split badly at the end of a line (she asked, 2026-12-24): a hyphenated word or
// range (e-shop, Sweden–US, 18–20%) stays whole, and an abbreviation keeps its number (SOC 2, ISO 27001).
const tidy = (s) => esc(s)
  .replace(/[\p{L}\p{N}€$£%.’]+(?:[-–][\p{L}\p{N}€$£%.’]+)+/gu, (w) => `<span class="keep">${w}</span>`)
  .replace(/\b([A-Z]{2,}) (\d+)\b/g, "$1&nbsp;$2");
// a field given as a list of lines (content.js: her own line breaks) or as one string
const lines = (v) => (Array.isArray(v) ? v : [v]).map((l) => `<span class="case-card__line">${tidy(l)}</span>`).join(" ");
const PREFIX = "#case/";

export const caseSlug = (p) => p.slug || p.id;

export function initRecipeBox({ root, projects, ui, gsap, reduced, openDeck, scrollToEl, toast }) {
  const cases = projects.filter((p) => p.client);
  if (!root || !cases.length) return { show() { return false; } };
  const isDev = /^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/.test(location.hostname);
  if (isDev) cases.forEach((p) => {
    const missing = ["question", "role", "result", "work"].filter((k) => !p[k]);
    if (!p.frameworks || p.frameworks.length < 2) missing.push("frameworks (2–3)");
    if (missing.length) console.info(`[case:${caseSlug(p)}] not shown until added: ${missing.join(", ")}`);
  });

  const types = [...new Set(cases.map((p) => p.work).filter(Boolean))];
  const count = (t) => cases.filter((p) => !t || p.work === t).length;

  root.innerHTML = `
    <div class="recipe">
      <div class="recipe__file">
        <div class="recipe__tabs" role="group" aria-label="${esc(ui.filterLabel)}">
          ${["", ...types].map((t) => `
            <button type="button" class="recipe__tab" data-work="${esc(t)}" aria-pressed="${t ? "false" : "true"}">
              ${esc(t || ui.all)}<span class="recipe__n"><span class="visually-hidden">, </span>${count(t)}</span>
            </button>`).join("")}
        </div>
        <div class="recipe__box">
          <div class="recipe__cards" role="tablist" aria-orientation="vertical" aria-label="${esc(ui.listLabel)}">
            ${cases.map((p, i) => `
              <button type="button" class="recipe__edge" role="tab" id="case-tab-${esc(caseSlug(p))}" data-slug="${esc(caseSlug(p))}"
                data-work="${esc(p.work || "")}" aria-selected="false" aria-controls="caseCard" tabindex="-1" style="--i:${i}">
                <span class="recipe__client">${esc(p.client)}</span>
                <span class="recipe__kind">${esc(p.kind || p.tag || "")}</span>
              </button>`).join("")}
          </div>
          <div class="recipe__front" aria-hidden="true"></div>
        </div>
      </div>
      <article class="case-card" id="caseCard" role="tabpanel" tabindex="-1"></article>
    </div>`;

  const tabs = [...root.querySelectorAll(".recipe__tab")];
  // the divider tabs stay on one row: if they don't fit the box (narrow window, bigger font,
  // more types later), the counts go first, then the tabs get a little narrower; only if that
  // still isn't enough does the row scroll sideways
  const tabRow = root.querySelector(".recipe__tabs");
  const over = () => tabRow.scrollWidth > tabRow.clientWidth + 1;
  const fitTabs = () => {
    tabRow.classList.remove("is-tight", "is-tighter");
    if (over()) tabRow.classList.add("is-tight");
    if (over()) tabRow.classList.add("is-tighter");
  };
  if ("ResizeObserver" in window) new ResizeObserver(fitTabs).observe(tabRow);
  document.fonts?.ready.then(fitTabs);
  fitTabs();
  const edges = [...root.querySelectorAll(".recipe__edge")];
  const card = root.querySelector("#caseCard");
  const phone = matchMedia("(max-width: 860px)");
  let current = null;

  // ---------- the full card ----------
  function cardHTML(p) {
    const labels = p.stepLabels || ui.steps;
    const steps = [p.audited, p.found, p.recommended].map((text, i) => text ? `
      <li><span class="case-card__step">${esc(labels[i])}</span> ${tidy(text)}</li>` : "").join("");
    const row = (label, body, cls = "") => `<div class="case-card__row ${cls}"><dt>${esc(label)}</dt><dd>${body}</dd></div>`;
    // the deck's cover slide, clipped to the card like a printout: a click opens the deck
    // (a mouse shortcut: the button below does the same for keyboards and screen readers)
    const cover = p.slides && p.slides.length ? `
      <button type="button" class="case-card__cover" data-deck="${esc(p.id)}" tabindex="-1" aria-hidden="true">
        <img src="${esc(p.slides[0])}" alt="" width="1600" height="900" loading="lazy" decoding="async" draggable="false" />
      </button>` : "";
    // Quick read (root[data-read="quick"]) hides the "what I did" and frameworks rows
    return `
      <header class="case-card__head">
        <p class="case-card__kicker">${esc([p.tag, p.kind].filter(Boolean).join(" · "))}</p>
        <h3 class="case-card__title" id="caseTitle">${esc(p.client)}</h3>
        ${p.question ? `<p class="case-card__q">${lines(p.question)}</p>` : ""}
      </header>${cover}
      <dl class="case-card__rows">
        ${p.role ? row(ui.role, lines(p.role), "case-card__row--role") : ""}
        ${steps ? row(ui.did, `<ol class="case-card__steps">${steps}</ol>`, "case-card__row--did") : ""}
        ${p.result ? row(ui.result, `<span class="case-card__mark">${tidy(p.result)}</span>`, "case-card__row--result") : ""}
        ${p.frameworks && p.frameworks.length ? row(ui.frameworks, `<ul class="case-card__fw">${p.frameworks.map((f) => `<li>${tidy(f)}</li>`).join(" ")}</ul>`, "case-card__row--fw") : ""}
      </dl>
      <div class="case-card__actions">
        <button type="button" class="btn case-card__deck" data-deck="${esc(p.id)}" aria-haspopup="dialog">${esc(p.cta || ui.open)}</button>
        <button type="button" class="case-card__copy" data-copy>${esc(ui.copy)}</button>
      </div>`;
  }

  // ---------- choose a card ----------
  function select(slug, { focus = false, scroll = false, push = false, animate = true } = {}) {
    const p = cases.find((c) => caseSlug(c) === slug);
    if (!p) return false;
    const same = current === slug;
    current = slug;
    edges.forEach((e) => {
      const on = e.dataset.slug === slug;
      e.setAttribute("aria-selected", String(on));
      e.tabIndex = on ? 0 : -1;
    });
    const edge = edges.find((e) => e.dataset.slug === slug);
    if (focus) edge.focus({ preventScroll: true });
    if (!same) {
      card.innerHTML = cardHTML(p);
      card.setAttribute("aria-labelledby", edge.id);
      if (animate && !reduced) {
        gsap.fromTo(card, { opacity: 0, y: 18, rotation: -0.8 },
          { opacity: 1, y: 0, rotation: 0, duration: 0.45, ease: "power3.out", clearProps: "transform,opacity" });
      }
    }
    if (push) history.replaceState(null, "", PREFIX + slug); // the address bar is now this card's link
    if (scroll) scrollToEl(card);
    return true;
  }

  // ---------- divider tabs: filter by type of work ----------
  function filter(work, { keep = true } = {}) {
    tabs.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.work === work)));
    const shown = [];
    edges.forEach((e) => {
      const on = !work || e.dataset.work === work;
      if (on && e.hidden && !reduced) gsap.fromTo(e, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, delay: shown.length * 0.04, ease: "power2.out", clearProps: "transform,opacity" });
      e.hidden = !on;
      if (on) shown.push(e);
    });
    if (!keep || !shown.some((e) => e.dataset.slug === current)) select(shown[0].dataset.slug, { push: true });
  }
  tabs.forEach((t) => t.addEventListener("click", (e) => {
    if (e.detail) t.blur();
    filter(t.dataset.work);
  }));

  edges.forEach((e) => e.addEventListener("click", (ev) => {
    select(e.dataset.slug, { push: true, scroll: phone.matches && ev.detail > 0 });
  }));
  root.querySelector(".recipe__cards").addEventListener("keydown", (ev) => {
    const vis = edges.filter((e) => !e.hidden);
    const i = vis.findIndex((e) => e.dataset.slug === current);
    const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: vis.length - 1 }[ev.key];
    if (to === undefined) return;
    ev.preventDefault();
    select(vis[(to + vis.length) % vis.length].dataset.slug, { focus: true, push: true });
  });

  // ---------- the card's own buttons ----------
  card.addEventListener("click", async (ev) => {
    const deck = ev.target.closest("[data-deck]");
    // (from the cover, focus comes back to the card's button when the deck closes)
    if (deck) { openDeck(deck.dataset.deck, deck.matches(".case-card__cover") ? card.querySelector(".case-card__deck") : deck); return; }
    const copy = ev.target.closest("[data-copy]");
    if (copy) {
      const url = location.origin + location.pathname + PREFIX + current;
      let ok = false;
      try { await navigator.clipboard.writeText(url); ok = true; } catch {}
      history.replaceState(null, "", PREFIX + current); // either way, the address bar holds the link
      if (ok) { copy.textContent = ui.copied; setTimeout(() => { copy.textContent = ui.copy; }, 1800); }
      toast(ok ? ui.copied : ui.copyFail);
    }
  });

  // ---------- links: #case/<slug> ----------
  const fromHash = () => (location.hash.startsWith(PREFIX) ? decodeURIComponent(location.hash.slice(PREFIX.length)) : "");
  addEventListener("hashchange", () => {
    const slug = fromHash();
    if (!slug || slug === current) return;
    filter("", { keep: true });
    if (select(slug, { animate: false })) scrollToEl(root);
  });

  const start = fromHash();
  const opened = start && cases.some((c) => caseSlug(c) === start);
  select(opened ? start : caseSlug(cases[0]), { animate: false });

  return {
    linked: opened, // the page was opened on a card's link: app.js scrolls there once the page has laid out
    show(slug) { filter("", { keep: true }); return select(slug, { push: true }); },
  };
}
