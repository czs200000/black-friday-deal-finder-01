// Deal data for Deal Scout — Black Friday 2026.
// Every price below was read from a named deals source on 27 Nov 2026
// (see the `source` field on each deal). Sale and usual prices are in USD.
// `q` is the product search phrase used to build the store link; links open
// the store's own search for that product, never a guessed product page.

export const CHECKED_DATE = "27 Nov 2026";

export const STORE_SEARCH = {
  Amazon: "https://www.amazon.com/s?k=",
  "Best Buy": "https://www.bestbuy.com/site/searchpage.jsp?st=",
  Walmart: "https://www.walmart.com/search?q=",
  Target: "https://www.target.com/s?searchTerm=",
  Dell: "https://www.dell.com/en-us/search/",
  "B&H": "https://www.bhphotovideo.com/c/search?Ntt=",
  HexClad: "https://hexclad.com/search?q=",
};

export const CATEGORIES = [
  ["tv", "TVs"],
  ["laptop", "Laptops"],
  ["audio", "Headphones & Audio"],
  ["phone", "Phones"],
  ["gaming", "Gaming"],
  ["kitchen", "Kitchen"],
  ["home", "Home"],
  ["toys", "Toys"],
  ["wearables", "Wearables & Tablets"],
];

export const DEALS = [
  { id: 1, name: "TCL 65-inch 4K TV (S4 series)", store: "Best Buy", cat: "tv", sale: 229.99, usual: 469.99, q: "TCL 65 inch 4K TV S4", source: "TradingView", note: "Doorbuster — Best Buy's headline TV deal" },
  { id: 2, name: "Hisense 65-inch H5R1 4K Roku TV", store: "Walmart", cat: "tv", sale: 228, usual: 398, q: "Hisense 65 inch H5R1 4K Roku TV", source: "TradingView", note: "Walmart doorbuster TV" },
  { id: 3, name: "Hisense 65-inch E7 Mini-LED QLED 4K TV", store: "Amazon", cat: "tv", sale: 499.99, usual: 999.99, q: "Hisense 65 inch E7 Mini-LED TV", source: "Sun Report", note: "Half price on a Mini-LED set" },
  { id: 4, name: "Roku 65-inch OLED Pro Series 4K Smart Roku TV", store: "Amazon", cat: "tv", sale: 799.99, usual: 1199.99, q: "Roku 65 inch OLED Pro Series TV", source: "Sun Report", note: "$400 off the 65-inch OLED" },
  { id: 5, name: "Sony BRAVIA 6 OLED 65-inch (K-65A60)", store: "Amazon", cat: "tv", sale: 1198, usual: 1999.99, q: "Sony BRAVIA 6 OLED 65 inch TV", source: "petematheson", note: "$802 below list price" },
  { id: 6, name: "HP OmniBook 5 14-inch OLED touchscreen laptop", store: "Best Buy", cat: "laptop", sale: 449.99, usual: 799.99, q: "HP OmniBook 5 14 OLED laptop", source: "TradingView", note: "OLED laptop doorbuster" },
  { id: 7, name: "Apple MacBook Air 13-inch (M5, 16GB, 512GB)", store: "Best Buy", cat: "laptop", sale: 1049, usual: 1299, q: "MacBook Air 13 M5 512GB", source: "TradingView", note: "Rare Apple discount — $250 off" },
  { id: 8, name: "Apple MacBook Neo 256GB", store: "Amazon", cat: "laptop", sale: 599, usual: 700, q: "MacBook Neo 256GB", source: "TechSpot", note: "Small cut on Apple's new budget laptop" },
  { id: 9, name: "Dell XPS 13 (Core 5 320, 8GB, 256GB)", store: "Dell", cat: "laptop", sale: 549, usual: 750, q: "Dell XPS 13 Core 5", source: "TechSpot", note: "Dell direct — $201 off" },
  { id: 10, name: "Lenovo Legion Pro 7i gaming laptop", store: "B&H", cat: "laptop", sale: 3999.99, usual: 5299.99, q: "Lenovo Legion Pro 7i", source: "TradingView", note: "$1,300 off the flagship gaming laptop" },
  { id: 11, name: "Apple AirPods Pro 3", store: "Target", cat: "audio", sale: 149.99, usual: 249.99, q: "AirPods Pro 3", source: "TradingView", note: "Lowest price anywhere — Amazon has them at $179", also: "Also $179 at Amazon" },
  { id: 12, name: "Sony WH-1000XM5 noise-canceling headphones", store: "Best Buy", cat: "audio", sale: 169.99, usual: 399.99, q: "Sony WH-1000XM5 headphones", source: "TradingView", note: "Lowest price ever tracked for the XM5" },
  { id: 13, name: "Sony WH-1000XM6 wireless headset", store: "Amazon", cat: "audio", sale: 348, usual: 460, q: "Sony WH-1000XM6 headphones", source: "TechSpot", note: "New flagship, first big cut" },
  { id: 14, name: "Bose QuietComfort Headphones (2nd Gen)", store: "Amazon", cat: "audio", sale: 199, usual: 359, q: "Bose QuietComfort Headphones 2nd Gen", source: "Sun Report", note: "Lowest price ever, per Sun Report" },
  { id: 15, name: "Beats Studio Pro over-ear headphones", store: "Walmart", cat: "audio", sale: 99, usual: 299, q: "Beats Studio Pro headphones", source: "TradingView", note: "Two-thirds off" },
  { id: 16, name: "Beats Solo 4 on-ear headphones", store: "Target", cat: "audio", sale: 79.99, usual: 199.99, q: "Beats Solo 4 headphones", source: "TradingView", note: "60% off" },
  { id: 17, name: "Samsung Galaxy S26 Ultra 256GB (unlocked)", store: "Amazon", cat: "phone", sale: 1049, usual: 1400, q: "Samsung Galaxy S26 Ultra 256GB", source: "TechSpot", note: "Flagship $351 off", also: "Also $950 at Best Buy" },
  { id: 18, name: "Samsung Galaxy S26 FE (unlocked)", store: "Best Buy", cat: "phone", sale: 499.99, usual: 699.99, q: "Samsung Galaxy S26 FE", source: "TradingView", note: "New FE model, $200 off" },
  { id: 19, name: "Nintendo Switch 2 + Mario Kart World bundle", store: "Best Buy", cat: "gaming", sale: 499.99, usual: 549.99, q: "Nintendo Switch 2 Mario Kart World bundle", source: "TradingView", note: "First-ever price cut on Switch 2 — only 9% off", also: "Also $499.99 at Target" },
  { id: 20, name: "NBA 2K27 (PlayStation 5)", store: "Amazon", cat: "gaming", sale: 29.99, usual: 69.99, q: "NBA 2K27 PS5", source: "comicbook", note: "57% off a new release" },
  { id: 21, name: "PlayStation DualSense wireless controller", store: "Amazon", cat: "gaming", sale: 54.99, usual: 74.99, q: "DualSense wireless controller", source: "comicbook", note: "Solid controller discount" },
  { id: 22, name: "Alienware AW3426DW 34-inch QD-OLED monitor", store: "Dell", cat: "gaming", sale: 649, usual: 800, q: "Alienware AW3426DW QD-OLED monitor", source: "TechSpot", note: "QD-OLED monitor, $151 off" },
  { id: 23, name: "Ninja Air Fryer XL", store: "Amazon", cat: "kitchen", sale: 89.99, usual: 179.99, q: "Ninja Air Fryer XL", source: "PopSci", note: "Half price" },
  { id: 24, name: "Breville Barista Express espresso machine", store: "Amazon", cat: "kitchen", sale: 494.95, usual: 699.95, q: "Breville Barista Express espresso machine", source: "PopSci", note: "$205 off the espresso maker" },
  { id: 25, name: "Keurig K-Express coffee maker", store: "Amazon", cat: "kitchen", sale: 59, usual: 89, q: "Keurig K-Express coffee maker", source: "neeshu", note: "A third off" },
  { id: 26, name: "HexClad 12-piece Hybrid pots & pans set", store: "HexClad", cat: "kitchen", sale: 599, usual: 999, q: "HexClad 12 piece Hybrid pots pans set", source: "USA Today", note: "$400 off the 12-piece set" },
  { id: 27, name: "Dyson V9 Motorbar cordless vacuum", store: "Amazon", cat: "home", sale: 269.95, usual: 599.99, q: "Dyson V9 Motorbar cordless vacuum", source: "PopSci", note: "55% off — $330 saved" },
  { id: 28, name: "Shark PowerDetect Speed cordless stick vacuum", store: "Best Buy", cat: "home", sale: 199.99, usual: 499.99, q: "Shark PowerDetect Speed cordless vacuum", source: "USA Today", note: "$300 off, Best Buy doorbuster" },
  { id: 29, name: "Ring Battery Doorbell 2K", store: "Amazon", cat: "home", sale: 39.99, usual: 99.99, q: "Ring Battery Doorbell 2K", source: "petematheson", note: "60% off the doorbell" },
  { id: 30, name: "LEGO Speed Champions Ultimate F1 Collector's Pack", store: "Amazon", cat: "toys", sale: 161.99, usual: 269.99, q: "LEGO Speed Champions Ultimate F1 Collector Pack", source: "comicbook", note: "40% off the collector set" },
  { id: 31, name: "LEGO Creator 3-in-1 Majestic Tiger", store: "Amazon", cat: "toys", sale: 29.99, usual: 42.39, q: "LEGO Creator 3 in 1 Majestic Tiger", source: "comicbook", note: "Under $30" },
  { id: 32, name: "Apple Watch SE 3", store: "Amazon", cat: "wearables", sale: 179, usual: 249, q: "Apple Watch SE 3", source: "Sun Report", note: "$70 off the new SE" },
  { id: 33, name: "Amazon Kindle Paperwhite (2024, 16GB)", store: "Amazon", cat: "wearables", sale: 129.99, usual: 199.99, q: "Kindle Paperwhite 2024 16GB", source: "comicbook", note: "$70 off" },
  { id: 34, name: "Amazon Fire TV Stick 4K", store: "Amazon", cat: "wearables", sale: 19.99, usual: 59.99, q: "Fire TV Stick 4K", source: "petematheson", note: "Two-thirds off — the classic stocking stuffer" },
  { id: 35, name: "Amazon Echo Dot", store: "Amazon", cat: "wearables", sale: 44.99, usual: 79.99, q: "Echo Dot", source: "comicbook", note: "44% off" },
];
