/**
 * Base16 Ocean Theme for MUI
 * Based on the Base16 Ocean color scheme
 */
export const base16Ocean = {
  name: 'Base16 Ocean',
  id: 'base16-ocean',
  description: 'A refined dark theme from the Base16 collection, featuring oceanic blue tones and excellent readability.',
  category: 'standard',
  referenceUrls: ['https://github.com/chriskempson/base16'],
  tags: ['dark', 'base16', 'oceanic', 'blue', 'refined', 'readable'],
  theme: {
    palette: {
      mode: 'dark',
      primary: {
        main: '#8fa1b3',
        light: '#a8b7c5',
        dark: '#738695',
        contrastText: '#2b303b',
      },
      secondary: {
        main: '#b48ead',
        light: '#c5a6c0',
        dark: '#9e7696',
        contrastText: '#ffffff',
      },
      error: {
        main: '#bf616a',
        light: '#d0878a',
        dark: '#a54e56',
        contrastText: '#ffffff',
      },
      warning: {
        main: '#ebcb8b',
        light: '#f0d9a7',
        dark: '#e4b773',
        contrastText: '#2b303b',
      },
      info: {
        main: '#8fa1b3',
        light: '#a8b7c5',
        dark: '#738695',
        contrastText: '#2b303b',
      },
      success: {
        main: '#a3be8c',
        light: '#b8cca8',
        dark: '#8aa776',
        contrastText: '#2b303b',
      },
      grey: {
        50: '#c0c5ce',
        100: '#b0b5c1',
        200: '#a0a5b4',
        300: '#9095a7',
        400: '#80859a',
        500: '#70758d',
        600: '#606980',
        700: '#505d73',
        800: '#404966',
        900: '#303559',
        A100: '#9095a7',
        A200: '#80859a',
        A400: '#606980',
        A700: '#505d73',
      },
      contrastThreshold: 3,
      tonalOffset: 0.2,
      text: {
        primary: '#c0c5ce',
        secondary: '#a0a5b4',
        disabled: '#80859a',
      },
      divider: '#9095a7',
      background: {
        paper: '#343d46',
        default: '#2b303b',
      },
      action: {
        active: '#c0c5ce',
        hover: 'rgba(192, 197, 206, 0.08)',
        hoverOpacity: 0.08,
        selected: 'rgba(143, 161, 179, 0.16)',
        selectedOpacity: 0.16,
        disabled: 'rgba(192, 197, 206, 0.3)',
        disabledBackground: 'rgba(192, 197, 206, 0.12)',
        disabledOpacity: 0.38,
        focus: 'rgba(143, 161, 179, 0.12)',
        focusOpacity: 0.12,
        activatedOpacity: 0.24,
      },
    },
    typography: {
      fontFamily: '"Source Code Pro", "Monaco", "Consolas", "Courier New", monospace',
      h1: {
        fontSize: '2.5rem',
        fontWeight: 400,
        lineHeight: 1.2,
      },
      h2: {
        fontSize: '2rem',
        fontWeight: 400,
        lineHeight: 1.25,
      },
      h3: {
        fontSize: '1.75rem',
        fontWeight: 400,
        lineHeight: 1.3,
      },
      h4: {
        fontSize: '1.5rem',
        fontWeight: 500,
        lineHeight: 1.35,
      },
      h5: {
        fontSize: '1.25rem',
        fontWeight: 500,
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
        textTransform: 'none',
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
            backgroundColor: '#343d46',
            color: '#c0c5ce',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 4,
            textTransform: 'none',
          },
        },
      },
    },
  },
};
