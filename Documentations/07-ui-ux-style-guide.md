# UI/UX Style Guide — physiq-ai

**Version:** 1.0
**Date:** 2026-06-26
**Status:** Active

---

## 1. Design Principles

### 1.1 Core Principles

1. **Clarity over cleverness** — Every screen should be understandable in 3 seconds
2. **Progressive disclosure** — Show only what's needed, when it's needed
3. **Frictionless logging** — Logging a meal should take < 10 seconds
4. **Motivational, not judgmental** — Celebrate wins, never shame misses
5. **Offline-first feel** — The app should feel fast regardless of connection

### 1.2 Design Language

- **Clean and minimal** — White space is your friend
- **Rounded and friendly** — Soft corners, approachable feel
- **Vibrant but not loud** — Accent colors for energy, neutrals for calm
- **Accessible** — WCAG 2.1 AA compliance minimum

---

## 2. Color Palette

### 2.1 Primary Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Primary** | `#10B981` (Emerald 500) | Primary actions, progress, success states |
| **Primary Dark** | `#059669` (Emerald 600) | Hover states, active states |
| **Primary Light** | `#D1FAE5` (Emerald 100) | Backgrounds, highlights, subtle accents |

### 2.2 Accent Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Accent** | `#F59E0B` (Amber 500) | Streaks, achievements, warnings |
| **Accent Dark** | `#D97706` (Amber 600) | Hover states |
| **Accent Light** | `#FEF3C7` (Amber 100) | Backgrounds, subtle highlights |

### 2.3 Semantic Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Success** | `#22C55E` (Green 500) | Completed workouts, goals met |
| **Warning** | `#F59E0B` (Amber 500) | Approaching limits, streaks at risk |
| **Error** | `#EF4444` (Red 500) | Errors, missed goals |
| **Info** | `#3B82F6` (Blue 500) | Information, tips |

### 2.4 Neutral Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Gray 900** | `#111827` | Primary text |
| **Gray 700** | `#374151` | Secondary text |
| **Gray 500** | `#6B7280` | Placeholder text, icons |
| **Gray 300** | `#D1D5DB` | Borders, dividers |
| **Gray 100** | `#F3F4F6` | Backgrounds |
| **White** | `#FFFFFF` | Cards, modals |

### 2.5 Dark Mode Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Background** | `#111827` (Gray 900) | Main background |
| **Surface** | `#1F2937` (Gray 800) | Cards, elevated surfaces |
| **Surface Light** | `#374151` (Gray 700) | Input fields, secondary surfaces |
| **Text Primary** | `#F9FAFB` (Gray 50) | Primary text |
| **Text Secondary** | `#9CA3AF` (Gray 400) | Secondary text |

---

## 3. Typography

### 3.1 Font Family

```css
/* Primary font */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

/* Fallback for Indian languages (future) */
font-family: 'Noto Sans Devanagari', 'Inter', sans-serif;
```

### 3.2 Type Scale

| Name | Size | Weight | Line Height | Usage |
|------|------|--------|-------------|-------|
| **Display** | 32px / 2rem | Bold (700) | 1.2 | Hero numbers, large stats |
| **H1** | 24px / 1.5rem | Bold (700) | 1.3 | Page titles |
| **H2** | 20px / 1.25rem | Semibold (600) | 1.3 | Section titles |
| **H3** | 18px / 1.125rem | Semibold (600) | 1.4 | Card titles |
| **Body** | 16px / 1rem | Regular (400) | 1.5 | Primary body text |
| **Body Small** | 14px / 0.875rem | Regular (400) | 1.5 | Secondary text, descriptions |
| **Caption** | 12px / 0.75rem | Medium (500) | 1.4 | Labels, timestamps |
| **Button** | 14px / 0.875rem | Semibold (600) | 1 | Button text |

### 3.3 Font Weights

| Weight | Value | Usage |
|--------|-------|-------|
| Regular | 400 | Body text, descriptions |
| Medium | 500 | Captions, labels |
| Semibold | 600 | Headings, buttons, emphasis |
| Bold | 700 | Display numbers, page titles |

