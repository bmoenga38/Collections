# Hidden Gem Collections — Production Prototype

A polished, fully-interactive **static web app** (HTML · CSS · vanilla JS) built from your Stitch prototypes.
It unifies all the separate Stitch screens into **one cohesive mobile-first ecosystem** you can demo to customers.

## How to run

Just open **`index.html`** in any modern browser — no build step, no server, no dependencies.

> Tip: for the cleanest experience, open it and toggle your browser's device/mobile view (it's mobile-first and fully responsive to desktop).

## What's inside

One app, **four role workspaces** — switch via the ☰ menu, the profile avatar, or the Account screen:

| Role | Screens |
|------|---------|
| **Customer** | Home (curated bento + live flash sale + AI assistant), Shop (search, filter, sort), Product detail (gallery, size/colour, qty), Cart, **M-Pesa checkout flow**, Order tracking, Wishlist |
| **Rider** | Job board (active/completed tabs, go-online toggle), Job detail with **OTP handover verification**, Earnings dashboard |
| **Attendant** | Inventory Hub (stats, filters, restock), Add New Product form |
| **Manager** | Insights (KPIs, weekly chart, predictive AI), Live Fleet map |

## Real, working interactions (not just mockups)

- 🛒 **Cart** — add / remove / change quantity, persists across refresh (localStorage)
- 💳 **M-Pesa checkout** — STK-push simulation → payment confirmed → order created & tracked
- ❤️ **Wishlist** — save items, persists
- 🔎 **Search** — live filtering, incl. `under 5000` price queries
- 📦 **Order tracking** — animated delivery timeline
- 🔐 **Rider OTP** — real 4-digit handover verification (demo code shown on the card)
- 📊 **Inventory** — live restock, low-stock alerts, stock-value totals
- 🌗 **Dark / light theme** — toggles and remembers your choice
- 📱 Mobile bottom-nav + desktop top-nav, glassmorphism, smooth animations

## Design system

Carried over faithfully from your Stitch `DESIGN.md`:
- **Font:** Space Grotesk
- **Palette:** Emerald `#0d9488` · Velvet Rose `#f43f5e` · Champagne Gold `#eab308`
- **Style:** Modern high-contrast + glassmorphism, 24px card radii, Material Symbols icons
- **Locale:** Kenyan — KES pricing, M-Pesa, Nairobi delivery areas

## File structure

```
HiddenGemApp/
├── index.html        # App shell (top bar, drawer, nav, modals)
├── css/styles.css    # Design system, animations, components
└── js/
    ├── data.js       # Mock catalog, orders, jobs, inventory, insights
    └── app.js        # SPA engine: router, state, all views, cart, checkout
```

To wire this to a real backend later, replace the data in `js/data.js` with API calls — the UI layer stays unchanged.

---
*Prototype v1.0 · demo data only.*
