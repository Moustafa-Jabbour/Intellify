import { createTheme } from "@mui/material";

const baseTheme = createTheme({
  palette: {
    primary: { main: "#5b41fd" },
    secondary: { main: "#8876fd" },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        contained: {
          borderRadius: "50px",
          fontWeight: "600",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: { borderRadius: "16px" },
      },
    },
  },
});
export default baseTheme;
