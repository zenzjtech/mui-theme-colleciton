/**
 * Rose Pine Theme for MUI
 * A warm, forest-inspired dark theme
 */
export const rosePine = {
  name: 'Rose Pine',
  id: 'rose-pine',
  description: 'A warm and cozy dark theme inspired by pine forests and roses.',
  category: 'standard',
  referenceUrls: ['https://rosepinetheme.com/'],
  tags: ['dark', 'warm', 'forest', 'roses', 'cozy', 'nature'],
  theme: {
    palette: {
      mode: 'dark',
      primary: {
        main: '#ebbcba',
        light: '#f0d1cd',
        dark: '#c7a6a3',
        contrastText: '#191724',
      },
      secondary: {
        main: '#f6c177',
        light: '#f7d08d',
        dark: '#d1a75a',
        contrastText: '#191724',
      },
      error: {
        main: '#eb6f92',
        light: '#f08aac',
        dark: '#c55d77',
        contrastText: '#ffffff',
      },
      warning: {
        main: '#f6c177',
        light: '#f7d08d',
        dark: '#d1a75a',
        contrastText: '#191724',
      },
      info: {
        main: '#9ccfd8',
        light: '#b5d9e0',
        dark: '#7ea8af',
        contrastText: '#191724',
      },
      success: {
        main: '#31748f',
        light: '#4d8ba3',
        dark: '#265c6e',
        contrastText: '#ffffff',
      },
      grey: {
        50: '#e0def4',
        100: '#cecacd',
        200: '#a5a5a5',
        300: '#7c7c7c',
        400: '#535353',
        500: '#2a2a2a',
        600: '#212121',
        700: '#191724',
        800: '#111118',
        900: '#09090d',
        A100: '#7c7c7c',
        A200: '#535353',
        A400: '#212121',
        A700: '#111118',
      },
      contrastThreshold: 3,
      tonalOffset: 0.2,
      text: {
        primary: '#e0def4',
        secondary: '#cecacd',
        disabled: '#6e6a86',
      },
      divider: '#6e6a86',
      background: {
        paper: '#1f1d2e',
        default: '#191724',
      },
      action: {
        active: '#e0def4',
        hover: 'rgba(224, 222, 244, 0.08)',
        hoverOpacity: 0.08,
        selected: 'rgba(235, 188, 186, 0.16)',
        selectedOpacity: 0.16,
        disabled: 'rgba(224, 222, 244, 0.3)',
        disabledBackground: 'rgba(224, 222, 244, 0.12)',
        disabledOpacity: 0.38,
        focus: 'rgba(235, 188, 186, 0.12)',
        focusOpacity: 0.12,
        activatedOpacity: 0.24,
      },
    },
    typography: {
      fontFamily: '"Fira Code", "JetBrains Mono", "Monaco", monospace',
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
            backgroundColor: '#1f1d2e',
            color: '#e0def4',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 6,
            textTransform: 'none',
          },
        },
      },
    },
  },
};
