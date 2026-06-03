---
name: Celeva Premium Talent
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#3c4a42'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#6c7a71'
  outline-variant: '#bbcabf'
  surface-tint: '#006c49'
  primary: '#006c49'
  on-primary: '#ffffff'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#4edea3'
  secondary: '#555f6f'
  on-secondary: '#ffffff'
  secondary-container: '#d6e0f3'
  on-secondary-container: '#596373'
  tertiary: '#585f6c'
  on-tertiary: '#ffffff'
  tertiary-container: '#9ca3b2'
  on-tertiary-container: '#323946'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#d9e3f6'
  secondary-fixed-dim: '#bdc7d9'
  on-secondary-fixed: '#121c2a'
  on-secondary-fixed-variant: '#3d4756'
  tertiary-fixed: '#dce2f3'
  tertiary-fixed-dim: '#c0c7d6'
  on-tertiary-fixed: '#151c27'
  on-tertiary-fixed-variant: '#404754'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  section-gap: 80px
---

## Brand & Style

The design system is engineered to feel like a high-end concierge service. It bridges the gap between a robust, professional SaaS tool and a premium entertainment boutique. The visual language is defined by **Minimalism** with subtle **Glassmorphism** accents to suggest transparency and modernity.

The emotional response should be one of "effortless luxury"—where the interface recedes to let high-quality celebrity imagery and data take center stage. We utilize heavy whitespace to reduce cognitive load, ensuring that the platform feels exclusive and curated rather than cluttered.

## Colors

This design system utilizes a high-contrast but soft-edged palette. 
- **Primary:** Emerald Green (#10b981) is used exclusively for calls to action, success states, and key navigational highlights. It represents growth, wealth, and vitality.
- **Secondary/Text:** Dark Charcoal (#1f2937) provides the grounding for the typography, ensuring maximum legibility without the harshness of pure black.
- **Neutral/Background:** A soft white (#f9fafb) acts as the canvas, preventing screen glare and providing a more "editorial" feel than stark white.
- **Borders:** Subtle grays (typically at 10-15% opacity) define containers without creating visual noise.

## Typography

The design system relies entirely on **Inter** to maintain a systematic, functional, and modern aesthetic. 

- **Headlines:** Use tighter letter-spacing and semi-bold weights to create a sense of authority.
- **Body Text:** Standard weight with generous line-height to ensure readability during long discovery sessions.
- **Labels:** Small-caps are used for metadata, category tags, and secondary navigation items to create a rhythmic hierarchy that doesn't compete with main headings.

## Layout & Spacing

The design system follows a **Fixed Grid** philosophy for desktop to maintain a premium "magazine" feel, while transitioning to a **Fluid Grid** for mobile devices. 

- **Grid:** A 12-column grid is used for desktop (centered).
- **Spacing Rhythm:** Based on an 8px scale. Padding and margins should consistently use multiples of 8 (16, 24, 32, 48, 64) to maintain mathematical harmony.
- **Safe Areas:** Large section gaps (80px+) are encouraged between different content blocks to emphasize the "spacious" brand personality.

## Elevation & Depth

Visual hierarchy is achieved through a combination of **Tonal Layers** and **Glassmorphism**. 

1.  **Base Layer:** The soft white background (#f9fafb).
2.  **Mid Layer (Cards):** Pure white (#ffffff) with a very soft, diffused shadow (0px 4px 20px rgba(0,0,0,0.04)).
3.  **Top Layer (Navigation/Modals):** A semi-transparent white (80% opacity) with a 12px backdrop blur. This "glass" effect should be used sparingly for fixed headers and floating action panels to create a sense of depth and luxury.
4.  **Outlines:** Instead of heavy shadows, use 1px solid borders in a very light gray (#e5e7eb) to define object boundaries.

## Shapes

The shape language is distinctly friendly and modern. While the base `roundedness` is set to 2 (0.5rem), this design system heavily utilizes "extra-large" corners for high-level containers.

- **Standard Elements:** Buttons and input fields use 0.5rem (rounded).
- **Feature Cards:** Celebrity profile cards and booking modules should use `rounded-2xl` (1.5rem) to evoke a modern, high-end app aesthetic.
- **Imagery:** All talent photos must have the same 1.5rem corner radius to match the container logic.

## Components

- **Buttons:** 
    - *Primary:* Emerald Green background, white text. Bold, 16px padding (left/right).
    - *Secondary:* Ghost style with a subtle gray border or a light emerald tint (10% opacity).
- **Input Fields:** Minimalist design with a 1px border. On focus, the border transitions to Emerald Green with a soft outer glow.
- **Chips/Badges:** Used for talent categories (e.g., "Musician," "Athlete"). These use a pill-shape with a light gray background and charcoal text.
- **Talent Cards:** The cornerstone of the platform. Features high-resolution imagery, a "Verified" badge using the primary color, and a glassmorphic footer overlay for names/pricing.
- **Lists:** Clean, border-bottom separation only. High vertical padding (24px) between list items to maintain the spacious vibe.