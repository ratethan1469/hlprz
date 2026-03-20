# UI Components

This folder contains reusable UI primitives used across the app. They are built with **Tailwind CSS** and match the HLPRZ brand (see `tailwind.config.ts`).

## Material Design 3 (M3)

**[Material Design 3](https://m3.material.io/components)** components are used where they fit best:

- **Top app bar** – The main header uses M3 [top app bar](https://m3.material.io/components/app-bars) styling: surface container, elevation (shadow-m3-1). The menu toggle uses **`IconButton`** (M3 [icon buttons](https://m3.material.io/components/icon-buttons): 48dp target, rounded).
- **Navigation bar** – On mobile, **`NavBar`** is an M3 [bottom navigation bar](https://m3.material.io/components/navigation-bar) with 5 destinations (Home, Programs, Savings, Investments, Resources). Best suited for switching views on small screens.
- **Buttons** – `Button` uses M3 [button](https://m3.material.io/components/buttons) variants: `filled` (primary), `tonal`, `outlined`, `text`. Legacy names `primary`/`secondary`/`ghost`/`outline` still work.
- **Filter chip** – The state filter uses `FilterChipSelect`, an M3-style [filter chip](https://m3.material.io/components/chips).
- **Cards** – `Card` supports M3 [card](https://m3.material.io/components/cards) variants: `m3-elevated` (section/hero), `m3-filled` (asides, e.g. “In [State]”), `m3-outlined` (list items on Programs, Savings, Investments, Resources). `LinkCard` uses M3 elevated style.
- **Divider** – `Divider` for M3-style [dividers](https://m3.material.io/components/divider) in lists or sections.
- **Chip** – Standalone `Chip` (filter, assist, input) for tags and filters.

M3 elevation and shape tokens are in `tailwind.config.ts` (`shadow-m3-1`, `shadow-m3-2`, `shadow-m3-3`; 12dp/16dp rounded corners).

## Ant Design illustrations

**[Ant Design](https://ant.design/)** provides built-in illustrations via the `Empty` and `Result` components. We use them through:

- **`EmptyState`** – Empty state placeholder (uses Ant Design’s default empty illustration). Use for “no results,” “no data,” etc.
- **`ResultIllustration`** – Result block with illustration by status: `info`, `success`, `error`, `warning`, `404`, `403`, `500`. Used on the home page (“Why this guide is free”) and the 404 page.

Illustrations follow [Ant Design’s illustration spec](https://ant-design.antgroup.com/docs/spec/illustration) (HiTu / Sea Hare style). The app wraps `antd` with `AntdRegistry` and `AntdProvider` in the root layout so these components render correctly.

## Using Uiverse.io for New Styles

**[Uiverse.io](https://uiverse.io)** is a free library of 5,800+ open-source UI elements (buttons, cards, inputs, loaders, etc.) in CSS and Tailwind. You can use them here by copying code into these components or new ones.

### How to use Uiverse in this project

1. **Browse** [uiverse.io](https://uiverse.io) (e.g. [Buttons](https://uiverse.io/buttons), [Cards](https://uiverse.io/cards), [Inputs](https://uiverse.io/inputs)).
2. **Pick** a component you like and click **"Get code"**.
3. **Choose** the **React** or **Tailwind** export (this app uses Next.js + Tailwind).
4. **Paste** the code:
   - **Replace** the contents of an existing component in this folder (e.g. replace `Button.tsx` body with the Uiverse button JSX and styles), or
   - **Create** a new file (e.g. `FancyButton.tsx`) and use it where needed.
5. **Adjust** colors to use the app’s brand tokens (e.g. `brand-500`, `brand-600`) so it fits the rest of the site.

### Components in this folder

| Component   | Use for                                      | Uiverse category to try |
|------------|-----------------------------------------------|--------------------------|
| `Button`   | Actions, mobile menu trigger                  | Buttons                  |
| `Card`     | Content blocks, asides, list items (incl. M3 variants) | Cards                    |
| `Chip`     | M3 filter/assist/input chips                  | —                        |
| `FilterChipSelect` | Single-select filter (e.g. state) with chip UI | —                  |
| `LinkCard` | Section links on the home page (M3 elevated)  | Cards (link wrapper)    |
| `Select`   | Fallback dropdown                             | Inputs / Select          |
| `Banner`   | State banner, tips, notices                   | Alerts / Notifications   |
| `Container`| Page width and padding                        | —                        |
| `Divider`  | M3 divider for lists/sections                 | —                        |
| `EmptyState` | No-data states (uses Ant Design illustration) | —                        |
| `IconButton` | M3 icon button (e.g. header menu)            | —                        |
| `ResultIllustration` | Info/success/404 blocks (Ant Design)   | —                        |

Replacing or adding Uiverse-based components here keeps the app consistent and makes it easy to refresh the look by swapping one file.
