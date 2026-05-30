import { useState, useEffect, useRef } from "react";
import {
  Box, Typography, Button, Container, Grid, Card, CardContent,
  TextField, Chip, Stack, Avatar, IconButton, Divider,
  Snackbar, Alert, MenuItem, Tooltip, Collapse,
} from "@mui/material";
import { createTheme, ThemeProvider, alpha } from "@mui/material/styles";
import EastIcon from "@mui/icons-material/East";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import BoltIcon from "@mui/icons-material/Bolt";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CloseIcon from "@mui/icons-material/Close";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import SendIcon from "@mui/icons-material/Send";
import HeadsetMicIcon from "@mui/icons-material/HeadsetMic";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import ContactSupportIcon from "@mui/icons-material/ContactSupport";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";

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
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 2, textTransform: "none", letterSpacing: "0.02em" },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 2,
            fontFamily: "'DM Sans', sans-serif",
            "& fieldset": { borderColor: alpha("#ffffff", 0.1) },
            "&:hover fieldset": { borderColor: alpha("#ffffff", 0.25) },
            "&.Mui-focused fieldset": { borderColor: "#FF6B35", borderWidth: 1.5 },
          },
          "& .MuiInputLabel-root": {
            fontFamily: "'DM Sans', sans-serif",
            color: alpha("#ffffff", 0.4),
            "&.Mui-focused": { color: "#FF6B35" },
          },
          "& .MuiInputBase-input": { color: "#F0F4FF" },
          "& .MuiSelect-icon": { color: alpha("#ffffff", 0.5) },
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.9rem",
        },
      },
    },
  },
});

// ── Glow Orb ──────────────────────────────────────────────────────
const GlowOrb = ({ color, size, top, left, right, bottom, blur, opacity = 0.45 }) => (
  <Box sx={{
    position: "absolute", width: size, height: size, borderRadius: "50%",
    background: color, filter: `blur(${blur || size * 1.8}px)`,
    top, left, right, bottom, pointerEvents: "none", zIndex: 0, opacity,
  }} />
);

// ── Scroll-reveal ─────────────────────────────────────────────────
const Reveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <Box ref={ref} sx={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(24px)",
      transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
    }}>
      {children}
    </Box>
  );
};

// ── Contact info data ─────────────────────────────────────────────
const contactInfo = [
  {
    icon: <PhoneIcon sx={{ fontSize: 22 }} />,
    label: "Phone",
    value: "+91 94141 55754",
    sub: "Mon–Sat, 9am–7pm IST",
    color: "#FF6B35",
    href: "tel:+919414155754",
    action: "Call now",
  },
  {
    icon: <WhatsAppIcon sx={{ fontSize: 22 }} />,
    label: "WhatsApp",
    value: "+91 94141 55754",
    sub: "Typically replies in < 1 hour",
    color: "#22C55E",
    href: "https://wa.me/919414155754",
    action: "Chat on WhatsApp",
  },
  {
    icon: <EmailIcon sx={{ fontSize: 22 }} />,
    label: "Email",
    value: "diclev@gmail.com",
    sub: "We reply within 24 hours",
    color: "#00D4FF",
    href: "mailto:diclev@gmail.com",
    action: "Send email",
  },
  {
    icon: <LocationOnIcon sx={{ fontSize: 22 }} />,
    label: "Office",
    value: "12 A government press colony kishanpole",
    sub: "Udaipur, Rajasthan, India",
    color: "#A855F7",
    href: "https://www.google.com/maps?q=12+A+Government+Press+Colony+Kishanpole+Udaipur",
    action: "Get directions",
  },
];

const services = [
  "SEO Strategy",
  "Paid Campaigns (Google / Meta)",
  "Social Media Growth",
  "Analytics & CRO",
  "Content Engine",
  "Growth Hacking",
  "Full-Package (All Services)",
  "Not sure — need advice",
];

const budgets = [
  "Under ₹25,000/month",
  "₹25,000 – ₹75,000/month",
  "₹75,000 – ₹1,50,000/month",
  "₹1,50,000+ /month",
  "Custom / Enterprise",
];

