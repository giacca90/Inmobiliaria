# Estades Merce

Static, multilingual vacation-rental website built with Astro. The site includes the agency home page and one detail page for each of the three properties.

## Run locally

```sh
npm install
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

The static output is written to `dist/`. Set `SITE_URL` to the final HTTPS domain before building so canonical URLs, sitemap, `robots.txt`, and social preview links use the production host. `.env.example` shows the expected value. Social previews use branded 1200×630 JPEG cards in `public/images/social-*.jpg`; the images must be publicly accessible to social crawlers.

## Localized URLs

Spanish is the default language at `/`. Catalan, English, French, Italian, German, Dutch, and Russian pages use `/ca/`, `/en/`, `/fr/`, `/it/`, `/de/`, `/nl/`, and `/ru/` prefixes. Property slugs stay stable across translations, for example `/villa-cala-del-rey/` and `/it/villa-cala-del-rey/`.

The translations and property facts are in `src/data/content.ts`. Property photos are stored locally in `public/images/` as WebP files. The SVG favicon, ICO fallback, and Apple touch icon are served from `public/`.

Property descriptions and amenities are based on the public Airbnb listings. Detail pages include locally served photo galleries and lazy-loaded Google Maps embeds. Airbnb only shows an approximate area publicly, so the maps point to the listed neighbourhood rather than revealing or guessing a private street address.

## Contact and listings

The call links go directly to Merce at `+34 619 08 96 43`. Each property page links to its corresponding Airbnb listing for reservation details.

## Appearance

The site supports light and dark themes. Visitors can switch themes from the header; their choice is saved in the browser and takes precedence over the device color preference. If no choice has been saved, the site follows the device setting.
