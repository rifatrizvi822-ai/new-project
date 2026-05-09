import { useState, useEffect, useRef } from "react";
import {
  Box, Typography, Button, Container, Grid, Card, CardContent,
  AppBar, Toolbar, IconButton, Chip, Avatar, Divider, Stack,
  useMediaQuery
} from "@mui/material";
import { createTheme, ThemeProvider, alpha } from "@mui/material/styles";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import BoltIcon from "@mui/icons-material/Bolt";
import BarChartIcon from "@mui/icons-material/BarChart";
import CampaignIcon from "@mui/icons-material/Campaign";
import SearchIcon from "@mui/icons-material/Search";
import ShareIcon from "@mui/icons-material/Share";
import MenuIcon from "@mui/icons-material/Menu";
import StarIcon from "@mui/icons-material/Star";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EastIcon from "@mui/icons-material/East";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#3f35ff" },
    secondary: { main: "#00D4FF" },
    background: { default: "#050810", paper: "#2e78e8" },
    text: { primary: "#F0F4FF", secondary: "#8892A4" },
  },
  typography: {
    fontFamily: "'Syne', sans-serif",
    h1: { fontFamily: "'Syne', sans-serif", fontWeight: 800 },
    h2: { fontFamily: "'Syne', sans-serif", fontWeight: 700 },
    h3: { fontFamily: "'Syne', sans-serif", fontWeight: 700 },
    h4: { fontFamily: "'Syne', sans-serif", fontWeight: 600 },
    body1: { fontFamily: "'DM Sans', sans-serif" },
    body2: { fontFamily: "'DM Sans', sans-serif" },
    button: { fontFamily: "'Syne', sans-serif", fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 2, textTransform: "none", letterSpacing: "0.02em" },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 4, backgroundImage: "none" },
      },
    },
  },
});

const GlowDot = ({ color, size, top, left, right, bottom, blur }) => (
  <Box sx={{
    position: "absolute", width: size, height: size, borderRadius: "50%",
    background: color, filter: `blur(${blur || size * 2}px)`,
    top, left, right, bottom, pointerEvents: "none", zIndex: 0,
  }} />
);

