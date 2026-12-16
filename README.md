<p align="center"><img src="assets/brand/furniz-lockup.svg" alt="Furniz Documentation" width="480"></p>

<p align="center">
  <a href="https://furniz.dakidarts.com"><img src="https://img.shields.io/badge/docs-furniz.dakidarts.com-b0602c?style=flat-square&logo=readthedocs&logoColor=white" alt="Documentation site"></a>
  <img src="https://img.shields.io/badge/version-1.0.0-b0602c?style=flat-square" alt="Version 1.0.0">
  <img src="https://img.shields.io/badge/Django-5.2-0C4B33?style=flat-square&logo=django&logoColor=white" alt="Django 5.2">
  <img src="https://img.shields.io/badge/Python-3.14-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python 3.14">
  <img src="https://img.shields.io/badge/languages-EN%20FR%20ES%20DE%20PT%20AR-6d665c?style=flat-square" alt="Six languages including Arabic RTL">
  <img src="https://img.shields.io/badge/tests-Django%20suite%20green-3d6b4f?style=flat-square&logo=checkmarx&logoColor=white" alt="Tested with Django's test suite">
  <img src="https://img.shields.io/badge/license-commercial-1c1a17?style=flat-square" alt="Commercial license">
  <a href="https://demo-furniz.dakidarts.com"><img src="https://img.shields.io/badge/demo-live-3d6b4f?style=flat-square&logo=googlechrome&logoColor=white" alt="Live demo"></a>
</p>

<p align="center"><img src="assets/shots/home.png" alt="The Furniz storefront home page" width="880"></p>

# Furniz Documentation

