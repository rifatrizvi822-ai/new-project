import { useState, useEffect, useRef } from "react";
import {
  Box, Typography, Button, Container, Grid, Card, CardContent,
  Chip, Stack, Avatar, Divider, Tab, Tabs, LinearProgress,
  Accordion, AccordionSummary, AccordionDetails, IconButton,
} from "@mui/material";
import { createTheme, ThemeProvider, alpha } from "@mui/material/styles";
import EastIcon from "@mui/icons-material/East";
import SearchIcon from "@mui/icons-material/Search";
import CampaignIcon from "@mui/icons-material/Campaign";
import BarChartIcon from "@mui/icons-material/BarChart";
import ShareIcon from "@mui/icons-material/Share";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import BoltIcon from "@mui/icons-material/Bolt";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import StarIcon from "@mui/icons-material/Star";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import SpeedIcon from "@mui/icons-material/Speed";
import PsychologyIcon from "@mui/icons-material/Psychology";
import TimelineIcon from "@mui/icons-material/Timeline";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import GroupsIcon from "@mui/icons-material/Groups";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";

// ── Theme ─────────────────────────────────────────────────────────
const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#FF6B35" },
    secondary: { main: "#00D4FF" },
    background: { default: "#050810", paper: "#0D1117" },
    text: { primary: "#F0F4FF", secondary: "#8892A4" },
  },
  typography: {
    fontFamily: "'Syne', sans-serif",
    body1: { fontFamily: "'DM Sans', sans-serif" },
    body2: { fontFamily: "'DM Sans', sans-serif" },
    caption: { fontFamily: "'DM Sans', sans-serif" },
    button: { fontFamily: "'Syne', sans-serif", fontWeight: 600 },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 2, textTransform: "none", letterSpacing: "0.02em" } } },
    MuiCard: { styleOverrides: { root: { borderRadius: 3, backgroundImage: "none" } } },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: "none", fontFamily: "'Syne', sans-serif",
          fontWeight: 600, fontSize: "0.875rem", minHeight: 48,
        },
      },
    },
    MuiLinearProgress: { styleOverrides: { root: { borderRadius: 4, height: 5 } } },
  },
});

// ── Glow Orb ──────────────────────────────────────────────────────
const GlowOrb = ({ color, size, top, left, right, bottom, blur, opacity = 0.5 }) => (
  <Box sx={{
    position: "absolute", width: size, height: size, borderRadius: "50%",
    background: color, filter: `blur(${blur || size * 2}px)`,
    top, left, right, bottom, pointerEvents: "none", zIndex: 0, opacity,
  }} />
);

// ── Animated counter ─────────────────────────────────────────────
const AnimCounter = ({ target, suffix = "" }) => {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        let t0 = null;
        const tick = (ts) => {
          if (!t0) t0 = ts;
          const p = Math.min((ts - t0) / 1600, 1);
          setVal(Math.floor(p * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{val}{suffix}</span>;
};

// ── Scroll-reveal wrapper ────────────────────────────────────────
const Reveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <Box ref={ref} sx={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
    }}>
      {children}
    </Box>
  );
};

