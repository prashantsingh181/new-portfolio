/**
 * Single source of truth for personal details, experience and skills.
 * Keep this in sync with public/resume.pdf.
 */

export const SITE_URL = "https://prashant-singh-portfolio.vercel.app";

export const person = {
  name: "Prashant Singh",
  title: "Senior Frontend Engineer",
  email: "prashant.singh181@gmail.com",
  location: "Delhi NCR, India",
  github: "https://github.com/prashantsingh181",
  linkedin: "https://www.linkedin.com/in/prashantsingh181/",
  resume: "/resume.pdf",
  /** WhatsApp number in international format, digits only (for wa.me links). */
  whatsapp: "919990608554",
  tagline:
    "I build high-traffic, SEO-critical web products with React, Next.js and TypeScript — with a focus on web performance, technical SEO and reusable frontend architecture.",
  description:
    "Senior Frontend Engineer with 4.5+ years building high-traffic, SEO-critical web products in React, Next.js and TypeScript. Currently at Shine.com.",
};

export type Stat = { value: string; label: string };

/**
 * Headline numbers under the hero. Kept broad so any visitor gets them at a
 * glance; specific results (9x, −40% LCP, 99 Lighthouse) live in the case studies.
 */
export const impact: Stat[] = [
  { value: "4.5+", label: "Years building for the web" },
  { value: "10+", label: "Products and projects shipped" },
  { value: "~3M", label: "Monthly visits I build for" },
  { value: "4", label: "Companies, from startups to enterprise" },
];

export type Experience = {
  id: string;
  /** short label for the career timeline, e.g. "2025 — Now" */
  period: string;
  company: string;
  role: string;
  timeframe: string;
  location: string;
  achievements: string[];
};

export const experiences: Experience[] = [
  {
    id: "ht-media",
    period: "2025 — Now",
    company: "HT Media (Shine.com)",
    role: "Senior Software Developer",
    timeframe: "Nov 2025 — Present",
    location: "Gurugram",
    achievements: [
      "Grew organic Google Jobs registrations 9x (~100/day to ~900/day) by completing JobPosting structured data (JSON-LD) with the backend team. The channel now drives ~120K sessions/month across 200K+ valid job pages.",
      "Migrated key candidate pages from a legacy SSR app to a Next.js micro-frontend architecture, cutting LCP by 40% and bringing 99%+ of desktop URLs (~260K) to “Good” Core Web Vitals in Google’s real-user data.",
      "Led a UI revamp of the job portal, including accessibility improvements and a reusable job search results page that now also powers other listing pages, raising session duration 28% and cutting bounce rate 18%.",
      "Added NestJS BFF endpoints between the Next.js frontends and Django REST services, and handled backend changes in Django and Python services so features shipped without waiting on the backend team.",
    ],
  },
  {
    id: "blink-corps",
    period: "2024 — 25",
    company: "Blink Corps",
    role: "Software Engineer",
    timeframe: "Jul 2024 — Nov 2025",
    location: "Noida",
    achievements: [
      "Owned frontend architecture for 3 enterprise apps in React, Next.js and TypeScript, including Shopperce, a multi-tenant e-commerce platform built with React and Vite, and mentored 2 junior developers through code reviews.",
      "Designed dynamic theming and routing that runs 20+ partner storefronts from a single codebase.",
      "Shipped Shopperce admin dashboards for orders, products and categories, integrating Google Analytics and Google Merchant Center across 1K+ SKUs.",
      "Developed a Next.js community platform with SSR/ISR. It scores 99 for Lighthouse performance on mobile and desktop.",
    ],
  },
  {
    id: "pod-it",
    period: "2023 — 24",
    company: "POD IT Services",
    role: "Software Developer",
    timeframe: "Oct 2023 — Jun 2024",
    location: "Noida",
    achievements: [
      "Delivered the frontends for 3 client websites in React, Svelte and JavaScript, from design handoff to deployment.",
    ],
  },
  {
    id: "globallogic",
    period: "2022 — 23",
    company: "GlobalLogic",
    role: "Software Engineer",
    timeframe: "Mar 2022 — Jul 2023",
    location: "Gurugram",
    achievements: [
      "Standardised a high-traffic client portal’s shared component library with 10+ reusable React components.",
      "Automated merchant data extraction with HTML/JavaScript extractors and validated 2M+ records with SQL.",
      "Ran onboarding on internal tooling and frontend workflows for 11 new hires.",
    ],
  },
];

export const quickFacts: { label: string; value: string }[] = [
  { label: "Based in", value: "Delhi NCR, India" },
  { label: "Experience", value: "4.5+ years" },
  { label: "Currently", value: "Shine.com (HT Media)" },
  { label: "Focus", value: "Performance · SEO · Frontend architecture" },
  { label: "Learning", value: "Python & Django REST" },
];

export const education = {
  degree: "B.Tech, Computer Science and Engineering",
  institution: "SRM Institute of Science and Technology",
  timeframe: "2016 — 2020",
};

export const skillGroups: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "HTML", "CSS"] },
  {
    label: "Frontend",
    items: ["React", "Next.js (App Router, SSR/ISR)", "Redux", "TanStack Query", "Tailwind CSS"],
  },
  { label: "Backend", items: ["Node.js", "NestJS (BFF)", "Django REST Framework"] },
  {
    label: "Web platform",
    items: ["Core Web Vitals", "Technical SEO", "Structured data (JSON-LD)", "Accessibility", "Micro-frontends"],
  },
  { label: "Testing & tooling", items: ["Jest", "Vitest", "React Testing Library", "Vite", "Git"] },
];

/** wa.me link that opens a chat with a friendly pre-filled first message. */
export const whatsappUrl = `https://wa.me/${person.whatsapp}?text=${encodeURIComponent(
  "Hi Prashant, I came across your portfolio and would like to connect.",
)}`;
