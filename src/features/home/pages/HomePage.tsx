import { Box, Button, Grid, Stack, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import TransparentButton from "../../shared/components/TransparentButton";
import darkImg from "../../../assets/images/home-page-img-dark.webp";
import lightImg from "../../../assets/images/home-page-img-light.webp";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import { useNavigate } from "react-router-dom";
function HomePage() {
  const language = useSelector((state: RootState) => state.language.value);
  const theme = useSelector((state: RootState) => state.theme.value);
  const navigate = useNavigate();
  return (
    <Box
      key={language}
      sx={{
        flexGrow: "1",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        height: "100%",
        width: { xs: "100%", md: "80%" },
        maxWidth: "1200px", // Prevents the UI from stretching infinitely on large monitors
        mx: "auto", // Centers the box horizontally
        px: { xs: "0.5rem" },
      }}
    >
      <Grid
        container
        sx={{
          height: "100%",
          // flexDirection is removed because standard MUI flex containers
          // automatically flow right-to-left when the theme direction is "rtl"
        }}
      >
        {/* Text: */}
        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{
            textAlign: {
              xs: "center", // Fixed typo: changed 'sx' to 'xs'
              md: "start", // Replaced the EN/AR ternary with the logical "start" keyword
            },
          }}
        >
          <Stack
            spacing="1rem"
            sx={{
              justifyContent: "center",
              height: "100%",
            }}
          >
            <Box
              sx={{
                color: "secondary.light",
                opacity: 0,
                animation:
                  "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards",
              }}
            >
              <Typography variant="overline">
                {language === "EN"
                  ? "AI & SOFTWARE ENGINEERING PARTNER"
                  : "شريك هندسي للذكاء الاصطناعي والبرمجيات"}
              </Typography>
            </Box>
            <Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                  opacity: 0,
                  animation:
                    "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards",
                }}
              >
                {language === "EN" ? (
                  <>
                    We turn product ideas and
                    <Box component="span" sx={{ color: "secondary.light" }}>
                      {" "}
                      productional challenges into production-ready software and
                      AI systems
                    </Box>
                    <Box component="span">.</Box>
                  </>
                ) : (
                  <>
                    نقوم بتحويل الأفكار و
                    <Box component="span" sx={{ color: "secondary.light" }}>
                      التحديات التشغيلية إلى منتجات برمجية وأنظمة ذكاء اصطناعي
                      جاهزة للإنتاج
                    </Box>
                    <Box component="span">.</Box>
                  </>
                )}
              </Typography>
            </Box>
            <Box>
              <Typography
                variant="body1"
                sx={{
                  opacity: 0,
                  animation:
                    "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards",
                }}
              >
                {language === "EN"
                  ? "We work with startups, growing teams, and research organizations from product discovery and architecture through development, and support_with practical expertise in AI systems development and software development "
                  : "نعمل مع الشركات الناشئة والفرق المتنامية والجهات البحثية من مرحلة تحديد النطاق وتصميم المعمارية إلى البناء والنشر والدعم، مع خبرة عملية في الذكاء الاصطناعي العربي وخيارات التشغيل السحابي والخاص والمحلي."}
              </Typography>
            </Box>
            {/* Buttons sections: */}
            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "center", md: "flex-start" },
                columnGap: "0.5rem",
                opacity: 0,
                animation:
                  "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards",
              }}
            >
              {/* Contact us Button: */}
              <TransparentButton
                size="medium"
                onClick={() => {
                  navigate("/solutions");
                }}
              >
                {language === "EN" ? "Explore Solution" : "أكتشف الحل"}
              </TransparentButton>
              {/* Explore Solutions Button: */}
              <Button
                variant="contained"
                color="primary"
                size="medium"
                onClick={() => {
                  navigate("/contactUs");
                }}
              >
                {language === "EN" ? " Contact us" : "تواصل معنا"}
                {language === "EN" ? (
                  <ArrowForwardIcon
                    sx={{ fontWeight: "bold", ml: "0.25rem" }}
                  />
                ) : (
                  <KeyboardBackspaceIcon
                    sx={{ fontWeight: "bold", mr: "0.25rem" }}
                  />
                )}
              </Button>
            </Box>
          </Stack>
        </Grid>
        {/* Img: */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
              opacity: 0,
              animation:
                "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards",
            }}
          >
            <img
              src={theme === "dark" ? darkImg : lightImg}
              style={{
                maxWidth: "90%",
                height: "auto", // Maintains aspect ratio
                objectFit: "contain", // Prevents the image from stretching
              }}
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
export default HomePage;