---

## 4. Spacing System

### 4.1 Base Unit

We use a 4px base unit. All spacing values are multiples of 4.

### 4.2 Spacing Scale

| Name | Value | Usage |
|------|-------|-------|
| **xs** | 4px | Tight spacing, icon padding |
| **sm** | 8px | Small gaps, inline elements |
| **md** | 16px | Standard spacing, card padding |
| **lg** | 24px | Section spacing, card margins |
| **xl** | 32px | Large section spacing |
| **2xl** | 48px | Page-level spacing |
| **3xl** | 64px | Hero section spacing |

### 4.3 Common Spacing Patterns

```css
/* Card padding */
.card-padding { padding: 16px; }

/* Page margins */
.page-margin { padding: 0 16px; }

/* Section gap */
.section-gap { margin-bottom: 24px; }

/* Stack (vertical spacing between children) */
.stack > * + * { margin-top: 16px; }
.stack-sm > * + * { margin-top: 8px; }
.stack-lg > * + * { margin-top: 24px; }
```

---

## 5. Border Radius

| Name | Value | Usage |
|------|-------|-------|
| **sm** | 4px | Small elements, badges |
| **md** | 8px | Buttons, inputs, cards |
| **lg** | 12px | Large cards, modals |
| **xl** | 16px | Bottom sheets, panels |
| **full** | 9999px | Avatars, pills, circular buttons |

---

## 6. Shadows

### 6.1 Light Mode

```css
/* Subtle elevation */
.shadow-sm {
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

/* Standard elevation */
.shadow-md {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

/* Elevated (modals, popups) */
.shadow-lg {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

/* Floating (FAB, sticky elements) */
.shadow-xl {
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}
```

### 6.2 Dark Mode

```css
/* Subtle elevation */
.shadow-sm-dark {
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

/* Standard elevation */
.shadow-md-dark {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.3);
}
```

---

## 7. Components

### 7.1 Buttons

#### Primary Button

```css
.btn-primary {
  background-color: #10B981;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 14px;
  transition: background-color 0.2s;
}

.btn-primary:hover {
  background-color: #059669;
}

.btn-primary:active {
  background-color: #047857;
}

.btn-primary:disabled {
  background-color: #D1D5DB;
  cursor: not-allowed;
}
```

#### Secondary Button

```css
.btn-secondary {
  background-color: transparent;
  color: #10B981;
  border: 1.5px solid #10B981;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 14px;
}

.btn-secondary:hover {
  background-color: #D1FAE5;
}
```

#### Ghost Button

```css
.btn-ghost {
  background-color: transparent;
  color: #374151;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 500;
  font-size: 14px;
}

.btn-ghost:hover {
  background-color: #F3F4F6;
}
```

#### Destructive Button

```css
.btn-destructive {
  background-color: #EF4444;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 14px;
}

.btn-destructive:hover {
  background-color: #DC2626;
}
```

### 7.2 Input Fields

#### Text Input

```css
.input {
  width: 100%;
  padding: 12px 16px;
  border: 1.5px solid #D1D5DB;
  border-radius: 8px;
  font-size: 16px;
  color: #111827;
  background-color: white;
  transition: border-color 0.2s;
}

.input:focus {
  outline: none;
  border-color: #10B981;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

.input::placeholder {
  color: #9CA3AF;
}

.input:disabled {
  background-color: #F3F4F6;
  cursor: not-allowed;
}
```

#### Search Input

```css
.search-input {
  width: 100%;
  padding: 12px 16px 12px 44px;
  border: 1.5px solid #D1D5DB;
  border-radius: 8px;
  font-size: 16px;
  background-image: url('/icons/search.svg');
  background-repeat: no-repeat;
  background-position: 16px center;
}
```

### 7.3 Cards

#### Standard Card

```css
.card {
  background-color: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.card-interactive {
  cursor: pointer;
  transition: box-shadow 0.2s, transform 0.2s;
}

.card-interactive:hover {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transform: translateY(-1px);
}
```

