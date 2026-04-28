<a id="top"></a>

<div align="center">

# 🌐 GPC Satna — Placements & Academics Website

A modern, production-ready multi-page website for **Government Polytechnic College, Satna** — built with pure HTML, CSS & JavaScript.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge)
![Pages](https://img.shields.io/badge/Pages-6-blue?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)
![Responsive](https://img.shields.io/badge/Responsive-Yes-success?style=for-the-badge)

> _Shram-Ev-Jayate — Hardwork Always Wins_

</div>

---

<a id="table-of-contents"></a>

## 📑 Table of Contents

1. [📸 Preview / Screenshots](#screenshots)
2. [🎯 Project Overview](#overview)
3. [✨ Key Features](#features)
4. [🛠️ Tech Stack](#tech-stack)
5. [📁 Project Structure](#structure)
6. [🚀 Getting Started](#getting-started)
7. [📄 Page-by-Page Documentation](#pages)
8. [🎨 Design System](#design-system)
9. [⚡ JavaScript Modules](#js-modules)
10. [📱 Responsive Breakpoints](#responsive)
11. [🏫 College Data Reference](#college-data)
12. [🌐 Deployment Guide](#deployment)
13. [🔮 Future Roadmap](#roadmap)
14. [🤝 Contributing](#contributing)
15. [📝 License](#license)
16. [👨‍💻 Author](#author)
17. [🙏 Acknowledgements](#acknowledgements)

---

<a id="screenshots"></a>

## 📸 Preview / Screenshots

> Screenshots will be added after final design polish.
> Create a `screenshots/` folder at the repository root and drop the captures inside.

When ready, embed them with the standard markdown image syntax:

```markdown
![Home page](screenshots/home.png)
![Placements page](screenshots/placements.png)
![Academics page](screenshots/academics.png)
![Faculty page](screenshots/faculty.png)
![Gallery page](screenshots/gallery.png)
![Contact page](screenshots/contact.png)
```

Recommended specs:

| Property        | Value                                  |
|-----------------|----------------------------------------|
| Resolution      | 1440 × 900 (desktop) and 390 × 844 (mobile) |
| Format          | PNG or WebP (lossless)                 |
| File naming     | `home.png`, `home-mobile.png`, etc.    |
| Compression     | TinyPNG / Squoosh (≤ 300 KB each)      |

[↑ Back to Top](#table-of-contents)

---

<a id="overview"></a>

## 🎯 Project Overview

**GPC Satna — Placements & Academics Website** is the official digital face of Government Polytechnic College, Satna — the pioneer technical institute of the Vindhya region of Madhya Pradesh, established in **1988** by the State Government to address the chronic shortage of technical education in the area. The site presents the college's identity, academic programs, placement record, faculty leadership, and campus life as a single cohesive experience that students, parents, and recruiters can explore in seconds.

It was built to **replace static brochures with a living digital presence**. Real numbers — a ₹4.80 LPA highest package, a 70% placement rate in Mechanical Engineering, a single-day mega placement drive of 30 students in May 2025 — deserve a presentation that does them justice. The site presents these statistics with animated counters, scroll-triggered storytelling, and an editorial layout, while preserving the warm, institutional character of a 35-year-old polytechnic campus.

The audience is multi-stakeholder: **prospective students** evaluating diploma options after Class 10, **parents** assessing placement credibility, **recruiters** looking up the Training & Placement Cell before scheduling a campus drive, and **alumni and administration** keeping a public record of the college's growth. Every section is written with one of these readers in mind — the Placements page reassures the recruiter with hard numbers, the Academics page reassures the parent with affiliations and curriculum detail, and the Gallery page connects with the student emotionally.

What makes this build distinctive: **zero frameworks, zero npm packages, zero build steps**. The entire site is hand-authored HTML, modular CSS with custom properties, and small ES6 JavaScript modules using the IIFE pattern. It is fully responsive, accessible (semantic landmarks, ARIA labels, keyboard-navigable lightbox, `prefers-reduced-motion` support), and ships with a unique 3D depth system over an aesthetic mesh-gradient backdrop — all while keeping the page weight low enough to load instantly even on a 2G connection. **GPC Satna is also the only government polytechnic in all of Madhya Pradesh to offer a Diploma in Cement Technology** — a fact this site is designed to celebrate.

[↑ Back to Top](#table-of-contents)

---

<a id="features"></a>

## ✨ Key Features

### 🎨 Design & UI

- 🟤 **Warm earthy palette** — tan / brown / cream theme inspired by GPC Satna's institutional character
- 🪟 **Glassmorphism navbar** — translucent surface with `backdrop-filter: blur(16px)` once scrolled
- 🌅 **Gradient overlays** on every hero section, sitting on top of real campus photography
- 🌌 **Animated mesh-gradient backdrop** with four corner radial glows, fixed behind every page
- 🟫 **Dotted-grain overlay** for a premium, print-like texture
- 🟠 **Custom-styled scrollbar** in the brand palette
- ✏️ **Brand-tinted text selection** highlight
- 🎨 **CSS custom properties** drive every color, shadow, radius, and font — single-source design tokens

### 🎬 Animations & Interactions

- 🎭 **Cinematic hero entrance** — staggered fade-up: badge → title → subtitle → description → CTAs
- 👀 **Scroll-triggered reveals** powered by `IntersectionObserver` (fade-up / fade-left / fade-right / scale-in)
- 🔢 **Animated number counters** with eased curves and prefix/suffix support (₹, LPA, %, +)
- 🧊 **3D card depth system** — multi-tier shadows with subtle `rotateX / rotateY` tilt on hover
- 🎈 **Floating decorative orbs** in the hero (pure CSS pseudo-elements, no extra HTML)
- 🌊 **Auto-scrolling recruiter marquee** with fade-mask edges
- 💧 **Pulsing timeline / drive dots** with pearl-look inset highlight
- ⏬ **Scroll-down chevron** with bounce animation on the home hero
- 🖼️ **Lazy image fade-in** — every `loading="lazy"` image fades in once decoded; broken images are hidden gracefully

### 📱 Responsive Design

- 📐 **Fluid layouts** from 360 px phones to 1440 px+ desktops
- 🍔 **Slide-in mobile sidebar** with hamburger toggle and dimmed overlay
- 🔡 **Fluid typography** using `clamp()` for headings, descriptions, and section titles
- ✋ **Touch-aware** — hover-only depth effects collapse to lift-only on touch devices
- 🎚️ **Reduced-motion support** via `@media (prefers-reduced-motion: reduce)`

### ♿ Accessibility

- 🏛️ **Semantic HTML5** — `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` landmarks throughout
- 🔖 **ARIA labels** on every interactive control and decorative region
- ⌨️ **Keyboard navigation** in the gallery lightbox (`Esc` to close, `←` / `→` to traverse)
- 🎯 **Focus states** preserved on buttons, links, and form fields
- 🖼️ **Alt text** on every `<img>`; decorative emoji icons hidden from assistive tech with `aria-hidden`

### 📄 Pages

- 🏠 **Home** — hero, animated stats, history timeline, programs, placement highlights, recruiter marquee
- 💼 **Placements** — TPO profile, statistics dashboard, branch-wise breakdown, recruiter grid, drive timeline
- 📚 **Academics** — affiliation banner, program details, evaluation system, calendar, facilities, admission
- 👨‍🏫 **Faculty** — Principal & TPO featured cards, key mentors, department-wise filterable directory
- 🖼️ **Gallery** — 6-category filter, masonry grid, image lightbox with keyboard navigation
- 📞 **Contact** — info cards, validated enquiry form, success toast notification

[↑ Back to Top](#table-of-contents)

---

<a id="tech-stack"></a>

## 🛠️ Tech Stack

| Category          | Technology                       | Details                                                                                          |
|-------------------|----------------------------------|--------------------------------------------------------------------------------------------------|
| Markup            | **HTML5**                        | Semantic landmarks, ARIA, meta tags, `loading="lazy"`, descriptive `alt` text                    |
| Styling           | **CSS3**                         | Custom properties, Flexbox, Grid, Keyframes, `clamp()`, `backdrop-filter`, layered shadows, gradients, media queries, `prefers-reduced-motion` |
| Scripting         | **Vanilla JavaScript (ES6+)**    | `IntersectionObserver`, `requestAnimationFrame`, DOM manipulation, event delegation, IIFE module pattern |
| Fonts             | **Google Fonts**                 | `Poppins` (headings), `Inter` (body), `DM Sans` (badges/accents)                                 |
| Icons             | **Native emoji**                 | Zero icon-library dependency                                                                     |
| Version Control   | **Git & GitHub**                 | Branch: `main`                                                                                   |
| Deployment        | **GitHub Pages / Netlify / Vercel** | Static hosting — drop the folder, ship                                                       |
| Dependencies      | **None**                         | Zero npm packages, zero build pipeline, zero runtime libraries                                   |

[↑ Back to Top](#table-of-contents)

---

<a id="structure"></a>

## 📁 Project Structure

```text
GPCS-Placements-and-Academics/
│
├── 📄 index.html                  # Home — hero, stats, timeline, programs, highlights
├── 📄 placements.html             # Placement stats, TPO profile, recruiter grid
├── 📄 academics.html              # Programs, evaluation, calendar, facilities, admission
├── 📄 faculty.html                # Principal, TPO, department-wise faculty directory
├── 📄 gallery.html                # Filterable photo gallery with lightbox
├── 📄 contact.html                # Contact form with validation + info cards
│
├── 📂 css/
│   ├── 🎨 style.css               # Global — variables, reset, navbar, footer, utilities
│   ├── 🎨 home.css                # Home — hero, stats grid, timeline, programs, marquee
│   ├── 🎨 placements.css          # Placements — dashboard, branch cards, recruiter grid
│   ├── 🎨 academics.css           # Academics — program details, evaluation, calendar
│   ├── 🎨 faculty.css             # Faculty — profile cards, avatar styles, filters
│   ├── 🎨 gallery.css             # Gallery — masonry grid, filter buttons, lightbox modal
│   ├── 🎨 contact.css             # Contact — form styling, info cards, toast
│   └── 🎨 effects.css             # 3D depth, aesthetic mesh backdrop, floating orbs
│
├── 📂 js/
│   ├── ⚡ main.js                 # Navbar scroll, mobile menu, smooth scroll, lazy fade-in
│   ├── ⚡ counter.js              # Animated number counters (IntersectionObserver based)
│   ├── ⚡ scroll-animations.js    # Fade / slide / scale reveal animations on scroll
│   ├── ⚡ gallery.js              # Gallery filter + accessible lightbox
│   └── ⚡ contact.js              # Form validation, error messages, success toast
│
├── 📂 assets/
│   ├── 📂 hero/                   # Hero background images (one per page)
│   ├── 📂 campus/                 # Campus photos (building, grounds, entrance)
│   ├── 📂 labs/                   # Lab photos (Java, Cement, Electrical, Oracle)
│   ├── 📂 workshops/              # Workshop photos (welding, fitting, floor)
│   ├── 📂 events/                 # Event photos (tech fest, BIS campaign)
│   ├── 📂 placements/             # Placement drive photos
│   ├── 📂 faculty/                # Faculty profile photos
│   ├── 📂 programs/               # Department / branch photos
│   └── 📂 logo/                   # College logo (dark + white variants)
│
└── 📄 README.md                   # You are here!
```

> 💡 **Asset workflow:** drop a JPG/PNG into the right `assets/<category>/` folder and update the filename in the corresponding HTML — that's it. If the image is missing, a soft cream-tan gradient placeholder shows in its place; if it errors at runtime, JavaScript hides it gracefully.

[↑ Back to Top](#table-of-contents)

---

<a id="getting-started"></a>

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge — anything from 2020+)
- A code editor — **VS Code** recommended (the project plays nicely with the Live Server extension)
- **Git** for cloning

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/omm-0/GPCS-Placements-and-Academics.git

# 2. Navigate into the project
cd GPCS-Placements-and-Academics

# 3. Open in your browser
# Option A — double-click index.html
# Option B — VS Code → right-click index.html → "Open with Live Server"
# Option C — spin up a tiny local server:
python -m http.server 8000
# Then open http://localhost:8000
```

> ✅ **No build step. No `npm install`. No configuration.**
> Just clone the folder and open `index.html`.

[↑ Back to Top](#table-of-contents)

---

<a id="pages"></a>

## 📄 Page-by-Page Documentation

<details>
<summary><b>🏠 Home — <code>index.html</code></b></summary>

**Route:** `/index.html`
**Purpose:** Editorial introduction to the college. Shapes the visitor's first impression with motion, statistics, and history.

**Sections on the page:**

- **Hero** — name, motto, description, CTAs (`Explore Placements →`, `View Academics`)
- **Stats counters** — `35+ Years of Excellence`, `20 Acres Campus`, `₹4.8 LPA Highest Package`, `70% Mechanical Placement Rate`
- **About / Legacy** — founding story (1988) alongside a vertical milestone timeline (1988 → 2025)
- **Programs** — four diploma cards: Mechanical, Electrical, Cement Technology, Computer Science
- **Placement Highlights** — `₹4.8 LPA highest`, `₹2.0–2.5 LPA average`, `30 students hired in one day`
- **Recruiter marquee** — auto-scrolling strip of UltraTech, Birla, Prism, JK Super, Maruti Suzuki, Eicher, Krishna Maruti, Tata, Mahindra

**Special features:**

- Cinematic staggered hero entrance via CSS `@keyframes fadeUp` with delays
- Number counters animate from 0 → target with eased curves once they enter the viewport
- Marquee uses CSS-only infinite translate; gradient fade masks on both edges
- Hero floating orbs animate via `transform` keyframes

</details>

<details>
<summary><b>💼 Placements — <code>placements.html</code></b></summary>

**Route:** `/placements.html`
**Purpose:** A transparent, recruiter-grade view of the college's placement performance.

**Sections on the page:**

- **TPO featured card** — Mr. Shrikant Shukla, supported by Mr. Rajesh Shukla & Mr. Mayank Shukla
- **Statistics dashboard** — 6-card grid: Highest Package, Average Package, Minimum Package, Mechanical Placement Rate, Per-Batch Headcount, Mega Drive Record
- **Branch-wise breakdown** — Mechanical (~70%), Electrical (Growing — 20-student mega drive), Cement Tech (₹4.8 LPA), CS (off-campus focus)
- **Top recruiters** — categorised under Cement, Automotive & Manufacturing, Other Potential Recruiters
- **Roles & training** — primary roles offered + training & skill programs
- **Placement drive history** — vertical timeline: 2024 JK Super ₹4.50 LPA, 2024 UltraTech ₹4.80 LPA, May 2025 Mega Drive (30 students)

**Key data displayed:**
₹4.80 LPA highest, ₹2.0–2.5 LPA average, ₹1.2–1.6 LPA minimum, 70% Mechanical rate, 30 students hired in a single day (May 2025).

</details>

<details>
<summary><b>📚 Academics — <code>academics.html</code></b></summary>

**Route:** `/academics.html`
**Purpose:** A complete reference for prospective students and parents — affiliation, programs, evaluation, schedule, facilities, admission.

**Sections on the page:**

- **Affiliation banner** — RGPV, AICTE, OCBC, 3 Years (6 Semesters)
- **Program detail cards** for Mechanical (1991), Electrical, Cement Technology (only in MP), Computer Science (2006), each with hero image, description, key highlights and info-tags
- **Evaluation system** — semester table (Theory 70 / Sessional 20 / Assignments 10 / Practical 150 / Pass: 40%) plus animated horizontal bars
- **Academic calendar** — six cards: Daily Schedule, Odd Sem, Even Sem, Industrial Training, Vacation Programs, Final Year Project
- **Campus facilities** — eight tiles: Industrial Workshop, Cement Testing Lab, Electrical Machines Lab, SUN JAVA Lab, ORACLE Lab, Library, Academic Building, 20-Acre Green Campus
- **Admission pathways** — Route 1 (PPT / merit) and Route 2 (12th science / ITI lateral entry)

**Special features:** evaluation bars animate from `scaleX(0) → 1` once visible.

</details>

<details>
<summary><b>👨‍🏫 Faculty — <code>faculty.html</code></b></summary>

**Route:** `/faculty.html`
**Purpose:** Showcase the people behind the institution — leadership, placement cell, and department mentors.

**Sections on the page:**

- **Principal's Office** — Mr. Prahlad Kumar Jadia, with biography
- **Training & Placement Officer** — Mr. Shrikant Shukla, featured card
- **Placement mentors** — Mr. Rajesh Shukla, Mr. Mayank Shukla
- **Faculty directory** — department-wise filterable grid (All / Mechanical / Electrical / Cement Technology / Computer Science)

**Special features:**

- Department filter is a self-contained inline IIFE on the page (no extra JS file)
- Each avatar wraps an `<img>` over a gradient-filled circle — gradient acts as the fallback if a photo is missing

</details>

<details>
<summary><b>🖼️ Gallery — <code>gallery.html</code></b></summary>

**Route:** `/gallery.html`
**Purpose:** A visual tour of the 20-acre campus, labs, workshops, events and placement drives.

**Sections on the page:**

- **Sticky filter bar** — `All`, `Campus`, `Labs`, `Workshops`, `Events`, `Placements`
- **15-item grid** — main building, green campus, entrance, JAVA lab, cement lab, electrical lab, oracle lab, welding section, fitting & machining, workshop floor, tech fest, BIS campaign, mega drive, UltraTech drive, orientation
- **Lightbox modal** — full-image viewer with prev / next arrows and category caption

**Special features:**

- Filter performs animated fade-out / fade-in via dynamically-applied transitions
- Lightbox keyboard support: `Esc` closes, `←` / `→` navigate, click-outside-to-close
- Each item's image has `loading="lazy"`, fading in once decoded

</details>

<details>
<summary><b>📞 Contact — <code>contact.html</code></b></summary>

**Route:** `/contact.html`
**Purpose:** Single point for admissions, placement, and general enquiries.

**Sections on the page:**

- **Three info cards** — Address (Satna, MP — 485001), Phone (with office hours), Email
- **Enquiry form** — Name, Email, Phone, Subject (dropdown), Message
- **Success toast** — auto-dismissing confirmation after submit

**Special features:**

- Field-level validation: required-empty, email format, 10-digit Indian phone
- Errors render inline beneath each input; toast slides in on success and self-dismisses after 4 s

</details>

[↑ Back to Top](#table-of-contents)

---

<a id="design-system"></a>

## 🎨 Design System

The entire visual language is encoded as CSS custom properties in [`css/style.css`](css/style.css) and [`css/effects.css`](css/effects.css). Change a token, and every page reflects the change.

### 🎨 Color Palette

| Token            | Hex Code   | Usage                                            |
|------------------|------------|--------------------------------------------------|
| `--pink`         | `#998C73`  | Primary gradient start, accents                  |
| `--pink-dark`    | `#7A6B52`  | Hover states, scrollbar thumb, ring highlights   |
| `--pink-light`   | `#B8AC93`  | Soft accent borders                              |
| `--pink-pale`    | `#E6DFD0`  | Subtle backgrounds, image fallback gradient      |
| `--orange`       | `#63553E`  | Primary gradient end, CTAs, badges               |
| `--orange-light` | `#7A6B52`  | Secondary buttons                                |
| `--orange-pale`  | `#C9BFA8`  | Decorative tints, image fallback gradient        |
| `--bg-white`     | `#FFFFFF`  | Primary card / surface background                |
| `--bg-off-white` | `#EFF6F3`  | Alternating section backgrounds                  |
| `--bg-cream`     | `#E8F1EE`  | Timeline content blocks                          |
| `--text-primary` | `#2D2D2D`  | Headings                                         |
| `--text-secondary`| `#555555` | Body copy                                        |
| `--text-muted`   | `#888888`  | Captions, labels                                 |
| `--border-subtle`| `#D4CFC4`  | Dividers, card borders                           |

### ✏️ Typography

| Element            | Font       | Weight | Size                                  |
|--------------------|------------|--------|---------------------------------------|
| H1 (Hero)          | Poppins    | 800    | `clamp(2rem, 5.5vw, 3.8rem)`          |
| H2 (Section)       | Poppins    | 700    | `clamp(1.8rem, 4vw, 2.5rem)`          |
| H3 (Card title)    | Poppins    | 700    | 1.1 – 1.25 rem                        |
| Body               | Inter      | 400    | 1 rem, line-height 1.7                |
| Badges / Accents   | DM Sans    | 700    | 0.75 – 0.8 rem, uppercase, tracked    |

### 📐 Spacing & Radius

| Token             | Value                              |
|-------------------|------------------------------------|
| `--section-pad`   | 100 px (desktop) → 48 px (≤576 px) |
| `--container-max` | 1200 px                            |
| Card gap          | 24 – 32 px                         |
| `--radius-sm`     | 8 px                               |
| `--radius-md`     | 12 px                              |
| `--radius-lg`     | 20 px                              |
| `--radius-pill`   | 50 px                              |

### 🌫️ Shadows

| Token             | Value                                     |
|-------------------|-------------------------------------------|
| `--shadow-card`   | `0 4px 20px rgba(99, 85, 62, 0.08)`       |
| `--shadow-hover`  | `0 8px 32px rgba(99, 85, 62, 0.15)`       |
| `--shadow-nav`    | `0 2px 20px rgba(0, 0, 0, 0.08)`          |
| 3D card stack     | three layered shadows building real depth (small / medium / large) |

[↑ Back to Top](#table-of-contents)

---

<a id="js-modules"></a>

## ⚡ JavaScript Modules — Detailed

Every JS file is a self-contained IIFE — no globals, no inter-file dependencies. Total payload across all five modules is well under 20 KB.

<details>
<summary><b><code>js/main.js</code> — site-wide UX</b></summary>

**Purpose:** Wires up every page-agnostic interaction.

**Functions:**

- `handleNavbarScroll()` — toggles `.scrolled` on the navbar after 50 px of scroll
- `openMobileNav() / closeMobileNav()` — drives the hamburger menu, locks body scroll, manages aria states
- Active nav-link resolver — matches the URL filename to the corresponding `<a>` and adds `.active`
- Smooth-scroll anchor handler — intercepts `<a href="#…">` clicks, offsets by 80 px to clear the fixed navbar
- Scroll-down indicator — clicking the hero chevron jumps to `.stats-section`
- Lazy-image fade-in — adds `.loaded` to every `img[loading="lazy"]` once decoded; hides broken images on `error`

**APIs used:** `addEventListener` with `{ passive: true }` for the scroll handler, `requestAnimationFrame` indirectly via CSS transitions, native `<img>` `load` / `error` events.

</details>

<details>
<summary><b><code>js/counter.js</code> — animated stat counters</b></summary>

**Purpose:** Counts numbers up to their target once they scroll into view.

**Functions:**

- `animateCounter(el, target, duration)` — frame-driven count using `requestAnimationFrame` with an ease-out curve
- `IntersectionObserver` callback — fires `animateCounter` when `[data-counter]` enters the viewport, then unobserves

**Data attributes:** `data-counter`, `data-target`, `data-prefix` (e.g. ₹), `data-suffix` (e.g. ` LPA`, `%`, `+`).

**APIs used:** `IntersectionObserver`, `requestAnimationFrame`, `Number.parseFloat`.

</details>

<details>
<summary><b><code>js/scroll-animations.js</code> — reveal-on-scroll engine</b></summary>

**Purpose:** Reveals any `.animate-on-scroll` element when it enters the viewport.

**How it works:**

1. Reads the element's `data-animation` (`fade-up` / `fade-left` / `fade-right` / `scale-in`) and optional `data-delay`
2. Initial state set in CSS: `opacity: 0` plus a transform offset
3. `IntersectionObserver` adds `.animated` to the element, transitioning it back to `opacity: 1; transform: none`

**APIs used:** `IntersectionObserver` with a 12 % `threshold` and `rootMargin` to fire slightly before the element fully enters.

</details>

<details>
<summary><b><code>js/gallery.js</code> — filter + accessible lightbox</b></summary>

**Purpose:** Powers the gallery page's two interactions.

**Functions:**

- `initFilter()` — `.gallery-filter-btn` clicks toggle visibility on `.gallery-item[data-category]` with an animated fade
- `initLightbox()` — opens `#lightbox`, populates with the clicked item's `<img>` source, `data-title`, and `data-category`
- `openLightbox(index) / closeLightbox()` — manage state and body-scroll lock
- `showPrev() / showNext()` — wrap-around navigation across currently-visible items
- Keyboard handler — `Esc` closes, `←` / `→` navigate, click on backdrop closes

**APIs used:** DOM traversal, `event.key`, optional-chaining `?.` for source extraction, `requestAnimationFrame` for the fade transitions.

</details>

<details>
<summary><b><code>js/contact.js</code> — form validation + success toast</b></summary>

**Purpose:** Validates the enquiry form, surfaces errors inline, shows a confirmation toast.

**Functions:**

- `validate(form)` — checks: name non-empty, email matches RFC-light regex, phone is 10 digits, message non-empty
- `showError(field, message) / clearError(field)` — DOM helpers that render and clear error markers
- `showToast()` — slides in `.toast.success`, auto-hides after 4 s
- `onSubmit(e)` — `preventDefault`, run validation, on success call `showToast()` and reset the form

**APIs used:** native `FormData`, RegExp, `setTimeout`, CSS class toggles.

</details>

[↑ Back to Top](#table-of-contents)

---

<a id="responsive"></a>

## 📱 Responsive Breakpoints

Mobile-first defaults are progressively enhanced. The breakpoints below match the CSS media queries used across all stylesheets.

| Breakpoint   | What Changes                                                                              |
|--------------|-------------------------------------------------------------------------------------------|
| ≤ **1200 px** | Section padding shrinks (`100 → 80 px`), 4-column grids drop to 2 columns, footer becomes 2 columns |
| ≤ **992 px**  | Mobile nav activates, hamburger appears, single-column hero / about / programs layouts, faculty grid 2 columns |
| ≤ **768 px**  | Footer stacks to 1 column, hero CTAs stack vertically, stats grid 2 columns, gallery 2 columns |
| ≤ **576 px**  | Container padding tightens to 16 px, buttons shrink, stats / gallery / facilities collapse to 1 column |

Additional adaptive behaviour:

- 🤚 **Hover-only depth effects** (3D tilt + glare) collapse to a flat lift on touch devices
- 🐢 **`prefers-reduced-motion`** disables decorative animations (floating orbs, hover tilt) and shortens transitions
- 📜 **Fluid typography** — every heading uses `clamp()` so font sizes scale smoothly between breakpoints

[↑ Back to Top](#table-of-contents)

---

<a id="college-data"></a>

## 🏫 College Data Reference

Every figure on the site is backed by real institutional data. This section is the canonical source for any future content edit.

### 🏛️ College Overview

| Field              | Data                                                       |
|--------------------|------------------------------------------------------------|
| Full Name          | Government Polytechnic College, Satna                      |
| Established        | 1988                                                       |
| Location           | Satna, Madhya Pradesh, India — 485001                      |
| Campus             | 20 Acres                                                   |
| Workshop           | 38,000 sq. ft.                                             |
| Academic Building  | 1,50,000 sq. ft.                                           |
| Affiliation        | RGPV (Rajiv Gandhi Proudyogiki Vishwavidyalaya)            |
| Approval           | AICTE                                                      |
| Curriculum         | Outcome Based Curriculum (OCBC)                            |
| Motto              | _Shram-Ev-Jayate_ — Hardwork Always Wins                   |
| Principal          | Mr. Prahlad Kumar Jadia                                    |
| TPO                | Mr. Shrikant Shukla                                        |
| Office Hours       | 10:30 AM – 5:00 PM (Monday – Saturday)                     |

### 🎓 Programs Offered

| Program                     | Established | Duration         | Unique Feature                                    |
|-----------------------------|-------------|------------------|---------------------------------------------------|
| Mechanical Engineering      | 1991        | 3 Years (6 Sem)  | Flagship dept; ~70 % placement rate               |
| Electrical Engineering      | —           | 3 Years (6 Sem)  | 20 students placed in a single mega drive (May 2025) |
| Cement Technology           | 2000s       | 3 Years (6 Sem)  | **The only government polytechnic in MP** to offer this |
| Computer Science & Engg.    | 2006        | 3 Years (6 Sem)  | Oracle 9i & SUN Microsystems labs                 |

### 💼 Placement Data

| Metric                | Value                                       |
|-----------------------|---------------------------------------------|
| Highest Package       | ₹ 4.80 LPA (Cement Technology, UltraTech, 2024) |
| Average Package       | ₹ 2.0 – 2.5 LPA                             |
| Minimum Package       | ₹ 1.2 – 1.6 LPA                             |
| Mechanical Placement Rate | ~70 %                                   |
| Mega Drive Record     | 30 students hired in a single day (May 2025) |
| Per-Batch Headcount   | 10 – 20 students placed per on-campus drive |

### 🤝 Top Recruiters

| Company                  | Sector                |
|--------------------------|-----------------------|
| UltraTech Cement         | Cement                |
| Birla Cement             | Cement                |
| Prism Cement             | Cement                |
| JK Super Cement          | Cement                |
| Maruti Suzuki            | Automotive            |
| Eicher Motors            | Automotive            |
| Krishna Maruti Ltd       | Manufacturing         |
| Tata Motors              | Automotive            |
| Mahindra & Mahindra      | Automotive            |
| Jindal Stainless Limited | Steel & Metals        |

[↑ Back to Top](#table-of-contents)

---

<a id="deployment"></a>

## 🌐 Deployment Guide

The site is fully static — every host below works without modification.

### 🐙 GitHub Pages

```bash
# The repo already lives on GitHub. Just enable Pages:
# 1. Repo → Settings → Pages
# 2. Source: "Deploy from a branch"
# 3. Branch: main / (root)
# 4. Save

# Live URL: https://omm-0.github.io/GPCS-Placements-and-Academics/
```

### 🟢 Netlify

1. Sign in at [netlify.com](https://netlify.com)
2. **Add new site → Import an existing project**
3. Connect GitHub and select **GPCS-Placements-and-Academics**
4. Build settings: leave **build command** and **publish directory** blank — it's a static site
5. Click **Deploy site**
6. Netlify gives you a free `*.netlify.app` URL immediately

### ▲ Vercel

```bash
# Option A — CLI (one-time)
npm i -g vercel
vercel
# Follow prompts; accept defaults

# Option B — Dashboard
# Import the repo from vercel.com/new → "Other" framework → Deploy
```

### 🌍 Custom Domain

1. Buy a domain from GoDaddy / Namecheap / Hostinger
2. In your host's dashboard, add the custom domain
3. At your registrar, create:
   - **A record** → host's IP, **or**
   - **CNAME record** for `www` → host's domain
4. Enable HTTPS (free Let's Encrypt cert is provisioned automatically by all three platforms)

[↑ Back to Top](#table-of-contents)

---

<a id="roadmap"></a>

## 🔮 Future Roadmap

- [ ] Add real campus and event photographs into `assets/`
- [ ] Integrate a Google Maps embed on the Contact page
- [ ] Add a dark-mode toggle (CSS-variable swap)
- [ ] Create an alumni success-stories carousel
- [ ] Real-time placement statistics dashboard (JSON-driven)
- [ ] Blog / news section for college updates
- [ ] Multi-language support (Hindi + English)
- [ ] Progressive Web App (PWA) — offline access via Service Worker
- [ ] Open Graph / Twitter Card meta tags for richer link previews
- [ ] Student login portal for placement registration
- [ ] Integration with the college's management-system API
- [ ] Chatbot for admission queries

[↑ Back to Top](#table-of-contents)

---

<a id="contributing"></a>

## 🤝 Contributing

Contributions are welcome — bug fixes, copy edits, new sections, or design iterations.

```bash
# 1. Fork the repository on GitHub

# 2. Create a feature branch
git checkout -b feature/your-feature

# 3. Commit your changes with a descriptive message
git commit -m "Add: gallery lightbox swipe-on-mobile"

# 4. Push to your fork
git push origin feature/your-feature

# 5. Open a Pull Request on GitHub
```

> 🧹 Keep PRs focused — one logical change per PR. Match the existing code style: 2-space indent for HTML/CSS, IIFE-wrapped vanilla JS, no new dependencies.

[↑ Back to Top](#table-of-contents)

---

<a id="license"></a>

## 📝 License

This project is open source under the **MIT License**. You are free to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the software, subject to the conditions below.

```text
MIT License

Copyright (c) 2025 Om

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

[↑ Back to Top](#table-of-contents)

---

<a id="author"></a>

## 👨‍💻 Author

<div align="center">

**Om**
[![GitHub](https://img.shields.io/badge/GitHub-omm--0-181717?style=for-the-badge&logo=github)](https://github.com/omm-0)

If you found this project useful, consider giving it a ⭐ on GitHub — it helps a lot!

</div>

[↑ Back to Top](#table-of-contents)

---

<a id="acknowledgements"></a>

## 🙏 Acknowledgements

- 🏛️ **Government Polytechnic College, Satna** — for the institutional data, decades of placement excellence, and inspiration
- 🔤 **Google Fonts** — for `Poppins`, `Inter`, and `DM Sans`
- 🛡️ **[shields.io](https://shields.io)** — for the README badges
- 🌍 **The open-source community** — for the documentation patterns this README borrows from

---

<div align="center">

_Built with care, in pure HTML, CSS & JavaScript — for the students of GPC Satna._

**[↑ Back to Top](#top)**

</div>
