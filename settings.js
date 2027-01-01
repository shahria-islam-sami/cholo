// EDIT ONLY THIS FILE. Keep the quotation marks and commas.

const WHATSAPP = "01314303380";          // example: "8801XXXXXXXXX"
const BANNER = "Air Jordan 1 Low SE  Gold.jpeg";  // big top picture, inside the images folder
const EMAIL = "cholo.team@gmail.com";             // example: "yourshop@gmail.com"
const ADDRESS = "Chittagong, Bangladesh";           // your business address
const FACEBOOK_URL = "https://www.facebook.com/";
const INSTAGRAM_URL = "https://www.instagram.com/";
const ORDER_URL = "https://script.google.com/macros/s/AKfycbzyBznyGWG9n5o0cI_PM3HnB3omWQl7kRSNEd0QHkkMeP8kbo21ER8u-4Yi-YmyCtKU/exec";   // order sheet link: do not change

// SHOES
// n = name, img = photo file name inside the images folder ("" = drawing)
// p = price, off = discount % (0 = none), s = smallest size
// k = "Men", "Women" or "Men Women", best = true or false, d = short description
const P = [
  { n: " Air Jordan 1 Low SE 'USA'",      img: "Air Jordan 1 Low SE USA.jpeg", p: 2799, new: true, off: 10, s: 39, k: "Men",  best: true,  d: "Midnight Navy, University Red, and White" },

  { n: " Air Jordan 1 Low 'Georgetown'",    img: "Air Jordan 1 Low Georgetown.jpeg", p: 2899, off: 10,  s: 39, k: "Men Women", best: true,  d: "White leather base with Neutral Grey overlays." },

  { n: "adidas Samba Vegan Core Black  'Gum'", img: "adidas Samba Vegan Core Black  Gum.jpeg", p: 2599, off: 10,  s: 36, k: "Men Women", new: false, best: false, d: "Black colorway" },

  { n: " Air Jordan 1 Low 'Ashen Slate'",    img: "Air Jordan 1 Low Ashen Slate.jpeg", p: 2699, off: 10,  s: 36, k: "Men",     best: true,  d: "White/Ashen Slate/Mystic Navy." },

  { n: "Air Jordan 1 Low 'Women'",   img: "Air Jordan 1 Low.jpeg", p: 2650, off: 10,  s: 39, k: "Men",   k: "Women", new: true,    best: true,  d: "a pastel baby-blue and soft pink colorway inspired by Drake's NOCTA 'Love You Forever' collection" },

  { n: "Air Jordan 1 Low SE  Gold",      img: "Air Jordan 1 Low SE  Gold.jpeg", p: 2750, off: 0,  s: 36, k: "Men",new: false, best: false, d: "White / Court Purple / University Gold" },

//unlisted

  { n: "Air Jordan 1 Low SE  Gold",      img: "Air Jordan 1 Low SE  Gold.jpeg", p: 2777, off: 0,  s: 36, k: "Men",new: false, best: false, d: "White / Court Purple / University Gold" },

  { n: "Air Jordan 1 Low SE  Gold",  img: "Air Jordan 1 Low SE  Gold.jpeg", p: 2799, off: 0,  s: 36, k: "Men",new: false, best: false, d: "White / Court Purple / University Gold" },

  { n: "Air Jordan 1 Low SE  Gold",      img: "Air Jordan 1 Low SE  Gold.jpeg", p: 2999, off: 0,  s: 36, k: "Men", new: true, best: false, d: "White / Court Purple / University Gold" },

  { n: "Air Jordan 1 Low SE  Gold",      img: "Air Jordan 1 Low SE  Gold.jpeg", p: 2659, off: 0,  s: 36, k: "Men",new: false, best: false, d: "White / Court Purple / University Gold" },

  { n: "Air Jordan 1 Low SE  Gold",      img: "Air Jordan 1 Low SE  Gold.jpeg", p: 2899, off: 0,  s: 36, k: "Men",new: false, best: false, d: "White / Court Purple / University Gold" },
];
P.forEach(x => x.bg = x.bg || "#eeeae2");
