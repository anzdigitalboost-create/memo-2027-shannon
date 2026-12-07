# Memo web 2027 — Shannon's version

Shannon's working copy of the new Memo Cakery homepage design.
Forked from the original (Nuwan's design): https://github.com/gapdigital-dev/memo-2027
Edits here do not touch the original repo or its live page.

## Files
- `index.html`: the full homepage in one file (images and heading font built in). Open it in any browser. This is the same file that runs the live page.

## Links
- Shannon's live page: https://memo2027.gapdigital.co/ (the old github.io address redirects here)
  - Domain setup: CNAME record memo2027 → anzdigitalboost-create.github.io in SiteGround DNS for gapdigital.co (Site Tools → Domain → DNS Zone Editor), plus the CNAME file in this repo. To undo: delete that DNS record and the CNAME file.
- Shannon's repo: https://github.com/anzdigitalboost-create/memo-2027-shannon
- Original live page: https://gapdigital-dev.github.io/memo-2027/
- Original repo: https://github.com/gapdigital-dev/memo-2027 (dev by Nuwan C., Shopify lead)

## Changes from the original
- 2026-12-04 – calmer homepage:
  - Ribbon under the hero: the area below the wave is now the page colour, so the hero ends along the wave (no brown strip under the ribbon).
  - New order: hero → Our cakes → Google reviews → Cakes for every occasion → Why Auckland chooses Memo → photo + review → about → how to order → delivery → FAQ → final CTA.
  - Removed: second flavour ribbon, the two spinning stickers, 01–04 number pills, eyebrow tags (The menu / Why people choose Memo / Ordering is simple / FAQ), the cake counter and size note in the filter bar, the big red statement line.
  - Script heading font (Edu-camera) only on the hero H1, "Our cakes" and the final CTA. Other headings use Geist at one size.
  - Copy and SEO: title "Cakes in Auckland with Free Delivery | Memo Cakery" plus a meta description; H1 "Award-winning cakes in Auckland, made to share."; headings "Loved by Auckland cake lovers", "Cakes for every occasion", "Why Auckland chooses Memo", "Vegan, gluten-free and dairy-free", "Free cake delivery", "Order today, ready tomorrow.", "Free cake delivery in Auckland".
  - Why cards tilt less (±1.5°).
- 2026-12-04 – round 2 (client palette, coupon):
  - Palette: brand red changed to the client's red-orange #E85248 (was #C73E34); yellow #F2C230 kept; black blocks removed (why card 3 now pale pink, "Order Today" panel now pale pink with white step cards).
  - Ribbon under the hero is yellow; the area under it is white and runs into the Why panel (white, rounded at the bottom). A small script keeps the white fill inside the page column.
  - New order: hero → Why Auckland Chooses Memo → Our Cakes → Google reviews → 10% coupon → Cakes for Every Occasion → photo + review → about → how → delivery → FAQ → CTA.
  - New 10% first-order coupon block (idea from the Figma UI design, built in this page's style). Email form is not connected yet; offer must be confirmed with Memo.
  - Headings in Title Case.
- 2026-12-04 – round 3 (fewer frames, more cakes):
  - Hero: removed the "Did you get the memo?" tag (the ribbon already says it) and the Shop all cakes button.
  - Why cards: titles no longer break at hyphens (non-breaking hyphens); full card text restored.
  - Our Cakes: 12 cakes (added Mango Oat Milk (Dairy Free), Opera (Gluten Free), Matcha Yuzu Mini; images, prices and ratings from memocakery.co.nz). Filters follow the live site's categories and tags: Core flavours, Seasonal specials, Mini cakes, Fruit-based, Chocolate-based, Vegan and free-from. A cake can sit in several filters.
  - Fewer frames: product cards have no box (photo + text on the white panel), filter bar has no outer box, review section has no outer panel (white cards on the page colour).
  - Removed: Cakes for Every Occasion, Looks as Good as It Tastes + review card, the about bento ("A Little Reminder…"), and the final "Got a celebration coming up?" block.
- 2026-12-04 – round 4 (full-width bands, fewer buttons):
  - Every section now runs edge to edge as a full-width band with no rounded box around it: hero, Why, Our Cakes, reviews (cream band), coupon (red/pink strip), Order Today (white), delivery (map to the left edge, cream band), FAQ (white), footer (cream). Content stays in a centred column up to 1360px.
  - Inner boxes flattened: How steps are plain columns with a red top line; FAQ items are divider lines; delivery text sits on the band; coupon notches removed.
  - Buttons removed: floating "Order a cake" (order form still opens from the phone menu; the nav box button stays), "Start your order", "Review us on Google", footer "Order a cake", the Call button on the map. Instagram/Facebook in the footer are plain links.
- 2026-12-04 – round 5 (hero, headings, live content, map):
  - Hero: headline sits higher (centred in the photo, clear of the ribbon); the small paragraph under it is removed.
  - Chef Jiemin Aw has left Memo: her name is removed everywhere (meta description, hero, Why card). Why card 1 is now "10,000+ Cakes a Year" (from the live site's "10k+ cakes sold yearly").
  - "Why Auckland Chooses Memo", "Our Cakes" and the reviews heading share one script style and size, all centred. Filters centred on desktop.
  - Reviews heading renamed "Sweet Words from Our Customers", with the live site's line "Real reviews from real people…" underneath.
  - FAQ: all 8 questions from memocakery.co.nz, lightly edited (was 4). Delivery fee outside the zone is $1 per km (from the live FAQ). Footer email info@memocakery.co.nz.
  - Map: the red free-delivery line now pulses softly and a yellow light runs round it (CSS mask traced from the map image; turns off for reduced motion).
- 2026-12-05 – round 6 (photo-only banner, keyword H1):
  - Banner has no text now: just the cake photo and the ribbon. The dark brown shade at the bottom of the photo is gone (it was only there to make white text readable).
  - The H1 opens the first section, in place of "Why Auckland Chooses Memo": "The Yummiest Cakes in Auckland, Delivered Free", with a one-line subline. Built from the live site's ranking title ("Yummiest Cakes in Auckland - Free Delivery"); the live H1 itself is "FIRST TIMER FAVOURITE", which has no keywords.
  - Page title now matches the live site exactly: "Yummiest Cakes in Auckland - Free Delivery | Memo Cakery". Meta description rewritten from the live one.
- 2026-12-05 – round 7 (postcode check):
  - Delivery section has a "Check your postcode" box. Results: free / on the edge (call to check the street) / outside the zone ($1 per km) / not sure (call) / outside Auckland.
  - Postcode lists are in the script just before </body> (FREE, EDGE, OUT). They were drawn from the zone on the live site and the map; Memo must confirm them before launch. Edge postcodes: 0604 Titirangi, 0612 Henderson Valley/Swanson, 0618 Hobsonville/Whenuapai, 2102 and 2105 Manurewa.
- 2026-12-05 – nav hover: About us, Contact us and the Call link now turn into a white button on hover, the same as Shop and Useful info (they used to only change text colour).
- 2026-12-05 – round 8 (phone polish, checked at 360, 375 and 414 px):
  - Product cards: price and a small round "+" button on one row instead of a full-width red "Add to box" bar under every cake (screen readers still hear "Add to box").
  - Coupon: photo hidden on phones, red stub shorter.
  - Headings smaller on phones so the H1 and section titles sit on 2–3 lines; ribbon text slightly smaller.
  - No sideways scrolling at any of the three widths; phone menu checked.
- 2026-12-05 – round 9 (phone grid, shorter page):
  - Products on phones: two per row going down the page (was two rows scrolling sideways, which looked like four per row). First 6 cakes show, then a "Show all 12 cakes" link; filters show every match. Descriptions hidden on phones (name, rating, price, + stay).
  - Tighter spacing on phones: hero, Why cards, reviews, coupon, How, map (240px), delivery table, FAQ, footer.
- 2026-12-05 – menu icon now three lines (was two); no-cache meta tags so phones and in-app browsers fetch the latest version.
- 2026-12-05 – round 10: phones show the whole delivery map (no crop of the red line). FAQ cut to 6: removed "Can I walk in and buy a cake?" (no store yet) and "When will my cake be delivered?" (times are already in the delivery table).
- 2026-12-05 – FAQ: all questions start closed (the first one used to open by default).
- 2026-12-05 – ribbon text now scrolls left on its own (loops one phrase at a time so the join never shows); page scrolling still nudges it. Stops for reduced-motion users.

## Keeping in sync / sending changes back
- Pull new work from the original: `git fetch upstream && git merge upstream/main`
- Send a change back to the original: open a pull request from this repo to `gapdigital-dev/memo-2027`.

## Homepage New (design E, Memo's own file)

- Live: https://memo2027.gapdigital.co/homepage-new/
- Built from Memo's file "Memo-homepage-option-E.html" (sent 7 Dec 2026), used as is: same layout, photos, text and new-flavour switcher.
- Our changes: white fill under the yellow ribbon (the hero photo no longer shows below the ribbon ends); phone Menu button opens a small menu; "Your box" no longer wraps on phones; noindex and page title added.

## Collection and product pages (design drafts for Shopify)

- Collection: https://memo2027.gapdigital.co/homepage-new/shop/ (filters `?c=core|seasonal|mini`, `?diet=vegan|gluten-free|dairy-free|egg-free` or VG/GF/DF/EF).
- Product: https://memo2027.gapdigital.co/homepage-new/product/?p=ube-cream-cheese (any id from `homepage-new/assets/products.js`).
- Same look as design E (`assets/memo-base.css`), plus `shop.css` (collection and product) and `nav.css` (menu, footer, + buttons; shared by all three pages).
- Products, collections, prices, sizes, components, allergens, ratings and photos all come from memocakery.co.nz (7 Dec 2026): 19 cakes (5 core, 10 seasonal, 4 mini). Photos are the full-size originals in `assets/img/p/` (`<id>-1..n.jpg`, plus `<id>-card.jpg` at 900px for cards).
- Menu matches the live site: Shop all, Core flavours, Seasonal specials, Mini cakes (each with a dropdown of its cakes), About us, Contact us; the phone menu adds Useful info and Flavour archive.
- FAQ: the live site's 8 questions on the homepage, collection and product pages (with FAQPage structured data). The delivery answer no longer says free delivery.
- Collection page titles and intros follow the live category pages.
- Product page add-ons: the seasonal decoration is a design Memo's team puts on the cake (shown with a photo, +$5), selectable only between its dates (e.g. Christmas 8 to 22 December); in the 21 days before, it shows as "Available ..." and can't be picked. Photos go in the `img` field of `MEMO_SEASONS` (placeholder tile until Memo sends them). Preview with `?season=christmas|valentines|mothers|fathers`. Small extras (candles, number candle, gift card, mug) are chips. All items, dates and prices are examples to confirm. In Shopify: add-on products (or an add-ons app), dates in metafields.
- CSS/JS links carry `?v=` so phones and WeChat don't mix old and new files. After changing anything in `assets/`, run the version bump (scratch script `ver.py`, or edit the `?v=` numbers by hand).
- Product page delivery check: postcode in, zone and fee out. Draft zones $5 (central), $10 (North Shore, West, South), $15 (outer Auckland) in `MEMO_ZONES`; other postcodes are asked to call. The fee itself is charged at checkout. In Shopify: Shipping and delivery > Local delivery, one zone per price with the same postcodes.
- `+` button colour options to compare: `?plus=outline`, `?plus=ink` (default Memo red).
- "Add to box" (the round + on cards) only counts and shows a toast; there is no real cart here.

## Saved versions (do not edit)

- Animated-map homepage (free-delivery map with moving red line, postcode checker): https://memo2027.gapdigital.co/saved/map-homepage/ (git tag `map-homepage-2026-12-05`, commit 8132dae). Same page as the site root as of 7 Dec 2026.
- First design E rebuild (our hand-built version, sent to the client on 5 Dec): https://memo2027.gapdigital.co/saved/homepage-new-v1/ (git tag `homepage-new-v1-2026-12-05`, commit 9480674).
