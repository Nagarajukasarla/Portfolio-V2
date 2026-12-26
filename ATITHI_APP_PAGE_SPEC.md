# Atithi Android App Landing Page (`/atithi-app`) — Implementation Specification

> **Target Repository:** `D:\resource\Projects\Portfolio-V2`  
> **Live URL / Ad Destination:** `https://nagarajukasarla.me/atithi-app`  
> **Primary Traffic Source:** Instagram Ads (mobile-first conversion page)  
> **Tech Stack in Repo:** React 19, TypeScript 5.7, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), zero extra animation/router dependencies required.

---

## 1. Goal & Must-Have Elements

Build a high-converting, animated, mobile-first product landing page at route `/atithi-app` inside `Portfolio-V2` to promote and distribute the **Atithi — Hostel & PG Management** Android application via Instagram Ads.

### Non-Negotiable Requirements
1. **Route:** Accessible directly at **`/atithi-app`** (`https://nagarajukasarla.me/atithi-app`) with direct-URL reload support on Netlify/Apache.
2. **Primary Download Button (Placeholder URL Ready):**
   - High-visibility CTA button (`Download Atithi App` / `Download Android APK`) powered by a single constant (`ATITHI_DOWNLOAD_URL` in `src/data/atithiApp.ts`) so the owner can paste the MediaFire / direct APK link later without hunting through JSX.
   - Include `TODO` comment clearly marking where to paste the link, plus clean placeholder behavior (e.g. smooth toast/modal `"APK download link coming soon — call 9876543210 for instant WhatsApp/APK access"` if `ATITHI_DOWNLOAD_URL` is still empty `""`).
3. **Direct Contact Number Immediately Below the Download Button:**
   - Directly beneath the hero **Download Button** (and repeated in the bottom CTA), clearly display:  
     **`You can call me directly: 9876543210`** (formatted/clickable as `tel:+919876543210` with a one-tap Call action and optional Copy Number button).
4. **Signup Screenshot Showcase of the Atithi App:**
   - Render the real **Atithi Android Signup Screen** screenshot inside an interactive, animated mobile phone frame right in the Hero section (with toggleable tabs for `Step 1: Hostel Details` & `Step 2: Owner Account`, plus optional additional app screens).
5. **Instagram Ads Optimization & Theme Harmony:**
   - Match `Portfolio-V2`'s dark theme (`#0f1624`, `.gradient-bg`, `.gradient-text`, `.service-card`, `MouseGlow`, `GradientButton`, `Inter` font) blended with Atithi's brand Indigo (`#4F46E5`).
   - Standalone ad-friendly top bar (brand pill + subtle `"Portfolio"` back button to `/`) without distracting heavy site navigation.
   - Mobile sticky bottom conversion bar on small viewports (`Download` + `Call 9876543210`) appearing after scrolling past the hero.

---

## 2. Existing Codebase Architecture (`Portfolio-V2`)

Before coding, note how `Portfolio-V2` is currently structured so everything fits cleanly without unnecessary libraries:

- **Routing (`src/context/NavigationContext.tsx` & `src/App.tsx`):**
  - Uses custom `NavigationContext` (`type Route = 'home' | 'all-projects'`), `window.location.pathname`, `window.history.pushState`, and `popstate` (NOT `react-router-dom`).
- **Deployment Rewrites (`netlify.toml` & `public/.htaccess`):**
  - `netlify.toml` currently ONLY rewrites `/all-projects` → `/`. You **must** update `netlify.toml` to rewrite `/atithi-app` (or `/*`) → `/index.html` with `status = 200` so Instagram Ad links work on hard refresh!
  - `public/.htaccess` already rewrites non-file routes to `index.html` and enforces `CSP` (`img-src 'self' data:`), so local bundled assets or `public/images/` work seamlessly.
- **Styling (`src/index.css` & `tailwind.config.js`):**
  - Tailwind CSS v4 imported via `@import "tailwindcss";`.
  - Brand utilities already available: `.gradient-bg`, `.gradient-text`, `.service-card`, `.title-and-tag-text`, `.tag-style`.
  - Path alias `@` maps to `./src` (`tsconfig` & `vite.config.ts`).
