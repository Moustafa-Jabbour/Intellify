import { createTheme } from "@mui/material";
import baseTheme from "./baseTheme";
import darkBackground from "../../assets/images/dark-bakground.webp";

const darkTheme = createTheme(baseTheme, {
  palette: {
    mode: "dark",
    primary: { contrastText: "#ffffff" },
    text: {
      primary: "rgba(255, 255, 255, 0.87)",
      secondary: "rgba(255, 255, 255, 0.6)",
      disabled: "rgba(255, 255, 255, 0.38)",
    },
    background: {
      default: "#091322",
      paper: "#081220",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: { text: { color: "rgba(255, 255, 255, 0.87)" } },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage: `url(${darkBackground})`,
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
        root: { color: "rgba(255, 255, 255, 0.87)" },
      },
    },
  },
});
export default darkTheme;
