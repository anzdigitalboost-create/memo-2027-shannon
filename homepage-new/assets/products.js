/* Memo product data for the design preview.
   Everything here is copied from memocakery.co.nz (7 Dec 2026): names, collections, sizes, prices, components,
   allergens, ratings and photos (full-size originals in assets/img/p/).
   In Shopify this comes from the products themselves: tags (new, bestseller, vegan, gluten-free, dairy-free, egg-free),
   collections (core / seasonal / mini), variants (sizes and prices) and metafields (line, layers, panel colour). */
var M_SIZE = { m: ['Medium', 'Serves 8', 85], l: ['Large', 'Serves 12', 99], s: ['Small', 'Serves 4', 65], sp: ['Special size', 'Serves 4 to 6', 75] };
var MEMO_PRODUCTS = [
  { id: 'kaya-toast-cakewich', name: 'Kaya Toast Cakewich', seo: 'MEMO Cakewich (Kaya Toast)', col: 'seasonal', tags: ['new'], rating: 5, reviews: 1, imgs: 3, color: '#E85248',
    line: 'Pandan sponge, coconut kaya jam, Horlicks mousse and burnt butter cremeux, made to look like a kaya toast sandwich.',
    layers: ['Horlicks mousse', 'Pandan sponge cake', 'Kaya jam (pandan, coconut, gula melaka)', 'Cream cheese whipped cream', 'Burnt butter cremeux', 'Caramelised brown bread sprinkle'],
    allergens: 'Contains egg, dairy, gluten and gelatine.', days: 4, sizes: [M_SIZE.sp] },
  { id: 'matcha-yuzu', name: 'Matcha Yuzu', col: 'core', tags: ['bestseller'], rating: 4.9, reviews: 49, imgs: 4, color: '#6E8B3D',
    line: 'Earthy matcha and zesty yuzu balance richness and freshness in a modern Japanese-inspired cake.',
    layers: ['Matcha mousse', 'Yuzu cremeux', 'Vanilla sponge cake'],
    allergens: 'Contains egg, dairy, gluten and gelatine.', days: 4, sizes: [M_SIZE.m, M_SIZE.l] },
  { id: 'ube-cream-cheese', name: 'Ube Cream Cheese', col: 'core', tags: ['new', 'bestseller'], rating: 4.9, reviews: 51, imgs: 4, color: '#6E4FA0',
    line: 'Earthy-sweet ube and tangy cream cheese create a vibrant purple cake with a smooth finish.',
    layers: ['Ube mousse', 'Cream cheese spread', 'Ube sponge cake'],
    allergens: 'Contains egg, dairy, gluten and gelatine.', days: 4, sizes: [M_SIZE.m, M_SIZE.l] },
  { id: 'pistachio-knafeh', name: 'Pistachio Knafeh Chocolate', seo: 'Pistachio Knafeh Chocolate Cake (Viral Dubai Chocolate Inspired)', col: 'core', tags: ['bestseller'], rating: 4.8, reviews: 45, imgs: 3, color: '#4E6B3A',
    line: 'Cocoa sponge, mascarpone, pistachio kataifi and a chocolate shell: our take on the viral Dubai chocolate.',
    layers: ['Mascarpone cream', 'Cocoa sponge cake', 'Pistachio kataifi filling', 'Peanut dark chocolate shell'],
    allergens: 'Contains nuts (peanut, pistachio), egg, dairy and gluten. May contain traces of other nuts.',
    note: 'Rectangular only: special size about 12 × 14 cm, medium about 18 × 14 cm.', days: 4, sizes: [M_SIZE.sp, ['Medium', 'Serves 8', 99]] },
  { id: 'sesame-passionfruit', name: 'Sesame Passionfruit', col: 'seasonal', tags: [], rating: 4.5, reviews: 6, imgs: 4, color: '#3A3A36',
    line: 'Sesame mousse and tangy passionfruit cremeux on brown sugar sponge, for a bold sweet and tart contrast.',
    layers: ['Sesame mousse', 'Passionfruit cremeux', 'Brown sugar sponge cake'],
    allergens: null, days: 4, sizes: [M_SIZE.m, M_SIZE.l] },
  { id: 'tiramisu', name: 'Tiramisu', col: 'core', tags: [], rating: 5, reviews: 24, imgs: 4, color: '#7A5236',
    line: 'Coffee-soaked layers, mascarpone and cocoa make this tiramisu cake a celebration classic.',
    layers: ['Mascarpone marsala mousse', 'Coffee, rum and Kahlua soaked lady fingers', 'Vanilla sponge cake'],
    allergens: 'Contains alcohol, egg, dairy, gluten and gelatine.', days: 4, sizes: [M_SIZE.m, M_SIZE.l] },
  { id: 'lychee-strawberry', name: 'Lychee Strawberry', col: 'seasonal', tags: [], rating: 4.8, reviews: 24, imgs: 4, color: '#D9677A',
    line: 'Lychee mousse, strawberry lychee jelly, konjac pearls and strawberry sponge for a fresh, fruity finish.',
    layers: ['Lychee mousse', 'Strawberry lychee jelly', 'Lychee white konjac pearls', 'Strawberry sponge cake'],
    allergens: null, days: 4, sizes: [M_SIZE.m, M_SIZE.l] },
  { id: 'lychee-strawberry-mini', name: 'Lychee Strawberry Mini', col: 'mini', tags: [], rating: 5, reviews: 4, imgs: 3, color: '#D9677A',
    line: 'Lychee mousse, strawberry lychee jelly, konjac pearls and strawberry sponge, sized for four.',
    layers: ['Lychee mousse', 'Strawberry lychee jelly', 'Lychee white konjac pearls', 'Strawberry sponge cake'],
    allergens: null, days: 4, sizes: [M_SIZE.s] },
  { id: 'dark-chocolate-almond', name: 'Dark Chocolate Almond', col: 'core', tags: ['bestseller'], rating: 4.95, reviews: 39, imgs: 4, color: '#6B3F2A',
    line: 'Dark chocolate mousse, salted almond cream, crunchy layers and cocoa sponge for deep chocolate flavour.',
    layers: ['Dark chocolate mousse', 'Salted almond cream', 'Dark chocolate coated crunch', 'Toasted almonds', 'Cocoa sponge cake'],
    allergens: 'Contains nuts (almond), egg, dairy, gluten and gelatine. May contain traces of other nuts.', days: 4, sizes: [M_SIZE.m, M_SIZE.l] },
  { id: 'mango-oat-milk', name: 'Mango Oat Milk', seo: 'Mango Oat Milk (Dairy Free)', col: 'seasonal', tags: ['dairy-free'], rating: 4.9, reviews: 27, imgs: 4, color: '#E0A526',
    line: 'Dairy-free mango oat mousse, mango jelly, nata de coco and vanilla sponge. Light and tropical.',
    layers: ['Mango oat milk mousse', 'Mango jelly', 'Coconut nata de coco', 'Oat milk vanilla sponge cake'],
    allergens: null, days: 4, sizes: [M_SIZE.m, M_SIZE.l] },
  { id: 'opera', name: 'Opera', seo: 'Opera (Gluten Free)', col: 'seasonal', tags: ['gluten-free'], rating: 5, reviews: 6, imgs: 3, color: '#3B2A22',
    line: 'Gluten-free Opera cake: coffee, almond and chocolate in fine layers.',
    layers: ['Almond joconde sponge', 'Coffee buttercream', 'Dark chocolate ganache'],
    allergens: 'Contains nuts (almond), egg and dairy. May contain traces of other nuts.',
    note: 'Best eaten at room temperature.', days: 4, sizes: [M_SIZE.m] },
  { id: 'carrot-cheesecake', name: 'Carrot Cake Cheesecake', seo: 'Carrot Cake Cheesecake (Vegan)', col: 'seasonal', tags: ['vegan', 'dairy-free', 'egg-free'], rating: 4.8, reviews: 8, imgs: 4, color: '#C0703A',
    line: 'Vegan carrot cake and a creamy baked cheesecake layer, with warm spice and a caramel drizzle.',
    layers: ['Vegan baked cheesecake', 'Walnut carrot cake', 'Caramel drizzle'],
    allergens: 'Contains gluten and nuts (walnut). May contain traces of other nuts.', days: 4, sizes: [M_SIZE.m, M_SIZE.l] },
  { id: 'biscoff-mango-cheesecake', name: 'Biscoff Mango Cheesecake', seo: 'Biscoff Mango Cheesecake (Egg Free)', col: 'seasonal', tags: ['egg-free'], rating: 5, reviews: 7, imgs: 4, color: '#B5743A',
    line: 'Egg-free Biscoff cheesecake, brightened with mango yoghurt jelly and soft vanilla cake.',
    layers: ['Biscoff cheesecake', 'Mango yoghurt jelly', 'Egg-free vanilla cake'],
    allergens: 'Contains dairy, gelatine and gluten.', days: 4, sizes: [M_SIZE.m, M_SIZE.l] },
  { id: 'cookies-and-cream-cheesecake', name: 'Cookies and Cream Cheesecake', col: 'seasonal', tags: [], rating: 5, reviews: 1, imgs: 4, color: '#2E2A2A',
    line: 'Oreo cheesecake, chocolate ganache, cocoa sponge and a chocolate biscuit base.',
    layers: ['Oreo cookie cheesecake', 'Chocolate ganache', 'Chocolate sponge cake', 'Chocolate biscuit base'],
    allergens: 'Contains egg, dairy, gelatine and gluten.', days: 4, sizes: [M_SIZE.m, M_SIZE.l] },
  { id: 'vanilla-creme-brulee', name: 'Vanilla Creme Brulee', col: 'seasonal', tags: [], rating: 5, reviews: 4, imgs: 4, color: '#C9973F',
    line: 'Vanilla mousse, baked creme brulee, brown sugar sponge and chewy mochi. Creamy and caramelised.',
    layers: ['Vanilla mousse', 'Baked creme brulee', 'Brown sugar sponge cake', 'Mochi'],
    allergens: 'Contains egg, dairy, gelatine and gluten.', days: 3, sizes: [M_SIZE.m, M_SIZE.l] },
  { id: 'chocolate-berry', name: 'Chocolate Berry Cake', seo: 'Chocolate Berry Cake (Vegan)', col: 'seasonal', tags: ['vegan', 'dairy-free', 'egg-free'], rating: 5, reviews: 6, imgs: 4, color: '#5B2A3A',
    line: 'Vegan chocolate cake and dark chocolate mousse with a tangy blueberry boysenberry compote.',
    layers: ['Vegan chocolate cake', 'Vegan dark chocolate mousse', 'Blueberry boysenberry compote'],
    allergens: 'Contains gluten.', days: 4, sizes: [M_SIZE.m, M_SIZE.l] },
  { id: 'matcha-yuzu-mini', name: 'Matcha Yuzu Mini', col: 'mini', tags: [], rating: 4.9, reviews: 25, imgs: 2, color: '#6E8B3D',
    line: 'Earthy matcha and bright yuzu in a mini cake with a clean citrus finish.',
    layers: ['Matcha mousse', 'Yuzu cremeux', 'Vanilla sponge cake'],
    allergens: 'Contains egg, dairy, gluten and gelatine.', days: 4, sizes: [M_SIZE.s] },
  { id: 'tiramisu-mini', name: 'Tiramisu Mini', col: 'mini', tags: [], rating: 5, reviews: 11, imgs: 2, color: '#7A5236',
    line: 'Coffee, mascarpone and cocoa in a mini tiramisu cake.',
    layers: ['Mascarpone marsala mousse', 'Coffee, rum and Kahlua soaked lady fingers', 'Vanilla sponge cake'],
    allergens: 'Contains alcohol, egg, dairy, gluten and gelatine.', days: 4, sizes: [M_SIZE.s] },
  { id: 'ube-cream-cheese-mini', name: 'Ube Cream Cheese Mini', col: 'mini', tags: [], rating: 5, reviews: 8, imgs: 2, color: '#6E4FA0',
    line: 'Velvety purple ube and tangy cream cheese in a mini cake with gentle sweetness.',
    layers: ['Ube mousse', 'Cream cheese spread', 'Ube sponge cake'],
    allergens: 'Contains egg, dairy, gluten and gelatine.', days: 4, sizes: [M_SIZE.s] }
];
var MEMO_COLS = { all: 'All cakes', core: 'Core flavours', seasonal: 'Seasonal specials', mini: 'Mini cakes' };
/* collection copy and page titles follow the live category pages */
var MEMO_COL_COPY = {
  all: ['All cakes | Memo Cakery, Auckland', 'Every cake is made to order in our Newmarket kitchen. Order by 8pm for tomorrow, then choose pickup or delivery at checkout.'],
  core: ['Best Cake Flavours in Auckland | Memo Cakery', 'Our core flavours, on the menu all year. Made with good ingredients for birthdays, gatherings and any day that needs a cake.'],
  seasonal: ['Seasonal Cakes in Auckland | Memo Cakery', 'Limited flavours for the season and for special occasions. Here for a short time only.'],
  mini: ['Mini Cakes in Auckland NZ | Memo Cakery', 'Our favourite flavours in a small size, serving four. For small celebrations and treats for yourself.']
};
var MEMO_DIETS = { vegan: 'Vegan', 'gluten-free': 'Gluten free', 'dairy-free': 'Dairy free', 'egg-free': 'Egg free' };
var MEMO_DIET_SHORT = { VG: 'vegan', GF: 'gluten-free', DF: 'dairy-free', EF: 'egg-free' };
var MEMO_DIET_COPY = {
  vegan: 'Vegan cakes made without dairy or egg, with all the flavour.',
  'gluten-free': 'Cakes made without gluten. Our kitchen also handles gluten, so message us if you have coeliac disease.',
  'dairy-free': 'Cakes made without dairy.',
  'egg-free': 'Cakes made without egg.'
};
/* shop filter tags, same set as the tag row on memocakery.co.nz/shop (Best Seller, Dietary Cakes, Chocolate Based,
   Fruit Based, Mini Cakes, Shop All) plus our two collections. One tag at a time; Dietary opens a second row. */
