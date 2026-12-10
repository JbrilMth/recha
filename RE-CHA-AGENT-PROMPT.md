# Build the Rè chá tea website

Build a complete, responsive Next.js storefront concept for **Rè chá**, a modern loose-leaf tea brand. Work in my existing project folder named `webapp`. Inspect its files and follow its routing, build and package-manager conventions. Implement the pages and interactions, then test the result locally.

## Read the visual reference

Open `reference/website-reference.webp` and inspect every image under `public/re-cha/`. The screenshot's strongest decisions are its split first screen, tightly packed color-block product shelf, close-up ingredient photography, editorial promotions, tall browsing panels, alternating light and dark backgrounds, and large footer wordmark. Follow that rhythm and the way images are framed. Build an original Rè chá layout with the tea range, warm ivory, dark plum, a lime accent, and the new photography. Use a cream editorial panel next to the photo in the hero, a dark plum section for the leaves, and a wider asymmetric tasting spread. Set all visible UI, headings and captions in real HTML.

## Art direction

- Warm ivory matte paper `#F8F4E9`, dark plum ink `#261930`, sage-lime `#BEDB69`, apricot `#F2AA74`, and lemon `#F5D967`. Use the plum for text on the brighter cards. Reserve lime for primary buttons on dark sections.
- Use a bold modern display family such as Bricolage Grotesque at a heavy weight for headlines and a clear sans such as DM Sans for body and controls. Let the headline weight and the product art set the tone. The pack already carries the double steam ribbon. Use that simple shape sparingly around the site to connect it to the packaging.
- Write the brand **Rè chá**, with the grave accent in **Rè** and the acute accent in **chá**. Develop the oversized site wordmark as text so it scales and remains readable.
- Use square edges, short dark rules, narrow utility strips, strong image crops, and tight product gutters. Design with solid backgrounds and use photographed texture for depth. Keep copy concise and practical.

## Homepage

1. **Navigation and hero.** Start with a thin plum utility strip that reads “Loose-leaf tea for every kind of cup.” On the ivory navigation row, keep the Rè chá wordmark small and place “Shop”, “Brew guide”, and “Our approach” beside it, with a working bag control at the far right. The hero uses an asymmetric split, approximately 5/12 for text and 7/12 for the photo. On the left set **“GOOD LEAVES.”** over **“BIG FLAVOR.”** on wide desktop, with “Three loose-leaf blends, from floral green tea to warming ginger.” Add “Shop the teas” and a secondary “Find your cup” link. On the right use `home/tea-hero.webp` as an edge-to-edge image. Keep the pack faces, cup and important foreground props within the crop. Pale background and dark headline give the first screen its own character. Keep the hero photo panel at least 5:4 on desktop and close to its natural 3:2 ratio on mobile. On mobile, put the image under the compact text at full width. Use a slim plum strip after the hero with three useful jumps, “Green tea”, “Oolong”, and “Herbal”.

2. **Product shelf.** Headline **“Pick your pour.”** Show four adjacent editorial tiles on desktop. Put the name and one-line tasting note above the transparent packshot, then put the product link and add button below. Keep the tea pouches at the same visual height and let the sampler box naturally sit wider and lower. Use warm ivory for the sampler, pale lime for Jasmine Green, pale apricot for Roasted Oolong, and pale lemon for Ginger Lemongrass. Keep the backgrounds a little lighter than the packaging so the pouch edges are visible. Order them Jasmine, Oolong, Ginger, Sampler. Add compact “All”, “Tea”, and “Herbal” filters. The sampler is shown under “All”. At tablet size use two columns, and give mobile a horizontally swipeable snap row with a visible next-card edge and labeled previous/next controls. Let keyboard focus advance to every product and keep all titles and buttons fully readable.

   | Product | Asset under `/re-cha/products/` | Short tasting note |
   | --- | --- | --- |
   | Jasmine Green | `jasmine-green.webp` | Soft jasmine and fresh green tea. |
   | Roasted Oolong | `roasted-oolong.webp` | Toasted and rounded. |
   | Ginger Lemongrass | `ginger-lemongrass.webp` | Bright citrus and a warm ginger finish. |
   | Discovery Set | `discovery-set.webp` | One way to try all three. |

