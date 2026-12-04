# Voltline Electrical — Service Business Integration with MyFormConnect

This project is a static-first service business website for a fictional residential and commercial electrical contractor (**Voltline Electrical**), built with **Astro**, **TypeScript**, **Vanilla CSS**, and minimal **JavaScript**.

It illustrates how [MyFormConnect](https://myformconnect.io) enables electrical and trades service businesses to capture general enquiries, collect structured quote requests, schedule consultations, and gather pre-visit job details with photos and video—without maintaining a custom backend server or database.

---

## From First Click to a Well-Prepared Visit

Electrical contractors often lose time going back and forth with customers over phone calls or vague messages before stepping on-site—arriving without the right replacement fittings, tall ladders, testing gear, or an extra technician.

This project demonstrates how a fast static website paired with [MyFormConnect](https://myformconnect.io) streamlines that workflow end to end across four customer-facing touchpoints:

1. **Electrical Quote / Service Request Form** (`/#home-quote`) — structured project and repair quote intake directly on the Home page (with a redirect reference card at the bottom of `/contact`).
2. **General Contact Form** (`/contact`) — clean enquiry intake alongside direct phone, email, service area, and emergency callout details.
3. **Consultation Booking Bubble & Widget** (bottom-right bubble on all pages) — self-service 30-minute consultation scheduling inside a compact modal.
4. **Pre-Visit Preparation Form** (`/prepare-for-service`) — detailed 9-section job, safety, access, and photo/video intake before an electrician arrives.

---

## Forms & Booking Widget Used in This Project (How They Work & How They Help)

### 1. Electrical Quote / Service Request Form (`/#home-quote`)

- **Files:** `src/components/QuoteForm.astro`, `src/pages/index.astro`, `src/pages/contact.astro`, `src/scripts/forms.js`
- **Powered by:** MyFormCapture (`POST` via `FormData`)

#### What It Collects
Embedded in the closing **Request an Electrical Quote** section on the Home page (`/#home-quote`), the form collects:
- **Customer details:** Full name, email address, and phone number
- **Property & location:** Property type (`Residential`, `Commercial`, `Other`), suburb or postcode, and optional preferred date
- **Service category:** Electrical Repair, Wiring / Rewiring, Lighting Installation, Electrical Panel / Breaker, Fan Installation, Electrical Inspection, Commercial Electrical Work, Emergency Repair, or Other
- **Work description:** Plain-language explanation of symptoms (e.g., tripping breakers, flickering lights) or installation goals

#### How It Works
- Clicking **Request a Quote** from the site header, footer, service cards, or the reference card at the bottom of `/contact#quote` takes the customer directly to `/#home-quote`.
- When submitted, `initAjaxForms` in `src/scripts/forms.js` prevents a full page reload, sets the submit button to a loading state (`Sending...`) to prevent duplicate submissions, and sends a `FormData` `POST` request (`Accept: application/json`) to MyFormCapture.
- A hidden `_gotcha` honeypot input helps filter automated spam without adding a CAPTCHA.
- On a successful response, the form resets and displays an inline confirmation banner; if an error occurs, the customer's inputs remain intact alongside a clear error notice.

#### How It Helps the Business
- **Actionable quote leads:** Captures property type, suburb, and service category upfront so estimators can assess scope immediately without follow-up phone tag.

---

### 2. General Contact Enquiry Form (`/contact`)

- **Files:** `src/components/ContactForm.astro`, `src/pages/contact.astro`, `src/scripts/forms.js`
- **Powered by:** MyFormCapture (`POST` via `FormData`)

#### What It Collects & Displays
The Contact page separates quick contact actions from detailed quote requests:
- **Top Quick Banners:** A **Schedule a 30-Minute Consultation** banner (`data-booking-popup`) and a **Prepare for Your Visit** callout linking to `/prepare-for-service`
- **Contact Details Grid:** Direct phone `(02) 8912 4430`, email `info@voltlineelectrical.com`, service area, and 24/7 emergency fault availability
- **Send Us a Message Form (`#general-contact`):** Collects full name, email address, phone number, subject, and message via `initAjaxForms` and `_gotcha` spam protection
- **Service Request Reference (`#quote`):** Placed at the end of `/contact`, directing customers who want a project or repair quote to **Go to Service Request Form →** (`/#home-quote`)

#### How It Helps the Business
- **Clear separation of intent:** Visitors with quick questions use the short contact form, visitors ready to talk book a slot on the spot, and visitors requesting job quotes are guided straight to the Home quote form.

---

### 3. Consultation Booking Bubble & Widget (Site-Wide)

- **Files:** `src/components/BookingWidget.astro`, `src/layouts/MainLayout.astro`, `public/styles/booking-widget.css`
- **Powered by:** Official MyFormConnect Booking Widget (`https://myformconnect.io/booking-widget.js`)

#### What It Collects & Displays
- **Step 1 — Date selection:** Fetches live availability from MyFormConnect and highlights open dates.
- **Step 2 — Time slot selection:** Displays available 30-minute consultation windows in the customer's local timezone.
- **Step 3 — Customer details:** Collects visitor contact details and brief notes before confirming.
- **Step 4 — Confirmation:** Confirms the scheduled date and time directly inside the popup.

#### How It Works
- Rendered inside `src/layouts/MainLayout.astro`, a light-themed floating **Book Consultation** (`30 min • Online / Phone`) bubble button stays visible in the bottom-right corner on every page of the site.
- Clicking the floating bubble—or any `data-booking-popup` trigger in the Footer, Contact Quick Banner, Services page CTA, or Projects page CTA—opens `#booking-popup-overlay`.
- The popup uses a compact two-column layout: concise consultation info and an urgent phone callout on the left, and the live `[data-booking-widget]` calendar on the right styled via `public/styles/booking-widget.css` to match Voltline Electrical's Deep Navy (`#14283C`) and Electric Blue (`#2868D8`) palette.

#### How It Helps the Business
- **Always one click away:** Visitors browsing services or completed projects can schedule a 30-minute phone or video consultation immediately without leaving the page or waiting for office hours.

---

### 4. Pre-Visit Service Preparation Form (`/prepare-for-service`)

- **Files:** `src/pages/prepare-for-service.astro`, `src/components/ServicePreparationForm.astro`
- **Powered by:** MyFormCapture (`multipart/form-data` with file uploads)

#### What It Collects
Designed as a 3–4 minute customer-friendly assessment before an upcoming visit, this 9-section form guides homeowners, tenants, and business owners through everyday questions:
1. **Your details:** Name, best contact number, email, preferred contact method (`Phone call`, `Text message`, `Email`, `No preference`), and property role (`Owner`, `Tenant`, `Property manager`, `Business owner`, `Other`)
2. **Property & service location:** Street address, suburb/city, property type, multi-select property areas (Kitchen, Bathroom, Switchboard / electrical room, Garage, Outdoor area, etc.), access ease, and optional access notes
3. **Electrical work needed:** Multi-select plain-English service cards (17 options including fault troubleshooting, tripping circuit breaker/safety switch, lighting, ceiling fans, switchboard upgrade, smoke alarms, commercial work), with a conditional text input when **Other** is selected
4. **Issue description & symptoms:** Description of the problem or work required, when first noticed, frequency, and 15 observed symptoms (lights flickering, buzzing noise, warm switch/socket, burning smell, sparking, water near electrical equipment, etc.) with a conditional field for **Other symptoms**
5. **Equipment & installation details:** Equipment or fitting involved, optional brand/model (e.g., Clipsal, HPM), approximate age, recurrence, whether previous work was done (revealing a conditional details input when **Yes** is chosen), and optional identifiers
6. **Safety & urgency:** Issue scope (entire property vs. single circuit), current power availability, 10 safety/hazard checkboxes, and service urgency level (`Emergency` through `Routine service` / `Flexible`)
7. **Site & access information:** Who will provide access, preferred date, preferred time window (`Morning`, `Afternoon`, `Any time`, `Flexible`), site considerations (parking, stairs, high ceilings, pets, commercial access, tenant coordination), and extra notes
8. **Optional photos & video:** Up to **5 photos** (`JPG`, `JPEG`, `PNG`, `WebP`) and **1 short video** (`MP4`, `MOV`, `WebM`), with a **100 MB** combined upload limit check
9. **Final review & submission:** Reassurance acknowledgement checkbox, optional final notes, and submission confirmation

#### How It Works
- An inline client script inside `ServicePreparationForm.astro` updates a sticky progress indicator (`Section 1 of 9` through `9 of 9`) on scroll and reveals conditional inputs only when relevant (`Other` service, `Other symptoms`, and `previous_work = Yes`).
- Selecting high-risk hazards (**Burning smell**, **Smoke**, **Visible sparks**, **Exposed or damaged wiring**, **Water near electrical equipment**, or **Hot electrical equipment**) dynamically displays a clear **Important Safety Notice** advising customers to stay clear and contact emergency services if there is immediate danger.
- The photo and video dropzones support drag-and-drop and click-to-browse, manage selected files via `DataTransfer`, display filename and size cards with individual remove buttons, enforce the 5-photo / 1-video and 100 MB combined limits, and submit all fields and media as `multipart/form-data`—switching to a dedicated confirmation view (`#prepSuccessPanel`) summarizing uploaded attachments.

#### How It Helps the Business
- **Right tools and parts on the first visit:** Photos of the switchboard, light fitting, or damaged outlet—combined with ceiling height, stair, and parking notes—help technicians load exact replacement components, calibrated test gear, and appropriate ladders before dispatch.
- **No technical expertise needed from customers:** Plain-language symptom checkboxes help customers describe issues accurately even if they do not know the underlying electrical cause.
- **Proactive safety triage:** Early visibility into tripping safety switches, burning smells, water proximity, or total power outages helps dispatchers prioritize urgent safety calls.

---

## Pages Included

- `/` — **Home** (`src/pages/index.astro`): Hero section, 4 trust pillars, company overview, 6 core services preview, 4-card differentiators, 3 featured projects, and the embedded **Request an Electrical Quote** form (`#home-quote`).
- `/services` — **Services** (`src/pages/services.astro`): Detailed breakdown of 8 residential and commercial electrical services (Repairs, Lighting, Wiring & Rewiring, Panel & Circuit Breakers, Fan Installation, Commercial Electrical, Inspections, Emergency Repairs), compliance callout (`AS/NZS 3000`), and consultation/preparation links.
- `/projects` — **Projects** (`src/pages/projects.astro`): 6 electrical project case highlights with scope breakdowns across residential lighting, switchboard modernization, commercial office fitout, outdoor lighting, kitchen renovation, and ceiling fan installation.
- `/about` — **About** (`src/pages/about.astro`): Company story, safety-first approach, core values, and 4-step service workflow.
- `/contact` — **Contact** (`src/pages/contact.astro`): Quick consultation booking banner, pre-visit preparation callout, 4 contact detail cards, **Send Us a Message** general contact form, and **Service Request Form** redirect card linking to `/#home-quote`.
- `/prepare-for-service` — **Prepare for Your Visit** (`src/pages/prepare-for-service.astro`): Dedicated pre-visit hero, 3 preparation benefits, and the 9-section **ServicePreparationForm** with conditional logic and media uploads.

---

## Tech Stack & SEO

- **[Astro](https://astro.build) v5** (Static Site Generation configured with `site: 'https://voltlineelectrical.vercel.app'`)
- **TypeScript**
- **Vanilla CSS** (`src/styles/global.css`, scoped component styles, and themed `public/styles/booking-widget.css`)
- **Minimal Vanilla JavaScript** (`src/scripts/forms.js` plus scoped form/menu scripts)
- **[MyFormConnect](https://myformconnect.io) / [MyFormCapture](https://myformcapture.com)** for form capture, file uploads, and consultation scheduling
- **SEO & Metadata:** Canonical URLs, Open Graph & Twitter Card tags, Schema.org `Electrician` JSON-LD in `src/layouts/MainLayout.astro`, plus static `public/sitemap.xml` and `public/robots.txt`
