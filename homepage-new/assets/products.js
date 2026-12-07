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
  all: ['All cakes | Memo Cakery, Auckland', 'Every cake is made to order in our Newmarket kitchen. Order by midday for tomorrow, then choose pickup or delivery at checkout.'],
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
