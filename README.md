# MUI Theme Presets

A collection of popular color scheme presets for Material-UI (MUI) including Dracula, Solarized, Nord, Monokai, and GitHub Dark. Seamlessly integrate beautiful, battle-tested themes into your React applications.

## 🎨 Available Themes

- **Dracula** - A dark theme with vibrant purple and pink accents
- **Solarized Dark** - Precision colors for machines and people
- **Solarized Light** - Light variant of Solarized
- **Nord** - An arctic, north-bluish color palette
- **Monokai** - The classic code editor theme
- **GitHub Dark** - GitHub's official dark mode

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
  const theme = createTheme(dracula);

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

// Access themes by key
const theme = createTheme(allThemes.dracula);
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
    () => createTheme(themes[currentTheme]),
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
  ...dracula,
  typography: {
    ...dracula.typography,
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
    () => createTheme(allThemes[themeName]),
    [themeName]
  );

  return (
    <ThemeProvider theme={theme}>
      {/* Your app */}
    </ThemeProvider>
  );
}
```

## 🎯 TypeScript Support

This package includes TypeScript definitions out of the box. All theme presets are typed as `ThemeOptions` from `@mui/material/styles`.

```typescript
import { ThemeOptions } from '@mui/material/styles';
import { dracula } from 'mui-theme-presets';

const myTheme: ThemeOptions = dracula;
```

## 📋 Requirements

- React 16.8+
- Material-UI (MUI) v5.0.0+

## 🤝 Contributing

Contributions are welcome! Feel free to submit a pull request with new themes or improvements.

## 📄 License

MIT

## 🙏 Credits

- [Dracula Theme](https://draculatheme.com/)
- [Solarized](https://ethanschoonover.com/solarized/)
- [Nord Theme](https://www.nordtheme.com/)
- [Monokai](https://monokai.pro/)
- [GitHub](https://github.com/)
