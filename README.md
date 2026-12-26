# POSBright marketing site

Static promotional site for **POSBright** - the shop POS, inventory and venue booking product in `D:\Sample Projects\ShopInventory`.

This folder is a **separate project**. It does not depend on the frontend or backend apps.

## Open locally

From this folder:

```powershell
npx --yes serve -l 4173
```

Then open [http://localhost:4173](http://localhost:4173).

You can also double-click `index.html`, or run `start index.html`.

## What’s included

- Landing page for two business types: **Retail** (POS, stock, installments) and **Booking** (play areas, courts, party rooms, gaming)
- Product tour with a Retail / Booking switch
- Light and dark marketing themes, with a switch in the top-right corner
- Real product screenshots in the current dark theme
- Demo buttons open the app at [https://app.posbright.com](https://app.posbright.com)
- Contact email `info@posbright.com`

## Deploy

Upload the whole folder (keep `index.html`, `css`, `js`, `images`) to any static host:

- Netlify, Cloudflare Pages, GitHub Pages, or a normal web server

No build step.
