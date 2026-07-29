import { BarChart3, Code2, MousePointerClick, Search, Share2, type LucideIcon } from "lucide-react";
import svcMarketing from "@/assets/svc-marketing.jpg";
import svcSeo from "@/assets/svc-seo.jpg";
import svcPpc from "@/assets/svc-ppc.jpg";
import svcSocial from "@/assets/svc-social.jpg";
import svcWeb from "@/assets/svc-web.jpg";
import gal1 from "@/assets/gal-1.jpg";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";

export interface Service {
  slug: string;
  title: string;
  short: string;
  icon: LucideIcon;
  image: string;
  description: string;
  intro: string;
  points: string[];
  features: { title: string; body: string }[];
  benefits: string[];
  process: { step: string; title: string; body: string }[];
  industries: string[];
  faqs: { q: string; a: string }[];
  gallery: string[];
}

const sharedProcess = (a: string, b: string, c: string, d: string) => [
  { step: "01", title: "Discovery & audit", body: a },
  { step: "02", title: "Strategy & roadmap", body: b },
  { step: "03", title: "Build & launch", body: c },
  { step: "04", title: "Measure & scale", body: d },
];

const industries = [
  "E-commerce & retail",
  "SaaS & technology",
  "Healthcare",
  "Finance & fintech",
  "Real estate",
  "Education",
  "Travel & hospitality",
  "Professional services",
];

