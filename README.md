# thefznkhan — portfolio

Personal site of Faizan Khan. It is a dark, monochrome, single-page Next.js site, statically prerendered for SEO.

## Edit content

All copy and data live in `src/data/profile.ts`: experience, projects, skills, achievements and links.

- **Email:** set `person.email` to show the email buttons.
- **Resume:** the public PDF is `public/resume.pdf` and has no phone number. The version with a phone number stays in `doc/`. `person.resume = "/resume.pdf"` shows the Resume buttons.
- **Domain:** change `site.url` if you move off `thefznkhan.vercel.app`. The canonical URL, sitemap, robots and JSON-LD all read it.

## Develop

```sh
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # every route should be static (○)
```

## Background map

The hero background is New Delhi, rendered from OpenStreetMap data with [maptoposter](https://github.com/viperadnan-git/maptoposter) (MIT). It uses a custom copy of the `noir` theme with the background set to `#0a0a0a`, so the map blends into the page.

To regenerate it:

```sh
git clone https://github.com/viperadnan-git/maptoposter && cd maptoposter
# themes/portfolio_noir.json = themes/noir.json with "bg" and "gradient_color" set to "#0a0a0a"
uv run ./create_map_poster.py -c "New Delhi" -C "India" -t portfolio_noir -d 9000 -W 16 -H 9 --no-text --dpi 200 -o out/land
uv run ./create_map_poster.py -c "New Delhi" -C "India" -t portfolio_noir -d 7000 -W 9 -H 16 --no-text --dpi 200 -o out/port
cd -
node scripts/build-map.mjs <path>/out/land/*.png <path>/out/port/*.png
```

The script writes:

- `public/map/new-delhi{,-portrait}.{avif,webp}`, the landscape image for desktop and the portrait one for phones;
- `src/assets/og-map.jpg`, used by the generated Open Graph image.

## Deploy

Import the repo in Vercel. No environment variables are needed.
