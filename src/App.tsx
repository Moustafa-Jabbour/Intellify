import { Box, CssBaseline, ThemeProvider } from "@mui/material";
import Router from "./app/router";
import NaviagtionBar from "./features/navigation/components/NavigationBar";
import { useSelector } from "react-redux";
import type { RootState } from "./app/store";
import { BrowserRouter } from "react-router-dom";
import Footer from "./features/navigation/components/Footer";
import buildTheme from "./features/theme/buildTheme";
import { useEffect, useMemo } from "react";
function App() {
  const language = useSelector((state: RootState) => state.language.value);
  const mode = useSelector((state: RootState) => state.theme.value);
  const theme = useMemo(() => buildTheme(mode, language), [mode, language]);
  useEffect(() => {
    document.documentElement.dir = language === "AR" ? "rtl" : "ltr";
    document.documentElement.lang = language === "AR" ? "ar" : "en";
  }, [language]);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          overflowX: "hidden",
          "@keyframes fadeUp": {
            from: {
              opacity: 0,
              transform: "translateY(1rem)",
            },
            to: {
              opacity: 1,
              transform: "translateY(0)",
            },
          },
        }}
      >
        <BrowserRouter>
          <NaviagtionBar />
          <Router />
        </BrowserRouter>
        <Footer />
      </Box>
    </ThemeProvider>
  );
}
export default App;
