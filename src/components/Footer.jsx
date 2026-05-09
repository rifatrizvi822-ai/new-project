import { useState } from "react";
import {
  Box, Typography, Button, Container, Grid, IconButton,
  TextField, Chip, Stack, Divider, Avatar, InputAdornment,
} from "@mui/material";
import { createTheme, ThemeProvider, alpha } from "@mui/material/styles";
import BoltIcon from "@mui/icons-material/Bolt";
import EastIcon from "@mui/icons-material/East";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import FacebookIcon from "@mui/icons-material/Facebook";
import SearchIcon from "@mui/icons-material/Search";
import CampaignIcon from "@mui/icons-material/Campaign";
import BarChartIcon from "@mui/icons-material/BarChart";
import ShareIcon from "@mui/icons-material/Share";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import GroupsIcon from "@mui/icons-material/Groups";
import ArticleIcon from "@mui/icons-material/Article";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import StarIcon from "@mui/icons-material/Star";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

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
    button: { fontFamily: "'Syne', sans-serif", fontWeight: 600 },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 2, textTransform: "none", letterSpacing: "0.02em" } } },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 2,
            "& fieldset": { borderColor: alpha("#ffffff", 0.12) },
            "&:hover fieldset": { borderColor: alpha("#ffffff", 0.25) },
            "&.Mui-focused fieldset": { borderColor: "#FF6B35" },
          },
          "& .MuiInputBase-input": { fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem" },
        },
      },
    },
  },
});

const GlowOrb = ({ color, size, top, left, right, bottom, blur, opacity = 0.5 }) => (
  <Box sx={{
    position: "absolute", width: size, height: size, borderRadius: "50%",
    background: color, filter: `blur(${blur || size * 2}px)`,
    top, left, right, bottom, pointerEvents: "none", zIndex: 0, opacity,
  }} />
);

// ── Data ──────────────────────────────────────────────────────────
const footerLinks = {
  Services: [
    { label: "SEO Strategy", icon: <SearchIcon sx={{ fontSize: 13 }} />, badge: null },
    { label: "Paid Campaigns", icon: <CampaignIcon sx={{ fontSize: 13 }} />, badge: "Hot" },
    { label: "Social Growth", icon: <ShareIcon sx={{ fontSize: 13 }} />, badge: null },
    { label: "Analytics & CRO", icon: <BarChartIcon sx={{ fontSize: 13 }} />, badge: null },
    { label: "Content Engine", icon: <AutoAwesomeIcon sx={{ fontSize: 13 }} />, badge: "New" },
    { label: "Growth Hacking", icon: <TrendingUpIcon sx={{ fontSize: 13 }} />, badge: null },
  ],
  Company: [
    { label: "About Us", icon: <GroupsIcon sx={{ fontSize: 13 }} />, badge: null },
    { label: "Case Studies", icon: <WorkspacePremiumIcon sx={{ fontSize: 13 }} />, badge: null },
    { label: "Careers", icon: <AutoAwesomeIcon sx={{ fontSize: 13 }} />, badge: "Hiring" },
    { label: "Blog & Insights", icon: <ArticleIcon sx={{ fontSize: 13 }} />, badge: null },
    { label: "Press & Media", icon: <CampaignIcon sx={{ fontSize: 13 }} />, badge: null },
  ],
  Resources: [
    { label: "Free Audit Tool", icon: <SearchIcon sx={{ fontSize: 13 }} />, badge: "Free" },
    { label: "ROI Calculator", icon: <BarChartIcon sx={{ fontSize: 13 }} />, badge: null },
    { label: "2025 Playbook", icon: <ArticleIcon sx={{ fontSize: 13 }} />, badge: "PDF" },
    { label: "Webinars", icon: <AutoAwesomeIcon sx={{ fontSize: 13 }} />, badge: null },
    { label: "Templates", icon: <WorkspacePremiumIcon sx={{ fontSize: 13 }} />, badge: null },
  ],
  Legal: [
    { label: "Privacy Policy", icon: null, badge: null },
    { label: "Terms of Use", icon: null, badge: null },
    { label: "Cookie Policy", icon: null, badge: null },
    { label: "GDPR", icon: null, badge: null },
  ],
};

