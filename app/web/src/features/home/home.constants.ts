import { Download, LayoutTemplate, SlidersHorizontal } from "lucide-react";
import type {
  BrandField,
  ExploreTemplate,
  HeroOutput,
  HowItWorksStep,
  UseCase,
} from "./home.types";

/*
Explore Section
*/
const EXPLORE_TEMPLATES: ExploreTemplate[] = [
  {
    id: "flash-sale-banner",
    name: "Flash Sale Banner",
    tag: "Sale",
    color: "#F87171",
    platform: "Instagram",
  },
  {
    id: "job-posting-banner",
    name: "Job Posting Banner",
    tag: "Hiring",
    color: "#FB923C",
    platform: "LinkedIn",
  },
  {
    id: "quote-card-banner",
    name: "Quote Card Banner",
    tag: "Quote",
    color: "#34D399",
    platform: "Twitter",
  },
  {
    id: "new-arrival-banner",
    name: "New Arrival Banner",
    tag: "Product",
    color: "#FB923C",
    platform: "Instagram",
  },
  {
    id: "webinar-pro-banner",
    name: "Webinar Pro Banner",
    tag: "Webinar",
    color: "#A78BFA",
    platform: "LinkedIn",
  },
  {
    id: "infographic-banner",
    name: "Infographic Banner",
    tag: "Data",
    color: "#60A5FA",
    platform: "Twitter",
  },
  {
    id: "testimonial-banner",
    name: "Testimonial Banner",
    tag: "Review",
    color: "#22D3EE",
    platform: "Instagram",
  },
  {
    id: "the-summit-banner",
    name: "The Summit Banner",
    tag: "Event",
    color: "#60A5FA",
    platform: "LinkedIn",
  },
  {
    id: "concert-series-banner",
    name: "Concert Series Banner",
    tag: "Music",
    color: "#818CF8",
    platform: "Instagram",
  },
  {
    id: "call-to-action-banner",
    name: "Call to Action Banner",
    tag: "CTA",
    color: "#2DD4BF",
    platform: "Email",
  },
  {
    id: "editorial-og-banner",
    name: "Editorial OG Banner",
    tag: "Editorial",
    color: "#FB923C",
    platform: "Twitter",
  },
  {
    id: "live-event-banner",
    name: "Live Event Banner",
    tag: "Live",
    color: "#F87171",
    platform: "Instagram",
  },
  {
    id: "product-showcase-banner",
    name: "Product Showcase Banner",
    tag: "Product",
    color: "#FBBF24",
    platform: "Instagram",
  },
  {
    id: "listicle-banner",
    name: "Listicle Banner",
    tag: "Listicle",
    color: "#F472B6",
    platform: "Twitter",
  },
  {
    id: "workshop-banner",
    name: "Workshop Banner",
    tag: "Workshop",
    color: "#A78BFA",
    platform: "Email",
  },
  {
    id: "editorial-og-banner",
    name: "Editorial OG Banner",
    tag: "Editorial",
    color: "#FB923C",
    platform: "LinkedIn",
  },
];

/*
Hero Section
*/
const BG_CARDS = [
  { color: "#FB923C", platform: "Instagram", title: "Product Launch Card" },
  { color: "#60A5FA", platform: "LinkedIn", title: "Hiring Announcement" },
  { color: "#4ADE80", platform: "Twitter", title: "Quote of the Day" },
  { color: "#A78BFA", platform: "Instagram", title: "Flash Sale Banner" },
  { color: "#F87171", platform: "LinkedIn", title: "Webinar Invite" },
  { color: "#FBBF24", platform: "Twitter", title: "Blog Post Card" },
  { color: "#22D3EE", platform: "Instagram", title: "Testimonial Card" },
  { color: "#F472B6", platform: "LinkedIn", title: "Event Announcement" },
  { color: "#34D399", platform: "Instagram", title: "New Product Drop" },
  { color: "#818CF8", platform: "Instagram", title: "50% Off Promo" },
  { color: "#FB923C", platform: "Email", title: "Newsletter Header" },
  { color: "#2DD4BF", platform: "LinkedIn", title: "Job Posting" },
  { color: "#A78BFA", platform: "Twitter", title: "Social Media Banner" },
  { color: "#4ADE80", platform: "Instagram", title: "Travel Company" },
  { color: "#60A5FA", platform: "Instagram", title: "Design Trends Post" },
  { color: "#F87171", platform: "LinkedIn", title: "Promote to Enlist" },
  { color: "#FB923C", platform: "Twitter", title: "Welcome Post" },
  { color: "#22D3EE", platform: "Instagram", title: "Free to Post Tool" },
  { color: "#34D399", platform: "LinkedIn", title: "Social Media Gen." },
  { color: "#FBBF24", platform: "Instagram", title: "Banner Lotto Up" },
  { color: "#F472B6", platform: "Twitter", title: "Liberate Content" },
];