3. **Ingredient gallery.** Use deep plum, cream text and the heading **“Start with the leaf.”** Pair a short introduction with four tightly arranged square photos. Use `home/ingredient-green-tea.webp` for green tea leaves, `home/ingredient-jasmine.webp` for jasmine blossoms, `home/ingredient-oolong.webp` for rolled oolong, and `home/ingredient-ginger-lemongrass.webp` for ginger root and lemongrass stalks. Label each directly below the crop, with a short line on how its flavor comes through. At desktop they're four across, at mobile two across. Each photo fills its square consistently.

4. **Discovery Set promotion.** Use a warm-ivory offset feature led by the photograph on the left, with text and **“Three teas. One good starting point.”** on the right. Use `home/discovery-lifestyle.webp`, which shows the set opened beside the tea. “Explore the Discovery Set” goes to the actual set product detail. Keep the box and contents readable in a 3:2 frame. Use the promotion's image and copy to explain the assortment. Display an offer only when a real offer is supplied.

5. **Brewing gallery.** Use **“Scoop. Steep. Sip.”** Create a short horizontal row of three tall panels cut from the supplied photos `home/brew-scoop.webp`, `home/brew-steep.webp`, and `home/brew-sip.webp`. Treat the row as a manual strip on mobile, with a peek of the next frame. Caption each panel below the image with simple brew actions. Use them as still photography. Keep each subject visible and only add navigation where there's overflow. The “Brew guide” link goes here.

6. **Tasting guide.** Give the page a quieter plum section with **“Find your cup.”** Provide an accessible, compact table comparing only these three teas. Use columns Jasmine Green, Roasted Oolong and Ginger Lemongrass, and rows style, tasting notes, and a “View tea” action. Style values are green tea, roasted oolong and herbal infusion. Derive notes and links from the same product data as the shelf. At narrow widths, make the content readable as stacked columns or a clearly labeled swipe area. Keep the DOM in a logical reading order.

7. **Brand story and FAQ.** Pair `home/tea-tasting.webp` with an original short note under **“For the daily cup.”** Use the photo as a tasting scene. Follow with a light section containing three practical questions with answers covering loose-leaf format, what's inside the Discovery Set, and storing tea. Answer from the product concept. Keep storage guidance general and avoid fixed brewing temperatures, origin, certifications, or package weights until confirmed. Give every accordion visible keyboard focus and correct expanded-state semantics.

8. **Footer.** Set a large inclusive **Rè chá** wordmark on plum with enough line height and top padding to show both accents. Below, link to real sections in two modest columns. Use a visible, labeled email field only when an existing signup integration is configured. Otherwise use a “Find your cup” footer link to the tasting guide.

## Storefront behavior

- Create a typed product catalog with one record per tea and one for the Discovery Set. Use it for filtering, product pages or accessible product detail overlays, the tasting guide, and the bag. Use clean slugs such as `jasmine-green`. Keep the supplied tasting notes editable in one place.
- Build a working bag drawer with add, remove, quantity, empty state, and local persistence. In preview, call the items “Your tea selection” and use “Keep browsing” or a “Copy selection” action when real commerce is still unconfigured. Enable prices, payment or placing orders only when real catalog and commerce settings are provided. Focus returns to the opener after closing.
- Display verified product facts, prices, claims, and promotion terms from catalog data when supplied. Include customer ratings and retailer links only when there are genuine records. Use the local product catalog and local bag storage for the preview.
- Use current local project conventions for responsive images. Prioritize the hero, lazy load below-fold imagery and reserve aspect ratios to avoid layout shifts. Keep pouch images transparent with `object-fit: contain`. Give every photograph meaningful alt text and every interactive control a visible focus state. Respect reduced motion. Set unique page metadata and a simple brand favicon.

## Verify before handing it back

Run the existing lint and build checks and inspect the homepage at roughly 1440, 1024, 768, 390, and 360 px. Check the split hero, the image crop on mobile, the accents in Rè chá, product pack scale, readable tasting guide, and the rhythm of light and dark sections. Test filters, full product details, horizontal navigation, focus, and bag persistence through a reload. Compare the supplied reference for pacing and overall image usage. Report the completed experience and which settings are needed for launch.