const socials = [
  { icon: <LinkedInIcon sx={{ fontSize: 18 }} />, label: "LinkedIn", color: "#0077B5", followers: "24K" },
  { icon: <TwitterIcon sx={{ fontSize: 18 }} />, label: "Twitter", color: "#1DA1F2", followers: "18K" },
  { icon: <InstagramIcon sx={{ fontSize: 18 }} />, label: "Instagram", color: "#E1306C", followers: "41K" },
  { icon: <YouTubeIcon sx={{ fontSize: 18 }} />, label: "YouTube", color: "#FF0000", followers: "9K" },
  { icon: <FacebookIcon sx={{ fontSize: 18 }} />, label: "Facebook", color: "#1877F2", followers: "12K" },
];

const awards = [
  { label: "Google Premier Partner", color: "#00D4FF" },
  { label: "Meta Business Partner", color: "#1877F2" },
  { label: "Cannes Lions 2023", color: "#EAB308" },
  { label: "IMPACT Agency of the Year", color: "#FF6B35" },
];

const recentPosts = [
  { title: "10 SEO Trends That Will Define 2025", date: "Mar 18, 2025", read: "5 min" },
  { title: "Why Most Paid Ad Campaigns Fail (And How to Fix Yours)", date: "Mar 10, 2025", read: "7 min" },
  { title: "The Content Engine: Build Once, Rank Forever", date: "Feb 28, 2025", read: "6 min" },
];

const offices = [
  { city: "Mumbai", flag: "🇮🇳", address: "Bandra Kurla Complex, Mumbai 400051", type: "HQ" },
  { city: "Dubai", flag: "🇦🇪", address: "DIFC, Dubai, UAE", type: "MENA" },
  { city: "London", flag: "🇬🇧", address: "Shoreditch, London EC2A", type: "EU" },
];

// ── Newsletter sub-component ───────────────────────────────────────
const NewsletterBox = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (email.includes("@")) setSubmitted(true);
  };

  return (
    <Box sx={{
      p: { xs: 3, md: 4 }, borderRadius: 3, position: "relative", overflow: "hidden",
      background: `linear-gradient(135deg, ${alpha("#FF6B35", 0.09)}, ${alpha("#A855F7", 0.06)})`,
      border: `1px solid ${alpha("#FF6B35", 0.2)}`,
    }}>
      <GlowOrb color="#FF6B35" size={150} top="-40px" right="-40px" blur={80} opacity={0.3} />
      {!submitted ? (
        <>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <AutoAwesomeIcon sx={{ color: "#FF6B35", fontSize: 18 }} />
            <Typography variant="caption" sx={{
              color: "#FF6B35", fontWeight: 700, textTransform: "uppercase",
              letterSpacing: "0.08em", fontSize: "0.68rem",
            }}>
              Weekly Growth Intel
            </Typography>
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 800, fontSize: "1.1rem", mb: 0.5, letterSpacing: "-0.02em" }}>
            Outsmart your competition.
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mb: 2.5, lineHeight: 1.7, fontSize: "0.82rem" }}>
            Join 12,000+ marketers getting actionable growth strategies every Tuesday. No fluff, ever.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
            <TextField
              fullWidth size="small" placeholder="your@email.com"
              value={email} onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon sx={{ fontSize: 16, color: "text.secondary" }} />
                  </InputAdornment>
                ),
                sx: { bgcolor: alpha("#ffffff", 0.04), color: "text.primary" },
              }}
            />
            <Button
              onClick={handleSubmit}
              variant="contained"
              endIcon={<EastIcon sx={{ fontSize: "15px !important" }} />}
              sx={{
                background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                whiteSpace: "nowrap", px: 2.5, py: 1,
                boxShadow: "0 4px 16px rgba(255,107,53,0.35)",
                "&:hover": { boxShadow: "0 8px 24px rgba(255,107,53,0.5)", transform: "translateY(-1px)" },
                transition: "all 0.25s",
              }}
            >
              Subscribe
            </Button>
          </Stack>
          <Typography variant="caption" sx={{ color: alpha("#ffffff", 0.3), mt: 1.5, display: "block", fontSize: "0.68rem" }}>
            No spam. Unsubscribe anytime. Read by 12,000+ marketers.
          </Typography>
        </>
      ) : (
        <Box sx={{ textAlign: "center", py: 2 }}>
          <CheckCircleIcon sx={{ color: "#22C55E", fontSize: 40, mb: 1.5 }} />
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>You're in! 🎉</Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.85rem" }}>
            Check your inbox for a welcome email and your first growth tip.
          </Typography>
        </Box>
      )}
    </Box>
  );
};

