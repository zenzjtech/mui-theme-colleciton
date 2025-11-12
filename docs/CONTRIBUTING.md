# Contributing to MUI Theme Collection

Thank you for your interest in contributing! Here's how you can help make this package better.

## Adding a New Theme

1. Create a new file in `src/themes/` following the naming convention (e.g., `theme-name.js`)
2. Export a theme object with the following structure:

```javascript
export const themeName = {
  name: 'Theme Name',
  id: 'theme-name',
  description: 'A brief description of the theme.',
  category: 'standard',
  referenceUrls: ['https://original-theme-source.com'],
  tags: ['dark', 'colorful', 'modern'],
  theme: {
    palette: {
      mode: 'dark', // or 'light'
      primary: {
        main: '#hexcolor',
        light: '#hexcolor',
        dark: '#hexcolor',
      },
      secondary: {
        main: '#hexcolor',
        light: '#hexcolor',
        dark: '#hexcolor',
      },
      error: {
        main: '#hexcolor',
      },
      warning: {
        main: '#hexcolor',
      },
      info: {
        main: '#hexcolor',
      },
      success: {
        main: '#hexcolor',
      },
      background: {
        default: '#hexcolor',
        paper: '#hexcolor',
      },
      text: {
        primary: '#hexcolor',
        secondary: '#hexcolor',
      },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    },
  },
};
```

3. Add the export to `src/index.js`:
```javascript
export { themeName } from './themes/theme-name';
```

4. Update the `allThemes` object in `src/index.js`
5. Add TypeScript definitions in `src/index.d.ts`
6. Update the README.md with the new theme
7. Test the theme in the example application

## Guidelines

- Follow the existing code style
- Use accurate color values from the original theme specification
- Include a comment at the top of the theme file with attribution
- Ensure all required palette properties are defined
- Test with various MUI components to ensure good contrast and readability

## Submitting Changes

1. Fork the repository
2. Create a new branch (`git checkout -b add-theme-name`)
3. Make your changes
4. Commit with a descriptive message
5. Push to your fork
6. Create a Pull Request

## Questions?

Feel free to open an issue for discussion before starting work on a major change.
