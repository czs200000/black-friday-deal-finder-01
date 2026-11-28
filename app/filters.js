// Filtering, sorting and the "really a deal?" verdict for Deal Scout.
// The verdict is computed from the discount alone, so it can never disagree
// with the two prices shown on the card.

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savings(deal) {
  return deal.usual - deal.sale;
}

// Verdict tiers, by discount depth. The label is honest about small cuts:
// a 9% cut on a brand-new console is a routine sale, not a bargain.
export function verdict(deal) {
  const pct = discountPct(deal);
  if (pct >= 50) return { label: "New low", cls: "newlow" };
  if (pct >= 40) return { label: "Strong price", cls: "strong" };
  if (pct >= 25) return { label: "Good deal", cls: "good" };
  if (pct >= 15) return { label: "Modest cut", cls: "modest" };
  return { label: "Routine sale", cls: "routine" };
}

export function storeLink(deal, storeSearch) {
  return storeSearch[deal.store] + encodeURIComponent(deal.q);
}

export function applyFilters(deals, state) {
  const q = state.q.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.cat !== "all" && d.cat !== state.cat) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (discountPct(d) < state.minPct) return false;
    if (q && !(d.name + " " + d.store).toLowerCase().includes(q)) return false;
    return true;
  });
  const by = state.sort;
  if (by === "discount") out = out.slice().sort((a, b) => discountPct(b) - discountPct(a) || savings(b) - savings(a));
  else if (by === "price-asc") out = out.slice().sort((a, b) => a.sale - b.sale);
  else if (by === "price-desc") out = out.slice().sort((a, b) => b.sale - a.sale);
  else if (by === "savings") out = out.slice().sort((a, b) => savings(b) - savings(a));
  return out;
}

export function topPicks(deals, n) {
  return deals
    .slice()
    .sort((a, b) => discountPct(b) - discountPct(a) || savings(b) - savings(a))
    .slice(0, n);
}
