# NOVA PROTOCOL — Technical Specification

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| next | ^15.0.0 | Framework (App Router) |
| react | ^19.0.0 | UI library |
| react-dom | ^19.0.0 | React DOM renderer |
| tailwindcss | ^4.0.0 | Utility-first CSS |
| @tailwindcss/postcss | ^4.0.0 | PostCSS integration |
| typescript | ^5.0.0 | Type safety |
| @types/react | ^19.0.0 | React type definitions |
| @types/react-dom | ^19.0.0 | React DOM type definitions |
| framer-motion | ^11.0.0 | React animation library (scroll-triggered reveals, hover states, page-load sequence, stagger) |
| lucide-react | ^0.460.0 | Stroke-based icon library (all icons defined in design) |

No shadcn/ui components required — the design is 100% custom glassmorphism with no standard UI primitives (forms, dialogs, tables, dropdowns, etc.).

---

## Component Inventory

### Layout Components

| Component | Source | Reuse | Notes |
|-----------|--------|-------|-------|
| **Navigation** | Custom | Once | Fixed nav bar with scroll-triggered glassmorphism background. Background transitions from transparent → `rgba(10,10,10,0.85)` + `backdrop-filter: blur(12px)` past 50px scroll. |
| **Footer** | Custom | Once | Combined with CTA section. Brand, nav links, social icons, copyright bar. |

### Section Components

| Component | Source | Notes |
|-----------|--------|-------|
| **HeroSection** | Custom | Full-viewport. Title with gradient underline shimmer, pill badge, CTA buttons, scroll indicator. Orchestrates 7-step page-load animation sequence. |
| **ProblemSection** | Custom | Large statement with selective gray-colored words. Single horizontal divider. |
| **SolutionSection** | Custom | Standard heading pattern + description paragraph + centered divider. |
| **FeaturesSection** | Custom | 2x2 card grid. Each card has unique top-accent gradient border. |
| **UseCasesSection** | Custom | 2x2 card grid. Each card has unique left-accent gradient border. |
| **HowItWorksSection** | Custom | 3-column step cards with connector arrows between them. |
| **CTAFooterSection** | Custom | Large CTA block above footer content. |

### Reusable Components

| Component | Source | Used By | Notes |
|-----------|--------|---------|-------|
| **PrimaryButton** | Custom | Hero, CTA | Glassmorphism base + Blue Border Glow gradient border. Hover: lift + brighter border + blue shadow. |
| **SecondaryButton** | Custom | Hero, Nav | Transparent + subtle white border. Hover: brighter border + slight fill. |
| **GlassmorphismCard** | Custom | Features, UseCases, HowItWorks | `rgba(26,26,26,0.6)` + `blur(12px)` + inner shadow. Interactive variant adds hover lift. |
| **AnimatedPillBadge** | Custom | Hero | Pill with continuous shimmer sweep (3s cycle) + scanline texture overlay. |
| **SectionHeading** | Custom | Solution, Features, UseCases, HowItWorks | Overline label + H1 heading + optional subtitle. Staggered entrance (overline → heading → subtitle at 150ms intervals). |
| **HorizontalDivider** | Custom | Problem, Solution, Features, CTA, Footer | Gradient line (Silver Border Glow). Animated variant scales from 0→1 on scroll. |
| **DotGridPattern** | Custom | Hero (background) | CSS `radial-gradient` dot pattern. Full-width decorative element. |
| **StepConnector** | Custom | HowItWorks | Arrow pair between step cards. Subtle opacity pulse animation (2s cycle). |
| **ScrollIndicator** | Custom | Hero | Chevron-down with continuous bounce (2s cycle). Fades out past 100px scroll. |

### Hooks

| Hook | Purpose |
|------|---------|
| **useScrollPosition** | Track scroll Y position for nav background transition and scroll indicator fade. Lightweight: reads `window.scrollY` on scroll event with `requestAnimationFrame` throttle. |
| **useInView** | Wrapper around Framer Motion's `useInView` (or IntersectionObserver) with consistent threshold (0.3 for sections, 0.2 for grids, 0.25 for steps). |

---

