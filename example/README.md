# MUI Theme Collection Example

This is an example application demonstrating how to use the `mui-theme-collection` package.

## Running the Example

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will open in your browser at http://localhost:3000

## What This Example Shows

This comprehensive demo showcases all the detailed features of the theme presets:

### Typography Scale
- All typography variants (h1-h6, subtitle1/2, body1/2, button, caption, overline)
- Font weights and line heights for each variant
- Text hierarchy and visual consistency

### Color Palette
- Primary, secondary, error, warning, info, and success colors
- Light, main, and dark shades for each color
- Proper contrast text colors for accessibility
- Complete grey scale palette (50-900)

### Component Variations
- **Buttons**: Contained, outlined, and text variants in all colors
- **Alerts**: Success, error, warning, and info alerts
- **Form Elements**: Text fields (outlined, filled, standard), switches
- **Chips**: Various colors and states (clickable, deletable)
- **Cards**: Paper components with proper backgrounds

### Theme Features
- Dynamic theme switching between all 6 presets
- AppBar with theme-specific styling
- Proper use of spacing, shadows, and borders
- Component overrides (border radius, colors)
- Text colors (primary, secondary, disabled)
- Divider and background colors

### Performance
- `useMemo` hook for efficient theme creation
- Optimized re-renders when switching themes
