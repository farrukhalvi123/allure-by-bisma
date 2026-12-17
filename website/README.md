# Allure By Bisma — website

A one-page portfolio site for the salon. It shows services, packages, a portfolio, an about section and contact details. Bookings are sent to the salon on WhatsApp.

It is a static site: plain HTML, CSS and JavaScript, with no build step and no server code. Any static host can serve it, for example Netlify, Vercel, GitHub Pages, Cloudflare Pages or ordinary cPanel hosting. You can also open `index.html` straight from disk.

```
website/
  index.html          page structure
  css/styles.css      design (brand colours are at the top)
  js/config.js        business details: WhatsApp number, address, hours, socials, booking times
  js/content.js       services, packages, portfolio photos, about text
  js/api.js           data layer: the only place that loads content or sends bookings
  js/app.js           page behaviour (rendering, booking form, menu, filters)
  assets/img/         logo artwork, favicons and share image
  assets/gallery/     put portfolio photos here
```

## Before going live

1. **`js/config.js`**
   - Set `whatsappNumber` in international format with digits only, e.g. `923001234567`.
   - Set `phoneDisplay` and the social profile URLs.
   - Add each branch to `locations`. Include its full address, hours, Google Maps share URL, embed URL and exact latitude/longitude when available. Until an exact pin is provided, the site uses a Google Maps search for the business and area; this is not a verified pin.
2. **`js/content.js`**: replace the sample prices. Use `price: null` to show "On consultation".
3. **Portfolio**: copy photos into `assets/gallery/`, then set each item's `src`, e.g. `"assets/gallery/bride-01.jpg"`.
   - Portrait photos (4:5) look best.
   - Keep each photo under about 400 KB.
   - Tiles with no photo show a placeholder.
4. **About**: rewrite the paragraphs and highlights in Bisma's own words.

## Search visibility

The homepage targets people looking for a **beauty salon in Wah Cantt** and related services. The priority phrases are:

- beauty salon / makeup artist in Wah Cantt
- bridal makeup and bridal hairstyling in Wah Cantt
- party makeup, hair styling, facials and nail care in Wah Cantt

These are worked naturally into the page title, description, visible copy and local-business structured data. Do not add a `meta keywords` tag or repeat phrases unnaturally. The current one-page site can target its primary location; if the business opens in other towns, create a useful, distinct page for each branch rather than making several locations compete on one generic page.

The canonical URL and sitemap use `https://allurebybisma.com/`. After publishing, verify that this is the preferred HTTPS domain, then add the site to Google Search Console and submit `/sitemap.xml`. Keep the business name, address and phone consistent with the Google Business Profile; complete that profile with the exact map pin, hours, services, original work photos and a review-request process. Never publish guessed coordinates or fabricated reviews.

Use original, accurately described salon photos in the portfolio as they become available. Add a specific, descriptive alt text for each real image and keep image file sizes optimized. Keep the service names and location information accurate; SEO markup does not replace helpful content or a verified Google Business Profile.

## Service and package photos

The photos on the service cards, package cards and bridal banner are in `assets/img/photos/`. Each photo comes in two sizes:

- `name-640.webp` is the smaller version, used on phones.
- `name-1200.webp` is the larger version, used on bigger screens.

Both are cropped to 3:2, which is landscape, for example 1200 × 800.

In `js/content.js`, each service or package refers to its photo by base name, with a short description:

```js
image: { file: "signature-bride-red-lehenga-bridal-makeup", alt: "Bride in a red embroidered lehenga with gold jewellery and bridal makeup" },
```

**To replace a photo with one of Bisma's own:**
1. Crop it to 3:2 landscape.
2. Save it as two WebP files, `name-640.webp` and `name-1200.webp`, using any free converter such as squoosh.app.
3. Update `file` and `alt` in `js/content.js`. Use descriptive, hyphenated file names, because Google reads them.

To remove a photo, delete the `image:` line. The card then shows no photo.

