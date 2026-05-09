import { useState, useEffect, useRef, useCallback } from "react";
import {
  Box, Typography, Button, Container, Chip, Stack,
  Avatar, IconButton, LinearProgress, Grid,
} from "@mui/material";
import { createTheme, ThemeProvider, alpha } from "@mui/material/styles";
import EastIcon from "@mui/icons-material/East";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import BoltIcon from "@mui/icons-material/Bolt";
import SearchIcon from "@mui/icons-material/Search";
import CampaignIcon from "@mui/icons-material/Campaign";
import BarChartIcon from "@mui/icons-material/BarChart";
import ShareIcon from "@mui/icons-material/Share";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import StarIcon from "@mui/icons-material/Star";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

// ── Theme (consistent with full Diclev suite) ─────────────────────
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
    MuiButton: {
      styleOverrides: { root: { borderRadius: 2, textTransform: "none", letterSpacing: "0.02em" } },
    },
  },
});

// ── Glow orb ─────────────────────────────────────────────────────
const GlowOrb = ({ color, size, top, left, right, bottom, blur, opacity = 0.4 }) => (
  <Box sx={{
    position: "absolute", width: size, height: size, borderRadius: "50%",
    background: color, filter: `blur(${blur || size * 2}px)`,
    top, left, right, bottom, pointerEvents: "none", zIndex: 0, opacity,
  }} />
);

// ── SLIDE DATA ────────────────────────────────────────────────────
const heroSlides = [
  {
    id: 1,
    badge: "🏆 Award-Winning Agency",
    headline: ["Growth that", "rewrites rules."],
    accentLine: "rewrites rules.",
    sub: "Diclev engineers compounding growth systems that turn your marketing budget into a self-amplifying asset — month after month.",
    cta: "Start Growing Now",
    ctaSec: "See Case Studies",
    color: "#FF6B35",
    gradFrom: "#FF6B35",
    gradTo: "#FF3366",
    stat: { val: "12×", label: "Average ROAS Delivered" },
    tag: "Performance Marketing",
    icon: <CampaignIcon sx={{ fontSize: 28 }} />,
    visual: {
      type: "dashboard",
      metrics: [
        { label: "Revenue Growth", val: 92, color: "#FF6B35" },
        { label: "Organic Reach", val: 85, color: "#FF3366" },
        { label: "Ad ROI", val: 97, color: "#A855F7" },
      ],
    },
  },
  {
    id: 2,
    badge: "🔍 SEO Dominance",
    headline: ["Rank first.", "Convert faster."],
    accentLine: "Convert faster.",
    sub: "Our data-driven SEO framework has put 500+ brands on page one — with traffic that compounds, not fluctuates.",
    cta: "Get Free SEO Audit",
    ctaSec: "View SEO Results",
    color: "#00D4FF",
    gradFrom: "#00D4FF",
    gradTo: "#0096FF",
    stat: { val: "3.4×", label: "Avg. Organic Traffic Lift" },
    tag: "SEO Strategy",
    icon: <SearchIcon sx={{ fontSize: 28 }} />,
    visual: {
      type: "bars",
      months: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
      values: [22, 35, 40, 52, 60, 70, 65, 78, 84, 91, 96, 100],
    },
  },
  {
    id: 3,
    badge: "📱 Social Growth",
    headline: ["Build tribes,", "not just followers."],
    accentLine: "not just followers.",
    sub: "We transform your social channels into community engines — where audiences advocate, share, and sell for you around the clock.",
    cta: "Grow My Social",
    ctaSec: "Explore Strategy",
    color: "#A855F7",
    gradFrom: "#A855F7",
    gradTo: "#7C3AED",
    stat: { val: "220%", label: "Avg. Follower Growth Q1" },
    tag: "Social Media",
    icon: <ShareIcon sx={{ fontSize: 28 }} />,
    visual: {
      type: "social",
      platforms: [
        { name: "Instagram", growth: "+128K", color: "#E1306C", pct: 88 },
        { name: "LinkedIn", growth: "+41K", color: "#0077B5", pct: 70 },
        { name: "YouTube", growth: "+22K", color: "#FF0000", pct: 55 },
        { name: "Twitter / X", growth: "+18K", color: "#1DA1F2", pct: 48 },
      ],
    },
  },
  {
    id: 4,
    badge: "📊 Analytics & CRO",
    headline: ["Every data point", "earns its keep."],
    accentLine: "earns its keep.",
    sub: "Real-time dashboards, precision A/B testing, and funnel optimisation that turn your existing traffic into a conversion machine.",
    cta: "Audit My Funnel",
    ctaSec: "See Analytics Work",
    color: "#22C55E",
    gradFrom: "#22C55E",
    gradTo: "#16A34A",
    stat: { val: "2.8×", label: "Avg. Conversion Rate Lift" },
    tag: "Analytics & CRO",
    icon: <BarChartIcon sx={{ fontSize: 28 }} />,
    visual: {
      type: "funnel",
      steps: [
        { label: "Visitors", val: "124K", pct: 100, color: "#22C55E" },
        { label: "Engaged", val: "68K", pct: 72, color: "#00D4FF" },
        { label: "Leads", val: "12K", pct: 44, color: "#A855F7" },
        { label: "Customers", val: "3.4K", pct: 20, color: "#FF6B35" },
      ],
    },
  },
  {
    id: 5,
    badge: "🚀 Growth Hacking",
    headline: ["Unconventional.", "Unstoppable."],
    accentLine: "Unstoppable.",
    sub: "Rapid experiments, viral loops, and unconventional tactics that unlock explosive user acquisition — without burning your budget.",
    cta: "Hack My Growth",
    ctaSec: "View Experiments",
    color: "#EC4899",
    gradFrom: "#EC4899",
    gradTo: "#DB2777",
    stat: { val: "90d", label: "From Zero to ₹2Cr MRR" },
    tag: "Growth Hacking",
    icon: <TrendingUpIcon sx={{ fontSize: 28 }} />,
    visual: {
      type: "growth",
      milestones: [
        { label: "Day 1", val: "Launch", color: "#EC4899" },
        { label: "Week 2", val: "+500 users", color: "#A855F7" },
        { label: "Month 1", val: "₹18L MRR", color: "#FF6B35" },
        { label: "Month 3", val: "₹2Cr MRR", color: "#22C55E" },
      ],
    },
  },
];

