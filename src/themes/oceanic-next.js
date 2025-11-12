/**
 * Oceanic Next Theme for MUI
 * Popular ocean-inspired color scheme
 */
export const oceanicNext = {
  name: 'Oceanic Next',
  id: 'oceanic-next',
  description: 'A beautiful ocean-inspired color scheme with deep blues and vibrant accents.',
  category: 'standard',
  referenceUrls: ['https://github.com/voronianski/oceanic-next-color-scheme'],
  tags: ['dark', 'ocean', 'blue', 'vibrant', 'deep', 'marine'],
  theme: {
    palette: {
      mode: 'dark',
      primary: { main: '#6699cc', light: '#8bb1dd', dark: '#4a7bb5', contrastText: '#1b2b34' },
      secondary: { main: '#f99157', light: '#fba978', dark: '#d67642', contrastText: '#1b2b34' },
      error: { main: '#ec5f67', light: '#f0858c', dark: '#c94c52', contrastText: '#ffffff' },
      warning: { main: '#fac863', light: '#fbdb8a', dark: '#d7a94f', contrastText: '#1b2b34' },
      info: { main: '#6699cc', light: '#8bb1dd', dark: '#4a7bb5', contrastText: '#ffffff' },
      success: { main: '#99c794', light: '#b0d4a7', dark: '#7ea976', contrastText: '#1b2b34' },
      grey: { 50: '#d8dee9', 100: '#c0c5ce', 200: '#a7adb8', 300: '#8e95a2', 400: '#757d8c', 500: '#5c6476', 600: '#434c60', 700: '#2a344a', 800: '#1b2b34', 900: '#0a0f14', A100: '#8e95a2', A200: '#757d8c', A400: '#434c60', A700: '#2a344a' },
      contrastThreshold: 3, tonalOffset: 0.2,
      text: { primary: '#d8dee9', secondary: '#c0c5ce', disabled: '#757d8c' },
      divider: '#757d8c',
      background: { paper: '#343d46', default: '#1b2b34' },
      action: { active: '#d8dee9', hover: 'rgba(216, 222, 233, 0.08)', hoverOpacity: 0.08, selected: 'rgba(102, 153, 204, 0.16)', selectedOpacity: 0.16, disabled: 'rgba(216, 222, 233, 0.3)', disabledBackground: 'rgba(216, 222, 233, 0.12)', disabledOpacity: 0.38, focus: 'rgba(102, 153, 204, 0.12)', focusOpacity: 0.12, activatedOpacity: 0.24 },
    },
    typography: { fontFamily: '"Fira Code", "JetBrains Mono", "Monaco", monospace', h1: { fontSize: '2.5rem', fontWeight: 400, lineHeight: 1.2 }, h2: { fontSize: '2rem', fontWeight: 400, lineHeight: 1.25 }, h3: { fontSize: '1.75rem', fontWeight: 400, lineHeight: 1.3 }, h4: { fontSize: '1.5rem', fontWeight: 500, lineHeight: 1.35 }, h5: { fontSize: '1.25rem', fontWeight: 500, lineHeight: 1.4 }, h6: { fontSize: '1rem', fontWeight: 500, lineHeight: 1.45 }, subtitle1: { fontSize: '1rem', fontWeight: 400 }, subtitle2: { fontSize: '0.875rem', fontWeight: 500 }, body1: { fontSize: '1rem', fontWeight: 400 }, body2: { fontSize: '0.875rem', fontWeight: 400 }, button: { fontSize: '0.875rem', fontWeight: 500, textTransform: 'none' }, caption: { fontSize: '0.75rem', fontWeight: 400 }, overline: { fontSize: '0.75rem', fontWeight: 400, textTransform: 'uppercase' } },
    spacing: 8, breakpoints: { values: { xs: 0, sm: 600, md: 960, lg: 1280, xl: 1920 } },
    shadows: ['none', '0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)', '0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)', '0px 3px 3px -2px rgba(0,0,0,0.2),0px 3px 4px 0px rgba(0,0,0,0.14),0px 1px 8px 0px rgba(0,0,0,0.12)', '0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)', '0px 3px 5px -1px rgba(0,0,0,0.2),0px 5px 8px 0px rgba(0,0,0,0.14),0px 1px 14px 0px rgba(0,0,0,0.12)', '0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)', '0px 4px 5px -2px rgba(0,0,0,0.2),0px 7px 10px 1px rgba(0,0,0,0.14),0px 2px 16px 1px rgba(0,0,0,0.12)', '0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)', '0px 5px 6px -3px rgba(0,0,0,0.2),0px 9px 12px 1px rgba(0,0,0,0.14),0px 3px 16px 2px rgba(0,0,0,0.12)', '0px 6px 6px -3px rgba(0,0,0,0.2),0px 10px 14px 1px rgba(0,0,0,0.14),0px 4px 18px 3px rgba(0,0,0,0.12)', '0px 6px 7px -4px rgba(0,0,0,0.2),0px 11px 15px 1px rgba(0,0,0,0.14),0px 4px 20px 3px rgba(0,0,0,0.12)', '0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12)', '0px 7px 8px -4px rgba(0,0,0,0.2),0px 13px 19px 2px rgba(0,0,0,0.14),0px 5px 24px 4px rgba(0,0,0,0.12)', '0px 7px 9px -4px rgba(0,0,0,0.2),0px 14px 21px 2px rgba(0,0,0,0.14),0px 5px 26px 4px rgba(0,0,0,0.12)', '0px 8px 9px -5px rgba(0,0,0,0.2),0px 15px 22px 2px rgba(0,0,0,0.14),0px 6px 28px 5px rgba(0,0,0,0.12)', '0px 8px 10px -5px rgba(0,0,0,0.2),0px 16px 24px 2px rgba(0,0,0,0.14),0px 6px 30px 5px rgba(0,0,0,0.12)', '0px 8px 11px -5px rgba(0,0,0,0.2),0px 17px 26px 2px rgba(0,0,0,0.14),0px 6px 32px 5px rgba(0,0,0,0.12)', '0px 9px 11px -5px rgba(0,0,0,0.2),0px 18px 28px 2px rgba(0,0,0,0.14),0px 7px 34px 6px rgba(0,0,0,0.12)', '0px 9px 12px -6px rgba(0,0,0,0.2),0px 19px 29px 2px rgba(0,0,0,0.14),0px 7px 36px 6px rgba(0,0,0,0.12)', '0px 10px 13px -6px rgba(0,0,0,0.2),0px 20px 31px 3px rgba(0,0,0,0.14),0px 8px 38px 7px rgba(0,0,0,0.12)', '0px 10px 13px -6px rgba(0,0,0,0.2),0px 21px 33px 3px rgba(0,0,0,0.14),0px 8px 40px 7px rgba(0,0,0,0.12)', '0px 10px 14px -6px rgba(0,0,0,0.2),0px 22px 35px 3px rgba(0,0,0,0.14),0px 8px 42px 7px rgba(0,0,0,0.12)', '0px 11px 14px -7px rgba(0,0,0,0.2),0px 23px 36px 3px rgba(0,0,0,0.14),0px 9px 44px 8px rgba(0,0,0,0.12)', '0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)'],
    components: { MuiAppBar: { styleOverrides: { root: { backgroundColor: '#343d46', color: '#d8dee9' } } }, MuiButton: { styleOverrides: { root: { borderRadius: 4, textTransform: 'none' } } } },
  },
};
