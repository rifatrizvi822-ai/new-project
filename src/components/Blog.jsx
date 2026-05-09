import { useState, useEffect, useRef } from "react";
import {
  Box, Typography, Button, Container, Grid, Card, CardContent,
  Chip, Stack, Avatar, IconButton, TextField, InputAdornment,
  Divider, LinearProgress, Tabs, Tab,
} from "@mui/material";
import { createTheme, ThemeProvider, alpha } from "@mui/material/styles";
import EastIcon from "@mui/icons-material/East";
import SearchIcon from "@mui/icons-material/Search";
import BoltIcon from "@mui/icons-material/Bolt";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import ShareIcon from "@mui/icons-material/Share";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import VisibilityIcon from "@mui/icons-material/Visibility";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import CampaignIcon from "@mui/icons-material/Campaign";
import BarChartIcon from "@mui/icons-material/BarChart";
import EmailIcon from "@mui/icons-material/Email";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import CloseIcon from "@mui/icons-material/Close";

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
    MuiTab: { styleOverrides: { root: { textTransform: "none", fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: "0.875rem" } } },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 2, fontFamily: "'DM Sans', sans-serif",
            "& fieldset": { borderColor: alpha("#ffffff", 0.1) },
            "&:hover fieldset": { borderColor: alpha("#ffffff", 0.25) },
            "&.Mui-focused fieldset": { borderColor: "#FF6B35" },
          },
          "& .MuiInputBase-input": { color: "#F0F4FF" },
        },
      },
    },
  },
});

// ── Glow Orb ──────────────────────────────────────────────────────
const GlowOrb = ({ color, size, top, left, right, bottom, blur, opacity = 0.4 }) => (
  <Box sx={{
    position: "absolute", width: size, height: size, borderRadius: "50%",
    background: color, filter: `blur(${blur || size * 2}px)`,
    top, left, right, bottom, pointerEvents: "none", zIndex: 0, opacity,
  }} />
);

// ── Scroll Reveal ─────────────────────────────────────────────────
const Reveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <Box ref={ref} sx={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(22px)",
      transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
    }}>
      {children}
    </Box>
  );
};

// ── Blog Data ─────────────────────────────────────────────────────
const categories = ["All", "SEO", "Paid Ads", "Social Media", "Analytics", "Content", "Growth"];

const posts = [
  {
    id: 1, slug: "seo-trends-2025",
    category: "SEO", tag: "Trending",
    title: "10 SEO Trends That Will Define 2025 and Beyond",
    excerpt: "From AI-generated content signals to zero-click search dominance — here's what the data says about where organic search is heading and how to stay ahead of every algorithm shift.",
    author: { name: "Meera Kapoor", role: "Head of SEO", avatar: "M", color: "#00D4FF" },
    date: "Apr 3, 2025", read: "7 min", views: "18.4K", likes: 342,
    color: "#FF6B35",
    tags: ["SEO", "Algorithm", "Content", "2025"],
    featured: true,
    gradient: "linear-gradient(135deg, #FF6B35 0%, #FF3366 100%)",
    visualType: "chart",
    trendData: [30, 45, 52, 68, 74, 82, 90, 95],
  },
  {
    id: 2, slug: "paid-ad-campaigns",
    category: "Paid Ads", tag: "Deep Dive",
    title: "Why Most Paid Ad Campaigns Fail — And How to Fix Yours in 30 Days",
    excerpt: "After auditing 200+ ad accounts, we found that 78% of wasted ad spend comes from just 3 fixable mistakes. Here's the complete playbook to diagnose and fix each one.",
    author: { name: "Rajan Nair", role: "Paid Media Director", avatar: "R", color: "#A855F7" },
    date: "Mar 28, 2025", read: "9 min", views: "24.1K", likes: 512,
    color: "#00D4FF",
    tags: ["Google Ads", "Meta Ads", "ROAS", "CPA"],
    featured: false,
    gradient: "linear-gradient(135deg, #00D4FF 0%, #0096FF 100%)",
    visualType: "bar",
  },
  {
    id: 3, slug: "content-engine",
    category: "Content", tag: "Framework",
    title: "The Content Engine: How to Build a System That Publishes Once and Ranks Forever",
    excerpt: "The brands winning on SEO don't just publish more — they publish smarter. We break down the exact topical authority framework we use to get clients to 400K monthly organic visits.",
    author: { name: "Aryan Diclev", role: "Founder & CEO", avatar: "A", color: "#FF6B35" },
    date: "Mar 18, 2025", read: "11 min", views: "31.7K", likes: 689,
    color: "#A855F7",
    tags: ["Content Strategy", "SEO", "Topical Authority"],
    featured: false,
    gradient: "linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)",
    visualType: "funnel",
  },
  {
    id: 4, slug: "social-media-growth",
    category: "Social Media", tag: "Case Study",
    title: "0 to 180K Followers in 4 Months: The Exact Instagram Strategy We Used",
    excerpt: "No paid promotion. No influencer shoutouts. Just a ruthlessly engineered content and community system that triggered Instagram's algorithm — and kept triggering it.",
    author: { name: "Vikram Sethi", role: "Social Lead", avatar: "V", color: "#22C55E" },
    date: "Mar 10, 2025", read: "8 min", views: "42.3K", likes: 923,
    color: "#22C55E",
    tags: ["Instagram", "Organic Growth", "Reels", "Community"],
    featured: false,
    gradient: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)",
    visualType: "growth",
  },
  {
    id: 5, slug: "analytics-cro",
    category: "Analytics", tag: "Tutorial",
    title: "How We Doubled a Client's Conversion Rate in 8 Weeks Using GA4 Data",
    excerpt: "Most brands are sitting on a goldmine of unused conversion data. We walk through the exact 6-step CRO audit that found 11 fixable drop-off points and doubled the conversion rate.",
    author: { name: "Lina Park", role: "Analytics Lead", avatar: "L", color: "#EC4899" },
    date: "Feb 28, 2025", read: "10 min", views: "16.8K", likes: 278,
    color: "#EAB308",
    tags: ["GA4", "CRO", "A/B Testing", "Funnels"],
    featured: false,
    gradient: "linear-gradient(135deg, #EAB308 0%, #D97706 100%)",
    visualType: "chart",
    trendData: [25, 30, 35, 42, 51, 63, 72, 84],
  },
  {
    id: 6, slug: "growth-hacking-tactics",
    category: "Growth", tag: "Playbook",
    title: "7 Growth Hacks We Used to Take a D2C Brand from ₹0 to ₹2Cr MRR in 90 Days",
    excerpt: "Viral referral loops, unconventional influencer plays, and one very counterintuitive pricing experiment. Here's every lever we pulled — and the data behind each decision.",
    author: { name: "Aryan Diclev", role: "Founder & CEO", avatar: "A", color: "#FF6B35" },
    date: "Feb 18, 2025", read: "13 min", views: "58.2K", likes: 1204,
    color: "#EC4899",
    tags: ["Growth Hacking", "D2C", "Viral", "Referral"],
    featured: false,
    gradient: "linear-gradient(135deg, #EC4899 0%, #DB2777 100%)",
    visualType: "milestone",
  },
  {
    id: 7, slug: "email-marketing",
    category: "Content", tag: "Guide",
    title: "Email Marketing in 2025: Why It Still Delivers 42× ROI and How to Capture It",
    excerpt: "Everyone says email is dead. The data disagrees. We analysed 50M+ emails across 300 campaigns to identify the exact subject line formulas, send times, and sequences that crush open rates.",
    author: { name: "Meera Kapoor", role: "Head of SEO", avatar: "M", color: "#00D4FF" },
    date: "Feb 8, 2025", read: "6 min", views: "12.9K", likes: 234,
    color: "#FF6B35",
    tags: ["Email", "Automation", "ROI", "Sequences"],
    featured: false,
    gradient: "linear-gradient(135deg, #FF6B35 0%, #FF3366 100%)",
    visualType: "bar",
  },
  {
    id: 8, slug: "b2b-linkedin",
    category: "Social Media", tag: "Strategy",
    title: "The LinkedIn Strategy That Generated ₹1.2Cr in Inbound Leads for a B2B SaaS",
    excerpt: "LinkedIn organic reach is at an all-time high — and 95% of B2B brands are leaving it completely on the table. This is the content framework that changed everything for one of our clients.",
    author: { name: "Vikram Sethi", role: "Social Lead", avatar: "V", color: "#22C55E" },
    date: "Jan 29, 2025", read: "8 min", views: "21.4K", likes: 445,
    color: "#00D4FF",
    tags: ["LinkedIn", "B2B", "Inbound", "Personal Brand"],
    featured: false,
    gradient: "linear-gradient(135deg, #00D4FF 0%, #0096FF 100%)",
    visualType: "chart",
    trendData: [15, 22, 38, 45, 60, 75, 88, 96],
  },
];

