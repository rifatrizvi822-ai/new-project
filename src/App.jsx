import { useState, useEffect, useRef } from "react";
import {
  Box, Typography, Button, Container, IconButton,
  Drawer, Stack, Chip, Avatar, Divider, Collapse,
} from "@mui/material";
import { createTheme, ThemeProvider, alpha } from "@mui/material/styles";

// ── Import all Diclev pages/components ───────────────────────────
// Uncomment these when the files are in the same /src directory:
// import DiclевHomepage   from "./diclev-homepage";
// import DiclевAbout      from "./diclev-about";
// import DiclевServices   from "./diclev-services";
// import DiclевSlideshow  from "./diclev-slideshow";
// import DiclевContact    from "./diclev-contact";
// import DiclевBlog       from "./diclev-blog";
// import DiclевFooter     from "./diclev-footer";

// ── Icons ─────────────────────────────────────────────────────────
import BoltIcon              from "@mui/icons-material/Bolt";
import MenuIcon              from "@mui/icons-material/Menu";
import CloseIcon             from "@mui/icons-material/Close";
import EastIcon              from "@mui/icons-material/East";
import HomeIcon              from "@mui/icons-material/Home";
import InfoIcon              from "@mui/icons-material/Info";
import BuildIcon             from "@mui/icons-material/Build";
import SlideshowIcon         from "@mui/icons-material/Slideshow";
import ContactMailIcon       from "@mui/icons-material/ContactMail";
import ArticleIcon           from "@mui/icons-material/Article";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SearchIcon            from "@mui/icons-material/Search";
import CampaignIcon          from "@mui/icons-material/Campaign";
import BarChartIcon          from "@mui/icons-material/BarChart";
import ShareIcon             from "@mui/icons-material/Share";
import TrendingUpIcon        from "@mui/icons-material/TrendingUp";
import AutoAwesomeIcon       from "@mui/icons-material/AutoAwesome";
import GroupsIcon            from "@mui/icons-material/Groups";
import WorkspacePremiumIcon  from "@mui/icons-material/WorkspacePremium";
import PhoneIcon             from "@mui/icons-material/Phone";
import WhatsAppIcon          from "@mui/icons-material/WhatsApp";
import LocationOnIcon        from "@mui/icons-material/LocationOn";
import EmailIcon             from "@mui/icons-material/Email";
import LinkedInIcon          from "@mui/icons-material/LinkedIn";
import TwitterIcon           from "@mui/icons-material/Twitter";
import InstagramIcon         from "@mui/icons-material/Instagram";
import ExpandMoreIcon        from "@mui/icons-material/ExpandMore";
import CheckCircleIcon       from "@mui/icons-material/CheckCircle";
import StarIcon              from "@mui/icons-material/Star";

// ── Global Theme ──────────────────────────────────────────────────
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
    MuiCard: { styleOverrides: { root: { borderRadius: 3, backgroundImage: "none" } } },
  },
});

// ── Nav configuration ─────────────────────────────────────────────
const NAV_PAGES = [
  { id: "home",      label: "Home",      icon: <HomeIcon sx={{ fontSize: 18 }} />, color: "#FF6B35" },
  { id: "about",     label: "About",     icon: <InfoIcon sx={{ fontSize: 18 }} />, color: "#00D4FF" },
  { id: "services",  label: "Services",  icon: <BuildIcon sx={{ fontSize: 18 }} />, color: "#A855F7" },
  { id: "slideshow", label: "Showcase",  icon: <SlideshowIcon sx={{ fontSize: 18 }} />, color: "#22C55E" },
  { id: "blog",      label: "Blog",      icon: <ArticleIcon sx={{ fontSize: 18 }} />, color: "#EAB308" },
  { id: "contact",   label: "Contact",   icon: <ContactMailIcon sx={{ fontSize: 18 }} />, color: "#EC4899" },
];

// Mega-menu data for Services nav item
const serviceMenuItems = [
  { icon: <SearchIcon sx={{ fontSize: 18 }} />, title: "SEO Strategy",    desc: "Rank higher, convert faster",    color: "#FF6B35" },
  { icon: <CampaignIcon sx={{ fontSize: 18 }} />, title: "Paid Campaigns", desc: "Google, Meta & beyond",         color: "#00D4FF" },
  { icon: <ShareIcon sx={{ fontSize: 18 }} />,   title: "Social Growth",  desc: "Build obsessive communities",    color: "#A855F7" },
  { icon: <BarChartIcon sx={{ fontSize: 18 }} />, title: "Analytics & CRO",desc: "Data that earns its keep",     color: "#22C55E" },
  { icon: <AutoAwesomeIcon sx={{ fontSize: 18 }} />, title: "Content Engine", desc: "Publish once, rank forever", color: "#EAB308" },
  { icon: <TrendingUpIcon sx={{ fontSize: 18 }} />, title: "Growth Hacking", desc: "Unconventional & unstoppable", color: "#EC4899" },
];

// ── Helpers ───────────────────────────────────────────────────────
const GlowOrb = ({ color, size, top, left, right, bottom, blur, opacity = 0.35 }) => (
  <Box sx={{
    position: "absolute", width: size, height: size, borderRadius: "50%",
    background: color, filter: `blur(${blur || size * 2}px)`,
    top, left, right, bottom, pointerEvents: "none", zIndex: 0, opacity,
  }} />
);

