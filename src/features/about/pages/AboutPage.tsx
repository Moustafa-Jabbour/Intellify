import { Box, Grid, Paper, Stack, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store";
import devTeamImg from "../../../assets/images/dev-team.jpg";
import StoryIcon from "../../../assets/components/StoryIcon";
import MissionIcon from "../../../assets/components/MissionIcon";
import IdeaIcon from "../../../assets/components/IdeaIcon";
import GroupIcon from "../../../assets/components/GroupIcon";
import GrowthIcon from "../../../assets/components/GrowthIcon";
import ShieldIcon from "../../../assets/components/ShieldIcon";
const paperStyling = { p: "1rem", opacity: 0 };
function AboutPage() {
  const language = useSelector((state: RootState) => state.language.value);
  const theme = useSelector((state: RootState) => state.theme.value);
  const missionSectionStyling = {
    width: "100%",
    bgcolor: theme === "dark" ? "#3d4c60" : "#f3f4f9",
    mx: "auto",
    borderRadius: "8px",
    p: "0.5rem",
    borderLeft: language === "EN" ? "solid 4px rgb(123, 103, 253)" : "",
    borderRight: language === "AR" ? "solid 4px rgb(123, 103, 253)" : "",
    alignItems: "center",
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
      {/* Page header: */}
      <Box sx={{ textAlign: "center" }}>
        <Stack spacing="1rem">
          {language === "EN" ? (
            <Typography
              variant="h4"
              sx={{
                opacity: 0,
                animation:
                  "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards",
              }}
            >
              Our journey to
              <Box component="span" sx={{ color: "secondary.light" }}>
                {" "}
                Innovate{" "}
              </Box>
              &
              <Box component="span" sx={{ color: "secondary.light" }}>
                {" "}
                Empower
              </Box>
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
              رحلتنا نحو
              <Box component="span" sx={{ color: "secondary.light" }}>
                {" "}
                الابتكار{" "}
              </Box>
              و
              <Box component="span" sx={{ color: "secondary.light" }}>
                {" "}
                التمكين
              </Box>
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
              ? "Building the future of technology, together."
              : "نشارككم بناء طموحاتكم التقنية"}
          </Typography>
        </Stack>
      </Box>
      {/* The Img: */}
      <Box
        component="img"
        src={devTeamImg}
        alt="Development team collaborating"
        sx={{
          width: "100%",
          maxWidth: "960px", // Constrains maximum width
          maxHeight: { xs: "260px", sm: "380px", md: "460px" }, // Caps height across screen sizes
          aspectRatio: { xs: "16 / 9", md: "21 / 9" }, // A wider banner ratio on desktop uses less vertical space
          objectFit: "cover",
          borderRadius: "16px",
          mx: "auto", // Centers the image horizontally inside the Stack
          display: "block",
          filter: theme === "dark" ? "brightness(0.85) contrast(1.05)" : "none",
          alignSelf: "center",
          opacity: 0,
          animation: "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards",
        }}
      />
      {/* Stroy and Misson section: */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2,1fr)" },
          gridAutoRows: { md: "1fr" },
          gap: "1rem",
        }}
      >
        {/* Story Section: */}

        <Paper
          elevation={8}
          sx={{
            ...paperStyling,
            animation:
              "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.5s forwards",
          }}
        >
          <Stack sx={{ height: "100%" }}>
            <Box
              sx={{
                display: "flex",
                columnGap: "0.5rem",
                alignItems: "center",
                flexShrink: 0,
                height: "3rem",
              }}
            >
              <StoryIcon sx={{ fontSize: "2.5rem" }} />
              <Typography variant="h5">
                {language === "EN" ? "Our story:" : "قصتنا:"}
              </Typography>
            </Box>
            <Stack
              spacing="1rem"
              sx={{ height: "100%", justifyContent: "center" }}
            >
              <Typography variant="body2">
                {language === "EN"
                  ? "INTELLIFY began with a simple conviction: access to strong software and AI engineering should not depend on an organization's location or team size."
                  : "انطلقت INTELLIFY من قناعة بسيطة: الوصول إلى هندسة برمجيات وذكاء اصطناعي قوية يجب ألا يعتمد على موقع الشركة أو حجم فريقها."}
              </Typography>
              <Typography variant="body2">
                {language === "EN"
                  ? "Advanced models, cloud platforms, and modern development tools are widely available. Turning them into a reliable product still requires a clear understanding of the problem, responsible architecture decisions, and implementation that remains maintainable after launch."
                  : "أصبحت النماذج المتقدمة والخدمات السحابية والأدوات البرمجية متاحة على نطاق واسع، لكن تحويلها إلى منتج موثوق ما يزال يتطلب فهمًا واضحًا للمشكلة، وقرارات معمارية مسؤولة، وتنفيذًا يمكن صيانته بعد الإطلاق."}
              </Typography>
              <Typography variant="body2">
                {language === "EN"
                  ? "That is why we work from objective to system: clarifying requirements, testing feasibility, defining what should be built, and then designing, implementing, and deploying the solution with clear documentation and ownership."
                  : "لذلك نعمل مع عملائنا من الهدف إلى النظام: نوضح المتطلبات، ونختبر الجدوى، ونحدد ما ينبغي بناؤه، ثم نصمم وننفذ وننشر الحل مع توثيق ومسؤوليات واضحة."}
              </Typography>
              <Typography variant="body2">
                {language === "EN"
                  ? "We focus on software products and practical AI systems, particularly Arabic and bilingual applications, cost-aware engineering, and cloud, private, and local deployment models."
                  : "نركز على المنتجات البرمجية وأنظمة الذكاء الاصطناعي العملية، وبصورة خاصة الأنظمة العربية وثنائية اللغة، والهندسة المراعية لتكلفة التشغيل، وخيارات النشر السحابي والخاص والمحلي."}
              </Typography>
            </Stack>
          </Stack>
        </Paper>

        {/* Mission section: */}

        <Paper
          elevation={8}
          sx={{
            ...paperStyling,
            animation:
              "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.6s forwards",
          }}
        >
          <Stack spacing="1rem">
            <Box
              sx={{
                display: "flex",
                columnGap: "0.5rem",
                alignItems: "center",
              }}
            >
              <MissionIcon sx={{ fontSize: "3rem" }} />
              <Typography variant="h5">
                {language === "EN"
                  ? "Our Mission & Values:"
                  : "مهمتنا و قيمنا:"}
              </Typography>
            </Box>
            {/* CSS Grid: */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", lg: "repeat(2,1fr)" },
                gridAutoRows: "1fr",
                gap: "1rem",
              }}
            >
              {/* Innovation: */}
              <Stack
                direction="row"
                spacing="0.5rem"
                sx={missionSectionStyling}
                useFlexGap
              >
                {/* SVG: */}
                <IdeaIcon sx={{ fontSize: "2rem" }} />
                {/* TXT: */}
                <Stack spacing="0.5rem">
                  <Typography variant="h6">
                    {language === "EN" ? "Innovation" : "الابتكار"}
                  </Typography>
                  <Typography variant="body2">
                    {language === "EN"
                      ? "We challenge the status quo by constantly exploring emerging technologies to solve real-world problems in smarter, simpler ways."
                      : "نتحدى المألوف عبر استكشاف التقنيات الناشئة باستمرار، لنقدم حلولاً أذكى وأبسط لمشكلات الواقع."}
                  </Typography>
                </Stack>
              </Stack>
              {/* Collaberation: */}
              <Stack
                direction="row"
                spacing="0.5rem"
                sx={missionSectionStyling}
                useFlexGap
              >
                {/* SVG: */}
                <GroupIcon sx={{ fontSize: "2.5rem" }} />
                {/* TXT: */}
                <Stack spacing="0.5rem">
                  <Typography variant="h6">
                    {language === "EN" ? "Full collaberation" : "تعاون كامل"}
                  </Typography>
                  <Typography variant="body2">
                    {language === "EN"
                      ? "We believe the best ideas emerge when diverse minds work together. By partnering closely with our team."
                      : "نؤمن بأن أفضل الأفكار تولد عندما تتكاتف العقول المتنوعة، ومن خلال الشراكة الوثيقة مع فريقنا نحقق طموحاتنا المشتركة."}
                  </Typography>
                </Stack>
              </Stack>
              {/* Growth: */}
              <Stack
                direction="row"
                spacing="0.5rem"
                sx={missionSectionStyling}
                useFlexGap
              >
                {/* SVG: */}
                <GrowthIcon sx={{ fontSize: "2rem" }} />
                {/* TXT: */}
                <Stack spacing="0.5rem">
                  <Typography variant="h6">
                    {language === "EN" ? "Growth" : "النمو"}
                  </Typography>
                  <Typography variant="body2">
                    {language === "EN"
                      ? "We measure our success by the tangible momentum we create for your business, building scalable solutions that evolve alongside your ambitions."
                      : "نقيس نجاحنا بالزخم الملموس الذي نصنعه لأعمالك، من خلال بناء حلول قابلة للتوسع تتطور جنباً إلى جنب مع طموحاتك."}
                  </Typography>
                </Stack>
              </Stack>
              {/* Integrity: */}
              <Stack
                direction="row"
                spacing="0.5rem"
                sx={missionSectionStyling}
                useFlexGap
              >
                {/* SVG: */}
                <ShieldIcon sx={{ fontSize: "2rem" }} />
                {/* TXT: */}
                <Stack spacing="0.5rem">
                  <Typography variant="h6">
                    {language === "EN" ? "Integrity" : "النزاهة"}
                  </Typography>
                  <Typography variant="body2">
                    {language === "EN"
                      ? "We build trust through radical transparency, keeping our promises and communicating openly at every stage of a project."
                      : "نبني الثقة من خلال الشفافية المطلقة، والوفاء بوعودنا، والتواصل المفتوح في كل مرحلة من مراحل المشروع."}
                  </Typography>
                </Stack>
              </Stack>
            </Box>
          </Stack>
        </Paper>
      </Box>
    </Stack>
  );
}
export default AboutPage;
