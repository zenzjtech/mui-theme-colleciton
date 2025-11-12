/**
 * Gotham Theme for MUI
 * Based on the Gotham color scheme
 */
export const gotham = {
  name: 'Gotham',
  id: 'gotham',
  description: 'A sophisticated dark theme with teal and purple accents, designed for optimal readability and reduced eye strain.',
  category: 'standard',
  referenceUrls: ['https://github.com/whatyouhide/gotham-contrib'],
  tags: ['dark', 'teal', 'purple', 'sophisticated', 'readable', 'eye-strain-reduction'],
  theme: {
    palette: {
      mode: 'dark',
      primary: {
        main: '#195466',
        light: '#4a7d8c',
        dark: '#0f3741',
        contrastText: '#99d1ce',
      },
      secondary: {
        main: '#ebbbff',
        light: '#f1d4ff',
        dark: '#d49ee6',
        contrastText: '#0a0f14',
      },
      error: {
        main: '#c33027',
        light: '#d75f56',
        dark: '#9e241d',
        contrastText: '#ffffff',
      },
      warning: {
        main: '#d26937',
        light: '#dd8b62',
        dark: '#b05129',
        contrastText: '#ffffff',
      },
      info: {
        main: '#195466',
        light: '#4a7d8c',
        dark: '#0f3741',
        contrastText: '#99d1ce',
      },
      success: {
        main: '#26a98b',
        light: '#54c4a9',
        dark: '#1c8570',
        contrastText: '#0a0f14',
      },
      grey: {
        50: '#99d1ce',
        100: '#85c5c2',
        200: '#6fb1ae',
        300: '#599d9a',
        400: '#438986',
        500: '#2d7572',
        600: '#23605d',
        700: '#194b48',
        800: '#0f3633',
        900: '#05211e',
        A100: '#599d9a',
        A200: '#438986',
        A400: '#23605d',
        A700: '#194b48',
      },
      contrastThreshold: 3,
      tonalOffset: 0.2,
      text: {
        primary: '#99d1ce',
        secondary: '#85c5c2',
        disabled: '#599d9a',
      },
      divider: '#599d9a',
      background: {
        paper: '#0f3633',
        default: '#0a0f14',
      },
      action: {
        active: '#99d1ce',
        hover: 'rgba(153, 209, 206, 0.08)',
        hoverOpacity: 0.08,
        selected: 'rgba(25, 84, 102, 0.16)',
        selectedOpacity: 0.16,
        disabled: 'rgba(153, 209, 206, 0.3)',
        disabledBackground: 'rgba(153, 209, 206, 0.12)',
        disabledOpacity: 0.38,
        focus: 'rgba(25, 84, 102, 0.12)',
        focusOpacity: 0.12,
        activatedOpacity: 0.24,
      },
    },
    typography: {
      fontFamily: '"Fira Mono", "DejaVu Sans Mono", "Bitstream Vera Sans Mono", "Monaco", monospace',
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
            backgroundColor: '#0f3633',
            color: '#99d1ce',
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