**About the current photos:**
- They are free-licence stock photos from Unsplash. The Unsplash licence allows commercial use with no credit required.
- That licence doesn't allow suggesting that the people pictured endorse the salon.
- They show the kind of service offered and are **not** Bisma's own work, so keep them out of the Portfolio section.
- Original photos of real clients are better for trust and rank better in Google image search, so replace these with Bisma's own photos over time.

| File | Unsplash photo ID |
|---|---|
| bridal-banner-red-dupatta-gold-jewellery | photo-1617633150878-7df1d12a9a57 |
| hair-styling-soft-curls-salon | photo-1629397685944-7073f5589754 |
| makeup-artist-applying-eye-makeup | photo-1638628064365-f08ad0ec8245 |
| bridal-makeup-gold-jewellery-bride | photo-1736849544435-62169987e56c |
| facial-treatment-face-mask | photo-1570172619644-dfd03ed5d881 |
| manicure-nail-salon | photo-1632345031435-8727f6897d53 |
| lash-extensions-beauty-artist | photo-1718720410649-7524fcb0f0a5 |
| glow-up-skincare-facial | photo-1552693673-1bf958298935 |
| pamper-day-relaxing-facial-massage | photo-1741934023052-26baf5535088 |
| party-makeup-glam-lipstick | photo-1487412947147-5cebf100ffc2 |
| engagement-nikkah-soft-glam-makeup | photo-1747847471528-7b95ea7a4c39 |
| signature-bride-red-lehenga-bridal-makeup | photo-1760613129846-357d4b4ac931 |
| bridal-trio-traditional-bridal-look | photo-1721324807083-e9ddaa99310e |

## How booking works today

1. The visitor picks a service or package, a date and a time, and presses **Send booking on WhatsApp**.
2. WhatsApp opens with a ready-made message, for example:
   ```
   *Booking request — Allure By Bisma*
   Name: …
   Phone: …
   Service: Engagement Glam package (Party) — Rs. 25,000
   Preferred date: Wed, 2 Dec 2026
   Preferred time: 2:00 PM
   ```
3. The salon confirms the booking by replying on WhatsApp.

Every "Book" button and service row on the page pre-selects that item in the form.

## Adding a backend later

The page never touches data directly. Everything goes through `js/api.js`, so adding a server is a config change, not a rewrite.

1. Build two endpoints. Any stack works: Node/Express, Laravel, Django, Supabase, Firebase Functions and so on.

   | Method | Path | Request | Response |
   |---|---|---|---|
   | `GET` | `/api/content` | — | Same JSON shape as `window.ALLURE_CONTENT` in `content.js` |
   | `POST` | `/api/bookings` | Booking JSON, shown below | `201 { "id": "BK-1042", "status": "pending" }` |

   Booking JSON that the site sends:
   ```json
   {
     "name": "Ayesha Khan",
     "phone": "0300 1234567",
     "service": { "type": "package", "id": "engagement-glam", "name": "Engagement Glam package", "category": "Party", "price": 25000 },
     "serviceLabel": "Engagement Glam package (Party) — Rs. 25,000",
     "date": "2026-12-02",
     "dateLabel": "Wed, 2 Dec 2026",
     "time": "2:00 PM",
     "guests": 1,
     "notes": "",
     "source": "website",
     "createdAt": "2026-11-28T10:15:00.000Z"
   }
   ```
2. In `config.js`, set `backend.mode` to `"api"`. Set `baseUrl` too if the API is not served at `/api` on the same domain.
3. What changes in `"api"` mode:
   - Content is loaded from the server. If the server is unreachable, the site falls back to `content.js`.
   - Each booking is saved first. WhatsApp then opens with the booking reference included.
   - To skip WhatsApp, set `openWhatsAppAfterSaving: false`.

Natural next steps once there is a backend:
- an admin page to edit prices and packages
- a list of bookings with confirm and decline
- availability checks so customers can't double-book a slot
- a deposit payment

## Preview locally

Opening `index.html` directly works. To preview it as it will look when hosted, run this from the `website` folder:

```
python -m http.server 8765
```

Then open http://localhost:8765.
