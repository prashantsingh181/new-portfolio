/**
 * Case studies (rendered at /work/[slug]) and smaller side projects.
 */

import type { Block } from "./blocks";
import { builderExample, jobPostingExample } from "./snippets";

export type Img = { src: string; width: number; height: number; alt: string };

export type Section =
  | { type: "text"; heading: string; body: string[] }
  | { type: "list"; heading: string; intro?: string; items: string[] }
  /** an inline diagram from components/diagrams */
  | { type: "diagram"; id: "google-jobs-flow" | "mfe-architecture" }
  /** long-form section with sub-headings, code samples, etc. */
  | { type: "rich"; heading: string; blocks: Block[] };

export type CaseStudy = {
  slug: string;
  title: string;
  org: string;
  year: string;
  role: string;
  summary: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  links?: { label: string; href: string }[];
  images?: Img[];
  sections: Section[];
};

const img = (name: string, width: number, height: number, alt: string): Img => ({
  src: `/projects/${name}`,
  width,
  height,
  alt,
});

export const caseStudies: CaseStudy[] = [
  {
    slug: "google-jobs-structured-data",
    title: "9x Google Jobs registrations with structured data",
    org: "Shine.com · HT Media",
    year: "2026",
    role: "Frontend engineer, working with the backend team",
    summary:
      "Google Jobs was Shine’s weakest acquisition channel. Completing the JobPosting structured data on job pages turned it into a stable, unpaid source of registrations.",
    stack: ["Next.js", "JSON-LD", "schema.org JobPosting", "Google Search Console"],
    metrics: [
      { value: "9x", label: "registrations from Google Jobs (~100 → ~900/day)" },
      { value: "~120K", label: "sessions/month from Google Jobs" },
      { value: "200K+", label: "job pages with valid JobPosting markup" },
    ],
    sections: [
      {
        type: "text",
        heading: "Context",
        body: [
          "Google Jobs shows job listings directly in search results, and job pages only qualify when they carry valid JobPosting structured data. For a job portal, it is one of the few acquisition channels that costs nothing per click.",
          "At Shine.com it was the lowest-contributing source of new job-seeker registrations, at roughly 100 a day.",
        ],
      },
      {
        type: "list",
        heading: "What I did",
        items: [
          "Audited the JobPosting JSON-LD on the job detail page against Google’s requirements and found which required and recommended fields were missing or malformed.",
          "Worked with the backend team to expose the missing data, then completed and corrected the markup on the frontend.",
          "Validated the output with Google’s Rich Results Test and tracked eligibility in Search Console’s Job postings report until invalid items reached zero.",
        ],
      },
      { type: "diagram", id: "google-jobs-flow" },
      {
        type: "list",
        heading: "Results",
        items: [
          "Registrations from Google Jobs grew about 9x, from ~100/day to ~900/day.",
          "The channel now brings ~120K sessions a month.",
          "200K+ job pages carry valid JobPosting markup, with no invalid items in Search Console.",
        ],
      },
      {
        type: "rich",
        heading: "How it works",
        blocks: [
          {
            type: "p",
            text: "The technical detail behind the steps above.",
          },
          { type: "h3", text: "1. Audit the markup against Google’s requirements" },
          {
            type: "p",
            text: "I compared [Google’s JobPosting documentation](https://developers.google.com/search/docs/appearance/structured-data/job-posting), field by field, with what our job detail page actually rendered. Google splits the properties into two groups:",
          },
          {
            type: "ul",
            items: [
              "**Required:** `title`, `description`, `datePosted`, `hiringOrganization` and `jobLocation`. Fully remote jobs can use `applicantLocationRequirements` instead of `jobLocation`.",
              "**Recommended:** `validThrough`, `employmentType`, `baseSalary`, `identifier`, `directApply`, `jobLocationType` and `applicantLocationRequirements`.",
            ],
          },
          {
            type: "p",
            text: "Our markup had gaps in both groups. Required fields decide whether a page is eligible at all; recommended fields make the listing richer, so it’s more likely to be clicked when it does show.",
          },
          { type: "h3", text: "2. Fix the data, not just the template" },
          {
            type: "p",
            text: "Patching the JSON-LD template only works if the page already has the data, and several fields weren’t reaching the job page at all. So the backend team exposed the missing data first, and then I completed the markup. The lesson: **structured data is a data problem first** and a frontend problem second.",
          },
          { type: "h3", text: "3. Build the markup from one typed function" },
          {
            type: "p",
            text: "A complete JobPosting looks roughly like this. The values are an illustrative example, not a real Shine listing:",
          },
          {
            type: "code",
            lang: "json",
            code: jobPostingExample,
            caption: "An example JobPosting with the required and most useful recommended fields.",
          },
          {
            type: "p",
            text: "Generating it from one typed function keeps 200K+ pages consistent and makes a missing field a type error rather than a production surprise. A simplified version of the approach:",
          },
          {
            type: "code",
            lang: "tsx",
            code: builderExample,
            caption: "Simplified for this page: one function builds the markup, and the page renders it server-side.",
          },
          {
            type: "p",
            text: "Three rules shaped it. The first two come straight from Google’s guidelines:",
          },
          {
            type: "ol",
            items: [
              "**Mirror what the page shows.** Salary and location in the markup should match the job posting itself.",
              "**Omit rather than guess.** `validThrough` is only needed when a job actually expires, and salary is only sent when it’s real data.",
              "**Render it on the server**, so the JSON-LD is in the initial HTML and Googlebot doesn’t depend on client-side JavaScript to see it.",
            ],
          },
          { type: "h3", text: "4. Validate, then watch Search Console" },
          {
            type: "p",
            text: "Before shipping, job pages went through Google’s Rich Results Test. After shipping, the real signal was Search Console’s **Job postings** report, which shows valid and invalid items across the whole site as Google recrawls it. I tracked it until invalid items reached zero.",
          },
          { type: "h3", text: "Handling expired jobs" },
          {
            type: "p",
            text: "Google expects expired listings to be handled: set `validThrough` to a past date, return a 404 or 410, or remove the markup. Leaving expired jobs marked up as open risks a manual action, which would undo everything above.",
          },
        ],
      },
      {
        type: "text",
        heading: "What’s next",
        body: [
          "New job pages still wait to be crawled before they can appear in Google Jobs. For job URLs, Google recommends its Indexing API over sitemaps, because it prompts Googlebot to crawl a page sooner and can also ask for an expired job to be removed. That’s what I’m exploring next.",
        ],
      },
    ],
  },
  {
    slug: "micro-frontend-core-web-vitals",
    title: "Faster candidate pages with a Next.js micro-frontend",
    org: "Shine.com · HT Media",
    year: "2026",
    role: "Frontend engineer",
    summary:
      "Moving key candidate pages from a legacy SSR app to a Next.js micro-frontend cut LCP by 40% and brought 99%+ of desktop URLs into Google’s “Good” Core Web Vitals range.",
    stack: ["Next.js (App Router)", "TypeScript", "Micro-frontends", "Core Web Vitals"],
    metrics: [
      { value: "−40%", label: "Largest Contentful Paint" },
      { value: "99%+", label: "desktop URLs rated “Good” (real-user data)" },
      { value: "~260K", label: "desktop URLs covered" },
    ],
    sections: [
      {
        type: "text",
        heading: "Context",
        body: [
          "Shine.com serves around 3M sessions a month, and much of that traffic arrives through search. Page speed affects both how candidates experience the site and how it ranks.",
          "Key candidate pages were served by an older SSR application that was slow to load and hard to evolve.",
        ],
      },
      {
        type: "list",
        heading: "What I did",
        items: [
          "Migrated key candidate pages to a Next.js micro-frontend, keeping URLs and SEO signals intact so already-indexed pages kept their rankings.",
          "Focused on what drives Largest Contentful Paint: what renders first on the server, what loads later, and how assets are delivered.",
          "Compared analytics events before and after each release so tracking stayed reliable through the migration.",
        ],
      },
      { type: "diagram", id: "mfe-architecture" },
      {
        type: "list",
        heading: "Results",
        items: [
          "LCP dropped by 40% on the migrated pages.",
          "99%+ of desktop URLs (~260K) are rated “Good” for Core Web Vitals in Google’s real-user (CrUX) data.",
        ],
      },
      {
        type: "text",
        heading: "What’s next",
        body: [
          "Mobile is the next target. A release focused on Interaction to Next Paint (INP) is in progress to bring the remaining mobile pages into the “Good” range.",
        ],
      },
    ],
  },
  {
    slug: "shopperce",
    title: "Shopperce — a multi-tenant e-commerce platform",
    org: "Blink Corps",
    year: "2024",
    role: "Frontend architecture owner",
    summary:
      "One frontend codebase that lets partners launch fully branded online stores — each with its own theme, routes and catalog — plus the admin dashboards to run them.",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "React Query", "Sentry"],
    metrics: [
      { value: "20+", label: "partner storefronts from one codebase" },
      { value: "1K+", label: "SKUs managed through the admin" },
    ],
    links: [
      { label: "shopperce.ai", href: "https://shopperce.ai/" },
      { label: "Partner store: shop.tupaki.com", href: "https://shop.tupaki.com/" },
      { label: "Partner store: shop.newstrack.com", href: "https://shop.newstrack.com/" },
    ],
    images: [
      img("shopperce-01.webp", 2880, 1638, "Shopperce storefront home page"),
      img("shopperce-02.webp", 2880, 1636, "Shopperce product listing"),
      img("shopperce-03.webp", 2880, 1638, "Shopperce product page"),
      img("shopperce-04.webp", 2880, 1636, "Shopperce admin dashboard"),
    ],
    sections: [
      {
        type: "text",
        heading: "The problem",
        body: [
          "Shopperce needed to let many partner brands run their own stores without maintaining a separate app for each. Every partner wanted its own look, routes and catalog, but the team could only afford one codebase.",
        ],
      },
      {
        type: "list",
        heading: "Architecture",
        items: [
          "A configuration system loads each partner’s settings from an API at runtime: theme, layout, routes and branding.",
          "Theme-specific routes and components are imported dynamically before the app initialises, so each partner only downloads what its store uses.",
          "A shared library of modular UI components adapts across themes, keeping behaviour consistent while the design varies.",
        ],
      },
      {
        type: "list",
        heading: "Admin and integrations",
        items: [
          "Admin dashboards for orders, products and categories, including variants and inventory.",
          "Google Analytics and Google Merchant Center integration across 1K+ SKUs for product visibility and tracking.",
          "Sentry for real-time error tracking across all partner sites.",
        ],
      },
    ],
  },
  {
    slug: "community",
    title: "Community — a social platform for groups and events",
    org: "Blink Corps",
    year: "2025",
    role: "Frontend owner",
    summary:
      "A Next.js platform where members connect through a live feed, publish news, create events and share media — built server-first so it scores 99 for Lighthouse performance.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React Query"],
    metrics: [
      { value: "99", label: "Lighthouse performance (mobile and desktop)" },
      { value: "SSR/ISR", label: "server-rendered, crawlable pages" },
    ],
    links: [{ label: "community.liftore.com", href: "https://community.liftore.com/" }],
    images: [
      img("community-01.webp", 2880, 1638, "Community home page"),
      img("community-02.webp", 2880, 1612, "Community feed"),
      img("community-03.webp", 2880, 1630, "Community events"),
      img("community-04.webp", 2880, 1636, "Community news"),
      img("community-05.webp", 2878, 1632, "Community gallery"),
    ],
    sections: [
      {
        type: "list",
        heading: "What it does",
        items: [
          "Member profiles and a social feed with posts, images, comments and reactions.",
          "News and events that admins and members publish to keep the community active.",
          "A gallery where members upload and browse shared media.",
        ],
      },
      {
        type: "list",
        heading: "How it’s built",
        items: [
          "Server-side rendering and incremental static regeneration keep pages fast and crawlable.",
          "React Query manages server state for the real-time feed and interactions.",
          "Tailwind CSS gives a consistent, responsive and accessible UI across devices.",
        ],
      },
      {
        type: "text",
        heading: "Result",
        body: [
          "The live site scores 99 for Lighthouse performance on both mobile and desktop (PageSpeed Insights, December 2026).",
        ],
      },
    ],
  },
  {
    slug: "buy-sell-medical",
    title: "Buy Sell Medical — a refurbished medical equipment marketplace",
    org: "Blink Corps",
    year: "2025",
    role: "Frontend lead",
    summary:
      "A Next.js marketplace connecting buyers and sellers of refurbished medical equipment and medicines, built for fast, SEO-friendly product discovery.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React Query"],
    metrics: [],
    links: [{ label: "buysellmedical.liftore.com", href: "https://buysellmedical.liftore.com/" }],
    images: [
      img("buysellmedical-01.webp", 2880, 1638, "Buy Sell Medical home page"),
      img("buysellmedical-02.webp", 2880, 1634, "Buy Sell Medical product listings"),
      img("buysellmedical-03.webp", 2880, 1640, "Buy Sell Medical product page"),
    ],
    sections: [
      {
        type: "list",
        heading: "What I built",
        items: [
          "Product listings for refurbished devices, medicines and accessories, with detailed specifications.",
          "Search and category filters for quick product discovery.",
          "Seller and admin dashboards, with React Query handling data fetching and caching.",
        ],
      },
      {
        type: "text",
        heading: "Performance and SEO",
        body: [
          "Catalog pages combine static generation, server-side rendering and incremental static regeneration, so they load quickly and stay indexable. Image optimisation, lazy loading and code splitting keep the experience fast on mobile.",
        ],
      },
    ],
  },
];

