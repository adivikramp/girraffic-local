/*
Template Editor
*/
import type { Format, GalleryTemplate } from "./templates.types";

const FORMATS: Format[] = [
  {
    id: "landscape",
    label: "Landscape",
    sub: "OG / Twitter / LinkedIn",
    width: 1200,
    height: 630,
  },
  {
    id: "square",
    label: "Square",
    sub: "Instagram",
    width: 1080,
    height: 1080,
  },
  {
    id: "story",
    label: "Story",
    sub: "Stories / TikTok",
    width: 1080,
    height: 1920,
  },
];

/*
Template Gallery
*/
const GALLERY_TEMPLATES: GalleryTemplate[] = [
  {
    id: "editorial-og-banner",
    name: "Editorial OG Banner",
    description: "Blog post · article · thought leadership",
    tag: "Editorial",
  },
  {
    id: "flash-sale-banner",
    name: "Flash Sale Banner",
    description: "Promotions · discounts · limited offers",
    tag: "Sale",
  },
  {
    id: "job-posting-banner",
    name: "Job Posting Banner",
    description: "Hiring · recruitment · open roles",
    tag: "Hiring",
  },
  {
    id: "the-summit-banner",
    name: "The Summit Banner",
    description: "Events · conferences · summits",
    tag: "Event",
  },
  {
    id: "webinar-pro-banner",
    name: "Webinar Pro Banner",
    description: "Live webinars · online sessions",
    tag: "Webinar",
  },
  {
    id: "call-to-action-banner",
    name: "Call to Action Banner",
    description: "Sign-ups · conversions · landing CTAs",
    tag: "CTA",
  },
  {
    id: "concert-series-banner",
    name: "Concert Series Banner",
    description: "Concerts · live music · tours",
    tag: "Music",
  },
  {
    id: "infographic-banner",
    name: "Infographic Banner",
    description: "Stats · data · key metrics",
    tag: "Data",
  },
  {
    id: "listicle-banner",
    name: "Listicle Banner",
    description: "Lists · tips · rankings",
    tag: "Listicle",
  },
  {
    id: "live-event-banner",
    name: "Live Event Banner",
    description: "Live streams · countdowns · broadcasts",
    tag: "Live",
  },
  {
    id: "new-arrival-banner",
    name: "New Arrival Banner",
    description: "Product launches · drops · releases",
    tag: "Product",
  },
  {
    id: "product-showcase-banner",
    name: "Product Showcase Banner",
    description: "Products · features · pre-orders",
    tag: "Product",
  },
  {
    id: "quote-card-banner",
    name: "Quote Card Banner",
    description: "Quotes · sayings · highlights",
    tag: "Quote",
  },
  {
    id: "testimonial-banner",
    name: "Testimonial Banner",
    description: "Reviews · social proof · client words",
    tag: "Review",
  },
  {
    id: "workshop-banner",
    name: "Workshop Banner",
    description: "Workshops · classes · training",
    tag: "Workshop",
  },
];

/*
Format Utils
*/
const MAX_PREVIEW_WIDTH = 864;
const MAX_PREVIEW_HEIGHT = 600;

/*
Template Store
*/
const DEFAULT_FORMAT_ID = "landscape";

export {
  FORMATS,
  GALLERY_TEMPLATES,
  MAX_PREVIEW_WIDTH,
  MAX_PREVIEW_HEIGHT,
  DEFAULT_FORMAT_ID,
};