- **Image Optimization (`vite.config.ts`):**
  - `vite-plugin-imagemin` optimizes `.jpg`/`.jpeg`/`.png` assets imported via Vite (`src/assets/images/atithi/...`).

---

## 3. Screenshot Asset Handoff

Ask the user to copy (or move) the app screenshots into:  
`D:\resource\Projects\Portfolio-V2\src\assets\images\atithi\`

### Required Signup Screenshots (Available in Conversation Artifacts)
| Screen | Source Path (for User / Copy) | Target Filename in `Portfolio-V2` |
|---|---|---|
| **Signup Step 1 (Hostel Details)** *(Primary)* | `C:\Users\neeli\.gemini\antigravity\brain\9c20a3b1-22d0-405a-851f-cbe7144be0df\.user_uploaded\media_1796841277944_ac2ec254.jpg` | `src/assets/images/atithi/atithi-signup-step1.jpg` |
| **Signup Step 2 (Owner Account)** *(Secondary toggle)* | `C:\Users\neeli\.gemini\antigravity\brain\9c20a3b1-22d0-405a-851f-cbe7144be0df\.user_uploaded\media_1796841284506_5658b662.jpg` | `src/assets/images/atithi/atithi-signup-step2.jpg` |

### Optional Additional Screenshots (For App Tour Strip / Carousel)
| Screen | Source Path | Suggested Target Filename |
|---|---|---|
| **Residents Directory** | `C:\Users\neeli\.gemini\antigravity\brain\9c20a3b1-22d0-405a-851f-cbe7144be0df\.user_uploaded\media_1797154831191_e382961e.jpg` | `src/assets/images/atithi/atithi-residents.jpg` |
| **Daily Stays** | `C:\Users\neeli\.gemini\antigravity\brain\9c20a3b1-22d0-405a-851f-cbe7144be0df\.user_uploaded\media_1797069229360_151e4d2b.jpg` | `src/assets/images/atithi/atithi-daily-stays.jpg` |
| **Rooms & Bed Inventory** | `C:\Users\neeli\.gemini\antigravity\brain\9c20a3b1-22d0-405a-851f-cbe7144be0df\.user_uploaded\media_1796994456257_43fe84a5.jpg` | `src/assets/images/atithi/atithi-rooms.jpg` |
| **Payments & Collections** | `C:\Users\neeli\.gemini\antigravity\brain\9c20a3b1-22d0-405a-851f-cbe7144be0df\.user_uploaded\media_1796898765138_0aa59c6f.jpg` | `src/assets/images/atithi/atithi-payments.jpg` |

> **Implementation Safety Tip:** If any optional screenshot hasn't been copied yet when developing, wrap image `<img />` with graceful `onError` fallback UI or guard imports cleanly so TypeScript/Vite builds succeed either way — while keeping `atithi-signup-step1.jpg` (and `step2`) front and center once moved!

---

## 4. Accurate Atithi Product Information (Verified Copy)

Use **only verified features & details** from the Atithi mobile & backend project:

- **Product Title:** **Atithi — Hostel & PG Management App**
- **Target Audience:** Hostel, PG, and Coliving Owners & Wardens in India.
- **Sub-headline:** Manage monthly residents, daily bookings, bed availability, rent dues, and self-registration QR codes — all from one fast mobile app.
- **Core Highlights / Stats Strip:**
  - `2 Booking Modes`: Monthly Residents + Daily Stays
  - `5-Step Onboarding`: Aadhaar lookup to Room & Bed check-in
  - `QR Self-Registration`: Public registration link & printable QR
  - `Light & Dark Mode`: Built for day and night desk operations
- **6 Core Feature Cards (matching Atithi's implemented modules):**
  1. **Residents & Monthly Management** — Searchable directory with `All`, `Active`, `Due`, and `Exited` filters, full resident profile (Aadhaar, mobile, emergency contact), per-resident ledger (`Charges`, `Profile`, `Payments`, `Allocations`), and checkout settlement.
  2. **Daily Basis Bookings** — Handle short-term guests alongside monthly residents with live In-House/Upcoming counters, stay-duration rate calculation, and instant checkout.
  3. **Floor & Bed Inventory** — Grouped by floor (`Floor 1`, `Floor 2`, etc.) with `Available`, `Partial`, and `Full` bed maps plus one-tap housekeeping cleanliness toggles (`Clean` / `Needs Cleaning`).
  4. **Smart 5-Step Registration** — Built-in 12-digit Aadhaar lookup to autofill returning residents, optional deferred KYC, visual room/bed selector, and auto-filled tariff & deposit terms.
  5. **Payments & Receipt Ledger** — Track Cash, UPI, Card, and Bank Transfer payments with revenue summaries, receipt numbers, and pending dues alerts.
  6. **Self-Registration QR & Settings** — Generate a property-specific QR code & public guest link, manage Room Types (`2 Sharing`, `3 Sharing`, ...), and track date-effective tariff revisions.

- **Subscription Plans Section (Optional Compact Pricing Preview from `atithi/src/data/plans.tsx`):**
  - **Quarterly Starter** — `₹10,499` / 3 Months (`Up to 50 beds`)
  - **Half-Yearly Pro** — `₹19,945` / 6 Months • *Save 5%* (`Up to 250 beds`)
  - **Annual Enterprise** — `₹35,689` / 12 Months • *Popular • Save 15%* (`Unlimited beds & multi-branches`)

---

## 5. Page Layout & Section Breakdown

Design `/atithi-app` top-to-bottom for **mobile Instagram Ad visitors first** (`360px`–`430px`), scaling up smoothly to desktop (`lg:grid-cols-12`):

### A. Minimal Sticky Header Bar
- Left: Small Atithi Indigo logo badge (`#4F46E5`) + **Atithi** wordmark (`Hostel & PG Management`).
- Right: Clean `Portfolio →` button (`navigateTo('home')`) + compact `Call 9876543210` link on `sm+` viewports.

