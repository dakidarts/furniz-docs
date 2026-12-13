<p align="center"><img src="assets/brand/furniz-lockup.svg" alt="Furniz Documentation" width="480"></p>

<p align="center">
  <a href="https://furniz.dakidarts.com"><img src="https://img.shields.io/badge/docs-furniz.dakidarts.com-b0602c?style=flat-square&logo=readthedocs&logoColor=white" alt="Documentation site"></a>
  <img src="https://img.shields.io/badge/version-1.0.0-b0602c?style=flat-square" alt="Version 1.0.0">
  <img src="https://img.shields.io/badge/Django-5.2-0C4B33?style=flat-square&logo=django&logoColor=white" alt="Django 5.2">
  <img src="https://img.shields.io/badge/Python-3.14-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python 3.14">
  <img src="https://img.shields.io/badge/license-commercial-1c1a17?style=flat-square" alt="Commercial license">
  <a href="https://demo-furniz.dakidarts.com"><img src="https://img.shields.io/badge/demo-live-3d6b4f?style=flat-square&logo=googlechrome&logoColor=white" alt="Live demo"></a>
</p>

<p align="center"><img src="assets/shots/home.png" alt="The Furniz storefront home page" width="880"></p>

# Furniz Documentation

The buyer manual for **Furniz**, a single-vendor furniture storefront and studio built with Django. It is a static HTML site - no build step, no framework - published at **[furniz.dakidarts.com](https://furniz.dakidarts.com)** and shipped alongside the product.

It covers installation, configuration, the Content Studio, day-to-day use of every console app, licensing, and deployment, with real screenshots of the running app.

## Pages

| Page | What it covers |
| --- | --- |
| [Home](index.html) | The tour: storefront, console, Studio, and what ships. |
| [Features](features.html) | Everything included: CMS, commerce, services, newsletter, analytics. |
| [Install](installation.html) | Requirements, the virtualenv, database, first run, demo data. |
| [Configure](configuration.html) | Brand, theme, integrations, languages, storage. |
| [Content Studio](studio.html) | The three-pane editor, section library, devices, publishing. |
| [Using Furniz](using-the-app.html) | The console app by app, from orders to support. |
| [Licensing](licensing.html) | Dakidarts, Codester and Demo editions; activation and domain binding. |
| [Deploy](deployment.html) | Gunicorn, Nginx, PostgreSQL, S3, and the VPS kit. |
| [FAQ](faq.html) | The questions buyers actually ask. |
| [Changelog](changelog.html) | What changed, release by release. |

## Screenshot gallery

A quick look at what ships - each one is the running app, not a mockup.

| | |
| --- | --- |
| ![The staff overview](assets/shots/dashboard.png) <br> *The staff overview with real counters* | ![The Content Studio](assets/shots/studio.png) <br> *The Content Studio: layers, preview, inspector* |
| ![The section library](assets/shots/studio-library.png) <br> *The section library with visual previews* | ![The product workbench](assets/shots/content.png) <br> *The product workbench: filters, thumbnails, bulk actions* |
| ![An order](assets/shots/orders.png) <br> *An order: payments, timeline and shipments* | ![The media library](assets/shots/media.png) <br> *The media library with folders and thumbnails* |
| ![The newsletter studio](assets/shots/newsletter.png) <br> *The newsletter studio* | ![A campaign](assets/shots/newsletter-campaign.png) <br> *A campaign: preview, deliveries and retries* |
| ![Analytics](assets/shots/analytics.png) <br> *Analytics with first-party rollups* | ![A product page](assets/shots/product.png) <br> *A product page on the storefront* |
| ![The account desk](assets/shots/account.png) <br> *The customer account desk* | ![An engagement](assets/shots/services.png) <br> *A service engagement workspace* |

## Run it locally

The site is plain HTML, so any static server works:

```bash
cd documentations
python -m http.server 8070
# open http://127.0.0.1:8070
```

Opening `index.html` directly from disk mostly works too, but a server keeps relative links and the search index behaving exactly like production.

## Deploy

The site is served from this repository root by static hosting at **furniz.dakidarts.com** (`_headers` and `robots.txt` are part of the deployment). Nothing needs compiling: push the HTML, assets and JSON index together.

## Related repositories

| Repository | What it is |
| --- | --- |
| [furniz-webapp](https://github.com/dakidarts/furniz-webapp) | The Django application itself. |
| [furniz.dakidarts.com](https://furniz.dakidarts.com) | This manual, published. |
| [demo-furniz.dakidarts.com](https://demo-furniz.dakidarts.com) | The read-only demo installation. |

## License

Furniz is commercial software sold by Dakidarts - see [Licensing](licensing.html) for the Dakidarts, Codester and Demo editions. The template and documentation may not be redistributed outside the terms of the purchase.

<p align="center"><sub>Furniz - furniture for the way you live. Built by <a href="https://dakidarts.com">Dakidarts</a>.</sub></p>
