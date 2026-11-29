import { Box, List, ListItem, Paper, Stack, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store";
import CloudIcon from "../../../assets/components/CloudIcon";
import AIBrainIcon from "../../../assets/components/AIBrainIcon";
import BusinessAutomationIcon from "../../../assets/components/BusinessAutomationIcon";
import ConsultantIcon from "../../../assets/components/ConsultantIcon";
import CheckIcon from "@mui/icons-material/Check";
const paperStyling = {
  p: 3,
  height: "100%",
  display: "flex",
  flexDirection: "column",
  opacity: 0,
};
const headerBoxStyling = {
  display: "flex",
  alignItems: "center",
  gap: 2,
  mb: 2,
};
const descriptionStyling = { flexGrow: 1, mb: 2 };

const listItemStyling = {
  display: "flex",
  alignItems: "flex-start",
  gap: 1,
  textAlign: "start", // Right-aligned in Arabic, Left-aligned in English!
  px: 0, // Removes default MUI side padding that squishes mobile text
  py: 0.5,
};
const checkIconStyling = {
  fontSize: "1.1rem",
  color: "secondary.light", // Or "primary.light" to match your brand accent
  mt: "3px", // Micro-alignment to center with the text height
  flexShrink: 0, // Prevents the icon from shrinking on small mobile screens
};
function SolutionsPage() {
  const language = useSelector((state: RootState) => state.language.value);
  const theme = useSelector((state: RootState) => state.theme.value);
  const listStyling = {
    m: 0,
    p: "0.5rem",
    paddingInlineStart: "1.25rem", // Left in English, Right in Arabic automatically!
    listStyleType: "disc", // Shows the bullet dots
    bgcolor: theme === "dark" ? "#3d4c60" : "#f3f4f9",
    borderRadius: "16px",
  };
  return (
    <Stack
      key={language}
      sx={{
        flexGrow: "1",
        width: { xs: "100%", md: "90%", height: "100%" },
        maxWidth: "75rem",
        mx: "auto", // Centers the box horizontally
        px: { xs: "0.5rem" },
        pt: "4rem",
        pb: "2rem",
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
        {language === "EN" ? (
          <Typography variant="h4">
            Four interconnected capabilities taking your project from decision
            to
            <Box component="span" sx={{ color: "secondary.light" }}>
              {" "}
              production
            </Box>
            .
          </Typography>
        ) : (
          <Typography variant="h4">
            أربع قدرات مترابطة تنقل المشروع من القرار إلى
            <Box component="span" sx={{ color: "secondary.light" }}>
              {" "}
              التشغيل
            </Box>
            .
          </Typography>
        )}
      </Box>
      {/* Medium to large viewPort: */}
      <Box>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
            gap: "1rem",
            gridAutoRows: { xs: "auto", md: "1fr" },
          }}
        >
          {/* AI Solutions Engineering Card: */}
          <Box>
            <Paper
              elevation={8}
              sx={{
                ...paperStyling,
                animation:
                  "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.25s forwards",
              }}
            >
              <Box sx={headerBoxStyling}>
                {/* SVG: */}
                <AIBrainIcon sx={{ fontSize: "2.5rem" }} />
                {/* Title: */}
                <Typography variant="h6">
                  {language === "EN"
                    ? "AI Solutions Engineering"
                    : "هندسة حلول الذكاء الاصطناعي"}
                </Typography>
              </Box>
              {/* Description Text: */}
              <Typography variant="body2" sx={descriptionStyling}>
                {language === "EN"
                  ? "We design the complete system around the model: data pipelines, Arabic-aware retrieval, multi-model routing, prompt engineering, and evaluation benchmarks."
                  : "نحوّل متطلبات المنتج إلى تطبيقات ويب، ومنصات SaaS، وأنظمة خلفية وتطبيقات هاتف، مع كود نظيف وقابل للصيانة والنمو المستقبلي."}
              </Typography>
              {/* List: */}
              <List component="ul" sx={listStyling}>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "Arabic-aware RAG systems and semantic search"
                      : "أنظمة RAG العربية ومساعدات البحث الذكية"}
                  </Typography>
                </ListItem>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "Intelligent model routing to optimize cost and latency"
                      : "توجيه النماذج الذكي (Model Routing) لخفض التكلفة"}
                  </Typography>
                </ListItem>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "Local and private LLM hosting (Ollama / vLLM"
                      : "نشر النماذج محليًا أو سحابيًا (Ollama / vLLM)"}
                  </Typography>
                </ListItem>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "Continuous evaluation benchmarks and production monitorin"
                      : "أطر التقييم المعياري ورصد الأداء في الإنتاج"}
                  </Typography>
                </ListItem>
              </List>
            </Paper>
          </Box>
          {/* Product & Software Engineering Card: */}
          <Box>
            <Paper
              elevation={8}
              sx={{
                ...paperStyling,
                animation:
                  "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.33s forwards",
              }}
            >
              <Box sx={headerBoxStyling}>
                {/* SVG: */}
                <CloudIcon sx={{ fontSize: "2.5rem" }} />
                {/* Title: */}
                <Typography variant="h6">
                  {language === "EN"
                    ? "Product & Software Engineering"
                    : "هندسة المنتجات والبرمجيات"}
                </Typography>
              </Box>
              {/* Description Text: */}
              <Typography variant="body2" sx={descriptionStyling}>
                {language === "EN"
                  ? "We translate product requirements into responsive web apps, SaaS platforms, backend architectures, and mobile apps built to scale with maintainable code."
                  : "نصمم النظام المحيط بالنموذج، بما يشمل: معالجة البيانات، والاسترجاع المعزز بالتوليد (RAG) العربي، وتوجيه النماذج، والتقييم لضمان الدقة."}
              </Typography>
              {/* List: */}
              <List component="ul" sx={listStyling}>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "Cloud and on-premise SaaS platforms and applications"
                      : "أنظمة RAG العربية ومساعدات البحث الذكية"}
                  </Typography>
                </ListItem>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "Robust backend APIs and distributed microservices"
                      : "توجيه النماذج الذكي (Model Routing) لخفض التكلفة"}
                  </Typography>
                </ListItem>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "Responsive, bilingual (RTL/LTR) interfaces"
                      : "نشر النماذج محليًا أو سحابيًا (Ollama / vLLM)"}
                  </Typography>
                </ListItem>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "Complete code handover with CI/CD and technical docs"
                      : "أطر التقييم المعياري ورصد الأداء في الإنتاج"}
                  </Typography>
                </ListItem>
              </List>
            </Paper>
          </Box>
          {/* Business Systems & Automation Card: */}
          <Box>
            <Paper
              elevation={8}
              sx={{
                ...paperStyling,
                animation:
                  "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.41s forwards",
              }}
            >
              <Box sx={headerBoxStyling}>
                {/* SVG: */}
                <BusinessAutomationIcon sx={{ fontSize: "2.5rem" }} />
                {/* Title: */}
                <Typography variant="h6">
                  {language === "EN"
                    ? "Business Systems & Automation"
                    : "أنظمة الأعمال والأتمتة"}
                </Typography>
              </Box>
              {/* Description Text: */}
              <Typography variant="body2" sx={descriptionStyling}>
                {language === "EN"
                  ? "We design the complete system around the model: data pipelines, Arabic-aware retrieval, multi-model routing, prompt engineering, and evaluation benchmarks."
                  : "نبني أدوات داخلية وتكاملات وأتمتة تربط العمليات والبيانات، وتقلل التكرار اليدوي، وتحسن الرؤية والتحكم في سير العمل."}
              </Typography>
              {/* List: */}

              <List component="ul" sx={listStyling}>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "Operational workflow and task automation"
                      : "أتمتة العمليات وسير العمل التشغيلي"}
                  </Typography>
                </ListItem>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "Custom internal tools and operations portals"
                      : "تطبيقات ولوحات تشغيل داخلية مخصصة"}
                  </Typography>
                </ListItem>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "Secure ERP, accounting, and CRM integrations"
                      : "تكامل ERP والمحاسبة والخدمات الخارجية"}
                  </Typography>
                </ListItem>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "Document parsing and routine query automation"
                      : "أتمتة المستندات والدعم والعمليات المتكررة"}
                  </Typography>
                </ListItem>
              </List>
            </Paper>
          </Box>
          {/* Technical Consulting & Discovery Card: */}
          <Box>
            <Paper
              elevation={8}
              sx={{
                ...paperStyling,
                animation:
                  "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.49s forwards",
              }}
            >
              <Box sx={headerBoxStyling}>
                {/* SVG: */}
                <ConsultantIcon sx={{ fontSize: "2.5rem" }} />
                {/* Title: */}
                <Typography variant="h6">
                  {language === "EN"
                    ? "Technical Consulting & Discovery"
                    : "الاستشارات التقنية واكتشاف المنتج"}
                </Typography>
              </Box>

              {/* Description Text: */}
              <Typography variant="body2" sx={descriptionStyling}>
                {language === "EN"
                  ? "We translate product requirements into responsive web apps, SaaS platforms, backend architectures, and mobile apps built to scale with maintainable code."
                  : "نساعدك على تحويل الهدف أو التحدي إلى نطاق واضح: نراجع الجدوى، ونحدد ما ينبغي بناؤه، ونقيّم موضع الذكاء الاصطناعي، ونصمم المعمارية وخارطة التنفيذ قبل استثمار ميزانية تطوير كاملة."}
              </Typography>
              {/* List: */}
              <List component="ul" sx={listStyling}>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "Requirements clarification and technical feasibility"
                      : "توضيح المتطلبات ودراسة الجدوى التقنية"}
                  </Typography>
                </ListItem>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "Architecture design and technology selection"
                      : "تصميم المعمارية واختيار التقنيات المناسبة"}
                  </Typography>
                </ListItem>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "MVP scoping and engineering risk mitigation"
                      : "تحديد نطاق MVP وإدارة المخاطر البرمجية"}
                  </Typography>
                </ListItem>
                <ListItem sx={listItemStyling}>
                  <CheckIcon sx={checkIconStyling} />
                  <Typography variant="body2">
                    {language === "EN"
                      ? "System audits, performance reviews, and scaling roadmaps"
                      : "مراجعة نظام قائم وخطة تطويره وموثوقيته"}
                  </Typography>
                </ListItem>
              </List>
            </Paper>
          </Box>
        </Box>
      </Box>
    </Stack>
  );
}
export default SolutionsPage;
