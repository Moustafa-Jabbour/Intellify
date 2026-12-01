import { Box, Paper, Stack, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store";
import logoImg from "../../../assets/images/logo-mark.webp";
const paperStyling = {
  p: "1rem",
  height: "100%",
  opacity: 0,
};
//Used to Style the Typography inside the card header section:
const cardHeaderStyling = {
  color: "primary.light",
  fontWeight: "bold",
};
const cardBodyStyling = {
  flexGrow: "1",
};
function HowWeWorkPage() {
  const language = useSelector((state: RootState) => state.language.value);
  const theme = useSelector((state: RootState) => state.theme.value);
  const cardFooterStyling = {
    bgcolor: theme === "dark" ? "#3d4c60" : "#f3f4f9",
    mx: "auto",
    borderRadius: "8px",
    p: "0.5rem",
    borderLeft: language === "EN" ? "solid 4px rgb(123, 103, 253)" : "",
    borderRight: language === "AR" ? "solid 4px rgb(123, 103, 253)" : "",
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
      {/* Page Header: */}
      <Box
        sx={{
          textAlign: "center",
          opacity: 0,
          animation: "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards",
        }}
      >
        <Stack spacing={"1rem"}>
          {language === "EN" ? (
            <Typography variant="h4">
              A disciplined
              <Box component="span" sx={{ color: "secondary.light" }}>
                {" "}
                engineering{" "}
              </Box>
              process from scope to
              <Box component="span" sx={{ color: "secondary.light" }}>
                {" "}
                production
              </Box>
              .
            </Typography>
          ) : (
            <Typography variant="h4">
              مسار
              <Box component="span" sx={{ color: "secondary.light" }}>
                {" "}
                هندسي{" "}
              </Box>
              منضبط ينقلك من النطاق إلى{" "}
              <Box component="span" sx={{ color: "secondary.light" }}>
                تشغيل{" "}
              </Box>
              النظام.
            </Typography>
          )}
          <Typography variant="body1">
            {language === "EN"
              ? "Details adapt to your project size, but every successful engagement requires clarity in decisions, deliverables, and responsibilities."
              : "يختلف التفصيل بحسب المشروع، لكن كل شراكة ناجحة تحتاج إلى وضوح في القرار والنطاق والمخرجات والمسؤوليات."}
          </Typography>
        </Stack>
      </Box>
      {/* The page body: */}
      {/* CSS grid: */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, 1fr)",
            lg: "repeat(4,1fr)",
          },
          gap: "1.5rem",
          gridAutoRows: { xs: "auto", md: "1fr" },
        }}
      >
        {/* 01: */}
        <Paper
          elevation={8}
          sx={{
            ...paperStyling,
            animation:
              "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards",
          }}
        >
          <Stack spacing={"1rem"} sx={{ height: "100%" }}>
            {/* Card header: */}
            <Box>
              <Typography variant="subtitle1" sx={cardHeaderStyling}>
                {language === "EN" ? "Step 1" : "الخطوة 1"}
              </Typography>
              <Typography variant="h6">
                {language === "EN" ? "Discover & Define" : "نفهم ونحدّد"}
              </Typography>
            </Box>
            {/* Card body: */}
            <Box sx={cardBodyStyling}>
              <Typography variant="body2">
                {language === "EN"
                  ? "We clarify the core objective, user profiles, constraints, data availability, and success criteria—defining what should be built and what can wait."
                  : "نوضح الهدف، والمستخدمين، والقيود، والبيانات المتاحة، ومعيار النجاح. ثم نحدد ما ينبغي بناؤه وما يمكن تأجيله أو الاستغناء عنه."}
              </Typography>
            </Box>
            {/* Card footer: */}
            <Box sx={cardFooterStyling}>
              <Typography variant="body2">
                {language === "EN"
                  ? "Deliverable: Scoping brief, feasibility notes, and clear success criteria."
                  : "موجز متطلبات ونطاق أولي ومعايير نجاح."}
              </Typography>
            </Box>
          </Stack>
        </Paper>
        {/* 02: */}
        <Paper
          elevation={8}
          sx={{
            ...paperStyling,
            animation:
              "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.28s forwards",
          }}
        >
          <Stack spacing={"1rem"} sx={{ height: "100%" }}>
            {/* Card header: */}
            <Box>
              <Typography variant="subtitle1" sx={cardHeaderStyling}>
                {language === "EN" ? "Step 2" : "الخطوة 2"}
              </Typography>
              <Typography variant="h6">
                {language === "EN" ? "Design & Plan" : "نصمّم ونخطط"}
              </Typography>
            </Box>
            <Box sx={cardBodyStyling}>
              <Typography variant="body2">
                {language === "EN"
                  ? "We define system architecture, data models, integration boundaries, operational cost projections, and milestone deliverables."
                  : "نختار المعمارية والتقنيات والتكاملات، ونحدد المخاطر والتكلفة التشغيلية، ونحول النطاق إلى مراحل قابلة للتسليم."}
              </Typography>
            </Box>
            {/* Card footer: */}
            <Box sx={cardFooterStyling}>
              <Typography variant="body2">
                {language === "EN"
                  ? "Deliverable: Technical architecture, milestone roadmap, and transparent estimate"
                  : "تصميم تقني وخارطة تنفيذ وتقدير واضح."}
              </Typography>
            </Box>
          </Stack>
        </Paper>
        {/* 03: */}
        <Paper
          elevation={8}
          sx={{
            ...paperStyling,
            animation:
              "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.36s forwards",
          }}
        >
          <Stack spacing={"1rem"} sx={{ height: "100%" }}>
            {/* Card header: */}
            <Box>
              <Typography variant="subtitle1" sx={cardHeaderStyling}>
                {language === "EN" ? "Step 3" : "الخطوة 3"}
              </Typography>
              <Typography variant="h6">
                {language === "EN" ? "Build & Validate" : "نبني ونتحقق"}
              </Typography>
            </Box>
            {/* Card body: */}
            <Box sx={cardBodyStyling}>
              <Typography variant="body2">
                {language === "EN"
                  ? "We develop in iterative milestones, validating core functionality, performance, security, and AI accuracy against realistic test cases."
                  : "نطوّر على مراحل قصيرة، ونشارك نسخًا قابلة للتجربة، ونختبر الوظائف والأداء والأمان وجودة مكونات الذكاء الاصطناعي مقابل حالات استخدام واقعية."}
              </Typography>
            </Box>
            {/* Card footer: */}
            <Box sx={cardFooterStyling}>
              <Typography variant="body2">
                {language === "EN"
                  ? "Deliverable: Working milestone releases, validation results, and tested, documented code."
                  : "إصدارات مرحلية قابلة للاختبار، ونتائج تحقق موثقة، وكود مختبر وموثّق."}
              </Typography>
            </Box>
          </Stack>
        </Paper>
        {/* 04: */}
        <Paper
          elevation={8}
          sx={{
            ...paperStyling,
            animation:
              "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.44s forwards",
          }}
        >
          <Stack spacing={"1rem"} sx={{ height: "100%" }}>
            {/* Card header: */}
            <Box>
              <Typography variant="subtitle1" sx={cardHeaderStyling}>
                {language === "EN" ? "Step 4" : "الخطوة 4"}
              </Typography>
              <Typography variant="h6">
                {language === "EN" ? "Launch & Support" : "نطلق وندعم"}
              </Typography>
            </Box>
            {/* Card body: */}
            <Box sx={cardBodyStyling}>
              <Typography variant="body2">
                {language === "EN"
                  ? "We deploy to your chosen environment (cloud, private, or local), document operations, conduct knowledge transfer, and provide support and ongoing maintenance as agreed."
                  : "ننشر النظام، ونوثّق التشغيل، ونسلّم المعرفة اللازمة، ثم نتابع المراقبة والصيانة والتطوير وفق الاتفاق."}
              </Typography>
            </Box>
            {/* Card footer: */}
            <Box sx={cardFooterStyling}>
              <Typography variant="body2">
                {language === "EN"
                  ? "Live system, handover documentation, and ongoing support plan."
                  : "نظام منشور ووثائق وخطة دعم واضحة."}
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Box>
      {/* Page seconde header: */}
      <Box
        sx={{
          textAlign: "center",
          opacity: 0,
          animation: "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards",
        }}
      >
        <Stack spacing={"1rem"}>
          {language === "EN" ? (
            <Typography variant="h4">
              Work directly with engineers who own
              <Box component="span" sx={{ color: "secondary.light" }}>
                {" "}
                technical decisions
              </Box>
              .
            </Typography>
          ) : (
            <Typography variant="h4">
              قيادة هندسية تشاركك
              <Box component="span" sx={{ color: "secondary.light" }}>
                {" "}
                القرار مباشرة
              </Box>
              .
            </Typography>
          )}
          <Typography variant="body1">
            {language === "EN"
              ? "You work directly with a focused engineering team involved in requirements, architecture, implementation, and review—without layers of sales communication separating product goals from technical decisions."
              : "تعمل مباشرة مع فريق هندسي متخصص يشارك في فهم المتطلبات، وتصميم الحل، ومراجعة التنفيذ؛ من دون طبقات مبيعات تفصل بين هدف المشروع والقرار التقني."}
          </Typography>
        </Stack>
      </Box>
      <Paper
        elevation={8}
        sx={{
          p: "1rem",
          width: { xs: "100%", md: "80%" },
          maxWidth: "42.1875rem",
          alignSelf: "center",
          opacity: 0,
          animation: "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.32s forwards",
        }}
      >
        <Stack spacing={"0.5rem"}>
          <Stack
            spacing={"0.5rem"}
            direction="row"
            sx={{ alignItems: "center" }}
            useFlexGap //Use modern CSS gap
          >
            {/* logo img: */}
            <img src={logoImg} style={{ width: "2rem", height: "2rem" }} />
            <Typography variant="h6">
              {language === "EN"
                ? "INTELLIFY Engineering Leadership"
                : "القيادة الهندسية في INTELLIFY"}
            </Typography>
          </Stack>

          <Typography variant="subtitle2" sx={{ color: "secondary.light" }}>
            {language === "EN"
              ? "AI & Systems Engineering Leadership"
              : "قيادة هندسة النظم والذكاء الاصطناعي"}
          </Typography>
          <Box sx={cardBodyStyling}>
            <Typography variant="body2">
              {language === "EN"
                ? "Experienced engineering leadership specializing in Arabic RAG architecture, model routing pipelines, full-stack product development, and resilient private/cloud deployments."
                : "قيادة هندسية متخصصة في معمارية RAG العربية، وخطوط توجيه النماذج، وهندسة المنتجات البرمجية، وخيارات النشر السحابي والخاص."}
            </Typography>
          </Box>
        </Stack>
      </Paper>
    </Stack>
  );
}
export default HowWeWorkPage;
