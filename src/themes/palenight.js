/**
 * Palenight Theme for MUI
 * Based on the Palenight Material Theme
 */
export const palenight = {
  name: 'Palenight',
  id: 'palenight',
  description: 'A dark Material Design theme with soothing blue-gray tones and excellent readability.',
  category: 'standard',
  referenceUrls: ['https://material-theme.com/'],
  tags: ['dark', 'material', 'blue-gray', 'soothing', 'readable', 'professional'],
  theme: {
    palette: {
      mode: 'dark',
      primary: {
        main: '#c792ea',
        light: '#d4a3f5',
        dark: '#b279e0',
        contrastText: '#292d3e',
      },
      secondary: {
        main: '#82aaff',
        light: '#9cc4ff',
        dark: '#5d8cd7',
        contrastText: '#292d3e',
      },
      error: {
        main: '#f78c6c',
        light: '#ffb3a0',
        dark: '#e06c4c',
        contrastText: '#292d3e',
      },
      warning: {
        main: '#ffcb6b',
        light: '#ffe082',
        dark: '#e6b449',
        contrastText: '#292d3e',
      },
      info: {
        main: '#82aaff',
        light: '#9cc4ff',
        dark: '#5d8cd7',
        contrastText: '#292d3e',
      },
      success: {
        main: '#c3e88d',
        light: '#d4f1aa',
        dark: '#a9d46e',
        contrastText: '#292d3e',
      },
      grey: {
        50: '#a6accd',
        100: '#8f93a2',
        200: '#7c8091',
        300: '#676e95',
        400: '#4f557d',
        500: '#434968',
        600: '#3a3f5c',
        700: '#2f3449',
        800: '#292d3e',
        900: '#202331',
        A100: '#676e95',
        A200: '#4f557d',
        A400: '#3a3f5c',
        A700: '#2f3449',
      },
      contrastThreshold: 3,
      tonalOffset: 0.2,
      text: {
        primary: '#a6accd',
        secondary: '#676e95',
        disabled: '#4f557d',
      },
      divider: '#676e95',
      background: {
        paper: '#3a3f5c',
        default: '#292d3e',
      },
      action: {
        active: '#a6accd',
        hover: 'rgba(166, 172, 205, 0.08)',
        hoverOpacity: 0.08,
        selected: 'rgba(199, 146, 234, 0.16)',
        selectedOpacity: 0.16,
        disabled: 'rgba(166, 172, 205, 0.3)',
        disabledBackground: 'rgba(166, 172, 205, 0.12)',
        disabledOpacity: 0.38,
        focus: 'rgba(199, 146, 234, 0.12)',
        focusOpacity: 0.12,
        activatedOpacity: 0.24,
      },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      h1: {
        fontSize: '2.5rem',
        fontWeight: 300,
        lineHeight: 1.2,
      },
      h2: {
        fontSize: '2rem',
        fontWeight: 300,
        lineHeight: 1.25,
      },
      h3: {
        fontSize: '1.75rem',
        fontWeight: 400,
        lineHeight: 1.3,
      },
      h4: {
        fontSize: '1.5rem',
        fontWeight: 400,
        lineHeight: 1.35,
      },
      h5: {
        fontSize: '1.25rem',
        fontWeight: 400,
        lineHeight: 1.4,
      },
      h6: {
        fontSize: '1rem',
        fontWeight: 500,
        lineHeight: 1.45,
      },
      subtitle1: {
        fontSize: '1rem',
        fontWeight: 400,
      },
      subtitle2: {
        fontSize: '0.875rem',
        fontWeight: 500,
      },
      body1: {
        fontSize: '1rem',
        fontWeight: 400,
      },
      body2: {
        fontSize: '0.875rem',
        fontWeight: 400,
      },
      button: {
        fontSize: '0.875rem',
        fontWeight: 500,
        textTransform: 'uppercase',
      },
      caption: {
        fontSize: '0.75rem',
        fontWeight: 400,
      },
      overline: {
        fontSize: '0.75rem',
        fontWeight: 400,
        textTransform: 'uppercase',
      },
    },
    spacing: 8,
    breakpoints: {
      values: {
        xs: 0,
        sm: 600,
        md: 960,
        lg: 1280,
        xl: 1920,
      },
    },
    shadows: [
      'none',
      '0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)',
      '0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)',
      '0px 3px 3px -2px rgba(0,0,0,0.2),0px 3px 4px 0px rgba(0,0,0,0.14),0px 1px 8px 0px rgba(0,0,0,0.12)',
      '0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)',
      '0px 3px 5px -1px rgba(0,0,0,0.2),0px 5px 8px 0px rgba(0,0,0,0.14),0px 1px 14px 0px rgba(0,0,0,0.12)',
      '0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)',
      '0px 4px 5px -2px rgba(0,0,0,0.2),0px 7px 10px 1px rgba(0,0,0,0.14),0px 2px 16px 1px rgba(0,0,0,0.12)',
      '0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)',
      '0px 5px 6px -3px rgba(0,0,0,0.2),0px 9px 12px 1px rgba(0,0,0,0.14),0px 3px 16px 2px rgba(0,0,0,0.12)',
      '0px 6px 6px -3px rgba(0,0,0,0.2),0px 10px 14px 1px rgba(0,0,0,0.14),0px 4px 18px 3px rgba(0,0,0,0.12)',
      '0px 6px 7px -4px rgba(0,0,0,0.2),0px 11px 15px 1px rgba(0,0,0,0.14),0px 4px 20px 3px rgba(0,0,0,0.12)',
      '0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12)',
      '0px 7px 8px -4px rgba(0,0,0,0.2),0px 13px 19px 2px rgba(0,0,0,0.14),0px 5px 24px 4px rgba(0,0,0,0.12)',
      '0px 7px 9px -4px rgba(0,0,0,0.2),0px 14px 21px 2px rgba(0,0,0,0.14),0px 5px 26px 4px rgba(0,0,0,0.12)',
      '0px 8px 9px -5px rgba(0,0,0,0.2),0px 15px 22px 2px rgba(0,0,0,0.14),0px 6px 28px 5px rgba(0,0,0,0.12)',
      '0px 8px 10px -5px rgba(0,0,0,0.2),0px 16px 24px 2px rgba(0,0,0,0.14),0px 6px 30px 5px rgba(0,0,0,0.12)',
      '0px 8px 11px -5px rgba(0,0,0,0.2),0px 17px 26px 2px rgba(0,0,0,0.14),0px 6px 32px 5px rgba(0,0,0,0.12)',
      '0px 9px 11px -5px rgba(0,0,0,0.2),0px 18px 28px 2px rgba(0,0,0,0.14),0px 7px 34px 6px rgba(0,0,0,0.12)',
      '0px 9px 12px -6px rgba(0,0,0,0.2),0px 19px 29px 2px rgba(0,0,0,0.14),0px 7px 36px 6px rgba(0,0,0,0.12)',
      '0px 10px 13px -6px rgba(0,0,0,0.2),0px 20px 31px 3px rgba(0,0,0,0.14),0px 8px 38px 7px rgba(0,0,0,0.12)',
      '0px 10px 13px -6px rgba(0,0,0,0.2),0px 21px 33px 3px rgba(0,0,0,0.14),0px 8px 40px 7px rgba(0,0,0,0.12)',
      '0px 10px 14px -6px rgba(0,0,0,0.2),0px 22px 35px 3px rgba(0,0,0,0.14),0px 8px 42px 7px rgba(0,0,0,0.12)',
      '0px 11px 14px -7px rgba(0,0,0,0.2),0px 23px 36px 3px rgba(0,0,0,0.14),0px 9px 44px 8px rgba(0,0,0,0.12)',
      '0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)',
    ],
    components: {
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: '#3a3f5c',
            color: '#a6accd',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 4,
          },
        },
      },
    },
  },
};
