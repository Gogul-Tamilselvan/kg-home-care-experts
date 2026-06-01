
# KG Home Care — Plan

Since you skipped the questions, I'm proceeding with sensible defaults (noted in **Decisions** below). Easy to change after build.

## Decisions (defaults applied)
- **Contact details**: placeholders in one editable file (`src/config/site.ts`) — phone `+91 90000 00000`, WhatsApp same, email `contact@kghomecare.in`. Replace once and it propagates everywhere.
- **Booking form**: submits via WhatsApp (opens WhatsApp with a prefilled message containing name, mobile, location, brand, issue). No backend needed — fastest path, matches your WhatsApp-first goal.
- **Design**: building directly in the Urban Company–inspired style you described (no separate directions step).
- **Map**: simple Google Maps iframe embed for Pudukkottai, Tuticorin (no API key needed).

## Sections (single-page, anchor nav + smooth scroll)
1. Sticky header — logo, nav, "Book Service" CTA
2. Hero — headline, subheading, 2 CTAs, generated technician hero image
3. Trust strip — Same Day Service, Expert Technicians, Genuine Parts, Warranty, Doorstep
4. Quick Booking Form (WhatsApp submit)
5. Stats counters — 5000+ repairs, 1000+ customers, 10+ years, 24/7 support
6. Services grid — 10 service cards with icons + "Book" button
7. Brands showcase — IFB, LG, Samsung, Bosch, Whirlpool with hover glow (text/SVG marks, not real logos, to avoid trademark issues)
8. Why Choose Us — 8 feature cards
9. How It Works — 6-step vertical/horizontal flow
10. Pricing — 4 cards (Inspection ₹299, Installation ₹499, Deep Cleaning ₹999, AMC ₹2499) + disclaimer
11. Testimonials carousel — 6 reviews, Google-style cards
12. Service Area — list + Google Maps iframe
13. FAQ accordion — 5 questions
14. Contact — address, phone, WhatsApp, email, hours, map
15. Footer
16. Floating action buttons (always visible mobile + desktop) — WhatsApp, Call, Book

## Design system
- **Palette** (oklch tokens in `src/styles.css`): deep blue primary, royal blue secondary, electric blue accent, success green, white background, soft blue gradient surfaces. No gold/purple/dark luxury.
- **Type**: Inter via Google Fonts; bold display weights for headings.
- **Components**: shadcn buttons, cards, accordion, dialog, sonner toast. Custom service/brand/pricing cards.
- **Motion**: tasteful framer-motion fade/slide on section enter; hover lift on cards; brand glow on hover.

## Technical details
- **Routing**: single route `src/routes/index.tsx` replaces placeholder. SEO head with title, description, og tags, JSON-LD `LocalBusiness` schema (Tuticorin address, service area, phone).
- **File layout**:
  - `src/config/site.ts` — contact, address, brands, services, pricing, FAQs (single source of truth)
  - `src/components/sections/` — one file per section (Hero, Services, Brands, Pricing, etc.)
  - `src/components/FloatingActions.tsx`, `src/components/BookingForm.tsx`
  - `src/assets/hero-technician.jpg` — generated image (realistic Indian technician)
- **Booking form**: react-hook-form + zod validation (name, 10-digit mobile, location, brand select, issue textarea). Submit opens `https://wa.me/<number>?text=<encoded>`.
- **Click-to-call**: `tel:` links. **WhatsApp**: `wa.me` links.
- **Brand logos**: rendered as styled text wordmarks in branded cards (safer than embedding real logos without rights). Easy to swap for real SVGs later.
- **Map**: `<iframe>` Google Maps embed for Pudukkottai address — no API/connector required.
- **Accessibility**: semantic HTML, single H1, alt text, focus states, aria labels on icon buttons.
- **Mobile-first**: bottom-sheet floating actions, sticky bottom "Book Now" bar on mobile.

## Images
1 generated hero image: realistic Indian technician repairing a front-load washing machine in a modern Indian home, professional photography style, soft natural light. Saved to `src/assets/`.

## What you'll edit after build
Just `src/config/site.ts` for real phone/WhatsApp/email. Everything else updates automatically.