## Animation Implementation

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| **Page Load Sequence** (7-step orchestrated entrance) | Framer Motion | `AnimatePresence` + `motion.div` with `initial`/`animate` states. Use `delay` prop to stagger: nav (200ms), title (400ms), subtitle (600ms), buttons (800ms), badge (1000ms), indicator (1200ms). | Medium |
| **Nav Background Transition** | Framer Motion | `motion.nav` with `animate` driven by scroll state. Switch background/border classes when `scrollY > 50`. | Low |
| **Section Reveal (standard)** | Framer Motion | Reusable `motion.div` wrapper with `initial={{ opacity: 0, y: 30 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, amount: 0.3 }}`, `transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}`. | Low |
| **Section Heading Stagger** | Framer Motion | Parent `motion.div` with `staggerChildren: 0.15` in `transition`. Each child (overline, heading, subtitle) is a `motion.div` with fade+translateY. | Low |
| **Card Stagger Reveal** | Framer Motion | Parent grid `motion.div` with `staggerChildren: 0.15`. Each GlassmorphismCard wraps its content in a `motion.div` with standard reveal animation. | Low |
| **Card Hover (lift + glow)** | Framer Motion | `whileHover={{ y: -4 }}` on card wrapper. Border/shadow changes via Tailwind `hover:` classes or `whileHover` styling. | Low |
| **Pill Badge Shimmer** | CSS Keyframes | `@keyframes shimmer` translating a gradient pseudo-element from `translateX(-80px)` to `translateX(calc(100% + 80px))`, 3s infinite. Pure CSS, no JS library needed. | Low |
| **Title Underline Shimmer** | CSS Keyframes | Same shimmer pattern as pill badge, 4s cycle. Applied to a pseudo-element on the title underline. | Low |
| **Scroll Indicator Bounce** | Framer Motion | `animate={{ y: [0, 8, 0] }}` with `transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}`. Opacity fade linked to scroll position (fade out past 100px). | Low |
| **Step Connector Pulse** | CSS Keyframes | `@keyframes pulse` toggling opacity between 0.15 and 0.35, 2s infinite. | Low |
| **Divider Line Scale** | Framer Motion | `initial={{ scaleX: 0 }}`, `whileInView={{ scaleX: 1 }}` with `transformOrigin` set to `"left"` or `"center"` as needed. | Low |
| **Step Sequential Reveal** | Framer Motion | Custom stagger: Card1 (0ms) → Connector1→2 (+300ms) → Card2 (+150ms) → Connector2→3 (+300ms) → Card3 (+150ms). Use explicit `delay` values on each `motion.div`. | Medium |
| **Button Hover (all variants)** | Framer Motion + Tailwind | `whileHover={{ y: -2 }}` + Tailwind `hover:` classes for border/shadow color changes. | Low |
| **Dot Grid Fade In** | Framer Motion | Part of page load sequence. `initial={{ opacity: 0 }}`, `animate={{ opacity: 0.4 }}` with `transition={{ delay: 0.1, duration: 0.8 }}`. | Low |
| **Scroll Indicator Fade Out** | Framer Motion | `animate={{ opacity: scrollY > 100 ? 0 : 0.5 }}` driven by scroll state from `useScrollPosition`. | Low |

---

## Other Key Decisions

### Icon Strategy

All icons are inline SVG via **lucide-react**. The design's icon table (24+ icons) maps directly to lucide exports (e.g., `Cpu`, `Network`, `Award`, `Layers`, `Users`, `TrendingUp`, `Activity`, `Gift`, `Wallet`, `MousePointer`, `Coins`, `Rocket`, `FileText`, `BookOpen`, `Zap`, `Shield`, `BarChart`, `ArrowRight`, `ChevronDown`, `ExternalLink`, `Github`, `Twitter`, `Globe`). This eliminates any need for custom SVG assets.

### Gradient Border Implementation

The four gradient border variants (Silver, Blue, Amber, Emerald) appear on buttons, cards, and decorative lines. The most reliable approach is **pseudo-elements with `border-image` or `background-clip` technique**:

- For 1px borders (buttons, dividers): Use a `::before` pseudo-element with `background: linear-gradient(...)` and `mask`/`mask-composite` to create a 1px gradient border.
- For accent borders (card top/left edges): Use `border-image: linear-gradient(...) 1` on the respective edge.
- Alternatively: Wrap content in a container with `padding: 1px`, apply gradient background, and nest content with solid dark background for a "border" effect. This is more broadly compatible.

### No Routing

Single-page site with no internal navigation routes. Anchor links (`#features`, `#use-cases`, etc.) can smooth-scroll to section IDs. No `next/router` or route transitions needed.

### Custom Scrollbar

Implement via a global CSS snippet in `globals.css` using `::-webkit-scrollbar` selectors. This is purely decorative and has no functional impact.

### No External Assets

The design explicitly states "No image assets — all elements are CSS/SVG based." No asset generation, no public folder images, no CDN dependencies.
