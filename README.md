# GPC Satna — Official Website

Static website for **Government Polytechnic College, Satna** (Madhya Pradesh, India). Built with pure HTML, CSS, and JavaScript — no frameworks, no build tools, no dependencies.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 (semantic, ARIA-accessible) |
| Styling | CSS3 — custom properties, Grid, Flexbox |
| Scripting | Vanilla JavaScript (ES6+, IIFE pattern) |
| Fonts | Google Fonts — Poppins, Inter, DM Sans |
| Dependencies | None |

---

## File Structure

```
GPC-P.A/
│
├── index.html              # Home page
├── academics.html          # Programs & curriculum
├── placements.html         # Placement stats & recruiters
├── faculty.html            # Staff & faculty directory
├── gallery.html            # Filterable photo gallery
├── contact.html            # Contact form & info
│
├── css/
│   ├── style.css           # Global styles, navbar, footer, design tokens
│   ├── home.css            # Home page — hero, stats, programs, marquee
│   ├── academics.css       # Academics page — program cards, evaluation
│   ├── placements.css      # Placements page — stats dashboard, recruiter grid
│   ├── faculty.css         # Faculty page — profile cards
│   ├── gallery.css         # Gallery page — filter grid, lightbox
│   └── contact.css         # Contact page — form, info cards, toast
│
├── js/
│   ├── main.js             # Navbar scroll effect, mobile menu, active links
│   ├── counter.js          # Animated number counters (IntersectionObserver)
│   ├── scroll-animations.js # Fade/scale animations triggered on scroll
│   ├── gallery.js          # Gallery filter + lightbox with keyboard nav
│   └── contact.js          # Form validation, error messages, toast alerts
│
└── assets/                 # Static assets (images, icons, media)
```

---

## Pages

### `index.html` — Home
- Hero with CTA buttons
- Animated statistics counters
- College history timeline
- Department overview cards
- Placement highlights with recruiter marquee

### `academics.html` — Academics
- Affiliation badges (RGPV, AICTE)
- Per-department program cards with highlights
  - Mechanical Engineering (est. 1991)
  - Electrical Engineering
  - Cement Technology *(only program of its kind in MP)*
  - Computer Science & Engineering (est. 2006)
- Evaluation system and skill development sections

### `placements.html` — Placements
- TPO profile card
- Placement statistics dashboard (highest, average, total placed)
- Branch-wise placement breakdown
- Recruiting companies and roles
- Student success stories

### `faculty.html` — Faculty
- Principal's profile
- TPO profile
- Faculty directory

### `gallery.html` — Gallery
- Category filter buttons (Campus, Labs, Workshops, Events, Placements)
- Lightbox modal viewer
- Keyboard navigation (← → arrows, Esc to close)

### `contact.html` — Contact
- Location, phone, and email cards
- Validated contact form (email regex, 10-digit phone, required fields)
- Toast notification on submit (success / error)

---

## JavaScript Modules

### `main.js`
Runs on every page. Handles:
- Navbar blur/shadow effect on scroll
- Mobile hamburger menu and overlay
- Active nav link highlighting based on current URL
- Smooth scroll for anchor links

### `counter.js`
Triggered on pages with `[data-counter]` elements. Uses `IntersectionObserver` to start counting when the stat enters the viewport. Animates with a cubic ease-out curve via `requestAnimationFrame`.

### `scroll-animations.js`
Adds `fade-up`, `fade-left`, `fade-right`, and `scale-in` reveal animations to elements as they scroll into view. Section underlines expand on scroll. Child elements animate with staggered delays (0.1s each).

### `gallery.js`
Filter buttons toggle visibility of gallery items by `data-category`. Lightbox opens on image click with prev/next navigation and keyboard support.

### `contact.js`
Validates form fields before submission. Shows inline error messages beneath invalid fields. Displays a slide-in toast notification on submission outcome.

---

## Design System

### Colors

| Token | Value | Usage |
|---|---|---|
| `--pink` | `#998C73` | Primary gradient start |
| `--orange` | `#63553E` | Primary gradient end |
| Text primary | `#2D2D2D` | Headings |
| Text secondary | `#555555` | Body copy |
| Text muted | `#888888` | Labels, captions |
| Background | `#FFFFFF` / `#EFF6F3` | Page & section backgrounds |
| Footer | `#1e1e1e` | Dark footer |

### Typography

| Token | Font | Usage |
|---|---|---|
| `--font-heading` | Poppins | All headings (H1–H4) |
| `--font-body` | Inter | Body text, paragraphs |
| `--font-accent` | DM Sans | Labels, badges, small text |

### Spacing & Layout

- Container max-width: `1200px`
- Section padding: `100px` vertical (reduced at smaller breakpoints)
- Border radii: `--radius-sm` / `--radius-md` / `--radius-lg` / `--radius-pill`

### Responsive Breakpoints

| Breakpoint | Behavior |
|---|---|
| `≤ 1200px` | Grid collapses to 2 columns, padding reduced |
| `≤ 992px` | Mobile nav (hamburger), single-column layout |
| `≤ 768px` | Footer stacks to single column |
| `≤ 576px` | Mobile-optimized spacing and buttons |

---

## Script Loading Order

All pages load scripts in this order:

```html
<script src="js/main.js"></script>
<script src="js/counter.js"></script>
<script src="js/scroll-animations.js"></script>
```

Page-specific scripts are added after:

```html
<!-- gallery.html only -->
<script src="js/gallery.js"></script>

<!-- contact.html only -->
<script src="js/contact.js"></script>
```

---

## Deployment

This is a fully static site — no build step required.

**Any of these work:**
- GitHub Pages
- Netlify (drag & drop the folder)
- Vercel
- Any static file server

Just upload the entire project folder. The entry point is `index.html`.

---

## College at a Glance

| Detail | Info |
|---|---|
| Established | 1988 |
| Location | Satna, Madhya Pradesh |
| Campus | 20 acres |
| Affiliation | RGPV |
| Approval | AICTE |
| Principal | Mr. Prahlad Kumar Jadia |
| TPO | Mr. Shrikant Shukla |
| Highest Package | ₹4.8 LPA (Cement Tech, 2024) |
| Average Package | ₹2.0 – 2.5 LPA |
