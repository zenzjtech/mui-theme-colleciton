/**
 * Tokyo Night Light Theme for MUI
 * The light variant of Tokyo Night theme
 */
export const tokyoNightLight = {
  name: 'Tokyo Night Light',
  id: 'tokyo-night-light',
  description: 'A light variant of the Tokyo Night theme with soft city-inspired colors.',
  category: 'standard',
  referenceUrls: ['https://github.com/enkia/tokyo-night-vscode-theme'],
  tags: ['light', 'tokyo', 'city', 'soft', 'urban', 'night'],
  theme: {
    palette: {
      mode: 'light',
      primary: {
        main: '#7aa2f7',
        light: '#9bb5f9',
        dark: '#5a7bc7',
        contrastText: '#1a1b26',
      },
      secondary: {
        main: '#bb9af7',
        light: '#cdb4f9',
        dark: '#9b7dc7',
        contrastText: '#1a1b26',
      },
      error: {
        main: '#f7768e',
        light: '#f995ac',
        dark: '#c75b6f',
        contrastText: '#ffffff',
      },
      warning: {
        main: '#e0af68',
        light: '#e6c18a',
        dark: '#b89452',
        contrastText: '#1a1b26',
      },
      info: {
        main: '#7dcfff',
        light: '#9dd9ff',
        dark: '#5ca7cc',
        contrastText: '#1a1b26',
      },
      success: {
        main: '#9ece6a',
        light: '#b3d98c',
        dark: '#7fb252',
        contrastText: '#1a1b26',
      },
      grey: {
        50: '#e0e0e0',
        100: '#c7c7c7',
        200: '#adadad',
        300: '#939393',
        400: '#7a7a7a',
        500: '#606060',
        600: '#464646',
        700: '#2d2d2d',
        800: '#131313',
        900: '#000000',
        A100: '#939393',
        A200: '#7a7a7a',
        A400: '#464646',
        A700: '#2d2d2d',
      },
      contrastThreshold: 3,
      tonalOffset: 0.2,
      text: {
        primary: '#1a1b26',
        secondary: '#565f89',
        disabled: '#787c99',
      },
      divider: '#c0caf5',
      background: {
        paper: '#d5d6db',
        default: '#e1e2e7',
      },
      action: {
        active: '#1a1b26',
        hover: 'rgba(26, 27, 38, 0.04)',
        hoverOpacity: 0.04,
        selected: 'rgba(122, 162, 247, 0.08)',
        selectedOpacity: 0.08,
        disabled: 'rgba(26, 27, 38, 0.26)',
        disabledBackground: 'rgba(26, 27, 38, 0.12)',
        disabledOpacity: 0.38,
        focus: 'rgba(122, 162, 247, 0.12)',
        focusOpacity: 0.12,
        activatedOpacity: 0.16,
      },
    },
    typography: {
      fontFamily: '"JetBrains Mono", "Fira Code", "Roboto Mono", monospace',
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
            backgroundColor: '#d5d6db',
            color: '#1a1b26',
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