export type SideProject = {
  title: string;
  description: string;
  tags: string[];
  href: string;
  year: string;
  /** screenshot shown at the top of the card */
  image?: Img;
};

export const sideProjects: SideProject[] = [
  {
    title: "Build Board",
    description:
      "A community platform where developers share what they’re building, with GitHub sign-in, a Markdown editor for posts and a page to manage your own builds.",
    tags: ["Next.js", "MongoDB", "NextAuth.js", "Tailwind CSS"],
    href: "https://build-board-seven.vercel.app/",
    year: "2026",
    image: img("build-board-01.webp", 1600, 911, "Build Board home page with the article search and latest builds"),
  },
  {
    title: "Busly",
    description:
      "A bus booking app with a type-safe architecture of reusable components, context and utilities.",
    tags: ["React", "Vite", "TypeScript", "React Router"],
    href: "https://busly.netlify.app/",
    year: "2025",
    image: img("busly-01.webp", 1440, 819, "Busly bus search and booking screen"),
  },
  {
    title: "Forkify",
    description:
      "A recipe app to search, view, bookmark and add your own recipes, built in plain TypeScript with an MVC architecture and no framework.",
    tags: ["TypeScript", "Vite", "SCSS", "MVC"],
    href: "https://forkify181.netlify.app/",
    year: "2025",
    image: img("forkify-01.webp", 1367, 771, "Forkify recipe page showing ingredients, servings and a bookmarked recipe"),
  },
  {
    title: "Mapty",
    description:
      "Log running, cycling, weightlifting and yoga workouts by clicking on an interactive map. Workouts persist across sessions in localStorage.",
    tags: ["JavaScript", "Leaflet", "HTML", "CSS"],
    href: "https://prashantsingh181.github.io/mapty/",
    year: "2025",
    image: img("mapty-01.webp", 1372, 771, "Mapty workout list beside a map with running, yoga and cycling markers"),
  },
  {
    title: "SmartCart",
    description:
      "An e-commerce storefront with product categories, plus a cart, wishlist and theme that persist through custom Redux middleware.",
    tags: ["React", "Redux Toolkit", "Vite", "Tailwind CSS"],
    href: "https://smartcartshop.netlify.app/",
    year: "2024",
    image: img("smartcart-01.webp", 1440, 810, "SmartCart home page with the hero banner and shop navigation"),
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
