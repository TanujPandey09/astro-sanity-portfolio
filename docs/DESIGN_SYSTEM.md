# TanujBuilds & Novastaq — Unified Semantic Design System

## 1. Dual-Brand Architecture
Both identities share the exact same layout container, typography scale, spacing rhythm, card anatomy, form controls, and accessibility states — differing **only** in their semantic brand accent override:

| Semantic Token | TanujBuilds (`/`, `/projects`, `/templates`, `/about`, `/blogs`) | Novastaq (`/agency`, `/services/*`, `/industries/*`) |
| :--- | :--- | :--- |
| `--brand-accent` | `#5E6AD2` (Linear Indigo) | `#2563EB` (Novastaq Blue) |
| `--brand-accent-hover` | `#4F5BC0` | `#1D4ED8` |
| `--brand-accent-soft` | `#828FFF` (on dark) / `rgba(94,106,210,0.1)` (on light) | `#38BDF8` (on dark) / `#EAF1FE` (on light) |
| `--surface-dark` | `#0A0B0E` / `#11141E` | `#0B111A` / `#121A26` |
| `--surface-light` | `#FFFFFF` / `#F8FAFC` / `#F1F5F9` | `#FFFFFF` / `#F5F7FA` |
| `--text-primary` | `#0F172A` (light) / `#FFFFFF` (dark) | `#0B111A` (light) / `#FFFFFF` (dark) |
| `--text-secondary` | `#475569` (light) / `#CBD5E1` (dark) | `#4B5565` (light) / `#9AA6B8` (dark) |
| `--border-hairline` | `rgba(15, 23, 42, 0.08)` / `rgba(255, 255, 255, 0.10)` | `#E2E8F0` / `#1F2A3A` |

---

## 2. Layout & Spacing Scale
- **Max Container Width:** `max-w-7xl` (`1280px`)
- **Horizontal Padding:** `px-4 sm:px-6 lg:px-8`
- **Section Rhythm:** Desktop `py-20 lg:py-24` (80–96px), Mobile `py-14 sm:py-16` (56–64px)
- **Card Padding:** `p-6 sm:p-7` (24–28px), radii `rounded-2xl` (`16px`)
- **Touch Targets:** Minimum `44px–48px` height on buttons, links, and form inputs

---

## 3. Typography
- **Display Headings:** `Space Grotesk` (`font-grotesk`, tracking `-0.03em`)
- **Body Copy:** `Geist` / `Plus Jakarta Sans` (`font-sans`, `16px–18px`, line-height `1.6–1.7`)
- **Data / Eyebrows / Code:** `Geist Mono` / `JetBrains Mono` (`font-mono`, `tabular-nums`)

---

## 4. Iconography & Craft Floor
- **UI Icons:** Phosphor Duotone (`react-icons/pi`) — zero generic monochrome Lucide icons, zero emoji placeholders.
- **Tech Stack Logos:** Official multi-color Devicon SVGs + Simple Icons (`react-icons/si`).
- **Accessibility:** Visible `2px` focus rings, WCAG AA contrast (`>= 4.5:1` body, `>= 3:1` large text), `prefers-reduced-motion` support, semantic landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`).