export const services: Service[] = [
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    short: "Digital Marketing",
    icon: BarChart3,
    image: svcMarketing,
    description:
      "Full-funnel growth programmes combining content, email, CRO and analytics into one accountable roadmap.",
    intro:
      "Our digital marketing practice connects every channel into a single, measurable growth engine. Instead of isolated campaigns, you get one roadmap where content, email, paid media, lifecycle and conversion optimisation all pull toward the same revenue target — reported in numbers your board understands.",
    points: ["Growth strategy", "Marketing automation", "Attribution & analytics"],
    features: [
      { title: "Full-funnel strategy", body: "Awareness through retention mapped to real buying behaviour, not vanity stages." },
      { title: "Marketing automation", body: "Lifecycle flows, lead scoring and CRM hygiene that keep pipeline moving without manual effort." },
      { title: "Conversion optimisation", body: "Continuous experimentation on landing pages, offers and messaging to lift revenue per visitor." },
      { title: "Clean attribution", body: "Server-side tracking and dashboards that show what actually drives revenue." },
    ],
    benefits: [
      "One accountable roadmap instead of disconnected campaigns",
      "Lower blended cost per acquisition quarter over quarter",
      "Board-ready reporting on pipeline and revenue",
      "Senior strategists on your account from day one",
    ],
    process: sharedProcess(
      "We audit channels, analytics, funnel data and competitor positioning to find the fastest levers.",
      "You get a prioritised 90-day roadmap with forecast impact, owners and budget allocation.",
      "Campaigns, automations and landing pages go live in weekly sprints with full documentation.",
      "Weekly reporting, experimentation and budget reallocation compound results month after month.",
    ),
    industries,
    faqs: [
      { q: "How quickly will we see results?", a: "Most clients see measurable movement within 30–60 days, with compounding gains from quarter two onward." },
      { q: "Do you work with our in-house team?", a: "Yes. We regularly operate as an embedded extension of internal marketing teams." },
      { q: "What is the minimum engagement?", a: "We recommend at least three months so strategy, build and optimisation cycles can complete." },
    ],
    gallery: [svcMarketing, gal1, work2, svcSeo, work1, svcPpc],
  },
  {
    slug: "seo",
    title: "Search Engine Optimization (SEO)",
    short: "SEO",
    icon: Search,
    image: svcSeo,
    description:
      "Technical SEO, topical authority and digital PR that compounds organic revenue quarter after quarter.",
    intro:
      "SEO is the highest-margin channel when it is done with engineering discipline. We fix the technical foundation, build topical authority around the terms that convert, and earn authoritative links — turning organic search into a durable, compounding revenue line rather than a traffic vanity metric.",
    points: ["Technical audits", "Content architecture", "Authority building"],
    features: [
      { title: "Technical foundation", body: "Crawlability, indexation, Core Web Vitals and structured data resolved at the code level." },
      { title: "Topical authority", body: "Content clusters engineered around commercial intent, not just search volume." },
      { title: "Digital PR & links", body: "Editorially earned coverage from publications your buyers actually read." },
      { title: "Local & international", body: "Multi-region hreflang, local entity work and market-specific keyword sets." },
    ],
    benefits: [
      "Compounding organic traffic that lowers paid dependency",
      "Higher-quality leads from commercial-intent keywords",
      "Faster, healthier site infrastructure",
      "Transparent rank, traffic and revenue reporting",
    ],
    process: sharedProcess(
      "A full technical, content and backlink audit benchmarked against your top three competitors.",
      "Keyword-to-page mapping, content calendar and a prioritised technical backlog.",
      "Fixes shipped with your developers (or ours), plus publishing and digital PR outreach.",
      "Monthly rank, traffic and conversion reviews feeding the next content and link sprint.",
    ),
    industries,
    faqs: [
      { q: "How long does SEO take?", a: "Technical wins can land in weeks; authority-driven ranking gains typically compound from months three to six." },
      { q: "Do you guarantee rankings?", a: "No credible agency can. We commit to a documented process and transparent reporting on traffic and revenue." },
      { q: "Can you work with our CMS?", a: "Yes — WordPress, Shopify, Webflow, headless and custom stacks are all in scope." },
    ],
    gallery: [svcSeo, work2, gal1, svcMarketing, work3, svcWeb],
  },
  {
    slug: "google-ads-ppc",
    title: "Google Ads (PPC)",
    short: "Google Ads (PPC)",
    icon: MousePointerClick,
    image: svcPpc,
    description:
      "Profit-driven paid search and shopping campaigns managed against ROAS targets, not vanity impressions.",
    intro:
      "Paid search should be judged on profit, not clicks. We structure accounts around margin, feed the algorithms clean conversion data, and pair every campaign with landing pages built to convert — so budget scales only where it earns.",
    points: ["Search & Shopping", "Landing page CRO", "Bid & budget science"],
    features: [
      { title: "Profit-based structure", body: "Campaigns segmented by margin and intent so budget follows contribution, not clicks." },
      { title: "Shopping & feed work", body: "Feed optimisation and merchant hygiene that unlock cheaper, higher-quality traffic." },
      { title: "Landing page CRO", body: "Purpose-built pages and A/B tests that raise conversion rate before raising spend." },
      { title: "Clean conversion data", body: "Enhanced and server-side conversions so smart bidding optimises against real revenue." },
    ],
    benefits: [
      "Higher ROAS at the same or lower spend",
      "Wasted spend eliminated within the first month",
      "Clear visibility into cost per qualified lead",
      "Scalable structure ready for new markets",
    ],
    process: sharedProcess(
      "Account, conversion-tracking and competitor audit with a wasted-spend breakdown.",
      "Target ROAS modelling, account restructure plan and creative/landing page brief.",
      "New campaigns, ad copy, feeds and landing pages launched with rigorous tracking.",
      "Weekly bid, budget and creative iteration against your profitability targets.",
    ),
    industries,
    faqs: [
      { q: "What ad spend do you work with?", a: "We typically manage accounts from $5k to $500k+ per month across search, shopping and performance max." },
      { q: "Do you build the landing pages?", a: "Yes — our design and engineering team ships conversion-focused pages in-house." },
      { q: "Who owns the ad account?", a: "You do, always. We work inside your account and you retain full ownership of data and history." },
    ],
    gallery: [svcPpc, work1, svcMarketing, gal1, work3, svcSeo],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    short: "Social Media Marketing",
    icon: Share2,
    image: svcSocial,
    description:
      "Brand-building creative and paid social systems that turn attention into pipeline across every platform.",
    intro:
      "Social works when creative volume meets disciplined measurement. We run an always-on creative engine — concepts, production, iteration — plugged into paid social systems designed to move people from first impression to booked revenue.",
    points: ["Creative production", "Paid social", "Community strategy"],
    features: [
      { title: "Creative engine", body: "A steady pipeline of hooks, statics and short-form video tested weekly." },
      { title: "Paid social systems", body: "Meta, LinkedIn, TikTok and YouTube structures built for stable CPA at scale." },
      { title: "Organic & community", body: "Editorial calendars and community management that keep the brand credible between campaigns." },
      { title: "Creative analytics", body: "Ad-level reporting that tells you which hook, format and message earned the revenue." },
    ],
    benefits: [
      "More qualified pipeline from paid social",
      "A reusable library of proven creative concepts",
      "Consistent brand presence across every platform",
      "Faster learning cycles from structured testing",
    ],
    process: sharedProcess(
      "Audit of channels, creative history, audiences and competitor positioning.",
      "Channel mix, messaging territories and a testing roadmap with clear KPIs.",
      "Creative production and campaign launch with structured naming and tracking.",
      "Weekly creative iteration and budget shifts toward the winning concepts.",
    ),
    industries,
    faqs: [
      { q: "Do you produce the creative?", a: "Yes — strategy, copy, design and short-form video editing are all handled in-house." },
      { q: "Which platforms do you cover?", a: "Meta, Instagram, LinkedIn, TikTok, YouTube, X and Pinterest depending on where your buyers are." },
      { q: "Can you manage community too?", a: "Yes, community management and inbox response can be included in the retainer." },
    ],
    gallery: [svcSocial, gal1, work3, svcMarketing, work1, svcWeb],
  },
  {
    slug: "web-design-development",
    title: "Website Design & Development",
    short: "Web Design & Development",
    icon: Code2,
    image: svcWeb,
    description:
      "Fast, accessible, conversion-focused websites and web apps engineered on modern frameworks.",
    intro:
      "Your website is the highest-leverage asset in the funnel. We design and engineer fast, accessible, conversion-focused sites and web apps on modern frameworks — built to rank, built to convert, and built so your team can actually maintain them.",
    points: ["UI/UX design", "Headless builds", "Core Web Vitals"],
    features: [
      { title: "UX & UI design", body: "Research-led design systems that look premium and guide visitors to action." },
      { title: "Modern engineering", body: "React, headless CMS and edge rendering for speed and long-term maintainability." },
      { title: "Performance & accessibility", body: "Core Web Vitals budgets and WCAG-aligned markup baked into delivery." },
      { title: "Conversion architecture", body: "Page structures, forms and offers designed around measured buying behaviour." },
    ],
    benefits: [
      "Faster load times and better Core Web Vitals",
      "Higher conversion rate from the same traffic",
      "A design system your team can extend",
      "SEO-ready structure from launch day",
    ],
    process: sharedProcess(
      "Stakeholder interviews, analytics review and a content and technical inventory.",
      "Sitemap, wireframes, design system and a technical architecture document.",
      "Design, build, QA and accessibility testing followed by a monitored launch.",
      "Post-launch CRO, performance monitoring and iterative improvements.",
    ),
    industries,
    faqs: [
      { q: "How long does a website take?", a: "Most marketing sites ship in six to ten weeks; larger platforms are scoped in phases." },
      { q: "Do you migrate existing content?", a: "Yes, including redirect mapping so hard-earned SEO equity is preserved." },
      { q: "Can we edit the site ourselves?", a: "Absolutely — we ship with a friendly CMS and hand over documentation and training." },
    ],
    gallery: [svcWeb, work1, work2, work3, gal1, svcSeo],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
