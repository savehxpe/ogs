---
name: Outworld Geospatial
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#5d4038'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#926f66'
  outline-variant: '#e7bdb2'
  surface-tint: '#b12d00'
  primary: '#ad2c00'
  on-primary: '#ffffff'
  primary-container: '#d83900'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb5a0'
  secondary: '#5d5c74'
  on-secondary: '#ffffff'
  secondary-container: '#e2e0fc'
  on-secondary-container: '#63627a'
  tertiary: '#4f5b7c'
  on-tertiary: '#ffffff'
  tertiary-container: '#687496'
  on-tertiary-container: '#fefcff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbd1'
  primary-fixed-dim: '#ffb5a0'
  on-primary-fixed: '#3b0900'
  on-primary-fixed-variant: '#872000'
  secondary-fixed: '#e2e0fc'
  secondary-fixed-dim: '#c6c4df'
  on-secondary-fixed: '#1a1a2e'
  on-secondary-fixed-variant: '#45455b'
  tertiary-fixed: '#dae2ff'
  tertiary-fixed-dim: '#bac6ec'
  on-tertiary-fixed: '#0d1a38'
  on-tertiary-fixed-variant: '#3a4666'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  gutter-sm: 12px
  gutter-md: 20px
  margin-mobile: 16px
  margin-desktop: 32px
  panel-width: 360px
---

## Brand & Style

The design system is engineered for high-stakes geospatial logistics and field operations. The brand personality is **Technical, Rugged, and Precise**, reflecting a platform that manages complex data across vast geographical distances. It is designed to evoke a sense of absolute reliability and mission-critical clarity.

The visual style is **Industrial Modernism**. It prioritizes high-contrast visibility to ensure legibility in extreme outdoor lighting conditions, such as direct sunlight in Southern Africa. The interface utilizes a "Utility-First" approach: every element exists to facilitate rapid data ingestion and spatial navigation. We employ sharp, functional lines and a robust structural grid to ground the technical nature of the data. 

**Core Directives:**
- **Visibility:** Maximum contrast for all critical status indicators and text.
- **Precision:** Use of hairline strokes and monospaced numerical data for alignment.
- **Durability:** UI elements should feel substantial and "tactical," avoiding fragile or overly decorative flourishes.

## Colors

The color palette is anchored by **Logistics Orange (#FF4500)**, a high-visibility signal color used exclusively for primary actions and critical map markers. This is balanced by **Deep Space Blue (#1A1A2E)**, which provides a heavy, grounding force for headers, navigation, and structural backgrounds.

- **Primary (Logistics Orange):** Reserved for the most important "Mission Start" actions and active tracking states.
- **Secondary (Deep Space Blue):** Used for sidebar navigation and secondary information architecture to provide high-contrast text rendering.
- **Surface Strategy:** We use a pure White (#FFFFFF) for the primary content canvas to maximize the luminance contrast ratio. A Light Gray (#F4F4F9) is used for secondary panels and utility bars to create subtle visual depth without sacrificing legibility.
- **Status Colors:** These are saturated and clear, following standard logistics signaling (Green for delivered/active, Red for failure/stoppage, Amber for delay/warning).

## Typography

The typography system utilizes **Inter** for its exceptional legibility and neutral, technical character. It is a typeface that performs well at small sizes and high-density information displays.

- **Headlines:** Use Bold weights to create a strong visual hierarchy against the map interface.
- **Labels:** We utilize **label-caps** for metadata headers and secondary navigation items to differentiate them from actionable body text.
- **Technical Data:** For GPS coordinates, timestamps, and VIN numbers, the system defaults to a monospaced font (JetBrains Mono) to ensure vertical alignment of digits, which is critical for rapid scanning of tabular logistics data.
- **Mobile Scale:** On mobile devices, headlines are aggressively scaled down to maximize the "Map Viewport" area.

## Layout & Spacing

This design system uses a **Map-Centric Fluid Grid**. The map is the "Ground Truth" and occupies the base layer of the entire viewport.

- **Layout Model:** All UI elements are treated as "Overlays" or "Docked Panels." On desktop, a fixed-width left panel (360px) houses primary data lists, while the rest of the screen remains fluid for the geospatial view.
- **Spacing Rhythm:** Based on a 4px baseline grid. Functional elements use tight spacing (8px or 12px) to maximize the density of information, while large sections are separated by 20px gutters.
- **Mobile Adaptation:** On mobile, the side panel transforms into a bottom sheet that can be minimized to a 15% height "peek" state, allowing the user to maintain focus on the map while tracking a route.

## Elevation & Depth

To maintain a "Rugged" feel, the design system avoids soft, decorative shadows. Instead, it uses **Tonal Layers and High-Contrast Outlines** to define hierarchy.

- **Level 0 (Map):** The base layer.
- **Level 1 (Docked Panels):** No shadow. Defined by a 1px solid border (#E2E8F0) to separate the data from the map.
- **Level 2 (Floating Overlays):** Used for map controls and search bars. These utilize a crisp, low-blur shadow (0px 2px 4px rgba(0,0,0,0.1)) and a solid 1px border to ensure they "pop" against the varied colors of the satellite imagery.
- **Level 3 (Modals/Alerts):** High-contrast Deep Space Blue backdrops for critical alerts, ensuring they demand immediate attention.

## Shapes

The shape language is **Soft (0.25rem)**. We avoid fully sharp corners to prevent a "Windows 95" aesthetic, but we stay away from highly rounded or pill shapes to maintain the technical, industrial feeling of the platform.

- **Standard Buttons & Inputs:** 4px radius (`rounded-sm`).
- **Cards & Data Panels:** 8px radius (`rounded-lg`).
- **Map Controls:** 4px radius to match the precision of the tools they represent.

## Components

- **Buttons:**
  - **Primary:** Logistics Orange background with White text. Bold, uppercase labels. High-contrast hover state (Darker Orange).
  - **Secondary:** Deep Space Blue background with White text. Used for persistent navigation.
  - **Ghost:** Transparent background with a 1px border. Used for non-critical map overlays.
- **Data Readouts:** 
  - Containers with a Light Gray (#F4F4F9) background. Use monospaced fonts for numerical values. Titles use `label-caps`.
- **Status Chips:** 
  - Small, high-saturation indicators with a solid color background. Text is either White or Deep Space Blue depending on the contrast ratio.
- **Input Fields:** 
  - 1px Solid Border (#CBD5E1) that thickens to 2px in Logistics Orange on focus. Labels are always visible to prevent errors during rapid entry.
- **Map Markers:** 
  - Custom SVG pins using the Logistics Orange for active assets and Deep Space Blue for stationary sites. Include a "Directional Pointer" variant for moving vehicles.
- **Lists:** 
  - High-density rows with 1px bottom separators. Interactive rows use a subtle Logistics Orange left-border accent on hover.