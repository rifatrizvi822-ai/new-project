import { useState, useEffect, useRef } from "react";
import {
  Box, Typography, Button, Container, Grid, Card, CardContent,
  Avatar, Chip, Stack, Divider, IconButton, LinearProgress,
} from "@mui/material";
import { createTheme, ThemeProvider, alpha } from "@mui/material/styles";
import EastIcon from "@mui/icons-material/East";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import FavoriteIcon from "@mui/icons-material/Favorite";
import EmojiObjectsIcon from "@mui/icons-material/EmojiObjects";
import HandshakeIcon from "@mui/icons-material/Handshake";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import BoltIcon from "@mui/icons-material/Bolt";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import GroupsIcon from "@mui/icons-material/Groups";
import PublicIcon from "@mui/icons-material/Public";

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
    h1: { fontFamily: "'Syne', sans-serif", fontWeight: 800 },
    h2: { fontFamily: "'Syne', sans-serif", fontWeight: 700 },
    h3: { fontFamily: "'Syne', sans-serif", fontWeight: 700 },
    h4: { fontFamily: "'Syne', sans-serif", fontWeight: 600 },
    body1: { fontFamily: "'DM Sans', sans-serif" },
    body2: { fontFamily: "'DM Sans', sans-serif" },
    button: { fontFamily: "'Syne', sans-serif", fontWeight: 600 },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 2, textTransform: "none", letterSpacing: "0.02em" } } },
    MuiCard: { styleOverrides: { root: { borderRadius: 3, backgroundImage: "none" } } },
    MuiLinearProgress: { styleOverrides: { root: { borderRadius: 4, height: 6 } } },
  },
});

const GlowOrb = ({ color, size, top, left, right, bottom, blur }) => (
  <Box sx={{
    position: "absolute", width: size, height: size, borderRadius: "50%",
    background: color, filter: `blur(${blur || size * 2}px)`,
    top, left, right, bottom, pointerEvents: "none", zIndex: 0, opacity: 0.6,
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
        const step = (ts) => {
          if (!start) start = ts;
          const p = Math.min((ts - start) / 1600, 1);
          setCount(Math.floor(p * target));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
};

const SkillBar = ({ label, value, color }) => {
  const [animated, setAnimated] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true); }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <Box ref={ref} sx={{ mb: 2.5 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 600, fontSize: "0.85rem" }}>{label}</Typography>
        <Typography variant="body2" sx={{ color, fontWeight: 700, fontSize: "0.85rem" }}>{value}%</Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={animated ? value : 0}
        sx={{
          bgcolor: alpha(color, 0.12),
          "& .MuiLinearProgress-bar": {
            background: `linear-gradient(90deg, ${alpha(color, 0.7)}, ${color})`,
            transition: "transform 1.4s cubic-bezier(0.4, 0, 0.2, 1) !important",
          },
        }}
      />
    </Box>
  );
};

