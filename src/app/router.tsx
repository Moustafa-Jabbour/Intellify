import { Route, Routes } from "react-router-dom";
import HomePage from "../features/home/pages/HomePage";
import SolutionsPage from "../features/solutions/pages/SolutionsPage";
import AboutPage from "../features/about/pages/AboutPage";
import HowWeWorkPage from "../features/howWeWork/pages/HowWeWorkPage";
import InsightsPage from "../features/insights/pages/InsightsPage";
import { Typography } from "@mui/material";
import ContactUs from "../features/contact us/pages/ContactUs";
function Router() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/solutions" element={<SolutionsPage />} />
      <Route path="aboutPage" element={<AboutPage />} />
      <Route path="/howWeWork" element={<HowWeWorkPage />} />
      <Route path="/contactUs" element={<ContactUs />} />
      <Route path="/about" element={<AboutPage />} />
      <Route
        path="*"
        element={<Typography variant="h2">Error 404 Page not found</Typography>}
      />
    </Routes>
  );
}
export default Router;
