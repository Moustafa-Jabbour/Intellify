import { createTheme, responsiveFontSizes, type Theme } from "@mui/material";
import lightTheme from "./lightTheme";
import darkTheme from "./darkTheme,";
import tajawalRegular from "../../assets/fonts/Tajawal/Tajawal-Regular.ttf";
import tajawalBold from "../../assets/fonts/Tajawal/Tajawal-Bold.ttf";
import tajawalLight from "../../assets/fonts/Tajawal/Tajawal-Light.ttf";
import tajawalExtraLight from "../../assets/fonts/Tajawal/Tajawal-ExtraLight.ttf";
import tajawalMedium from "../../assets/fonts/Tajawal/Tajawal-Medium.ttf";
import plexRegular from "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Regular.ttf";
import plexBold from "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Bold.ttf";
const buildTheme = (mode: "light" | "dark", language: "EN" | "AR"): Theme => {
  const modeTheme = mode === "dark" ? darkTheme : lightTheme;

  const initialTheme = createTheme(modeTheme, {
    direction: language === "EN" ? "ltr" : "rtl",
    typography: {
      // --- HEADINGS (Tajawal for Arabic, Inter/Roboto for English) ---
      h1: {
        fontFamily:
          language === "AR" ? '"Tajawal", sans-serif' : '"Roboto", sans-serif',
        fontWeight: 700,
        lineHeight: 1.2,
      },
      h2: {
        fontFamily:
          language === "AR" ? '"Tajawal", sans-serif' : '"Roboto", sans-serif',
        fontWeight: 700,
        lineHeight: 1.25,
      },
      h3: {
        fontFamily:
          language === "AR" ? '"Tajawal", sans-serif' : '"Roboto", sans-serif',
        fontWeight: 700,
        lineHeight: 1.3,
      },
      h4: {
        fontFamily:
          language === "AR" ? '"Tajawal", sans-serif' : '"Roboto", sans-serif',
        fontWeight: 700,
        lineHeight: language === "AR" ? 1.4 : 1.35, // Slightly looser for Arabic connected letters
      },
      h5: {
        fontFamily:
          language === "AR" ? '"Tajawal", sans-serif' : '"Roboto", sans-serif',
        fontWeight: 600,
        lineHeight: 1.4,
      },
      h6: {
        fontFamily:
          language === "AR" ? '"Tajawal", sans-serif' : '"Roboto", sans-serif',
        fontWeight: 600,
        lineHeight: 1.4,
      },

      // --- BODY TEXT (IBM Plex for Arabic readability) ---
      body1: {
        fontSize: language === "AR" ? "1.1rem" : "1rem",
        fontFamily:
          language === "AR"
            ? '"IBM Plex Sans Arabic" , sans-serif'
            : '"Roboto", sans-serif',
        lineHeight: language === "AR" ? 1.65 : 1.5,
        fontWeight: 400,
      },
      body2: {
        fontFamily:
          language === "AR"
            ? '"IBM Plex Sans Arabic" , sans-serif'
            : '"Roboto", sans-serif',
        fontSize: language === "AR" ? "0.95rem" : "0.875rem",
        lineHeight: language === "AR" ? 1.6 : 1.43,
        fontWeight: 400,
      },

      // --- UI ELEMENTS & BUTTONS ---
      button: {
        fontFamily:
          language === "AR" ? '"Tajawal", sans-serif' : '"Roboto", sans-serif',
        fontWeight: 600,
        textTransform: "none", // Keeps Arabic and English buttons from looking overly forced in uppercase
        fontSize: language === "AR" ? "0.95rem" : "0.875rem",
      },
      subtitle1: {
        fontFamily: language === "AR" ? '"Tajawal", sans-serif' : undefined,
        fontWeight: 500,
      },
      subtitle2: {
        fontFamily: language === "AR" ? '"Tajawal", sans-serif' : undefined,
        fontWeight: 500,
      },
      overline: {
        fontWeight: 600,
        letterSpacing: language === "AR" ? "0.05em" : "0.1em",
        fontSize: language === "AR" ? "1rem" : "0.75rem",
        fontFamily:
          language === "AR" ? '"Tajawal", sans-serif' : '"Roboto", sans-serif',
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            fontSize: language === "AR" ? "0.95rem" : "0.875rem",
          },
        },
      },
      MuiCssBaseline: {
        stylesOverride: `
        @font-face {
          font-family: 'Tajawal';
          src: url(${tajawalRegular}) format('truetype');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }

        @font-face {
          font-family: 'Tajawal';
          src: url(${tajawalBold}) format('truetype');
          font-weight: 700;
          font-style: normal;
          font-display: swap;
        }
        @font-face {
          font-family: 'Tajawal';
          src: url(${tajawalLight}) format('truetype');
          font-weight: 300;
          font-style: normal;
          font-display: swap;
        }
       @font-face {
          font-family: 'Tajawal';
          src: url(${tajawalExtraLight}) format('truetype');
          font-weight: 200;
          font-style: normal;
          font-display: swap;
        }
      @font-face {
          font-family: 'Tajawal';
          src: url(${tajawalMedium}) format('truetype');
          font-weight: 200;
          font-style: normal;
          font-display: swap;
        }
        @font-face {
          font-family: 'IBM Plex Sans Arabic';
          src: url(${plexRegular}) format('truetype');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        } 
        @font-face {
          font-family: 'IBM Plex Sans Arabic';
          src: url(${plexBold}) format('truetype');
          font-weight: 700;
          font-style: normal;
          font-display: swap;
        }
      `,
      },
    },
  });
  const finalTheme = responsiveFontSizes(initialTheme);
  return finalTheme;
};
export default buildTheme;