const AnimatedCounter = ({ target, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const duration = 1800;
        const step = (timestamp) => {
          if (!start) start = timestamp;
          const progress = Math.min((timestamp - start) / duration, 1);
          setCount(Math.floor(progress * target));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
};

const services = [
  { icon: <SearchIcon sx={{ fontSize: 32 }} />, title: "SEO Strategy", desc: "Dominate search rankings with data-driven optimization that puts you miles ahead of competition.", color: "#FF6B35" },
  { icon: <CampaignIcon sx={{ fontSize: 32 }} />, title: "Paid Campaigns", desc: "Precision-targeted ads across Google, Meta & beyond that convert browsers into loyal buyers.", color: "#00D4FF" },
  { icon: <ShareIcon sx={{ fontSize: 32 }} />, title: "Social Growth", desc: "Build communities that obsess over your brand and drive organic word-of-mouth at scale.", color: "#A855F7" },
  { icon: <BarChartIcon sx={{ fontSize: 32 }} />, title: "Analytics & Insight", desc: "Real-time dashboards and predictive analytics so you always know what moves the needle.", color: "#22C55E" },
  { icon: <BoltIcon sx={{ fontSize: 32 }} />, title: "Content Engine", desc: "High-velocity content that ranks, resonates, and relentlessly builds your authority online.", color: "#EAB308" },
  { icon: <TrendingUpIcon sx={{ fontSize: 32 }} />, title: "Growth Hacking", desc: "Unconventional experiments and rapid iteration to unlock explosive user acquisition.", color: "#EC4899" },
];

const stats = [
  { value: 500, suffix: "+", label: "Brands Scaled" },
  { value: 12, suffix: "x", label: "Avg. ROI Delivered" },
  { value: 98, suffix: "%", label: "Client Retention" },
  { value: 8, suffix: "yr", label: "Years of Mastery" },
];

const testimonials = [
  { name: "Priya Sharma", role: "CMO, NovaTech", text: "Diclev transformed our digital presence completely. Revenue up 340% in 6 months — results we never imagined.", avatar: "P", rating: 5 },
  { name: "James Okafor", role: "Founder, Bloom Co.", text: "The team's strategic depth is unmatched. They don't just run campaigns — they build growth machines.", avatar: "J", rating: 5 },
  { name: "Aryan Mehta", role: "VP Marketing, Finrise", text: "From zero to market leader in our niche. Diclev's SEO strategy alone paid for itself 20 times over.", avatar: "A", rating: 5 },
];

const navLinks = ["Services", "Work", "About", "Insights", "Pricing"];

export default function DiclевHomepage() {
  const [scrolled, setScrolled] = useState(false);
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ bgcolor: "background.default", minHeight: "100vh", overflow: "hidden" }}>
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />

        {/* NAV */}
        <AppBar position="fixed" elevation={0} sx={{
          bgcolor: scrolled ? alpha("#050810", 0.92) : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? `1px solid ${alpha("#ffffff", 0.06)}` : "none",
          transition: "all 0.4s ease",
        }}>
          <Toolbar sx={{ py: 1.5, px: { xs: 2, md: 6 } }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, flex: 1 }}>
              <Box sx={{
                width: 36, height: 36, borderRadius: 1.5,
                background: "linear-gradient(135deg, #25e0e6 0%, #5f33ff 100%)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <BoltIcon sx={{ color: "white", fontSize: 20 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: "-0.02em", color: "white" }}>
                diclev
              </Typography>
            </Box>
            {!isMobile && (
              <Stack direction="row" spacing={4} sx={{ flex: 1, justifyContent: "center" }}>
                {navLinks.map(link => (
                  <Typography key={link} variant="body2" sx={{
                    color: "text.secondary", cursor: "pointer", fontSize: "0.875rem", fontWeight: 500,
                    "&:hover": { color: "white" }, transition: "color 0.2s",
                  }}>{link}</Typography>
                ))}
              </Stack>
            )}
            <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-end", gap: 1.5 }}>
              {!isMobile && (
                <Button variant="text" sx={{ color: "text.secondary", "&:hover": { color: "white" } }}>
                  Log in
                </Button>
              )}
              <Button variant="contained" size="small" sx={{
                background: "linear-gradient(135deg, #3f35ff, #15d0f6)",
                px: 2.5, boxShadow: "0 0 20px rgba(255,107,53,0.35)",
                "&:hover": { boxShadow: "0 0 30px rgba(255,107,53,0.55)" },
              }}>
                Get Started
              </Button>
              {isMobile && <IconButton sx={{ color: "white" }}><MenuIcon /></IconButton>}
            </Box>
          </Toolbar>
        </AppBar>

        {/* HERO */}
        <Box sx={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", pt: 10 }}>
          <GlowDot color="#4957f1" size={400} top="-100px" left="-100px" blur={200} />
          <GlowDot color="#00D4FF" size={300} top="200px" right="-80px" blur={180} />
          <GlowDot color="#55f7b4" size={250} bottom="0" left="40%" blur={150} />

          {/* Grid overlay */}
          <Box sx={{
            position: "absolute", inset: 0, zIndex: 0,
            backgroundImage: `linear-gradient(${alpha("#ffffff", 0.03)} 1px, transparent 1px), linear-gradient(90deg, ${alpha("#ffffff", 0.03)} 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }} />

          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, py: 10 }}>
            <Box sx={{ maxWidth: 800, mx: "auto", textAlign: "center" }}>
              <Chip label="🚀 Award-Winning Digital Agency" size="small" sx={{
                mb: 4, bgcolor: alpha("#FF6B35", 0.12), color: "#FF6B35",
                border: `1px solid ${alpha("#FF6B35", 0.3)}`, fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.78rem", fontWeight: 500,
              }} />

              <Typography variant="h1" sx={{
                fontSize: { xs: "2.8rem", md: "5rem", lg: "6rem" },
                lineHeight: 1.0, letterSpacing: "-0.04em", mb: 3,
                background: "linear-gradient(135deg, #F0F4FF 0%, #8892A4 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>
                Growth that
                <Box component="span" sx={{
                  display: "block",
                  background: "linear-gradient(90deg, #FF6B35, #FF3366, #A855F7)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                }}>
                  rewrites rules.
                </Box>
              </Typography>

              <Typography variant="body1" sx={{
                fontSize: { xs: "1rem", md: "1.2rem" }, color: "text.secondary",
                lineHeight: 1.8, mb: 5, maxWidth: 560, mx: "auto",
              }}>
                Diclev is the digital marketing partner brands choose when good enough isn't an option. We engineer growth systems that compound over time.
              </Typography>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
                <Button variant="contained" size="large" endIcon={<EastIcon />} sx={{
                  background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                  px: 4, py: 1.8, fontSize: "1rem",
                  boxShadow: "0 8px 32px rgba(255,107,53,0.4)",
                  "&:hover": { boxShadow: "0 12px 40px rgba(255,107,53,0.6)", transform: "translateY(-2px)" },
                  transition: "all 0.3s ease",
                }}>
                  Launch Your Growth
                </Button>
                <Button variant="outlined" size="large" sx={{
                  borderColor: alpha("#ffffff", 0.2), color: "text.primary", px: 4, py: 1.8, fontSize: "1rem",
                  "&:hover": { borderColor: alpha("#ffffff", 0.5), bgcolor: alpha("#ffffff", 0.04) },
                }}>
                  View Case Studies
                </Button>
              </Stack>

              {/* Trust bar */}
              <Box sx={{ mt: 8, display: "flex", alignItems: "center", justifyContent: "center", gap: 1, flexWrap: "wrap" }}>
                <Stack direction="row" spacing={-1}>
                  {["A", "B", "C", "D", "E"].map((l, i) => (
                    <Avatar key={i} sx={{
                      width: 32, height: 32, fontSize: "0.75rem", fontWeight: 700,
                      border: "2px solid #050810",
                      bgcolor: ["#FF6B35","#00D4FF","#A855F7","#22C55E","#EAB308"][i],
                    }}>{l}</Avatar>
                  ))}
                </Stack>
                <Stack direction="row" spacing={0.3} sx={{ ml: 1 }}>
                  {[1,2,3,4,5].map(i => <StarIcon key={i} sx={{ color: "#EAB308", fontSize: 16 }} />)}
                </Stack>
                <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.8rem" }}>
                  Trusted by <Box component="span" sx={{ color: "white", fontWeight: 600 }}>500+ brands</Box> globally
                </Typography>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* STATS */}
        <Box sx={{ borderTop: `1px solid ${alpha("#ffffff", 0.06)}`, borderBottom: `1px solid ${alpha("#ffffff", 0.06)}`, py: 6, bgcolor: alpha("#ffffff", 0.015) }}>
          <Container maxWidth="lg">
            <Grid container spacing={2}>
              {stats.map((s, i) => (
                <Grid item xs={6} md={3} key={i}>
                  <Box sx={{ textAlign: "center", py: 2 }}>
                    <Typography variant="h2" sx={{
                      fontSize: { xs: "2.5rem", md: "3.5rem" }, letterSpacing: "-0.04em",
                      background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    }}>
                      <AnimatedCounter target={s.value} suffix={s.suffix} />
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5, fontSize: "0.9rem" }}>
                      {s.label}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* SERVICES */}
        <Box sx={{ py: 12, position: "relative" }}>
          <GlowDot color="#00D4FF" size={300} top="50%" left="-100px" blur={200} />
          <Container maxWidth="lg">
            <Box sx={{ mb: 8, maxWidth: 600 }}>
              <Chip label="What We Do" size="small" sx={{
                mb: 2, bgcolor: alpha("#00D4FF", 0.1), color: "#00D4FF",
                border: `1px solid ${alpha("#00D4FF", 0.25)}`,
              }} />
              <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "3rem" }, letterSpacing: "-0.03em", mb: 2 }}>
                Full-spectrum<br />digital dominance.
              </Typography>
              <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.8 }}>
                Every channel. Every touchpoint. One cohesive strategy that makes your brand impossible to ignore.
              </Typography>
            </Box>

            <Grid container spacing={2.5}>
              {services.map((s, i) => (
                <Grid item xs={12} sm={6} lg={4} key={i}>
                  <Card sx={{
                    bgcolor: alpha("#ffffff", 0.03), border: `1px solid ${alpha("#ffffff", 0.07)}`,
                    height: "100%", cursor: "pointer",
                    transition: "all 0.35s ease",
                    "&:hover": {
                      bgcolor: alpha(s.color, 0.06),
                      borderColor: alpha(s.color, 0.3),
                      transform: "translateY(-4px)",
                      boxShadow: `0 20px 60px ${alpha(s.color, 0.15)}`,
                    },
                  }}>
                    <CardContent sx={{ p: 3.5 }}>
                      <Box sx={{
                        width: 60, height: 60, borderRadius: 2, mb: 3,
                        bgcolor: alpha(s.color, 0.12), display: "flex",
                        alignItems: "center", justifyContent: "center",
                        color: s.color,
                      }}>
                        {s.icon}
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5, fontSize: "1.1rem" }}>
                        {s.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.8, fontSize: "0.9rem" }}>
                        {s.desc}
                      </Typography>
                      <Box sx={{ mt: 3, display: "flex", alignItems: "center", gap: 0.5, color: s.color, fontSize: "0.85rem", fontFamily: "'Syne', sans-serif", fontWeight: 600 }}>
                        Learn more <ArrowForwardIcon sx={{ fontSize: 16 }} />
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* WHY DICLEV */}
        <Box sx={{ py: 12, bgcolor: alpha("#ffffff", 0.015), borderTop: `1px solid ${alpha("#ffffff", 0.06)}` }}>
          <Container maxWidth="lg">
            <Grid container spacing={8} alignItems="center">
              <Grid item xs={12} md={5}>
                <Chip label="Why Diclev" size="small" sx={{
                  mb: 2, bgcolor: alpha("#A855F7", 0.1), color: "#A855F7",
                  border: `1px solid ${alpha("#A855F7", 0.25)}`,
                }} />
                <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "2.8rem" }, letterSpacing: "-0.03em", mb: 3, lineHeight: 1.15 }}>
                  Not an agency.<br />A growth engine.
                </Typography>
                <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.9, mb: 4 }}>
                  Most agencies report on vanity metrics. Diclev builds compounding growth systems — strategies that get smarter and more effective with every campaign cycle.
                </Typography>
                {[
                  "Strategy rooted in data, not guesswork",
                  "Dedicated growth team, not account managers",
                  "Weekly performance reviews and pivots",
                  "Transparent pricing, zero hidden fees",
                ].map((item, i) => (
                  <Box key={i} sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, mb: 1.5 }}>
                    <CheckCircleIcon sx={{ color: "#22C55E", fontSize: 20, mt: 0.2, flexShrink: 0 }} />
                    <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7 }}>{item}</Typography>
                  </Box>
                ))}
                <Button variant="contained" endIcon={<EastIcon />} sx={{
                  mt: 4, background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                  px: 3.5, py: 1.5,
                  boxShadow: "0 8px 24px rgba(255,107,53,0.35)",
                  "&:hover": { boxShadow: "0 12px 32px rgba(255,107,53,0.5)", transform: "translateY(-2px)" },
                  transition: "all 0.3s",
                }}>
                  Our Approach
                </Button>
              </Grid>
              <Grid item xs={12} md={7}>
                <Box sx={{ position: "relative" }}>
                  {/* Dashboard mockup */}
                  <Box sx={{
                    bgcolor: alpha("#0D1117", 0.9), borderRadius: 3,
                    border: `1px solid ${alpha("#ffffff", 0.1)}`,
                    p: 3, boxShadow: "0 40px 80px rgba(0,0,0,0.5)",
                  }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
                      {["#FF5F57","#FFBD2E","#28CA41"].map((c,i) => (
                        <Box key={i} sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: c }} />
                      ))}
                      <Box sx={{ ml: 1, flex: 1, height: 20, borderRadius: 1, bgcolor: alpha("#ffffff", 0.05) }} />
                    </Box>
                    <Typography variant="caption" sx={{ color: "text.secondary", fontFamily: "'DM Sans'" }}>
                      CAMPAIGN OVERVIEW — Q1 2025
                    </Typography>
                    <Box sx={{ display: "flex", gap: 2, mt: 2, mb: 3 }}>
                      {[
                        { label: "Total Reach", val: "2.4M", color: "#FF6B35", change: "+28%" },
                        { label: "Conversions", val: "18.7K", color: "#00D4FF", change: "+41%" },
                        { label: "ROAS", val: "9.2x", color: "#22C55E", change: "+65%" },
                      ].map((m, i) => (
                        <Box key={i} sx={{
                          flex: 1, bgcolor: alpha(m.color, 0.08), borderRadius: 2,
                          p: 2, border: `1px solid ${alpha(m.color, 0.2)}`,
                        }}>
                          <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 0.5 }}>
                            {m.label}
                          </Typography>
                          <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary", fontSize: "1.1rem" }}>
                            {m.val}
                          </Typography>
                          <Typography variant="caption" sx={{ color: m.color, fontWeight: 600 }}>
                            {m.change}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                    {/* Bar chart visual */}
                    <Box sx={{ display: "flex", alignItems: "flex-end", gap: 1, height: 80, px: 1 }}>
                      {[40, 55, 70, 50, 80, 65, 90, 72, 95, 85, 100, 88].map((h, i) => (
                        <Box key={i} sx={{
                          flex: 1, height: `${h}%`, borderRadius: "3px 3px 0 0",
                          background: i === 10
                            ? "linear-gradient(180deg, #FF6B35, #FF3366)"
                            : alpha("#FF6B35", 0.25 + i * 0.04),
                        }} />
                      ))}
                    </Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
                      {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((m,i) => (
                        <Typography key={i} variant="caption" sx={{ color: "text.secondary", fontSize: "0.55rem" }}>{m}</Typography>
                      ))}
                    </Box>
                  </Box>

                  {/* Floating badge */}
                  <Box sx={{
                    position: "absolute", bottom: -20, right: -20,
                    bgcolor: alpha("#050810", 0.95), backdropFilter: "blur(10px)",
                    border: `1px solid ${alpha("#22C55E", 0.3)}`, borderRadius: 2,
                    p: 2, boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
                  }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                      <Box sx={{
                        width: 36, height: 36, borderRadius: 1.5,
                        bgcolor: alpha("#22C55E", 0.15),
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        <AutoAwesomeIcon sx={{ color: "#22C55E", fontSize: 18 }} />
                      </Box>
                      <Box>
                        <Typography variant="caption" sx={{ color: "text.secondary", display: "block", fontSize: "0.7rem" }}>Revenue Impact</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: "#22C55E" }}>+$1.2M this quarter</Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* TESTIMONIALS */}
        <Box sx={{ py: 12, position: "relative" }}>
          <GlowDot color="#FF3366" size={250} bottom="100px" right="-50px" blur={180} />
          <Container maxWidth="lg">
            <Box sx={{ textAlign: "center", mb: 8 }}>
              <Chip label="Client Love" size="small" sx={{
                mb: 2, bgcolor: alpha("#EAB308", 0.1), color: "#EAB308",
                border: `1px solid ${alpha("#EAB308", 0.25)}`,
              }} />
              <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "3rem" }, letterSpacing: "-0.03em" }}>
                Results speak loudest.
              </Typography>
            </Box>
            <Grid container spacing={3}>
              {testimonials.map((t, i) => (
                <Grid item xs={12} md={4} key={i}>
                  <Card sx={{
                    bgcolor: alpha("#ffffff", 0.03), border: `1px solid ${alpha("#ffffff", 0.08)}`,
                    height: "100%", p: 0.5,
                    "&:hover": { borderColor: alpha("#FF6B35", 0.2), bgcolor: alpha("#FF6B35", 0.03) },
                    transition: "all 0.3s",
                  }}>
                    <CardContent sx={{ p: 3.5 }}>
                      <Stack direction="row" spacing={0.3} sx={{ mb: 3 }}>
                        {Array(t.rating).fill(0).map((_, j) => (
                          <StarIcon key={j} sx={{ color: "#EAB308", fontSize: 16 }} />
                        ))}
                      </Stack>
                      <Typography variant="body1" sx={{ color: "text.primary", lineHeight: 1.8, mb: 3, fontSize: "0.95rem", fontStyle: "italic" }}>
                        "{t.text}"
                      </Typography>
                      <Divider sx={{ borderColor: alpha("#ffffff", 0.06), mb: 3 }} />
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Avatar sx={{
                          bgcolor: ["#FF6B35","#00D4FF","#A855F7"][i],
                          width: 44, height: 44, fontWeight: 700, fontSize: "1rem",
                        }}>{t.avatar}</Avatar>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 700 }}>{t.name}</Typography>
                          <Typography variant="caption" sx={{ color: "text.secondary" }}>{t.role}</Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* CTA SECTION */}
        <Box sx={{ py: 12 }}>
          <Container maxWidth="md">
            <Box sx={{
              textAlign: "center", p: { xs: 5, md: 8 },
              borderRadius: 4, position: "relative", overflow: "hidden",
              border: `1px solid ${alpha("#FF6B35", 0.2)}`,
              background: `radial-gradient(ellipse at center, ${alpha("#FF6B35", 0.08)} 0%, transparent 70%)`,
            }}>
              <GlowDot color="#FF6B35" size={200} top="-50px" left="50%" blur={120} />
              <AutoAwesomeIcon sx={{ color: "#FF6B35", fontSize: 36, mb: 2 }} />
              <Typography variant="h2" sx={{
                fontSize: { xs: "2rem", md: "3rem" }, letterSpacing: "-0.03em", mb: 2,
              }}>
                Ready to grow<br />without limits?
              </Typography>
              <Typography variant="body1" sx={{ color: "text.secondary", mb: 5, lineHeight: 1.8, maxWidth: 480, mx: "auto" }}>
                Book a free 30-minute strategy call. No fluff, no pitch decks — just an honest look at what's holding your growth back.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
                <Button variant="contained" size="large" endIcon={<EastIcon />} sx={{
                  background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                  px: 5, py: 1.8, fontSize: "1rem",
                  boxShadow: "0 8px 32px rgba(255,107,53,0.45)",
                  "&:hover": { boxShadow: "0 16px 48px rgba(255,107,53,0.65)", transform: "translateY(-3px)" },
                  transition: "all 0.3s",
                }}>
                  Book Free Strategy Call
                </Button>
                <Button variant="outlined" size="large" sx={{
                  borderColor: alpha("#ffffff", 0.2), color: "text.primary", px: 4, py: 1.8,
                  "&:hover": { borderColor: alpha("#ffffff", 0.4) },
                }}>
                  See Pricing
                </Button>
              </Stack>
            </Box>
          </Container>
        </Box>

        {/* FOOTER */}
        <Box sx={{ borderTop: `1px solid ${alpha("#ffffff", 0.06)}`, py: 6, bgcolor: alpha("#ffffff", 0.01) }}>
          <Container maxWidth="lg">
            <Grid container spacing={4} justifyContent="space-between" alignItems="flex-start">
              <Grid item xs={12} md={4}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                  <Box sx={{
                    width: 32, height: 32, borderRadius: 1.5,
                    background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <BoltIcon sx={{ color: "white", fontSize: 18 }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>diclev</Typography>
                </Box>
                <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.8, maxWidth: 280 }}>
                  Engineering growth systems for ambitious brands. Your competition won't see it coming.
                </Typography>
              </Grid>
              {[
                { heading: "Services", links: ["SEO Strategy", "Paid Ads", "Social Media", "Analytics", "Content"] },
                { heading: "Company", links: ["About", "Case Studies", "Careers", "Blog", "Contact"] },
                { heading: "Legal", links: ["Privacy Policy", "Terms of Use", "Cookie Policy"] },
              ].map((col, i) => (
                <Grid item xs={6} md={2} key={i}>
                  <Typography variant="body2" sx={{ fontWeight: 700, mb: 2, fontSize: "0.8rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "text.secondary" }}>
                    {col.heading}
                  </Typography>
                  {col.links.map(link => (
                    <Typography key={link} variant="body2" sx={{
                      color: "text.secondary", mb: 1, cursor: "pointer", fontSize: "0.875rem",
                      "&:hover": { color: "white" }, transition: "color 0.2s",
                    }}>{link}</Typography>
                  ))}
                </Grid>
              ))}
            </Grid>
            <Divider sx={{ borderColor: alpha("#ffffff", 0.06), my: 4 }} />
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                © 2025 Diclev Digital. All rights reserved.
              </Typography>
              <Typography variant="caption" sx={{ color: alpha("#ffffff", 0.3) }}>
                Crafted with precision. Powered by ambition.
              </Typography>
            </Box>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}