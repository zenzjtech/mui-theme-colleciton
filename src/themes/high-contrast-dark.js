/**
 * High Contrast Dark Theme for MUI
 * A high contrast dark theme for accessibility
 */
export const highContrastDark = {
  name: 'High Contrast Dark',
  id: 'high-contrast-dark',
  description: 'A high contrast dark theme designed for maximum accessibility and readability.',
  category: 'accessibility',
  referenceUrls: ['https://www.w3.org/TR/WCAG21/'],
  tags: ['dark', 'high-contrast', 'accessibility', 'readable', 'bold', 'wcag'],
  theme: {
    palette: {
      mode: 'dark',
      primary: {
        main: '#00ffff',
        light: '#66ffff',
        dark: '#00cccc',
        contrastText: '#000000',
      },
      secondary: {
        main: '#ffff00',
        light: '#ffff66',
        dark: '#cccc00',
        contrastText: '#000000',
      },
      error: {
        main: '#ff0000',
        light: '#ff6666',
        dark: '#cc0000',
        contrastText: '#ffffff',
      },
      warning: {
        main: '#ffff00',
        light: '#ffff66',
        dark: '#cccc00',
        contrastText: '#000000',
      },
      info: {
        main: '#00ffff',
        light: '#66ffff',
        dark: '#00cccc',
        contrastText: '#000000',
      },
      success: {
        main: '#00ff00',
        light: '#66ff66',
        dark: '#00cc00',
        contrastText: '#000000',
      },
      grey: {
        50: '#ffffff',
        100: '#f5f5f5',
        200: '#eeeeee',
        300: '#e0e0e0',
        400: '#bdbdbd',
        500: '#9e9e9e',
        600: '#757575',
        700: '#616161',
        800: '#424242',
        900: '#212121',
        A100: '#cccccc',
        A200: '#999999',
        A400: '#666666',
        A700: '#333333',
      },
      contrastThreshold: 7,
      tonalOffset: 0.3,
      text: {
        primary: '#ffffff',
        secondary: '#cccccc',
        disabled: '#666666',
      },
      divider: '#cccccc',
      background: {
        paper: '#000000',
        default: '#000000',
      },
      action: {
        active: '#ffffff',
        hover: 'rgba(255, 255, 255, 0.1)',
        hoverOpacity: 0.1,
        selected: 'rgba(0, 255, 255, 0.2)',
        selectedOpacity: 0.2,
        disabled: 'rgba(255, 255, 255, 0.5)',
        disabledBackground: 'rgba(255, 255, 255, 0.1)',
        disabledOpacity: 0.5,
        focus: 'rgba(0, 255, 255, 0.3)',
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
      '0px 2px 4px 0px rgba(255,255,255,0.3)',
      '0px 3px 6px 0px rgba(255,255,255,0.3)',
      '0px 4px 8px 0px rgba(255,255,255,0.3)',
      '0px 5px 10px 0px rgba(255,255,255,0.3)',
      '0px 6px 12px 0px rgba(255,255,255,0.3)',
      '0px 7px 14px 0px rgba(255,255,255,0.3)',
      '0px 8px 16px 0px rgba(255,255,255,0.3)',
      '0px 9px 18px 0px rgba(255,255,255,0.3)',
      '0px 10px 20px 0px rgba(255,255,255,0.3)',
      '0px 11px 22px 0px rgba(255,255,255,0.3)',
      '0px 12px 24px 0px rgba(255,255,255,0.3)',
      '0px 13px 26px 0px rgba(255,255,255,0.3)',
      '0px 14px 28px 0px rgba(255,255,255,0.3)',
      '0px 15px 30px 0px rgba(255,255,255,0.3)',
      '0px 16px 32px 0px rgba(255,255,255,0.3)',
      '0px 17px 34px 0px rgba(255,255,255,0.3)',
      '0px 18px 36px 0px rgba(255,255,255,0.3)',
      '0px 19px 38px 0px rgba(255,255,255,0.3)',
      '0px 20px 40px 0px rgba(255,255,255,0.3)',
      '0px 21px 42px 0px rgba(255,255,255,0.3)',
      '0px 22px 44px 0px rgba(255,255,255,0.3)',
      '0px 23px 46px 0px rgba(255,255,255,0.3)',
      '0px 24px 48px 0px rgba(255,255,255,0.3)',
      '0px 25px 50px 0px rgba(255,255,255,0.3)',
    ],
    components: {
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: '#000000',
            color: '#ffffff',
            borderBottom: '2px solid #ffffff',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            border: '2px solid #ffffff',
            '&:hover': {
              border: '2px solid #00ffff',
            },
          },
        },
      },
    },
  },
};
