import { createTheme, ThemeOptions, CSSProperties } from '@mui/material/styles'

declare module '@mui/material/styles' {
  interface TypographyVariants {
    h4regular?: CSSProperties
    regular: CSSProperties
    light: CSSProperties
    italic: CSSProperties
    regularSmall: CSSProperties
    lightSmall: CSSProperties
    regularToska: CSSProperties
  }

  interface TypographyVariantsOptions {
    h4regular?: CSSProperties
    regular?: CSSProperties
    light?: CSSProperties
    italic?: CSSProperties
    regularSmall?: CSSProperties
    lightSmall?: CSSProperties
    regularToska?: CSSProperties
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    h4regular: CSSProperties
    regular: true
    light: true
    italic: true
    regularSmall: true
    lightSmall: true
    regularToska: true
  }
}

const themeOptions: ThemeOptions = {
  palette: {
    primary: { main: '#427dbd' },
    secondary: { main: '#6c757d' },
  },

  typography: {
    fontFamily: 'Lato, sans-serif',
    fontSize: 16,
    // rem values calculated based on 14px default font size (comes from semantic)
    h1: {
      fontWeight: 700, // Bold 28px
      fontSize: 28,
    },
    h2: {
      fontWeight: 700, // Bold 25px
      fontSize: 25,
    },
    h3: {
      fontWeight: 700, // Bold 22px
      fontSize: 22,
    },
    h4: {
      fontWeight: 700, // Bold 18.5px
      fontSize: 18.5,
    },
    h4regular: {
      fontWeight: 400, // Regular 18.5px – lighter variant of h4
      fontSize: 18.5,
    },
    h5: {
      fontWeight: 700, // Bold 17px
      fontSize: 17,
    },
    h6: {
      fontWeight: 700, // Bold 16px
      fontSize: 16,
    },
    regular: {
      lineHeight: 1.5,
      fontWeight: 400, // Regular 17px
      fontSize: 17,
    },
    regularToska: {
      fontWeight: 300, // Regular 17px
      fontSize: 18.5,
      color: ' #e99939',
    },
    light: {
      lineHeight: 1.5,
      fontWeight: 300, // Light 17px
      fontSize: 17,
      color: '#000',
    },
    italic: {
      lineHeight: 1.5,
      fontWeight: 300,
      fontStyle: 'italic', // Italic 17px
      fontSize: 17,
      color: '#000',
    },
    regularSmall: {
      lineHeight: 1.5,
      fontWeight: 400, // Regular 16px
      fontSize: 16,
    },
    lightSmall: {
      lineHeight: 1.5,
      fontWeight: 300, // Light 16px
      fontSize: 16,
      color: '#000',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontWeight: 700, // Bold 17px / H5
          fontSize: 17,
          textTransform: 'none',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          padding: 17,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontWeight: 500, // Bold 16px / H6
          fontSize: 16,
        },
      },
    },
    MuiCardActionArea: {
      styleOverrides: {
        root: {
          fontFamily: 'Lato',
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontFamily: 'Lato',
          fontSize: 15,
          fontWeight: 600,
        },
      },
    },
  },
}

const theme = createTheme(themeOptions)

export default theme

export const customColors = {
  lightGreenLight: '#A2DA85',
  darkGreenLight: '#189E4A',
  yellowLight: '#FFDA35',
  redLight: '#FF6C6C',
  grayLight: '#D8D9DA',
  disabledText: '#818181',
}