The buyer manual for **Furniz**, a complete single-vendor furniture storefront, service studio and visual CMS built with Django. It is a static HTML site - no build step, no framework, no external fonts or trackers - published at **[furniz.dakidarts.com](https://furniz.dakidarts.com)** and shipped alongside the product.

It covers installation, configuration, the Content Studio, the visual Email and Banner studios, day-to-day use of every console app, licensing and deployment - with real screenshots of the running app throughout.

## Highlights

- **Visual Content Studio** - three-pane page builder with a section library of 53 previewed blocks, layers tree, device preview, schema-driven inspector, autosave, undo/redo, command palette, revisions and lock-aware conflict handling.
- **SEO &amp; Theme in the left rail** - edit search title, meta description, canonical URL, social image, robots, sitemap and search visibility with a live search preview; tune light/dark design tokens, fonts, base size and radius.
- **Email Studio** - a block editor for every transactional and campaign email: 17-block library, media-library image picker, rich text, live device preview, rendered gallery previews, event-key overrides and send telemetry.
- **Banner Studio with popups** - six strip and popup templates with images or YouTube/Vimeo/MP4 video, rich copy, delay, frequency, path targeting, live preview and honest impression/click/dismissal telemetry.
- **Media library** - folders, search, sort, drag-and-drop upload, protected bulk actions, usage tracking, a right-side telemetry/actions drawer, local disk or S3 + CloudFront URLs, and a local-to-CDN sync.
- **Commerce that settles correctly** - Stripe, PayPal, Flutterwave and offline payments with verified webhooks, full/partial refunds, payment health page, retries, receipts and reconciliation totals.
- **Customer account desk** - a designed left-nav account area with profile photo upload/remove, orders, wishlist, addresses, notifications, support, active sessions, JSON data export and account deletion.
- **Six languages, Arabic RTL** - hand-written catalogues for English, French, Spanish, German, Portuguese and Arabic.

## Manual pages

| Page | What it covers |
| --- | --- |
| [Home](index.html) | The tour: storefront, console, Studio, and what ships. |
| [Features](features.html) | Everything included: CMS, Email & Banner studios, commerce, services, media, analytics. |
| [Install](installation.html) | Requirements, the virtualenv, database, first run, demo data. |
| [Configure](configuration.html) | Brand, theme, integrations, languages, storage. |
| [Content Studio](studio.html) | The three-pane editor, section library, SEO, theme, devices, publishing. |
| [Using Furniz](using-the-app.html) | The console app by app, from orders and email to popups and media. |
| [Licensing](licensing.html) | Dakidarts, Codester and Demo editions; activation and domain binding. |
| [Deploy](deployment.html) | Gunicorn, Nginx, PostgreSQL, S3/CloudFront, and the VPS kit. |
| [FAQ](faq.html) | The questions buyers actually ask. |
| [Changelog](changelog.html) | What changed, release by release. |

## Screenshot gallery

Every image below is the running application, not a mockup.

| | |
| --- | --- |
| ![The staff overview](assets/shots/dashboard.png) <br> *The staff overview with real counters* | ![The Content Studio](assets/shots/studio.png) <br> *The Content Studio: layers, preview, inspector* |
| ![SEO & sharing rail](assets/shots/studio-seo.png) <br> *SEO & sharing with a live search preview* | ![The section library](assets/shots/studio-library.png) <br> *The section library with live visual previews* |
| ![Email Studio gallery](assets/shots/email-studio.png) <br> *Email Studio: rendered previews for every template* | ![Email block editor](assets/shots/email-editor.png) <br> *The visual email block editor* |
| ![Banner Studio](assets/shots/banner-studio.png) <br> *Banner Studio editing an invitation popup* | ![The media library](assets/shots/media.png) <br> *The media library with search, sort and storage status* |
| ![Media drawer](assets/shots/media-drawer.png) <br> *The media telemetry and actions drawer* | ![The account desk](assets/shots/account.png) <br> *The redesigned customer account desk* |
| ![An order](assets/shots/orders.png) <br> *An order: payments, timeline and shipments* | ![The product workbench](assets/shots/content.png) <br> *The product workbench: filters, thumbnails, bulk actions* |
| ![A campaign](assets/shots/newsletter-campaign.png) <br> *A campaign: schedule, preview, retry failed* | ![Analytics](assets/shots/analytics.png) <br> *Analytics from first-party rollups* |
| ![A product page](assets/shots/product.png) <br> *A product page on the storefront* | ![A service engagement](assets/shots/services.png) <br> *A service engagement workspace* |

## Run it locally

The site is plain HTML, so any static server works:

```bash
cd documentations
python -m http.server 8070
# open http://127.0.0.1:8070
```

Opening `index.html` directly from disk mostly works too, but a server keeps relative links and the search index behaving exactly like production. The manual includes a light/dark theme switch, instant search, screenshot lightbox, copyable code blocks and a print/PDF layout - all self-hosted, with no external requests.

## Structure

```text
documentations/
  index.html, features.html, ...   Generated manual pages
  assets/css/docs.css              Design system (light + dark, sharp corners)
  assets/js/docs.js                Theme toggle, search, lightbox, copy, nav
  assets/shots/                    Real screenshots used across the manual
  assets/brand/, assets/fonts/     Brand lockup and self-hosted fonts
  search-index.json, sitemap.xml   Generated for the deployed site
```

The pages are generated by `scripts/build_documentation.py` in the application repository; edit the docs shell or page copy there and rebuild. Do not hand-edit the generated HTML.

## Deploy

The site is served from this repository root by static hosting at **furniz.dakidarts.com** (`_headers` and `robots.txt` are part of the deployment). Nothing needs compiling: push the HTML, assets and JSON index together.

## Related repositories

| Repository | What it is |
| --- | --- |
| [furniz-webapp](https://github.com/dakidarts/furniz-webapp) | The Django application itself. |
| [furniz-docs](https://github.com/dakidarts/furniz-docs) | This manual, published at furniz.dakidarts.com. |
| [demo-furniz.dakidarts.com](https://demo-furniz.dakidarts.com) | The read-only demo installation. |

## License

Furniz is commercial software sold by Dakidarts - see [Licensing](licensing.html) for the Dakidarts, Codester and Demo editions. The template and documentation may not be redistributed outside the terms of the purchase.

<p align="center"><sub>Furniz - furniture for the way you live. Built by <a href="https://dakidarts.com">Dakidarts</a>.</sub></p>