### B. Hero Section (Above the Fold — Most Critical for Instagram Ads)
2-column desktop (`7 cols text / 5 cols phone frame`), clean single-column stack on mobile:
1. **Badge Pill:** Animated teal pulsing dot + `"Official Android App • Latest Release"`.
2. **Headline:** `"Run Your Hostel & PG"` + `.gradient-text` highlight `"From Your Pocket"`.
3. **Concise Value Copy:** 2 short lines covering Monthly Residents, Daily Stays, Rooms & Beds, and Payments.
4. **Primary Action Block (Required Order):**
   - **Download Button (Hero CTA):** Large pill CTA (`min-h-[52px]`) using `GradientButton` / glowing Indigo-Violet-Pink style with download icon:  
     **`Download Atithi App (APK)`**
   - **Direct Call Line Immediately Below Button:** Clean high-contrast callout card/pill right under the download button:  
     - Line: **`Have questions or want a live demo? You can call me directly:`**  
     - Clickable Number Pill: **`📞 9876543210`** (`href="tel:+919876543210"`, crisp `text-teal-300 font-semibold`, plus a small one-tap Copy icon showing `"Copied!"`).
5. **Interactive Phone Mockup showcasing Signup Screenshot:**
   - Sleek dark bezel smartphone frame (`rounded-[2.25rem]`, top speaker notch, subtle glass reflection, Indigo `#4F46E5` + Teal ambient radial aura behind it).
   - Floating animation (`floatPhone` CSS keyframe).
   - Segmented pill toggle right above or below the phone bezel:  
     **`Step 1: Hostel Details`** | **`Step 2: Owner Account`**  
     Smooth crossfade/scale transition between `atithi-signup-step1.jpg` and `atithi-signup-step2.jpg` so Instagram visitors immediately see how simple onboarding is!

### C. "Start in 3 Easy Steps" Strip
- 3 horizontal steps (1 card/row on mobile, 3 columns on `md+`):
  1. **Download & Install APK** (`1 Tap Install on Android`)
  2. **Create Hostel Account** (`2-Step Signup Shown Above`)
  3. **Call `9876543210` or Submit Plan** (`Quick Onboarding & Activation`)

