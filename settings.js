// EDIT ONLY THIS FILE. Keep the quotation marks and commas.

const WHATSAPP = "";          // example: "8801XXXXXXXXX"
const ADDRESS = "";           // your business address
const FACEBOOK_URL = "https://www.facebook.com/";
const INSTAGRAM_URL = "https://www.instagram.com/";
const ORDER_URL = "https://script.google.com/macros/s/AKfycbzyBznyGWG9n5o0cI_PM3HnB3omWQl7kRSNEd0QHkkMeP8kbo21ER8u-4Yi-YmyCtKU/exec";   // order sheet link: do not change

// SHOES
// n = name, img = photo file name inside the images folder ("" = drawing)
// p = price, off = discount % (0 = none), s = smallest size
// k = "Men", "Women" or "Men Women", best = true or false, d = short description
const P = [
  { n: " Air Jordan 1 Low SE 'USA'",      img: "Air Jordan 1 Low SE USA.jpeg", p: 2799, off: 10, s: 39, k: "Men",       best: true,  d: "Midnight Navy, University Red, and White" },

  { n: " Air Jordan 1 Low 'Georgetown'",    img: "Air Jordan 1 Low Georgetown.jpeg", p: 2899, off: 10,  s: 39, k: "Men Women", best: true,  d: "White leather base with Neutral Grey overlays." },

  { n: "adidas Samba Vegan Core Black  'Gum'", img: "adidas Samba Vegan Core Black  Gum.jpeg", p: 2499, off: 10,  s: 36, k: "Men Women", best: false, d: "Black colorway" },

  { n: " Air Jordan 1 Low 'Ashen Slate'",    img: "Air Jordan 1 Low Ashen Slate.jpeg", p: 2699, off: 10,  s: 36, k: "Men",     best: true,  d: "White/Ashen Slate/Mystic Navy." },

  { n: "Midnight Low",   img: "", p: 2350, off: 0,  s: 39, k: "Men",       best: true,  d: "Black with neon lime" },

  { n: "Sky Glide",      img: "", p: 2250, off: 0,  s: 36, k: "Men Women", best: false, d: "Sky blue with navy" },
];
P.forEach(x => x.bg = x.bg || "#eeeae2");
