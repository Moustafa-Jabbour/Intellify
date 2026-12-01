import { createTheme } from "@mui/material";
import baseTheme from "./baseTheme";
import lightBackground from "../../assets/images/White-background.webp";
const lightTheme = createTheme(baseTheme, {
  palette: {
    mode: "light",
    primary: { contrastText: "rgba(0, 0, 0, 0.87)" },
    text: {
      primary: "rgba(0, 0, 0, 0.87)",
      secondary: "rgba(0, 0, 0, 0.6)",
      disabled: "rgba(0, 0, 0, 0.38)",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        text: { color: "rgba(7, 7, 7, 0.87)" },
        contained: { color: "#ffffff" },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage: `url(${lightBackground})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          // Target mobile and tablet screens
          "@media (max-width: 900px)": {
            backgroundPosition: "right center", // Shifts the view to show the purple wave
          },
        },
      },
    },
    MuiListItem: {
      styleOverrides: {
        root: {
          color: "rgba(0, 0, 0, 0.87)",
        },
      },
    },
  },
});
export default lightTheme;
