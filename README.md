# APEX Catalog — Multi-Category Product Explorer

## Overview

A fast, modern product catalog built with Vite + React 18. Features dynamic category filtering, detailed product views, and icon-rich UI powered by React Icons.

## Technologies Used

| Layer | Technology | Purpose |
|---|---|---|
| Build Tool | **Vite** | Lightning-fast dev server and optimized production builds |
| Framework | **React 18** | Component-based UI with local state management |
| Styling | **CSS Modules** | Scoped, maintainable styles with zero runtime overhead |
| Icons | **React Icons** | Lightweight icon library with FontAwesome, Material Design, and more |
| Typography | **Bebas Neue** + **DM Sans** | Google Fonts for bold headers and readable body text |
| Data | **JSON import** (`catalog.json`) | Static data loaded at build time |
| State Management | **React `useState`** | Simple, local state for item selection |
| Navigation | **In-memory routing** | Lightweight client-side routing without dependencies |

---

## Architecture

```
App.jsx                         ← routing state (selectedItem)
├── pages/
│   ├── HomePage.jsx            ← hero, filter nav, category sections
│   └── DetailPage.jsx          ← full specs, related items, navigation icons
├── components/
│   ├── Header.jsx              ← sticky header with logo and category ticker
│   ├── CategorySection.jsx     ← per-category grid wrapper
│   ├── ItemCard.jsx            ← product card with preview specs
│   └── CategoryBadge.jsx       ← colored category label
└── data/
    └── catalog.json            ← product data with specs
```

### Key Features

- **Dynamic attribute rendering** - All product specs from JSON render automatically
- **Category-based theming** - Distinct colors for Cars, Bikes, Phones, Computers
- **React Icons integration** - FontAwesome arrows, Material Design circle separators
- **Image fallback** - Broken images display category letter instead
- **Smooth navigation** - Category filtering with smooth scroll behavior
- **CSS Modules** - Zero style conflicts, scoped component styles

---

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens at [http://localhost:5173](http://localhost:5173)

### Production Build

```bash
npm run build
```

Generates optimized bundle in `dist/`

### Preview Build

```bash
npm run preview
```

---

## Project Structure

```
catalog-app/
├── index.html                  ← Vite entry point
├── vite.config.js              ← Vite configuration with React plugin
├── package.json
├── public/
│   ├── logo.png
│   └── logo_transparent.png
├── src/
│   ├── App.jsx                 ← Main app component with routing
│   ├── index.jsx               ← React DOM render
│   ├── index.css               ← Global styles and tokens
│   ├── data/
│   │   └── catalog.json        ← Product catalog data
│   ├── components/
│   │   ├── Header.jsx / .module.css
│   │   ├── CategoryBadge.jsx / .module.css
│   │   ├── CategorySection.jsx / .module.css
│   │   └── ItemCard.jsx / .module.css
│   └── pages/
│       ├── HomePage.jsx / .module.css
│       └── DetailPage.jsx / .module.css
└── dist/                       ← Production build output
```

## Dependencies

- **react** (18.2.0) — UI library
- **react-dom** (18.2.0) — DOM rendering
- **react-icons** (5.0.1) — Icon library with multiple icon sets

## Dev Dependencies

- **vite** (5.0.8) — Build tool and dev server
- **@vitejs/plugin-react** (4.2.1) — Vite React plugin with JSX support