// ── Floating Contact Button ───────────────────────────────────────
const FloatingContactButton = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 200);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const quickLinks = [
    { icon: <PhoneIcon sx={{ fontSize: 18 }} />, label: "Call Us", color: "#FF6B35", href: "tel:+919414155754" },
    { icon: <WhatsAppIcon sx={{ fontSize: 18 }} />, label: "WhatsApp", color: "#22C55E", href: "https://wa.me/919414155754" },
    { icon: <EmailIcon sx={{ fontSize: 18 }} />, label: "Email Us", color: "#00D4FF", href: "mailto:diclev@gmail.com" },
    { icon: <CalendarMonthIcon sx={{ fontSize: 18 }} />, label: "Book a Call", color: "#A855F7", href: "#contact-form" },
  ];

  return (
    <Box sx={{ position: "fixed", bottom: 28, right: 28, zIndex: 1400, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 1.5 }}>
      {/* Quick-link bubbles */}
      <Collapse in={open} timeout={300}>
        <Stack spacing={1.2} alignItems="flex-end" sx={{ mb: 0.5 }}>
          {quickLinks.map((link, i) => (
            <Box
              key={i}
              component="a"
              href={link.href}
              sx={{
                display: "flex", alignItems: "center", gap: 1.5,
                textDecoration: "none",
                animation: open ? `slideInRight 0.3s ease ${i * 60}ms both` : "none",
                "@keyframes slideInRight": {
                  from: { opacity: 0, transform: "translateX(20px)" },
                  to: { opacity: 1, transform: "translateX(0)" },
                },
              }}
            >
              <Box sx={{
                px: 2, py: 0.9, borderRadius: 2,
                bgcolor: alpha("#0D1117", 0.95),
                backdropFilter: "blur(16px)",
                border: `1px solid ${alpha(link.color, 0.3)}`,
                boxShadow: `0 4px 20px ${alpha(link.color, 0.2)}`,
                "&:hover": { bgcolor: alpha(link.color, 0.1), borderColor: alpha(link.color, 0.6) },
                transition: "all 0.2s",
              }}>
                <Typography variant="caption" sx={{ color: "white", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.78rem" }}>
                  {link.label}
                </Typography>
              </Box>
              <Box sx={{
                width: 40, height: 40, borderRadius: "50%",
                bgcolor: alpha(link.color, 0.15),
                border: `1.5px solid ${alpha(link.color, 0.4)}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: link.color,
                boxShadow: `0 4px 16px ${alpha(link.color, 0.25)}`,
                backdropFilter: "blur(10px)",
                "&:hover": { bgcolor: alpha(link.color, 0.25), transform: "scale(1.1)" },
                transition: "all 0.25s",
              }}>
                {link.icon}
              </Box>
            </Box>
          ))}
        </Stack>
      </Collapse>

      {/* Main FAB */}
      <Box sx={{ position: "relative" }}>
        {/* Ripple rings */}
        {!open && (
          <>
            <Box sx={{
              position: "absolute", inset: -8, borderRadius: "50%",
              border: `1.5px solid ${alpha("#FF6B35", 0.35)}`,
              animation: "ripple1 2.2s ease-out infinite",
              "@keyframes ripple1": {
                "0%": { transform: "scale(1)", opacity: 0.6 },
                "100%": { transform: "scale(1.7)", opacity: 0 },
              },
            }} />
            <Box sx={{
              position: "absolute", inset: -8, borderRadius: "50%",
              border: `1.5px solid ${alpha("#FF6B35", 0.25)}`,
              animation: "ripple2 2.2s ease-out 0.7s infinite",
              "@keyframes ripple2": {
                "0%": { transform: "scale(1)", opacity: 0.5 },
                "100%": { transform: "scale(1.9)", opacity: 0 },
              },
            }} />
          </>
        )}

        <Tooltip title={open ? "Close" : "Contact us"} placement="left">
          <IconButton
            onClick={() => setOpen(!open)}
            sx={{
              width: 58, height: 58, borderRadius: "50%",
              background: open
                ? alpha("#0D1117", 0.95)
                : "linear-gradient(135deg, #FF6B35, #FF3366)",
              border: open ? `1.5px solid ${alpha("#ffffff", 0.15)}` : "none",
              color: "white",
              boxShadow: open
                ? "0 4px 24px rgba(0,0,0,0.4)"
                : "0 8px 32px rgba(255,107,53,0.55)",
              "&:hover": {
                transform: "scale(1.08)",
                boxShadow: open
                  ? "0 4px 24px rgba(0,0,0,0.5)"
                  : "0 12px 40px rgba(255,107,53,0.7)",
              },
              transition: "all 0.3s ease",
              backdropFilter: "blur(10px)",
            }}
          >
            <Box sx={{
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.35s ease",
              display: "flex",
            }}>
              {open ? <CloseIcon sx={{ fontSize: 22 }} /> : <ContactSupportIcon sx={{ fontSize: 24 }} />}
            </Box>
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
};

// ── Main Component ────────────────────────────────────────────────
export default function DiclевContact() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", company: "", service: "", budget: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [snackbar, setSnackbar] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = "Name is required";
    if (!formData.email.includes("@")) e.email = "Enter a valid email";
    if (!formData.service) e.service = "Please select a service";
    if (!formData.message.trim()) e.message = "Tell us about your project";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      setSubmitted(true);
      setSnackbar(true);
    }
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  return (
    <ThemeProvider theme={theme}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />

      <Box sx={{
        bgcolor: "background.default", minHeight: "100vh", overflow: "hidden",
        backgroundImage: `linear-gradient(${alpha("#fff", 0.02)} 1px, transparent 1px), linear-gradient(90deg, ${alpha("#fff", 0.02)} 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }}>

        {/* ── Floating Contact Button (always visible) ── */}
        <FloatingContactButton />

        {/* ══════════════════════════════════════════
            SECTION 1 — HERO
        ══════════════════════════════════════════ */}
        <Box sx={{ position: "relative", pt: { xs: 14, md: 18 }, pb: { xs: 8, md: 10 }, overflow: "hidden" }}>
          <GlowOrb color="#FF6B35" size={500} top="-150px" left="-120px" blur={250} opacity={0.15} />
          <GlowOrb color="#A855F7" size={380} top="0" right="-100px" blur={220} opacity={0.12} />
          <GlowOrb color="#00D4FF" size={280} bottom="-80px" left="45%" blur={180} opacity={0.1} />

          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
            <Box sx={{ maxWidth: 720, mx: "auto", textAlign: "center" }}>
              <Reveal>
                <Chip
                  icon={<ChatBubbleIcon sx={{ fontSize: "14px !important", color: "#FF6B35 !important" }} />}
                  label="Let's Talk Growth"
                  size="small"
                  sx={{
                    mb: 3, bgcolor: alpha("#FF6B35", 0.1), color: "#FF6B35",
                    border: `1px solid ${alpha("#FF6B35", 0.3)}`,
                    fontFamily: "'DM Sans'", fontWeight: 600, pl: 0.5,
                  }}
                />
              </Reveal>
              <Reveal delay={80}>
                <Typography variant="h1" sx={{
                  fontSize: { xs: "2.8rem", md: "5rem", lg: "5.8rem" },
                  lineHeight: 0.98, letterSpacing: "-0.04em", mb: 3,
                }}>
                  Every great brand
                  <Box component="span" sx={{
                    display: "block",
                    background: "linear-gradient(90deg, #FF6B35, #FF3366, #A855F7)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  }}>
                    starts with hello.
                  </Box>
                </Typography>
              </Reveal>
              <Reveal delay={160}>
                <Typography variant="body1" sx={{
                  color: "text.secondary", fontSize: { xs: "1rem", md: "1.15rem" },
                  lineHeight: 1.85, mb: 5, maxWidth: 540, mx: "auto",
                }}>
                  Whether you're ready to launch, stuck on strategy, or simply curious — our team in Udaipur is ready to turn your ambitions into a measurable plan.
                </Typography>
              </Reveal>
              <Reveal delay={240}>
                <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap" useFlexGap>
                  {[
                    { icon: <HeadsetMicIcon sx={{ fontSize: 16 }} />, text: "Free 30-min Strategy Call" },
                    { icon: <CheckCircleIcon sx={{ fontSize: 16 }} />, text: "No commitment required" },
                    { icon: <AccessTimeIcon sx={{ fontSize: 16 }} />, text: "Reply within 2 hours" },
                  ].map((b, i) => (
                    <Box key={i} sx={{
                      display: "flex", alignItems: "center", gap: 0.8,
                      color: "text.secondary", fontSize: "0.83rem",
                    }}>
                      <Box sx={{ color: "#FF6B35" }}>{b.icon}</Box>
                      <Typography variant="body2" sx={{ fontSize: "0.83rem" }}>{b.text}</Typography>
                    </Box>
                  ))}
                </Stack>
              </Reveal>
            </Box>
          </Container>
        </Box>

        {/* ══════════════════════════════════════════
            SECTION 2 — CONTACT INFO CARDS
        ══════════════════════════════════════════ */}
        <Box sx={{ pb: { xs: 8, md: 10 }, position: "relative" }}>
          <Container maxWidth="lg">
            <Grid container spacing={2.5}>
              {contactInfo.map((info, i) => (
                <Grid item xs={12} sm={6} lg={3} key={i}>
                  <Reveal delay={i * 70}>
                    <Box
                      component="a"
                      href={info.href}
                      target={info.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      sx={{ textDecoration: "none", display: "block" }}
                    >
                      <Card sx={{
                        bgcolor: alpha("#fff", 0.025),
                        border: `1px solid ${alpha("#fff", 0.07)}`,
                        cursor: "pointer", height: "100%",
                        transition: "all 0.35s ease",
                        "&:hover": {
                          bgcolor: alpha(info.color, 0.07),
                          borderColor: alpha(info.color, 0.35),
                          transform: "translateY(-6px)",
                          boxShadow: `0 20px 60px ${alpha(info.color, 0.18)}`,
                          "& .info-arrow": { opacity: 1, transform: "translateX(0)" },
                        },
                      }}>
                        <CardContent sx={{ p: 3 }}>
                          <Box sx={{
                            width: 52, height: 52, borderRadius: 2, mb: 2.5,
                            bgcolor: alpha(info.color, 0.12),
                            display: "flex", alignItems: "center", justifyContent: "center",
                            color: info.color,
                            boxShadow: `0 0 0 1px ${alpha(info.color, 0.2)}`,
                          }}>
                            {info.icon}
                          </Box>
                          <Typography variant="caption" sx={{
                            color: "text.secondary", fontWeight: 700,
                            textTransform: "uppercase", letterSpacing: "0.08em", fontSize: "0.65rem",
                            display: "block", mb: 0.8,
                          }}>
                            {info.label}
                          </Typography>
                          <Typography variant="body1" sx={{ fontWeight: 700, mb: 0.5, fontSize: "0.95rem", letterSpacing: "-0.01em" }}>
                            {info.value}
                          </Typography>
                          <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.75rem", display: "block", mb: 2 }}>
                            {info.sub}
                          </Typography>
                          <Box className="info-arrow" sx={{
                            display: "flex", alignItems: "center", gap: 0.7,
                            color: info.color, fontSize: "0.78rem",
                            fontFamily: "'Syne', sans-serif", fontWeight: 700,
                            opacity: 0.5, transform: "translateX(-4px)",
                            transition: "all 0.3s",
                          }}>
                            {info.action} <EastIcon sx={{ fontSize: 14 }} />
                          </Box>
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
            SECTION 3 — FORM + SIDEBAR
        ══════════════════════════════════════════ */}
        <Box
          id="contact-form"
          sx={{
            py: { xs: 8, md: 12 },
            borderTop: `1px solid ${alpha("#fff", 0.06)}`,
            borderBottom: `1px solid ${alpha("#fff", 0.06)}`,
            bgcolor: alpha("#0D1117", 0.45),
            position: "relative",
          }}
        >
          <GlowOrb color="#FF6B35" size={300} top="-100px" right="-60px" blur={200} opacity={0.1} />
          <GlowOrb color="#00D4FF" size={250} bottom="-60px" left="-60px" blur={180} opacity={0.08} />

          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
            <Grid container spacing={5} alignItems="flex-start">

              {/* ── LEFT: Form ── */}
              <Grid item xs={12} lg={7}>
                <Reveal>
                  <Box sx={{ mb: 4 }}>
                    <Chip label="Send a Message" size="small" sx={{
                      mb: 2, bgcolor: alpha("#FF6B35", 0.1), color: "#FF6B35",
                      border: `1px solid ${alpha("#FF6B35", 0.28)}`,
                    }} />
                    <Typography variant="h2" sx={{ fontSize: { xs: "1.9rem", md: "2.8rem" }, letterSpacing: "-0.03em", mb: 1.5, lineHeight: 1.15 }}>
                      Tell us about<br />your brand.
                    </Typography>
                    <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.8 }}>
                      Fill in the form and one of our growth strategists will reach out within 2 business hours.
                    </Typography>
                  </Box>
                </Reveal>

                {!submitted ? (
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                    <Reveal delay={60}>
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth label="Your Name *" variant="outlined"
                            value={formData.name} onChange={handleChange("name")}
                            error={!!errors.name} helperText={errors.name}
                            sx={{ "& .MuiFormHelperText-root": { fontFamily: "'DM Sans'" } }}
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth label="Email Address *" variant="outlined"
                            type="email" value={formData.email} onChange={handleChange("email")}
                            error={!!errors.email} helperText={errors.email}
                            sx={{ "& .MuiFormHelperText-root": { fontFamily: "'DM Sans'" } }}
                          />
                        </Grid>
                      </Grid>
                    </Reveal>

                    <Reveal delay={100}>
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth label="Phone Number" variant="outlined"
                            value={formData.phone} onChange={handleChange("phone")}
                            InputProps={{
                              startAdornment: (
                                <Typography sx={{ color: "text.secondary", mr: 0.5, fontFamily: "'DM Sans'", fontSize: "0.9rem" }}>+91</Typography>
                              ),
                            }}
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth label="Company / Brand Name" variant="outlined"
                            value={formData.company} onChange={handleChange("company")}
                          />
                        </Grid>
                      </Grid>
                    </Reveal>

                    <Reveal delay={140}>
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            select fullWidth label="Service Interested In *"
                            value={formData.service} onChange={handleChange("service")}
                            error={!!errors.service} helperText={errors.service}
                            sx={{ "& .MuiFormHelperText-root": { fontFamily: "'DM Sans'" } }}
                            SelectProps={{
                              MenuProps: {
                                PaperProps: {
                                  sx: {
                                    bgcolor: "#0D1117",
                                    border: `1px solid ${alpha("#fff", 0.1)}`,
                                    borderRadius: 2,
                                    "& .MuiMenuItem-root:hover": { bgcolor: alpha("#FF6B35", 0.08) },
                                    "& .MuiMenuItem-root.Mui-selected": { bgcolor: alpha("#FF6B35", 0.12) },
                                  },
                                },
                              },
                            }}
                          >
                            {services.map((s) => (
                              <MenuItem key={s} value={s}>{s}</MenuItem>
                            ))}
                          </TextField>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            select fullWidth label="Monthly Budget"
                            value={formData.budget} onChange={handleChange("budget")}
                            SelectProps={{
                              MenuProps: {
                                PaperProps: {
                                  sx: {
                                    bgcolor: "#0D1117",
                                    border: `1px solid ${alpha("#fff", 0.1)}`,
                                    borderRadius: 2,
                                    "& .MuiMenuItem-root:hover": { bgcolor: alpha("#FF6B35", 0.08) },
                                  },
                                },
                              },
                            }}
                          >
                            {budgets.map((b) => (
                              <MenuItem key={b} value={b}>{b}</MenuItem>
                            ))}
                          </TextField>
                        </Grid>
                      </Grid>
                    </Reveal>

                    <Reveal delay={180}>
                      <TextField
                        fullWidth multiline rows={4}
                        label="Tell us about your project *"
                        value={formData.message} onChange={handleChange("message")}
                        error={!!errors.message} helperText={errors.message}
                        placeholder="What are your growth goals? Any specific challenges? The more detail, the better we can prepare."
                        sx={{
                          "& .MuiFormHelperText-root": { fontFamily: "'DM Sans'" },
                          "& .MuiInputBase-inputMultiline": { fontFamily: "'DM Sans'", lineHeight: 1.7 },
                          "& ::placeholder": { color: alpha("#fff", 0.25), opacity: 1 },
                        }}
                      />
                    </Reveal>

                    <Reveal delay={220}>
                      <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2, alignItems: { sm: "center" } }}>
                        <Button
                          variant="contained"
                          size="large"
                          endIcon={<SendIcon sx={{ fontSize: "18px !important" }} />}
                          onClick={handleSubmit}
                          sx={{
                            background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                            px: 4, py: 1.7, fontSize: "1rem",
                            boxShadow: "0 8px 28px rgba(255,107,53,0.42)",
                            "&:hover": {
                              boxShadow: "0 14px 40px rgba(255,107,53,0.62)",
                              transform: "translateY(-2px)",
                            },
                            transition: "all 0.3s",
                          }}
                        >
                          Send Message
                        </Button>
                        <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.78rem", lineHeight: 1.6 }}>
                          🔒 Your data is safe. We never share your information.
                        </Typography>
                      </Box>
                    </Reveal>
                  </Box>
                ) : (
                  /* Success state */
                  <Reveal>
                    <Box sx={{
                      textAlign: "center", py: 7, px: 4,
                      bgcolor: alpha("#22C55E", 0.05),
                      border: `1px solid ${alpha("#22C55E", 0.2)}`,
                      borderRadius: 3,
                    }}>
                      <Box sx={{
                        width: 72, height: 72, borderRadius: "50%", mx: "auto", mb: 3,
                        bgcolor: alpha("#22C55E", 0.12),
                        display: "flex", alignItems: "center", justifyContent: "center",
                        boxShadow: `0 0 0 12px ${alpha("#22C55E", 0.06)}`,
                      }}>
                        <CheckCircleIcon sx={{ color: "#22C55E", fontSize: 36 }} />
                      </Box>
                      <Typography variant="h4" sx={{ fontWeight: 800, mb: 1.5, letterSpacing: "-0.02em" }}>
                        Message received! 🎉
                      </Typography>
                      <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.8, maxWidth: 400, mx: "auto", mb: 3 }}>
                        Thanks, <Box component="span" sx={{ color: "white", fontWeight: 700 }}>{formData.name}</Box>! One of our growth strategists will be in touch within 2 hours.
                      </Typography>
                      <Stack direction="row" spacing={1.5} justifyContent="center">
                        <Chip label="📞 Expect a call soon" sx={{ bgcolor: alpha("#FF6B35", 0.1), color: "#FF6B35", border: `1px solid ${alpha("#FF6B35", 0.25)}` }} />
                        <Chip label="📧 Check your inbox" sx={{ bgcolor: alpha("#00D4FF", 0.1), color: "#00D4FF", border: `1px solid ${alpha("#00D4FF", 0.25)}` }} />
                      </Stack>
                    </Box>
                  </Reveal>
                )}
              </Grid>

              {/* ── RIGHT: Sidebar ── */}
              <Grid item xs={12} lg={5}>
                <Box sx={{ position: { lg: "sticky" }, top: 100 }}>

                  {/* Office card */}
                  <Reveal delay={80}>
                    <Box sx={{
                      p: 3.5, borderRadius: 3, mb: 3,
                      bgcolor: alpha("#fff", 0.025),
                      border: `1px solid ${alpha("#fff", 0.08)}`,
                    }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
                        <Box sx={{
                          width: 44, height: 44, borderRadius: 2,
                          background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          boxShadow: "0 4px 16px rgba(255,107,53,0.35)",
                        }}>
                          <BoltIcon sx={{ color: "white", fontSize: 22 }} />
                        </Box>
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: "-0.02em", fontSize: "1.1rem" }}>diclev</Typography>
                          <Typography variant="caption" sx={{ color: alpha("#FF6B35", 0.8), fontWeight: 600, fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                            Digital Marketing
                          </Typography>
                        </Box>
                      </Box>

                      {/* Address block */}
                      <Box sx={{
                        p: 2.5, borderRadius: 2, mb: 2.5,
                        bgcolor: alpha("#A855F7", 0.05),
                        border: `1px solid ${alpha("#A855F7", 0.18)}`,
                      }}>
                        <Box sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
                          <LocationOnIcon sx={{ color: "#A855F7", fontSize: 20, mt: 0.2, flexShrink: 0 }} />
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.3 }}>Our Office</Typography>
                            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, fontSize: "0.88rem" }}>
                              12 A government press colony kishanpole<br />
                              Udaipur, Rajasthan — 313 001<br />
                              India 🇮🇳
                            </Typography>
                            <Button
                              size="small"
                              component="a"
                              href="https://www.google.com/maps?q=12+A+Government+Press+Colony+Kishanpole+Udaipur"
                              target="_blank"
                              endIcon={<EastIcon sx={{ fontSize: "12px !important" }} />}
                              sx={{
                                mt: 1.5, color: "#A855F7", fontSize: "0.75rem", px: 1.5, py: 0.6,
                                bgcolor: alpha("#A855F7", 0.1), borderRadius: 1.5,
                                "&:hover": { bgcolor: alpha("#A855F7", 0.2) },
                              }}
                            >
                              Get Directions
                            </Button>
                          </Box>
                        </Box>
                      </Box>

                      <Divider sx={{ borderColor: alpha("#fff", 0.07), mb: 2.5 }} />

                      {/* Quick contacts */}
                      {[
                        { icon: <PhoneIcon sx={{ fontSize: 16 }} />, value: "+91 94141 55754", color: "#FF6B35", href: "tel:+919414155754" },
                        { icon: <WhatsAppIcon sx={{ fontSize: 16 }} />, value: "WhatsApp: +91 94141 55754", color: "#22C55E", href: "https://wa.me/919414155754" },
                        { icon: <EmailIcon sx={{ fontSize: 16 }} />, value: "diclev@gmail.com", color: "#00D4FF", href: "mailto:diclev@gmail.com" },
                      ].map((c, i) => (
                        <Box
                          key={i}
                          component="a"
                          href={c.href}
                          target={c.href.startsWith("http") ? "_blank" : undefined}
                          sx={{
                            display: "flex", alignItems: "center", gap: 1.5,
                            mb: 1.5, textDecoration: "none",
                            p: 1.2, borderRadius: 1.5,
                            "&:hover": { bgcolor: alpha(c.color, 0.06), "& .contact-val": { color: c.color } },
                            transition: "all 0.2s",
                          }}
                        >
                          <Box sx={{
                            width: 30, height: 30, borderRadius: 1.5, flexShrink: 0,
                            bgcolor: alpha(c.color, 0.12),
                            display: "flex", alignItems: "center", justifyContent: "center", color: c.color,
                          }}>
                            {c.icon}
                          </Box>
                          <Typography className="contact-val" variant="body2" sx={{
                            color: "text.secondary", fontSize: "0.85rem", transition: "color 0.2s",
                          }}>
                            {c.value}
                          </Typography>
                        </Box>
                      ))}

                      <Divider sx={{ borderColor: alpha("#fff", 0.07), my: 2.5 }} />

                      {/* Hours */}
                      <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
                        <AccessTimeIcon sx={{ color: "#EAB308", fontSize: 18, mt: 0.2 }} />
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>Working Hours</Typography>
                          <Typography variant="caption" sx={{ color: "text.secondary", display: "block", lineHeight: 1.7 }}>
                            Monday – Saturday: 9:00 AM – 7:00 PM IST<br />
                            Sunday: Closed (emergency support available)
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Reveal>

                  {/* Socials */}
                  <Reveal delay={120}>
                    <Box sx={{
                      p: 3, borderRadius: 3, mb: 3,
                      bgcolor: alpha("#fff", 0.02),
                      border: `1px solid ${alpha("#fff", 0.07)}`,
                    }}>
                      <Typography variant="body2" sx={{ fontWeight: 700, mb: 2, fontSize: "0.88rem" }}>Follow our journey</Typography>
                      <Stack direction="row" spacing={1.2}>
                        {[
                          { icon: <LinkedInIcon sx={{ fontSize: 18 }} />, color: "#0077B5", label: "LinkedIn" },
                          { icon: <TwitterIcon sx={{ fontSize: 18 }} />, color: "#1DA1F2", label: "Twitter" },
                          { icon: <InstagramIcon sx={{ fontSize: 18 }} />, color: "#E1306C", label: "Instagram" },
                          { icon: <WhatsAppIcon sx={{ fontSize: 18 }} />, color: "#22C55E", label: "WhatsApp" },
                        ].map((s, i) => (
                          <Tooltip key={i} title={s.label} placement="top">
                            <IconButton sx={{
                              width: 40, height: 40, borderRadius: 2,
                              bgcolor: alpha(s.color, 0.08),
                              border: `1px solid ${alpha(s.color, 0.2)}`,
                              color: s.color,
                              "&:hover": {
                                bgcolor: alpha(s.color, 0.18),
                                borderColor: alpha(s.color, 0.5),
                                transform: "translateY(-3px)",
                                boxShadow: `0 8px 20px ${alpha(s.color, 0.25)}`,
                              },
                              transition: "all 0.25s ease",
                            }}>
                              {s.icon}
                            </IconButton>
                          </Tooltip>
                        ))}
                      </Stack>
                    </Box>
                  </Reveal>

                  {/* Trust block */}
                  <Reveal delay={160}>
                    <Box sx={{
                      p: 3, borderRadius: 3,
                      background: `linear-gradient(135deg, ${alpha("#FF6B35", 0.09)}, ${alpha("#A855F7", 0.06)})`,
                      border: `1px solid ${alpha("#FF6B35", 0.2)}`,
                      position: "relative", overflow: "hidden",
                    }}>
                      <GlowOrb color="#FF6B35" size={100} top="-20px" right="-20px" blur={60} opacity={0.2} />
                      <AutoAwesomeIcon sx={{ color: "#FF6B35", fontSize: 22, mb: 1.5 }} />
                      <Typography variant="body1" sx={{ fontWeight: 800, mb: 1, letterSpacing: "-0.01em" }}>
                        500+ brands trust Diclev
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.75, mb: 2.5, fontSize: "0.85rem" }}>
                        Join the fastest-growing community of brands scaling with Diclev's proven growth frameworks — from Udaipur to the world.
                      </Typography>
                      <Stack direction="row" spacing={-0.8}>
                        {["A","M","R","S","V","K"].map((l, i) => (
                          <Avatar key={i} sx={{
                            width: 30, height: 30, fontSize: "0.68rem", fontWeight: 800,
                            border: `2px solid ${alpha("#050810", 1)}`,
                            bgcolor: ["#FF6B35","#00D4FF","#A855F7","#22C55E","#EAB308","#EC4899"][i],
                          }}>{l}</Avatar>
                        ))}
                        <Box sx={{
                          width: 30, height: 30, borderRadius: "50%",
                          border: `2px solid ${alpha("#050810", 1)}`,
                          bgcolor: alpha("#ffffff", 0.08),
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          <Typography variant="caption" sx={{ fontSize: "0.55rem", fontWeight: 700, color: "text.secondary" }}>+494</Typography>
                        </Box>
                      </Stack>
                    </Box>
                  </Reveal>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* ══════════════════════════════════════════
            SECTION 4 — MAP PLACEHOLDER + LOCATION
        ══════════════════════════════════════════ */}
        <Box sx={{ py: { xs: 8, md: 10 }, position: "relative" }}>
          <GlowOrb color="#A855F7" size={280} top="-60px" right="-60px" blur={180} opacity={0.1} />
          <Container maxWidth="lg">
            <Reveal>
              <Box sx={{ textAlign: "center", mb: 5 }}>
                <Chip label="Find Us" size="small" sx={{
                  mb: 2, bgcolor: alpha("#A855F7", 0.1), color: "#A855F7",
                  border: `1px solid ${alpha("#A855F7", 0.28)}`,
                }} />
                <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "3rem" }, letterSpacing: "-0.03em", mb: 1.5 }}>
                  Visit us in the City of Lakes.
                </Typography>
                <Typography variant="body1" sx={{ color: "text.secondary", maxWidth: 480, mx: "auto", lineHeight: 1.8 }}>
                  Our studio is nestled in the heart of Udaipur — drop by, grab a chai, and let's talk growth.
                </Typography>
              </Box>
            </Reveal>

            <Reveal delay={80}>
              {/* Map visual */}
              <Box sx={{
                borderRadius: 3, overflow: "hidden", mb: 3,
                border: `1px solid ${alpha("#A855F7", 0.2)}`,
                boxShadow: `0 0 60px ${alpha("#A855F7", 0.08)}`,
                position: "relative", height: { xs: 260, md: 380 },
                bgcolor: alpha("#0D1117", 0.8),
              }}>
                {/* Grid pattern */}
                <Box sx={{
                  position: "absolute", inset: 0,
                  backgroundImage: `linear-gradient(${alpha("#A855F7", 0.07)} 1px, transparent 1px), linear-gradient(90deg, ${alpha("#A855F7", 0.07)} 1px, transparent 1px)`,
                  backgroundSize: "40px 40px",
                }} />
                {/* Radial glow center */}
                <Box sx={{
                  position: "absolute", inset: 0,
                  background: `radial-gradient(ellipse at 50% 50%, ${alpha("#A855F7", 0.12)}, transparent 65%)`,
                }} />

                {/* Dot roads */}
                {[
                  { top: "30%", left: "0", right: "0", height: 1 },
                  { top: "55%", left: "0", right: "0", height: 1 },
                  { top: "0", bottom: "0", left: "35%", width: 1 },
                  { top: "0", bottom: "0", left: "65%", width: 1 },
                ].map((r, i) => (
                  <Box key={i} sx={{
                    position: "absolute", bgcolor: alpha("#A855F7", 0.15), ...r,
                  }} />
                ))}

                {/* Location pin */}
                <Box sx={{
                  position: "absolute", top: "50%", left: "50%",
                  transform: "translate(-50%, -50%)",
                  display: "flex", flexDirection: "column", alignItems: "center",
                  animation: "pinFloat 3s ease-in-out infinite",
                  "@keyframes pinFloat": {
                    "0%,100%": { transform: "translate(-50%, -50%) translateY(0)" },
                    "50%": { transform: "translate(-50%, -50%) translateY(-8px)" },
                  },
                }}>
                  <Box sx={{
                    width: 56, height: 56, borderRadius: "50% 50% 50% 0",
                    transform: "rotate(-45deg)",
                    background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 8px 32px rgba(255,107,53,0.5)",
                  }}>
                    <Box sx={{ transform: "rotate(45deg)", display: "flex" }}>
                      <BoltIcon sx={{ color: "white", fontSize: 24 }} />
                    </Box>
                  </Box>
                  {/* Shadow */}
                  <Box sx={{
                    width: 20, height: 6, borderRadius: "50%", mt: 0.5,
                    bgcolor: alpha("#000", 0.3), filter: "blur(4px)",
                  }} />
                </Box>

                {/* Info overlay */}
                <Box sx={{
                  position: "absolute", bottom: 16, left: 16,
                  bgcolor: alpha("#0D1117", 0.92), backdropFilter: "blur(16px)",
                  border: `1px solid ${alpha("#A855F7", 0.25)}`,
                  borderRadius: 2, p: 2,
                }}>
                  <Typography variant="body2" sx={{ fontWeight: 800, mb: 0.3 }}>Diclev Digital</Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
                    12 A government press colony kishanpole , Udaipur, Rajasthan
                  </Typography>
                  <Button
                    size="small"
                    component="a"
                    href="https://www.google.com/maps?q=12+A+Government+Press+Colony+Kishanpole+Udaipur"
                    target="_blank"
                    endIcon={<EastIcon sx={{ fontSize: "12px !important" }} />}
                    sx={{
                      mt: 1, color: "#A855F7", fontSize: "0.72rem",
                      bgcolor: alpha("#A855F7", 0.1), borderRadius: 1.5, px: 1.2, py: 0.5,
                      "&:hover": { bgcolor: alpha("#A855F7", 0.2) },
                    }}
                  >
                    Open in Maps
                  </Button>
                </Box>

                {/* Distance indicators */}
                <Box sx={{ position: "absolute", top: 16, right: 16, display: "flex", flexDirection: "column", gap: 0.8 }}>
                  {[
                    { label: "City Palace", dist: "3.2 km", color: "#00D4FF" },
                    { label: "Udaipur Station", dist: "5.7 km", color: "#22C55E" },
                    { label: "Airport", dist: "22 km", color: "#EAB308" },
                  ].map((loc, i) => (
                    <Box key={i} sx={{
                      display: "flex", alignItems: "center", gap: 1,
                      bgcolor: alpha("#0D1117", 0.85), backdropFilter: "blur(10px)",
                      border: `1px solid ${alpha(loc.color, 0.2)}`,
                      borderRadius: 1.5, px: 1.2, py: 0.6,
                    }}>
                      <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: loc.color, flexShrink: 0 }} />
                      <Typography variant="caption" sx={{ fontSize: "0.68rem", color: "text.secondary" }}>{loc.label}</Typography>
                      <Typography variant="caption" sx={{ fontSize: "0.68rem", color: loc.color, fontWeight: 700 }}>{loc.dist}</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Reveal>

            {/* Location detail strip */}
            <Reveal delay={120}>
              <Grid container spacing={2}>
                {[
                  { icon: <LocationOnIcon sx={{ fontSize: 18 }} />, label: "Address", value: "12 A government press colony kishanpole, Udaipur, Rajasthan — 313001", color: "#A855F7" },
                  { icon: <PhoneIcon sx={{ fontSize: 18 }} />, label: "Phone", value: "+91 94141 55754", color: "#FF6B35" },
                  { icon: <EmailIcon sx={{ fontSize: 18 }} />, label: "Email", value: "diclev@gmail.com", color: "#00D4FF" },
                  { icon: <AccessTimeIcon sx={{ fontSize: 18 }} />, label: "Hours", value: "Mon–Sat · 9am – 7pm IST", color: "#22C55E" },
                ].map((item, i) => (
                  <Grid item xs={12} sm={6} md={3} key={i}>
                    <Box sx={{
                      p: 2.5, borderRadius: 2.5,
                      bgcolor: alpha(item.color, 0.05),
                      border: `1px solid ${alpha(item.color, 0.15)}`,
                      height: "100%",
                      "&:hover": { bgcolor: alpha(item.color, 0.09), borderColor: alpha(item.color, 0.3) },
                      transition: "all 0.2s",
                    }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                        <Box sx={{ color: item.color }}>{item.icon}</Box>
                        <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", fontSize: "0.62rem" }}>
                          {item.label}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, fontSize: "0.85rem", lineHeight: 1.5 }}>{item.value}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Reveal>
          </Container>
        </Box>

        {/* ══════════════════════════════════════════
            SECTION 5 — FINAL CTA
        ══════════════════════════════════════════ */}
        <Box sx={{
          py: { xs: 8, md: 10 },
          borderTop: `1px solid ${alpha("#fff", 0.06)}`,
          bgcolor: alpha("#0D1117", 0.4),
        }}>
          <Container maxWidth="md">
            <Reveal>
              <Box sx={{
                textAlign: "center", p: { xs: 5, md: 7 }, borderRadius: 4,
                border: `1px solid ${alpha("#FF6B35", 0.2)}`, position: "relative", overflow: "hidden",
                background: `radial-gradient(ellipse at 50% 0%, ${alpha("#FF6B35", 0.1)} 0%, transparent 65%)`,
              }}>
                <GlowOrb color="#FF6B35" size={180} top="-40px" left="40%" blur={110} opacity={0.22} />
                <HeadsetMicIcon sx={{ color: "#FF6B35", fontSize: 44, mb: 2 }} />
                <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "2.8rem" }, letterSpacing: "-0.03em", mb: 2, lineHeight: 1.2 }}>
                  Prefer talking directly?<br />
                  <Box component="span" sx={{
                    background: "linear-gradient(90deg, #FF6B35, #FF3366)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  }}>
                    We're one call away.
                  </Box>
                </Typography>
                <Typography variant="body1" sx={{ color: "text.secondary", mb: 4, maxWidth: 440, mx: "auto", lineHeight: 1.85 }}>
                  Call or WhatsApp us directly at{" "}
                  <Box component="a" href="tel:+919414155754" sx={{ color: "#FF6B35", fontWeight: 700, textDecoration: "none" }}>
                    +91 94141 55754
                  </Box>{" "}
                  — our team picks up Mon–Sat, 9am to 7pm.
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
                  <Button
                    variant="contained"
                    component="a"
                    href="tel:+919414155754"
                    startIcon={<PhoneIcon />}
                    size="large"
                    sx={{
                      background: "linear-gradient(135deg, #FF6B35, #FF3366)",
                      px: 4, py: 1.7, fontSize: "0.95rem",
                      boxShadow: "0 8px 28px rgba(255,107,53,0.42)",
                      "&:hover": { boxShadow: "0 14px 40px rgba(255,107,53,0.62)", transform: "translateY(-2px)" },
                      transition: "all 0.3s",
                    }}
                  >
                    Call +91 94141 55754
                  </Button>
                  <Button
                    variant="outlined"
                    component="a"
                    href="https://wa.me/919414155754"
                    target="_blank"
                    startIcon={<WhatsAppIcon />}
                    size="large"
                    sx={{
                      borderColor: alpha("#22C55E", 0.4), color: "#22C55E", px: 4, py: 1.7,
                      "&:hover": { borderColor: "#22C55E", bgcolor: alpha("#22C55E", 0.07) },
                    }}
                  >
                    WhatsApp Us
                  </Button>
                </Stack>
              </Box>
            </Reveal>
          </Container>
        </Box>

        {/* ── Snackbar ── */}
        <Snackbar
          open={snackbar}
          autoHideDuration={5000}
          onClose={() => setSnackbar(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        >
          <Alert
            onClose={() => setSnackbar(false)}
            severity="success"
            sx={{
              bgcolor: alpha("#22C55E", 0.12),
              border: `1px solid ${alpha("#22C55E", 0.3)}`,
              color: "white",
              fontFamily: "'DM Sans', sans-serif",
              "& .MuiAlert-icon": { color: "#22C55E" },
            }}
          >
            Message sent! We'll be in touch within 2 hours. 🚀
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
}