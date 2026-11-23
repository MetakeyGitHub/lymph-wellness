# Lymph & Wellness

Premium editorial website for a Melbourne boutique wellness and body-care clinic, designed from the official Lymph & Wellness brand guidelines.

## Preview

```bash
npm install
npm run dev
```

## Production

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Optimised local imagery and self-hosted fonts (Nunito Sans; Cormorant Garamond for display, OFL, loaded through `next/font/local` from `app/fonts`)
- Vercel-ready metadata, sitemap, structured data and responsive layouts

Run `npm ci`, `npm run lint`, `npm run build`, then `npm test` before deployment. Tests inspect the production HTML, so build before testing.

## Booking and content

`app/_data/catalogue.json` is the verified public Zenoti catalogue (10 November 2026). Named offers must retain their exact item URL; do not substitute a generic booking homepage. Packs and memberships are purchases, while services and one-visit experiences are appointments. No completed booking or payment is recorded by this website.

The site search runs in the browser. Search terms, finder choices and enquiry values are not sent to analytics. FAQ prices are derived from the same catalogue. Recheck Zenoti whenever prices, availability, names or inclusions change.

## Optional analytics — activation requires account verification

Analytics stays disabled unless `NEXT_PUBLIC_GA_ENABLED=true` is set at build time. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` to the clinic-owned GA4 web stream ID. The legacy ID is `G-CVCY63HT5Q`; ownership and stream settings must be checked before activating it. Preview and localhost hosts never load Google Analytics.

Before enabling: verify the production web stream; disable Enhanced Measurement (including browser-history pageviews, outbound clicks, site search and form interactions), connected advertising/personalisation destinations and user-provided data collection; review data retention and access; then rebuild. Automatic event settings can expose full URLs or form context and bypass the deliberately limited manual event payloads.

The visitor must allow analytics before the Google script loads. Cookie settings in the footer allow withdrawal. Manual events are `page_view`, `booking_outbound`, `phone_click`, `email_click`, `directions_click`, `instagram_click`, `reviews_click` and `enquiry_draft_prepared`. Page views use a fixed homepage URL and a broad `page_section`; no treatment slug, search query, link URL, item ID, form value or identity is sent. Booking events only distinguish appointment, session pack, membership or gift card and header/footer/content placement.

After activation, verify accepted/refused consent and withdrawal in the browser and confirm receipt in GA4 Realtime/DebugView. Register `page_section`, `destination_type` and `link_placement` as event-scoped dimensions if useful. Booking clicks and email drafts are intent signals, **not completed bookings, submitted leads or revenue**. Completed conversion reporting requires a separately verified Zenoti-side integration.

## Search and release checks

The canonical production host is `https://www.lymphandwellness.com.au`. The sitemap is `/sitemap.xml`, robots is `/robots.txt` and the 1200×630 branded social image is `/share-image`. Search and legal pages are intentionally excluded from indexing. Existing location URLs are retained; review their real Search Console traffic before merging or redirecting overlapping pages.

Google Search Console and Business Profile require clinic-owned account access. Verify ownership, submit the sitemap, inspect core URLs and review indexing and performance. Keep Business Profile hours, category, website, appointment link and address aligned with the website. Structured data and content improvements do not guarantee a ranking or rich result.

Production uses the Vercel `lymph-wellness` project in the `meta-key` team. Stage a production build with `vercel deploy --prod --skip-domain`, verify it, then promote that exact deployment. Deploy from a clean tracked checkout to exclude unrelated local files and audit evidence. Record the previous production URL for rollback.

`minimatch` is overridden only under `@typescript-eslint/typescript-estree` to 11.0.5 to address the npm-reported glob amplification advisory. Re-evaluate this override when upgrading typescript-eslint; lint and production builds are checked with it.

The legacy minimatch 3 branch also pins brace-expansion 1.1.21 through an override to address its published denial-of-service advisories. Neither override affects the visitor runtime.

## Browser regression tests

Run `npx playwright install chromium webkit` once, then `npm run build && npm run test:e2e`. The suite covers new and returning visitors, every finder combination, post-operative guidance, whole-row offer clicks, packs, memberships, gifting, search, navigation, keyboard controls, reduced motion, form validation and automated accessibility scans. It runs desktop Chromium, desktop WebKit and an iPhone 13 WebKit profile. These are simulated visitor scenarios, not independent human participants or a physical iPhone test.

