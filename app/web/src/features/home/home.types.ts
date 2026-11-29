/*
Shared Component - Template Thumbnail
*/
interface TemplateThumbProps {
  template: string;
  label: string;
  aspect?: "square" | "video";
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/*
Explore Section
*/
type Platform = "Instagram" | "LinkedIn" | "Twitter" | "Email";

interface ExploreTemplate {
  id: string;
  name: string;
  tag: string;
  color: string;
  platform: Platform;
}

interface PlatformCardProps {
  platform: Platform;
  label: string;
  tag: string;
  template: string;
  accent: string;
}

/*
Hero Section - Split
*/
type HeroOutputAspect = "square" | "video";

interface HeroOutput {
  platform: string;
  aspect: HeroOutputAspect;
  className: string;
}

type BrandFieldKind = "brand" | "text" | "colors";

interface BrandField {
  label: string;
  kind: BrandFieldKind;
  text?: string;
  colors?: string[];
}

interface StepBadgeProps {
  step: number;
  label: string;
  tone?: "light" | "primary";
  note?: string;
}

interface BrandFieldRowProps {
  field: BrandField;
}

interface OutputCardProps {
  output: HeroOutput;
  index: number;
}

/*
Use Cases Section
*/
interface UseCase {
  title: string;
  blurb: string;
  template: string;
  tag: string;
  color: string;
  platform: Platform;
}

/*
How It Works Section
*/
interface HowItWorksStep {
  step: string;
  title: string;
  blurb: string;
}

export type {
  TemplateThumbProps,
  Platform,
  ExploreTemplate,
  PlatformCardProps,
  HeroOutputAspect,
  HeroOutput,
  BrandFieldKind,
  BrandField,
  StepBadgeProps,
  BrandFieldRowProps,
  OutputCardProps,
  UseCase,
  HowItWorksStep,
};