#### Stat Card

```css
.stat-card {
  background-color: white;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-card .value {
  font-size: 32px;
  font-weight: 700;
  color: #111827;
}

.stat-card .label {
  font-size: 12px;
  font-weight: 500;
  color: #6B7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
```

### 7.4 Progress Ring

```css
.progress-ring {
  transform: rotate(-90deg);
}

.progress-ring-circle {
  transition: stroke-dashoffset 0.5s ease-in-out;
}

/* Usage example */
.progress-ring-bg {
  stroke: #E5E7EB;
}

.progress-ring-fill {
  stroke: #10B981;
}
```

### 7.5 Badges

```css
.badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 8px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 500;
}

.badge-success {
  background-color: #D1FAE5;
  color: #065F46;
}

.badge-warning {
  background-color: #FEF3C7;
  color: #92400E;
}

.badge-error {
  background-color: #FEE2E2;
  color: #991B1B;
}

.badge-info {
  background-color: #DBEAFE;
  color: #1E40AF;
}
```

### 7.6 Avatars

```css
.avatar {
  width: 40px;
  height: 40px;
  border-radius: 9999px;
  background-color: #D1FAE5;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: #065F46;
}

.avatar-sm { width: 32px; height: 32px; font-size: 14px; }
.avatar-md { width: 40px; height: 40px; font-size: 16px; }
.avatar-lg { width: 56px; height: 56px; font-size: 20px; }
.avatar-xl { width: 80px; height: 80px; font-size: 28px; }
```

### 7.7 Bottom Navigation

```css
.bottom-nav {
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: white;
  border-top: 1px solid #E5E7EB;
  padding: 8px 0;
  padding-bottom: max(8px, env(safe-area-inset-bottom));
}

.bottom-nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 16px;
  color: #6B7280;
  font-size: 12px;
  font-weight: 500;
}

.bottom-nav-item.active {
  color: #10B981;
}

.bottom-nav-item svg {
  width: 24px;
  height: 24px;
  margin-bottom: 4px;
}
```

### 7.8 Modals