// ── Data ──────────────────────────────────────────────────────────
const services = [
  {
    id: "seo",
    icon: <SearchIcon sx={{ fontSize: 28 }} />,
    label: "SEO Strategy",
    tagline: "Rank. Convert. Dominate.",
    color: "#FF6B35",
    badge: "Most Popular",
    badgeColor: "#FF6B35",
    description:
      "We engineer search dominance through technical excellence, authoritative content, and precision link acquisition. Not vanity rankings — revenue-driving positions that compound over time.",
    outcomes: [
      "Average 3.4× organic traffic increase in 6 months",
      "Technical audits covering 200+ ranking factors",
      "Competitor gap analysis & keyword opportunity mapping",
      "Monthly reporting with full rank-tracking transparency",
    ],
    metrics: [
      { label: "Organic Traffic Growth", val: 94 },
      { label: "Keyword Ranking Rate", val: 89 },
      { label: "Client Satisfaction", val: 98 },
    ],
    caseStudy: { brand: "NovaTech SaaS", result: "+340% organic leads in 5 months", avatar: "N" },
    faqs: [
      { q: "How soon can I expect results?", a: "Most clients see measurable movement in 60–90 days. Significant revenue impact typically arrives between months 4–6 as domain authority compounds." },
      { q: "Do you work on technical SEO too?", a: "Absolutely. Core Web Vitals, crawlability, site architecture, schema markup — our technical team covers the full stack." },
    ],
    tags: ["Technical SEO", "Link Building", "Content SEO", "Local SEO", "E-commerce SEO"],
  },
  {
    id: "paid",
    icon: <CampaignIcon sx={{ fontSize: 28 }} />,
    label: "Paid Campaigns",
    tagline: "Every rupee. Maximum return.",
    color: "#00D4FF",
    badge: "High ROI",
    badgeColor: "#00D4FF",
    description:
      "From Google Search to Meta Reels, we design, launch, and continuously optimise performance campaigns that turn cold audiences into loyal buyers — at scale and speed.",
    outcomes: [
      "Average 9.2× ROAS across all managed accounts",
      "Full-funnel strategy from awareness to retention",
      "Weekly bid optimisation and creative testing cycles",
      "Dedicated media buyer with 24/7 monitoring",
    ],
    metrics: [
      { label: "ROAS Improvement", val: 92 },
      { label: "CPA Reduction", val: 87 },
      { label: "Ad Quality Score", val: 96 },
    ],
    caseStudy: { brand: "Bloom E-commerce", result: "9.8× ROAS on ₹50L monthly budget", avatar: "B" },
    faqs: [
      { q: "Which ad platforms do you manage?", a: "Google Ads (Search, Shopping, Display, YouTube), Meta (Facebook & Instagram), LinkedIn, Twitter/X, Snapchat, and programmatic DSPs." },
      { q: "What's the minimum ad budget you work with?", a: "We typically onboard brands with a minimum ₹2L/month ad spend to ensure meaningful data velocity and optimisation cycles." },
    ],
    tags: ["Google Ads", "Meta Ads", "LinkedIn Ads", "YouTube Ads", "Programmatic"],
  },
  {
    id: "social",
    icon: <ShareIcon sx={{ fontSize: 28 }} />,
    label: "Social Growth",
    tagline: "Build tribes, not audiences.",
    color: "#A855F7",
    badge: "Viral Potential",
    badgeColor: "#A855F7",
    description:
      "We transform your social channels from broadcast megaphones into living communities — where your audience advocates, shares, and sells for you around the clock.",
    outcomes: [
      "Average 220% follower growth in the first quarter",
      "Platform-native content strategy per channel",
      "Community management and brand voice development",
      "Influencer identification and campaign management",
    ],
    metrics: [
      { label: "Follower Growth Rate", val: 91 },
      { label: "Engagement Rate Lift", val: 88 },
      { label: "Content Reach", val: 95 },
    ],
    caseStudy: { brand: "Finrise D2C", result: "0 → 180K followers in 4 months", avatar: "F" },
    faqs: [
      { q: "How many posts per week do you create?", a: "It depends on the platform mix — typically 4–7 posts/week per platform, including Reels/Shorts, carousels, and Stories." },
      { q: "Do you handle influencer partnerships?", a: "Yes. We source, vet, negotiate, and manage micro to macro influencer campaigns end-to-end." },
    ],
    tags: ["Instagram", "LinkedIn", "YouTube Shorts", "Influencer", "Community"],
  },
  {
    id: "analytics",
    icon: <BarChartIcon sx={{ fontSize: 28 }} />,
    label: "Analytics & CRO",
    tagline: "Data that earns its keep.",
    color: "#22C55E",
    badge: "Data-Driven",
    badgeColor: "#22C55E",
    description:
      "We translate your raw data into growth levers — building custom dashboards, running conversion experiments, and surfacing insights that make every marketing decision smarter.",
    outcomes: [
      "Average 2.8× conversion rate improvement",
      "Custom GA4, Mixpanel & Looker Studio dashboards",
      "Continuous A/B and multivariate testing roadmap",
      "Funnel analysis and drop-off identification",
    ],
    metrics: [
      { label: "Conversion Rate Improvement", val: 93 },
      { label: "Data Accuracy", val: 99 },
      { label: "Insight-to-Action Speed", val: 90 },
    ],
    caseStudy: { brand: "PaySwift Fintech", result: "+2.4× CVR lift in 8 weeks", avatar: "P" },
    faqs: [
      { q: "What tools do you use for analytics?", a: "GA4, Mixpanel, Hotjar, Microsoft Clarity, Looker Studio, and custom BigQuery pipelines for enterprise clients." },
      { q: "Can you audit our existing analytics setup?", a: "Yes — a full attribution and tracking audit is our standard onboarding step to ensure data quality before any recommendations." },
    ],
    tags: ["GA4", "Mixpanel", "A/B Testing", "Heatmaps", "Attribution"],
  },
  {
    id: "content",
    icon: <AutoAwesomeIcon sx={{ fontSize: 28 }} />,
    label: "Content Engine",
    tagline: "Publish once. Rank forever.",
    color: "#EAB308",
    badge: "Authority Builder",
    badgeColor: "#EAB308",
    description:
      "We build content systems — not just articles. From strategy and ideation through production and distribution, our engine turns your expertise into an always-on lead-generation asset.",
    outcomes: [
      "Full editorial calendar with 90-day content pipeline",
      "SEO-optimised long-form, video scripts & infographics",
      "Content repurposing across 6+ formats and platforms",
      "Topical authority clusters that dominate your niche",
    ],
    metrics: [
      { label: "Content Ranking Rate", val: 87 },
      { label: "Organic Lead Attribution", val: 82 },
      { label: "Production Consistency", val: 97 },
    ],
    caseStudy: { brand: "GrowthStack B2B", result: "420K monthly organic visits in 6 months", avatar: "G" },
    faqs: [
      { q: "Do you provide writers or use our team?", a: "We have an in-house team of 12 specialist writers across verticals. We can also work with your team using our frameworks." },
      { q: "How do you measure content ROI?", a: "We track assisted conversions, keyword ranking improvements, and pipeline attribution using UTM parameters and CRM integration." },
    ],
    tags: ["Blog Strategy", "Video Scripts", "Infographics", "Email Content", "Pillar Pages"],
  },
  {
    id: "growth",
    icon: <TrendingUpIcon sx={{ fontSize: 28 }} />,
    label: "Growth Hacking",
    tagline: "Unconventional. Unstoppable.",
    color: "#EC4899",
    badge: "Experimental",
    badgeColor: "#EC4899",
    description:
      "We run rapid, data-backed experiments across channels and tactics to uncover your brand's hidden growth levers — moving fast, failing cheap, and doubling down on what works.",
    outcomes: [
      "Weekly experiment sprints with clear hypotheses",
      "Referral loops, viral mechanics & product-led growth",
      "Cross-channel attribution and CAC optimisation",
      "Proprietary Growth Score™ benchmarking report",
    ],
    metrics: [
      { label: "Experiment Velocity", val: 95 },
      { label: "CAC Reduction", val: 85 },
      { label: "LTV Improvement", val: 89 },
    ],
    caseStudy: { brand: "Sprout D2C", result: "0 → ₹2Cr MRR in 90 days", avatar: "S" },
    faqs: [
      { q: "How is growth hacking different from regular marketing?", a: "It's about velocity and experimentation — we run 10+ experiments per month, measure ruthlessly, and reinvest only in what drives compounding returns." },
      { q: "Is this suitable for early-stage startups?", a: "Yes. Growth hacking is especially powerful for brands that need to move fast with limited budget and find scalable channels before committing to them." },
    ],
    tags: ["Viral Loops", "Referral Programs", "PLG", "CAC/LTV", "Rapid Testing"],
  },
];

const processSteps = [
  { num: "01", title: "Discovery & Audit", desc: "We go deep on your brand, market, competitors, and current performance to uncover your biggest growth opportunities.", icon: <PsychologyIcon sx={{ fontSize: 22 }} />, color: "#FF6B35" },
  { num: "02", title: "Strategy Blueprint", desc: "A customised, multi-channel growth strategy with clear KPIs, timelines, and channel allocation — built for your specific goals.", icon: <LightbulbIcon sx={{ fontSize: 22 }} />, color: "#00D4FF" },
  { num: "03", title: "Launch & Execute", desc: "Our team executes across every channel simultaneously, with weekly sprints and rapid creative iteration.", icon: <RocketLaunchIcon sx={{ fontSize: 22 }} />, color: "#A855F7" },
  { num: "04", title: "Measure & Optimise", desc: "Real-time dashboards, weekly reviews, and data-driven pivots to compound performance month over month.", icon: <TimelineIcon sx={{ fontSize: 22 }} />, color: "#22C55E" },
];