### D. Features Grid + Optional App Screen Preview Switcher
- 6 glass `.service-card` cards using staggered scroll reveal (`useScrollReveal`) and subtle top-border glow hover.
- If the optional screenshots (`Residents`, `Daily Stays`, `Rooms`, `Payments`) are placed in `src/assets/images/atithi/`, render an interactive **"Explore Every Screen"** pill switcher showcasing each mobile screenshot inside the clean device frame!

### E. Transparent Plans Card Strip
- 3 pricing tier cards (`Quarterly Starter ₹10,499`, `Half-Yearly Pro ₹19,945`, `Annual Enterprise ₹35,689` highlighted with Indigo/Emerald glow border).

### F. Bottom Conversion CTA Banner + Mobile Sticky Footer
- Repeats the **Download Button** and **`Call Directly: 9876543210`** (`tel:+919876543210`) so visitors who scroll to the bottom convert without scrolling back up.
- On mobile (`md:hidden`), show a sleek blurred bottom bar (`backdrop-blur-md bg-[#0f1624]/90 border-t border-white/10`) after the user scrolls past the Hero (`> 420px`), pairing:
  - Compact **`Call 9876543210`** button
  - Compact **`Download APK`** button

---

## 6. Animation & Micro-Interaction Spec (Pure CSS + React Hook)

Keep bundle size tiny by using **Tailwind CSS v4 + `@keyframes` in `src/index.css` + a small `IntersectionObserver` hook** (no need to install `framer-motion` or `lucide-react`; use inline crisp Heroicons/SVG icons as already used in `AllProjects.tsx`):

1. **Add Custom Animations to `src/index.css`:**
   - `@keyframes floatPhone`: `0%, 100% { transform: translateY(0px); }` → `50% { transform: translateY(-10px); }` (`animation: floatPhone 5s ease-in-out infinite;`).
   - `@keyframes shimmerBorder`: Smooth subtle gradient highlight sweep on the Download CTA wrapper.
   - `.reveal-hidden` / `.reveal-visible`: Transition `opacity 600ms cubic-bezier(0.16, 1, 0.3, 1)` + `transform translateY(20px) -> translateY(0)`.
   - Always include `@media (prefers-reduced-motion: reduce)` rule disabling continuous motion for accessibility.
2. **Create `src/hooks/useScrollReveal.ts`:**
   - Tiny hook using `IntersectionObserver` (`threshold: 0.12`, unobserves after first reveal so cards stay visible cleanly).
3. **Interactive Crossfade on Signup Mockup Tabs:**
   - Tapping `Step 1: Hostel Details` vs `Step 2: Owner Account` smoothly animates image opacity/scale (`transition-all duration-300`) and updates caption text below the phone bezel.

---

## 7. Exact File Changes Required in `D:\resource\Projects\Portfolio-V2`

### New Files to Create
1. **`src/data/atithiApp.ts`**
   - Central config constants:
     ```ts
     // TODO: Paste your MediaFire / direct APK download URL here once uploaded
     export const ATITHI_DOWNLOAD_URL = "";
     export const ATITHI_CONTACT_PHONE_DISPLAY = "9876543210";
     export const ATITHI_CONTACT_PHONE_TEL = "tel:+919876543210";
     ```
   - Product features array, 3-step onboarding items, subscription tiers, and typed screenshot imports.
2. **`src/hooks/useScrollReveal.ts`**
   - Reusable viewport reveal hook using `IntersectionObserver`.
3. **`src/components/features/atithi/PhoneMockupShowcase.tsx`**
   - Animated floating smartphone bezel displaying `atithi-signup-step1.jpg` & `atithi-signup-step2.jpg` (plus optional gallery screens) with tab switcher and ambient glow.
