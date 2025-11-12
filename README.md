# MUI Theme Presets

A collection of popular color scheme presets for Material-UI (MUI) including Dracula, Solarized, Nord, Monokai, and GitHub Dark. Seamlessly integrate beautiful, battle-tested themes into your React applications.

## 🎨 Available Themes

- **Atom One Dark**: A dark theme based on the Atom editor's One Dark syntax theme.
- **Ayu Mirage**: A dark theme from the Ayu color scheme family.
- **Catppuccin Latte**: A light theme from the Catppuccin color scheme family.
- **Dracula**: A dark theme with vibrant purple and pink accents.
- **GitHub Dark**: A theme that mimics the GitHub Dark color scheme.
- **GitHub Light**: The light counterpart to GitHub Dark, providing a clean light interface.
- **Gruvbox**: A retro-inspired theme with a warm, cozy feel.
- **Material Oceanic**: A dark theme inspired by the Material Design color palette.
- **Monokai**: A classic high-contrast dark theme.
- **Night Owl**: A dark theme for those who love to code at night.
- **Nord**: A clean and elegant theme with a cool, arctic-inspired color palette.
- **One Dark Pro**: A popular dark theme for VS Code.
- **One Light**: A clean and minimal light theme with soft, neutral colors.
- **Palenight**: A dark Material Design theme with soothing blue-gray tones.
- **Shades of Purple**: A professional theme with a vibrant, purple-based color palette.
- **Solarized Dark**: A dark theme based on the popular Solarized color palette.
- **Solarized Light**: A light theme based on the popular Solarized color palette.
- **Synthwave '84**: A retro-futuristic theme inspired by the 80s.
- **Tokyo Night Storm**: A dark theme inspired by the city lights of Tokyo at night.
- **VS Code Dark**: Microsoft's default dark theme for VS Code, featuring a clean and professional interface.
- **VS Code Light**: The light counterpart to VS Code Dark, providing a clean light interface.
- **Cobalt2**: A vibrant dark theme with striking blue and yellow accents.
- **Tomorrow Night**: A classic dark theme with balanced contrast and comfortable colors.
- **Gotham**: A sophisticated dark theme with teal and purple accents for optimal readability.
- **Afterglow**: A warm, retro-inspired dark theme with earthy tones.
- **Base16 Ocean**: A refined dark theme from the Base16 collection with oceanic blue tones.

## 📦 Installation

```bash
npm install mui-theme-presets
```

or

```bash
yarn add mui-theme-presets
```

## 🚀 Usage

### Basic Usage

```jsx
import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { dracula } from 'mui-theme-presets';

function App() {
  // Access the theme options from the .theme property
  const theme = createTheme(dracula.theme);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* Your app components */}
    </ThemeProvider>
  );
}

export default App;
```

### Import Specific Themes

```jsx
import { dracula, solarizedDark, nord } from 'mui-theme-presets';
```

### Import All Themes

```jsx
import { allThemes } from 'mui-theme-presets';

// Access themes by key and get the theme options from the .theme property
const theme = createTheme(allThemes.dracula.theme);
```

### Theme Switching Example

```jsx
import React, { useState, useMemo } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Button, Box } from '@mui/material';
import { dracula, solarizedDark, nord, monokai } from 'mui-theme-presets';

function App() {
  const [currentTheme, setCurrentTheme] = useState('dracula');

  const themes = {
    dracula,
    solarizedDark,
    nord,
    monokai,
  };

  const theme = useMemo(
    // Get the theme options from the .theme property
    () => createTheme(themes[currentTheme].theme),
    [currentTheme]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ p: 3 }}>
        <h1>Theme Switcher Demo</h1>
        <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
          <Button 
            variant="contained" 
            onClick={() => setCurrentTheme('dracula')}
          >
            Dracula
          </Button>
          <Button 
            variant="contained" 
            onClick={() => setCurrentTheme('solarizedDark')}
          >
            Solarized Dark
          </Button>
          <Button 
            variant="contained" 
            onClick={() => setCurrentTheme('nord')}
          >
            Nord
          </Button>
          <Button 
            variant="contained" 
            onClick={() => setCurrentTheme('monokai')}
          >
            Monokai
          </Button>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
```

### Customizing a Theme