const testimonialSlides = [
  {
    quote: "Diclev completely transformed our digital presence. Revenue up 340% in just 6 months — results we never thought were possible for our budget.",
    name: "Priya Sharma", role: "CMO, NovaTech SaaS", avatar: "P", color: "#FF6B35", rating: 5,
    metric: { val: "340%", label: "Revenue Increase" },
  },
  {
    quote: "The team's strategic depth is unmatched. They don't just run campaigns — they build growth machines. Our CAC dropped 60% in the first quarter.",
    name: "James Okafor", role: "Founder, Bloom Co.", avatar: "J", color: "#00D4FF", rating: 5,
    metric: { val: "−60%", label: "Customer Acquisition Cost" },
  },
  {
    quote: "From zero to market leader in our niche. Diclev's SEO strategy alone paid for itself 20 times over within the first year. Absolutely phenomenal.",
    name: "Aryan Mehta", role: "VP Marketing, Finrise", avatar: "A", color: "#A855F7", rating: 5,
    metric: { val: "20×", label: "SEO Investment Return" },
  },
  {
    quote: "We went from 2,000 to 180,000 Instagram followers in 4 months. Diclev's social strategy is genuinely unlike anything else on the market.",
    name: "Sofia Patel", role: "Brand Director, Sprout D2C", avatar: "S", color: "#22C55E", rating: 5,
    metric: { val: "90×", label: "Social Follower Growth" },
  },
  {
    quote: "Their analytics setup gave us visibility we never had. Within 8 weeks, we'd doubled our conversion rate. The data never lies when it's set up right.",
    name: "Rajan Nair", role: "CTO, PaySwift Fintech", avatar: "R", color: "#EAB308", rating: 5,
    metric: { val: "2×", label: "Conversion Rate in 8 Weeks" },
  },
];

const caseStudySlides = [
  {
    brand: "NovaTech SaaS", industry: "B2B Software",
    challenge: "Stagnant organic traffic with high paid ad dependency and poor keyword authority.",
    solution: "Full SEO overhaul: technical audit, topical authority clusters, 60-piece content engine.",
    result: "+340% organic leads", resultSub: "in 5 months",
    metrics: [{ label: "Organic Traffic", change: "+340%", color: "#FF6B35" }, { label: "Keywords Page 1", change: "+210", color: "#00D4FF" }, { label: "Paid Spend Reduced", change: "−45%", color: "#22C55E" }],
    color: "#FF6B35", avatar: "N",
  },
  {
    brand: "Bloom E-commerce", industry: "D2C Retail",
    challenge: "Low ROAS on Meta and Google ads with poor creative performance and audience targeting.",
    solution: "Full-funnel paid strategy with weekly creative testing cycles and lookalike audience rebuild.",
    result: "9.8× ROAS", resultSub: "on ₹50L monthly ad budget",
    metrics: [{ label: "ROAS", change: "9.8×", color: "#00D4FF" }, { label: "CPA Reduction", change: "−52%", color: "#A855F7" }, { label: "Revenue MoM", change: "+78%", color: "#FF6B35" }],
    color: "#00D4FF", avatar: "B",
  },
  {
    brand: "Sprout D2C", industry: "Consumer Goods",
    challenge: "Zero social presence and no community. Brand awareness near zero in a competitive niche.",
    solution: "Platform-native content strategy, micro-influencer activation, and viral referral loops.",
    result: "0 → 180K followers", resultSub: "Instagram growth in 4 months",
    metrics: [{ label: "Followers Gained", change: "+180K", color: "#A855F7" }, { label: "Engagement Rate", change: "8.4%", color: "#EC4899" }, { label: "Organic Reach", change: "+620%", color: "#EAB308" }],
    color: "#A855F7", avatar: "S",
  },
];

// ── VISUAL RENDERERS ──────────────────────────────────────────────
const DashboardVisual = ({ slide }) => (
  <Box sx={{ bgcolor: alpha("#0D1117", 0.85), borderRadius: 2.5, p: 2.5, border: `1px solid ${alpha(slide.color, 0.25)}`, backdropFilter: "blur(12px)" }}>
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2.5 }}>
      {["#FF5F57", "#FFBD2E", "#28CA41"].map((c, i) => (
        <Box key={i} sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: c }} />
      ))}
      <Box sx={{ flex: 1, height: 16, borderRadius: 1, bgcolor: alpha("#fff", 0.05), ml: 0.5 }} />
    </Box>
    <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
      Live Performance Dashboard
    </Typography>
    <Box sx={{ mt: 2 }}>
      {slide.visual.metrics.map((m, i) => (
        <Box key={i} sx={{ mb: 2 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.7 }}>
            <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.73rem" }}>{m.label}</Typography>
            <Typography variant="caption" sx={{ color: m.color, fontWeight: 700, fontSize: "0.73rem" }}>{m.val}%</Typography>
          </Box>
          <LinearProgress variant="determinate" value={m.val}
            sx={{
              height: 6, borderRadius: 3, bgcolor: alpha(m.color, 0.12),
              "& .MuiLinearProgress-bar": {
                background: `linear-gradient(90deg, ${alpha(m.color, 0.7)}, ${m.color})`,
                borderRadius: 3,
                transition: "transform 1.6s cubic-bezier(0.4,0,0.2,1) !important",
              },
            }}
          />
        </Box>
      ))}
    </Box>
    <Box sx={{ mt: 2.5, p: 1.5, borderRadius: 1.5, bgcolor: alpha(slide.color, 0.08), border: `1px solid ${alpha(slide.color, 0.2)}`, display: "flex", alignItems: "center", gap: 1 }}>
      <AutoAwesomeIcon sx={{ color: slide.color, fontSize: 16 }} />
      <Typography variant="caption" sx={{ color: slide.color, fontWeight: 700, fontSize: "0.72rem" }}>Revenue up +{slide.stat.val} this month</Typography>
    </Box>
  </Box>
);