const trendingTopics = ["SEO in 2025", "Meta Ad Hacks", "AI Content Strategy", "CRO Quick Wins", "LinkedIn B2B", "Instagram Reels"];

// ── Inline Blog Visual ────────────────────────────────────────────
const BlogCardVisual = ({ post }) => {
  const { color, visualType, trendData } = post;
  if (visualType === "chart" && trendData) {
    return (
      <Box sx={{ display: "flex", alignItems: "flex-end", gap: 0.5, height: 40, px: 1 }}>
        {trendData.map((v, i) => (
          <Box key={i} sx={{
            flex: 1, height: `${v}%`, borderRadius: "2px 2px 0 0",
            background: i === trendData.length - 1
              ? color
              : alpha(color, 0.2 + i * 0.08),
            transition: `height 1s ease ${i * 80}ms`,
          }} />
        ))}
      </Box>
    );
  }
  return (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: 40 }}>
      <Box sx={{
        px: 2, py: 0.6, borderRadius: 1.5,
        bgcolor: alpha(color, 0.12), border: `1px solid ${alpha(color, 0.25)}`,
      }}>
        <Typography variant="caption" sx={{ color, fontWeight: 700, fontSize: "0.7rem" }}>
          {visualType === "funnel" ? "Funnel Analysis" :
           visualType === "growth" ? "Growth Timeline" :
           visualType === "milestone" ? "90-Day Sprint" :
           visualType === "bar" ? "Performance Data" : "Insights"}
        </Typography>
      </Box>
    </Box>
  );
};

