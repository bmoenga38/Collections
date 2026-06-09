# Hidden Gem Collections

A polished, fully-interactive **boutique fashion ecosystem** — a static web app (HTML · CSS · vanilla JS, no build step) that unifies discovery, delivery, and retail operations into one mobile-first experience.

> The runnable app lives in **[`HiddenGemApp/`](HiddenGemApp/)** — see its [README](HiddenGemApp/README.md) for full details.

## Quick start

```bash
# Clone
git clone https://github.com/bmoenga38/Collections.git
cd Collections/HiddenGemApp

# Run — just open index.html in any modern browser.
# (No server, no dependencies, no build.)
```

Then toggle your browser's device/mobile view — it's mobile-first and responsive up to desktop.

## What's inside

One app, **four role workspaces** — switch via the ☰ menu, the profile avatar, or the Account screen:

| Role | Highlights |
|------|-----------|
| **Customer** | Curated home, shop with search/filter/sort, product detail, cart, **M-Pesa checkout**, order tracking, wishlist |
| **Rider** | Job board, **OTP handover verification**, earnings dashboard |
| **Attendant** | Inventory hub (restock, low-stock alerts), add-product form |
| **Manager** | Insights (KPIs, charts, predictive AI), live fleet map |

### Featured experiences
- 💬 **Help Center + live-chat concierge** — searchable FAQ, WhatsApp/call/email channels, and a floating chat widget with quick replies
- ⚽ **Jersey drop** — FIFA World Cup 2026 (Argentina, Brazil, Portugal, Spain, Germany) and Premier League (Arsenal, Man Utd, Man City, Chelsea) kits
- 💳 **M-Pesa checkout** — STK-push simulation → confirmation → tracked order
- 🛒 Cart & ❤️ wishlist persisted via `localStorage`
- 🌗 Dark / light theme with remembered preference

## Tech & design

- **Stack:** Vanilla JS SPA (hash router, persisted state) · Tailwind (CDN) · Material Symbols
- **Font:** Space Grotesk
- **Palette:** Emerald `#0d9488` · Velvet Rose `#f43f5e` · Champagne Gold `#eab308`
- **Locale:** Kenyan — KES pricing, M-Pesa, Nairobi delivery areas

## Repository structure

```
Collections/
├── HiddenGemApp/        # The runnable app (open index.html)
│   ├── index.html
│   ├── css/styles.css
│   └── js/{data.js, app.js}
├── stitch_hidden_ge/    # Original Stitch design exports & DESIGN.md
└── README.md
```

To wire this to a real backend later, replace the data in `HiddenGemApp/js/data.js` with API calls — the UI layer stays unchanged.

---
*Prototype · demo data only.*
