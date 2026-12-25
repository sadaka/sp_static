# SpiritualPetal Static Website

This is a plain HTML/CSS website designed for GitHub Pages.

## Files

- `index.html` — homepage
- `copper-bottle.html` — dedicated hammered copper water bottle page
- `incense-burner.html` — dedicated incense burner page
- `styles.css` — shared responsive styling
- `assets/` — product photographs and the supplied SpiritualPetal logo

## GitHub Pages

1. Create a GitHub repository, for example `spiritualpetal-website`.
2. Upload the contents of this folder to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Select **Deploy from a branch**.
5. Choose your main branch and `/ (root)`.
6. Save. GitHub will provide your Pages URL.

## Important

The eBay buttons currently use eBay search URLs so the site works immediately. Replace those URLs with your actual eBay listing URLs when your listings are ready.

The wellness language intentionally describes traditional Indian/Ayurvedic context rather than making medical treatment claims.


## SpiritualPetal catalogue and product support

This is a static, enquiry-led catalogue. It does not include a cart, checkout or online payment flow.

### Separate product pages
- `copper-bottle.html` — dedicated copper bottle story, use and illustrated cleaning/care steps.
- `incense-burner.html` — dedicated 2-in-1 brass burner parts, assembly, candle placement, solid incense vs. essence oil instructions, cleaning and printable manual.

### Adding another product
1. Add the product's optimised images to `assets/`.
2. Add one object to the `products` array in `products.json`. Set `slug`, `page` (for example `copper-yantra.html`), `name`, `category`, `image`, `short`, and `gallery` (an array of `[image path, caption]` pairs).
3. Create the matching standalone HTML page, using the copper or burner page as a layout reference. Write instructions specific to that product rather than reusing another product's manual.
4. The homepage product cards and scrolling gallery are populated automatically from `products.json`; no homepage HTML change is needed.

### Enquiry form
The Google Form is embedded in a modal on the homepage and product pages. It is loaded only when a visitor opens the form using an Enquiry / Support button.

### Burner manual
The supplied one-page PDF is stored at `assets/spiritualpetal-burner-manual.pdf` and is previewed and downloadable from the burner page.

## V4 image presentation update
- Homepage collection cards use compact, contained product photography.
- Homepage detail gallery is a small, horizontally scrolling strip of product images, not oversized product panels.
- Each product page now has an interactive image slider with next/previous controls, image counter, captions and selectable thumbnails. Slider images are driven by each product's `gallery` entries in `products.json`.

## V5 interaction and navigation update
- Product hero gallery images can be clicked to open a full-screen zoom viewer.
- Zoom viewer supports previous/next images, keyboard arrow navigation, Escape to close, and clicking the backdrop to close.
- Compact Copper bottle and Incense burner links remain visible in the sticky header while browsing, including on narrow mobile screens. The current product link is subtly highlighted.
- Header product links are generated from `products.json`, so newly added products automatically appear there; the horizontal link strip stays compact and scrollable.


Product pages: `copper-bottle.html`, `incense-burner.html`, and `copper-shri-yantra.html`. Product cards and gallery are driven by `products.json`.
