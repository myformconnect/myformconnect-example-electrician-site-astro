# Voltline Electrical — Astro Website

A lightweight, static-first website for **Voltline Electrical** built with **Astro v5**, **TypeScript**, **Vanilla CSS**, and minimal **JavaScript**, integrated with [MyFormConnect](https://myformconnect.io) and [MyFormCapture](https://myformcapture.com) for quote requests, general enquiries, consultation scheduling, and pre-visit job preparation.

> Want an overview of the customer workflows, form fields, and MyFormConnect integration? See [DEMO_OVERVIEW.md](./DEMO_OVERVIEW.md).

---

## Prerequisites

- **Node.js** (v18.20+ or v20+ LTS recommended)
- **npm** (comes with Node.js)

---

## Run Locally

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   Open `http://localhost:4321` in your browser. The dev server reloads automatically as you edit files in `src/`.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local Astro dev server at `http://localhost:4321` |
| `npm run build` | Builds the static production site into `dist/` |
| `npm run preview` | Serves the `dist/` build locally to verify production output |

---

## Project Structure

```text
├── public/
│   ├── images/                  # Local electrical photography
│   ├── styles/booking-widget.css# Theme overrides for the MyFormConnect booking widget
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── BookingWidget.astro  # Global floating consultation bubble + modal
│   │   ├── ContactForm.astro    # General enquiry form (Contact page)
│   │   ├── QuoteForm.astro      # Service request / quote form (Home page)
│   │   ├── ServicePreparationForm.astro # 9-section pre-visit form with media upload
│   │   ├── Header.astro
│   │   └── Footer.astro
│   ├── layouts/
│   │   └── MainLayout.astro     # Shared layout, SEO meta tags, JSON-LD, BookingWidget
│   ├── pages/                   # Routes: /, /services, /projects, /about, /contact, /prepare-for-service
│   ├── scripts/
│   │   └── forms.js             # AJAX form submission handler for Quote & Contact forms
│   └── styles/
│       └── global.css           # Design tokens & base styles
├── astro.config.mjs             # Astro static build & site URL configuration
└── package.json
```

---

## Configuration Notes

- **Form & Booking Endpoints:** To connect your own MyFormCapture forms or MyFormConnect booking calendar, update the `action` URLs / `data-form-uuid` attributes in:
  - `src/components/QuoteForm.astro`
  - `src/components/ContactForm.astro`
  - `src/components/ServicePreparationForm.astro`
  - `src/components/BookingWidget.astro`
- **Site Domain / SEO:** Update `site` in `astro.config.mjs` along with `public/robots.txt`, `public/sitemap.xml`, and the Schema.org URL in `src/layouts/MainLayout.astro` before deploying to your own domain.
