/**
 * High Contrast Light Theme for MUI
 * A high contrast light theme for accessibility
 */
export const highContrastLight = {
  name: 'High Contrast Light',
  id: 'high-contrast-light',
  description: 'A high contrast light theme designed for maximum accessibility and readability.',
  category: 'accessibility',
  referenceUrls: ['https://www.w3.org/TR/WCAG21/'],
  tags: ['light', 'high-contrast', 'accessibility', 'readable', 'bold', 'wcag'],
  theme: {
    palette: {
      mode: 'light',
      primary: {
        main: '#0000ff',
        light: '#6666ff',
        dark: '#0000cc',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#ff6600',
        light: '#ff9966',
        dark: '#cc5200',
        contrastText: '#ffffff',
      },
      error: {
        main: '#ff0000',
        light: '#ff6666',
        dark: '#cc0000',
        contrastText: '#ffffff',
      },
      warning: {
        main: '#ff6600',
        light: '#ff9966',
        dark: '#cc5200',
        contrastText: '#ffffff',
      },
      info: {
        main: '#0000ff',
        light: '#6666ff',
        dark: '#0000cc',
        contrastText: '#ffffff',
      },
      success: {
        main: '#008000',
        light: '#66b366',
        dark: '#006600',
        contrastText: '#ffffff',
      },
      grey: {
        50: '#000000',
        100: '#0a0a0a',
        200: '#141414',
        300: '#1e1e1e',
        400: '#282828',
        500: '#323232',
        600: '#3c3c3c',
        700: '#464646',
        800: '#505050',
        900: '#5a5a5a',
        A100: '#333333',
        A200: '#4d4d4d',
        A400: '#666666',
        A700: '#808080',
      },
      contrastThreshold: 7,
      tonalOffset: 0.3,
      text: {
        primary: '#000000',
        secondary: '#333333',
        disabled: '#808080',
      },
      divider: '#000000',
      background: {
        paper: '#ffffff',
        default: '#ffffff',
      },
      action: {
        active: '#000000',
        hover: 'rgba(0, 0, 0, 0.1)',
        hoverOpacity: 0.1,
        selected: 'rgba(0, 0, 255, 0.2)',
        selectedOpacity: 0.2,
        disabled: 'rgba(0, 0, 0, 0.5)',
        disabledBackground: 'rgba(0, 0, 0, 0.1)',
        disabledOpacity: 0.5,
        focus: 'rgba(0, 0, 255, 0.3)',
        focusOpacity: 0.3,
        activatedOpacity: 0.3,
      },
    },
    typography: {
      fontFamily: '"Arial", "Helvetica", sans-serif',
      fontSize: 14,
      h1: {
        fontSize: '2.5rem',
        fontWeight: 700,
        lineHeight: 1.2,
      },
      h2: {
        fontSize: '2rem',
        fontWeight: 700,
        lineHeight: 1.25,
      },
      h3: {
        fontSize: '1.75rem',
        fontWeight: 700,
        lineHeight: 1.3,
      },
      h4: {
        fontSize: '1.5rem',
        fontWeight: 700,
        lineHeight: 1.35,
      },
      h5: {
        fontSize: '1.25rem',
        fontWeight: 700,
        lineHeight: 1.4,
      },
      h6: {
        fontSize: '1rem',
        fontWeight: 700,
        lineHeight: 1.45,
      },
      subtitle1: {
        fontSize: '1rem',
        fontWeight: 600,
      },
      subtitle2: {
        fontSize: '0.875rem',
        fontWeight: 600,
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
        fontWeight: 600,
        textTransform: 'uppercase',
      },
      caption: {
        fontSize: '0.75rem',
        fontWeight: 400,
      },
      overline: {
        fontSize: '0.75rem',
        fontWeight: 600,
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
      '0px 2px 4px 0px rgba(0,0,0,0.7)',
      '0px 3px 6px 0px rgba(0,0,0,0.7)',
      '0px 4px 8px 0px rgba(0,0,0,0.7)',
      '0px 5px 10px 0px rgba(0,0,0,0.7)',
      '0px 6px 12px 0px rgba(0,0,0,0.7)',
      '0px 7px 14px 0px rgba(0,0,0,0.7)',
      '0px 8px 16px 0px rgba(0,0,0,0.7)',
      '0px 9px 18px 0px rgba(0,0,0,0.7)',
      '0px 10px 20px 0px rgba(0,0,0,0.7)',
      '0px 11px 22px 0px rgba(0,0,0,0.7)',
      '0px 12px 24px 0px rgba(0,0,0,0.7)',
      '0px 13px 26px 0px rgba(0,0,0,0.7)',
      '0px 14px 28px 0px rgba(0,0,0,0.7)',
      '0px 15px 30px 0px rgba(0,0,0,0.7)',
      '0px 16px 32px 0px rgba(0,0,0,0.7)',
      '0px 17px 34px 0px rgba(0,0,0,0.7)',
      '0px 18px 36px 0px rgba(0,0,0,0.7)',
      '0px 19px 38px 0px rgba(0,0,0,0.7)',
      '0px 20px 40px 0px rgba(0,0,0,0.7)',
      '0px 21px 42px 0px rgba(0,0,0,0.7)',
      '0px 22px 44px 0px rgba(0,0,0,0.7)',
      '0px 23px 46px 0px rgba(0,0,0,0.7)',
      '0px 24px 48px 0px rgba(0,0,0,0.7)',
      '0px 25px 50px 0px rgba(0,0,0,0.7)',
    ],
    components: {
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: '#ffffff',
            color: '#000000',
            borderBottom: '3px solid #000000',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            border: '3px solid #000000',
            '&:hover': {
              border: '3px solid #0000ff',
            },
          },
        },
      },
    },
  },
};