// ── Full Article View ─────────────────────────────────────────────
const ArticleView = ({ post, onClose }) => {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const articleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const articleH = el.offsetHeight;
      const scrolled = Math.max(0, -rect.top);
      setReadProgress(Math.min(100, (scrolled / articleH) * 100));
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const relatedPosts = posts.filter(p => p.id !== post.id && p.category === post.category).slice(0, 2);

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
      {/* Read progress bar */}
      <Box sx={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        height: 3,
        background: `linear-gradient(90deg, ${post.color}, ${alpha(post.color, 0.5)})`,
        width: `${readProgress}%`,
        transition: "width 0.1s linear",
        boxShadow: `0 0 8px ${alpha(post.color, 0.6)}`,
      }} />

      {/* Sticky topbar */}
      <Box sx={{
        position: "sticky", top: 0, zIndex: 100,
        bgcolor: alpha("#050810", 0.92), backdropFilter: "blur(20px)",
        borderBottom: `1px solid ${alpha("#fff", 0.07)}`,
        px: { xs: 2, md: 4 }, py: 1.5,
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2,
      }}>
        <Button onClick={onClose} startIcon={<ArrowForwardIcon sx={{ transform: "rotate(180deg)", fontSize: 16 }} />}
          sx={{ color: "text.secondary", fontSize: "0.82rem", "&:hover": { color: "white" } }}>
          Back to Blog
        </Button>
        <Box sx={{ flex: 1, maxWidth: 300, display: { xs: "none", md: "block" } }}>
          <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.72rem" }}>
            {Math.round(readProgress)}% read
          </Typography>
          <LinearProgress variant="determinate" value={readProgress} sx={{
            height: 3, borderRadius: 2, mt: 0.5,
            bgcolor: alpha(post.color, 0.12),
            "& .MuiLinearProgress-bar": { background: `linear-gradient(90deg, ${post.color}, ${alpha(post.color, 0.6)})`, borderRadius: 2 },
          }} />
        </Box>
        <Stack direction="row" spacing={1}>
          <IconButton size="small" onClick={() => setLiked(l => !l)} sx={{
            color: liked ? "#EC4899" : "text.secondary", bgcolor: alpha("#fff", 0.05),
            borderRadius: 1.5, width: 34, height: 34, border: `1px solid ${alpha("#fff", 0.08)}`,
            "&:hover": { color: "#EC4899" },
          }}>
            {liked ? <FavoriteIcon sx={{ fontSize: 16 }} /> : <FavoriteBorderIcon sx={{ fontSize: 16 }} />}
          </IconButton>
          <IconButton size="small" onClick={() => setBookmarked(b => !b)} sx={{
            color: bookmarked ? post.color : "text.secondary", bgcolor: alpha("#fff", 0.05),
            borderRadius: 1.5, width: 34, height: 34, border: `1px solid ${alpha("#fff", 0.08)}`,
            "&:hover": { color: post.color },
          }}>
            {bookmarked ? <BookmarkIcon sx={{ fontSize: 16 }} /> : <BookmarkBorderIcon sx={{ fontSize: 16 }} />}
          </IconButton>
          <IconButton size="small" sx={{
            color: "text.secondary", bgcolor: alpha("#fff", 0.05),
            borderRadius: 1.5, width: 34, height: 34, border: `1px solid ${alpha("#fff", 0.08)}`,
            "&:hover": { color: "white" },
          }}>
            <ShareIcon sx={{ fontSize: 16 }} />
          </IconButton>
          <IconButton size="small" onClick={onClose} sx={{
            color: "text.secondary", bgcolor: alpha("#fff", 0.05),
            borderRadius: 1.5, width: 34, height: 34, border: `1px solid ${alpha("#fff", 0.08)}`,
            "&:hover": { color: "white" },
          }}>
            <CloseIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Stack>
      </Box>

      <Container maxWidth="md" sx={{ py: 6 }} ref={articleRef}>
        {/* Article header */}
        <Box sx={{ mb: 5 }}>
          <Stack direction="row" spacing={1} sx={{ mb: 3 }} flexWrap="wrap" useFlexGap>
            <Chip label={post.category} size="small" sx={{
              bgcolor: alpha(post.color, 0.12), color: post.color,
              border: `1px solid ${alpha(post.color, 0.28)}`, fontWeight: 700, fontSize: "0.72rem",
            }} />
            <Chip label={post.tag} size="small" sx={{
              bgcolor: alpha("#fff", 0.05), color: "text.secondary",
              border: `1px solid ${alpha("#fff", 0.1)}`, fontSize: "0.72rem",
            }} />
          </Stack>

          <Typography variant="h1" sx={{
            fontSize: { xs: "2rem", md: "3rem" },
            lineHeight: 1.2, letterSpacing: "-0.03em", mb: 3,
          }}>
            {post.title}
          </Typography>

          <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.85, fontSize: "1.1rem", mb: 4 }}>
            {post.excerpt}
          </Typography>

          {/* Meta row */}
          <Box sx={{
            display: "flex", alignItems: "center", flexWrap: "wrap", gap: 2,
            pb: 3, borderBottom: `1px solid ${alpha("#fff", 0.07)}`,
          }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Avatar sx={{ width: 40, height: 40, bgcolor: alpha(post.author.color, 0.15), color: post.author.color, fontWeight: 800 }}>
                {post.author.avatar}
              </Avatar>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700, fontSize: "0.85rem" }}>{post.author.name}</Typography>
                <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.72rem" }}>{post.author.role}</Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
              <AccessTimeIcon sx={{ fontSize: 14, color: "text.secondary" }} />
              <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.78rem" }}>{post.date}</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
              <AccessTimeIcon sx={{ fontSize: 14, color: "text.secondary" }} />
              <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.78rem" }}>{post.read} read</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
              <VisibilityIcon sx={{ fontSize: 14, color: "text.secondary" }} />
              <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.78rem" }}>{post.views} views</Typography>
            </Box>
          </Box>
        </Box>

        {/* Article body */}
        <Box sx={{ "& > *": { mb: 3 } }}>
          {/* Key insight callout */}
          <Box sx={{
            p: 3, borderRadius: 2.5,
            bgcolor: alpha(post.color, 0.07),
            border: `1px solid ${alpha(post.color, 0.22)}`,
            borderLeft: `4px solid ${post.color}`,
          }}>
            <Box sx={{ display: "flex", gap: 1.5 }}>
              <AutoAwesomeIcon sx={{ color: post.color, fontSize: 20, mt: 0.2, flexShrink: 0 }} />
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 800, mb: 0.5, color: post.color }}>Key Insight</Typography>
                <Typography variant="body1" sx={{ color: "text.primary", lineHeight: 1.8, fontSize: "0.95rem" }}>
                  {post.category === "SEO"
                    ? "Brands that invest in topical authority clusters rank for 3× more keywords at 60% of the link-building effort compared to single-page optimisation."
                    : post.category === "Paid Ads"
                    ? "The top 20% of ad accounts we audited share one trait: they test creatives weekly, not monthly. Velocity of iteration is the #1 predictor of ROAS improvement."
                    : post.category === "Social Media"
                    ? "The accounts growing fastest in 2025 post 30% less than average — but their content spends 3× longer in development. Quality velocity beats quantity every time."
                    : "Data without action is just decoration. The brands winning on analytics turn insights into live experiments within 48 hours of discovery."}
                </Typography>
              </Box>
            </Box>
          </Box>

          <Typography variant="h4" sx={{ fontSize: "1.4rem", letterSpacing: "-0.02em", mt: 4 }}>
            Why This Matters Right Now
          </Typography>
          <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.9, fontSize: "0.96rem" }}>
            The digital landscape shifted faster in 2024 than in the previous three years combined. AI-generated content flooded every channel, attention spans compressed, and platforms rewrote their algorithms without warning. The brands that survived — and thrived — shared one trait: they had systems, not just strategies.
          </Typography>
          <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.9, fontSize: "0.96rem" }}>
            What follows is not theory. It's the exact playbook distilled from managing ₹500Cr+ in marketing spend, running 10,000+ experiments, and tracking what actually moved the needle for 500+ brands across every major industry vertical.
          </Typography>

          {/* Pull quote */}
          <Box sx={{ py: 2, px: 3, position: "relative" }}>
            <FormatQuoteIcon sx={{ color: alpha(post.color, 0.2), fontSize: 64, position: "absolute", top: 0, left: -8 }} />
            <Typography variant="h5" sx={{
              fontSize: { xs: "1.2rem", md: "1.5rem" }, fontStyle: "italic",
              lineHeight: 1.6, letterSpacing: "-0.01em", color: "text.primary", pl: 2,
              borderLeft: `3px solid ${post.color}`,
            }}>
              "The difference between brands that grow and brands that stagnate is rarely the budget. It's almost always the system."
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary", pl: 2, mt: 1, display: "block" }}>— Aryan Diclev, Founder</Typography>
          </Box>

          <Typography variant="h4" sx={{ fontSize: "1.4rem", letterSpacing: "-0.02em", mt: 4 }}>
            The Framework That Changes Everything
          </Typography>

          {["Diagnose before you prescribe", "Build systems, not campaigns", "Measure what compounds", "Iterate with velocity"].map((step, i) => (
            <Box key={i} sx={{ display: "flex", gap: 2, mb: 2, alignItems: "flex-start" }}>
              <Box sx={{
                width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
                bgcolor: alpha(post.color, 0.12), border: `1px solid ${alpha(post.color, 0.25)}`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Typography variant="caption" sx={{ color: post.color, fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>{i + 1}</Typography>
              </Box>
              <Box>
                <Typography variant="body1" sx={{ fontWeight: 700, mb: 0.5 }}>{step}</Typography>
                <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.8, fontSize: "0.88rem" }}>
                  {["Most brands skip the audit phase and go straight to execution. The most expensive mistake in digital marketing is optimising the wrong thing faster.",
                    "Campaigns end. Systems compound. Every piece of content, every ad, every email should feed into a self-reinforcing loop that gets smarter over time.",
                    "Vanity metrics are a distraction. We track three numbers obsessively: Customer Acquisition Cost, Lifetime Value, and Net Revenue Retention.",
                    "The brands with the best results aren't the ones with the biggest budgets — they're the ones running the most experiments per month."][i]}
                </Typography>
              </Box>
            </Box>
          ))}

          {/* CTA within article */}
          <Box sx={{
            p: 3.5, borderRadius: 3, mt: 5,
            background: `linear-gradient(135deg, ${alpha(post.color, 0.1)}, ${alpha(post.color, 0.04)})`,
            border: `1px solid ${alpha(post.color, 0.25)}`,
            textAlign: "center",
          }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>Want us to audit your brand?</Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mb: 2.5 }}>
              Book a free 30-minute strategy call and get a personalised action plan based on your exact situation.
            </Typography>
            <Button variant="contained" endIcon={<EastIcon />} sx={{
              background: `linear-gradient(135deg, ${post.color}, ${alpha(post.color, 0.7)})`,
              px: 3.5, py: 1.3,
              boxShadow: `0 6px 20px ${alpha(post.color, 0.35)}`,
              "&:hover": { boxShadow: `0 10px 30px ${alpha(post.color, 0.55)}`, transform: "translateY(-2px)" },
              transition: "all 0.3s",
            }}>
              Get Free Audit
            </Button>
          </Box>
        </Box>

        {/* Tags */}
        <Box sx={{ mt: 5, pt: 3, borderTop: `1px solid ${alpha("#fff", 0.07)}` }}>
          <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: "0.65rem", display: "block", mb: 1.5 }}>
            Topics covered
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={1} useFlexGap>
            {post.tags.map((tag, i) => (
              <Chip key={i} label={tag} size="small" sx={{
                bgcolor: alpha("#fff", 0.04), color: "text.secondary",
                border: `1px solid ${alpha("#fff", 0.08)}`, fontSize: "0.75rem",
                "&:hover": { bgcolor: alpha(post.color, 0.1), color: post.color, borderColor: alpha(post.color, 0.3) },
                transition: "all 0.2s",
              }} />
            ))}
          </Stack>
        </Box>

        {/* Author bio */}
        <Box sx={{
          mt: 4, p: 3, borderRadius: 3,
          bgcolor: alpha("#fff", 0.025), border: `1px solid ${alpha("#fff", 0.08)}`,
        }}>
          <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
            <Avatar sx={{
              width: 56, height: 56, bgcolor: alpha(post.author.color, 0.15),
              color: post.author.color, fontWeight: 800, fontSize: "1.2rem",
              border: `2px solid ${alpha(post.author.color, 0.3)}`,
            }}>
              {post.author.avatar}
            </Avatar>
            <Box>
              <Typography variant="body1" sx={{ fontWeight: 800, mb: 0.3 }}>{post.author.name}</Typography>
              <Typography variant="caption" sx={{ color: post.author.color, fontWeight: 700, display: "block", mb: 1 }}>{post.author.role}, Diclev</Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.75, fontSize: "0.85rem" }}>
                {post.author.name} leads {post.category.toLowerCase()} strategy at Diclev, managing campaigns for 100+ brands across India, UAE, and the UK. With 8+ years in digital marketing, they specialise in turning complex data into clear, actionable growth systems.
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Related posts */}
        {relatedPosts.length > 0 && (
          <Box sx={{ mt: 6 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: "-0.02em", mb: 3 }}>More from {post.category}</Typography>
            <Grid container spacing={2}>
              {relatedPosts.map(rp => (
                <Grid item xs={12} sm={6} key={rp.id}>
                  <Card sx={{
                    bgcolor: alpha("#fff", 0.025), border: `1px solid ${alpha("#fff", 0.08)}`,
                    cursor: "pointer",
                    "&:hover": { bgcolor: alpha(rp.color, 0.06), borderColor: alpha(rp.color, 0.25), transform: "translateY(-3px)" },
                    transition: "all 0.3s",
                  }}>
                    <CardContent sx={{ p: 2.5 }}>
                      <Chip label={rp.tag} size="small" sx={{ mb: 1.5, bgcolor: alpha(rp.color, 0.12), color: rp.color, fontSize: "0.65rem", height: 18, fontWeight: 700 }} />
                      <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.5, mb: 1, fontSize: "0.88rem" }}>{rp.title}</Typography>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <AccessTimeIcon sx={{ fontSize: 12, color: "text.secondary" }} />
                        <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.7rem" }}>{rp.read} read</Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  );
};

// ── Newsletter Banner ─────────────────────────────────────────────
const NewsletterBanner = () => {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <Box sx={{
      p: { xs: 3, md: 4 }, borderRadius: 3,
      background: "linear-gradient(135deg, rgba(255,107,53,0.1), rgba(168,85,247,0.07))",
      border: `1px solid ${alpha("#FF6B35", 0.22)}`,
      position: "relative", overflow: "hidden",
    }}>
      <GlowOrb color="#FF6B35" size={150} top="-40px" right="-30px" blur={80} opacity={0.25} />
      {!done ? (
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <AutoAwesomeIcon sx={{ color: "#FF6B35", fontSize: 20 }} />
              <Typography variant="caption" sx={{ color: "#FF6B35", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: "0.68rem" }}>
                Weekly Growth Intel
              </Typography>
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: "-0.02em", mb: 0.8, fontSize: { xs: "1.3rem", md: "1.5rem" } }}>
              Get actionable insights every Tuesday.
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7 }}>
              Join 12,000+ marketers who read the Diclev Growth Letter — no fluff, only frameworks that work.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.2}>
              <TextField
                fullWidth size="small" placeholder="your@email.com"
                value={email} onChange={e => setEmail(e.target.value)}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><EmailIcon sx={{ fontSize: 16, color: "text.secondary" }} /></InputAdornment>,
                  sx: { bgcolor: alpha("#fff", 0.04), color: "#F0F4FF" },
                }}
              />
              <Button
                variant="contained"
                onClick={() => email.includes("@") && setDone(true)}
                endIcon={<EastIcon sx={{ fontSize: "15px !important" }} />}
                sx={{
                  background: "linear-gradient(135deg, #FF6B35, #FF3366)", whiteSpace: "nowrap", px: 2.5,
                  boxShadow: "0 4px 16px rgba(255,107,53,0.35)",
                  "&:hover": { boxShadow: "0 8px 24px rgba(255,107,53,0.55)", transform: "translateY(-1px)" },
                  transition: "all 0.25s",
                }}
              >
                Subscribe
              </Button>
            </Stack>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.25), mt: 1, display: "block", fontSize: "0.68rem" }}>
              No spam. Unsubscribe anytime. Read by 12,000+ marketers.
            </Typography>
          </Grid>
        </Grid>
      ) : (
        <Box sx={{ textAlign: "center", py: 2 }}>
          <CheckCircleIcon sx={{ color: "#22C55E", fontSize: 36, mb: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 800 }}>You're in the loop! 🎉</Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>Next issue lands in your inbox this Tuesday.</Typography>
        </Box>
      )}
    </Box>
  );
};