```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 50;
  animation: fadeIn 0.2s ease-out;
}

.modal-content {
  background-color: white;
  border-radius: 16px 16px 0 0;
  padding: 24px;
  padding-bottom: max(24px, env(safe-area-inset-bottom));
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

---

## 8. Layout Patterns

### 8.1 Screen Layout

```
┌─────────────────────────────────┐
│         Status Bar              │  (device)
├─────────────────────────────────┤
│         Header (56px)           │  (back, title, action)
├─────────────────────────────────┤
│                                 │
│                                 │
│         Content Area            │  (scrollable)
│                                 │
│                                 │
├─────────────────────────────────┤
│      Bottom Nav (64px)          │  (4-5 items)
└─────────────────────────────────┘
```

### 8.2 Dashboard Layout

```
┌─────────────────────────────────┐
│  Welcome, Rahul    🔔  👤       │
├─────────────────────────────────┤
│                                 │
│      ┌─────────────────┐        │
│      │   Calorie Ring  │        │
│      │    1,450/2,200  │        │
│      └─────────────────┘        │
│                                 │
│  ┌─────┐ ┌─────┐ ┌─────┐       │
│  │Log  │ │Log  │ │Log  │       │
│  │Meal │ │Water│ │Wt   │       │
│  └─────┘ └─────┘ └─────┘       │
│                                 │
│  ┌─────────────────────────┐    │
│  │   Today's Workout       │    │
│  │   Day 3: Upper Body     │    │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │   Recent Meals          │    │
│  │   Breakfast: Poha       │    │
│  └─────────────────────────┘    │
│                                 │
├─────────────────────────────────┤
│  🏠    🍽️    💪    👤           │
└─────────────────────────────────┘
```

### 8.3 List Layout

```
┌─────────────────────────────────┐
│  ←    Search Food               │
├─────────────────────────────────┤
│  🔍 Type to search...           │
├─────────────────────────────────┤
│  Recent                         │
│  ┌─────────────────────────┐    │
│  │ 🍽️ Poha          270 kcal│   │
│  │    Plate (150g)          │   │
│  └─────────────────────────┘    │
│  ┌─────────────────────────┐    │
│  │ 🍽️ Dal           116 kcal│   │
│  │    Cup (100g)            │   │
│  └─────────────────────────┘    │
│                                 │
│  Suggestions                    │
│  ┌─────────────────────────┐    │
│  │ 🍽️ Poha (Aval upma)     │   │
│  │    270 kcal              │   │
│  └─────────────────────────┘    │
└─────────────────────────────────┘
```

---

## 9. Iconography

### 9.1 Icon Set

We use **Lucide React** for icons.

### 9.2 Icon Sizes

| Name | Size | Usage |
|------|------|-------|
| **sm** | 16px | Inline with text, badges |
| **md** | 24px | Standard icons, navigation |
| **lg** | 32px | Feature icons, empty states |
| **xl** | 48px | Hero icons, onboarding |

### 9.3 Common Icons

| Icon | Name | Usage |
|------|------|-------|
| Home | `home` | Dashboard navigation |
| Utensils | `utensils` | Meal logging |
| Dumbbell | `dumbbell` | Workouts |
| Droplets | `droplets` | Water tracking |
| Scale | `scale` | Weight tracking |
| User | `user` | Profile |
| Bell | `bell` | Notifications |
| Settings | `settings` | Settings |
| TrendingUp | `trending-up` | Progress |
| Flame | `flame` | Streak |
| Crown | `crown` | Pro features |
| Search | `search` | Search |
| Plus | `plus` | Add items |
| ChevronRight | `chevron-right` | Navigation |
| Check | `check` | Completed |
| X | `x` | Close, delete |

---

## 10. Motion & Animation

### 10.1 Duration

| Name | Duration | Usage |
|------|----------|-------|
| **fast** | 150ms | Micro-interactions, hover states |
| **normal** | 250ms | Standard transitions, modals |
| **slow** | 400ms | Page transitions, complex animations |

### 10.2 Easing

```css
/* Standard easing */
ease: cubic-bezier(0.4, 0, 0.2, 1);

/* Enter easing (elements appearing) */
ease-out: cubic-bezier(0, 0, 0.2, 1);

/* Exit easing (elements leaving) */
ease-in: cubic-bezier(0.4, 0, 1, 1);
```

### 10.3 Common Animations

```css
/* Fade in */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Slide up (modals) */
@keyframes slideUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

/* Scale in (popups) */
@keyframes scaleIn {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

/* Pulse (notifications) */
@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

/* Progress ring fill */
@keyframes progressFill {
  from { stroke-dashoffset: var(--circumference); }
  to { stroke-dashoffset: var(--offset); }
}
```

---

## 11. Accessibility

### 11.1 Color Contrast

All text must meet WCAG 2.1 AA standards:
- Normal text: minimum 4.5:1 contrast ratio
- Large text (18px+): minimum 3:1 contrast ratio

### 11.2 Touch Targets

Minimum touch target size: **44x44px** (mobile)

### 11.3 Screen Readers

- All images must have `alt` text
- Icons must have `aria-label` or be decorative
- Form inputs must have labels
- Use semantic HTML (`<button>`, `<nav>`, `<main>`)

### 11.4 Focus States

```css
/* Visible focus ring */
*:focus-visible {
  outline: 2px solid #10B981;
  outline-offset: 2px;
}
```

---

## 12. Responsive Design

### 12.1 Breakpoints

| Name | Width | Usage |
|------|-------|-------|
| **sm** | 640px | Large phones |
| **md** | 768px | Tablets |
| **lg** | 1024px | Small laptops |
| **xl** | 1280px | Desktops |

### 12.2 Mobile-First Approach

Design for mobile first, then scale up. The primary experience is mobile (320px-428px).

---

*End of UI/UX Style Guide*