const BarsVisual = ({ slide }) => (
  <Box sx={{ bgcolor: alpha("#0D1117", 0.85), borderRadius: 2.5, p: 2.5, border: `1px solid ${alpha(slide.color, 0.25)}` }}>
    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
      <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>Organic Traffic Growth</Typography>
      <Chip label="+340%" size="small" sx={{ bgcolor: alpha(slide.color, 0.15), color: slide.color, fontSize: "0.68rem", height: 20, fontWeight: 700 }} />
    </Box>
    <Box sx={{ display: "flex", alignItems: "flex-end", gap: 0.8, height: 90 }}>
      {slide.visual.values.map((v, i) => (
        <Box key={i} sx={{
          flex: 1, height: `${v}%`, borderRadius: "3px 3px 0 0",
          background: i === slide.visual.values.length - 1
            ? `linear-gradient(180deg, ${slide.color}, ${alpha(slide.color, 0.5)})`
            : alpha(slide.color, 0.2 + i * 0.06),
          transition: `height 1.2s ease ${i * 60}ms`,
        }} />
      ))}
    </Box>
    <Box sx={{ display: "flex", justifyContent: "space-between", mt: 0.8 }}>
      {slide.visual.months.map((m, i) => (
        <Typography key={i} variant="caption" sx={{ fontSize: "0.55rem", color: "text.secondary" }}>{m}</Typography>
      ))}
    </Box>
  </Box>
);

const SocialVisual = ({ slide }) => (
  <Box sx={{ bgcolor: alpha("#0D1117", 0.85), borderRadius: 2.5, p: 2.5, border: `1px solid ${alpha(slide.color, 0.25)}` }}>
    <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", mb: 2 }}>
      Social Growth — Last 90 Days
    </Typography>
    {slide.visual.platforms.map((p, i) => (
      <Box key={i} sx={{ mb: 2 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.7 }}>
          <Typography variant="caption" sx={{ fontWeight: 600, fontSize: "0.78rem" }}>{p.name}</Typography>
          <Typography variant="caption" sx={{ color: p.color, fontWeight: 700, fontSize: "0.78rem" }}>{p.growth}</Typography>
        </Box>
        <LinearProgress variant="determinate" value={p.pct}
          sx={{
            height: 6, borderRadius: 3, bgcolor: alpha(p.color, 0.1),
            "& .MuiLinearProgress-bar": {
              background: `linear-gradient(90deg, ${alpha(p.color, 0.6)}, ${p.color})`,
              borderRadius: 3,
            },
          }}
        />
      </Box>
    ))}
  </Box>
);

const FunnelVisual = ({ slide }) => (
  <Box sx={{ bgcolor: alpha("#0D1117", 0.85), borderRadius: 2.5, p: 2.5, border: `1px solid ${alpha(slide.color, 0.25)}` }}>
    <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", mb: 2 }}>
      Conversion Funnel — Monthly
    </Typography>
    {slide.visual.steps.map((s, i) => (
      <Box key={i} sx={{ mb: 1.5, display: "flex", alignItems: "center", gap: 1.5 }}>
        <Box sx={{ width: `${s.pct}%`, minWidth: 40, height: 28, borderRadius: 1, bgcolor: alpha(s.color, 0.15), border: `1px solid ${alpha(s.color, 0.3)}`, display: "flex", alignItems: "center", px: 1, transition: `width 1.2s ease ${i * 120}ms` }}>
          <Typography variant="caption" sx={{ color: s.color, fontWeight: 800, fontSize: "0.68rem", whiteSpace: "nowrap" }}>{s.val}</Typography>
        </Box>
        <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.72rem" }}>{s.label}</Typography>
      </Box>
    ))}
  </Box>
);

const GrowthVisual = ({ slide }) => (
  <Box sx={{ bgcolor: alpha("#0D1117", 0.85), borderRadius: 2.5, p: 2.5, border: `1px solid ${alpha(slide.color, 0.25)}` }}>
    <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", mb: 2 }}>
      Growth Timeline
    </Typography>
    <Box sx={{ position: "relative" }}>
      <Box sx={{ position: "absolute", left: 15, top: 8, bottom: 8, width: 2, borderRadius: 1, background: `linear-gradient(180deg, ${slide.color}, ${alpha(slide.color, 0.2)})` }} />
      {slide.visual.milestones.map((m, i) => (
        <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2, pl: 1 }}>
          <Box sx={{ width: 16, height: 16, borderRadius: "50%", bgcolor: m.color, flexShrink: 0, boxShadow: `0 0 0 3px ${alpha(m.color, 0.25)}`, animation: `pulse${i} 2s ease-in-out ${i * 400}ms infinite`, zIndex: 1,
            "@keyframes pulse0,@keyframes pulse1,@keyframes pulse2,@keyframes pulse3": {
              "0%,100%": { boxShadow: `0 0 0 3px ${alpha(m.color, 0.25)}` },
              "50%": { boxShadow: `0 0 0 6px ${alpha(m.color, 0.1)}` },
            },
          }} />
          <Box>
            <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.65rem" }}>{m.label}</Typography>
            <Typography variant="body2" sx={{ fontWeight: 800, fontSize: "0.85rem", color: m.color }}>{m.val}</Typography>
          </Box>
        </Box>
      ))}
    </Box>
  </Box>
);