var MEMO_FLAVOUR = {
  chocolate: ['pistachio-knafeh', 'dark-chocolate-almond', 'chocolate-berry', 'opera', 'cookies-and-cream-cheesecake'],
  fruit: ['matcha-yuzu', 'matcha-yuzu-mini', 'sesame-passionfruit', 'lychee-strawberry', 'lychee-strawberry-mini', 'mango-oat-milk', 'biscoff-mango-cheesecake']
};
MEMO_PRODUCTS.forEach(function (p) {
  Object.keys(MEMO_FLAVOUR).forEach(function (t) { if (MEMO_FLAVOUR[t].indexOf(p.id) > -1) p.tags.push(t); });
});
var MEMO_TAGS = [
  ['all', 'Shop all', function () { return true; }],
  ['bestseller', 'Best sellers', function (p) { return p.tags.indexOf('bestseller') > -1; }],
  ['core', 'Core flavours', function (p) { return p.col === 'core'; }],
  ['seasonal', 'Seasonal specials', function (p) { return p.col === 'seasonal'; }],
  ['mini', 'Mini cakes', function (p) { return p.col === 'mini'; }],
  ['dietary', 'Dietary cakes', function (p) { return p.tags.some(function (t) { return MEMO_DIETS[t]; }); }],
  ['chocolate', 'Chocolate based', function (p) { return p.tags.indexOf('chocolate') > -1; }],
  ['fruit', 'Fruit based', function (p) { return p.tags.indexOf('fruit') > -1; }]
];
MEMO_COL_COPY.bestseller = ['Best Selling Cakes in Auckland | Memo Cakery', 'The cakes Auckland orders most. A safe pick for birthdays and any gathering.'];
MEMO_COL_COPY.dietary = ['Vegan, Gluten Free and Dairy Free Cakes in Auckland | Memo Cakery', 'Cakes made without dairy, egg or gluten. Pick a diet below to narrow it down. Our kitchen also handles allergens, so message us about severe allergies.'];
MEMO_COL_COPY.chocolate = ['Chocolate Cakes in Auckland | Memo Cakery', 'Rich, chocolate-based cakes, from dark chocolate almond to pistachio knafeh.'];
MEMO_COL_COPY.fruit = ['Fruit Cakes in Auckland | Memo Cakery', 'Light, fresh cakes built around fruit: yuzu, passionfruit, lychee, strawberry and mango.'];
/* FAQ: the live site's FAQ, with the delivery answer changed now that free delivery has ended (confirm with Memo) */
var MEMO_FAQ = [
  ['How far in advance should I order?', '24 hours in general, and that is what the website ordering is built on. Missed the cut-off? Call us or message us on Instagram and we will try our best to help.'],
  ['Do you deliver, and which areas do you cover?', 'Yes, across Auckland. Put your address in at checkout and you will see the delivery fee before you pay.'],
  ['When will my delivery arrive?', 'We deliver 6pm to 10pm on weekdays and 10am to 2pm on weekends, to avoid traffic and keep the cakes fresh and cool. Need a set time? Call, email or message us and we will do our best.'],
  ['How does pickup work?', 'We share a commercial kitchen with Gilli Cafe in Newmarket, 143 Carlton Gore Road. Ask the cafe staff and give them the name on your order. They will bring your cake out.'],
  ['What sizes do your cakes come in?', 'Round cakes come in small (5 inch, serves 4, some flavours only), medium (7 inch, serves 8) and large (9 inch, serves 12). Rectangular cakes are about 12 × 14 cm (special size) and 18 × 14 cm (medium).'],
  ['Do you have a shop I can walk into?', 'Not yet. We are online only for now, but you can pick up from our kitchen in Newmarket.'],
  ['Can I get a message on the cake?', 'Yes, as long as it is not too long. Longer messages can go on a card. Add it on the cake page or leave a note at checkout.'],
  ['I need a cake today. Can you help?', 'Call 022 583 9000 or message us on Instagram and we will see what we can do.']
];

