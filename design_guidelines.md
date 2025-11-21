# Design Guidelines: Classroom Translation App

## Design Approach
**System-Based Approach**: Using Material Design principles adapted for educational projection settings, emphasizing clarity, readability, and minimal cognitive load for classroom environments.

## Core Design Principles
1. **Projection-First Design**: All elements sized for visibility from 20+ feet away
2. **Minimal Distraction**: Clean, functional interface that keeps focus on content
3. **Instant Recognition**: Clear visual hierarchy distinguishing input from output zones

## Layout System

### Grid & Spacing
- Use Tailwind spacing units: **4, 6, 8, 12, 16** for consistent rhythm
- Container: `max-w-7xl mx-auto` for optimal projection width
- Vertical spacing: `py-8` between major sections, `py-12` for outer container padding
- Card gaps: `gap-6` for translation tiles on desktop, `gap-4` on mobile

### Page Structure
```
┌─────────────────────────────────────┐
│   Header (Settings Icon)             │ py-6
├─────────────────────────────────────┤
│   Input Section                      │ py-8
│   - Source Language Dropdown         │
│   - Large Text Input                 │
│   - Translate Button                 │
├─────────────────────────────────────┤
│   Translation Grid                   │ py-12
│   (2-3 columns, responsive)          │
└─────────────────────────────────────┘
```

## Typography

### Font Families
- Primary: **Inter** (via Google Fonts CDN) - excellent screen readability
- All text: system-ui fallback stack

### Scale (Optimized for Projection)
- App Title: `text-2xl font-bold` (24px)
- Input Text: `text-4xl font-medium` (36px) - must be readable from back of classroom
- Language Labels: `text-lg font-semibold` (18px)
- Translation Text: `text-3xl font-normal` (30px)
- UI Labels: `text-base` (16px)
- Settings Panel: `text-sm` to `text-base`

## Component Library

### Header
- Full-width sticky bar with app title ("Classroom Translator")
- Settings gear icon (Heroicons) positioned top-right
- Height: `h-16`, flexbox alignment

### Input Section
**Container**: Centered card with `p-8`, `rounded-lg` border
- **Source Language Dropdown**: Width `w-48`, height `h-12`, large hit target
- **Text Input**: 
  - Full-width textarea with `min-h-32`
  - Prominent border, `rounded-lg`
  - Placeholder: "Enter word or phrase..."
- **Translate Button**: 
  - Full-width on mobile, `w-auto px-12` on desktop
  - Height `h-14` for easy clicking
  - Centered below input with `mt-6`

### Settings Modal
**Overlay**: Full-screen modal with backdrop blur
**Panel**: Centered `max-w-2xl` container with `p-8`
- **Header**: "Select Target Languages" with close button (X icon)
- **Language Grid**: 
  - 2 columns on mobile, 3-4 columns on desktop
  - Each item: checkbox + language name in `text-base`
  - Generous `p-4` hit targets for each checkbox row
- **Footer**: Save button, height `h-12`

### Translation Grid
**Layout**: CSS Grid, responsive columns
- Mobile: `grid-cols-1`
- Tablet: `grid-cols-2`
- Desktop: `grid-cols-3`
- Gap: `gap-6`

**Translation Card**:
- Structure: Border with `rounded-lg`, padding `p-6`
- Language Label: Top-aligned, `text-lg font-semibold`, `mb-4` spacing
- Translation Text: `text-3xl font-normal`, `break-words` for long text
- Minimum height: `min-h-48` for consistent grid alignment
- Hover: Subtle lift effect (translate-y-1 shadow increase)

### Loading State
- Skeleton cards matching translation card dimensions
- Pulsing animation on cards during API calls
- Loading spinner on translate button when active

## Interaction Patterns

### Language Selection
- Dropdowns use native `<select>` for accessibility
- Options sorted alphabetically
- Currently selected language highlighted

### Settings Persistence
- Save selections to localStorage on modal close
- Load saved preferences on app initialization
- Default to 3-4 common classroom languages if none saved

### Translation Display
- Instant grid layout shift when translations load
- Empty state message when no translations yet: "Enter text and press Translate"
- Error handling: Toast notification for API failures

## Responsive Behavior

### Breakpoints
- Mobile: < 768px - Single column, full-width input
- Tablet: 768px-1024px - 2-column translation grid
- Desktop: > 1024px - 3-column translation grid, sidebar potential

### Mobile Adaptations
- Settings icon remains accessible
- Input scales to `text-2xl` on small screens
- Translation text scales to `text-2xl`
- Buttons full-width with `h-12` minimum

## Accessibility
- All interactive elements have `min-h-12` (48px) for touch targets
- Semantic HTML: `<main>`, `<header>`, `<section>`
- ARIA labels on icon buttons
- Keyboard navigation: Tab order flows logically (settings → source lang → input → translate → results)
- Focus indicators: Visible outline on all focusable elements

## Implementation Notes
- Use Heroicons for all icons (settings gear, close X, checkmarks)
- Fetch from LibreTranslate public API: `https://libretranslate.com/translate`
- No animations except subtle hover states and loading spinners
- High contrast ratios for projection visibility