const team = [
  {
    name: "Aryan Diclev", role: "Founder & CEO",
    bio: "10+ years engineering growth for Fortune 500s and disruptive startups alike. Aryan founded Diclev to make elite digital strategy accessible to every ambitious brand.",
    avatar: "A", color: "#FF6B35", tag: "Visionary",
    skills: [{ label: "Growth Strategy", val: 96, color: "#FF6B35" }, { label: "Brand Positioning", val: 90, color: "#FF6B35" }],
  },
  {
    name: "Meera Kapoor", role: "Head of SEO & Content",
    bio: "Former Google Search Quality analyst. Meera has ranked 200+ brands on page one and built content engines that drive millions in organic revenue annually.",
    avatar: "M", color: "#00D4FF", tag: "Strategist",
    skills: [{ label: "SEO Mastery", val: 98, color: "#00D4FF" }, { label: "Content Strategy", val: 92, color: "#00D4FF" }],
  },
  {
    name: "Rajan Nair", role: "Paid Media Director",
    bio: "Managed $50M+ in ad spend across Google, Meta, and programmatic channels. Rajan turns every marketing dollar into a measurable return.",
    avatar: "R", color: "#A855F7", tag: "Analyst",
    skills: [{ label: "Paid Campaigns", val: 97, color: "#A855F7" }, { label: "Data Analytics", val: 89, color: "#A855F7" }],
  },
  {
    name: "Sofia Mendes", role: "Creative Director",
    bio: "Award-winning designer with a bias for conversion. Sofia leads our creative studio to craft visuals that stop thumbs and open wallets.",
    avatar: "S", color: "#22C55E", tag: "Creative",
    skills: [{ label: "Visual Design", val: 99, color: "#22C55E" }, { label: "Brand Identity", val: 93, color: "#22C55E" }],
  },
  {
    name: "Vikram Sethi", role: "Social & Community Lead",
    bio: "Built viral communities from scratch with zero ad spend. Vikram's organic strategies have generated over 100M impressions for Diclev clients.",
    avatar: "V", color: "#EAB308", tag: "Builder",
    skills: [{ label: "Community Growth", val: 94, color: "#EAB308" }, { label: "Viral Campaigns", val: 91, color: "#EAB308" }],
  },
  {
    name: "Lina Park", role: "Analytics & CRO Lead",
    bio: "Ex-McKinsey data scientist who obsesses over conversion funnels. Lina uncovers the hidden levers in your data that compound growth over time.",
    avatar: "L", color: "#EC4899", tag: "Data Scientist",
    skills: [{ label: "Conversion Rate Opt.", val: 96, color: "#EC4899" }, { label: "A/B Testing", val: 93, color: "#EC4899" }],
  },
];

const values = [
  { icon: <RocketLaunchIcon sx={{ fontSize: 28 }} />, title: "Obsessed with Results", desc: "Vanity metrics don't excite us. Revenue, retention, and real growth — that's our scoreboard.", color: "#FF6B35" },
  { icon: <EmojiObjectsIcon sx={{ fontSize: 28 }} />, title: "Ruthlessly Curious", desc: "We test, learn, and iterate faster than anyone. Every campaign is a new hypothesis.", color: "#00D4FF" },
  { icon: <HandshakeIcon sx={{ fontSize: 28 }} />, title: "Radically Transparent", desc: "You'll always know what we're doing and why. Clear data, honest conversations, zero spin.", color: "#A855F7" },
  { icon: <FavoriteIcon sx={{ fontSize: 28 }} />, title: "Genuinely Human", desc: "Behind every brand is a person with a mission. We treat your business like our own.", color: "#22C55E" },
];

const milestones = [
  { year: "2016", event: "Diclev founded in a Mumbai co-working space with 3 clients and one big idea.", color: "#FF6B35" },
  { year: "2018", event: "Crossed 50 clients. Launched our proprietary Growth Engine framework.", color: "#00D4FF" },
  { year: "2020", event: "Expanded to 4 countries. Helped 20+ brands survive and thrive through the pandemic.", color: "#A855F7" },
  { year: "2022", event: "Named India's Top 10 Digital Agencies. Crossed $100M in managed ad spend.", color: "#22C55E" },
  { year: "2024", event: "500+ brands scaled. Launched AI-powered analytics suite for clients.", color: "#EAB308" },
  { year: "Now", event: "Building the future of performance marketing — smarter, faster, and more human.", color: "#EC4899" },
];

const awards = [
  { label: "Best Digital Agency", body: "Cannes Lions 2023" },
  { label: "Top Growth Partner", body: "Google Premier 2024" },
  { label: "#1 ROI Performer", body: "Meta Business Awards" },
  { label: "Agency of the Year", body: "IMPACT Digital 2024" },
];