const VisualRenderer = ({ slide }) => {
  if (slide.visual.type === "dashboard") return <DashboardVisual slide={slide} />;
  if (slide.visual.type === "bars") return <BarsVisual slide={slide} />;
  if (slide.visual.type === "social") return <SocialVisual slide={slide} />;
  if (slide.visual.type === "funnel") return <FunnelVisual slide={slide} />;
  if (slide.visual.type === "growth") return <GrowthVisual slide={slide} />;
  return null;
};

// ── HERO SLIDESHOW ────────────────────────────────────────────────
const HeroSlideshow = () => {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [direction, setDirection] = useState(1); // 1=forward, -1=backward
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);
  const progressRef = useRef(null);
  const DURATION = 5000;

  const goTo = useCallback((idx, dir = 1) => {
    setPrev(current);
    setDirection(dir);
    setCurrent(idx);
    setProgress(0);
  }, [current]);

  const next = useCallback(() => goTo((current + 1) % heroSlides.length, 1), [current, goTo]);
  const prev_ = useCallback(() => goTo((current - 1 + heroSlides.length) % heroSlides.length, -1), [current, goTo]);

  useEffect(() => {
    if (!playing) { clearInterval(intervalRef.current); clearInterval(progressRef.current); return; }
    clearInterval(progressRef.current);
    progressRef.current = setInterval(() => setProgress(p => Math.min(p + 100 / (DURATION / 50), 100)), 50);
    clearInterval(intervalRef.current);
    intervalRef.current = setTimeout(() => next(), DURATION);
    return () => { clearInterval(intervalRef.current); clearInterval(progressRef.current); };
  }, [current, playing, next]);

  const slide = heroSlides[current];

  return (
    <Box sx={{
      position: "relative", minHeight: { xs: "100vh", md: "92vh" },
      display: "flex", alignItems: "center",
      overflow: "hidden", bgcolor: "background.default",
    }}>
      {/* Animated background layer */}
      <Box sx={{
        position: "absolute", inset: 0, zIndex: 0,
        transition: "all 0.9s ease",
        background: `radial-gradient(ellipse at 60% 50%, ${alpha(slide.color, 0.1)} 0%, transparent 60%)`,
      }} />
      <Box sx={{
        position: "absolute", inset: 0, zIndex: 0,
        backgroundImage: `linear-gradient(${alpha("#fff", 0.022)} 1px, transparent 1px), linear-gradient(90deg, ${alpha("#fff", 0.022)} 1px, transparent 1px)`,
        backgroundSize: "55px 55px",
      }} />

      {/* Animated orbs */}
      <Box sx={{
        position: "absolute", width: 500, height: 500, borderRadius: "50%",
        background: slide.gradFrom, filter: "blur(200px)", opacity: 0.12,
        top: "-100px", left: "-100px", transition: "background 0.9s ease", pointerEvents: "none",
      }} />
      <Box sx={{
        position: "absolute", width: 350, height: 350, borderRadius: "50%",
        background: slide.gradTo, filter: "blur(180px)", opacity: 0.1,
        bottom: "-80px", right: "-60px", transition: "background 0.9s ease", pointerEvents: "none",
      }} />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, py: { xs: 12, md: 6 } }}>
        <Grid container spacing={5} alignItems="center">

          {/* Left: Text */}
          <Grid item xs={12} md={6}>
            <Box key={current} sx={{
              animation: `slideInLeft 0.7s cubic-bezier(0.22,1,0.36,1) both`,
              "@keyframes slideInLeft": {
                from: { opacity: 0, transform: "translateX(-40px)" },
                to: { opacity: 1, transform: "translateX(0)" },
              },
            }}>
              <Chip
                label={slide.badge}
                size="small"
                sx={{
                  mb: 3, bgcolor: alpha(slide.color, 0.12), color: slide.color,
                  border: `1px solid ${alpha(slide.color, 0.32)}`,
                  fontFamily: "'DM Sans'", fontWeight: 600, fontSize: "0.78rem",
                }}
              />

              <Typography variant="h1" sx={{
                fontSize: { xs: "2.8rem", md: "4.4rem", lg: "5rem" },
                lineHeight: 0.98, letterSpacing: "-0.04em", mb: 3,
              }}>
                {slide.headline.map((line, i) => (
                  <Box key={i} component="span" sx={{
                    display: "block",
                    ...(line === slide.accentLine ? {
                      background: `linear-gradient(90deg, ${slide.gradFrom}, ${slide.gradTo})`,
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    } : {}),
                  }}>
                    {line}
                  </Box>
                ))}
              </Typography>

              <Typography variant="body1" sx={{
                color: "text.secondary", lineHeight: 1.85,
                fontSize: { xs: "0.95rem", md: "1.05rem" }, mb: 4, maxWidth: 480,
              }}>
                {slide.sub}
              </Typography>

              {/* Stat chip */}
              <Box sx={{
                display: "inline-flex", alignItems: "center", gap: 1.5,
                px: 2, py: 1, borderRadius: 2, mb: 4,
                bgcolor: alpha(slide.color, 0.08),
                border: `1px solid ${alpha(slide.color, 0.22)}`,
              }}>
                {slide.icon && <Box sx={{ color: slide.color, display: "flex", flexShrink: 0 }}>{slide.icon}</Box>}
                <Box>
                  <Typography variant="h6" sx={{
                    fontWeight: 800, fontSize: "1.3rem", letterSpacing: "-0.03em",
                    background: `linear-gradient(90deg, ${slide.gradFrom}, ${slide.gradTo})`,
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1,
                  }}>
                    {slide.stat.val}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.68rem" }}>{slide.stat.label}</Typography>
                </Box>
              </Box>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                <Button variant="contained" size="large" endIcon={<EastIcon />} sx={{
                  background: `linear-gradient(135deg, ${slide.gradFrom}, ${slide.gradTo})`,
                  px: 3.5, py: 1.6, fontSize: "0.95rem",
                  boxShadow: `0 8px 28px ${alpha(slide.color, 0.42)}`,
                  "&:hover": { boxShadow: `0 14px 40px ${alpha(slide.color, 0.62)}`, transform: "translateY(-2px)" },
                  transition: "all 0.3s",
                }}>
                  {slide.cta}
                </Button>
                <Button variant="outlined" size="large" sx={{
                  borderColor: alpha("#fff", 0.18), color: "text.primary", px: 3.5, py: 1.6,
                  "&:hover": { borderColor: alpha("#fff", 0.4), bgcolor: alpha("#fff", 0.04) },
                }}>
                  {slide.ctaSec}
                </Button>
              </Stack>
            </Box>
          </Grid>

          {/* Right: Visual */}
          <Grid item xs={12} md={6}>
            <Box key={`vis-${current}`} sx={{
              animation: `slideInRight 0.75s cubic-bezier(0.22,1,0.36,1) 0.1s both`,
              "@keyframes slideInRight": {
                from: { opacity: 0, transform: "translateX(40px) scale(0.97)" },
                to: { opacity: 1, transform: "translateX(0) scale(1)" },
              },
            }}>
              <VisualRenderer slide={slide} />
            </Box>
          </Grid>
        </Grid>

        {/* Controls row */}
        <Box sx={{
          mt: { xs: 5, md: 6 }, display: "flex",
          alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 2,
        }}>
          {/* Dot indicators */}
          <Stack direction="row" spacing={1} alignItems="center">
            {heroSlides.map((s, i) => (
              <Box
                key={i}
                onClick={() => goTo(i, i > current ? 1 : -1)}
                sx={{
                  width: current === i ? 32 : 8, height: 8, borderRadius: 4,
                  bgcolor: current === i ? slide.color : alpha("#fff", 0.2),
                  cursor: "pointer",
                  transition: "all 0.4s ease",
                  "&:hover": { bgcolor: current === i ? slide.color : alpha("#fff", 0.4) },
                  boxShadow: current === i ? `0 0 12px ${alpha(slide.color, 0.5)}` : "none",
                }}
              />
            ))}
          </Stack>

          {/* Slide counter + controls */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.8rem", fontWeight: 700, minWidth: 40 }}>
              {String(current + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
            </Typography>
            <IconButton onClick={prev_} size="small" sx={{
              color: "text.secondary", bgcolor: alpha("#fff", 0.05), border: `1px solid ${alpha("#fff", 0.1)}`,
              borderRadius: 1.5, width: 36, height: 36,
              "&:hover": { color: "white", bgcolor: alpha("#fff", 0.1), borderColor: alpha("#fff", 0.25) },
            }}>
              <ArrowBackIcon sx={{ fontSize: 16 }} />
            </IconButton>
            <IconButton
              onClick={() => setPlaying(p => !p)}
              size="small"
              sx={{
                color: "white",
                bgcolor: alpha(slide.color, 0.15),
                border: `1px solid ${alpha(slide.color, 0.3)}`,
                borderRadius: 1.5, width: 36, height: 36,
                "&:hover": { bgcolor: alpha(slide.color, 0.28) },
              }}
            >
              {playing ? <PauseIcon sx={{ fontSize: 16 }} /> : <PlayArrowIcon sx={{ fontSize: 16 }} />}
            </IconButton>
            <IconButton onClick={next} size="small" sx={{
              color: "text.secondary", bgcolor: alpha("#fff", 0.05), border: `1px solid ${alpha("#fff", 0.1)}`,
              borderRadius: 1.5, width: 36, height: 36,
              "&:hover": { color: "white", bgcolor: alpha("#fff", 0.1), borderColor: alpha("#fff", 0.25) },
            }}>
              <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        </Box>

        {/* Progress bar */}
        <Box sx={{ mt: 2 }}>
          <LinearProgress
            variant="determinate"
            value={playing ? progress : 0}
            sx={{
              height: 2, bgcolor: alpha("#fff", 0.06), borderRadius: 1,
              "& .MuiLinearProgress-bar": {
                background: `linear-gradient(90deg, ${slide.gradFrom}, ${slide.gradTo})`,
                transition: playing ? "transform 0.05s linear !important" : "none !important",
              },
            }}
          />
        </Box>
      </Container>
    </Box>
  );
};

// ── TESTIMONIAL SLIDESHOW ─────────────────────────────────────────
const TestimonialSlideshow = () => {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!playing) { clearInterval(intervalRef.current); return; }
    intervalRef.current = setInterval(() => setCurrent(c => (c + 1) % testimonialSlides.length), 4500);
    return () => clearInterval(intervalRef.current);
  }, [current, playing]);

  const slide = testimonialSlides[current];

  return (
    <Box sx={{
      py: { xs: 8, md: 12 },
      borderTop: `1px solid ${alpha("#fff", 0.06)}`,
      position: "relative", overflow: "hidden",
      bgcolor: alpha("#0D1117", 0.4),
    }}>
      <GlowOrb color={slide.color} size={400} top="50%" left="50%"
        blur={250} opacity={0.07}
        sx={{ transform: "translate(-50%,-50%)", transition: "background 0.8s" }}
      />
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Box sx={{ textAlign: "center", mb: 7 }}>
          <Chip label="Client Voices" size="small" sx={{
            mb: 2, bgcolor: alpha("#EAB308", 0.1), color: "#EAB308",
            border: `1px solid ${alpha("#EAB308", 0.28)}`,
          }} />
          <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "3rem" }, letterSpacing: "-0.03em" }}>
            Results speak loudest.
          </Typography>
        </Box>

        <Grid container spacing={4} alignItems="center">
          {/* Main testimonial */}
          <Grid item xs={12} md={7}>
            <Box key={current} sx={{
              animation: "fadeSlideUp 0.6s cubic-bezier(0.22,1,0.36,1) both",
              "@keyframes fadeSlideUp": {
                from: { opacity: 0, transform: "translateY(20px)" },
                to: { opacity: 1, transform: "translateY(0)" },
              },
            }}>
              <FormatQuoteIcon sx={{ color: alpha(slide.color, 0.3), fontSize: 56, mb: 1 }} />
              <Typography variant="h5" sx={{
                fontSize: { xs: "1.15rem", md: "1.45rem" },
                lineHeight: 1.65, letterSpacing: "-0.015em", mb: 4, fontStyle: "italic",
                color: "text.primary",
              }}>
                "{slide.quote}"
              </Typography>

              <Box sx={{ display: "flex", alignItems: "center", gap: 2.5 }}>
                <Avatar sx={{
                  width: 52, height: 52, fontWeight: 800, fontSize: "1.1rem",
                  bgcolor: alpha(slide.color, 0.18), color: slide.color,
                  border: `2px solid ${alpha(slide.color, 0.3)}`,
                }}>
                  {slide.avatar}
                </Avatar>
                <Box>
                  <Typography variant="body1" sx={{ fontWeight: 700, mb: 0.2 }}>{slide.name}</Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>{slide.role}</Typography>
                  <Stack direction="row" spacing={0.3} sx={{ mt: 0.5 }}>
                    {Array(slide.rating).fill(0).map((_, i) => (
                      <StarIcon key={i} sx={{ color: "#EAB308", fontSize: 14 }} />
                    ))}
                  </Stack>
                </Box>
                <Box sx={{ ml: "auto" }}>
                  <Box sx={{
                    p: 2, borderRadius: 2, textAlign: "center",
                    bgcolor: alpha(slide.color, 0.08),
                    border: `1px solid ${alpha(slide.color, 0.2)}`,
                  }}>
                    <Typography variant="h5" sx={{
                      fontWeight: 800, letterSpacing: "-0.03em",
                      background: `linear-gradient(135deg, ${slide.color}, ${alpha(slide.color, 0.6)})`,
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    }}>
                      {slide.metric.val}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.68rem" }}>
                      {slide.metric.label}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Thumbnail stack */}
          <Grid item xs={12} md={5}>
            <Stack spacing={1.5}>
              {testimonialSlides.map((t, i) => (
                <Box
                  key={i}
                  onClick={() => { setPlaying(false); setCurrent(i); }}
                  sx={{
                    p: 2, borderRadius: 2, cursor: "pointer",
                    bgcolor: current === i ? alpha(t.color, 0.08) : alpha("#fff", 0.025),
                    border: `1px solid ${current === i ? alpha(t.color, 0.35) : alpha("#fff", 0.07)}`,
                    transition: "all 0.3s ease",
                    "&:hover": { bgcolor: alpha(t.color, 0.06), borderColor: alpha(t.color, 0.25) },
                    transform: current === i ? "translateX(4px)" : "none",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Avatar sx={{
                      width: 36, height: 36, fontWeight: 800, fontSize: "0.85rem",
                      bgcolor: alpha(t.color, 0.15), color: t.color,
                      border: current === i ? `2px solid ${alpha(t.color, 0.4)}` : "2px solid transparent",
                      transition: "border 0.3s",
                    }}>
                      {t.avatar}
                    </Avatar>
                    <Box sx={{ flex: 1, overflow: "hidden" }}>
                      <Typography variant="body2" sx={{ fontWeight: 700, fontSize: "0.82rem" }}>{t.name}</Typography>
                      <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.7rem" }}>{t.role}</Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: t.color, fontWeight: 700, fontSize: "0.78rem", whiteSpace: "nowrap" }}>
                      {t.metric.val}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          </Grid>
        </Grid>

        {/* Controls */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1.5, mt: 5 }}>
          <IconButton onClick={() => { setPlaying(false); setCurrent(c => (c - 1 + testimonialSlides.length) % testimonialSlides.length); }}
            size="small" sx={{
              color: "text.secondary", bgcolor: alpha("#fff", 0.05), border: `1px solid ${alpha("#fff", 0.1)}`,
              borderRadius: 1.5, width: 36, height: 36,
              "&:hover": { color: "white", bgcolor: alpha("#fff", 0.1) },
            }}>
            <ArrowBackIcon sx={{ fontSize: 16 }} />
          </IconButton>
          {testimonialSlides.map((_, i) => (
            <Box key={i} onClick={() => { setPlaying(false); setCurrent(i); }}
              sx={{
                width: current === i ? 28 : 8, height: 8, borderRadius: 4, cursor: "pointer",
                bgcolor: current === i ? slide.color : alpha("#fff", 0.2),
                transition: "all 0.35s ease",
                boxShadow: current === i ? `0 0 10px ${alpha(slide.color, 0.5)}` : "none",
              }}
            />
          ))}
          <IconButton onClick={() => { setPlaying(false); setCurrent(c => (c + 1) % testimonialSlides.length); }}
            size="small" sx={{
              color: "text.secondary", bgcolor: alpha("#fff", 0.05), border: `1px solid ${alpha("#fff", 0.1)}`,
              borderRadius: 1.5, width: 36, height: 36,
              "&:hover": { color: "white", bgcolor: alpha("#fff", 0.1) },
            }}>
            <ArrowForwardIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
};

// ── CASE STUDY SLIDESHOW ──────────────────────────────────────────
const CaseStudySlideshow = () => {
  const [current, setCurrent] = useState(0);
  const slide = caseStudySlides[current];

  return (
    <Box sx={{
      py: { xs: 8, md: 12 },
      borderTop: `1px solid ${alpha("#fff", 0.06)}`,
      position: "relative", overflow: "hidden",
    }}>
      <GlowOrb color="#FF6B35" size={300} top="-80px" right="-60px" blur={200} opacity={0.09} />
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", mb: 7, flexWrap: "wrap", gap: 3 }}>
          <Box>
            <Chip label="Case Studies" size="small" sx={{
              mb: 2, bgcolor: alpha("#00D4FF", 0.1), color: "#00D4FF",
              border: `1px solid ${alpha("#00D4FF", 0.28)}`,
            }} />
            <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "3rem" }, letterSpacing: "-0.03em" }}>
              Proof in the numbers.
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            {caseStudySlides.map((s, i) => (
              <Button
                key={i}
                onClick={() => setCurrent(i)}
                size="small"
                sx={{
                  borderRadius: 2, px: 2, py: 0.8,
                  fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.78rem",
                  bgcolor: current === i ? alpha(s.color, 0.15) : alpha("#fff", 0.04),
                  color: current === i ? s.color : "text.secondary",
                  border: `1px solid ${current === i ? alpha(s.color, 0.35) : alpha("#fff", 0.08)}`,
                  "&:hover": { bgcolor: alpha(s.color, 0.1), color: s.color },
                  transition: "all 0.25s",
                }}
              >
                {s.brand}
              </Button>
            ))}
          </Stack>
        </Box>

        <Box key={current} sx={{
          animation: "fadeScale 0.55s cubic-bezier(0.22,1,0.36,1) both",
          "@keyframes fadeScale": {
            from: { opacity: 0, transform: "scale(0.98)" },
            to: { opacity: 1, transform: "scale(1)" },
          },
        }}>
          <Grid container spacing={3}>
            {/* Left: Story */}
            <Grid item xs={12} md={7}>
              <Box sx={{
                p: { xs: 3, md: 4 }, borderRadius: 3, height: "100%",
                bgcolor: alpha(slide.color, 0.05),
                border: `1px solid ${alpha(slide.color, 0.2)}`,
              }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
                  <Avatar sx={{
                    width: 52, height: 52, fontWeight: 800, fontSize: "1.2rem",
                    bgcolor: alpha(slide.color, 0.2), color: slide.color,
                    border: `2px solid ${alpha(slide.color, 0.35)}`,
                  }}>
                    {slide.avatar}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 800, fontSize: "1.05rem" }}>{slide.brand}</Typography>
                    <Chip label={slide.industry} size="small" sx={{
                      bgcolor: alpha(slide.color, 0.1), color: slide.color,
                      fontSize: "0.68rem", height: 20, fontWeight: 600,
                      border: `1px solid ${alpha(slide.color, 0.25)}`,
                    }} />
                  </Box>
                </Box>

                {[
                  { label: "The Challenge", text: slide.challenge, color: "#EC4899" },
                  { label: "Our Solution", text: slide.solution, color: "#00D4FF" },
                ].map((section, i) => (
                  <Box key={i} sx={{ mb: 2.5 }}>
                    <Typography variant="caption" sx={{
                      color: section.color, fontWeight: 700, textTransform: "uppercase",
                      letterSpacing: "0.08em", fontSize: "0.65rem", display: "block", mb: 0.8,
                    }}>
                      {section.label}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.8, fontSize: "0.88rem" }}>
                      {section.text}
                    </Typography>
                  </Box>
                ))}

                <Button variant="text" endIcon={<EastIcon sx={{ fontSize: 15 }} />} sx={{
                  color: slide.color, fontWeight: 700, fontSize: "0.82rem",
                  bgcolor: alpha(slide.color, 0.08), borderRadius: 1.5, px: 2, py: 0.8,
                  "&:hover": { bgcolor: alpha(slide.color, 0.16) },
                }}>
                  Read full case study
                </Button>
              </Box>
            </Grid>

            {/* Right: Results */}
            <Grid item xs={12} md={5}>
              <Box sx={{
                p: { xs: 3, md: 4 }, borderRadius: 3, height: "100%",
                bgcolor: alpha("#fff", 0.025),
                border: `1px solid ${alpha("#fff", 0.08)}`,
                display: "flex", flexDirection: "column",
              }}>
                <Typography variant="caption" sx={{
                  color: "text.secondary", fontWeight: 700, textTransform: "uppercase",
                  letterSpacing: "0.08em", fontSize: "0.65rem", display: "block", mb: 3,
                }}>
                  Key Results
                </Typography>

                {/* Hero result */}
                <Box sx={{
                  textAlign: "center", py: 3, mb: 3, borderRadius: 2,
                  bgcolor: alpha(slide.color, 0.08), border: `1px solid ${alpha(slide.color, 0.2)}`,
                }}>
                  <Typography variant="h3" sx={{
                    fontWeight: 800, letterSpacing: "-0.04em",
                    background: `linear-gradient(135deg, ${slide.color}, ${alpha(slide.color, 0.6)})`,
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    fontSize: "2.4rem",
                  }}>
                    {slide.result}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>{slide.resultSub}</Typography>
                </Box>

                {slide.metrics.map((m, i) => (
                  <Box key={i} sx={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    py: 1.5, borderBottom: i < slide.metrics.length - 1 ? `1px solid ${alpha("#fff", 0.05)}` : "none",
                  }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                      <CheckCircleIcon sx={{ color: m.color, fontSize: 16 }} />
                      <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.85rem" }}>{m.label}</Typography>
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 800, color: m.color, fontSize: "0.95rem" }}>{m.change}</Typography>
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Pagination dots */}
        <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mt: 5 }}>
          {caseStudySlides.map((s, i) => (
            <Box key={i} onClick={() => setCurrent(i)} sx={{
              width: current === i ? 32 : 8, height: 8, borderRadius: 4, cursor: "pointer",
              bgcolor: current === i ? s.color : alpha("#fff", 0.2),
              transition: "all 0.35s ease",
              boxShadow: current === i ? `0 0 10px ${alpha(s.color, 0.5)}` : "none",
            }} />
          ))}
        </Box>
      </Container>
    </Box>
  );
};