Booking tests intercept the outbound request and assert the exact verified catalogue URL without creating an appointment or payment. They verify the website handoff, not Zenoti checkout completion. Run against production with `PLAYWRIGHT_BASE_URL=https://www.lymphandwellness.com.au npm run test:e2e`. Live tests preserve all security headers. The local HTTP fixture removes only CSP upgrade-insecure-requests so WebKit can load localhost assets; production CSP is unchanged. Safari keyboard tests use Option-Tab, its default all-controls navigation shortcut.

The HTML report is `playwright-report/index.html`; machine-readable results are `test-results/results.json`. Neither generated directory is committed or linted. Automated axe checks supplement visual and keyboard review; passing them does not certify full WCAG conformance.

## Editorial care and visit guides

`/compare-treatments` compares ten current lymphatic, facial and EMS appointments. Names, prices, durations and booking URLs come from the shared catalogue; editorial inclusion notes live in `app/_data/comparisons.ts`. The same component appears on the three treatment landing pages. Do not infer treatment-area coverage or added techniques from a longer appointment. `/your-first-visit` collects practical preparation, arrival, comfort and follow-up guidance. Unverified parking, access and arrival-time requirements are referred to the clinic. Both routes are included in search, the sitemap, footer and relevant visitor flows. The architectural SVG artwork is decorative and is not an anatomical diagram.

## Design system

Styles live in two files. `app/site.css` holds structural rules for the inner page templates. `app/design.css` is the design layer: tokens, typography, buttons, header, footer, homepage and motion. Change colour, type or spacing in the `:root` tokens at the top of `design.css` first.

The visual language is drawn from the clinic itself: arches frame photography (`--arch`), a serif display voice carries headings with italic emphasis via `<em>`, and one clay accent (`--clay`) stands in for the cove lighting. Clay passes AA on ivory only; on darker surfaces `--accent` switches to sand. Keep clay to display text and decoration.

The homepage treatment menu uses native disclosures and the shared catalogue for every price, duration and exact booking destination. Keep the complete searchable catalogue on `/services`. The official monogram appears as static, low-opacity CSS backgrounds in the finder panel, membership story and footer introduction; keep it decorative and preserve the original SVG artwork. The mobile hero uses compact spacing to show the clinic photograph within the opening screen. Promotional banners should only be added for verified, current offers with an expiry.

Motion is CSS only. Entrance animations use scroll-driven timelines where supported and are removed under `prefers-reduced-motion`. `OpenStatus` and `HoursList` read the regular hours in `app/_data/site.ts` in Melbourne time; they do not know about public holidays or one-off closures, so keep that data current.

Client reviews and star ratings are intentionally absent. Testimonials are restricted when advertising regulated health services in Australia (the catalogue includes acupuncture); take advice before adding any.


### Client media (19 November 2026)

The two client-supplied Dropbox collections were visually reviewed: 105 image files and 27 videos (including duplicates). The website uses 18 selected photographs and six silent clips, plus video posters. `MEDIA_REVIEW.json` records source filenames, optimized outputs and placements. Full originals, contact sheets and video frame reviews are retained outside the repository under `../audit/2026-11-19/media-review/`.

Images are auto-oriented, metadata-stripped WebP assets (up to 1600 × 2000), served responsively through Next Image. Films are 720p portrait H.264 MP4 with fast-start metadata and no audio, rendered by the server component `ClinicFilm` with native controls, `playsInline`, a poster and `preload="none"`. They do not autoplay, including for reduced-motion visitors, and add no player library or client JavaScript. Descriptive text accompanies each silent film.

Use equipment footage only for the equipment shown. Gathering imagery is labelled as clinic life, not an appointment inclusion. Interior photographs on hands-on treatment pages are identified as clinic interiors. Do not relabel roller or compression footage as manual lymphatic drainage or EMS. The private email screenshot, unrelated workplace material, personal family photographs and redundant shots were not published.

Run `npm run build && npm test && npm run test:e2e` before deployment. `tests/e2e/clinic-media.spec.ts` checks real video decoding and posters in Chromium, desktop WebKit and iPhone WebKit, confirms no video request before playback, and checks contextual photography loading. Browser emulation does not substitute for a physical-device check.