const GRID_SLOTS = 29;

/*
Hero Split
*/
const HERO_SPLIT_SOURCE = "flash-sale-banner";

const HERO_OUTPUTS: HeroOutput[] = [
  { platform: "Instagram", aspect: "square", className: "" },
  { platform: "Story", aspect: "square", className: "aspect-[9/16]" },
  { platform: "X / LinkedIn", aspect: "video", className: "" },
];

const HERO_MOBILE_OUTPUTS = HERO_OUTPUTS.slice(0, 2);

const HERO_BRAND_FIELDS: BrandField[] = [
  { label: "Brand", kind: "brand", text: "Acme Co." },
  { label: "Text", kind: "text", text: "Summer Sale - 40% Off" },
  {
    label: "Colors",
    kind: "colors",
    colors: ["bg-primary", "bg-secondary", "bg-foreground"],
  },
];

const LOOP = 6;

const TIMELINE = {
  step1: { opacity: [1, 1, 0, 0, 1], times: [0, 0.5, 0.56, 0.96, 1] },
  step2: { opacity: [0, 0, 1, 1, 0], times: [0, 0.56, 0.62, 0.94, 0.99] },
  field: (i: number) => ({
    opacity: [0, 0, 1, 1, 0],
    y: [4, 4, 0, 0, 0],
    times: [0, 0.08 + i * 0.12, 0.16 + i * 0.12, 0.5, 0.56],
  }),
  output: (i: number) => ({
    scale: [0.6, 0.6, 1],
    times: [0, 0.6 + i * 0.05, 0.7 + i * 0.05],
  }),
};

/*
Use Cases Section
*/
const USE_CASES: UseCase[] = [
  {
    title: "Flash Sales",
    blurb: "Spin up scroll-stopping promo posts the moment a deal goes live.",
    template: "flash-sale-banner",
    tag: "Sale",
    color: "#F87171",
    platform: "Instagram",
  },
  {
    title: "Hiring Posts",
    blurb: "Announce every open role with on-brand cards, no designer needed.",
    template: "job-posting-banner",
    tag: "Hiring",
    color: "#FB923C",
    platform: "LinkedIn",
  },
  {
    title: "Quote Cards",
    blurb: "Turn one-liners into shareable graphics in a couple of clicks.",
    template: "quote-card-banner",
    tag: "Quote",
    color: "#34D399",
    platform: "Twitter",
  },
  {
    title: "Product Drops",
    blurb: "Launch new arrivals with consistent, polished announcements.",
    template: "new-arrival-banner",
    tag: "Product",
    color: "#FBBF24",
    platform: "Instagram",
  },
  {
    title: "Webinars",
    blurb: "Promote sessions across channels from a single saved layout.",
    template: "webinar-pro-banner",
    tag: "Webinar",
    color: "#A78BFA",
    platform: "LinkedIn",
  },
  {
    title: "Events",
    blurb: "Fill seats with bold event banners ready for every channel.",
    template: "the-summit-banner",
    tag: "Event",
    color: "#60A5FA",
    platform: "LinkedIn",
  },
  {
    title: "Testimonials",
    blurb: "Turn happy customers into proof that sells.",
    template: "testimonial-banner",
    tag: "Review",
    color: "#22D3EE",
    platform: "Instagram",
  },
  {
    title: "Workshops",
    blurb: "Pack your next session with clear, on-brand invites.",
    template: "workshop-banner",
    tag: "Workshop",
    color: "#F472B6",
    platform: "Email",
  },
];

const SPANS = [
  "sm:col-span-2 sm:row-span-2",
  "",
  "",
  "",
  "",
  "sm:col-span-2",
  "",
  "",
];

/*
How It Works Section
*/
const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: "01",
    title: "Pick a template",
    blurb:
      "Browse the gallery and grab a design built for the platform you need.",
  },
  {
    step: "02",
    title: "Fill in your content",
    blurb:
      "Swap text, colors and images. The live preview updates as you type.",
  },
  {
    step: "03",
    title: "Export everywhere",
    blurb:
      "Download Instagram, X, LinkedIn and Open Graph sizes in a single click.",
  },
];

const ICONS = [LayoutTemplate, SlidersHorizontal, Download];

export {
  EXPLORE_TEMPLATES,
  BG_CARDS,
  GRID_SLOTS,
  HERO_SPLIT_SOURCE,
  HERO_OUTPUTS,
  HERO_MOBILE_OUTPUTS,
  HERO_BRAND_FIELDS,
  LOOP,
  TIMELINE,
  USE_CASES,
  SPANS,
  HOW_IT_WORKS_STEPS,
  ICONS,
};
