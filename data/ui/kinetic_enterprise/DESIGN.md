---
name: Kinetic Enterprise
colors:
  surface: '#f9f9ff'
  surface-dim: '#d0daef'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff3ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dee9fd'
  surface-container-highest: '#d9e3f7'
  on-surface: '#121c2a'
  on-surface-variant: '#424754'
  inverse-surface: '#273140'
  inverse-on-surface: '#ebf1ff'
  outline: '#727785'
  outline-variant: '#c2c6d6'
  surface-tint: '#005ac2'
  primary: '#0058be'
  on-primary: '#ffffff'
  primary-container: '#2170e4'
  on-primary-container: '#fefcff'
  inverse-primary: '#adc6ff'
  secondary: '#4648d4'
  on-secondary: '#ffffff'
  secondary-container: '#6063ee'
  on-secondary-container: '#fffbff'
  tertiary: '#924700'
  on-tertiary: '#ffffff'
  tertiary-container: '#b75b00'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#e1e0ff'
  secondary-fixed-dim: '#c0c1ff'
  on-secondary-fixed: '#07006c'
  on-secondary-fixed-variant: '#2f2ebe'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#ffb786'
  on-tertiary-fixed: '#311400'
  on-tertiary-fixed-variant: '#723600'
  background: '#f9f9ff'
  on-background: '#121c2a'
  surface-variant: '#d9e3f7'
  bg-subtle: '#F9FAFB'
  border-base: '#E5E7EB'
  success: '#10B981'
  warning: '#F59E0B'
  danger: '#EF4444'
  info: '#3B82F6'
typography:
  page-title:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.02em
  section-heading:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  body:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-semibold:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  secondary:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-caps:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 12px
    letterSpacing: 0.05em
  page-title-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  gutter: 16px
  margin-page: 32px
  sidebar-expanded: 240px
  sidebar-collapsed: 64px
  container-max: 1440px
---

## Brand & Style

The design system is engineered for high-velocity enterprise operations. It balances the high information density required for complex workflows with a premium, minimal aesthetic that reduces cognitive load. The personality is authoritative yet unobtrusive, positioning the software as a powerful tool rather than a distraction.

Drawing inspiration from **Modern Minimalism** and **Corporate SaaS** movements, the system utilizes significant whitespace, subtle borders, and a monochromatic foundation to allow data and primary actions to command attention. The visual language favors clarity and precision over decorative elements, ensuring the interface feels like a professional OS for high-output teams.

## Colors

The palette is anchored by a deep professional blue, used strategically for primary actions and focus states. The background strategy uses a tiered neutral approach: `#FFFFFF` for primary surfaces (cards, modals) and `#F9FAFB` for the application canvas to create a subtle sense of depth.

Text contrast is strictly managed for accessibility, with `#374151` serving as the standard for body copy to reduce eye strain compared to pure black. Semantic colors (Success, Warning, Danger) are used exclusively for status indicators and destructive actions, ensuring they retain their urgency within a data-dense environment.

## Typography

The system utilizes **Inter** exclusively to leverage its exceptional legibility in UI contexts. The typographic hierarchy is designed to guide the eye through complex dashboards. 

Headlines use slight negative letter-spacing for a modern, compact appearance. Body text is set at 14px to maximize information density while maintaining readability. Small "Label Caps" are used for secondary headers within cards and sidebars to differentiate metadata from primary content. For mobile views, page titles scale down to 24px to prevent excessive wrapping on smaller viewports.

## Layout & Spacing

This design system uses a **Fluid-Fixed Hybrid Grid**. The primary application shell consists of a fixed-width sidebar (toggleable between 240px and 64px) and a fluid main content area. 

A 4px baseline grid governs all internal component spacing, while a 12-column grid is used for dashboard layouts. 
- **Desktop:** 32px page margins, 16px gutters.
- **Tablet:** 24px page margins, 12px gutters.
- **Mobile:** 16px page margins, 12px gutters; layout collapses to a single column.

Information density is maintained by using tight vertical spacing within tables and lists (8px between rows) while preserving generous margins around major layout sections to provide visual "breathing room."

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Low-Contrast Outlines** rather than aggressive shadows. 

1.  **Level 0 (Canvas):** The base background layer uses `#F9FAFB`.
2.  **Level 1 (Card/Surface):** Primary content containers use `#FFFFFF` with a 1px solid border in `#E5E7EB`. No shadow is applied to standard cards to maintain a flat, professional look.
3.  **Level 2 (Popovers/Menus):** Dropdowns and tooltips use `#FFFFFF` with a subtle ambient shadow (0px 4px 12px rgba(0,0,0,0.05)) and a border to separate them from the Level 1 surface.
4.  **Level 3 (Modals):** Centered overlays use a slightly deeper shadow and a background backdrop blur (4px) to focus the user's attention.

## Shapes

The shape language is "Soft" (4px radius) to maintain a precise, engineered feel. 

Standard components like input fields, buttons, and cards all share the base `rounded` (4px) corner. `rounded-lg` (8px) is reserved for larger containers like modals or primary dashboard widgets. `rounded-full` is used exclusively for avatars and status badges to provide a distinct visual contrast against the otherwise rectilinear grid.

## Components

### Sidebar & Navigation
The sidebar is the primary navigation hub. In its expanded state, it features grouped links with 12px icons. The "active" state uses a subtle primary-tinted background and a 2px vertical bar on the left edge. The top navigation bar is height-constrained (56px) and contains breadcrumbs for pathfinding and a global search bar with a "Cmd+K" shortcut hint.

### Data Tables
Tables are the workhorse of the system. Rows have a fixed height of 40px for "Compact" mode and 48px for "Standard" mode. Headers are sticky and use the `label-caps` typography style. Cell content uses `body` text, while status badges are rendered as pill-shaped elements with a low-opacity background tint matching their semantic color (e.g., Success badge: Green text on light green background).

### Forms & Inputs
Inputs use a 1px border that shifts to the primary blue on focus. Labels are positioned above the field using `body-semibold`. Required fields are marked with a subtle dot rather than an asterisk to reduce visual noise.

### KPI Metrics & Cards
KPI cards display a single large metric (Section Heading style) with a secondary label. A small sparkline or percentage change indicator is placed in the bottom right corner of the card to provide immediate context without overwhelming the layout.

### Role-Based Patterns
Elements restricted by user roles are not hidden but "disabled" with a lock icon if they provide context for the workflow, or completely omitted if they contain sensitive data. This maintains layout consistency across different user types.