const packages = [
  {
    name: "Ignite", price: "₹49,999", period: "/month",
    desc: "For brands ready to build a solid digital foundation.",
    color: "#00D4FF", popular: false,
    includes: ["2 Services of your choice", "Monthly strategy call", "Bi-weekly reporting", "Dedicated account manager", "Basic analytics dashboard"],
    excludes: ["Growth hacking experiments", "Custom dashboard build", "Priority support"],
  },
  {
    name: "Accelerate", price: "₹1,49,999", period: "/month",
    desc: "For ambitious brands that want to outgrow their category.",
    color: "#FF6B35", popular: true,
    includes: ["4 Services included", "Weekly strategy calls", "Real-time reporting dashboard", "Dedicated growth team (3 specialists)", "A/B testing roadmap", "Growth hacking sprints", "Priority 4hr support SLA"],
    excludes: ["Full custom tech stack"],
  },
  {
    name: "Dominate", price: "Custom", period: "pricing",
    desc: "Enterprise-grade growth infrastructure, built for scale.",
    color: "#A855F7", popular: false,
    includes: ["All 6 services", "Embedded growth team", "Custom analytics build", "Executive reporting", "Dedicated Slack channel", "24/7 campaign monitoring", "Quarterly brand audits", "Custom integrations"],
    excludes: [],
  },
];

// ── Service Detail Panel ─────────────────────────────────────────
const ServicePanel = ({ service }) => {
  const [expanded, setExpanded] = useState(false);
  return (
    <Box>
      {/* Outcome bullets */}
      <Box sx={{ mb: 3 }}>
        {service.outcomes.map((o, i) => (
          <Box key={i} sx={{ display: "flex", gap: 1.5, mb: 1.5, alignItems: "flex-start" }}>
            <CheckCircleIcon sx={{ color: service.color, fontSize: 18, mt: 0.2, flexShrink: 0 }} />
            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, fontSize: "0.88rem" }}>{o}</Typography>
          </Box>
        ))}
      </Box>

      {/* Skill bars */}
      <Box sx={{ mb: 3 }}>
        {service.metrics.map((m, i) => (
          <Box key={i} sx={{ mb: 2 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.8 }}>
              <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 600, fontSize: "0.78rem" }}>{m.label}</Typography>
              <Typography variant="caption" sx={{ color: service.color, fontWeight: 700, fontSize: "0.78rem" }}>{m.val}%</Typography>
            </Box>
            <LinearProgress variant="determinate" value={m.val} sx={{
              bgcolor: alpha(service.color, 0.1),
              "& .MuiLinearProgress-bar": {
                background: `linear-gradient(90deg, ${alpha(service.color, 0.6)}, ${service.color})`,
                transition: "transform 1.4s cubic-bezier(0.4, 0, 0.2, 1) !important",
              },
            }} />
          </Box>
        ))}
      </Box>

      {/* Case study chip */}
      <Box sx={{
        display: "flex", alignItems: "center", gap: 2, p: 2, borderRadius: 2, mb: 3,
        bgcolor: alpha(service.color, 0.07), border: `1px solid ${alpha(service.color, 0.2)}`,
      }}>
        <Avatar sx={{ width: 36, height: 36, bgcolor: alpha(service.color, 0.2), color: service.color, fontWeight: 800, fontSize: "0.9rem" }}>
          {service.caseStudy.avatar}
        </Avatar>
        <Box>
          <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.7rem", display: "block" }}>Case Study — {service.caseStudy.brand}</Typography>
          <Typography variant="body2" sx={{ fontWeight: 700, color: service.color, fontSize: "0.85rem" }}>{service.caseStudy.result}</Typography>
        </Box>
        <ArrowForwardIcon sx={{ color: service.color, fontSize: 16, ml: "auto" }} />
      </Box>

      {/* Tags */}
      <Stack direction="row" flexWrap="wrap" gap={0.8} sx={{ mb: 3 }} useFlexGap>
        {service.tags.map((t, i) => (
          <Chip key={i} label={t} size="small" sx={{
            bgcolor: alpha(service.color, 0.08), color: alpha("#F0F4FF", 0.7),
            border: `1px solid ${alpha(service.color, 0.18)}`, fontSize: "0.72rem",
            "&:hover": { bgcolor: alpha(service.color, 0.16), color: "white" }, transition: "all 0.2s",
          }} />
        ))}
      </Stack>

      {/* FAQs */}
      {service.faqs.map((faq, i) => (
        <Accordion key={i} disableGutters elevation={0} sx={{
          bgcolor: alpha("#ffffff", 0.02), border: `1px solid ${alpha("#ffffff", 0.07)}`,
          borderRadius: "8px !important", mb: 1, "&:before": { display: "none" },
          "&.Mui-expanded": { borderColor: alpha(service.color, 0.25) },
        }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: service.color, fontSize: 18 }} />} sx={{ px: 2, py: 0.5, minHeight: 48 }}>
            <Typography variant="body2" sx={{ fontWeight: 700, fontSize: "0.85rem" }}>{faq.q}</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ px: 2, pt: 0, pb: 2 }}>
            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.8, fontSize: "0.83rem" }}>{faq.a}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