// ── Main Footer ───────────────────────────────────────────────────
export default function DiclевFooter() {
  return (
    <ThemeProvider theme={theme}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />

      <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
        {/* Demo page spacer */}
        <Box sx={{
          minHeight: "50vh", display: "flex", alignItems: "center", justifyContent: "center",
          backgroundImage: `linear-gradient(${alpha("#fff", 0.02)} 1px, transparent 1px), linear-gradient(90deg, ${alpha("#fff", 0.02)} 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}>
          <Typography variant="h4" sx={{
            letterSpacing: "-0.03em", fontFamily: "'Syne', sans-serif",
            background: "linear-gradient(135deg, #F0F4FF, #8892A4)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            ↓ Footer below
          </Typography>
        </Box>

        {/* ════════════════════════════════════════════════════════
            PRE-FOOTER CTA BANNER
        ════════════════════════════════════════════════════════ */}
        <Box sx={{
          position: "relative", overflow: "hidden",
          background: `linear-gradient(135deg, ${alpha("#FF6B35", 0.12)} 0%, ${alpha("#A855F7", 0.08)} 50%, ${alpha("#00D4FF", 0.06)} 100%)`,
          borderTop: `1px solid ${alpha("#FF6B35", 0.18)}`,
          borderBottom: `1px solid ${alpha("#ffffff", 0.06)}`,
          py: { xs: 6, md: 8 },
        }}>
          <GlowOrb color="#FF6B35" size={350} top="-100px" left="-80px" blur={200} opacity={0.25} />
          <GlowOrb color="#A855F7" size={280} bottom="-80px" right="-60px" blur={180} opacity={0.2} />

          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={7}>
                <Chip label="Limited Spots Available" size="small" sx={{
                  mb: 2, bgcolor: alpha("#FF6B35", 0.12), color: "#FF6B35",
                  border: `1px solid ${alpha("#FF6B35", 0.3)}`, fontFamily: "'DM Sans'", fontWeight: 600,
                }} />
                <Typography variant="h2" sx={{
                  fontSize: { xs: "1.9rem", md: "2.8rem" }, letterSpacing: "-0.03em", lineHeight: 1.15, mb: 2,
                }}>
                  Ready to turn your brand
                  <Box component="span" sx={{
                    display: "block",
                    background: "linear-gradient(90deg, #FF6B35, #FF3366)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  }}>
                    into a growth machine?
                  </Box>
                </Typography>
                <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.8, maxWidth: 480, fontSize: "0.95rem" }}>
                  Book a free 30-minute strategy call. No pitch decks — just an honest audit of your biggest growth opportunities.
                </Typography>
              </Grid>
              <Grid item xs={12} md={5}>
                <Stack spacing={2}>
                  <Button
                    fullWidth variant="contained" size="large"
                    endIcon={<EastIcon />}
                    sx={{
                      background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                      py: 1.8, fontSize: "1rem",
                      boxShadow: "0 8px 28px rgba(255,107,53,0.4)",
                      "&:hover": { boxShadow: "0 14px 40px rgba(255,107,53,0.6)", transform: "translateY(-2px)" },
                      transition: "all 0.3s",
                    }}
                  >
                    Book Free Strategy Call
                  </Button>
                  <Button
                    fullWidth variant="outlined" size="large"
                    sx={{
                      borderColor: alpha("#ffffff", 0.18), color: "text.primary", py: 1.8,
                      "&:hover": { borderColor: alpha("#ffffff", 0.4), bgcolor: alpha("#ffffff", 0.04) },
                    }}
                  >
                    View Case Studies
                  </Button>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1.5 }}>
                    <Stack direction="row" spacing={-0.8}>
                      {["A","M","R","S","V"].map((l, i) => (
                        <Avatar key={i} sx={{
                          width: 26, height: 26, fontSize: "0.65rem", fontWeight: 800,
                          border: `2px solid ${alpha("#050810", 1)}`,
                          bgcolor: ["#FF6B35","#00D4FF","#A855F7","#22C55E","#EAB308"][i],
                        }}>{l}</Avatar>
                      ))}
                    </Stack>
                    <Stack direction="row" spacing={0.2}>
                      {[1,2,3,4,5].map(i => <StarIcon key={i} sx={{ color: "#EAB308", fontSize: 13 }} />)}
                    </Stack>
                    <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.72rem" }}>
                      500+ brands trust us
                    </Typography>
                  </Box>
                </Stack>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* ════════════════════════════════════════════════════════
            MAIN FOOTER BODY
        ════════════════════════════════════════════════════════ */}
        <Box component="footer" sx={{
          position: "relative", overflow: "hidden",
          bgcolor: alpha("#0D1117", 0.6),
          pt: { xs: 7, md: 10 },
        }}>
          <GlowOrb color="#FF6B35" size={300} top="0" left="-80px" blur={200} opacity={0.08} />
          <GlowOrb color="#00D4FF" size={250} bottom="200px" right="-60px" blur={180} opacity={0.07} />

          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>

            {/* ── Row 1: Brand + Newsletter + Socials ── */}
            <Grid container spacing={5} sx={{ mb: 7 }}>
              {/* Brand block */}
              <Grid item xs={12} md={4}>
                {/* Logo */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2.5 }}>
                  <Box sx={{
                    width: 44, height: 44, borderRadius: 2,
                    background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 6px 20px rgba(255,107,53,0.4)",
                    flexShrink: 0,
                  }}>
                    <BoltIcon sx={{ color: "white", fontSize: 24 }} />
                  </Box>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1 }}>
                      diclev
                    </Typography>
                    <Typography variant="caption" sx={{
                      fontSize: "0.62rem", letterSpacing: "0.1em", textTransform: "uppercase",
                      color: alpha("#FF6B35", 0.8), fontFamily: "'DM Sans'",
                    }}>
                      digital marketing
                    </Typography>
                  </Box>
                </Box>

                <Typography variant="body2" sx={{
                  color: "text.secondary", lineHeight: 1.85, mb: 3, fontSize: "0.88rem", maxWidth: 300,
                }}>
                  Engineering compounding growth systems for ambitious brands since 2016. Your competition won't see it coming.
                </Typography>

                {/* Contact mini-list */}
                {[
                  { icon: <PhoneIcon sx={{ fontSize: 14 }} />, text: "+91 98765 43210" },
                  { icon: <EmailIcon sx={{ fontSize: 14 }} />, text: "hello@diclev.com" },
                  { icon: <LocationOnIcon sx={{ fontSize: 14 }} />, text: "Mumbai · Dubai · London" },
                ].map((c, i) => (
                  <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1.2 }}>
                    <Box sx={{ color: "#FF6B35", display: "flex", flexShrink: 0 }}>{c.icon}</Box>
                    <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.82rem" }}>{c.text}</Typography>
                  </Box>
                ))}

                {/* Socials */}
                <Box sx={{ mt: 3 }}>
                  <Typography variant="caption" sx={{
                    color: "text.secondary", fontWeight: 600, textTransform: "uppercase",
                    letterSpacing: "0.08em", fontSize: "0.65rem", mb: 1.5, display: "block",
                  }}>
                    Follow our journey
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {socials.map((s, i) => (
                      <Box key={i} sx={{
                        display: "flex", flexDirection: "column", alignItems: "center", gap: 0.3,
                        cursor: "pointer",
                        "&:hover .social-icon": {
                          bgcolor: alpha(s.color, 0.2),
                          color: s.color,
                          borderColor: alpha(s.color, 0.4),
                          transform: "translateY(-3px)",
                        },
                        "&:hover .social-count": { color: s.color },
                      }}>
                        <IconButton className="social-icon" size="small" sx={{
                          color: "text.secondary",
                          bgcolor: alpha("#ffffff", 0.05),
                          border: `1px solid ${alpha("#ffffff", 0.08)}`,
                          borderRadius: 1.5, width: 36, height: 36,
                          transition: "all 0.25s ease",
                        }}>
                          {s.icon}
                        </IconButton>
                        <Typography className="social-count" variant="caption" sx={{
                          fontSize: "0.6rem", color: alpha("#ffffff", 0.3), transition: "color 0.25s",
                        }}>
                          {s.followers}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Box>
              </Grid>

              {/* Newsletter */}
              <Grid item xs={12} md={4}>
                <NewsletterBox />

                {/* Recent posts */}
                <Box sx={{ mt: 3 }}>
                  <Typography variant="caption" sx={{
                    color: "text.secondary", fontWeight: 600, textTransform: "uppercase",
                    letterSpacing: "0.08em", fontSize: "0.65rem", mb: 1.5, display: "block",
                  }}>
                    Latest from the blog
                  </Typography>
                  {recentPosts.map((post, i) => (
                    <Box key={i} sx={{
                      display: "flex", gap: 1.5, mb: i < recentPosts.length - 1 ? 2 : 0,
                      cursor: "pointer",
                      "&:hover .post-title": { color: "#FF6B35" },
                    }}>
                      <Box sx={{
                        width: 3, flexShrink: 0, borderRadius: 2, mt: 0.5,
                        bgcolor: ["#FF6B35","#00D4FF","#A855F7"][i], alignSelf: "stretch",
                        minHeight: 36,
                      }} />
                      <Box>
                        <Typography className="post-title" variant="body2" sx={{
                          fontWeight: 600, fontSize: "0.8rem", lineHeight: 1.4,
                          mb: 0.3, transition: "color 0.2s",
                        }}>
                          {post.title}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.68rem" }}>
                          {post.date} · {post.read} read
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Grid>

              {/* Links columns */}
              <Grid item xs={12} md={4}>
                <Grid container spacing={2}>
                  {Object.entries(footerLinks).map(([col, links]) => (
                    <Grid item xs={6} key={col}>
                      <Typography variant="caption" sx={{
                        color: "text.secondary", fontWeight: 700, textTransform: "uppercase",
                        letterSpacing: "0.08em", fontSize: "0.65rem", mb: 1.8, display: "block",
                      }}>
                        {col}
                      </Typography>
                      {links.map((link, i) => (
                        <Box key={i} sx={{
                          display: "flex", alignItems: "center", gap: 0.8, mb: 1.2,
                          cursor: "pointer",
                          "&:hover .link-label": { color: "white" },
                          "&:hover .link-icon": { color: "#FF6B35" },
                        }}>
                          {link.icon && (
                            <Box className="link-icon" sx={{ color: alpha("#ffffff", 0.25), display: "flex", transition: "color 0.2s", flexShrink: 0 }}>
                              {link.icon}
                            </Box>
                          )}
                          <Typography className="link-label" variant="body2" sx={{
                            color: "text.secondary", fontSize: "0.82rem",
                            transition: "color 0.2s", lineHeight: 1.3,
                          }}>
                            {link.label}
                          </Typography>
                          {link.badge && (
                            <Chip label={link.badge} size="small" sx={{
                              height: 16, fontSize: "0.58rem", fontWeight: 700, px: 0.2,
                              bgcolor: link.badge === "New" ? alpha("#22C55E", 0.15)
                                : link.badge === "Hot" ? alpha("#FF6B35", 0.15)
                                : link.badge === "Hiring" ? alpha("#A855F7", 0.15)
                                : link.badge === "Free" ? alpha("#00D4FF", 0.15)
                                : alpha("#EAB308", 0.15),
                              color: link.badge === "New" ? "#22C55E"
                                : link.badge === "Hot" ? "#FF6B35"
                                : link.badge === "Hiring" ? "#A855F7"
                                : link.badge === "Free" ? "#00D4FF"
                                : "#EAB308",
                            }} />
                          )}
                        </Box>
                      ))}
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>

            {/* ── Row 2: Offices ── */}
            <Box sx={{
              p: { xs: 2.5, md: 3 }, borderRadius: 3, mb: 5,
              bgcolor: alpha("#ffffff", 0.02),
              border: `1px solid ${alpha("#ffffff", 0.06)}`,
            }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2.5 }}>
                <LocationOnIcon sx={{ color: "#FF6B35", fontSize: 18 }} />
                <Typography variant="caption" sx={{
                  fontWeight: 700, textTransform: "uppercase",
                  letterSpacing: "0.08em", fontSize: "0.68rem", color: "text.secondary",
                }}>
                  Our Offices
                </Typography>
              </Box>
              <Grid container spacing={2}>
                {offices.map((o, i) => (
                  <Grid item xs={12} sm={4} key={i}>
                    <Box sx={{
                      display: "flex", gap: 1.5, p: 1.5, borderRadius: 2,
                      cursor: "pointer",
                      "&:hover": { bgcolor: alpha("#ffffff", 0.03) },
                      transition: "background 0.2s",
                    }}>
                      <Typography sx={{ fontSize: "1.6rem", flexShrink: 0 }}>{o.flag}</Typography>
                      <Box>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.3 }}>
                          <Typography variant="body2" sx={{ fontWeight: 700, fontSize: "0.9rem" }}>{o.city}</Typography>
                          <Chip label={o.type} size="small" sx={{
                            height: 16, fontSize: "0.58rem", fontWeight: 700,
                            bgcolor: alpha("#FF6B35", 0.12), color: "#FF6B35",
                          }} />
                        </Box>
                        <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.72rem", lineHeight: 1.5 }}>
                          {o.address}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>

            {/* ── Row 3: Awards ── */}
            <Box sx={{ mb: 5 }}>
              <Typography variant="caption" sx={{
                color: "text.secondary", fontWeight: 700, textTransform: "uppercase",
                letterSpacing: "0.08em", fontSize: "0.65rem", mb: 2, display: "block",
              }}>
                Recognised By
              </Typography>
              <Stack direction="row" flexWrap="wrap" gap={1.5} useFlexGap>
                {awards.map((a, i) => (
                  <Box key={i} sx={{
                    display: "flex", alignItems: "center", gap: 1,
                    px: 2, py: 1, borderRadius: 2,
                    bgcolor: alpha(a.color, 0.07),
                    border: `1px solid ${alpha(a.color, 0.2)}`,
                    cursor: "pointer",
                    "&:hover": { bgcolor: alpha(a.color, 0.12), borderColor: alpha(a.color, 0.35) },
                    transition: "all 0.2s",
                  }}>
                    <WorkspacePremiumIcon sx={{ color: a.color, fontSize: 15 }} />
                    <Typography variant="caption" sx={{ color: "text.primary", fontWeight: 600, fontSize: "0.75rem" }}>
                      {a.label}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>

            <Divider sx={{ borderColor: alpha("#ffffff", 0.07), mb: 3.5 }} />

            {/* ── Bottom bar ── */}
            <Box sx={{
              display: "flex", flexDirection: { xs: "column", md: "row" },
              justifyContent: "space-between", alignItems: { xs: "flex-start", md: "center" },
              gap: 2, pb: 4,
            }}>
              {/* Left */}
              <Box>
                <Typography variant="caption" sx={{ color: alpha("#ffffff", 0.3), fontSize: "0.78rem" }}>
                  © 2025 Diclev Digital Pvt. Ltd. All rights reserved.
                </Typography>
                <Box sx={{ display: "flex", gap: 2, mt: 0.5, flexWrap: "wrap" }}>
                  {["Privacy", "Terms", "Cookies", "Sitemap"].map((l, i) => (
                    <Typography key={i} variant="caption" sx={{
                      color: alpha("#ffffff", 0.25), cursor: "pointer", fontSize: "0.72rem",
                      "&:hover": { color: alpha("#ffffff", 0.5) }, transition: "color 0.2s",
                    }}>{l}</Typography>
                  ))}
                </Box>
              </Box>

              {/* Center — made with love */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                <Typography variant="caption" sx={{ color: alpha("#ffffff", 0.2), fontSize: "0.72rem" }}>
                  Crafted with
                </Typography>
                <Box sx={{ color: "#FF6B35", fontSize: 14, display: "flex" }}>
                  <AutoAwesomeIcon sx={{ fontSize: 14 }} />
                </Box>
                <Typography variant="caption" sx={{ color: alpha("#ffffff", 0.2), fontSize: "0.72rem" }}>
                  in Mumbai
                </Typography>
              </Box>

              {/* Right — back to top */}
              <Button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                size="small"
                endIcon={<OpenInNewIcon sx={{ fontSize: "13px !important", transform: "rotate(-90deg)" }} />}
                sx={{
                  color: "text.secondary", fontSize: "0.78rem", fontWeight: 600,
                  border: `1px solid ${alpha("#ffffff", 0.1)}`,
                  px: 2, py: 0.8, borderRadius: 2,
                  "&:hover": {
                    color: "white", borderColor: alpha("#FF6B35", 0.4),
                    bgcolor: alpha("#FF6B35", 0.07),
                  },
                  transition: "all 0.25s",
                }}
              >
                Back to top
              </Button>
            </Box>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}