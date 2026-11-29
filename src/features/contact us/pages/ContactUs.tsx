import { Box, Grid, Paper, Stack, Typography } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store";
import NorthWestIcon from "@mui/icons-material/NorthWest";
function ContactUs() {
  const language = useSelector((state: RootState) => state.language.value);
  const theme = useSelector((state: RootState) => state.theme.value);
  const paperStyling = {
    width: { xs: "100%", md: "70%" },
    maxWidth: "20rem",
    opacity: 0,
    p: "1rem",
    textDecoration: "none",
    transition: "transform 0.15s ease-in",
    "&:hover": {
      transform: "scale(1.04)",
      border: "solid 1px lightgreen",
    },
    "&:active": {
      bgcolor: theme === "dark" ? "#3d4c60" : "#f3f4f9",
    },
  };
  return (
    <Stack
      key={language}
      sx={{
        flexGrow: "1",
        width: { xs: "100%", md: "90%" },
        height: "100%",
        maxWidth: "75rem",
        mx: "auto", // Centers the box horizontally
        px: { xs: "0.5rem" },
        pt: "4rem",
        pb: "2rem",
        justifyContent: "center",
      }}
      spacing={"4rem"}
    >
      <Grid container spacing="1rem">
        {/* Brand: */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Stack
            sx={{
              height: "100%",
              justifyContent: "center",
              textAlign: { xs: "center", md: "start" },
            }}
            spacing="1rem"
          >
            {language === "EN" ? (
              <Typography
                variant="h4"
                sx={{
                  opacity: 0,
                  animation:
                    "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards",
                }}
              >
                Lets
                <Box component="span" sx={{ color: "secondary.light" }}>
                  {" "}
                  build{" "}
                </Box>
                something greate
                <Box component="span" sx={{ color: "secondary.light" }}>
                  {" "}
                  together
                </Box>
                .
              </Typography>
            ) : (
              <Typography
                variant="h4"
                sx={{
                  opacity: 0,
                  animation:
                    "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards",
                }}
              >
                <Box component="span" sx={{ color: "secondary.light" }}>
                  لنبني
                </Box>{" "}
                منتجاً رائعاً
                <Box component="span" sx={{ color: "secondary.light" }}>
                  {" "}
                  معاً
                </Box>
                .
              </Typography>
            )}
            <Typography
              variant="body1"
              sx={{
                opacity: 0,
                animation:
                  "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards",
              }}
            >
              {language === "EN"
                ? "You do not need to choose the technology or prepare a complete specification. Share the idea, challenge, and current context. We will review the request and suggest the right next step, usually within one business day."
                : "لا تحتاج إلى اختيار التقنية أو تجهيز مواصفات كاملة. شاركنا الفكرة أو التحدي والسياق الحالي، وسنراجع الطلب ونقترح الخطوة التالية المناسبة. نرد عادة خلال يوم عمل."}
            </Typography>
          </Stack>
        </Grid>
        {/* Contact info: */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Stack spacing="1rem" sx={{ width: "100%", alignItems: "center" }}>
            {/* UAE office: */}
            <Paper
              component="a"
              href="https://wa.me/+971541285177"
              target="blank"
              rel="noopener noreferrer"
              elevation={8}
              sx={{
                ...paperStyling,
                animation:
                  "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.33s forwards",
              }}
            >
              <Stack
                direction="row"
                spacing="1rem"
                sx={{ alignItems: "center" }}
                useFlexGap
              >
                <WhatsAppIcon
                  sx={{ fontSize: "2.5rem", color: "lightgreen" }}
                />
                <Stack spacing="0.5rem" sx={{ flexGrow: "1" }}>
                  <Typography variant="caption" sx={{ fontWeight: "bold" }}>
                    {language === "EN" ? "UAE office" : "مكتب الامارات"}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      direction: language === "AR" ? "ltr" : "",
                      textAlign: language === "AR" ? "right" : "",
                    }}
                  >
                    +971 54 128 5177
                  </Typography>
                </Stack>
                {language === "EN" ? (
                  <ArrowOutwardIcon
                    sx={{
                      alignSelf: "start",
                      fontSize: "1rem",
                      color: "lightgreen",
                    }}
                  />
                ) : (
                  <NorthWestIcon
                    sx={{
                      alignSelf: "start",
                      fontSize: "1rem",
                      color: "lightgreen",
                    }}
                  />
                )}
              </Stack>
            </Paper>
            {/* Syria office: */}
            <Paper
              component="a"
              href="https://wa.me/+963937824156"
              target="blank"
              rel="noopener noreferrer"
              elevation={8}
              sx={{
                ...paperStyling,
                animation:
                  "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.41s forwards",
              }}
            >
              <Stack
                direction="row"
                spacing="1rem"
                useFlexGap
                sx={{ alignItems: "center" }}
              >
                <WhatsAppIcon
                  sx={{ fontSize: "2.5rem", color: "lightgreen" }}
                />
                <Stack spacing="0.5rem" sx={{ flexGrow: "1" }}>
                  <Typography variant="caption" sx={{ fontWeight: "bold" }}>
                    {language === "EN" ? "Syria office" : "مكتب سوريا"}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      direction: language === "AR" ? "ltr" : "",
                      textAlign: language === "AR" ? "right" : "",
                    }}
                  >
                    +963 93 782 4156
                  </Typography>
                </Stack>
                {language === "EN" ? (
                  <ArrowOutwardIcon
                    sx={{
                      alignSelf: "start",
                      fontSize: "1rem",
                      color: "lightgreen",
                    }}
                  />
                ) : (
                  <NorthWestIcon
                    sx={{
                      alignSelf: "start",
                      fontSize: "1rem",
                      color: "lightgreen",
                    }}
                  />
                )}
              </Stack>
            </Paper>
            {/* Email: */}
            <Paper
              component="a"
              rel="noopener noreferrer"
              target="blank"
              href="mailto:contact@intellify-solution.teach"
              elevation={8}
              sx={{
                opacity: 0,
                width: { xs: "100%", md: "70%" },
                maxWidth: "20rem",
                p: "1rem",
                textDecoration: "none",
                transition: "transform 0.15s ease-in",
                animation:
                  "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.5s forwards",

                "&:hover": {
                  transform: "scale(1.04)",
                  border: "solid 1px lightblue",
                },
                "&:active": {
                  bgcolor: theme === "dark" ? "#3d4c60" : "#f3f4f9",
                },
              }}
            >
              <Stack
                direction="row"
                spacing="1rem"
                useFlexGap
                sx={{ alignItems: "center" }}
              >
                <EmailOutlinedIcon
                  sx={{ fontSize: "2.5rem", color: "lightblue" }}
                />
                <Stack spacing="0.5rem" sx={{ flexGrow: "1" }}>
                  <Typography variant="caption" sx={{ fontWeight: "bold" }}>
                    {language === "EN" ? "Email" : "البريد الالكتروني"}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: '"Roboto", sans-serif',
                      fontSize: "0.875rem",
                      direction: language === "AR" ? "ltr" : "",
                      textAlign: language === "AR" ? "left" : "",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    contact@intellify-solution.teach
                  </Typography>
                </Stack>
                {language === "EN" ? (
                  <ArrowOutwardIcon
                    sx={{
                      alignSelf: "start",
                      fontSize: "1rem",
                      color: "lightblue",
                    }}
                  />
                ) : (
                  <NorthWestIcon
                    sx={{
                      alignSelf: "start",
                      fontSize: "1rem",
                      color: "lightblue",
                    }}
                  />
                )}
              </Stack>
            </Paper>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}
export default ContactUs;
