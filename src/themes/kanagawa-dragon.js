/**
 * Kanagawa Dragon Theme for MUI
 * Inspired by Japanese art with dragon motifs
 */
export const kanagawaDragon = {
  name: 'Kanagawa Dragon',
  id: 'kanagawa-dragon',
  description: 'A sophisticated theme inspired by Japanese art, featuring dragon motifs and elegant color palettes.',
  category: 'standard',
  referenceUrls: ['https://github.com/rebelot/kanagawa.nvim'],
  tags: ['dark', 'japanese', 'dragon', 'elegant', 'artistic', 'wave'],
  theme: {
    palette: {
      mode: 'dark',
      primary: { main: '#957fb8', light: '#ab9ac7', dark: '#7e66a2', contrastText: '#1f1f28' },
      secondary: { main: '#7fb4ca', light: '#95c4d7', dark: '#6695af', contrastText: '#1f1f28' },
      error: { main: '#c34043', light: '#d46e70', dark: '#a52d2f', contrastText: '#ffffff' },
      warning: { main: '#dca561', light: '#e3b67c', dark: '#ba8b4c', contrastText: '#1f1f28' },
      info: { main: '#7fb4ca', light: '#95c4d7', dark: '#6695af', contrastText: '#ffffff' },
      success: { main: '#98bb6c', light: '#aecc88', dark: '#7ea054', contrastText: '#1f1f28' },
      grey: { 50: '#dcd7ba', 100: '#c8c093', 200: '#b4a989', 300: '#a0927f', 400: '#8c7a75', 500: '#78696b', 600: '#645861', 700: '#504757', 800: '#3c364d', 900: '#282643', A100: '#a0927f', A200: '#8c7a75', A400: '#645861', A700: '#3c364d' },
      contrastThreshold: 3, tonalOffset: 0.2,
      text: { primary: '#dcd7ba', secondary: '#c8c093', disabled: '#8c7a75' },
      divider: '#8c7a75',
      background: { paper: '#363646', default: '#1f1f28' },
      action: { active: '#dcd7ba', hover: 'rgba(220, 215, 186, 0.08)', hoverOpacity: 0.08, selected: 'rgba(149, 127, 184, 0.16)', selectedOpacity: 0.16, disabled: 'rgba(220, 215, 186, 0.3)', disabledBackground: 'rgba(220, 215, 186, 0.12)', disabledOpacity: 0.38, focus: 'rgba(149, 127, 184, 0.12)', focusOpacity: 0.12, activatedOpacity: 0.24 },
    },
    typography: { fontFamily: '"JetBrains Mono", "Fira Code", "Monaco", monospace', h1: { fontSize: '2.5rem', fontWeight: 400, lineHeight: 1.2 }, h2: { fontSize: '2rem', fontWeight: 400, lineHeight: 1.25 }, h3: { fontSize: '1.75rem', fontWeight: 400, lineHeight: 1.3 }, h4: { fontSize: '1.5rem', fontWeight: 500, lineHeight: 1.35 }, h5: { fontSize: '1.25rem', fontWeight: 500, lineHeight: 1.4 }, h6: { fontSize: '1rem', fontWeight: 500, lineHeight: 1.45 }, subtitle1: { fontSize: '1rem', fontWeight: 400 }, subtitle2: { fontSize: '0.875rem', fontWeight: 500 }, body1: { fontSize: '1rem', fontWeight: 400 }, body2: { fontSize: '0.875rem', fontWeight: 400 }, button: { fontSize: '0.875rem', fontWeight: 500, textTransform: 'none' }, caption: { fontSize: '0.75rem', fontWeight: 400 }, overline: { fontSize: '0.75rem', fontWeight: 400, textTransform: 'uppercase' } },
    spacing: 8, breakpoints: { values: { xs: 0, sm: 600, md: 960, lg: 1280, xl: 1920 } },
    shadows: ['none', '0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)', '0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)', '0px 3px 3px -2px rgba(0,0,0,0.2),0px 3px 4px 0px rgba(0,0,0,0.14),0px 1px 8px 0px rgba(0,0,0,0.12)', '0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)', '0px 3px 5px -1px rgba(0,0,0,0.2),0px 5px 8px 0px rgba(0,0,0,0.14),0px 1px 14px 0px rgba(0,0,0,0.12)', '0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)', '0px 4px 5px -2px rgba(0,0,0,0.2),0px 7px 10px 1px rgba(0,0,0,0.14),0px 2px 16px 1px rgba(0,0,0,0.12)', '0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)', '0px 5px 6px -3px rgba(0,0,0,0.2),0px 9px 12px 1px rgba(0,0,0,0.14),0px 3px 16px 2px rgba(0,0,0,0.12)', '0px 6px 6px -3px rgba(0,0,0,0.2),0px 10px 14px 1px rgba(0,0,0,0.14),0px 4px 18px 3px rgba(0,0,0,0.12)', '0px 6px 7px -4px rgba(0,0,0,0.2),0px 11px 15px 1px rgba(0,0,0,0.14),0px 4px 20px 3px rgba(0,0,0,0.12)', '0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12)', '0px 7px 8px -4px rgba(0,0,0,0.2),0px 13px 19px 2px rgba(0,0,0,0.14),0px 5px 24px 4px rgba(0,0,0,0.12)', '0px 7px 9px -4px rgba(0,0,0,0.2),0px 14px 21px 2px rgba(0,0,0,0.14),0px 5px 26px 4px rgba(0,0,0,0.12)', '0px 8px 9px -5px rgba(0,0,0,0.2),0px 15px 22px 2px rgba(0,0,0,0.14),0px 6px 28px 5px rgba(0,0,0,0.12)', '0px 8px 10px -5px rgba(0,0,0,0.2),0px 16px 24px 2px rgba(0,0,0,0.14),0px 6px 30px 5px rgba(0,0,0,0.12)', '0px 8px 11px -5px rgba(0,0,0,0.2),0px 17px 26px 2px rgba(0,0,0,0.14),0px 6px 32px 5px rgba(0,0,0,0.12)', '0px 9px 11px -5px rgba(0,0,0,0.2),0px 18px 28px 2px rgba(0,0,0,0.14),0px 7px 34px 6px rgba(0,0,0,0.12)', '0px 9px 12px -6px rgba(0,0,0,0.2),0px 19px 29px 2px rgba(0,0,0,0.14),0px 7px 36px 6px rgba(0,0,0,0.12)', '0px 10px 13px -6px rgba(0,0,0,0.2),0px 20px 31px 3px rgba(0,0,0,0.14),0px 8px 38px 7px rgba(0,0,0,0.12)', '0px 10px 13px -6px rgba(0,0,0,0.2),0px 21px 33px 3px rgba(0,0,0,0.14),0px 8px 40px 7px rgba(0,0,0,0.12)', '0px 10px 14px -6px rgba(0,0,0,0.2),0px 22px 35px 3px rgba(0,0,0,0.14),0px 8px 42px 7px rgba(0,0,0,0.12)', '0px 11px 14px -7px rgba(0,0,0,0.2),0px 23px 36px 3px rgba(0,0,0,0.14),0px 9px 44px 8px rgba(0,0,0,0.12)', '0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)'],
    components: { MuiAppBar: { styleOverrides: { root: { backgroundColor: '#363646', color: '#dcd7ba' } } }, MuiButton: { styleOverrides: { root: { borderRadius: 6, textTransform: 'none' } } } },
  },
};