4. **`src/pages/AtithiApp.tsx`**
   - Complete `/atithi-app` page combining Sticky Header, Hero (`Download` CTA + `9876543210` direct-call block + `PhoneMockupShowcase`), 3-Step Getting Started strip, Features Grid, Plans Strip, Bottom Conversion Card, and Mobile Sticky Bar.

### Existing Files to Update
1. **`src/context/NavigationContext.tsx`**
   - Extend `Route`: `'home' | 'all-projects' | 'atithi-app'`.
   - Normalize `window.location.pathname.replace(/\/+$/, '') || '/'`:
     - `'/atithi-app'` → `'atithi-app'`
     - `'/all-projects'` → `'all-projects'`
     - anything else → `'home'`
   - Support `navigateTo('atithi-app')` pushing `'/atithi-app'` cleanly + scrolling to `top: 0`.
2. **`src/App.tsx`**
   - Render `<AtithiApp />` when `currentRoute === 'atithi-app'`.
   - Keep `<MouseGlow />` and consistent `#0f1624` dark canvas.
   - Update `document.title` dynamically when `currentRoute === 'atithi-app'` (`"Atithi — Hostel & PG Management App | Download APK"`) and restore on `'home'`.
3. **`src/index.css`**
   - Append `floatPhone`, scroll-reveal classes, and reduced-motion safeguards.
4. **`netlify.toml`**
   - Add SPA fallback rule for `/atithi-app` (or universal SPA fallback `from = "/*"` → `to = "/index.html"` `status = 200` alongside existing `/all-projects` rule):
     ```toml
     [[redirects]]
       from = "/atithi-app"
       to = "/index.html"
       status = 200
       force = true
     ```
5. **`public/sitemap.xml`**
   - Add `<url><loc>https://nagarajukasarla.me/atithi-app</loc>...</url>` entry.
6. *(Optional)* **`src/constants.ts`** (`PROJECTS` array)
   - Optionally add Atithi Mobile App as a featured project entry linking internally to `/atithi-app` so portfolio visitors can discover it too!

---

## 8. Instagram Ads & Conversion Checklist

- **UTM Preservation:** `NavigationContext` checks `window.location.pathname === '/atithi-app'`, so Instagram Ads query params (`?utm_source=instagram&utm_medium=paid_social&utm_campaign=atithi_app`) do NOT break route matching! Verify that `popstate` / initial route preserves or ignores `window.location.search` safely.
- **Tel Link Behavior:** `href="tel:+919876543210"` triggers the phone dialer immediately inside Instagram's in-app browser as well as Chrome/Safari on Android & iOS. Display `9876543210` clearly in visible text AND provide a one-tap Copy fallback for desktop visitors.
- **APK Download UX (When Placeholder Link Is Active):**
  - While `ATITHI_DOWNLOAD_URL` is empty (`""`), disable/handle clicks gracefully with an inline banner/toast saying the link is being updated and prompting direct call **`9876543210`**.
  - Once the MediaFire / direct APK link is pasted into `ATITHI_DOWNLOAD_URL`, open with `target="_blank" rel="noopener noreferrer"` and show a tiny `"Android 8.0+ • Safe APK Install"` hint underneath.

---

## 9. Verification Commands (After Implementing in `Portfolio-V2`)

Run inside `D:\resource\Projects\Portfolio-V2`:

1. `npm run lint` (or `bun run lint`) — Ensure 0 ESLint / React Hooks warnings or TypeScript issues.
2. `npm run build` — Verify `tsc -b && vite build` bundles cleanly with `vite-plugin-imagemin` processing the Atithi screenshots without errors.
3. Manual browser preview checks (`npm run dev` / `npm run preview`):
   - Open `http://localhost:5173/atithi-app` directly (hard reload test).
   - Inspect at `360x780` (Instagram in-app browser width) and desktop `1440px` width:
     - Download CTA + `9876543210` call line + Signup screenshot clearly visible above/near the fold with zero horizontal overflow.
     - Step 1 / Step 2 signup toggle crossfades cleanly.
     - Mobile sticky bar shows cleanly on scroll and hides near hero/footer if needed.
     - Navigating back to `/` restores portfolio homepage & title cleanly.
