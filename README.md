Bella Bella Italian Restaurant — Website Redesign Prototype
A modern, mobile-first website redesign prototype for Bella Bella Italian Restaurant (Midtown Tallahassee, FL — family-owned since 2001).
This project reimagines the live restaurant website with streamlined navigation, accessible typography, priced and filterable menus, a complete bar & beverage program, a modern catering quote builder, a marinara jar storefront, table reservation requests, and local-first interactive state.
Prototype Disclaimer: This is an independent redesign concept and interactive frontend prototype. Menu prices, order checkouts, reservation requests, and catering quote submissions run client-side via localStorage for demonstration purposes—no real payments are processed and no emails are sent.
Live Audit & Key UX Improvements
Area	Original Site Issues	Redesign Improvements
Header & Navigation	8+ redundant links (MENU, DINNER, BEVERAGES, etc.), overflow menu, and an unnecessary member Log In button	Streamlined 3-zone header: single wordmark, 5 concise links (Menu, Catering, Shop, Story, Contact), and one primary Order Online action
Mobile Ergonomics	Plain-text unclickable phone numbers and street address	Clickable tel: links, Google Maps directions links, and a compact sticky mobile quick-action bar (Call, Map, Menu, Bag)
Dinner & Beverages	Missing menu prices, no dietary/allergen labels, and a minimal 4-line beverage stub	Complete priced Dinner & Beverage menus with live search, dietary filters (Vegetarian, Gluten-Free Option, Nut-Free), category jump links, and Add to Order controls
Catering Flow	Personal Gmail contact and fragmented Day/Year/HH/MM text inputs	Branded contact link, transparent event packages (10–200 guests), interactive dish selector, and clean native <input type="date"> / <input type="time"> quote form
Contact & Footer	Empty contact page (no form, hours, or map) and an unclickable Instagram icon	Complete Contact page with weekly hours, simplified Midtown street map linking to Google Maps, working contact form, and fixed social links with accessible labels
Accessibility & SEO	Missing <h1> on subpages, empty image alt text, no subpage meta descriptions, bare WebSite schema	Proper <h1> hierarchy per view, skip-to-content link, descriptive alt text with image fallbacks, OpenGraph meta tags, and Restaurant Schema.org JSON-LD
Visual System	28 inconsistent inline font sizes, leftover template colors, repeated jar imagery	Cohesive 2-font system (Playfair Display + DM Sans), restrained Italian editorial palette (#FAF8F5, #1F1A17, #9B221A, #273B24), tabular numerals, and unique imagery per section
Features
Home View: Editorial hero split, full-width essentials bar (hours, location, dining & catering phone links), catering/bar feature showcase, priced kitchen favorites with quick-add actions, marinara pantry spotlight, and local guest notes.
Interactive Menu: Tabbed Dinner Menu and Bar & Beverages views with live search, dietary filter buttons, category jump navigation, and cart integration.
Catering Quote Builder: Event package cards, toggleable menu dish checklist, native date/time pickers, guest-count validation (10-person minimum), and saved quote history.
Shop Marinara & Gift Cards: Product variant switcher (single 24 oz jar, 3-jar trio, 6-jar case with free shipping threshold, and $50 digital gift card) with full ingredient transparency.
Our Story: Family heritage narrative (Marc & Amy Schwartz, 2001–2026) and milestone timeline.
Visit & Contact: Full Tuesday–Saturday dinner schedule, tap-to-call phone numbers, custom Midtown Tallahassee SVG street diagram linked to Google Maps Directions, and validated contact form.
Slide-Over Order Bag & Checkout: Quantity steppers, Midtown Pickup vs. Shipping toggle, automatic free-shipping threshold ($60+), tax calculation, validation, and order confirmation receipts.
Table Reservation Modal: Tuesday–Saturday date validation (blocking closed Sunday/Monday dates), time slot picker, seating preference, dietary notes, and confirmation code generation.
Client-Side Persistence: Cart items, recent order confirmations, catering quotes, and reservation requests persist across reloads via localStorage.
Tech Stack
React 19 + TypeScript
Vite 8
Tailwind CSS v4 (@tailwindcss/vite)
Lucide React icons
Google Fonts: Playfair Display & DM Sans
Project Structure
Text
├── index.html                    # Fonts, SEO/OpenGraph tags, Restaurant JSON-LD schema
├── metadata.json                 # App name & description metadata
├── package.json                  # Scripts & dependencies
├── vite.config.ts                # Vite configuration & static asset copying
└── src/
    ├── main.tsx                  # React entry point
    ├── index.css                 # Tailwind v4 design tokens & accessibility defaults
    ├── App.tsx                   # View routing, modal/drawer state & localStorage persistence
    ├── types/
    │   └── bella.ts              # Shared TypeScript interfaces
    ├── data/
    │   └── restaurant.ts         # Restaurant details, menus, beverages, shop & story data
    ├── assets/images/            # Generated culinary & product photography
    ├── components/
    │   ├── Header.tsx            # Sticky 3-zone header, skip link & mobile menu sheet
    │   ├── Footer.tsx            # Hours, clickable contact/social links & navigation mirror
    │   ├── MobileActionBar.tsx   # Compact sticky bottom bar for mobile devices
    │   ├── CartDrawer.tsx        # Slide-over order bag & checkout flow
    │   ├── ReservationModal.tsx  # Table reservation request dialog
    │   └── ResilientImage.tsx    # Image wrapper with error fallback container
    └── views/
        ├── HomeView.tsx
        ├── MenuView.tsx
        ├── CateringView.tsx
        ├── ShopView.tsx
        ├── StoryView.tsx
        └── ContactView.tsx
Getting Started
Prerequisites
Node.js 18+ (20+ recommended)
npm 9+
Installation & Local Development
Bash
# Install dependencies
npm install

# Start the development server on http://localhost:3000
npm run dev
Other Scripts
Bash
# Type-check the codebase
npm run lint

# Build for production
npm run build

# Preview the production build locally
npm run preview
Customization Guide
This prototype is structured so it can be quickly tailored with real restaurant data:
Business info, hours, links & menus: Edit src/data/restaurant.ts to update real menu prices, dietary tags, phone numbers, emails, social URLs, and hours.
SEO & Schema.org data: Update <meta> tags and the Restaurant JSON-LD block in index.html.
Photography: Replace the images in src/assets/images/ and update the RESTAURANT_IMAGES paths in src/data/restaurant.ts.
Colors & typography: Adjust CSS custom properties in src/index.css under @theme.
Production integrations: Connect the order checkout, reservations, and catering forms to real endpoints or services (e.g., Aloha Online Ordering, OpenTable/Resy, Stripe, or an email/CRM backend).
License
Prototype created for demonstration and portfolio purposes. All rights to the Bella Bella restaurant name and branding belong to Bella Bella, LLC.