// ── SERVICE TICKER ────────────────────────────────────────────────
const ServiceTicker = () => {
  const services = [
    { label: "SEO Strategy", icon: <SearchIcon sx={{ fontSize: 16 }} />, color: "#FF6B35" },
    { label: "Paid Campaigns", icon: <CampaignIcon sx={{ fontSize: 16 }} />, color: "#00D4FF" },
    { label: "Social Growth", icon: <ShareIcon sx={{ fontSize: 16 }} />, color: "#A855F7" },
    { label: "Analytics & CRO", icon: <BarChartIcon sx={{ fontSize: 16 }} />, color: "#22C55E" },
    { label: "Content Engine", icon: <AutoAwesomeIcon sx={{ fontSize: 16 }} />, color: "#EAB308" },
    { label: "Growth Hacking", icon: <TrendingUpIcon sx={{ fontSize: 16 }} />, color: "#EC4899" },
  ];
  const doubled = [...services, ...services, ...services];

  return (
    <Box sx={{
      overflow: "hidden",
      borderTop: `1px solid ${alpha("#fff", 0.07)}`,
      borderBottom: `1px solid ${alpha("#fff", 0.07)}`,
      bgcolor: alpha("#0D1117", 0.5),
      py: 1.5,
    }}>
      <Box sx={{
        display: "flex", gap: 2,
        animation: "ticker 22s linear infinite",
        width: "max-content",
        "@keyframes ticker": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-33.33%)" },
        },
        "&:hover": { animationPlayState: "paused" },
      }}>
        {doubled.map((s, i) => (
          <Box key={i} sx={{
            display: "flex", alignItems: "center", gap: 1, px: 2.5, py: 0.8,
            borderRadius: 2, border: `1px solid ${alpha(s.color, 0.2)}`,
            bgcolor: alpha(s.color, 0.06), whiteSpace: "nowrap", flexShrink: 0,
            cursor: "default",
            "&:hover": { bgcolor: alpha(s.color, 0.12), borderColor: alpha(s.color, 0.4) },
            transition: "all 0.2s",
          }}>
            <Box sx={{ color: s.color, display: "flex" }}>{s.icon}</Box>
            <Typography variant="caption" sx={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.78rem", color: "text.primary" }}>
              {s.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

// ── ROOT EXPORT ───────────────────────────────────────────────────
export default function DiclевSlideshow() {
  return (
    <ThemeProvider theme={theme}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />

      <Box sx={{ bgcolor: "background.default", minHeight: "100vh", overflow: "hidden" }}>

        {/* Minimal brand bar */}
        <Box sx={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          bgcolor: alpha("#050810", 0.85), backdropFilter: "blur(20px)",
          borderBottom: `1px solid ${alpha("#ffffff", 0.07)}`,
          py: 1.5, px: { xs: 3, md: 6 },
          display: "flex", alignItems: "center", gap: 1.5,
        }}>
          <Box sx={{
            width: 34, height: 34, borderRadius: 1.5,
            background: "linear-gradient(135deg, #FF6B35, #FF3366)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 14px rgba(255,107,53,0.4)",
          }}>
            <BoltIcon sx={{ color: "white", fontSize: 18 }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: "-0.03em", fontSize: "1.1rem" }}>
            diclev
          </Typography>
          <Typography variant="caption" sx={{ color: alpha("#FF6B35", 0.75), fontFamily: "'DM Sans'", fontWeight: 500, fontSize: "0.62rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            digital marketing
          </Typography>
        </Box>

        {/* ① Hero Slideshow */}
        <Box sx={{ pt: "56px" }}>
          <HeroSlideshow />
        </Box>

        {/* ② Service Ticker */}
        <ServiceTicker />

        {/* ③ Testimonial Slideshow */}
        <TestimonialSlideshow />

        {/* ④ Case Study Slideshow */}
        <CaseStudySlideshow />

        {/* ⑤ Final CTA */}
        <Box sx={{ py: { xs: 8, md: 10 }, borderTop: `1px solid ${alpha("#fff", 0.06)}` }}>
          <Container maxWidth="md">
            <Box sx={{
              textAlign: "center", p: { xs: 5, md: 8 }, borderRadius: 4,
              border: `1px solid ${alpha("#FF6B35", 0.2)}`, position: "relative", overflow: "hidden",
              background: `radial-gradient(ellipse at 50% 0%, ${alpha("#FF6B35", 0.1)} 0%, transparent 65%)`,
            }}>
              <GlowOrb color="#FF6B35" size={200} top="-50px" left="50%" blur={120} opacity={0.22} />
              <AutoAwesomeIcon sx={{ color: "#FF6B35", fontSize: 44, mb: 2 }} />
              <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "3rem" }, letterSpacing: "-0.03em", mb: 2, lineHeight: 1.15 }}>
                Ready to write your<br />
                <Box component="span" sx={{
                  background: "linear-gradient(90deg, #FF6B35, #FF3366)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                }}>
                  own growth story?
                </Box>
              </Typography>
              <Typography variant="body1" sx={{ color: "text.secondary", mb: 5, maxWidth: 460, mx: "auto", lineHeight: 1.85 }}>
                Book a free 30-minute strategy call. No pitch decks — just an honest look at your biggest growth opportunity.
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
                  "&:hover": { borderColor: alpha("#fff", 0.4) },
                }}>
                  View All Case Studies
                </Button>
              </Stack>
            </Box>
          </Container>
        </Box>

      </Box>
    </ThemeProvider>
  );
}