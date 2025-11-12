/**
 * Panda Syntax Theme for MUI
 * Colorful and vibrant theme inspired by panda bears
 */
export const pandaSyntax = {
  name: 'Panda Syntax',
  id: 'panda-syntax',
  description: 'A colorful and vibrant theme with high contrast and playful colors.',
  category: 'standard',
  referenceUrls: ['https://github.com/PandaTheme/Panda-syntax'],
  tags: ['dark', 'colorful', 'vibrant', 'playful', 'high-contrast', 'panda'],
  theme: {
    palette: {
      mode: 'dark',
      primary: { main: '#ff6ac1', light: '#ff9ad5', dark: '#e54ea8', contrastText: '#1a1a1a' },
      secondary: { main: '#19f9d8', light: '#65fce4', dark: '#14cca7', contrastText: '#1a1a1a' },
      error: { main: '#ffb86c', light: '#ffca9b', dark: '#e6a057', contrastText: '#1a1a1a' },
      warning: { main: '#ffb86c', light: '#ffca9b', dark: '#e6a057', contrastText: '#1a1a1a' },
      info: { main: '#45a9f9', light: '#79c0fb', dark: '#2e8ce6', contrastText: '#ffffff' },
      success: { main: '#19f9d8', light: '#65fce4', dark: '#14cca7', contrastText: '#1a1a1a' },
      grey: { 50: '#e6e6e6', 100: '#cccccc', 200: '#b3b3b3', 300: '#999999', 400: '#808080', 500: '#666666', 600: '#4d4d4d', 700: '#333333', 800: '#1a1a1a', 900: '#0d0d0d', A100: '#999999', A200: '#808080', A400: '#4d4d4d', A700: '#333333' },
      contrastThreshold: 3, tonalOffset: 0.2,
      text: { primary: '#e6e6e6', secondary: '#cccccc', disabled: '#808080' },
      divider: '#808080',
      background: { paper: '#292a2b', default: '#1a1a1a' },
      action: { active: '#e6e6e6', hover: 'rgba(230, 230, 230, 0.08)', hoverOpacity: 0.08, selected: 'rgba(255, 106, 193, 0.16)', selectedOpacity: 0.16, disabled: 'rgba(230, 230, 230, 0.3)', disabledBackground: 'rgba(230, 230, 230, 0.12)', disabledOpacity: 0.38, focus: 'rgba(255, 106, 193, 0.12)', focusOpacity: 0.12, activatedOpacity: 0.24 },
    },
    typography: { fontFamily: '"Fira Code", "JetBrains Mono", "Monaco", monospace', h1: { fontSize: '2.5rem', fontWeight: 400, lineHeight: 1.2 }, h2: { fontSize: '2rem', fontWeight: 400, lineHeight: 1.25 }, h3: { fontSize: '1.75rem', fontWeight: 400, lineHeight: 1.3 }, h4: { fontSize: '1.5rem', fontWeight: 500, lineHeight: 1.35 }, h5: { fontSize: '1.25rem', fontWeight: 500, lineHeight: 1.4 }, h6: { fontSize: '1rem', fontWeight: 500, lineHeight: 1.45 }, subtitle1: { fontSize: '1rem', fontWeight: 400 }, subtitle2: { fontSize: '0.875rem', fontWeight: 500 }, body1: { fontSize: '1rem', fontWeight: 400 }, body2: { fontSize: '0.875rem', fontWeight: 400 }, button: { fontSize: '0.875rem', fontWeight: 500, textTransform: 'none' }, caption: { fontSize: '0.75rem', fontWeight: 400 }, overline: { fontSize: '0.75rem', fontWeight: 400, textTransform: 'uppercase' } },
    spacing: 8, breakpoints: { values: { xs: 0, sm: 600, md: 960, lg: 1280, xl: 1920 } },
    shadows: ['none', '0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)', '0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)', '0px 3px 3px -2px rgba(0,0,0,0.2),0px 3px 4px 0px rgba(0,0,0,0.14),0px 1px 8px 0px rgba(0,0,0,0.12)', '0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)', '0px 3px 5px -1px rgba(0,0,0,0.2),0px 5px 8px 0px rgba(0,0,0,0.14),0px 1px 14px 0px rgba(0,0,0,0.12)', '0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)', '0px 4px 5px -2px rgba(0,0,0,0.2),0px 7px 10px 1px rgba(0,0,0,0.14),0px 2px 16px 1px rgba(0,0,0,0.12)', '0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)', '0px 5px 6px -3px rgba(0,0,0,0.2),0px 9px 12px 1px rgba(0,0,0,0.14),0px 3px 16px 2px rgba(0,0,0,0.12)', '0px 6px 6px -3px rgba(0,0,0,0.2),0px 10px 14px 1px rgba(0,0,0,0.14),0px 4px 18px 3px rgba(0,0,0,0.12)', '0px 6px 7px -4px rgba(0,0,0,0.2),0px 11px 15px 1px rgba(0,0,0,0.14),0px 4px 20px 3px rgba(0,0,0,0.12)', '0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12)', '0px 7px 8px -4px rgba(0,0,0,0.2),0px 13px 19px 2px rgba(0,0,0,0.14),0px 5px 24px 4px rgba(0,0,0,0.12)', '0px 7px 9px -4px rgba(0,0,0,0.2),0px 14px 21px 2px rgba(0,0,0,0.14),0px 5px 26px 4px rgba(0,0,0,0.12)', '0px 8px 9px -5px rgba(0,0,0,0.2),0px 15px 22px 2px rgba(0,0,0,0.14),0px 6px 28px 5px rgba(0,0,0,0.12)', '0px 8px 10px -5px rgba(0,0,0,0.2),0px 16px 24px 2px rgba(0,0,0,0.14),0px 6px 30px 5px rgba(0,0,0,0.12)', '0px 8px 11px -5px rgba(0,0,0,0.2),0px 17px 26px 2px rgba(0,0,0,0.14),0px 6px 32px 5px rgba(0,0,0,0.12)', '0px 9px 11px -5px rgba(0,0,0,0.2),0px 18px 28px 2px rgba(0,0,0,0.14),0px 7px 34px 6px rgba(0,0,0,0.12)', '0px 9px 12px -6px rgba(0,0,0,0.2),0px 19px 29px 2px rgba(0,0,0,0.14),0px 7px 36px 6px rgba(0,0,0,0.12)', '0px 10px 13px -6px rgba(0,0,0,0.2),0px 20px 31px 3px rgba(0,0,0,0.14),0px 8px 38px 7px rgba(0,0,0,0.12)', '0px 10px 13px -6px rgba(0,0,0,0.2),0px 21px 33px 3px rgba(0,0,0,0.14),0px 8px 40px 7px rgba(0,0,0,0.12)', '0px 10px 14px -6px rgba(0,0,0,0.2),0px 22px 35px 3px rgba(0,0,0,0.14),0px 8px 42px 7px rgba(0,0,0,0.12)', '0px 11px 14px -7px rgba(0,0,0,0.2),0px 23px 36px 3px rgba(0,0,0,0.14),0px 9px 44px 8px rgba(0,0,0,0.12)', '0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)'],
    components: { MuiAppBar: { styleOverrides: { root: { backgroundColor: '#292a2b', color: '#e6e6e6' } } }, MuiButton: { styleOverrides: { root: { borderRadius: 6, textTransform: 'none' } } } },
  },
};
