// ===== EDIT EVERYTHING HERE: contact, socials, prices, portfolio, stats, testimonials =====
export const site = {
  name: "THE SAAD WEB STUDIO",
  tagline: "Building Modern Websites That Grow Your Business.",
  description: "THE SAAD WEB STUDIO builds modern, responsive, SEO-friendly websites that help businesses grow online.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "", // e.g. "hello@yourdomain.com"
  whatsapp: "", // digits only with country code, e.g. "15551234567"
  location: "", // e.g. "Serving clients worldwide"
  socials: {
    instagram: "https://www.instagram.com/saadwebstudio7",
    // facebook: "", linkedin: "", github: "",
  } as Record<string, string>,
};

export const nav = ["Home", "Services", "Portfolio", "Pricing", "About", "Contact"];

export const services = [
  { icon: "Code2", title: "Website Development", text: "Modern, responsive and high-performance websites." },
  { icon: "Briefcase", title: "Business Website Design", text: "Professional websites that establish brand credibility." },
  { icon: "ShoppingCart", title: "E-Commerce Development", text: "Online stores with product management and shopping functionality." },
  { icon: "Rocket", title: "Landing Page Design", text: "High-converting landing pages for businesses and campaigns." },
  { icon: "User", title: "Portfolio Websites", text: "Personal and professional portfolio websites." },
  { icon: "RefreshCw", title: "Website Redesign", text: "Transform outdated websites into modern digital experiences." },
  { icon: "Wrench", title: "Website Maintenance", text: "Updates, bug fixes, improvements and technical support." },
  { icon: "Search", title: "SEO-Friendly Development", text: "Search-engine-friendly structure and performance optimization." },
];

export const packages = [
  { name: "Starter", for: "For individuals and small businesses.", price: "Starting at $XX", cta: "Get Started", popular: false,
    features: ["1–3 Pages", "Responsive Design", "Modern UI", "Contact Form", "Basic SEO Setup", "Social Media Integration", "Basic Speed Optimization"] },
  { name: "Professional", for: "For growing businesses.", price: "Starting at $XX", cta: "Choose Professional", popular: true,
    features: ["4–7 Pages", "Premium Custom Design", "Responsive Development", "Advanced Animations", "Contact Forms", "SEO-Friendly Structure", "Speed Optimization", "Social Media Integration", "WhatsApp Integration"] },
  { name: "Premium", for: "For established businesses and brands.", price: "Starting at $XX", cta: "Get Premium", popular: false,
    features: ["8–12 Pages", "Fully Custom Website", "Premium UI/UX", "Advanced Animations", "CMS Integration", "Advanced SEO Setup", "Performance Optimization", "Third-Party Integrations", "Priority Support"] },
];

// Placeholders only. Replace with real projects (image = file in /public, url = live link) when available.
export const portfolio = [
  { category: "Business Websites", title: "Project Title", text: "Placeholder — add your real project description.", tags: ["Next.js", "Tailwind"], url: "", image: "" },
  { category: "E-Commerce Websites", title: "Project Title", text: "Placeholder — add your real project description.", tags: ["React", "Stripe"], url: "", image: "" },
  { category: "Landing Pages", title: "Project Title", text: "Placeholder — add your real project description.", tags: ["Next.js", "Framer Motion"], url: "", image: "" },
  { category: "Personal Portfolios", title: "Project Title", text: "Placeholder — add your real project description.", tags: ["React", "TypeScript"], url: "", image: "" },
  { category: "Corporate Websites", title: "Project Title", text: "Placeholder — add your real project description.", tags: ["Next.js", "CMS"], url: "", image: "" },
];

// Only real numbers should be set. value === null shows a placeholder dash and no counter.
export const stats = [
  { label: "Projects Delivered", value: null as number | null, suffix: "+" },
  { label: "Happy Clients", value: null as number | null, suffix: "+" },
  { label: "Years of Experience", value: null as number | null, suffix: "" },
];

export const why = [
  { icon: "Sparkles", title: "Modern & Creative Designs" },
  { icon: "Smartphone", title: "Mobile-First Development" },
  { icon: "Zap", title: "Fast Loading Websites" },
  { icon: "Search", title: "SEO-Friendly Structure" },
  { icon: "MessageCircle", title: "Reliable Communication" },
  { icon: "HeartHandshake", title: "Customer-Focused Solutions" },
];

export const process = [
  { icon: "Compass", title: "Discovery", text: "Understanding the client's business and requirements." },
  { icon: "LayoutDashboard", title: "Planning", text: "Creating the website structure and design direction." },
  { icon: "Palette", title: "Design", text: "Developing the visual experience." },
  { icon: "Code2", title: "Development", text: "Building the responsive website." },
  { icon: "ShieldCheck", title: "Testing", text: "Checking functionality, responsiveness and performance." },
  { icon: "Rocket", title: "Launch", text: "Deploying the completed website." },
];

// PLACEHOLDERS — clearly labelled on the site. Replace with real feedback.
export const testimonials = [
  { name: "Customer Name", company: "Company Name", text: "Placeholder testimonial. Replace with genuine client feedback once available.", rating: 5 },
  { name: "Customer Name", company: "Company Name", text: "Placeholder testimonial. Replace with genuine client feedback once available.", rating: 5 },
  { name: "Customer Name", company: "Company Name", text: "Placeholder testimonial. Replace with genuine client feedback once available.", rating: 5 },
];

export const budgets = ["Under $500", "$500 – $1,000", "$1,000 – $3,000", "$3,000+", "Not sure yet"];