// ── Main Blog Component ───────────────────────────────────────────
export default function DiclевBlog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [bookmarks, setBookmarks] = useState([]);
  const [liked, setLiked] = useState([]);
  const [openPost, setOpenPost] = useState(null);
  const [activeView, setActiveView] = useState(0); // 0=grid, 1=bookmarks

  const toggleBookmark = (id) => setBookmarks(b => b.includes(id) ? b.filter(x => x !== id) : [...b, id]);
  const toggleLike = (id) => setLiked(l => l.includes(id) ? l.filter(x => x !== id) : [...l, id]);

  const filtered = posts.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = !searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchView = activeView === 0 || bookmarks.includes(p.id);
    return matchCat && matchSearch && matchView;
  });

  const featuredPost = posts.find(p => p.featured);

  if (openPost) return <ArticleView post={openPost} onClose={() => setOpenPost(null)} />;

  return (
    <ThemeProvider theme={theme}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />

      <Box sx={{
        bgcolor: "background.default", minHeight: "100vh", overflow: "hidden",
        backgroundImage: `linear-gradient(${alpha("#fff", 0.02)} 1px, transparent 1px), linear-gradient(90deg, ${alpha("#fff", 0.02)} 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }}>

        {/* ══ HERO ══ */}
        <Box sx={{ position: "relative", pt: { xs: 14, md: 18 }, pb: { xs: 6, md: 8 }, overflow: "hidden" }}>
          <GlowOrb color="#FF6B35" size={480} top="-140px" left="-100px" blur={240} opacity={0.13} />
          <GlowOrb color="#A855F7" size={350} top="0" right="-80px" blur={210} opacity={0.1} />

          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
            <Box sx={{ maxWidth: 700, mx: "auto", textAlign: "center" }}>
              <Reveal>
                <Chip label="📖 Growth Intelligence Blog" size="small" sx={{
                  mb: 3, bgcolor: alpha("#FF6B35", 0.1), color: "#FF6B35",
                  border: `1px solid ${alpha("#FF6B35", 0.3)}`, fontFamily: "'DM Sans'", fontWeight: 600,
                }} />
              </Reveal>
              <Reveal delay={80}>
                <Typography variant="h1" sx={{
                  fontSize: { xs: "2.8rem", md: "5rem" }, lineHeight: 1.0, letterSpacing: "-0.04em", mb: 3,
                }}>
                  Insights that
                  <Box component="span" sx={{
                    display: "block",
                    background: "linear-gradient(90deg, #FF6B35, #FF3366, #A855F7)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  }}>actually compound.
                  </Box>
                </Typography>
              </Reveal>
              <Reveal delay={160}>
                <Typography variant="body1" sx={{
                  color: "text.secondary", fontSize: { xs: "1rem", md: "1.1rem" }, lineHeight: 1.85, mb: 4, maxWidth: 520, mx: "auto",
                }}>
                  Frameworks, playbooks and data-backed strategies from the team that manages ₹500Cr+ in marketing spend. No filler. No fluff.
                </Typography>
              </Reveal>
              <Reveal delay={220}>
                <Stack direction="row" spacing={1.5} justifyContent="center" flexWrap="wrap" useFlexGap>
                  {[{ icon: <TrendingUpIcon sx={{ fontSize: 14 }} />, label: "8 new articles this month" },
                    { icon: <VisibilityIcon sx={{ fontSize: 14 }} />, label: "200K+ monthly readers" },
                    { icon: <AutoAwesomeIcon sx={{ fontSize: 14 }} />, label: "Expert-only insights" }]
                    .map((b, i) => (
                    <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 0.7, color: "text.secondary" }}>
                      <Box sx={{ color: "#FF6B35" }}>{b.icon}</Box>
                      <Typography variant="caption" sx={{ fontSize: "0.8rem" }}>{b.label}</Typography>
                    </Box>
                  ))}
                </Stack>
              </Reveal>
            </Box>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ pb: 12 }}>

          {/* ══ FEATURED POST ══ */}
          {featuredPost && (
            <Reveal>
              <Box sx={{ mb: 6 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
                  <LocalFireDepartmentIcon sx={{ color: "#FF6B35", fontSize: 18 }} />
                  <Typography variant="caption" sx={{ color: "#FF6B35", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: "0.68rem" }}>
                    Editor's Pick
                  </Typography>
                </Box>
                <Card
                  onClick={() => setOpenPost(featuredPost)}
                  sx={{
                    bgcolor: alpha(featuredPost.color, 0.05),
                    border: `1px solid ${alpha(featuredPost.color, 0.2)}`,
                    cursor: "pointer", overflow: "hidden", position: "relative",
                    "&:hover": {
                      bgcolor: alpha(featuredPost.color, 0.09),
                      borderColor: alpha(featuredPost.color, 0.4),
                      transform: "translateY(-4px)",
                      boxShadow: `0 24px 70px ${alpha(featuredPost.color, 0.16)}`,
                    },
                    transition: "all 0.38s ease",
                  }}
                >
                  <Box sx={{
                    position: "absolute", top: 0, right: 0,
                    width: 280, height: 280, borderRadius: "50%",
                    background: featuredPost.color, filter: "blur(120px)", opacity: 0.08, pointerEvents: "none",
                  }} />
                  <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Grid container spacing={4} alignItems="center">
                      <Grid item xs={12} md={8}>
                        <Stack direction="row" spacing={1} sx={{ mb: 2 }} flexWrap="wrap" useFlexGap>
                          <Chip label={featuredPost.category} size="small" sx={{
                            bgcolor: alpha(featuredPost.color, 0.15), color: featuredPost.color,
                            border: `1px solid ${alpha(featuredPost.color, 0.3)}`, fontWeight: 700, fontSize: "0.7rem",
                          }} />
                          <Chip label="Featured" size="small" sx={{
                            bgcolor: alpha("#EAB308", 0.12), color: "#EAB308",
                            border: `1px solid ${alpha("#EAB308", 0.3)}`, fontWeight: 700, fontSize: "0.7rem",
                          }} />
                        </Stack>
                        <Typography variant="h3" sx={{
                          fontSize: { xs: "1.6rem", md: "2.2rem" }, letterSpacing: "-0.03em", lineHeight: 1.2, mb: 2,
                        }}>
                          {featuredPost.title}
                        </Typography>
                        <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.8, mb: 3, fontSize: "0.95rem", maxWidth: 560 }}>
                          {featuredPost.excerpt}
                        </Typography>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                            <Avatar sx={{ width: 34, height: 34, bgcolor: alpha(featuredPost.author.color, 0.15), color: featuredPost.author.color, fontWeight: 800, fontSize: "0.8rem" }}>
                              {featuredPost.author.avatar}
                            </Avatar>
                            <Typography variant="body2" sx={{ fontWeight: 700, fontSize: "0.82rem" }}>{featuredPost.author.name}</Typography>
                          </Box>
                          {[
                            { icon: <AccessTimeIcon sx={{ fontSize: 13 }} />, val: featuredPost.date },
                            { icon: <AccessTimeIcon sx={{ fontSize: 13 }} />, val: `${featuredPost.read} read` },
                            { icon: <VisibilityIcon sx={{ fontSize: 13 }} />, val: `${featuredPost.views} views` },
                          ].map((m, i) => (
                            <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                              <Box sx={{ color: "text.secondary" }}>{m.icon}</Box>
                              <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.75rem" }}>{m.val}</Typography>
                            </Box>
                          ))}
                        </Box>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Box sx={{
                          p: 2.5, borderRadius: 2.5, bgcolor: alpha("#0D1117", 0.7),
                          border: `1px solid ${alpha(featuredPost.color, 0.2)}`,
                        }}>
                          <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", mb: 1.5 }}>
                            Organic Traffic Impact
                          </Typography>
                          <Box sx={{ display: "flex", alignItems: "flex-end", gap: 0.6, height: 60 }}>
                            {[20, 35, 45, 55, 70, 80, 90, 100].map((v, i) => (
                              <Box key={i} sx={{
                                flex: 1, height: `${v}%`, borderRadius: "2px 2px 0 0",
                                background: i === 7
                                  ? `linear-gradient(180deg, ${featuredPost.color}, ${alpha(featuredPost.color, 0.5)})`
                                  : alpha(featuredPost.color, 0.18 + i * 0.06),
                              }} />
                            ))}
                          </Box>
                          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
                            {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug"].map((m, i) => (
                              <Typography key={i} variant="caption" sx={{ fontSize: "0.52rem", color: "text.secondary" }}>{m}</Typography>
                            ))}
                          </Box>
                          <Box sx={{ mt: 1.5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.72rem" }}>Avg. growth</Typography>
                            <Chip label="+340%" size="small" sx={{ bgcolor: alpha(featuredPost.color, 0.15), color: featuredPost.color, fontSize: "0.68rem", height: 18, fontWeight: 800 }} />
                          </Box>
                        </Box>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Box>
            </Reveal>
          )}

          {/* ══ SEARCH + FILTER ══ */}
          <Reveal delay={80}>
            <Box sx={{ mb: 5 }}>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={5}>
                  <TextField
                    fullWidth size="small" placeholder="Search articles, topics, strategies..."
                    value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                    InputProps={{
                      startAdornment: <InputAdornment position="start"><SearchIcon sx={{ fontSize: 18, color: "text.secondary" }} /></InputAdornment>,
                      endAdornment: searchQuery && (
                        <InputAdornment position="end">
                          <IconButton size="small" onClick={() => setSearchQuery("")} sx={{ color: "text.secondary" }}>
                            <CloseIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                        </InputAdornment>
                      ),
                      sx: { bgcolor: alpha("#fff", 0.04), color: "#F0F4FF" },
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={7}>
                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", alignItems: "center" }}>
                    <Tabs
                      value={activeView}
                      onChange={(_, v) => setActiveView(v)}
                      TabIndicatorProps={{ style: { display: "none" } }}
                      sx={{ minHeight: 36, mr: 1 }}
                    >
                      {["All Posts", `Saved (${bookmarks.length})`].map((label, i) => (
                        <Tab key={i} label={label} sx={{
                          minHeight: 36, px: 2, py: 0.5, borderRadius: 2,
                          bgcolor: activeView === i ? alpha("#FF6B35", 0.12) : "transparent",
                          color: activeView === i ? "#FF6B35" : "text.secondary",
                          border: `1px solid ${activeView === i ? alpha("#FF6B35", 0.28) : "transparent"}`,
                          fontSize: "0.8rem",
                          transition: "all 0.25s",
                        }} />
                      ))}
                    </Tabs>
                  </Box>
                </Grid>
              </Grid>

              {/* Category pills */}
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 2 }} useFlexGap>
                {categories.map(cat => (
                  <Chip
                    key={cat}
                    label={cat}
                    size="small"
                    onClick={() => setActiveCategory(cat)}
                    sx={{
                      cursor: "pointer", fontSize: "0.78rem", fontFamily: "'Syne', sans-serif", fontWeight: 600,
                      bgcolor: activeCategory === cat ? alpha("#FF6B35", 0.15) : alpha("#fff", 0.04),
                      color: activeCategory === cat ? "#FF6B35" : "text.secondary",
                      border: `1px solid ${activeCategory === cat ? alpha("#FF6B35", 0.35) : alpha("#fff", 0.08)}`,
                      "&:hover": { bgcolor: alpha("#FF6B35", 0.1), color: "#FF6B35" },
                      transition: "all 0.2s",
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Reveal>

          {/* ══ TRENDING TOPICS ══ */}
          <Reveal delay={100}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 4, flexWrap: "wrap" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.7, flexShrink: 0 }}>
                <TrendingUpIcon sx={{ color: "#FF6B35", fontSize: 16 }} />
                <Typography variant="caption" sx={{ color: "#FF6B35", fontWeight: 700, fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.07em" }}>
                  Trending
                </Typography>
              </Box>
              <Stack direction="row" flexWrap="wrap" gap={1} useFlexGap>
                {trendingTopics.map((t, i) => (
                  <Box key={i} onClick={() => setSearchQuery(t)} sx={{
                    px: 1.5, py: 0.5, borderRadius: 1.5, cursor: "pointer",
                    bgcolor: alpha("#fff", 0.03), border: `1px solid ${alpha("#fff", 0.07)}`,
                    "&:hover": { bgcolor: alpha("#FF6B35", 0.07), borderColor: alpha("#FF6B35", 0.2) },
                    transition: "all 0.2s",
                  }}>
                    <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.75rem", fontWeight: 500 }}>{t}</Typography>
                  </Box>
                ))}
              </Stack>
            </Box>
          </Reveal>

          {/* ══ POST GRID ══ */}
          {filtered.length === 0 ? (
            <Reveal>
              <Box sx={{ textAlign: "center", py: 10 }}>
                <Typography variant="h5" sx={{ mb: 1, color: "text.secondary" }}>No articles found</Typography>
                <Typography variant="body2" sx={{ color: alpha("#fff", 0.3) }}>Try adjusting your search or filters.</Typography>
              </Box>
            </Reveal>
          ) : (
            <Grid container spacing={2.5}>
              {filtered.filter(p => !p.featured).map((post, i) => (
                <Grid item xs={12} sm={6} lg={4} key={post.id}>
                  <Reveal delay={i * 55}>
                    <Card
                      onClick={() => setOpenPost(post)}
                      sx={{
                        bgcolor: alpha("#fff", 0.025),
                        border: `1px solid ${alpha("#fff", 0.07)}`,
                        height: "100%", cursor: "pointer", position: "relative",
                        transition: "all 0.38s ease",
                        "&:hover": {
                          bgcolor: alpha(post.color, 0.06),
                          borderColor: alpha(post.color, 0.28),
                          transform: "translateY(-6px)",
                          boxShadow: `0 20px 60px ${alpha(post.color, 0.14)}`,
                          "& .read-btn": { opacity: 1, transform: "translateX(0)" },
                        },
                      }}
                    >
                      {/* Color accent top bar */}
                      <Box sx={{ height: 3, background: post.gradient, borderRadius: "3px 3px 0 0" }} />

                      <CardContent sx={{ p: 3, display: "flex", flexDirection: "column", height: "calc(100% - 3px)" }}>
                        {/* Category + tag */}
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                          <Chip label={post.category} size="small" sx={{
                            bgcolor: alpha(post.color, 0.12), color: post.color,
                            border: `1px solid ${alpha(post.color, 0.25)}`, fontWeight: 700, fontSize: "0.68rem", height: 22,
                          }} />
                          <Chip label={post.tag} size="small" sx={{
                            bgcolor: alpha("#fff", 0.04), color: "text.secondary",
                            border: `1px solid ${alpha("#fff", 0.08)}`, fontSize: "0.66rem", height: 22,
                          }} />
                        </Box>

                        {/* Title */}
                        <Typography variant="h6" sx={{
                          fontWeight: 800, lineHeight: 1.35, mb: 1.5, fontSize: "1rem", letterSpacing: "-0.01em", flex: 1,
                        }}>
                          {post.title}
                        </Typography>

                        {/* Excerpt */}
                        <Typography variant="body2" sx={{
                          color: "text.secondary", lineHeight: 1.75, fontSize: "0.83rem",
                          mb: 2.5, flex: 2,
                          display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden",
                        }}>
                          {post.excerpt}
                        </Typography>

                        {/* Mini visual */}
                        <Box sx={{ mb: 2.5 }}>
                          <BlogCardVisual post={post} />
                        </Box>

                        <Divider sx={{ borderColor: alpha("#fff", 0.06), mb: 2 }} />

                        {/* Footer */}
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Avatar sx={{ width: 28, height: 28, bgcolor: alpha(post.author.color, 0.15), color: post.author.color, fontWeight: 800, fontSize: "0.7rem" }}>
                              {post.author.avatar}
                            </Avatar>
                            <Box>
                              <Typography variant="caption" sx={{ fontWeight: 700, display: "block", lineHeight: 1.2, fontSize: "0.72rem" }}>{post.author.name}</Typography>
                              <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                                <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.66rem" }}>{post.read} read</Typography>
                                <Box sx={{ width: 3, height: 3, borderRadius: "50%", bgcolor: alpha("#fff", 0.2) }} />
                                <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.66rem" }}>{post.views} views</Typography>
                              </Box>
                            </Box>
                          </Box>
                          <Box sx={{ display: "flex", gap: 0.5 }} onClick={e => e.stopPropagation()}>
                            <IconButton size="small" onClick={() => toggleLike(post.id)} sx={{
                              width: 30, height: 30, borderRadius: 1.5,
                              color: liked.includes(post.id) ? "#EC4899" : "text.secondary",
                              bgcolor: liked.includes(post.id) ? alpha("#EC4899", 0.1) : "transparent",
                              "&:hover": { color: "#EC4899", bgcolor: alpha("#EC4899", 0.1) },
                              transition: "all 0.2s",
                            }}>
                              {liked.includes(post.id) ? <FavoriteIcon sx={{ fontSize: 14 }} /> : <FavoriteBorderIcon sx={{ fontSize: 14 }} />}
                            </IconButton>
                            <IconButton size="small" onClick={() => toggleBookmark(post.id)} sx={{
                              width: 30, height: 30, borderRadius: 1.5,
                              color: bookmarks.includes(post.id) ? post.color : "text.secondary",
                              bgcolor: bookmarks.includes(post.id) ? alpha(post.color, 0.1) : "transparent",
                              "&:hover": { color: post.color, bgcolor: alpha(post.color, 0.1) },
                              transition: "all 0.2s",
                            }}>
                              {bookmarks.includes(post.id) ? <BookmarkIcon sx={{ fontSize: 14 }} /> : <BookmarkBorderIcon sx={{ fontSize: 14 }} />}
                            </IconButton>
                          </Box>
                        </Box>

                        {/* Hover read CTA */}
                        <Box className="read-btn" sx={{
                          mt: 2, display: "flex", alignItems: "center", gap: 0.7,
                          color: post.color, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.8rem",
                          opacity: 0, transform: "translateX(-4px)", transition: "all 0.3s",
                        }}>
                          Read article <EastIcon sx={{ fontSize: 14 }} />
                        </Box>
                      </CardContent>
                    </Card>
                  </Reveal>
                </Grid>
              ))}
            </Grid>
          )}

          {/* ══ NEWSLETTER ══ */}
          <Reveal delay={100}>
            <Box sx={{ mt: 8 }}>
              <NewsletterBanner />
            </Box>
          </Reveal>

          {/* ══ SIDEBAR-STYLE BOTTOM ROW ══ */}
          <Grid container spacing={3} sx={{ mt: 4 }}>
            {/* Popular tags */}
            <Grid item xs={12} md={6}>
              <Reveal>
                <Box sx={{
                  p: 3, borderRadius: 3, height: "100%",
                  bgcolor: alpha("#fff", 0.025), border: `1px solid ${alpha("#fff", 0.07)}`,
                }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2.5 }}>
                    <BarChartIcon sx={{ color: "#FF6B35", fontSize: 18 }} />
                    <Typography variant="body2" sx={{ fontWeight: 800 }}>Popular Topics</Typography>
                  </Box>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {["SEO Strategy", "Paid Ads", "Content Marketing", "Social Growth", "Analytics", "CRO", "Email Marketing", "Growth Hacking", "GA4", "Instagram", "LinkedIn", "ROAS"].map((tag, i) => (
                      <Chip key={i} label={tag} size="small" onClick={() => setSearchQuery(tag)}
                        sx={{
                          bgcolor: alpha("#fff", 0.04), color: "text.secondary",
                          border: `1px solid ${alpha("#fff", 0.08)}`, fontSize: "0.75rem", cursor: "pointer",
                          "&:hover": { bgcolor: alpha("#FF6B35", 0.1), color: "#FF6B35", borderColor: alpha("#FF6B35", 0.3) },
                          transition: "all 0.2s",
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              </Reveal>
            </Grid>

            {/* Top authors */}
            <Grid item xs={12} md={6}>
              <Reveal delay={80}>
                <Box sx={{
                  p: 3, borderRadius: 3, height: "100%",
                  bgcolor: alpha("#fff", 0.025), border: `1px solid ${alpha("#fff", 0.07)}`,
                }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2.5 }}>
                    <CampaignIcon sx={{ color: "#00D4FF", fontSize: 18 }} />
                    <Typography variant="body2" sx={{ fontWeight: 800 }}>Top Contributors</Typography>
                  </Box>
                  <Stack spacing={2}>
                    {[
                      { name: "Aryan Diclev", role: "Founder & CEO", avatar: "A", color: "#FF6B35", posts: 24, icon: <BoltIcon sx={{ fontSize: 14 }} /> },
                      { name: "Meera Kapoor", role: "Head of SEO", avatar: "M", color: "#00D4FF", posts: 18, icon: <SearchIcon sx={{ fontSize: 14 }} /> },
                      { name: "Rajan Nair", role: "Paid Media Director", avatar: "R", color: "#A855F7", posts: 15, icon: <CampaignIcon sx={{ fontSize: 14 }} /> },
                    ].map((author, i) => (
                      <Box key={i} sx={{
                        display: "flex", alignItems: "center", gap: 1.5, p: 1.5, borderRadius: 2,
                        "&:hover": { bgcolor: alpha(author.color, 0.06) }, transition: "background 0.2s", cursor: "pointer",
                      }}>
                        <Avatar sx={{ width: 38, height: 38, bgcolor: alpha(author.color, 0.15), color: author.color, fontWeight: 800, border: `1.5px solid ${alpha(author.color, 0.3)}` }}>
                          {author.avatar}
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" sx={{ fontWeight: 700, fontSize: "0.85rem" }}>{author.name}</Typography>
                          <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.72rem" }}>{author.role}</Typography>
                        </Box>
                        <Chip label={`${author.posts} posts`} size="small" sx={{
                          bgcolor: alpha(author.color, 0.1), color: author.color, fontSize: "0.65rem",
                          border: `1px solid ${alpha(author.color, 0.22)}`, height: 20, fontWeight: 700,
                        }} />
                      </Box>
                    ))}
                  </Stack>
                </Box>
              </Reveal>
            </Grid>
          </Grid>

          {/* ══ LOAD MORE ══ */}
          <Reveal delay={120}>
            <Box sx={{ textAlign: "center", mt: 7 }}>
              <Button variant="outlined" size="large" endIcon={<EastIcon />} sx={{
                borderColor: alpha("#fff", 0.15), color: "text.secondary", px: 5, py: 1.6,
                "&:hover": { borderColor: alpha("#FF6B35", 0.5), color: "#FF6B35", bgcolor: alpha("#FF6B35", 0.06) },
                transition: "all 0.25s",
              }}>
                Load More Articles
              </Button>
              <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mt: 1.5, fontSize: "0.75rem" }}>
                Showing {filtered.length} of 48 articles
              </Typography>
            </Box>
          </Reveal>
        </Container>
      </Box>
    </ThemeProvider>
  );
}