/* Add-ons.
   1) Seasonal decoration: a design our team puts on the cake for a holiday, shown with a photo, +$5, only between its dates.
      Up to 21 days before it starts, it shows as "available from" (not selectable). img = photo path (to come from Memo).
      Preview with ?season=christmas|valentines|mothers|fathers. Dates and prices are examples.
   2) Extras: small items added to the order (candles, card, mug). Examples to confirm.
   Shopify: the decoration and extras are add-on products (or an add-ons app); the theme shows the decoration only
   between the dates stored on it (metafields), using the same logic as below. */
var MEMO_SEASONS = [
  { id: 'christmas', from: '12-08', to: '12-22', dates: '8 to 22 December', name: 'Christmas decoration', note: 'Our Christmas design on top of your cake: festive toppers, berries and a touch of gold.', price: 5, img: '', icon: 'tree', color: '#2F6B3A' },
  { id: 'valentines', from: '02-01', to: '02-14', dates: '1 to 14 February', name: "Valentine's decoration", note: 'Our Valentine\'s design: hearts and roses on top of your cake.', price: 5, img: '', icon: 'heart', color: '#D9677A' },
  { id: 'mothers', from: '04-25', to: '05-10', dates: '25 April to 10 May', name: "Mother's Day decoration", note: 'Our Mother\'s Day design: flowers and a "Mum" topper.', price: 5, img: '', icon: 'flower', color: '#C9973F' },
  { id: 'fathers', from: '08-20', to: '09-06', dates: '20 August to 6 September', name: "Father's Day decoration", note: 'Our Father\'s Day design: a "Dad" topper and chocolate details.', price: 5, img: '', icon: 'tie', color: '#3B2A22' }
];
var MEMO_ADDONS = [
  { id: 'candles', name: 'Birthday candles', price: 3 },
  { id: 'number', name: 'Number candle', price: 4 },
  { id: 'card', name: 'Gift card', price: 3 },
  { id: 'mug', name: 'Memo mug', price: 15 }
];
/* returns { s: season, open: true|false } or null */
function memoSeason() {
  var q = new URLSearchParams(location.search).get('season');
  if (q) { var f = MEMO_SEASONS.filter(function (s) { return s.id === q; })[0]; return f ? { s: f, open: true } : null; }
  var d = new Date(), y = d.getFullYear(), md = function (x) { return ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); }, now = md(d);
  for (var i = 0; i < MEMO_SEASONS.length; i++) {
    var s = MEMO_SEASONS[i];
    if (now >= s.from && now <= s.to) return { s: s, open: true };
    var start = new Date(y + '-' + s.from + 'T00:00:00'), days = (start - d) / 864e5;
    if (days > 0 && days <= 21) return { s: s, open: false };
  }
  return null;
}
var MEMO_ICONS = {
  tree: '<path d="M12 3l5 7h-3l4 6h-4l3 4H7l3-4H6l4-6H7z"/><path d="M12 20v2"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  flower: '<circle cx="12" cy="10" r="2.5"/><path d="M12 7.5a2.5 2.5 0 1 1 2.4-3.2M14.5 10a2.5 2.5 0 1 1 3.2 2.4M12 12.5a2.5 2.5 0 1 1-2.4 3.2M9.5 10a2.5 2.5 0 1 1-3.2-2.4M12 13v8"/>',
  tie: '<path d="M10 3h4l-1 3 2 11-3 4-3-4 2-11z"/>',
  candle: '<path d="M8 21V11M12 21V9M16 21V11"/><path d="M8 8.5c-.8-.8-.8-1.8 0-3 .8 1.2.8 2.2 0 3zM12 6.5c-.8-.8-.8-1.8 0-3 .8 1.2.8 2.2 0 3zM16 8.5c-.8-.8-.8-1.8 0-3 .8 1.2.8 2.2 0 3z"/><path d="M5 21h14"/>',
  number: '<path d="M9 8a3 3 0 1 1 5.2 2L9 17h6"/><path d="M12 4.5c-.6-.6-.6-1.4 0-2.3.6.9.6 1.7 0 2.3z"/><path d="M6 21h12"/>',
  card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 9l9 5 9-5"/>',
  mug: '<path d="M5 8h11v8a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M9 3.5c-.6.8-.6 1.5 0 2.3M12 3.5c-.6.8-.6 1.5 0 2.3"/>'
};
function memoIcon(n) { return '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (MEMO_ICONS[n] || '') + '</svg>'; }

/* Delivery zones by postcode. Draft: $5 / $10 / $15, to confirm with Memo.
   Zone 1 = close to the Newmarket kitchen, zone 2 = the rest of the old free-delivery area, zone 3 = its edges and the nearby
   rural areas. Shopify: Settings > Shipping and delivery > Local delivery, one zone per price with these postcodes. */
var MEMO_ZONES = [
  { zone: 1, price: 5, area: 'Central Auckland', codes: '1010 1011 1021 1022 1023 1024 1025 1026 1041 1042 1050 1051 1052 1060 1061 1062 1071 1072' },
  { zone: 2, price: 10, area: 'North Shore, West and South Auckland', codes: '0600 0602 0610 0614 0620 0622 0624 0626 0627 0629 0630 0632 2010 2012 2013 2014 2016 2019 2022 2023 2024 2025 2104 2241' },
  { zone: 3, price: 15, area: 'Outer Auckland', codes: '0604 0612 0618 0792 0793 0794 0810 0812 0814 0816 0930 0931 0932 2018 2102 2103 2105 2110 2112 2113 2571 2576 2582' }
];
function memoZone(pc) { return MEMO_ZONES.filter(function (z) { return z.codes.split(' ').indexOf(pc) > -1; })[0] || null; }

function memoImg(p, n) { return (window.MEMO_BASE || '../') + 'assets/img/p/' + p.id + '-' + n + '.jpg'; }
function memoCard(p) { return (window.MEMO_BASE || '../') + 'assets/img/p/' + p.id + '-card.jpg'; }

/* shared bits: box count, toast, menu, FAQ */
(function () {
  var KEY = 'memo-box';
  window.memoBox = {
    count: function () { return +(sessionStorage.getItem(KEY) || 0); },
    add: function (name, n) {
      var c = this.count() + (n || 1); sessionStorage.setItem(KEY, c);
      document.querySelectorAll('.js-count').forEach(function (e) { e.textContent = c; });
      var t = document.getElementById('toast'); if (!t) return;
      t.textContent = 'Added ' + name + ' to your box'; t.hidden = false;
      clearTimeout(t._h); t._h = setTimeout(function () { t.hidden = true; }, 2200);
    }
  };
  window.memoPrice = function (p) { var lo = p.sizes[0][2]; p.sizes.forEach(function (s) { lo = Math.min(lo, s[2]); }); return (p.sizes.length > 1 ? 'from $' : '$') + lo; };
  window.memoFaq = function (el) {
    if (!el) return;
    el.innerHTML = MEMO_FAQ.map(function (f, i) {
      return '<details' + (i === 0 ? ' open' : '') + '><summary>' + f[0] + '</summary><div class="body">' + f[1] + '</div></details>';
    }).join('');
    var ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: MEMO_FAQ.map(function (f) { return { '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } }; }) };
    var s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
  };
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.js-count').forEach(function (e) { e.textContent = memoBox.count(); });
  });
  document.addEventListener('click', function (e) {
    var m = document.getElementById('gd-menu'); if (!m) return;
    var b = e.target.closest('.e-burger');
    if (b) { e.preventDefault(); var o = m.classList.toggle('open'); b.setAttribute('aria-expanded', o); return; }
    if (!e.target.closest('#gd-menu')) m.classList.remove('open');
  });
})();
