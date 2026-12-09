export type MotionPreset = "stagger-group" | "mask-reveal" | "stage-scrub" | "none";

export interface ProductThemeTokens {
  stageBg?: string | null;
  accent?: string | null;
  accentInk?: string | null;
}

export interface StoryMediaAsset {
  alt?: string | null;
  caption?: string | null;
  asset?: { url?: string | null } | null;
}

export interface ScrollNarrativeStep {
  num?: string;
  kicker?: string;
  title: string;
  description: string;
  previewTitle?: string;
  previewBody?: string;
  media?: StoryMediaAsset | null;
}

export interface ScrollNarrativeModuleData {
  _type: "scrollNarrativeModule";
  _key?: string;
  kicker?: string;
  heading: string;
  intro?: string;
  showSignalBus?: boolean;
  busStartLabel?: string;
  busEndLabel?: string;
  motionPreset?: MotionPreset;
  steps?: ScrollNarrativeStep[];
}

export interface FeatureComparisonStage {
  label: string;
  badge?: string;
  content: string;
  media?: StoryMediaAsset | null;
}

export interface FeatureComparisonModuleData {
  _type: "featureComparisonModule";
  _key?: string;
  kicker?: string;
  heading: string;
  intro?: string;
  motionPreset?: MotionPreset;
  stages?: FeatureComparisonStage[];
}

export interface WorkflowNode {
  name: string;
  tier?: string;
  detail?: string;
}

export interface WorkflowVisualizationModuleData {
  _type: "workflowVisualizationModule";
  _key?: string;
  kicker?: string;
  heading: string;
  description?: string;
  footnote?: string;
  motionPreset?: MotionPreset;
  nodes?: WorkflowNode[];
}

export interface EditorialMediaModuleData {
  _type: "editorialMediaModule";
  _key?: string;
  kicker?: string;
  heading: string;
  body: string;
  layoutVariant?: "split-right" | "split-left" | "full-width";
  media?: StoryMediaAsset | null;
  video?: { asset?: { url?: string | null } | null } | null;
  motionPreset?: MotionPreset;
}

export interface ProblemSolutionModuleData {
  _type: "problemSolutionModule";
  _key?: string;
  kicker?: string;
  heading: string;
  motionPreset?: MotionPreset;
  pairs?: Array<{ challenge: string; solution: string }>;
}

export type StoryModuleData =
  | ScrollNarrativeModuleData
  | FeatureComparisonModuleData
  | WorkflowVisualizationModuleData
  | EditorialMediaModuleData
  | ProblemSolutionModuleData
  | { _type: string; _key?: string; [key: string]: unknown };

/** Shared GROQ projection for CMS-driven storytelling modules & product theme */
export const STORY_MODULES_GROQ_PROJECTION = `
  productTheme{
    stageBg,
    accent,
    accentInk
  },
  storyModules[]{
    _type,
    _key,
    kicker,
    heading,
    intro,
    description,
    footnote,
    body,
    layoutVariant,
    motionPreset,
    showSignalBus,
    busStartLabel,
    busEndLabel,
    media{
      alt,
      caption,
      asset->{ url }
    },
    video{
      asset->{ url }
    },
    steps[]{
      num,
      kicker,
      title,
      description,
      previewTitle,
      previewBody,
      media{
        alt,
        asset->{ url }
      }
    },
    stages[]{
      label,
      badge,
      content,
      media{
        alt,
        asset->{ url }
      }
    },
    nodes[]{
      name,
      tier,
      detail
    },
    pairs[]{
      challenge,
      solution
    }
  }
`;

const HEX_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function sanitizeHex(value: unknown, fallback: string): string {
  if (typeof value === "string" && HEX_RE.test(value.trim())) {
    return value.trim();
  }
  return fallback;
}
