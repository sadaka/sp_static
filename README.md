# SpiritualPetal static website

A static, GitHub Pages-compatible catalogue. Product details and product photography are maintained in one place: `products.json`.

## Structure
- `index.html` — homepage.
- `/<product-slug>/index.html` — extensionless product URLs, for example `/pure-copper-tortoise/`.
- `products.json` — single catalogue source for product names, routes, card details and all product image/gallery references.
- `header.js` — shared header and catalogue-driven Products dropdown, injected into each page from one template.
- `site.js` — homepage cards, home gallery, product image slider and enquiry modal behavior.
- `styles.css` — shared responsive styling. Header background: `#f2ebdb`.
- `assets/` — shared image and downloadable asset directory.

## Adding a product
1. Add optimized product photographs to `assets/`.
2. Add one product object to `products.json`, including `slug`, `page` (for example `/new-product/`), `image` and `gallery`.
3. Add the product's content page at `new-product/index.html` using the shared page template. Product images should not be hardcoded in that HTML; the hero gallery reads its images from `products.json`.
4. Add the route to `sitemap.xml`. The shared Products dropdown and homepage product cards populate automatically from the JSON catalogue.

## Clean URLs
GitHub Pages serves `slug/index.html` at `/slug/`, so no `.html` suffix or server rewrite rules are needed.

## Contact
The header enquiry link opens an email composition window addressed to `ask.goodthingsglobal@gmail.com`. Existing on-page enquiry forms remain available where present.

This is an enquiry-led static catalogue; it does not include checkout or online payments.
