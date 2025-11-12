/**
 * Ayu Light Theme for MUI
 * Light variant of the Ayu color scheme
 */
export const ayuLight = {
  name: 'Ayu Light',
  id: 'ayu-light',
  description: 'The light variant of the Ayu theme with warm, earthy tones and excellent readability.',
  category: 'standard',
  referenceUrls: ['https://github.com/dempfi/ayu'],
  tags: ['light', 'ayu', 'warm', 'earthy', 'readable', 'natural'],
  theme: {
    palette: {
      mode: 'light',
      primary: { main: '#fa8d3e', light: '#fbb668', dark: '#e67e2c', contrastText: '#5c6773' },
      secondary: { main: '#a37acc', light: '#b892dc', dark: '#8f64b7', contrastText: '#ffffff' },
      error: { main: '#f07178', light: '#f3969c', dark: '#d1565c', contrastText: '#ffffff' },
      warning: { main: '#ff8f40', light: '#ffac6f', dark: '#e67e2c', contrastText: '#5c6773' },
      info: { main: '#73d0ff', light: '#9fddff', dark: '#4db8e6', contrastText: '#5c6773' },
      success: { main: '#aad94c', light: '#c0e675', dark: '#94c235', contrastText: '#5c6773' },
      grey: { 50: '#fafafa', 100: '#f5f5f5', 200: '#eeeeee', 300: '#e0e0e0', 400: '#bdbdbd', 500: '#9e9e9e', 600: '#757575', 700: '#616161', 800: '#424242', 900: '#212121', A100: '#e0e0e0', A200: '#bdbdbd', A400: '#757575', A700: '#616161' },
      contrastThreshold: 3, tonalOffset: 0.2,
      text: { primary: '#5c6773', secondary: '#828c99', disabled: '#a6acb8' },
      divider: '#e6e7e9',
      background: { paper: '#fafafa', default: '#f5f5f5' },
      action: { active: '#5c6773', hover: 'rgba(92, 103, 115, 0.04)', hoverOpacity: 0.04, selected: 'rgba(250, 141, 62, 0.08)', selectedOpacity: 0.08, disabled: 'rgba(92, 103, 115, 0.26)', disabledBackground: 'rgba(92, 103, 115, 0.12)', disabledOpacity: 0.38, focus: 'rgba(250, 141, 62, 0.12)', focusOpacity: 0.12, activatedOpacity: 0.16 },
    },
    typography: { fontFamily: '"Fira Code", "JetBrains Mono", "Monaco", monospace', h1: { fontSize: '2.5rem', fontWeight: 400, lineHeight: 1.2 }, h2: { fontSize: '2rem', fontWeight: 400, lineHeight: 1.25 }, h3: { fontSize: '1.75rem', fontWeight: 400, lineHeight: 1.3 }, h4: { fontSize: '1.5rem', fontWeight: 500, lineHeight: 1.35 }, h5: { fontSize: '1.25rem', fontWeight: 500, lineHeight: 1.4 }, h6: { fontSize: '1rem', fontWeight: 500, lineHeight: 1.45 }, subtitle1: { fontSize: '1rem', fontWeight: 400 }, subtitle2: { fontSize: '0.875rem', fontWeight: 500 }, body1: { fontSize: '1rem', fontWeight: 400 }, body2: { fontSize: '0.875rem', fontWeight: 400 }, button: { fontSize: '0.875rem', fontWeight: 500, textTransform: 'none' }, caption: { fontSize: '0.75rem', fontWeight: 400 }, overline: { fontSize: '0.75rem', fontWeight: 400, textTransform: 'uppercase' } },
    spacing: 8, breakpoints: { values: { xs: 0, sm: 600, md: 960, lg: 1280, xl: 1920 } },
    shadows: ['none', '0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)', '0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)', '0px 3px 3px -2px rgba(0,0,0,0.2),0px 3px 4px 0px rgba(0,0,0,0.14),0px 1px 8px 0px rgba(0,0,0,0.12)', '0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)', '0px 3px 5px -1px rgba(0,0,0,0.2),0px 5px 8px 0px rgba(0,0,0,0.14),0px 1px 14px 0px rgba(0,0,0,0.12)', '0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)', '0px 4px 5px -2px rgba(0,0,0,0.2),0px 7px 10px 1px rgba(0,0,0,0.14),0px 2px 16px 1px rgba(0,0,0,0.12)', '0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)', '0px 5px 6px -3px rgba(0,0,0,0.2),0px 9px 12px 1px rgba(0,0,0,0.14),0px 3px 16px 2px rgba(0,0,0,0.12)', '0px 6px 6px -3px rgba(0,0,0,0.2),0px 10px 14px 1px rgba(0,0,0,0.14),0px 4px 18px 3px rgba(0,0,0,0.12)', '0px 6px 7px -4px rgba(0,0,0,0.2),0px 11px 15px 1px rgba(0,0,0,0.14),0px 4px 20px 3px rgba(0,0,0,0.12)', '0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12)', '0px 7px 8px -4px rgba(0,0,0,0.2),0px 13px 19px 2px rgba(0,0,0,0.14),0px 5px 24px 4px rgba(0,0,0,0.12)', '0px 7px 9px -4px rgba(0,0,0,0.2),0px 14px 21px 2px rgba(0,0,0,0.14),0px 5px 26px 4px rgba(0,0,0,0.12)', '0px 8px 9px -5px rgba(0,0,0,0.2),0px 15px 22px 2px rgba(0,0,0,0.14),0px 6px 28px 5px rgba(0,0,0,0.12)', '0px 8px 10px -5px rgba(0,0,0,0.2),0px 16px 24px 2px rgba(0,0,0,0.14),0px 6px 30px 5px rgba(0,0,0,0.12)', '0px 8px 11px -5px rgba(0,0,0,0.2),0px 17px 26px 2px rgba(0,0,0,0.14),0px 6px 32px 5px rgba(0,0,0,0.12)', '0px 9px 11px -5px rgba(0,0,0,0.2),0px 18px 28px 2px rgba(0,0,0,0.14),0px 7px 34px 6px rgba(0,0,0,0.12)', '0px 9px 12px -6px rgba(0,0,0,0.2),0px 19px 29px 2px rgba(0,0,0,0.14),0px 7px 36px 6px rgba(0,0,0,0.12)', '0px 10px 13px -6px rgba(0,0,0,0.2),0px 20px 31px 3px rgba(0,0,0,0.14),0px 8px 38px 7px rgba(0,0,0,0.12)', '0px 10px 13px -6px rgba(0,0,0,0.2),0px 21px 33px 3px rgba(0,0,0,0.14),0px 8px 40px 7px rgba(0,0,0,0.12)', '0px 10px 14px -6px rgba(0,0,0,0.2),0px 22px 35px 3px rgba(0,0,0,0.14),0px 8px 42px 7px rgba(0,0,0,0.12)', '0px 11px 14px -7px rgba(0,0,0,0.2),0px 23px 36px 3px rgba(0,0,0,0.14),0px 9px 44px 8px rgba(0,0,0,0.12)', '0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)'],
    components: { MuiAppBar: { styleOverrides: { root: { backgroundColor: '#fafafa', color: '#5c6773' } } }, MuiButton: { styleOverrides: { root: { borderRadius: 4, textTransform: 'none' } } } },
  },
};
