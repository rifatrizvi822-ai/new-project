import { useState, useEffect, useRef } from "react";
import {
  AppBar, Toolbar, Box, Typography, Button, Container,
  IconButton, Drawer, List, ListItem, Collapse,
  Chip, Stack, Divider, Avatar,
} from "@mui/material";
import { createTheme, ThemeProvider, alpha } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import BoltIcon from "@mui/icons-material/Bolt";
import EastIcon from "@mui/icons-material/East";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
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
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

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
  },
});

// ── Mega Menu Data ──────────────────────────────────────────────
const megaMenus = {
  Services: {
    featured: {
      label: "Most Popular",
      title: "Growth Engine Package",
      desc: "Our flagship all-in-one strategy combining SEO, Paid Media, and Content to 10x your brand.",
      color: "#FF6B35",
      cta: "Explore Package",
    },
    items: [
      { icon: <SearchIcon sx={{ fontSize: 20 }} />, title: "SEO Strategy", desc: "Rank higher, convert faster", color: "#FF6B35" },
      { icon: <CampaignIcon sx={{ fontSize: 20 }} />, title: "Paid Campaigns", desc: "Precision Google & Meta ads", color: "#00D4FF" },
      { icon: <ShareIcon sx={{ fontSize: 20 }} />, title: "Social Growth", desc: "Build obsessive communities", color: "#A855F7" },
      { icon: <BarChartIcon sx={{ fontSize: 20 }} />, title: "Analytics & CRO", desc: "Turn data into decisions", color: "#22C55E" },
      { icon: <BoltIcon sx={{ fontSize: 20 }} />, title: "Content Engine", desc: "Authority-building content", color: "#EAB308" },
      { icon: <TrendingUpIcon sx={{ fontSize: 20 }} />, title: "Growth Hacking", desc: "Unconventional rapid gains", color: "#EC4899" },
    ],
  },
  Company: {
    featured: {
      label: "Now Hiring",
      title: "Join the Diclev Team",
      desc: "We're looking for obsessed marketers, strategists, and creatives. Remote-first. High-impact.",
      color: "#00D4FF",
      cta: "See Open Roles",
    },
    items: [
      { icon: <GroupsIcon sx={{ fontSize: 20 }} />, title: "About Us", desc: "Our story and mission", color: "#00D4FF" },
      { icon: <WorkspacePremiumIcon sx={{ fontSize: 20 }} />, title: "Awards & Recognition", desc: "Industry accolades", color: "#EAB308" },
      { icon: <AutoAwesomeIcon sx={{ fontSize: 20 }} />, title: "Case Studies", desc: "Proof in the numbers", color: "#FF6B35" },
      { icon: <ArticleIcon sx={{ fontSize: 20 }} />, title: "Blog & Insights", desc: "Marketing intel & trends", color: "#A855F7" },
      { icon: <PhoneIcon sx={{ fontSize: 20 }} />, title: "Contact Us", desc: "Let's start a conversation", color: "#22C55E" },
    ],
  },
  Resources: {
    featured: {
      label: "Free Download",
      title: "2025 Digital Marketing Playbook",
      desc: "80 pages of proven frameworks, channel strategies, and templates used by 500+ brands.",
      color: "#A855F7",
      cta: "Download Free",
    },
    items: [
      { icon: <ArticleIcon sx={{ fontSize: 20 }} />, title: "Blog", desc: "Weekly growth strategies", color: "#A855F7" },
      { icon: <AutoAwesomeIcon sx={{ fontSize: 20 }} />, title: "Free Tools", desc: "ROI calculators & audits", color: "#22C55E" },
      { icon: <BarChartIcon sx={{ fontSize: 20 }} />, title: "Webinars", desc: "Live & recorded sessions", color: "#00D4FF" },
      { icon: <WorkspacePremiumIcon sx={{ fontSize: 20 }} />, title: "Templates", desc: "Campaign-ready assets", color: "#EAB308" },
    ],
  },
};

const simpleLinks = ["Work", "Pricing"];

