import { Box, Grid, IconButton, Typography } from "@mui/material";
import logoImg from "../../../assets/images/logo-mark.png";
import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import EmailIcon from "@mui/icons-material/Email";
const innerBoxStyling = {
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  height: "100%",
};
function Footer() {
  const language = useSelector((state: RootState) => state.language.value);
  const theme = useSelector((state: RootState) => state.theme.value);
  return (
    <Box
      sx={{
        width: "100%",
        pt: "0.5rem",
        pb: "0.5rem",
        borderTop: theme === "dark" ? "solid 1px #3A3A3A" : "solid 1px #DADCE0",
        mt: "auto",
      }}
    >
      <Grid container>
        {/* Logo: */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Box sx={innerBoxStyling}>
            <img
              src={logoImg}
              width="32px"
              height="32px"
              style={{ display: "inline-block" }}
            />
            <Typography variant="h5" sx={{ fontWeight: "bold", ml: "0.5rem" }}>
              INTELLIFY
            </Typography>
          </Box>
        </Grid>
        {/* Middle: Medium viewport*/}
        <Grid
          size={{ xs: 12, md: 4 }}
          // sx={{ display: { xs: "none", md: "inline-block" } }}
        >
          <Box sx={innerBoxStyling}>
            <Typography variant="subtitle2" sx={{ color: "text.secondary" }}>
              {language === "EN"
                ? "Intelligent Solution for a smarter tomorrow"
                : "حلول أفضل لغد أكثر ذكاء"}
            </Typography>
          </Box>
        </Grid>
        {/* Contacts: */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Box sx={innerBoxStyling}>
            <IconButton
              sx={{ mr: { xs: "0", md: "1rem" }, color: "text.secondary" }}
            >
              <LinkedInIcon />
            </IconButton>
            <IconButton
              sx={{ mr: { xs: "0", md: "1rem" }, color: "text.secondary" }}
            >
              <GitHubIcon />
            </IconButton>
            <IconButton
              sx={{ mr: { xs: "0", md: "1rem" }, color: "text.secondary" }}
            >
              <EmailIcon />
            </IconButton>
          </Box>
        </Grid>
        {/* Middle: Small viewport*/}

        {/* <Grid size={12} sx={{ display: { xs: "inline-block", md: "none" } }}>
          <Box sx={{ ...innerBoxStyling, pt: "0.5rem" }}>
            <Typography variant="subtitle2" sx={{ color: "text.secondary" }}>
              {language === "EN"
                ? "Intelligent Solution for a smarter tomorrow"
                : "حلول أفضل لغد أكثر ذكاء"}
            </Typography>
          </Box>
        </Grid> */}
      </Grid>
    </Box>
  );
}
export default Footer;
