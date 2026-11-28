// Wiring for Deal Scout: controls, hash state and rendering.
// The page state lives in the URL hash (e.g. #cat=tv&min=50) so a filtered
// view can be linked to, screenshotted and shared.

import { CATEGORIES, DEALS, CHECKED_DATE } from "./data.js";
import { applyFilters, topPicks } from "./filters.js";
import { renderDeals, renderTopPicks } from "./render.js";

const grid = document.getElementById("grid");
const count = document.getElementById("count");
const picks = document.getElementById("picks");
const searchBox = document.getElementById("search");
const catBar = document.getElementById("cats");
const storeSel = document.getElementById("store");
const minSel = document.getElementById("minpct");
const sortSel = document.getElementById("sort");

const state = { q: "", cat: "all", store: "all", minPct: 0, sort: "discount" };

function readHash() {
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.get("q")) state.q = h.get("q");
  if (h.get("cat")) state.cat = h.get("cat");
  if (h.get("store")) state.store = h.get("store");
  if (h.get("min")) state.minPct = Number(h.get("min")) || 0;
  if (h.get("sort")) state.sort = h.get("sort");
}

function writeHash() {
  const h = new URLSearchParams();
  if (state.q) h.set("q", state.q);
  if (state.cat !== "all") h.set("cat", state.cat);
  if (state.store !== "all") h.set("store", state.store);
  if (state.minPct) h.set("min", String(state.minPct));
  if (state.sort !== "discount") h.set("sort", state.sort);
  const s = h.toString();
  history.replaceState(null, "", s ? "#" + s : location.pathname);
}

function render() {
  const list = applyFilters(DEALS, state);
  grid.innerHTML = list.length
    ? renderDeals(list, CATEGORIES)
    : `<p class="empty">No deals match those filters. <button id="clear" type="button">Clear filters</button></p>`;
  count.textContent = `Showing ${list.length} of ${DEALS.length} deals · prices checked ${CHECKED_DATE}`;
  const clear = document.getElementById("clear");
  if (clear) clear.addEventListener("click", () => {
    Object.assign(state, { q: "", cat: "all", store: "all", minPct: 0, sort: "discount" });
    syncControls();
    writeHash();
    render();
  });
}

function syncControls() {
  searchBox.value = state.q;
  storeSel.value = state.store;
  minSel.value = String(state.minPct);
  sortSel.value = state.sort;
  catBar.querySelectorAll("button").forEach((b) => {
    b.classList.toggle("active", b.dataset.cat === state.cat);
  });
}

function buildCats() {
  const all = document.createElement("button");
  all.type = "button";
  all.textContent = "All";
  all.dataset.cat = "all";
  catBar.appendChild(all);
  for (const [key, label] of CATEGORIES) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.dataset.cat = key;
    catBar.appendChild(b);
  }
  catBar.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    state.cat = b.dataset.cat;
    syncControls();
    writeHash();
    render();
  });
}

function buildStores() {
  const stores = [...new Set(DEALS.map((d) => d.store))].sort();
  for (const s of stores) {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s;
    storeSel.appendChild(o);
  }
}

searchBox.addEventListener("input", () => {
  state.q = searchBox.value;
  writeHash();
  render();
});
storeSel.addEventListener("change", () => {
  state.store = storeSel.value;
  writeHash();
  render();
});
minSel.addEventListener("change", () => {
  state.minPct = Number(minSel.value);
  writeHash();
  render();
});
sortSel.addEventListener("change", () => {
  state.sort = sortSel.value;
  writeHash();
  render();
});

readHash();
buildCats();
buildStores();
syncControls();
picks.innerHTML = renderTopPicks(topPicks(DEALS, 3), CATEGORIES);
render();