// ── Mega Dropdown Panel ──────────────────────────────────────────
const MegaDropdown = ({ data, visible }) => (
  <Box sx={{
    position: "absolute", top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)",
    width: 680, bgcolor: alpha("#0D1117", 0.98),
    backdropFilter: "blur(24px)", border: `1px solid ${alpha("#ffffff", 0.1)}`,
    borderRadius: 3, boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
    p: 2.5, zIndex: 1300,
    opacity: visible ? 1 : 0, pointerEvents: visible ? "auto" : "none",
    transform: visible
      ? "translateX(-50%) translateY(0)"
      : "translateX(-50%) translateY(-8px)",
    transition: "opacity 0.22s ease, transform 0.22s ease",
  }}>
    <Box sx={{ display: "flex", gap: 2 }}>
      {/* Items grid */}
      <Box sx={{ flex: 1 }}>
        <Typography variant="caption" sx={{
          color: "text.secondary", fontWeight: 600, letterSpacing: "0.08em",
          textTransform: "uppercase", fontSize: "0.68rem", px: 1, mb: 1, display: "block",
        }}>
          What we offer
        </Typography>
        <Box sx={{
          display: "grid",
          gridTemplateColumns: data.items.length > 4 ? "1fr 1fr" : "1fr",
          gap: 0.5,
        }}>
          {data.items.map((item, i) => (
            <Box key={i} sx={{
              display: "flex", alignItems: "flex-start", gap: 1.5, p: 1.5,
              borderRadius: 2, cursor: "pointer",
              "&:hover": { bgcolor: alpha(item.color, 0.07) },
              transition: "background 0.2s",
            }}>
              <Box sx={{
                width: 34, height: 34, borderRadius: 1.5, flexShrink: 0,
                bgcolor: alpha(item.color, 0.12),
                display: "flex", alignItems: "center", justifyContent: "center", color: item.color,
              }}>{item.icon}</Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700, fontSize: "0.82rem", lineHeight: 1.3 }}>
                  {item.title}
                </Typography>
                <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.72rem" }}>
                  {item.desc}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Featured card */}
      <Box sx={{ width: 200, flexShrink: 0 }}>
        <Box sx={{
          p: 2.5, borderRadius: 2.5, height: "100%",
          background: `linear-gradient(135deg, ${alpha(data.featured.color, 0.12)}, ${alpha(data.featured.color, 0.04)})`,
          border: `1px solid ${alpha(data.featured.color, 0.22)}`,
          display: "flex", flexDirection: "column", justifyContent: "space-between",
        }}>
          <Box>
            <Chip label={data.featured.label} size="small" sx={{
              mb: 1.5, bgcolor: alpha(data.featured.color, 0.15),
              color: data.featured.color, fontSize: "0.65rem", fontWeight: 700,
              border: `1px solid ${alpha(data.featured.color, 0.3)}`, height: 20,
            }} />
            <Typography variant="body2" sx={{ fontWeight: 800, lineHeight: 1.4, mb: 1, fontSize: "0.88rem" }}>
              {data.featured.title}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary", lineHeight: 1.6, display: "block", fontSize: "0.72rem" }}>
              {data.featured.desc}
            </Typography>
          </Box>
          <Button size="small" endIcon={<EastIcon sx={{ fontSize: 13 }} />} sx={{
            mt: 2, bgcolor: alpha(data.featured.color, 0.15),
            color: data.featured.color, fontWeight: 700, fontSize: "0.75rem", px: 1.5,
            borderRadius: 1.5,
            "&:hover": { bgcolor: alpha(data.featured.color, 0.25) },
          }}>
            {data.featured.cta}
          </Button>
        </Box>
      </Box>
    </Box>
  </Box>
);

