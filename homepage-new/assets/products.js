/* Memo product data for the design preview.
   In Shopify this comes from the products themselves: tags (new, bestseller, vegan, gluten-free, dairy-free, egg-free),
   collection (core / seasonal / mini), variants (sizes and prices) and metafields (line, layers, panel colour).
   Components, allergens and sizes are copied from memocakery.co.nz (Dec 2026). */
var MEMO_PRODUCTS = [
  { id: 'kaya-toast-cakewich', name: 'Kaya Toast Cakewich', col: 'seasonal', tags: ['new'], color: '#E85248',
    line: 'Breakfast at a kopitiam, as a cake. Pandan sponge, kaya jam and Horlicks mousse, made to look like a kaya toast sandwich.',
    layers: ['Horlicks mousse', 'Pandan sponge', 'Kaya jam', 'Cream cheese whip', 'Burnt butter cremeux', 'Caramelised brown bread sprinkle'],
    allergens: 'Contains egg, dairy, gluten and gelatine.',
    sizes: [['Special size', 'Serves 4 to 6', 75]] },
  { id: 'ube-cream-cheese', name: 'Ube Cream Cheese', col: 'core', tags: ['new', 'bestseller'], rating: 4.9, reviews: 49, color: '#6E4FA0',
    line: 'Ube mousse, cream cheese spread and ube sponge. Sweet, a little nutty and, yes, really that purple.',
    layers: ['Ube mousse', 'Cream cheese spread', 'Ube sponge'],
    allergens: 'Contains egg, dairy, gluten and gelatine.',
    sizes: [['Medium', 'Serves 8', 85], ['Large', 'Serves 12', 99]] },
  { id: 'matcha-yuzu', name: 'Matcha Yuzu', col: 'core', tags: ['bestseller'], rating: 4.9, reviews: 49, color: '#6E8B3D',
    line: 'Matcha mousse with a bright yuzu cremeux on vanilla sponge. Earthy, then zesty.',
    layers: ['Matcha mousse', 'Yuzu cremeux', 'Vanilla sponge'],
    allergens: 'Contains egg, dairy, gluten and gelatine.',
    sizes: [['Medium', 'Serves 8', 85], ['Large', 'Serves 12', 99]] },
  { id: 'pistachio-knafeh', name: 'Pistachio Knafeh Chocolate', col: 'core', tags: ['bestseller'], rating: 4.8, reviews: 45, color: '#4E6B3A',
    line: 'Our take on the viral Dubai chocolate: pistachio kataifi filling and mascarpone cream in a dark chocolate shell.',
    layers: ['Mascarpone cream', 'Cocoa sponge', 'Pistachio kataifi filling', 'Peanut dark chocolate shell'],
    allergens: 'Contains nuts (peanut, pistachio), egg, dairy and gluten.',
    sizes: [['Special size', 'Serves 4 to 6', 75], ['Medium', 'Serves 8', 99]] },
  { id: 'dark-chocolate-almond', name: 'Dark Chocolate Almond', col: 'core', tags: ['bestseller'], rating: 4.9, reviews: 39, color: '#6B3F2A',
    line: 'Dark chocolate mousse, salted almond cream and a chocolate crunch, on cocoa sponge.',
    layers: ['Dark chocolate mousse', 'Salted almond cream', 'Chocolate coated crunch', 'Toasted almonds', 'Cocoa sponge'],
    allergens: 'Contains nuts (almond), egg, dairy, gluten and gelatine.',
    sizes: [['Medium', 'Serves 8', 85], ['Large', 'Serves 12', 99]] },
  { id: 'sesame-passionfruit', name: 'Sesame Passionfruit', col: 'core', tags: [], color: '#3A3A36',
    line: 'Toasty black sesame mousse with a sharp passionfruit cremeux, on brown sugar sponge.',
    layers: ['Sesame mousse', 'Passionfruit cremeux', 'Brown sugar sponge'],
    allergens: null,
    sizes: [['Medium', 'Serves 8', 85], ['Large', 'Serves 12', 99]] },
  { id: 'tiramisu', name: 'Tiramisu', col: 'core', tags: [], color: '#7A5236',
    line: 'Mascarpone marsala mousse over coffee, rum and Kahlua soaked lady fingers.',
    layers: ['Mascarpone marsala mousse', 'Soaked lady fingers', 'Vanilla sponge'],
    allergens: 'Contains alcohol, egg, dairy, gluten and gelatine.',
    sizes: [['Medium', 'Serves 8', 85], ['Large', 'Serves 12', 99]] },
  { id: 'opera', name: 'Opera', col: 'core', tags: ['gluten-free'], color: '#3B2A22',
    line: 'Almond joconde, coffee buttercream and dark chocolate ganache. Best at room temperature.',
    layers: ['Almond joconde sponge', 'Coffee buttercream', 'Dark chocolate ganache'],
    allergens: 'Contains nuts (almond), egg and dairy.',
    sizes: [['Medium', 'Serves 8', 85]] },
  { id: 'biscoff-mousse', name: 'Biscoff Mousse', col: 'core', tags: ['egg-free'], color: '#B5743A',
    line: 'Biscoff mousse and Biscoff cream cheese spread with a white chocolate crunch.',
    layers: ['Biscoff mousse', 'Biscoff cream cheese spread', 'White chocolate crunch', 'Vanilla sponge'],
    allergens: null,
    sizes: [['Medium', 'Serves 8', 85], ['Large', 'Serves 12', 99]] },
  { id: 'lychee-strawberry', name: 'Lychee Strawberry', col: 'seasonal', tags: [], color: '#D9677A',
    line: 'Lychee mousse and strawberry lychee jelly with white konjac pearls.',
    layers: ['Lychee mousse', 'Strawberry lychee jelly', 'Konjac pearls', 'Strawberry sponge'],
    allergens: null,
    sizes: [['Medium', 'Serves 8', 85], ['Large', 'Serves 12', 99]] },
  { id: 'mango-oat-milk', name: 'Mango Oat Milk', col: 'seasonal', tags: ['dairy-free'], color: '#E0A526',
    line: 'Mango oat milk mousse with mango jelly and coconut nata de coco. No dairy.',
    layers: ['Mango oat milk mousse', 'Mango jelly', 'Nata de coco', 'Oat milk vanilla sponge'],
    allergens: null,
    sizes: [['Medium', 'Serves 8', 85], ['Large', 'Serves 12', 99]] },
  { id: 'carrot-cheesecake', name: 'Carrot Cake Cheesecake', col: 'core', tags: ['vegan', 'dairy-free', 'egg-free'], color: '#C0703A',
    line: 'Vegan baked cheesecake on walnut carrot cake, with a caramel drizzle.',
    layers: ['Vegan baked cheesecake', 'Walnut carrot cake', 'Caramel drizzle'],
    allergens: 'Contains gluten and nuts (walnut).',
    sizes: [['Medium', 'Serves 8', 85], ['Large', 'Serves 12', 99]] },
  { id: 'chocolate-berry', name: 'Chocolate Berry Cake', col: 'core', tags: ['vegan', 'dairy-free', 'egg-free'], color: '#5B2A3A',
    line: 'Vegan chocolate cake and dark chocolate mousse with a blueberry boysenberry compote.',
    layers: ['Vegan chocolate cake', 'Vegan dark chocolate mousse', 'Blueberry boysenberry compote'],
    allergens: 'Contains gluten.',
    sizes: [['Medium', 'Serves 8', 85], ['Large', 'Serves 12', 99]] },
  { id: 'lychee-strawberry-mini', name: 'Lychee Strawberry Mini', col: 'mini', tags: [], color: '#D9677A',
    line: 'Our Lychee Strawberry, sized for two to four.',
    layers: ['Lychee mousse', 'Strawberry lychee jelly', 'Konjac pearls', 'Strawberry sponge'],
    allergens: null,
    sizes: [['Small', 'Serves 4', 65]] }
];
var MEMO_COLS = { all: 'All cakes', core: 'Core flavours', seasonal: 'Seasonal specials', mini: 'Mini cakes' };
var MEMO_DIETS = { vegan: 'Vegan', 'gluten-free': 'Gluten free', 'dairy-free': 'Dairy free', 'egg-free': 'Egg free' };
var MEMO_DIET_SHORT = { VG: 'vegan', GF: 'gluten-free', DF: 'dairy-free', EF: 'egg-free' };

/* shared bits: box count, toast, phone menu */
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
  window.memoPrice = function (p) { var lo = p.sizes[0][2]; return (p.sizes.length > 1 ? 'from $' : '$') + lo; };
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.js-count').forEach(function (e) { e.textContent = memoBox.count(); });
  });
  document.addEventListener('click', function (e) {
    var m = document.getElementById('gd-menu'); if (!m) return;
    if (e.target.closest('.e-burger')) { e.preventDefault(); m.classList.toggle('open'); return; }
    m.classList.remove('open');
  });
})();