You can extend any preset with your own customizations:

```jsx
import { createTheme } from '@mui/material/styles';
import { dracula } from 'mui-theme-presets';

const customTheme = createTheme({
  // Spread the theme options from the .theme property
  ...dracula.theme,
  typography: {
    ...dracula.theme.typography,
    fontFamily: '"Fira Code", monospace',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
  },
});
```

### Persisting Theme Selection

```jsx
import React, { useState, useEffect, useMemo } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { allThemes } from 'mui-theme-presets';

function App() {
  const [themeName, setThemeName] = useState(
    localStorage.getItem('theme') || 'dracula'
  );

  useEffect(() => {
    localStorage.setItem('theme', themeName);
  }, [themeName]);

  const theme = useMemo(
    // Get the theme options from the .theme property
    () => createTheme(allThemes[themeName].theme),
    [themeName]
  );

  return (
    <ThemeProvider theme={theme}>
      {/* Your app */}
    </ThemeProvider>
  );
}
```

## 🔩 Theme Data Structure

Each theme object is a `WindsurfTheme` and contains metadata along with the MUI `ThemeOptions`.

```typescript
interface WindsurfTheme {
  name: string;
  id: string;
  description: string;
  category: string;
  referenceUrls: string[];
  tags: string[];
  theme: ThemeOptions; // The MUI ThemeOptions object
}
```

## 🎯 TypeScript Support

This package includes TypeScript definitions out of the box. Each theme is typed as `WindsurfTheme`.

To create a theme, you must now access the `theme` property of the theme object.

```typescript
import { createTheme, ThemeOptions } from '@mui/material/styles';
import { dracula, WindsurfTheme } from 'mui-theme-presets';

// The entire object is a WindsurfTheme
const draculaPreset: WindsurfTheme = dracula;

// Access metadata
console.log(draculaPreset.name); // "Dracula"

// To create the MUI theme, use the .theme property
const theme = createTheme(draculaPreset.theme);
```

## 📋 Requirements

- React 16.8+
- Material-UI (MUI) v5.0.0+

## 🤝 Contributing

Contributions are welcome! Feel free to submit a pull request with new themes or improvements.
See [CONTRIBUTING.md](docs/CONTRIBUTING.md) for details.

## 📦 Publishing

See [PUBLISHING.md](docs/PUBLISHING.md) for details.

## 📚 Changelog

See [CHANGELOG.md](docs/CHANGELOG.md) for details.

## 📄 License

MIT

## 🙏 Credits

- [Atom One Dark](https://github.com/atom/one-dark-syntax)
- [Ayu](https://github.com/dempfi/ayu)
- [Catppuccin](https://github.com/catppuccin/catppuccin)
- [Dracula](https://draculatheme.com/)
- [GitHub Dark](https://primer.style/primitives/colors)
- [GitHub Light](https://primer.style/primitives/colors)
- [Gruvbox](https://github.com/morhetz/gruvbox)
- [Material Oceanic](https://material-theme.com/)
- [Monokai](https://www.monokai.pro/)
- [Night Owl](https://github.com/sdras/night-owl-vscode-theme)
- [Nord](https://www.nordtheme.com/)
- [One Dark Pro](https://github.com/Binaryify/OneDark-Pro)
- [One Light](https://github.com/atom/one-light-syntax)
- [Palenight](https://material-theme.com/)
- [Shades of Purple](https://github.com/ahmadawais/shades-of-purple-vscode)
- [Solarized](https://ethanschoonover.com/solarized/)
- [Synthwave '84](https://github.com/robbowen/synthwave-vscode)
- [Tokyo Night](https://github.com/enkia/tokyo-night-vscode-theme)
- [VS Code Dark](https://code.visualstudio.com/docs/getstarted/themes)
- [VS Code Light](https://code.visualstudio.com/docs/getstarted/themes)
- [Cobalt2](https://github.com/wesbos/cobalt2)
- [Tomorrow Night](https://github.com/chriskempson/tomorrow-theme)
- [Gotham](https://github.com/whatyouhide/gotham-contrib)
- [Afterglow](https://github.com/YabataDesign/afterglow-itermcolors)
- [Base16 Ocean](https://github.com/chriskempson/base16)
- [Material](https://material.io/)
