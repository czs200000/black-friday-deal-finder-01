// Rendering for Deal Scout: builds the deal cards and the top-picks strip
// from the filtered list. All money is formatted the same way everywhere.

import { CHECKED_DATE, STORE_SEARCH } from "./data.js";
import { discountPct, savings, storeLink, verdict } from "./filters.js";

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function categoryLabel(cat, categories) {
  const found = categories.find((c) => c[0] === cat);
  return found ? found[1] : cat;
}

function cardHtml(deal, categories) {
  const pct = discountPct(deal);
  const v = verdict(deal);
  const url = storeLink(deal, STORE_SEARCH);
  const also = deal.also ? `<p class="also">${deal.also}</p>` : "";
  return `<article class="card" id="deal-${deal.id}" data-id="${deal.id}">
    <div class="card-top"><span class="store">${deal.store}</span><span class="cat">${categoryLabel(deal.cat, categories)}</span></div>
    <h3>${deal.name}</h3>
    <div class="prices"><span class="sale">${money(deal.sale)}</span><span class="usual">${money(deal.usual)}</span><span class="pct">-${pct}%</span></div>
    <p class="save">You save ${money(savings(deal))}</p>
    <p class="verdict ${v.cls}">${v.label}</p>
    <p class="note">${deal.note}</p>
    ${also}
    <p class="checked">Price checked ${CHECKED_DATE} · Source: ${deal.source}</p>
    <a class="buy" href="${url}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
  </article>`;
}

export function renderDeals(list, categories) {
  return list.map((d) => cardHtml(d, categories)).join("\n");
}

export function renderTopPicks(list, categories) {
  return list
    .map((d) => {
      const pct = discountPct(d);
      return `<a class="pick" href="#deal-${d.id}"><span class="pick-pct">-${pct}%</span><span class="pick-name">${d.name}</span><span class="pick-price">${money(d.sale)} <s>${money(d.usual)}</s> · ${d.store}</span></a>`;
    })
    .join("\n");
}
