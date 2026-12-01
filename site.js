// Days in Ink website: the one place for store links, affiliate links and ads. Every page loads it.
//
// Empty values are safe: a store button stays on "Coming soon", a [data-needs] block stays hidden,
// an affiliate item with no link is left out (and a box with none is hidden), and with no ADS.client
// no ad code loads at all. Ads only ever load on guide pages, so the shop stays free of ads and tracking.

const LINKS = {
  printable: "https://daysinink.gumroad.com/l/days-in-ink",
  paperback: "https://www.amazon.com/dp/B0HSSV65PM",   // Amazon.com product page (KDP, live 24 Nov 2026)
  plants: "https://daysinink.gumroad.com/l/leaf-by-leaf",
  bundle: "",      // a Gumroad bundle of the two PDFs; its card stays hidden until this is set
  sample: "",      // a free ($0) Gumroad product with one sample month; the block stays hidden until set
};

// Affiliate links: for each item, your tagged Amazon.in link ("in") and Amazon.com link ("com").
// Visitors whose browser is set to India time get "in", everyone else "com"; if only one is set, everyone gets it.
// Use text links to search results or product pages only (no prices or Amazon images on the site).
// Guides show only items that have a link, marked as affiliate links.
const AFFILIATE = {
  "pen-3-colour":   { in: "", com: "" },  // a three-colour ballpoint (black, blue, red)
  "fineliners":     { in: "", com: "" },  // fineliner pens in black, blue and red
  "gel-pens":       { in: "", com: "" },  // quick-drying gel pens
  "a5-binder":      { in: "", com: "" },  // an A5 six-ring binder for printed pages
  "a5-paper":       { in: "", com: "" },  // 100 gsm paper for printing at home
  "paper-trimmer":  { in: "", com: "" },  // a small paper trimmer for cutting A4 sheets to A5
  "hole-punch":     { in: "", com: "" },  // a six-hole (or two-hole) punch for A5 pages
  "long-stapler":   { in: "", com: "" },  // a long-reach stapler for saddle-stitched booklets
  "ruler-15cm":     { in: "", com: "" },  // a small clear ruler for the sleep line
  "bathroom-scale": { in: "", com: "" },  // a simple bathroom scale
  "desk-lamp":      { in: "", com: "" },  // a warm desk lamp for evening writing
  "moisture-meter": { in: "", com: "" },  // a soil moisture meter
  "pots-drainage":  { in: "", com: "" },  // pots with drainage holes and saucers
  "potting-mix":    { in: "", com: "" },  // indoor potting mix
  "watering-can":   { in: "", com: "" },  // a small watering can with a long spout
  "glass-vases":    { in: "", com: "" },  // small glass vases or bottles for cuttings
  "grow-light":     { in: "", com: "" },  // a full-spectrum LED grow bulb
  "herb-seeds":     { in: "", com: "" },  // herb seeds (basil, coriander, mint)
  "windowsill-trough": { in: "", com: "" },  // a long windowsill planter with drainage
};

// Google AdSense: client is "ca-pub-…"; each slot is an ad unit id from AdSense. Ads appear only on guide pages.
// Before setting client: add ads.txt and the google-adsense-account meta tag, and turn on Google's consent message
// (steps in habit-tracker/monetization.md). privacy.html#ads already carries the disclosures AdSense needs.
const ADS = {
  client: "",
  slots: { inArticle: "", end: "" },
};

(function () {
  for (const a of document.querySelectorAll("[data-buy]")) {
    const url = LINKS[a.dataset.buy];
    if (!url) continue;
    a.href = url;
    a.removeAttribute("role");
    a.removeAttribute("aria-disabled");
    const soon = a.querySelector(".soon");
    if (soon) soon.remove();
  }
  for (const el of document.querySelectorAll("[data-needs]")) {
    if (LINKS[el.dataset.needs]) el.hidden = false;
  }

  let india = false;
  try { india = /^Asia\/(Kolkata|Calcutta)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone); } catch (e) {}
  for (const box of document.querySelectorAll(".aff")) {
    let shown = 0;
    for (const li of box.querySelectorAll("[data-aff]")) {
      const item = AFFILIATE[li.dataset.aff] || {};
      const url = india ? (item.in || item.com) : (item.com || item.in);
      if (!url) { li.remove(); continue; }
      const a = li.querySelector("a");
      a.href = url;
      a.rel = "sponsored nofollow noopener";
      a.target = "_blank";
      shown++;
    }
    box.hidden = shown === 0;
  }

  const slots = document.querySelectorAll(".ad-slot");
  if (ADS.client && slots.length) {
    const s = document.createElement("script");
    s.async = true;
    s.crossOrigin = "anonymous";
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(ADS.client);
    document.head.appendChild(s);
    for (const slot of slots) {
      const id = ADS.slots[slot.dataset.slot];
      if (!id) continue;
      const ins = document.createElement("ins");
      ins.className = "adsbygoogle";
      ins.style.display = "block";
      ins.dataset.adClient = ADS.client;
      ins.dataset.adSlot = id;
      ins.dataset.adFormat = "auto";
      ins.dataset.fullWidthResponsive = "true";
      slot.appendChild(ins);
      slot.hidden = false;
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    }
  }
})();