export default function DiclевAbout() {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ bgcolor: "background.default", minHeight: "100vh", overflow: "hidden" }}>
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />

        {/* ── HERO ── */}
        <Box sx={{ position: "relative", pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 12 }, overflow: "hidden" }}>
          <GlowOrb color="#FF6B35" size={400} top="-120px" left="-100px" blur={220} />
          <GlowOrb color="#A855F7" size={300} top="80px" right="-60px" blur={180} />
          <Box sx={{
            position: "absolute", inset: 0,
            backgroundImage: `linear-gradient(${alpha("#fff", 0.025)} 1px, transparent 1px), linear-gradient(90deg, ${alpha("#fff", 0.025)} 1px, transparent 1px)`,
            backgroundSize: "60px 60px", zIndex: 0,
          }} />

          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
            <Grid container spacing={6} alignItems="center">
              <Grid item xs={12} md={6}>
                <Chip label="Our Story" size="small" sx={{
                  mb: 3, bgcolor: alpha("#FF6B35", 0.12), color: "#FF6B35",
                  border: `1px solid ${alpha("#FF6B35", 0.3)}`, fontFamily: "'DM Sans'",
                }} />
                <Typography variant="h1" sx={{
                  fontSize: { xs: "2.8rem", md: "4.5rem" },
                  lineHeight: 1.0, letterSpacing: "-0.04em", mb: 3,
                }}>
                  We exist to make
                  <Box component="span" sx={{
                    display: "block",
                    background: "linear-gradient(90deg, #FF6B35, #FF3366, #A855F7)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  }}>
                    brands unstoppable.
                  </Box>
                </Typography>
                <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.9, mb: 4, fontSize: "1.05rem" }}>
                  Diclev was born from a simple frustration: too many great products going unnoticed because of mediocre marketing. Since 2016, we've been the growth partner that changes that — for good.
                </Typography>
                <Stack direction="row" spacing={2}>
                  <Button variant="contained" size="large" endIcon={<EastIcon />} sx={{
                    background: "linear-gradient(135deg, #FF6B35, #FF3366)", px: 3.5, py: 1.6,
                    boxShadow: "0 8px 28px rgba(255,107,53,0.4)",
                    "&:hover": { transform: "translateY(-2px)", boxShadow: "0 12px 36px rgba(255,107,53,0.55)" },
                    transition: "all 0.3s",
                  }}>Meet the Team</Button>
                  <Button variant="outlined" size="large" sx={{
                    borderColor: alpha("#fff", 0.18), color: "text.primary", px: 3.5, py: 1.6,
                    "&:hover": { borderColor: alpha("#fff", 0.4), bgcolor: alpha("#fff", 0.04) },
                  }}>Our Work</Button>
                </Stack>
              </Grid>

              <Grid item xs={12} md={6}>
                <Grid container spacing={2}>
                  {[
                    { val: 500, suf: "+", label: "Brands Scaled", color: "#FF6B35", sub: "across 12 industries" },
                    { val: 8, suf: "yr", label: "Years of Edge", color: "#00D4FF", sub: "est. 2016, Mumbai" },
                    { val: 12, suf: "x", label: "Average ROAS", color: "#A855F7", sub: "across all campaigns" },
                    { val: 40, suf: "+", label: "Team Members", color: "#22C55E", sub: "in 4 countries" },
                  ].map((s, i) => (
                    <Grid item xs={6} key={i}>
                      <Box sx={{
                        bgcolor: alpha(s.color, 0.06), border: `1px solid ${alpha(s.color, 0.18)}`,
                        borderRadius: 3, p: 3, textAlign: "center",
                        "&:hover": { bgcolor: alpha(s.color, 0.1), transform: "translateY(-3px)" },
                        transition: "all 0.3s",
                      }}>
                        <Typography variant="h3" sx={{
                          fontSize: "2.8rem", letterSpacing: "-0.04em",
                          background: `linear-gradient(135deg, ${s.color}, ${alpha(s.color, 0.6)})`,
                          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                        }}>
                          <AnimatedCounter target={s.val} suffix={s.suf} />
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 700, mt: 0.5 }}>{s.label}</Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.72rem" }}>{s.sub}</Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* ── MISSION QUOTE ── */}
        <Box sx={{ py: 8, borderTop: `1px solid ${alpha("#fff", 0.05)}`, borderBottom: `1px solid ${alpha("#fff", 0.05)}`, bgcolor: alpha("#fff", 0.01) }}>
          <Container maxWidth="md">
            <Box sx={{ textAlign: "center", position: "relative", px: { xs: 2, md: 8 } }}>
              <FormatQuoteIcon sx={{ fontSize: 64, color: alpha("#FF6B35", 0.25), position: "absolute", top: -16, left: { xs: 0, md: 40 } }} />
              <Typography variant="h3" sx={{
                fontSize: { xs: "1.5rem", md: "2rem" }, lineHeight: 1.6, letterSpacing: "-0.02em",
                fontStyle: "italic", color: "text.primary",
              }}>
                "We don't just run campaigns. We engineer growth systems that compound — turning your marketing budget into an asset that appreciates over time."
              </Typography>
              <Box sx={{ mt: 3, display: "flex", alignItems: "center", justifyContent: "center", gap: 2 }}>
                <Avatar sx={{ bgcolor: "#FF6B35", width: 44, height: 44, fontWeight: 800 }}>A</Avatar>
                <Box sx={{ textAlign: "left" }}>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>Aryan Diclev</Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>Founder & CEO, Diclev</Typography>
                </Box>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* ── VALUES ── */}
        <Box sx={{ py: 12, position: "relative" }}>
          <GlowOrb color="#00D4FF" size={280} top="30%" left="-80px" blur={180} />
          <Container maxWidth="lg">
            <Box sx={{ textAlign: "center", mb: 8 }}>
              <Chip label="What Drives Us" size="small" sx={{
                mb: 2, bgcolor: alpha("#00D4FF", 0.1), color: "#00D4FF",
                border: `1px solid ${alpha("#00D4FF", 0.25)}`,
              }} />
              <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "3rem" }, letterSpacing: "-0.03em" }}>
                Principles, not policies.
              </Typography>
            </Box>
            <Grid container spacing={3}>
              {values.map((v, i) => (
                <Grid item xs={12} sm={6} key={i}>
                  <Card sx={{
                    bgcolor: alpha("#fff", 0.03), border: `1px solid ${alpha("#fff", 0.07)}`,
                    "&:hover": { bgcolor: alpha(v.color, 0.06), borderColor: alpha(v.color, 0.25), transform: "translateY(-4px)", boxShadow: `0 16px 48px ${alpha(v.color, 0.12)}` },
                    transition: "all 0.35s ease", height: "100%",
                  }}>
                    <CardContent sx={{ p: 4, display: "flex", gap: 3, alignItems: "flex-start" }}>
                      <Box sx={{
                        width: 56, height: 56, borderRadius: 2, flexShrink: 0,
                        bgcolor: alpha(v.color, 0.12), display: "flex",
                        alignItems: "center", justifyContent: "center", color: v.color,
                      }}>{v.icon}</Box>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontSize: "1rem" }}>{v.title}</Typography>
                        <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.8 }}>{v.desc}</Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* ── TIMELINE ── */}
        <Box sx={{ py: 12, bgcolor: alpha("#fff", 0.01), borderTop: `1px solid ${alpha("#fff", 0.06)}` }}>
          <Container maxWidth="lg">
            <Box sx={{ textAlign: "center", mb: 8 }}>
              <Chip label="Our Journey" size="small" sx={{
                mb: 2, bgcolor: alpha("#A855F7", 0.1), color: "#A855F7",
                border: `1px solid ${alpha("#A855F7", 0.25)}`,
              }} />
              <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "3rem" }, letterSpacing: "-0.03em" }}>
                8 years of audacious bets.
              </Typography>
            </Box>

            <Box sx={{ position: "relative" }}>
              {/* Center line */}
              <Box sx={{
                position: "absolute", left: "50%", top: 0, bottom: 0, width: 2,
                background: `linear-gradient(180deg, transparent, ${alpha("#FF6B35", 0.4)}, ${alpha("#A855F7", 0.4)}, transparent)`,
                transform: "translateX(-50%)", display: { xs: "none", md: "block" },
              }} />

              {milestones.map((m, i) => (
                <Box key={i} sx={{
                  display: "flex", justifyContent: i % 2 === 0 ? "flex-start" : "flex-end",
                  mb: 4, position: "relative",
                }}>
                  {/* Center dot */}
                  <Box sx={{
                    position: "absolute", left: "50%", top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 14, height: 14, borderRadius: "50%",
                    bgcolor: m.color, boxShadow: `0 0 0 4px ${alpha(m.color, 0.2)}`,
                    display: { xs: "none", md: "block" }, zIndex: 1,
                  }} />

                  <Box sx={{ width: { xs: "100%", md: "45%" } }}>
                    <Card sx={{
                      bgcolor: alpha(m.color, 0.05), border: `1px solid ${alpha(m.color, 0.18)}`,
                      "&:hover": { bgcolor: alpha(m.color, 0.09), transform: "translateY(-3px)", boxShadow: `0 12px 36px ${alpha(m.color, 0.12)}` },
                      transition: "all 0.3s",
                    }}>
                      <CardContent sx={{ p: 3 }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 }}>
                          <Chip label={m.year} size="small" sx={{
                            bgcolor: alpha(m.color, 0.15), color: m.color,
                            border: `1px solid ${alpha(m.color, 0.3)}`, fontWeight: 700, fontSize: "0.8rem",
                          }} />
                        </Box>
                        <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.8, fontSize: "0.92rem" }}>
                          {m.event}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Box>
                </Box>
              ))}
            </Box>
          </Container>
        </Box>

        {/* ── TEAM ── */}
        <Box sx={{ py: 12, position: "relative" }}>
          <GlowOrb color="#EC4899" size={300} bottom="100px" right="-60px" blur={180} />
          <Container maxWidth="lg">
            <Box sx={{ textAlign: "center", mb: 8 }}>
              <Chip label="The Team" size="small" sx={{
                mb: 2, bgcolor: alpha("#EAB308", 0.1), color: "#EAB308",
                border: `1px solid ${alpha("#EAB308", 0.25)}`,
              }} />
              <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "3rem" }, letterSpacing: "-0.03em", mb: 2 }}>
                The minds behind the magic.
              </Typography>
              <Typography variant="body1" sx={{ color: "text.secondary", maxWidth: 520, mx: "auto", lineHeight: 1.8 }}>
                World-class strategists, creatives, and technologists united by one goal — your growth.
              </Typography>
            </Box>

            <Grid container spacing={3}>
              {team.map((member, i) => (
                <Grid item xs={12} sm={6} lg={4} key={i}>
                  <Card sx={{
                    bgcolor: alpha("#fff", 0.03), border: `1px solid ${alpha("#fff", 0.07)}`,
                    height: "100%", overflow: "visible",
                    "&:hover": {
                      bgcolor: alpha(member.color, 0.05),
                      borderColor: alpha(member.color, 0.25),
                      transform: "translateY(-6px)",
                      boxShadow: `0 24px 64px ${alpha(member.color, 0.14)}`,
                    },
                    transition: "all 0.4s ease",
                  }}>
                    <CardContent sx={{ p: 3.5 }}>
                      {/* Header */}
                      <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2, mb: 2.5 }}>
                        <Box sx={{ position: "relative" }}>
                          <Avatar sx={{
                            width: 60, height: 60, fontWeight: 800, fontSize: "1.4rem",
                            bgcolor: alpha(member.color, 0.15), color: member.color,
                            border: `2px solid ${alpha(member.color, 0.3)}`,
                          }}>{member.avatar}</Avatar>
                          <Box sx={{
                            position: "absolute", bottom: -2, right: -2,
                            width: 18, height: 18, borderRadius: "50%",
                            bgcolor: member.color, border: "2px solid #050810",
                            display: "flex", alignItems: "center", justifyContent: "center",
                          }}>
                            <BoltIcon sx={{ fontSize: 10, color: "white" }} />
                          </Box>
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body1" sx={{ fontWeight: 700, lineHeight: 1.3 }}>{member.name}</Typography>
                          <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.78rem" }}>{member.role}</Typography>
                          <Box sx={{ mt: 0.5 }}>
                            <Chip label={member.tag} size="small" sx={{
                              height: 18, fontSize: "0.65rem", fontWeight: 600,
                              bgcolor: alpha(member.color, 0.12), color: member.color,
                            }} />
                          </Box>
                        </Box>
                        <Stack direction="row" spacing={0.5}>
                          <IconButton size="small" sx={{ color: alpha("#fff", 0.3), "&:hover": { color: "#00D4FF" }, p: 0.5 }}>
                            <LinkedInIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                          <IconButton size="small" sx={{ color: alpha("#fff", 0.3), "&:hover": { color: "#1DA1F2" }, p: 0.5 }}>
                            <TwitterIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                        </Stack>
                      </Box>

                      <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.8, fontSize: "0.85rem", mb: 3 }}>
                        {member.bio}
                      </Typography>

                      <Divider sx={{ borderColor: alpha("#fff", 0.06), mb: 2.5 }} />

                      {member.skills.map((sk, j) => (
                        <SkillBar key={j} label={sk.label} value={sk.val} color={sk.color} />
                      ))}
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* ── AWARDS ── */}
        <Box sx={{ py: 8, bgcolor: alpha("#fff", 0.01), borderTop: `1px solid ${alpha("#fff", 0.06)}`, borderBottom: `1px solid ${alpha("#fff", 0.06)}` }}>
          <Container maxWidth="lg">
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 6, justifyContent: "center" }}>
              <WorkspacePremiumIcon sx={{ color: "#EAB308", fontSize: 28 }} />
              <Typography variant="h5" sx={{ fontWeight: 700, letterSpacing: "-0.02em" }}>
                Recognition & Awards
              </Typography>
            </Box>
            <Grid container spacing={2.5} justifyContent="center">
              {awards.map((a, i) => (
                <Grid item xs={12} sm={6} md={3} key={i}>
                  <Box sx={{
                    textAlign: "center", p: 3,
                    bgcolor: alpha("#fff", 0.03), borderRadius: 3,
                    border: `1px solid ${alpha("#EAB308", 0.15)}`,
                    "&:hover": { bgcolor: alpha("#EAB308", 0.06), borderColor: alpha("#EAB308", 0.35), transform: "translateY(-3px)" },
                    transition: "all 0.3s",
                  }}>
                    <AutoAwesomeIcon sx={{ color: "#EAB308", fontSize: 28, mb: 1.5 }} />
                    <Typography variant="body1" sx={{ fontWeight: 700, mb: 0.5, fontSize: "0.95rem" }}>{a.label}</Typography>
                    <Typography variant="caption" sx={{ color: "text.secondary" }}>{a.body}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* ── PRESENCE ── */}
        <Box sx={{ py: 10 }}>
          <Container maxWidth="lg">
            <Grid container spacing={5} alignItems="center">
              <Grid item xs={12} md={5}>
                <Chip label="Global Reach" size="small" sx={{
                  mb: 2, bgcolor: alpha("#22C55E", 0.1), color: "#22C55E",
                  border: `1px solid ${alpha("#22C55E", 0.25)}`,
                }} />
                <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "2.8rem" }, letterSpacing: "-0.03em", mb: 2, lineHeight: 1.15 }}>
                  Local insight.<br />Global ambition.
                </Typography>
                <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.9, mb: 4 }}>
                  With offices in Mumbai, Dubai, Singapore, and London, we bring local market intelligence to global-scale campaigns — giving you the edge no matter where you operate.
                </Typography>
                {[
                  { icon: <GroupsIcon sx={{ fontSize: 20 }} />, label: "40+ full-time growth specialists", color: "#22C55E" },
                  { icon: <PublicIcon sx={{ fontSize: 20 }} />, label: "Active in 20+ global markets", color: "#00D4FF" },
                  { icon: <BoltIcon sx={{ fontSize: 20 }} />, label: "24/7 campaign monitoring & support", color: "#FF6B35" },
                ].map((item, i) => (
                  <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
                    <Box sx={{
                      width: 36, height: 36, borderRadius: 1.5, flexShrink: 0,
                      bgcolor: alpha(item.color, 0.12), display: "flex",
                      alignItems: "center", justifyContent: "center", color: item.color,
                    }}>{item.icon}</Box>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>{item.label}</Typography>
                  </Box>
                ))}
              </Grid>

              <Grid item xs={12} md={7}>
                <Grid container spacing={2}>
                  {[
                    { city: "Mumbai", role: "HQ & Strategy", flag: "🇮🇳", color: "#FF6B35" },
                    { city: "Dubai", role: "MENA Operations", flag: "🇦🇪", color: "#00D4FF" },
                    { city: "Singapore", role: "APAC Hub", flag: "🇸🇬", color: "#A855F7" },
                    { city: "London", role: "Europe & US", flag: "🇬🇧", color: "#22C55E" },
                  ].map((loc, i) => (
                    <Grid item xs={6} key={i}>
                      <Box sx={{
                        p: 3, borderRadius: 3, bgcolor: alpha(loc.color, 0.05),
                        border: `1px solid ${alpha(loc.color, 0.18)}`,
                        "&:hover": { bgcolor: alpha(loc.color, 0.1), transform: "translateY(-3px)", boxShadow: `0 12px 32px ${alpha(loc.color, 0.12)}` },
                        transition: "all 0.3s",
                      }}>
                        <Typography sx={{ fontSize: "2rem", mb: 1 }}>{loc.flag}</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 700 }}>{loc.city}</Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>{loc.role}</Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* ── CTA ── */}
        <Box sx={{ py: 12 }}>
          <Container maxWidth="md">
            <Box sx={{
              textAlign: "center", p: { xs: 5, md: 8 }, borderRadius: 4,
              border: `1px solid ${alpha("#FF6B35", 0.2)}`, position: "relative", overflow: "hidden",
              background: `radial-gradient(ellipse at 50% 0%, ${alpha("#FF6B35", 0.09)} 0%, transparent 65%)`,
            }}>
              <GlowOrb color="#FF6B35" size={200} top="-40px" left="50%" blur={120} />
              <AutoAwesomeIcon sx={{ color: "#FF6B35", fontSize: 40, mb: 2 }} />
              <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "2.8rem" }, letterSpacing: "-0.03em", mb: 2 }}>
                Want us in your corner?
              </Typography>
              <Typography variant="body1" sx={{ color: "text.secondary", mb: 5, maxWidth: 460, mx: "auto", lineHeight: 1.8 }}>
                Let's talk about where you are, where you want to go, and exactly how we'll get you there.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
                <Button variant="contained" size="large" endIcon={<EastIcon />} sx={{
                  background: "linear-gradient(135deg, #FF6B35, #FF3366)", px: 5, py: 1.8, fontSize: "1rem",
                  boxShadow: "0 8px 32px rgba(255,107,53,0.4)",
                  "&:hover": { transform: "translateY(-3px)", boxShadow: "0 16px 48px rgba(255,107,53,0.6)" },
                  transition: "all 0.3s",
                }}>Start a Conversation</Button>
                <Button variant="outlined" size="large" sx={{
                  borderColor: alpha("#fff", 0.18), color: "text.primary", px: 4, py: 1.8,
                  "&:hover": { borderColor: alpha("#fff", 0.4) },
                }}>View Case Studies</Button>
              </Stack>
            </Box>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}