// ── Mobile Accordion Item ────────────────────────────────────────
const MobileAccordion = ({ label, data, onClose }) => {
  const [open, setOpen] = useState(false);
  return (
    <Box>
      <Box
        onClick={() => setOpen(!open)}
        sx={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          px: 2, py: 1.8, cursor: "pointer", borderRadius: 2,
          "&:hover": { bgcolor: alpha("#ffffff", 0.04) }, transition: "background 0.2s",
        }}
      >
        <Typography variant="body1" sx={{ fontWeight: 700, fontSize: "1.05rem" }}>{label}</Typography>
        <ExpandMoreIcon sx={{
          color: "text.secondary", fontSize: 20,
          transform: open ? "rotate(180deg)" : "none",
          transition: "transform 0.3s",
        }} />
      </Box>
      <Collapse in={open}>
        <Box sx={{ px: 2, pb: 1 }}>
          {data.items.map((item, i) => (
            <Box key={i} onClick={onClose} sx={{
              display: "flex", alignItems: "center", gap: 1.5, py: 1.2,
              cursor: "pointer", "&:hover": { "& .title": { color: item.color } }, transition: "all 0.2s",
            }}>
              <Box sx={{
                width: 30, height: 30, borderRadius: 1.5, flexShrink: 0,
                bgcolor: alpha(item.color, 0.12),
                display: "flex", alignItems: "center", justifyContent: "center", color: item.color,
              }}>{item.icon}</Box>
              <Box>
                <Typography className="title" variant="body2" sx={{ fontWeight: 600, fontSize: "0.85rem", transition: "color 0.2s" }}>
                  {item.title}
                </Typography>
                <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.72rem" }}>{item.desc}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Collapse>
    </Box>
  );
};

// ── Main Header ──────────────────────────────────────────────────
export default function DiclевHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeMenu, setActiveMenu] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const el = document.documentElement;
      const progress = (window.scrollY / (el.scrollHeight - el.clientHeight)) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseEnter = (key) => {
    clearTimeout(timeoutRef.current);
    if (megaMenus[key]) setActiveMenu(key);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 180);
  };

  // Demo page simulation
  const [activePage, setActivePage] = useState("Home");
  const allPages = ["Home", ...Object.keys(megaMenus), ...simpleLinks];

  return (
    <ThemeProvider theme={theme}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />

      {/* ── Demo Preview Shell ── */}
      <Box sx={{
        minHeight: "100vh", bgcolor: "background.default",
        backgroundImage: `linear-gradient(${alpha("#fff", 0.025)} 1px, transparent 1px), linear-gradient(90deg, ${alpha("#fff", 0.025)} 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }}>

        {/* ── THE HEADER ── */}
        <AppBar
          position="fixed"
          elevation={0}
          onMouseLeave={handleMouseLeave}
          sx={{
            bgcolor: scrolled ? alpha("#050810", 0.94) : "transparent",
            backdropFilter: scrolled ? "blur(24px)" : "none",
            borderBottom: scrolled
              ? `1px solid ${alpha("#ffffff", 0.07)}`
              : "1px solid transparent",
            transition: "all 0.4s ease",
          }}
        >
          {/* Scroll progress bar */}
          <Box sx={{
            position: "absolute", bottom: 0, left: 0, height: 2,
            width: `${scrollProgress}%`,
            background: "linear-gradient(90deg, #FF6B35, #FF3366, #A855F7)",
            transition: "width 0.1s linear",
          }} />

          <Container maxWidth="xl">
            <Toolbar disableGutters sx={{ py: 1.2, gap: 1 }}>

              {/* ── Logo ── */}
              <Box sx={{
                display: "flex", alignItems: "center", gap: 1.2,
                mr: 4, cursor: "pointer", flexShrink: 0,
                "&:hover .logo-box": { transform: "rotate(-8deg) scale(1.08)" },
              }}>
                <Box className="logo-box" sx={{
                  width: 38, height: 38, borderRadius: 1.5,
                  background: "linear-gradient(135deg, #FF6B35 0%, #FF3366 100%)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 4px 16px rgba(255,107,53,0.4)",
                  transition: "transform 0.3s ease",
                }}>
                  <BoltIcon sx={{ color: "white", fontSize: 22 }} />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{
                    fontWeight: 800, letterSpacing: "-0.03em",
                    fontSize: "1.25rem", lineHeight: 1,
                    background: "linear-gradient(90deg, #F0F4FF, #8892A4)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  }}>
                    diclev
                  </Typography>
                  <Typography variant="caption" sx={{
                    fontSize: "0.58rem", letterSpacing: "0.12em",
                    textTransform: "uppercase", color: alpha("#FF6B35", 0.8),
                    fontFamily: "'DM Sans'", fontWeight: 500,
                  }}>
                    digital marketing
                  </Typography>
                </Box>
              </Box>

              {/* ── Desktop Nav ── */}
              <Box sx={{ display: { xs: "none", lg: "flex" }, alignItems: "center", gap: 0.5, flex: 1 }}>
                {Object.keys(megaMenus).map((key) => (
                  <Box
                    key={key}
                    onMouseEnter={() => handleMouseEnter(key)}
                    sx={{ position: "relative" }}
                  >
                    <Button
                      endIcon={
                        <KeyboardArrowDownIcon sx={{
                          fontSize: "16px !important",
                          transform: activeMenu === key ? "rotate(180deg)" : "none",
                          transition: "transform 0.25s",
                          color: activeMenu === key ? "#FF6B35" : "inherit",
                        }} />
                      }
                      sx={{
                        color: activeMenu === key ? "white" : "text.secondary",
                        fontWeight: 600, fontSize: "0.875rem", px: 1.8, py: 1,
                        borderRadius: 2,
                        bgcolor: activeMenu === key ? alpha("#ffffff", 0.06) : "transparent",
                        "&:hover": { color: "white", bgcolor: alpha("#ffffff", 0.05) },
                        transition: "all 0.2s",
                      }}
                    >
                      {key}
                    </Button>
                    <MegaDropdown data={megaMenus[key]} visible={activeMenu === key} />
                  </Box>
                ))}

                {simpleLinks.map((link) => (
                  <Button
                    key={link}
                    onClick={() => setActivePage(link)}
                    sx={{
                      color: activePage === link ? "white" : "text.secondary",
                      fontWeight: 600, fontSize: "0.875rem", px: 1.8, py: 1,
                      borderRadius: 2,
                      "&:hover": { color: "white", bgcolor: alpha("#ffffff", 0.05) },
                      transition: "all 0.2s",
                      position: "relative",
                      "&::after": activePage === link ? {
                        content: '""', position: "absolute", bottom: 4,
                        left: "50%", transform: "translateX(-50%)",
                        width: 16, height: 2, borderRadius: 1,
                        background: "linear-gradient(90deg, #FF6B35, #FF3366)",
                      } : {},
                    }}
                  >
                    {link}
                  </Button>
                ))}
              </Box>

              {/* ── Right Actions ── */}
              <Box sx={{ display: { xs: "none", lg: "flex" }, alignItems: "center", gap: 1.5, ml: "auto" }}>
                {/* Status badge */}
                <Box sx={{
                  display: "flex", alignItems: "center", gap: 1,
                  px: 1.5, py: 0.6, borderRadius: 2,
                  bgcolor: alpha("#22C55E", 0.08),
                  border: `1px solid ${alpha("#22C55E", 0.2)}`,
                }}>
                  <Box sx={{
                    width: 7, height: 7, borderRadius: "50%", bgcolor: "#22C55E",
                    boxShadow: "0 0 0 2px rgba(34,197,94,0.3)",
                    animation: "pulse 2s infinite",
                    "@keyframes pulse": {
                      "0%, 100%": { opacity: 1 },
                      "50%": { opacity: 0.5 },
                    },
                  }} />
                  <Typography variant="caption" sx={{ color: "#22C55E", fontWeight: 600, fontSize: "0.72rem", fontFamily: "'DM Sans'" }}>
                    Taking new clients
                  </Typography>
                </Box>

                <Button variant="text" sx={{
                  color: "text.secondary", fontWeight: 600, fontSize: "0.875rem",
                  "&:hover": { color: "white" },
                }}>
                  Log in
                </Button>

                <Button
                  variant="contained"
                  endIcon={<EastIcon sx={{ fontSize: "16px !important" }} />}
                  sx={{
                    background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                    px: 2.5, py: 1, fontSize: "0.875rem",
                    boxShadow: "0 4px 20px rgba(255,107,53,0.4)",
                    "&:hover": {
                      boxShadow: "0 8px 28px rgba(255,107,53,0.6)",
                      transform: "translateY(-1px)",
                    },
                    transition: "all 0.25s",
                  }}
                >
                  Get Started
                </Button>
              </Box>

              {/* ── Mobile Hamburger ── */}
              <Box sx={{ display: { xs: "flex", lg: "none" }, ml: "auto", alignItems: "center", gap: 1 }}>
                <Button variant="contained" size="small" sx={{
                  background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                  px: 2, fontSize: "0.8rem",
                  boxShadow: "0 4px 16px rgba(255,107,53,0.35)",
                }}>
                  Get Started
                </Button>
                <IconButton
                  onClick={() => setDrawerOpen(true)}
                  sx={{
                    color: "white", bgcolor: alpha("#ffffff", 0.06),
                    borderRadius: 2, width: 40, height: 40,
                    "&:hover": { bgcolor: alpha("#ffffff", 0.1) },
                  }}
                >
                  <MenuIcon />
                </IconButton>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>

        {/* ── Mobile Drawer ── */}
        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          PaperProps={{
            sx: {
              width: { xs: "100vw", sm: 380 },
              bgcolor: "#050810",
              backgroundImage: "none",
              borderLeft: `1px solid ${alpha("#ffffff", 0.08)}`,
            },
          }}
        >
          <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
            {/* Drawer header */}
            <Box sx={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              px: 3, py: 2.5,
              borderBottom: `1px solid ${alpha("#ffffff", 0.07)}`,
            }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                <Box sx={{
                  width: 34, height: 34, borderRadius: 1.5,
                  background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 4px 12px rgba(255,107,53,0.35)",
                }}>
                  <BoltIcon sx={{ color: "white", fontSize: 18 }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 800, fontSize: "1.1rem" }}>diclev</Typography>
              </Box>
              <IconButton onClick={() => setDrawerOpen(false)} sx={{
                color: "text.secondary", bgcolor: alpha("#ffffff", 0.05),
                borderRadius: 2, "&:hover": { color: "white", bgcolor: alpha("#ffffff", 0.1) },
              }}>
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>

            {/* Status */}
            <Box sx={{ px: 3, py: 2 }}>
              <Box sx={{
                display: "inline-flex", alignItems: "center", gap: 1,
                px: 1.5, py: 0.8, borderRadius: 2,
                bgcolor: alpha("#22C55E", 0.08), border: `1px solid ${alpha("#22C55E", 0.2)}`,
              }}>
                <Box sx={{
                  width: 7, height: 7, borderRadius: "50%", bgcolor: "#22C55E",
                  animation: "pulse 2s infinite",
                  "@keyframes pulse": { "0%,100%": { opacity: 1 }, "50%": { opacity: 0.4 } },
                }} />
                <Typography variant="caption" sx={{ color: "#22C55E", fontWeight: 600, fontSize: "0.72rem" }}>
                  Currently taking new clients
                </Typography>
              </Box>
            </Box>

            {/* Nav items */}
            <Box sx={{ flex: 1, overflowY: "auto", px: 1.5, pb: 3 }}>
              {Object.entries(megaMenus).map(([key, data]) => (
                <MobileAccordion key={key} label={key} data={data} onClose={() => setDrawerOpen(false)} />
              ))}

              <Divider sx={{ my: 1.5, borderColor: alpha("#ffffff", 0.06) }} />

              {simpleLinks.map((link) => (
                <Box
                  key={link}
                  onClick={() => setDrawerOpen(false)}
                  sx={{
                    px: 2, py: 1.8, cursor: "pointer", borderRadius: 2,
                    "&:hover": { bgcolor: alpha("#ffffff", 0.04) }, transition: "background 0.2s",
                  }}
                >
                  <Typography variant="body1" sx={{ fontWeight: 700, fontSize: "1.05rem" }}>{link}</Typography>
                </Box>
              ))}

              <Divider sx={{ my: 1.5, borderColor: alpha("#ffffff", 0.06) }} />

              <Box sx={{ px: 2, py: 1.5 }}>
                <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: "0.68rem" }}>
                  Account
                </Typography>
              </Box>
              {["Log in", "Sign up"].map((l) => (
                <Box key={l} onClick={() => setDrawerOpen(false)} sx={{
                  px: 2, py: 1.4, cursor: "pointer", borderRadius: 2,
                  "&:hover": { bgcolor: alpha("#ffffff", 0.04) }, transition: "background 0.2s",
                }}>
                  <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 600 }}>{l}</Typography>
                </Box>
              ))}
            </Box>

            {/* Bottom CTA */}
            <Box sx={{ p: 3, borderTop: `1px solid ${alpha("#ffffff", 0.07)}` }}>
              <Box sx={{
                p: 2.5, borderRadius: 2.5, mb: 2,
                background: `linear-gradient(135deg, ${alpha("#FF6B35", 0.1)}, ${alpha("#FF3366", 0.06)})`,
                border: `1px solid ${alpha("#FF6B35", 0.2)}`,
              }}>
                <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>Free Growth Audit</Typography>
                <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 1.5, lineHeight: 1.6 }}>
                  Get a personalised report on where your brand is leaving revenue on the table.
                </Typography>
                <Button fullWidth variant="contained" size="small" endIcon={<EastIcon sx={{ fontSize: 14 }} />} sx={{
                  background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                  py: 1, fontSize: "0.82rem",
                  boxShadow: "0 4px 16px rgba(255,107,53,0.35)",
                }}>
                  Claim Free Audit
                </Button>
              </Box>
              <Stack direction="row" spacing={1}>
                <Avatar sx={{ width: 28, height: 28, bgcolor: alpha("#FF6B35", 0.15), color: "#FF6B35", fontSize: "0.7rem", fontWeight: 700 }}>A</Avatar>
                <Avatar sx={{ width: 28, height: 28, bgcolor: alpha("#00D4FF", 0.15), color: "#00D4FF", fontSize: "0.7rem", fontWeight: 700 }}>M</Avatar>
                <Avatar sx={{ width: 28, height: 28, bgcolor: alpha("#A855F7", 0.15), color: "#A855F7", fontSize: "0.7rem", fontWeight: 700 }}>R</Avatar>
                <Typography variant="caption" sx={{ color: "text.secondary", my: "auto", fontSize: "0.72rem" }}>
                  Meet our team →
                </Typography>
              </Stack>
            </Box>
          </Box>
        </Drawer>

        {/* ── Demo Page Content ── */}
        <Box sx={{ pt: "80px" }}>
          {/* Hero placeholder to show scroll behavior */}
          <Box sx={{
            minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
            position: "relative",
          }}>
            <Box sx={{
              position: "absolute", width: 400, height: 400, borderRadius: "50%",
              background: "#FF6B35", filter: "blur(200px)", opacity: 0.08,
              top: "50%", left: "50%", transform: "translate(-50%, -50%)", pointerEvents: "none",
            }} />
            <Box sx={{ textAlign: "center", px: 3, position: "relative" }}>
              <Chip label="Header Preview" sx={{
                mb: 3, bgcolor: alpha("#FF6B35", 0.1), color: "#FF6B35",
                border: `1px solid ${alpha("#FF6B35", 0.3)}`, fontFamily: "'DM Sans'",
              }} />
              <Typography variant="h1" sx={{
                fontSize: { xs: "2.5rem", md: "5rem" }, letterSpacing: "-0.04em",
                lineHeight: 1.0, mb: 3,
                background: "linear-gradient(135deg, #F0F4FF, #8892A4)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>
                Hover the nav.<br />
                <Box component="span" sx={{
                  background: "linear-gradient(90deg, #FF6B35, #FF3366, #A855F7)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                }}>Scroll the page.</Box>
              </Typography>
              <Typography variant="body1" sx={{ color: "text.secondary", fontSize: "1.1rem", maxWidth: 460, mx: "auto", lineHeight: 1.8 }}>
                The header frosts on scroll, tracks your reading progress, and opens rich mega-menus on desktop — and a full-screen drawer on mobile.
              </Typography>
            </Box>
          </Box>

          {/* Scroll content */}
          {[
            { label: "Services", color: "#FF6B35" },
            { label: "About Us", color: "#00D4FF" },
            { label: "Case Studies", color: "#A855F7" },
          ].map((section, i) => (
            <Box key={i} sx={{
              minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center",
              borderTop: `1px solid ${alpha("#ffffff", 0.05)}`,
              position: "relative", overflow: "hidden",
            }}>
              <Box sx={{
                position: "absolute", width: 300, height: 300, borderRadius: "50%",
                background: section.color, filter: "blur(160px)", opacity: 0.06, pointerEvents: "none",
              }} />
              <Box sx={{ textAlign: "center" }}>
                <Chip label={`Section ${i + 2}`} size="small" sx={{
                  mb: 2, bgcolor: alpha(section.color, 0.1), color: section.color,
                  border: `1px solid ${alpha(section.color, 0.25)}`,
                }} />
                <Typography variant="h2" sx={{
                  fontSize: { xs: "2rem", md: "3.5rem" }, letterSpacing: "-0.03em",
                  color: alpha("#F0F4FF", 0.25),
                }}>
                  {section.label}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </ThemeProvider>
  );
}