// ── Page Placeholder (shown when real components are not imported) ─
const PagePlaceholder = ({ pageId, onNavigate }) => {
  const page = NAV_PAGES.find(p => p.id === pageId);
  if (!page) return null;

  const pageContent = {
    home: {
      headline: ["Growth that", "rewrites rules."],
      accent: "rewrites rules.",
      sub: "Diclev engineers compounding growth systems that turn your marketing budget into a self-amplifying asset — month after month.",
      stats: [
        { val: "500+", label: "Brands Scaled", color: "#FF6B35" },
        { val: "12×", label: "Average ROAS", color: "#00D4FF" },
        { val: "98%", label: "Client Retention", color: "#22C55E" },
        { val: "8yr", label: "Years of Edge", color: "#A855F7" },
      ],
    },
    about: {
      headline: ["We exist to make", "brands unstoppable."],
      accent: "brands unstoppable.",
      sub: "Diclev was born from a simple frustration: too many great products going unnoticed because of mediocre marketing. Since 2016, we've been the growth partner that changes that — for good.",
      stats: [
        { val: "40+", label: "Team Members", color: "#00D4FF" },
        { val: "4", label: "Global Offices", color: "#A855F7" },
        { val: "8yr", label: "Years of Mastery", color: "#22C55E" },
        { val: "#1", label: "Agency in Rajasthan", color: "#FF6B35" },
      ],
    },
    services: {
      headline: ["Six weapons.", "One mission."],
      accent: "One mission.",
      sub: "Every service we offer is engineered around one outcome — compounding, measurable, revenue-driving growth for your brand.",
      stats: [
        { val: "6", label: "Core Services", color: "#A855F7" },
        { val: "9.2×", label: "Avg. ROAS", color: "#00D4FF" },
        { val: "3.4×", label: "Traffic Lift (SEO)", color: "#FF6B35" },
        { val: "2.8×", label: "CRO Improvement", color: "#22C55E" },
      ],
    },
    slideshow: {
      headline: ["Stories told", "through data."],
      accent: "through data.",
      sub: "Five hero slides. Five services. Five proofs that the right system — not the biggest budget — is what grows brands.",
      stats: [
        { val: "5", label: "Service Showcases", color: "#22C55E" },
        { val: "3", label: "Case Studies", color: "#00D4FF" },
        { val: "5", label: "Client Testimonials", color: "#A855F7" },
        { val: "∞", label: "Scroll-able Insights", color: "#FF6B35" },
      ],
    },
    blog: {
      headline: ["Insights that", "actually compound."],
      accent: "actually compound.",
      sub: "Frameworks, playbooks and data-backed strategies from the team that manages ₹500Cr+ in marketing spend. No filler. No fluff.",
      stats: [
        { val: "48+", label: "Published Articles", color: "#EAB308" },
        { val: "200K", label: "Monthly Readers", color: "#FF6B35" },
        { val: "12K", label: "Newsletter Subs", color: "#00D4FF" },
        { val: "8", label: "New Posts / Month", color: "#22C55E" },
      ],
    },
    contact: {
      headline: ["Every great brand", "starts with hello."],
      accent: "starts with hello.",
      sub: "Whether you're ready to launch, stuck on strategy, or simply curious — our team in Udaipur is ready to turn your ambitions into a measurable plan.",
      stats: [
        { val: "2hr", label: "Average Reply Time", color: "#FF6B35" },
        { val: "Free", label: "Strategy Call", color: "#22C55E" },
        { val: "30min", label: "No-fluff Audit", color: "#00D4FF" },
        { val: "0", label: "Lock-in Contracts", color: "#A855F7" },
      ],
    },
  };

  const content = pageContent[pageId];
  const color = page.color;

  return (
    <Box sx={{
      minHeight: "80vh", display: "flex", alignItems: "center",
      position: "relative", overflow: "hidden",
    }}>
      <GlowOrb color={color} size={500} top="-120px" left="-100px" blur={260} opacity={0.12} />
      <GlowOrb color={color} size={350} bottom="-80px" right="-80px" blur={200} opacity={0.09} />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, py: 10 }}>
        <Box sx={{ maxWidth: 680 }}>
          <Chip
            label={`📍 ${page.label} · Diclev Digital`}
            size="small"
            sx={{
              mb: 3, bgcolor: alpha(color, 0.12), color,
              border: `1px solid ${alpha(color, 0.32)}`,
              fontFamily: "'DM Sans'", fontWeight: 600,
            }}
          />
          <Typography variant="h1" sx={{
            fontSize: { xs: "2.8rem", md: "5rem" },
            lineHeight: 0.98, letterSpacing: "-0.04em", mb: 3,
          }}>
            {content.headline.map((line, i) => (
              <Box key={i} component="span" sx={{
                display: "block",
                ...(line === content.accent ? {
                  background: `linear-gradient(90deg, ${color}, ${alpha(color, 0.65)})`,
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                } : {}),
              }}>
                {line}
              </Box>
            ))}
          </Typography>
          <Typography variant="body1" sx={{
            color: "text.secondary", fontSize: { xs: "1rem", md: "1.1rem" },
            lineHeight: 1.85, mb: 5, maxWidth: 540,
          }}>
            {content.sub}
          </Typography>

          {/* Stats */}
          <Box sx={{
            display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 2, mb: 5,
            maxWidth: 480,
          }}>
            {content.stats.map((s, i) => (
              <Box key={i} sx={{
                p: 2.5, borderRadius: 2.5,
                bgcolor: alpha(s.color, 0.06),
                border: `1px solid ${alpha(s.color, 0.18)}`,
                transition: "all 0.3s",
                "&:hover": { bgcolor: alpha(s.color, 0.11), transform: "translateY(-2px)" },
              }}>
                <Typography variant="h4" sx={{
                  fontWeight: 800, letterSpacing: "-0.03em",
                  background: `linear-gradient(135deg, ${s.color}, ${alpha(s.color, 0.55)})`,
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  fontSize: "2rem",
                }}>
                  {s.val}
                </Typography>
                <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.75rem" }}>{s.label}</Typography>
              </Box>
            ))}
          </Box>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button
              variant="contained"
              size="large"
              endIcon={<EastIcon />}
              onClick={() => onNavigate("contact")}
              sx={{
                background: `linear-gradient(135deg, ${color}, ${alpha(color, 0.7)})`,
                px: 4, py: 1.7, fontSize: "0.95rem",
                boxShadow: `0 8px 28px ${alpha(color, 0.42)}`,
                "&:hover": { boxShadow: `0 14px 40px ${alpha(color, 0.62)}`, transform: "translateY(-2px)" },
                transition: "all 0.3s",
              }}
            >
              {pageId === "contact" ? "Get in Touch" : "Start Growing Now"}
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => onNavigate("services")}
              sx={{
                borderColor: alpha("#fff", 0.18), color: "text.primary", px: 4, py: 1.7,
                "&:hover": { borderColor: alpha("#fff", 0.4), bgcolor: alpha("#fff", 0.04) },
              }}
            >
              {pageId === "services" ? "View Pricing" : "Our Services"}
            </Button>
          </Stack>
        </Box>

        {/* Services preview on home */}
        {pageId === "home" && (
          <Box sx={{ mt: 8 }}>
            <Typography variant="caption" sx={{
              color: "text.secondary", fontWeight: 700, textTransform: "uppercase",
              letterSpacing: "0.08em", fontSize: "0.65rem", display: "block", mb: 2.5,
            }}>
              What we do
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
              {serviceMenuItems.map((s, i) => (
                <Box
                  key={i}
                  onClick={() => onNavigate("services")}
                  sx={{
                    display: "flex", alignItems: "center", gap: 1.2,
                    px: 2, py: 1, borderRadius: 2, cursor: "pointer",
                    bgcolor: alpha(s.color, 0.07),
                    border: `1px solid ${alpha(s.color, 0.18)}`,
                    transition: "all 0.25s",
                    "&:hover": { bgcolor: alpha(s.color, 0.14), borderColor: alpha(s.color, 0.35), transform: "translateY(-2px)" },
                  }}
                >
                  <Box sx={{ color: s.color, display: "flex", flexShrink: 0 }}>{s.icon}</Box>
                  <Typography variant="caption" sx={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.78rem" }}>
                    {s.title}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        )}

        {/* Contact details on contact page */}
        {pageId === "contact" && (
          <Box sx={{ mt: 7 }}>
            <Box sx={{
              display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2, maxWidth: 560,
            }}>
              {[
                { icon: <PhoneIcon sx={{ fontSize: 18 }} />, label: "Phone", val: "+91 94141 55754", color: "#FF6B35", href: "tel:+919414155754" },
                { icon: <WhatsAppIcon sx={{ fontSize: 18 }} />, label: "WhatsApp", val: "Chat with us", color: "#22C55E", href: "https://wa.me/919414155754" },
                { icon: <EmailIcon sx={{ fontSize: 18 }} />, label: "Email", val: "diclev@gmail.com", color: "#00D4FF", href: "mailto:diclev@gmail.com" },
                { icon: <LocationOnIcon sx={{ fontSize: 18 }} />, label: "Office", val: "12 A government press colony kishanpole, Udaipur", color: "#A855F7", href: "https://www.google.com/maps?q=12+A+Government+Press+Colony+Kishanpole+Udaipur" },
              ].map((c, i) => (
                <Box
                  key={i}
                  component="a"
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  sx={{
                    display: "flex", alignItems: "center", gap: 1.5, p: 2, borderRadius: 2,
                    textDecoration: "none",
                    bgcolor: alpha(c.color, 0.06), border: `1px solid ${alpha(c.color, 0.18)}`,
                    transition: "all 0.25s",
                    "&:hover": { bgcolor: alpha(c.color, 0.12), transform: "translateY(-2px)", boxShadow: `0 8px 24px ${alpha(c.color, 0.15)}` },
                  }}
                >
                  <Box sx={{
                    width: 36, height: 36, borderRadius: 1.5, flexShrink: 0,
                    bgcolor: alpha(c.color, 0.12), display: "flex", alignItems: "center",
                    justifyContent: "center", color: c.color,
                  }}>
                    {c.icon}
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: "text.secondary", display: "block", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      {c.label}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700, fontSize: "0.83rem", color: "text.primary" }}>{c.val}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </Container>
    </Box>
  );
};

// ── Footer ────────────────────────────────────────────────────────
const AppFooter = ({ onNavigate }) => (
  <Box sx={{
    borderTop: `1px solid ${alpha("#fff", 0.07)}`,
    bgcolor: alpha("#0D1117", 0.8),
    py: 6,
  }}>
    <Container maxWidth="lg">
      <Box sx={{
        display: "flex", flexWrap: "wrap", gap: 5,
        justifyContent: "space-between", mb: 5,
      }}>
        {/* Brand */}
        <Box sx={{ maxWidth: 300 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 2 }}>
            <Box sx={{
              width: 40, height: 40, borderRadius: 2,
              background: "linear-gradient(135deg, #FF6B35, #FF3366)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 4px 16px rgba(255,107,53,0.4)",
            }}>
              <BoltIcon sx={{ color: "white", fontSize: 22 }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1 }}>diclev</Typography>
              <Typography variant="caption" sx={{ fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: alpha("#FF6B35", 0.8), fontFamily: "'DM Sans'" }}>
                digital marketing
              </Typography>
            </Box>
          </Box>
          <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.85, fontSize: "0.88rem", mb: 2.5 }}>
            Engineering compounding growth systems for ambitious brands since 2016. Based in Udaipur, operating worldwide.
          </Typography>
          {/* Socials */}
          <Stack direction="row" spacing={1}>
            {[
              { icon: <LinkedInIcon sx={{ fontSize: 16 }} />, color: "#0077B5" },
              { icon: <TwitterIcon sx={{ fontSize: 16 }} />, color: "#1DA1F2" },
              { icon: <InstagramIcon sx={{ fontSize: 16 }} />, color: "#E1306C" },
              { icon: <WhatsAppIcon sx={{ fontSize: 16 }} />, color: "#22C55E" },
            ].map((s, i) => (
              <IconButton key={i} size="small" sx={{
                width: 34, height: 34, borderRadius: 1.5,
                bgcolor: alpha(s.color, 0.08), border: `1px solid ${alpha(s.color, 0.2)}`, color: s.color,
                "&:hover": { bgcolor: alpha(s.color, 0.2), transform: "translateY(-2px)" },
                transition: "all 0.25s",
              }}>
                {s.icon}
              </IconButton>
            ))}
          </Stack>
        </Box>

        {/* Nav links */}
        {[
          {
            heading: "Pages",
            links: NAV_PAGES.map(p => ({ label: p.label, id: p.id })),
          },
          {
            heading: "Services",
            links: serviceMenuItems.slice(0, 5).map(s => ({ label: s.title, id: "services" })),
          },
          {
            heading: "Contact",
            links: [
              { label: "+91 94141 55754", id: "contact" },
              { label: "diclev@gmail.com", id: "contact" },
              { label: "12 A government press colony kishanpole, Udaipur", id: "contact" },
              { label: "Rajasthan, India", id: "contact" },
            ],
          },
        ].map((col, ci) => (
          <Box key={ci}>
            <Typography variant="caption" sx={{
              color: "text.secondary", fontWeight: 700, textTransform: "uppercase",
              letterSpacing: "0.08em", fontSize: "0.65rem", display: "block", mb: 2,
            }}>
              {col.heading}
            </Typography>
            {col.links.map((link, li) => (
              <Typography
                key={li}
                variant="body2"
                onClick={() => onNavigate(link.id)}
                sx={{
                  color: "text.secondary", mb: 1.2, cursor: "pointer", fontSize: "0.85rem",
                  "&:hover": { color: "white" }, transition: "color 0.2s",
                }}
              >
                {link.label}
              </Typography>
            ))}
          </Box>
        ))}
      </Box>

      <Divider sx={{ borderColor: alpha("#fff", 0.07), mb: 3 }} />

      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
        <Typography variant="caption" sx={{ color: alpha("#fff", 0.3), fontSize: "0.75rem" }}>
          © 2025 Diclev Digital Pvt. Ltd. · All rights reserved.
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
          <Typography variant="caption" sx={{ color: alpha("#fff", 0.2), fontSize: "0.7rem" }}>Crafted with</Typography>
          <AutoAwesomeIcon sx={{ color: "#FF6B35", fontSize: 13 }} />
          <Typography variant="caption" sx={{ color: alpha("#fff", 0.2), fontSize: "0.7rem" }}>in Udaipur</Typography>
        </Box>
        <Box sx={{ display: "flex", gap: 2 }}>
          {["Privacy", "Terms", "Cookies"].map(l => (
            <Typography key={l} variant="caption" sx={{
              color: alpha("#fff", 0.25), cursor: "pointer", fontSize: "0.72rem",
              "&:hover": { color: alpha("#fff", 0.5) }, transition: "color 0.2s",
            }}>
              {l}
            </Typography>
          ))}
        </Box>
      </Box>
    </Container>
  </Box>
);

// ── Mobile Accordion Nav Item ─────────────────────────────────────
const MobileAccordionItem = ({ page, isServices, onNavigate, onClose }) => {
  const [open, setOpen] = useState(false);
  if (!isServices) {
    return (
      <Box
        onClick={() => { onNavigate(page.id); onClose(); }}
        sx={{
          display: "flex", alignItems: "center", gap: 1.5, px: 2, py: 1.8,
          cursor: "pointer", borderRadius: 2,
          "&:hover": { bgcolor: alpha(page.color, 0.06) }, transition: "background 0.2s",
        }}
      >
        <Box sx={{ color: page.color, display: "flex" }}>{page.icon}</Box>
        <Typography variant="body1" sx={{ fontWeight: 700, fontSize: "1rem" }}>{page.label}</Typography>
      </Box>
    );
  }
  return (
    <Box>
      <Box
        onClick={() => setOpen(o => !o)}
        sx={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          px: 2, py: 1.8, cursor: "pointer", borderRadius: 2,
          "&:hover": { bgcolor: alpha(page.color, 0.06) }, transition: "background 0.2s",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box sx={{ color: page.color, display: "flex" }}>{page.icon}</Box>
          <Typography variant="body1" sx={{ fontWeight: 700, fontSize: "1rem" }}>{page.label}</Typography>
        </Box>
        <ExpandMoreIcon sx={{
          color: "text.secondary", fontSize: 20,
          transform: open ? "rotate(180deg)" : "none", transition: "transform 0.3s",
        }} />
      </Box>
      <Collapse in={open}>
        <Box sx={{ px: 2, pb: 1 }}>
          {serviceMenuItems.map((s, i) => (
            <Box key={i} onClick={() => { onNavigate("services"); onClose(); }} sx={{
              display: "flex", alignItems: "center", gap: 1.5, py: 1.2, cursor: "pointer",
              "&:hover": { "& .svc-title": { color: s.color } }, transition: "all 0.2s",
            }}>
              <Box sx={{ width: 28, height: 28, borderRadius: 1.5, bgcolor: alpha(s.color, 0.12), display: "flex", alignItems: "center", justifyContent: "center", color: s.color, flexShrink: 0 }}>
                {s.icon}
              </Box>
              <Box>
                <Typography className="svc-title" variant="body2" sx={{ fontWeight: 700, fontSize: "0.82rem", transition: "color 0.2s" }}>{s.title}</Typography>
                <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.7rem" }}>{s.desc}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Collapse>
    </Box>
  );
};

// ── Main App ──────────────────────────────────────────────────────
export default function App() {
  const [activePage, setActivePage]   = useState("home");
  const [scrolled, setScrolled]       = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [drawerOpen, setDrawerOpen]   = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [pageTransition, setPageTransition] = useState(false);
  const servicesMenuRef = useRef(null);
  const hoverTimeout    = useRef(null);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const el = document.documentElement;
      setScrollProgress((window.scrollY / (el.scrollHeight - el.clientHeight)) * 100);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset scroll + animate page transition on navigate
  const navigate = (pageId) => {
    if (pageId === activePage) return;
    setPageTransition(true);
    setTimeout(() => {
      setActivePage(pageId);
      window.scrollTo({ top: 0, behavior: "instant" });
      setPageTransition(false);
    }, 220);
    setDrawerOpen(false);
    setServicesMenuOpen(false);
  };

  const currentPage = NAV_PAGES.find(p => p.id === activePage);
  const accentColor = currentPage?.color || "#FF6B35";

  // ── RENDER ────────────────────────────────────────────────────────
  return (
    <ThemeProvider theme={theme}>
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <Box sx={{ bgcolor: "background.default", minHeight: "100vh", position: "relative" }}>

        {/* ── HEADER ── */}
        <Box
          component="header"
          onMouseLeave={() => { hoverTimeout.current = setTimeout(() => setServicesMenuOpen(false), 160); }}
          sx={{
            position: "fixed", top: 0, left: 0, right: 0, zIndex: 1200,
            bgcolor: scrolled ? alpha("#050810", 0.93) : "transparent",
            backdropFilter: scrolled ? "blur(22px)" : "none",
            borderBottom: scrolled ? `1px solid ${alpha("#fff", 0.07)}` : "1px solid transparent",
            transition: "all 0.4s ease",
          }}
        >
          {/* Scroll progress line */}
          <Box sx={{
            position: "absolute", bottom: 0, left: 0, height: 2,
            width: `${scrollProgress}%`,
            background: `linear-gradient(90deg, ${accentColor}, ${alpha(accentColor, 0.5)})`,
            transition: "width 0.08s linear",
            boxShadow: `0 0 6px ${alpha(accentColor, 0.5)}`,
          }} />

          <Container maxWidth="xl">
            <Box sx={{
              display: "flex", alignItems: "center",
              py: 1.4, gap: 1,
            }}>

              {/* Logo */}
              <Box
                onClick={() => navigate("home")}
                sx={{
                  display: "flex", alignItems: "center", gap: 1.2,
                  cursor: "pointer", mr: { md: 4 }, flexShrink: 0,
                  "&:hover .logo-bolt": { transform: "rotate(-10deg) scale(1.1)" },
                }}
              >
                <Box className="logo-bolt" sx={{
                  width: 38, height: 38, borderRadius: 1.5,
                  background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 4px 16px rgba(255,107,53,0.4)",
                  transition: "transform 0.3s ease",
                }}>
                  <BoltIcon sx={{ color: "white", fontSize: 22 }} />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: "-0.03em", fontSize: "1.2rem", lineHeight: 1 }}>
                    diclev
                  </Typography>
                  <Typography variant="caption" sx={{
                    fontSize: "0.58rem", letterSpacing: "0.12em", textTransform: "uppercase",
                    color: alpha("#FF6B35", 0.8), fontFamily: "'DM Sans'", fontWeight: 500,
                  }}>
                    digital marketing
                  </Typography>
                </Box>
              </Box>

              {/* Desktop nav */}
              <Box sx={{ display: { xs: "none", lg: "flex" }, alignItems: "center", gap: 0.5, flex: 1 }}>
                {NAV_PAGES.map(page => (
                  <Box
                    key={page.id}
                    onMouseEnter={() => {
                      clearTimeout(hoverTimeout.current);
                      if (page.id === "services") setServicesMenuOpen(true);
                      else setServicesMenuOpen(false);
                    }}
                  >
                    <Button
                      onClick={() => navigate(page.id)}
                      endIcon={page.id === "services"
                        ? <KeyboardArrowDownIcon sx={{
                            fontSize: "15px !important",
                            transform: servicesMenuOpen ? "rotate(180deg)" : "none",
                            transition: "transform 0.25s",
                            color: activePage === "services" ? "#FF6B35" : "inherit",
                          }} />
                        : null}
                      sx={{
                        color: activePage === page.id ? "white" : "text.secondary",
                        fontWeight: 600, fontSize: "0.875rem", px: 1.8, py: 1,
                        borderRadius: 2,
                        bgcolor: activePage === page.id ? alpha(page.color, 0.12) : "transparent",
                        border: `1px solid ${activePage === page.id ? alpha(page.color, 0.28) : "transparent"}`,
                        position: "relative",
                        "&:hover": { color: "white", bgcolor: alpha("#fff", 0.05) },
                        transition: "all 0.22s",
                        // Active underline dot
                        "&::after": activePage === page.id ? {
                          content: '""', position: "absolute",
                          bottom: 4, left: "50%", transform: "translateX(-50%)",
                          width: 16, height: 2, borderRadius: 1,
                          background: `linear-gradient(90deg, ${page.color}, ${alpha(page.color, 0.6)})`,
                          boxShadow: `0 0 6px ${alpha(page.color, 0.5)}`,
                        } : {},
                      }}
                    >
                      {page.label}
                    </Button>

                    {/* Services mega-dropdown */}
                    {page.id === "services" && (
                      <Box sx={{
                        position: "absolute", top: "calc(100% + 6px)",
                        left: "50%", transform: "translateX(-50%)",
                        width: 560,
                        bgcolor: alpha("#0D1117", 0.97),
                        backdropFilter: "blur(24px)",
                        border: `1px solid ${alpha("#fff", 0.09)}`,
                        borderRadius: 3,
                        boxShadow: "0 28px 72px rgba(0,0,0,0.6)",
                        p: 2, zIndex: 1300,
                        opacity: servicesMenuOpen ? 1 : 0,
                        pointerEvents: servicesMenuOpen ? "auto" : "none",
                        transform: servicesMenuOpen
                          ? "translateX(-50%) translateY(0)"
                          : "translateX(-50%) translateY(-8px)",
                        transition: "opacity 0.22s ease, transform 0.22s ease",
                      }}>
                        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0.5 }}>
                          {serviceMenuItems.map((s, i) => (
                            <Box
                              key={i}
                              onClick={() => navigate("services")}
                              sx={{
                                display: "flex", alignItems: "flex-start", gap: 1.5,
                                p: 1.5, borderRadius: 2, cursor: "pointer",
                                "&:hover": { bgcolor: alpha(s.color, 0.07) },
                                transition: "background 0.2s",
                              }}
                            >
                              <Box sx={{
                                width: 34, height: 34, borderRadius: 1.5, flexShrink: 0,
                                bgcolor: alpha(s.color, 0.12), display: "flex",
                                alignItems: "center", justifyContent: "center", color: s.color,
                              }}>
                                {s.icon}
                              </Box>
                              <Box>
                                <Typography variant="body2" sx={{ fontWeight: 700, fontSize: "0.82rem" }}>{s.title}</Typography>
                                <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.7rem" }}>{s.desc}</Typography>
                              </Box>
                            </Box>
                          ))}
                        </Box>
                        <Box sx={{ mt: 1.5, pt: 1.5, borderTop: `1px solid ${alpha("#fff", 0.06)}`, display: "flex", justifyContent: "center" }}>
                          <Button size="small" endIcon={<EastIcon sx={{ fontSize: 13 }} />} onClick={() => navigate("services")} sx={{
                            color: "#FF6B35", fontSize: "0.78rem", bgcolor: alpha("#FF6B35", 0.1), borderRadius: 1.5, px: 2,
                            "&:hover": { bgcolor: alpha("#FF6B35", 0.2) },
                          }}>
                            View all services & pricing
                          </Button>
                        </Box>
                      </Box>
                    )}
                  </Box>
                ))}
              </Box>

              {/* Right actions */}
              <Box sx={{ display: { xs: "none", lg: "flex" }, alignItems: "center", gap: 1.5, ml: "auto" }}>
                {/* Status badge */}
                <Box sx={{
                  display: "flex", alignItems: "center", gap: 1, px: 1.5, py: 0.7,
                  borderRadius: 2, bgcolor: alpha("#22C55E", 0.08), border: `1px solid ${alpha("#22C55E", 0.2)}`,
                }}>
                  <Box sx={{
                    width: 7, height: 7, borderRadius: "50%", bgcolor: "#22C55E",
                    animation: "statusPulse 2s ease-in-out infinite",
                    "@keyframes statusPulse": { "0%,100%": { opacity: 1 }, "50%": { opacity: 0.4 } },
                  }} />
                  <Typography variant="caption" sx={{ color: "#22C55E", fontWeight: 600, fontSize: "0.7rem", fontFamily: "'DM Sans'" }}>
                    Taking new clients
                  </Typography>
                </Box>

                <Button variant="text" sx={{ color: "text.secondary", fontWeight: 600, fontSize: "0.875rem", "&:hover": { color: "white" } }}>
                  Log in
                </Button>

                <Button
                  variant="contained"
                  onClick={() => navigate("contact")}
                  endIcon={<EastIcon sx={{ fontSize: "15px !important" }} />}
                  sx={{
                    background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                    px: 2.5, py: 1, fontSize: "0.875rem",
                    boxShadow: "0 4px 20px rgba(255,107,53,0.4)",
                    "&:hover": { boxShadow: "0 8px 28px rgba(255,107,53,0.6)", transform: "translateY(-1px)" },
                    transition: "all 0.25s",
                  }}
                >
                  Get Started
                </Button>
              </Box>

              {/* Mobile controls */}
              <Box sx={{ display: { xs: "flex", lg: "none" }, ml: "auto", alignItems: "center", gap: 1 }}>
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => navigate("contact")}
                  sx={{ background: "linear-gradient(135deg, #FF6B35, #FF3366)", px: 2, fontSize: "0.8rem", boxShadow: "0 4px 14px rgba(255,107,53,0.35)" }}
                >
                  Get Started
                </Button>
                <IconButton
                  onClick={() => setDrawerOpen(true)}
                  sx={{ color: "white", bgcolor: alpha("#fff", 0.06), borderRadius: 2, width: 40, height: 40, "&:hover": { bgcolor: alpha("#fff", 0.1) } }}
                >
                  <MenuIcon />
                </IconButton>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* ── MOBILE DRAWER ── */}
        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          PaperProps={{
            sx: {
              width: { xs: "100vw", sm: 360 },
              bgcolor: "#050810",
              backgroundImage: "none",
              borderLeft: `1px solid ${alpha("#fff", 0.08)}`,
            },
          }}
        >
          <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
            {/* Drawer header */}
            <Box sx={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              px: 3, py: 2.5, borderBottom: `1px solid ${alpha("#fff", 0.07)}`,
            }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                <Box sx={{ width: 32, height: 32, borderRadius: 1.5, background: "linear-gradient(135deg, #FF6B35, #FF3366)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <BoltIcon sx={{ color: "white", fontSize: 18 }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 800, fontSize: "1.05rem" }}>diclev</Typography>
              </Box>
              <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: "text.secondary", bgcolor: alpha("#fff", 0.05), borderRadius: 2, "&:hover": { color: "white" } }}>
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>

            {/* Status */}
            <Box sx={{ px: 3, py: 2 }}>
              <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: 1.5, py: 0.8, borderRadius: 2, bgcolor: alpha("#22C55E", 0.08), border: `1px solid ${alpha("#22C55E", 0.2)}` }}>
                <Box sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: "#22C55E" }} />
                <Typography variant="caption" sx={{ color: "#22C55E", fontWeight: 600, fontSize: "0.7rem" }}>
                  Currently taking new clients
                </Typography>
              </Box>
            </Box>

            {/* Nav items */}
            <Box sx={{ flex: 1, overflowY: "auto", px: 1.5, pb: 3 }}>
              {NAV_PAGES.map(page => (
                <MobileAccordionItem
                  key={page.id}
                  page={page}
                  isServices={page.id === "services"}
                  onNavigate={navigate}
                  onClose={() => setDrawerOpen(false)}
                />
              ))}

              <Divider sx={{ my: 1.5, borderColor: alpha("#fff", 0.06) }} />

              {/* Contact details */}
              <Box sx={{ px: 2, py: 1 }}>
                <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: "0.65rem", mb: 1.5, display: "block" }}>
                  Reach Us
                </Typography>
                {[
                  { icon: <PhoneIcon sx={{ fontSize: 14 }} />, val: "+91 94141 55754", color: "#FF6B35", href: "tel:+919414155754" },
                  { icon: <EmailIcon sx={{ fontSize: 14 }} />, val: "diclev@gmail.com", color: "#00D4FF", href: "mailto:diclev@gmail.com" },
                ].map((c, i) => (
                  <Box key={i} component="a" href={c.href} sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1, textDecoration: "none" }}>
                    <Box sx={{ color: c.color, display: "flex" }}>{c.icon}</Box>
                    <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.78rem" }}>{c.val}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Bottom CTA */}
            <Box sx={{ p: 3, borderTop: `1px solid ${alpha("#fff", 0.07)}` }}>
              <Box sx={{
                p: 2.5, borderRadius: 2.5, mb: 2,
                background: `linear-gradient(135deg, ${alpha("#FF6B35", 0.1)}, ${alpha("#FF3366", 0.06)})`,
                border: `1px solid ${alpha("#FF6B35", 0.2)}`,
              }}>
                <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>Free Growth Audit</Typography>
                <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 1.5, lineHeight: 1.6 }}>
                  Get a personalised report on where your brand is leaving revenue on the table.
                </Typography>
                <Button
                  fullWidth variant="contained" size="small"
                  endIcon={<EastIcon sx={{ fontSize: 14 }} />}
                  onClick={() => navigate("contact")}
                  sx={{ background: "linear-gradient(135deg, #FF6B35, #FF3366)", py: 1, fontSize: "0.82rem", boxShadow: "0 4px 16px rgba(255,107,53,0.35)" }}
                >
                  Claim Free Audit
                </Button>
              </Box>
            </Box>
          </Box>
        </Drawer>

        {/* ── PAGE CONTENT ── */}
        <Box
          sx={{
            pt: "64px", // header height offset
            opacity: pageTransition ? 0 : 1,
            transform: pageTransition ? "translateY(12px)" : "translateY(0)",
            transition: "opacity 0.22s ease, transform 0.22s ease",
            minHeight: "100vh",
          }}
        >
          {/*
            ┌─────────────────────────────────────────────────────────┐
            │  SWAP PLACEHOLDERS WITH REAL COMPONENTS                 │
            │                                                         │
            │  When you have all component files in /src, replace     │
            │  each <PagePlaceholder> with the actual component:      │
            │                                                         │
            │  activePage === "home"      → <DiclевHomepage />        │
            │  activePage === "about"     → <DiclевAbout />           │
            │  activePage === "services"  → <DiclевServices />        │
            │  activePage === "slideshow" → <DiclевSlideshow />       │
            │  activePage === "blog"      → <DiclевBlog />            │
            │  activePage === "contact"   → <DiclевContact />         │
            │                                                         │
            │  The Footer is always rendered below every page.        │
            └─────────────────────────────────────────────────────────┘
          */}

          {activePage === "home"      && <PagePlaceholder pageId="home"      onNavigate={navigate} />}
          {activePage === "about"     && <PagePlaceholder pageId="about"     onNavigate={navigate} />}
          {activePage === "services"  && <PagePlaceholder pageId="services"  onNavigate={navigate} />}
          {activePage === "slideshow" && <PagePlaceholder pageId="slideshow" onNavigate={navigate} />}
          {activePage === "blog"      && <PagePlaceholder pageId="blog"      onNavigate={navigate} />}
          {activePage === "contact"   && <PagePlaceholder pageId="contact"   onNavigate={navigate} />}
        </Box>

        {/* ── FOOTER ── */}
        <AppFooter onNavigate={navigate} />

        {/* ── FLOATING CONTACT FAB ── */}
        <Box sx={{ position: "fixed", bottom: 28, right: 28, zIndex: 1400 }}>
          {/* Ripple rings */}
          <Box sx={{
            position: "absolute", inset: -8, borderRadius: "50%",
            border: `1.5px solid ${alpha("#FF6B35", 0.35)}`,
            animation: "fabRipple1 2.4s ease-out infinite",
            "@keyframes fabRipple1": {
              "0%": { transform: "scale(1)", opacity: 0.6 },
              "100%": { transform: "scale(1.7)", opacity: 0 },
            },
          }} />
          <Box sx={{
            position: "absolute", inset: -8, borderRadius: "50%",
            border: `1.5px solid ${alpha("#FF6B35", 0.22)}`,
            animation: "fabRipple2 2.4s ease-out 0.8s infinite",
            "@keyframes fabRipple2": {
              "0%": { transform: "scale(1)", opacity: 0.4 },
              "100%": { transform: "scale(1.95)", opacity: 0 },
            },
          }} />
          <IconButton
            onClick={() => navigate("contact")}
            title="Contact us"
            sx={{
              width: 56, height: 56, borderRadius: "50%",
              background: "linear-gradient(135deg, #FF6B35, #FF3366)",
              color: "white",
              boxShadow: "0 8px 32px rgba(255,107,53,0.55)",
              "&:hover": { transform: "scale(1.1)", boxShadow: "0 12px 40px rgba(255,107,53,0.7)" },
              transition: "all 0.3s ease",
            }}
          >
            <PhoneIcon sx={{ fontSize: 24 }} />
          </IconButton>
        </Box>

      </Box>
    </ThemeProvider>
  );
}