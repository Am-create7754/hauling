# IronRidge Hauling & Transport — demonstration website

A complete, responsive marketing site for a **fictional** Houston dump-truck and construction-hauling company, built as a design proposal for real trucking businesses.

> All business details — phone, email, address, USDOT/MC numbers, fleet specs, service areas and testimonials — are **sample content**, visibly marked as such in the UI. Replace them before using this for a real company.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

Stack: React 19 · Vite · Tailwind CSS v4 · Framer Motion · Lucide · React Router · Leaflet (react-leaflet).

## Adapting it for a real business

Almost everything lives in **`src/data/businessData.js`**:

| What | Where |
| --- | --- |
| Name, tagline, phone, email, address, hours | `business` |
| USDOT / MC numbers | `business.credentials` (set `isPlaceholder: false` once verified) |
| Google Business Profile, social links | `business.googleProfileUrl`, `business.social` (empty = shown as "pending") |
| Services, fleet + specs, differentiators, steps | `services`, `fleet`, `differentiators`, `steps` |
| Service areas + map coordinates | `serviceAreas` |
| Testimonials | `testimonials` — replace with genuine, permission-granted reviews and remove the demo labels |
| Gallery | `gallery` |

Also update the JSON-LD block, title and meta tags in `index.html`.

### Quote form

`src/lib/quoteService.js` simulates submissions by default (the success screen says so). Set `VITE_QUOTE_ENDPOINT` (see `.env.example`) to POST submissions as JSON to Formspree, a serverless function or a CRM webhook.

### Map tiles

The service-area map uses OpenStreetMap's standard tiles with a CSS dark treatment. OSM's tile servers are for light use; for a busy production site switch the `TileLayer` URL in `src/components/ServiceMap.jsx` to a keyed provider (MapTiler, Stadia, CARTO).

## Media

All photography and video come from [Pexels](https://www.pexels.com) (free licence) and are hosted locally:

- `public/media/hero-*.mp4` — a graded, 18-second edit of three Pexels clips (gravel loading, excavator loading an articulated truck, an American dump truck unloading), with 1080p, 720p and 540×960 portrait (mobile) renditions, no audio, plus posters.
- `public/images/*.webp` — 1600px and 800px (`-sm`) WebP renditions served with `srcset`.

To swap the hero footage, replace the three MP4s and two posters with files of the same names (keep them short, muted, and under ~4 MB for desktop).
