---
name: Hidden Gem Collections
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#bcc9c6'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#879391'
  outline-variant: '#3d4947'
  surface-tint: '#6bd8cb'
  primary: '#6bd8cb'
  on-primary: '#003732'
  primary-container: '#29a195'
  on-primary-container: '#00302b'
  inverse-primary: '#006a61'
  secondary: '#ffb2b7'
  on-secondary: '#67001b'
  secondary-container: '#b50036'
  on-secondary-container: '#ffc2c4'
  tertiary: '#f7be1d'
  on-tertiary: '#3f2e00'
  tertiary-container: '#b68a00'
  on-tertiary-container: '#372700'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#89f5e7'
  primary-fixed-dim: '#6bd8cb'
  on-primary-fixed: '#00201d'
  on-primary-fixed-variant: '#005049'
  secondary-fixed: '#ffdadb'
  secondary-fixed-dim: '#ffb2b7'
  on-secondary-fixed: '#40000d'
  on-secondary-fixed-variant: '#92002a'
  tertiary-fixed: '#ffdf9a'
  tertiary-fixed-dim: '#f7be1d'
  on-tertiary-fixed: '#251a00'
  on-tertiary-fixed-variant: '#5a4300'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
  body-lg:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  label-md:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 16px
  margin-mobile: 24px
  margin-desktop: 64px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

This design system is engineered for a high-end, boutique e-commerce experience that balances the raw, technical edge of modern typography with the lush, tactile feel of luxury fashion. The brand personality is exclusive yet accessible, focusing on the "find"—the rare item that stands out in a crowded market.

The visual style is **Modern High-Contrast**, blending minimalist layouts with **Glassmorphism** for a layered, depth-rich mobile experience. It utilizes heavy whitespace to allow product photography to breathe, punctuated by vibrant primary and secondary tones that drive conversion and highlight seasonal collections. The emotional response is one of discovery and prestige, ensuring every interaction feels like entering a high-end physical showroom.

## Colors

The palette is designed for maximum impact against both deep and light canvases. 

- **Premium Emerald Green (#0d9488)** acts as the primary driver for action, used for "Add to Cart" flows and primary navigation states.
- **Velvet Rose (#f43f5e)** provides a sophisticated secondary contrast, reserved for high-intent interactions like "Favorites" or limited-time promotional headers.
- **Champagne Gold (#eab308)** is used sparingly as an accent for "New In," "Limited Edition," or loyalty tier badges to signify value.
- **Neutrals** shift from a deep, obsidian slate in dark mode to a clean, architectural white in light mode. 

Theme transitions must use a 300ms ease-in-out curve to maintain the premium feel during mode switching.

## Typography

This design system exclusively employs **Space Grotesk** to create a cohesive, technical, and editorial aesthetic. 

- **Headlines** utilize the 700 weight with tight letter-spacing to mirror luxury editorial layouts.
- **UI Labels** (Buttons, Tabs, Tags) use the 500 weight, often set in uppercase for high-contrast legibility.
- **Body Text** remains at 400 weight with generous line height to ensure readability of product descriptions during extended browsing sessions.
- **Scale:** On mobile devices, use `headline-lg-mobile` for section headers to ensure content remains impactful without overwhelming the viewport.

## Layout & Spacing

The layout philosophy follows a **Fluid Grid** model optimized for mobile-first consumption. 

- **Mobile (under 600px):** 4-column grid with 24px outer margins and 16px gutters.
- **Desktop (over 1200px):** 12-column fixed-width grid (max 1440px) with 64px margins.

Spacing follows a 4px base unit. Vertical rhythm is established through "stacks" (8px/16px/32px) to clearly group product information (Title, Price, Variants) while maintaining a high-fashion, airy feel between sections.

## Elevation & Depth

Hierarchy is established through a combination of **Glassmorphism** and **Tonal Layering**. 

1.  **Sticky Elements:** Navigation bars and bottom CTA docks must use a backdrop blur (20px) with a semi-transparent surface (60% opacity) to maintain a sense of context and depth as the user scrolls through high-resolution imagery.
2.  **Product Surfaces:** Use a subtle, high-diffusion shadow (0px 10px 30px rgba(0,0,0,0.1)) to lift product cards from the base background.
3.  **Active States:** When a user interacts with a card, the elevation should increase slightly via scale (1.02x) and shadow intensity to provide tactile feedback.

## Shapes

The shape language is sophisticated and modern, moving away from sharp industrial edges toward organic, friendly geometry.

- **Base Elements:** Buttons, input fields, and small tags utilize a 0.5rem (8px) radius.
- **Cards:** Product containers and modal sheets feature a prominent **24px (rounded-2xl)** radius, creating a soft, premium frame for sharp fashion photography.
- **Icons:** Use linear icons with rounded terminals to match the font's geometric nature.

## Components

### Buttons
- **Primary:** Solid Emerald Green (#0d9488) with white text. High-contrast, 700 weight labels.
- **Secondary:** Transparent with a 2px stroke of Velvet Rose (#f43f5e).
- **Ghost:** Text-only with emerald hover states for low-priority actions.

### Cards
- **Product Card:** 24px corner radius. Image spans the full width of the card. Text content is padded by 16px. In dark mode, use a 1px subtle border (#1e293b) to define the edge against the background.

### Input Fields
- Underlined style or softly rounded (8px) containers. Focus state uses a 2px Emerald Green border.

### Chips & Badges
- **Status Badges:** Use Champagne Gold (#eab308) with black text for "Exclusive" or "New" tags. 
- **Filter Chips:** Pill-shaped (rounded-full) with primary emerald backgrounds when selected.

### Navigation
- **Top Bar:** Glassmorphic blur with Space Grotesk 700 for the brand wordmark.
- **Bottom Dock:** A persistent "Add to Cart" glassmorphic bar on product detail pages to maximize conversion.