// ── Main Component ────────────────────────────────────────────────
export default function DiclевServices() {
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredPkg, setHoveredPkg] = useState(1);

  return (
    <ThemeProvider theme={theme}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />

      <Box sx={{
        bgcolor: "background.default", minHeight: "100vh", overflow: "hidden",
        backgroundImage: `linear-gradient(${alpha("#fff", 0.02)} 1px, transparent 1px), linear-gradient(90deg, ${alpha("#fff", 0.02)} 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }}>

        {/* ══════════════════════════════════════════
            SECTION 1 — HERO
        ══════════════════════════════════════════ */}
        <Box sx={{ position: "relative", pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 }, overflow: "hidden" }}>
          <GlowOrb color="#FF6B35" size={500} top="-150px" left="-120px" blur={240} opacity={0.18} />
          <GlowOrb color="#A855F7" size={350} top="50px" right="-80px" blur={200} opacity={0.14} />

          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
            <Box sx={{ maxWidth: 760, mx: "auto", textAlign: "center" }}>
              <Reveal>
                <Chip label="⚡ Full-Spectrum Digital Services" size="small" sx={{
                  mb: 3, bgcolor: alpha("#FF6B35", 0.12), color: "#FF6B35",
                  border: `1px solid ${alpha("#FF6B35", 0.3)}`, fontFamily: "'DM Sans'", fontWeight: 600,
                }} />
              </Reveal>
              <Reveal delay={80}>
                <Typography variant="h1" sx={{
                  fontSize: { xs: "2.6rem", md: "4.8rem", lg: "5.5rem" },
                  lineHeight: 1.0, letterSpacing: "-0.04em", mb: 3,
                }}>
                  Six weapons.
                  <Box component="span" sx={{
                    display: "block",
                    background: "linear-gradient(90deg, #FF6B35, #FF3366, #A855F7)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  }}>
                    One mission.
                  </Box>
                </Typography>
              </Reveal>
              <Reveal delay={160}>
                <Typography variant="body1" sx={{
                  color: "text.secondary", fontSize: { xs: "1rem", md: "1.15rem" },
                  lineHeight: 1.85, mb: 5, maxWidth: 580, mx: "auto",
                }}>
                  Every service we offer is engineered around one outcome — compounding, measurable, revenue-driving growth for your brand.
                </Typography>
              </Reveal>
              <Reveal delay={240}>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
                  <Button variant="contained" size="large" endIcon={<EastIcon />} sx={{
                    background: "linear-gradient(135deg, #FF6B35, #FF3366)", px: 4, py: 1.8, fontSize: "1rem",
                    boxShadow: "0 8px 28px rgba(255,107,53,0.4)",
                    "&:hover": { boxShadow: "0 14px 40px rgba(255,107,53,0.6)", transform: "translateY(-2px)" },
                    transition: "all 0.3s",
                  }}>
                    Get a Free Audit
                  </Button>
                  <Button variant="outlined" size="large" sx={{
                    borderColor: alpha("#fff", 0.18), color: "text.primary", px: 4, py: 1.8,
                    "&:hover": { borderColor: alpha("#fff", 0.4), bgcolor: alpha("#fff", 0.04) },
                  }}>
                    View Pricing
                  </Button>
                </Stack>
              </Reveal>
            </Box>

            {/* Stat strip */}
            <Reveal delay={320}>
              <Box sx={{
                display: "flex", flexWrap: "wrap", justifyContent: "center", gap: { xs: 3, md: 6 },
                mt: 8, pt: 6, borderTop: `1px solid ${alpha("#fff", 0.07)}`,
              }}>
                {[
                  { val: 500, suf: "+", label: "Brands Scaled", color: "#FF6B35" },
                  { val: 12, suf: "x", label: "Average ROAS", color: "#00D4FF" },
                  { val: 98, suf: "%", label: "Client Retention", color: "#22C55E" },
                  { val: 50, suf: "M+", label: "Ad Spend Managed", color: "#A855F7" },
                ].map((s, i) => (
                  <Box key={i} sx={{ textAlign: "center" }}>
                    <Typography variant="h3" sx={{
                      fontSize: { xs: "2rem", md: "2.8rem" }, letterSpacing: "-0.04em",
                      background: `linear-gradient(135deg, ${s.color}, ${alpha(s.color, 0.6)})`,
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    }}>
                      <AnimCounter target={s.val} suffix={s.suf} />
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.82rem" }}>{s.label}</Typography>
                  </Box>
                ))}
              </Box>
            </Reveal>
          </Container>
        </Box>

        {/* ══════════════════════════════════════════
            SECTION 2 — SERVICE GRID (cards)
        ══════════════════════════════════════════ */}
        <Box sx={{ py: { xs: 8, md: 12 }, position: "relative" }}>
          <GlowOrb color="#00D4FF" size={300} top="20%" left="-80px" blur={180} opacity={0.1} />
          <Container maxWidth="lg">
            <Reveal>
              <Box sx={{ mb: 7, maxWidth: 560 }}>
                <Chip label="What We Do" size="small" sx={{
                  mb: 2, bgcolor: alpha("#00D4FF", 0.1), color: "#00D4FF",
                  border: `1px solid ${alpha("#00D4FF", 0.25)}`,
                }} />
                <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "3rem" }, letterSpacing: "-0.03em", mb: 2 }}>
                  Every channel.<br />Every touchpoint.
                </Typography>
                <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.8 }}>
                  Six specialist services, orchestrated into one cohesive growth strategy tailored around your brand.
                </Typography>
              </Box>
            </Reveal>

            <Grid container spacing={2.5}>
              {services.map((svc, i) => (
                <Grid item xs={12} sm={6} lg={4} key={svc.id}>
                  <Reveal delay={i * 60}>
                    <Card sx={{
                      bgcolor: alpha("#fff", 0.025),
                      border: `1px solid ${alpha("#fff", 0.07)}`,
                      height: "100%", cursor: "pointer", position: "relative", overflow: "hidden",
                      transition: "all 0.38s ease",
                      "&:hover": {
                        bgcolor: alpha(svc.color, 0.06),
                        borderColor: alpha(svc.color, 0.3),
                        transform: "translateY(-6px)",
                        boxShadow: `0 24px 60px ${alpha(svc.color, 0.14)}`,
                        "& .svc-arrow": { opacity: 1, transform: "translateX(0)" },
                        "& .svc-glow": { opacity: 1 },
                      },
                    }}>
                      {/* Background glow */}
                      <Box className="svc-glow" sx={{
                        position: "absolute", top: -40, right: -40,
                        width: 120, height: 120, borderRadius: "50%",
                        background: svc.color, filter: "blur(50px)",
                        opacity: 0, transition: "opacity 0.4s", pointerEvents: "none",
                      }} />

                      <CardContent sx={{ p: 3.5, height: "100%", display: "flex", flexDirection: "column" }}>
                        {/* Badge */}
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2.5 }}>
                          <Box sx={{
                            width: 56, height: 56, borderRadius: 2,
                            bgcolor: alpha(svc.color, 0.12),
                            display: "flex", alignItems: "center", justifyContent: "center", color: svc.color,
                          }}>
                            {svc.icon}
                          </Box>
                          <Chip label={svc.badge} size="small" sx={{
                            bgcolor: alpha(svc.badgeColor, 0.13), color: svc.badgeColor,
                            border: `1px solid ${alpha(svc.badgeColor, 0.28)}`,
                            fontWeight: 700, fontSize: "0.68rem", height: 22,
                          }} />
                        </Box>

                        <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5, fontSize: "1.05rem", letterSpacing: "-0.01em" }}>
                          {svc.label}
                        </Typography>
                        <Typography variant="caption" sx={{ color: svc.color, fontWeight: 700, fontSize: "0.75rem", mb: 1.5, display: "block", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                          {svc.tagline}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.8, fontSize: "0.85rem", flex: 1 }}>
                          {svc.description}
                        </Typography>

                        {/* Tags preview */}
                        <Stack direction="row" flexWrap="wrap" gap={0.7} sx={{ mt: 2.5, mb: 2 }} useFlexGap>
                          {svc.tags.slice(0, 3).map((t, j) => (
                            <Chip key={j} label={t} size="small" sx={{
                              bgcolor: alpha(svc.color, 0.08), color: alpha("#F0F4FF", 0.6),
                              border: `1px solid ${alpha(svc.color, 0.15)}`, fontSize: "0.68rem", height: 20,
                            }} />
                          ))}
                          {svc.tags.length > 3 && (
                            <Chip label={`+${svc.tags.length - 3}`} size="small" sx={{
                              bgcolor: alpha("#fff", 0.05), color: "text.secondary", fontSize: "0.68rem", height: 20,
                            }} />
                          )}
                        </Stack>

                        <Box className="svc-arrow" sx={{
                          display: "flex", alignItems: "center", gap: 0.8,
                          color: svc.color, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.82rem",
                          opacity: 0.5, transform: "translateX(-4px)",
                          transition: "all 0.3s ease",
                        }}>
                          Explore service <ArrowForwardIcon sx={{ fontSize: 15 }} />
                        </Box>
                      </CardContent>
                    </Card>
                  </Reveal>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* ══════════════════════════════════════════
            SECTION 3 — SERVICE DEEP DIVE (Tabs)
        ══════════════════════════════════════════ */}
        <Box sx={{
          py: { xs: 8, md: 12 },
          bgcolor: alpha("#0D1117", 0.5),
          borderTop: `1px solid ${alpha("#fff", 0.06)}`,
          borderBottom: `1px solid ${alpha("#fff", 0.06)}`,
          position: "relative",
        }}>
          <GlowOrb color="#A855F7" size={280} bottom="0" right="-60px" blur={180} opacity={0.1} />
          <Container maxWidth="lg">
            <Reveal>
              <Box sx={{ textAlign: "center", mb: 6 }}>
                <Chip label="Deep Dive" size="small" sx={{
                  mb: 2, bgcolor: alpha("#A855F7", 0.1), color: "#A855F7",
                  border: `1px solid ${alpha("#A855F7", 0.25)}`,
                }} />
                <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "3rem" }, letterSpacing: "-0.03em" }}>
                  See exactly what you get.
                </Typography>
              </Box>
            </Reveal>

            {/* Tab bar */}
            <Box sx={{
              mb: 5, bgcolor: alpha("#fff", 0.025),
              border: `1px solid ${alpha("#fff", 0.08)}`,
              borderRadius: 2.5, p: 0.5, overflowX: "auto",
            }}>
              <Tabs
                value={activeTab}
                onChange={(_, v) => setActiveTab(v)}
                variant="scrollable"
                scrollButtons="auto"
                TabIndicatorProps={{ style: { display: "none" } }}
                sx={{ minHeight: 48 }}
              >
                {services.map((s, i) => (
                  <Tab
                    key={s.id}
                    label={
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                        <Box sx={{
                          color: activeTab === i ? s.color : "inherit",
                          display: "flex", fontSize: 16,
                          transition: "color 0.2s",
                        }}>
                          {s.icon}
                        </Box>
                        <span>{s.label}</span>
                      </Box>
                    }
                    sx={{
                      color: activeTab === i ? "white" : "text.secondary",
                      bgcolor: activeTab === i ? alpha(services[activeTab]?.color || "#FF6B35", 0.12) : "transparent",
                      border: activeTab === i ? `1px solid ${alpha(services[activeTab]?.color || "#FF6B35", 0.3)}` : "1px solid transparent",
                      borderRadius: 2, mx: 0.3, px: 2,
                      transition: "all 0.25s",
                      "&:hover": { color: "white", bgcolor: alpha("#ffffff", 0.05) },
                    }}
                  />
                ))}
              </Tabs>
            </Box>

            {/* Tab content */}
            {services.map((svc, i) => (
              activeTab === i && (
                <Grid container spacing={5} key={svc.id} alignItems="flex-start">
                  <Grid item xs={12} md={5}>
                    <Box sx={{
                      position: "sticky", top: 100,
                      p: { xs: 3, md: 4 }, borderRadius: 3,
                      bgcolor: alpha(svc.color, 0.05),
                      border: `1px solid ${alpha(svc.color, 0.2)}`,
                      boxShadow: `0 0 80px ${alpha(svc.color, 0.07)}`,
                    }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
                        <Box sx={{
                          width: 56, height: 56, borderRadius: 2,
                          bgcolor: alpha(svc.color, 0.15), display: "flex",
                          alignItems: "center", justifyContent: "center", color: svc.color,
                        }}>
                          {svc.icon}
                        </Box>
                        <Box>
                          <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: "-0.02em" }}>{svc.label}</Typography>
                          <Typography variant="caption" sx={{ color: svc.color, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", fontSize: "0.7rem" }}>
                            {svc.tagline}
                          </Typography>
                        </Box>
                      </Box>
                      <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.85, mb: 3, fontSize: "0.92rem" }}>
                        {svc.description}
                      </Typography>
                      <Button
                        fullWidth variant="contained" endIcon={<EastIcon />}
                        sx={{
                          background: `linear-gradient(135deg, ${svc.color}, ${alpha(svc.color, 0.7)})`,
                          py: 1.5, fontSize: "0.9rem",
                          boxShadow: `0 6px 24px ${alpha(svc.color, 0.35)}`,
                          "&:hover": { boxShadow: `0 10px 32px ${alpha(svc.color, 0.55)}`, transform: "translateY(-2px)" },
                          transition: "all 0.3s",
                        }}
                      >
                        Get Started with {svc.label}
                      </Button>
                      <Button fullWidth variant="text" sx={{ mt: 1, color: "text.secondary", "&:hover": { color: "white" } }}>
                        See {svc.label} Case Study
                      </Button>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={7}>
                    <ServicePanel service={svc} />
                  </Grid>
                </Grid>
              )
            ))}
          </Container>
        </Box>

        {/* ══════════════════════════════════════════
            SECTION 4 — PROCESS
        ══════════════════════════════════════════ */}
        <Box sx={{ py: { xs: 8, md: 12 }, position: "relative" }}>
          <GlowOrb color="#FF6B35" size={280} top="50%" left="-80px" blur={180} opacity={0.1} />
          <Container maxWidth="lg">
            <Reveal>
              <Box sx={{ textAlign: "center", mb: 8 }}>
                <Chip label="How We Work" size="small" sx={{
                  mb: 2, bgcolor: alpha("#22C55E", 0.1), color: "#22C55E",
                  border: `1px solid ${alpha("#22C55E", 0.25)}`,
                }} />
                <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "3rem" }, letterSpacing: "-0.03em", mb: 2 }}>
                  From brief to breakthrough<br />in four steps.
                </Typography>
                <Typography variant="body1" sx={{ color: "text.secondary", maxWidth: 480, mx: "auto", lineHeight: 1.8 }}>
                  Our process is built for speed without sacrificing strategy — you'll see momentum in week one.
                </Typography>
              </Box>
            </Reveal>

            <Grid container spacing={3}>
              {processSteps.map((step, i) => (
                <Grid item xs={12} sm={6} lg={3} key={i}>
                  <Reveal delay={i * 80}>
                    <Box sx={{
                      position: "relative", height: "100%",
                      "&:not(:last-child)::after": {
                        content: '""',
                        display: { xs: "none", lg: "block" },
                        position: "absolute", top: 28, left: "100%",
                        width: "100%", height: 1,
                        background: `linear-gradient(90deg, ${alpha(step.color, 0.4)}, transparent)`,
                        zIndex: 0, pointerEvents: "none",
                      },
                    }}>
                      <Card sx={{
                        bgcolor: alpha("#fff", 0.025),
                        border: `1px solid ${alpha("#fff", 0.07)}`,
                        height: "100%", position: "relative", overflow: "hidden",
                        "&:hover": {
                          bgcolor: alpha(step.color, 0.06),
                          borderColor: alpha(step.color, 0.3),
                          transform: "translateY(-4px)",
                          boxShadow: `0 16px 48px ${alpha(step.color, 0.12)}`,
                        },
                        transition: "all 0.35s ease",
                      }}>
                        <Box sx={{
                          position: "absolute", top: -8, right: -8,
                          fontSize: "5rem", fontWeight: 800, color: alpha(step.color, 0.06),
                          fontFamily: "'Syne'", lineHeight: 1, userSelect: "none",
                        }}>
                          {step.num}
                        </Box>
                        <CardContent sx={{ p: 3.5 }}>
                          <Box sx={{
                            width: 48, height: 48, borderRadius: 2, mb: 2.5,
                            bgcolor: alpha(step.color, 0.12),
                            display: "flex", alignItems: "center", justifyContent: "center", color: step.color,
                          }}>
                            {step.icon}
                          </Box>
                          <Chip label={step.num} size="small" sx={{
                            mb: 1.5, bgcolor: alpha(step.color, 0.1), color: step.color,
                            border: `1px solid ${alpha(step.color, 0.25)}`,
                            fontWeight: 800, fontSize: "0.7rem", height: 20,
                          }} />
                          <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, fontSize: "1rem", letterSpacing: "-0.01em" }}>
                            {step.title}
                          </Typography>
                          <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.8, fontSize: "0.85rem" }}>
                            {step.desc}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Box>
                  </Reveal>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* ══════════════════════════════════════════
            SECTION 5 — PRICING PACKAGES
        ══════════════════════════════════════════ */}
        <Box sx={{
          py: { xs: 8, md: 12 }, position: "relative",
          bgcolor: alpha("#0D1117", 0.4),
          borderTop: `1px solid ${alpha("#fff", 0.06)}`,
        }}>
          <GlowOrb color="#FF6B35" size={300} top="-80px" right="-60px" blur={200} opacity={0.1} />
          <GlowOrb color="#A855F7" size={250} bottom="-60px" left="-60px" blur={180} opacity={0.1} />

          <Container maxWidth="lg">
            <Reveal>
              <Box sx={{ textAlign: "center", mb: 8 }}>
                <Chip label="Pricing" size="small" sx={{
                  mb: 2, bgcolor: alpha("#EAB308", 0.1), color: "#EAB308",
                  border: `1px solid ${alpha("#EAB308", 0.25)}`,
                }} />
                <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "3rem" }, letterSpacing: "-0.03em", mb: 2 }}>
                  Transparent pricing.<br />Zero surprises.
                </Typography>
                <Typography variant="body1" sx={{ color: "text.secondary", maxWidth: 480, mx: "auto", lineHeight: 1.8 }}>
                  Every plan includes a free onboarding audit and a dedicated account manager from day one.
                </Typography>
              </Box>
            </Reveal>

            <Grid container spacing={2.5} alignItems="stretch">
              {packages.map((pkg, i) => (
                <Grid item xs={12} md={4} key={i}>
                  <Reveal delay={i * 80}>
                    <Box
                      onMouseEnter={() => setHoveredPkg(i)}
                      sx={{
                        height: "100%", borderRadius: 3, position: "relative", overflow: "hidden",
                        border: hoveredPkg === i
                          ? `1px solid ${alpha(pkg.color, 0.45)}`
                          : `1px solid ${alpha("#fff", 0.08)}`,
                        bgcolor: hoveredPkg === i
                          ? alpha(pkg.color, 0.07)
                          : alpha("#fff", 0.025),
                        boxShadow: hoveredPkg === i
                          ? `0 24px 70px ${alpha(pkg.color, 0.15)}`
                          : "none",
                        transform: hoveredPkg === i ? "translateY(-6px)" : "none",
                        transition: "all 0.38s ease",
                        cursor: "default",
                      }}
                    >
                      {pkg.popular && (
                        <Box sx={{
                          position: "absolute", top: 16, right: 16,
                          display: "flex", alignItems: "center", gap: 0.5,
                        }}>
                          <LocalFireDepartmentIcon sx={{ color: "#FF6B35", fontSize: 16 }} />
                          <Chip label="Most Popular" size="small" sx={{
                            bgcolor: alpha("#FF6B35", 0.15), color: "#FF6B35",
                            border: `1px solid ${alpha("#FF6B35", 0.35)}`,
                            fontWeight: 700, fontSize: "0.7rem", height: 22,
                          }} />
                        </Box>
                      )}

                      <Box sx={{ p: { xs: 3, md: 3.5 } }}>
                        {/* Header */}
                        <Box sx={{ mb: 3 }}>
                          <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: "-0.02em", mb: 0.5 }}>{pkg.name}</Typography>
                          <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.85rem", lineHeight: 1.6, mb: 2.5 }}>{pkg.desc}</Typography>
                          <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.5 }}>
                            <Typography variant="h3" sx={{
                              fontWeight: 800, letterSpacing: "-0.04em",
                              fontSize: pkg.price === "Custom" ? "2.2rem" : "2.5rem",
                              background: `linear-gradient(135deg, ${pkg.color}, ${alpha(pkg.color, 0.65)})`,
                              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                            }}>
                              {pkg.price}
                            </Typography>
                            <Typography variant="body2" sx={{ color: "text.secondary" }}>{pkg.period}</Typography>
                          </Box>
                        </Box>

                        <Divider sx={{ borderColor: alpha("#fff", 0.07), mb: 2.5 }} />

                        {/* Includes */}
                        <Box sx={{ mb: 2.5 }}>
                          <Typography variant="caption" sx={{
                            color: "text.secondary", fontWeight: 700,
                            textTransform: "uppercase", letterSpacing: "0.07em",
                            fontSize: "0.65rem", display: "block", mb: 1.5,
                          }}>
                            What's included
                          </Typography>
                          {pkg.includes.map((item, j) => (
                            <Box key={j} sx={{ display: "flex", gap: 1.2, mb: 1.2, alignItems: "flex-start" }}>
                              <CheckCircleIcon sx={{ color: pkg.color, fontSize: 16, mt: 0.2, flexShrink: 0 }} />
                              <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.82rem", lineHeight: 1.6 }}>{item}</Typography>
                            </Box>
                          ))}
                          {pkg.excludes.map((item, j) => (
                            <Box key={j} sx={{ display: "flex", gap: 1.2, mb: 1.2, alignItems: "flex-start", opacity: 0.4 }}>
                              <Box sx={{ width: 16, height: 16, borderRadius: "50%", border: `1px solid ${alpha("#fff", 0.3)}`, flexShrink: 0, mt: 0.2 }} />
                              <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.82rem", textDecoration: "line-through", lineHeight: 1.6 }}>{item}</Typography>
                            </Box>
                          ))}
                        </Box>

                        <Button
                          fullWidth variant={pkg.popular ? "contained" : "outlined"}
                          endIcon={<EastIcon />}
                          sx={pkg.popular ? {
                            background: `linear-gradient(135deg, ${pkg.color}, ${alpha(pkg.color, 0.75)})`,
                            py: 1.5, fontSize: "0.9rem",
                            boxShadow: `0 6px 24px ${alpha(pkg.color, 0.4)}`,
                            "&:hover": { boxShadow: `0 10px 36px ${alpha(pkg.color, 0.6)}`, transform: "translateY(-1px)" },
                            transition: "all 0.25s",
                          } : {
                            borderColor: alpha(pkg.color, 0.35), color: pkg.color,
                            py: 1.5, fontSize: "0.9rem",
                            "&:hover": { borderColor: pkg.color, bgcolor: alpha(pkg.color, 0.07) },
                          }}
                        >
                          {pkg.price === "Custom" ? "Talk to Sales" : `Start with ${pkg.name}`}
                        </Button>
                      </Box>
                    </Box>
                  </Reveal>
                </Grid>
              ))}
            </Grid>

            <Reveal delay={200}>
              <Box sx={{ textAlign: "center", mt: 5 }}>
                <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.85rem" }}>
                  All plans include a free 30-day onboarding audit. No lock-in contracts. Cancel anytime.
                </Typography>
                <Stack direction="row" justifyContent="center" gap={3} sx={{ mt: 2 }} flexWrap="wrap" useFlexGap>
                  {["Google Premier Partner", "Meta Business Partner", "ISO 27001 Certified"].map((b, i) => (
                    <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                      <WorkspacePremiumIcon sx={{ color: "#EAB308", fontSize: 15 }} />
                      <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.75rem" }}>{b}</Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Reveal>
          </Container>
        </Box>

        {/* ══════════════════════════════════════════
            SECTION 6 — WHY CHOOSE US
        ══════════════════════════════════════════ */}
        <Box sx={{ py: { xs: 8, md: 12 }, position: "relative" }}>
          <Container maxWidth="lg">
            <Grid container spacing={6} alignItems="center">
              <Grid item xs={12} md={5}>
                <Reveal>
                  <Chip label="Why Diclev" size="small" sx={{
                    mb: 2, bgcolor: alpha("#FF6B35", 0.1), color: "#FF6B35",
                    border: `1px solid ${alpha("#FF6B35", 0.25)}`,
                  }} />
                  <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "2.8rem" }, letterSpacing: "-0.03em", mb: 3, lineHeight: 1.15 }}>
                    Not an agency.<br />A growth engine.
                  </Typography>
                  <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.9, mb: 4, fontSize: "0.95rem" }}>
                    We don't report on impressions and clicks. We report on revenue, market share, and compounding returns. Every service we deliver is measured against what it actually moves.
                  </Typography>
                  {[
                    { label: "Dedicated specialist team per service", color: "#FF6B35" },
                    { label: "Weekly performance reviews — not monthly", color: "#00D4FF" },
                    { label: "Real-time client dashboards, always-on", color: "#A855F7" },
                    { label: "No retainer lock-in — stay because it works", color: "#22C55E" },
                    { label: "Strategy backed by ₹500Cr+ in managed spend", color: "#EAB308" },
                  ].map((item, i) => (
                    <Box key={i} sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, mb: 1.8 }}>
                      <CheckCircleIcon sx={{ color: item.color, fontSize: 18, mt: 0.2, flexShrink: 0 }} />
                      <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7 }}>{item.label}</Typography>
                    </Box>
                  ))}
                  <Button variant="contained" endIcon={<EastIcon />} sx={{
                    mt: 3, background: "linear-gradient(135deg, #FF6B35, #FF3366)", px: 3.5, py: 1.5,
                    boxShadow: "0 8px 24px rgba(255,107,53,0.35)",
                    "&:hover": { boxShadow: "0 12px 36px rgba(255,107,53,0.55)", transform: "translateY(-2px)" },
                    transition: "all 0.3s",
                  }}>
                    Start Free Audit
                  </Button>
                </Reveal>
              </Grid>

              <Grid item xs={12} md={7}>
                <Grid container spacing={2}>
                  {[
                    { icon: <SpeedIcon sx={{ fontSize: 26 }} />, title: "Fastest Execution", desc: "Campaign goes live within 72 hours of brief. Our process is built for speed without cutting corners.", color: "#FF6B35", stat: "72hr", statLabel: "avg. launch time" },
                    { icon: <GroupsIcon sx={{ fontSize: 26 }} />, title: "Specialist Teams", desc: "You don't get a generalist account manager — you get a 3-person specialist squad per service.", color: "#00D4FF", stat: "3×", statLabel: "dedicated specialists" },
                    { icon: <PsychologyIcon sx={{ fontSize: 26 }} />, title: "AI-Augmented Strategy", desc: "Our proprietary AI stack analyses 10M+ data points per campaign to surface insights faster than any human team.", color: "#A855F7", stat: "10M+", statLabel: "data points / campaign" },
                    { icon: <WorkspacePremiumIcon sx={{ fontSize: 26 }} />, title: "Guaranteed Reporting", desc: "Weekly reports on the metrics that matter — revenue, CAC, LTV, ROAS — not vanity numbers.", color: "#22C55E", stat: "100%", statLabel: "transparent reporting" },
                  ].map((feat, i) => (
                    <Grid item xs={12} sm={6} key={i}>
                      <Reveal delay={i * 60}>
                        <Card sx={{
                          bgcolor: alpha("#fff", 0.025),
                          border: `1px solid ${alpha("#fff", 0.07)}`,
                          "&:hover": {
                            bgcolor: alpha(feat.color, 0.06),
                            borderColor: alpha(feat.color, 0.25),
                            transform: "translateY(-4px)",
                            boxShadow: `0 16px 48px ${alpha(feat.color, 0.12)}`,
                          },
                          transition: "all 0.35s ease",
                        }}>
                          <CardContent sx={{ p: 3 }}>
                            <Box sx={{
                              width: 48, height: 48, borderRadius: 2, mb: 2,
                              bgcolor: alpha(feat.color, 0.12),
                              display: "flex", alignItems: "center", justifyContent: "center", color: feat.color,
                            }}>
                              {feat.icon}
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.5, mb: 0.5 }}>
                              <Typography variant="h5" sx={{
                                fontWeight: 800, letterSpacing: "-0.03em",
                                color: feat.color, fontSize: "1.6rem",
                              }}>{feat.stat}</Typography>
                              <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.7rem" }}>{feat.statLabel}</Typography>
                            </Box>
                            <Typography variant="body2" sx={{ fontWeight: 700, mb: 1, fontSize: "0.9rem" }}>{feat.title}</Typography>
                            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, fontSize: "0.82rem" }}>{feat.desc}</Typography>
                          </CardContent>
                        </Card>
                      </Reveal>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* ══════════════════════════════════════════
            SECTION 7 — FINAL CTA
        ══════════════════════════════════════════ */}
        <Box sx={{
          py: { xs: 8, md: 12 },
          borderTop: `1px solid ${alpha("#fff", 0.06)}`,
          bgcolor: alpha("#0D1117", 0.4),
        }}>
          <Container maxWidth="md">
            <Reveal>
              <Box sx={{
                textAlign: "center", p: { xs: 5, md: 8 }, borderRadius: 4,
                border: `1px solid ${alpha("#FF6B35", 0.22)}`, position: "relative", overflow: "hidden",
                background: `radial-gradient(ellipse at 50% 0%, ${alpha("#FF6B35", 0.1)} 0%, transparent 65%)`,
              }}>
                <GlowOrb color="#FF6B35" size={200} top="-50px" left="40%" blur={120} opacity={0.25} />
                <RocketLaunchIcon sx={{ color: "#FF6B35", fontSize: 44, mb: 2 }} />
                <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "3rem" }, letterSpacing: "-0.03em", mb: 2, lineHeight: 1.15 }}>
                  Ready to activate<br />your growth engine?
                </Typography>
                <Typography variant="body1" sx={{ color: "text.secondary", mb: 5, maxWidth: 480, mx: "auto", lineHeight: 1.85 }}>
                  Book a free strategy call. In 30 minutes, you'll know exactly which services you need and what results to expect — no fluff, no pitch decks.
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
                  <Button variant="contained" size="large" endIcon={<EastIcon />} sx={{
                    background: "linear-gradient(135deg, #FF6B35, #FF3366)", px: 5, py: 1.8, fontSize: "1rem",
                    boxShadow: "0 8px 32px rgba(255,107,53,0.45)",
                    "&:hover": { transform: "translateY(-3px)", boxShadow: "0 16px 48px rgba(255,107,53,0.65)" },
                    transition: "all 0.3s",
                  }}>
                    Book Free Strategy Call
                  </Button>
                  <Button variant="outlined" size="large" sx={{
                    borderColor: alpha("#fff", 0.18), color: "text.primary", px: 4, py: 1.8,
                    "&:hover": { borderColor: alpha("#fff", 0.4), bgcolor: alpha("#fff", 0.04) },
                  }}>
                    Download Service Guide
                  </Button>
                </Stack>
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 1.5, mt: 4, flexWrap: "wrap" }}>
                  <Stack direction="row" spacing={-0.8}>
                    {["A","M","R","S","V"].map((l, i) => (
                      <Avatar key={i} sx={{
                        width: 28, height: 28, fontSize: "0.65rem", fontWeight: 800,
                        border: `2px solid ${alpha("#0D1117", 1)}`,
                        bgcolor: ["#FF6B35","#00D4FF","#A855F7","#22C55E","#EAB308"][i],
                      }}>{l}</Avatar>
                    ))}
                  </Stack>
                  <Stack direction="row" spacing={0.2}>
                    {[1,2,3,4,5].map(i => <StarIcon key={i} sx={{ color: "#EAB308", fontSize: 14 }} />)}
                  </Stack>
                  <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.78rem" }}>
                    Rated 4.9/5 by 500+ clients
                  </Typography>
                </Box>
              </Box>
            </Reveal>
          </Container>
        </Box>

      </Box>
    </ThemeProvider>
  );
}