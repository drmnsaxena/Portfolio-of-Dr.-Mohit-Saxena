import type {
  Article,
  CareerEntry,
  CaseStudy,
  Framework,
  MediaItem,
  Metric,
  SpeakingTopic,
  Testimonial,
} from "./types";
import { verifiedOnly } from "./publication";

export const site = {
  name: "Dr. Mohit Saxena",
  credentials: "MBBS, MBA",
  brandTitle: "Director, Analytics & P&L",
  proposition: "Transforming R&D through strategy, science, analytics, and responsible AI.",
  description:
    "Physician, analytics leader, and strategy professional helping global healthcare organizations turn complex evidence into confident decisions and future-ready capability.",
  email: "drmnsaxena@gmail.com",
  linkedin: "https://www.linkedin.com/in/drmnsaxena/",
  location: "Delhi NCR, India",
  domain: "https://drmohitsaxena.com",
};

const metricsData: Metric[] = [
  { id: "experience", status: "verified", value: "23+", label: "Years of experience", context: "Across medicine, consulting, analytics, and enterprise leadership" },
  { id: "clients", status: "verified", value: "30+", label: "Global clients", context: "Across consumer health, pharmaceuticals, and medical devices" },
  { id: "people", status: "verified", value: "~95", label: "People led", context: "A multidisciplinary research and process-excellence organization" },
];

const careerData: CareerEntry[] = [
  {
    id: "wns",
    status: "verified",
    organization: "WNS, part of Capgemini",
    role: "Director Analytics",
    period: "February 2025 — Present",
    summary: "Leading analytics, R&D research operations, process excellence, and future-ready capability for a global consumer-health organization.",
    highlights: ["Multidisciplinary portfolio leadership", "AI-augmented workflows with human validation", "Talent, governance, and scalable operating models"],
  },
  {
    id: "iqvia",
    status: "verified",
    organization: "IQVIA",
    role: "Engagement Manager",
    period: "March 2021 — November 2024",
    summary: "Led consulting engagements across pharmaceuticals and medical devices in India, the Middle East, Africa, Europe, and the United States.",
    highlights: ["Client problem solving and business development", "Primary research and knowledge assets", "Team recruitment, mentoring, and delivery leadership"],
  },
  {
    id: "frost",
    status: "verified",
    organization: "Frost & Sullivan",
    role: "Principal Consultant, Healthcare & Life Sciences",
    period: "July 2018 — January 2021",
    summary: "Advised healthcare and life-sciences organizations through market intelligence, growth strategy, and domain-led research.",
    highlights: ["Healthcare consulting", "Market and opportunity assessment", "Public-sector knowledge partnerships"],
  },
  {
    id: "zs",
    status: "verified",
    organization: "ZS Associates",
    role: "Consultant to Manager, Business Research",
    period: "July 2010 — June 2018",
    summary: "Built and led research capabilities spanning epidemiology, forecasting, competitive intelligence, and knowledge management.",
    highlights: ["Offering development", "Resource and portfolio leadership", "Pharmaceutical intelligence and analytics"],
  },
  {
    id: "clinical",
    status: "verified",
    organization: "Clinical practice in India and the United Kingdom",
    role: "Physician",
    period: "Early career",
    summary: "Developed the clinical grounding and patient-centered perspective that continue to shape strategic problem solving.",
    highlights: ["Patient care", "Clinical communication", "Evidence-based decision making"],
  },
];

const caseStudyData: CaseStudy[] = [
  {
    id: "research-operations",
    status: "verified",
    eyebrow: "R&D research operations",
    title: "Connecting evidence, expertise, and enterprise decisions",
    challenge: "A complex research portfolio needed to serve scientific, marketing, sustainability, quality, supply-chain, and insight stakeholders without fragmenting standards or accountability.",
    approach: "Built a multidisciplinary operating model around clear ownership, regular governance, reusable knowledge, and close stakeholder partnership.",
    impact: "Created a more dependable path from specialist research to decision-ready insight while strengthening trust across functions.",
    tags: ["Operating model", "Evidence", "Cross-functional leadership"],
  },
  {
    id: "future-ready-teams",
    status: "verified",
    eyebrow: "Team transformation",
    title: "Moving teams higher up the insight-to-recommendation curve",
    challenge: "Research teams needed to expand from information gathering into stronger synthesis, recommendation, and solution development.",
    approach: "Combined structured upskilling, coaching, role clarity, quality standards, and opportunities for emerging leaders to own higher-value work.",
    impact: "Strengthened a culture of ownership and built a deeper pipeline of future-ready capability.",
    tags: ["People leadership", "Capability building", "Quality"],
  },
  {
    id: "responsible-ai",
    status: "verified",
    eyebrow: "Responsible AI adoption",
    title: "Augmenting scientific work without surrendering judgment",
    challenge: "Teams needed practical ways to use AI in research and evidence workflows while preserving scientific validation, governance, and accountability.",
    approach: "Focused adoption on repeatable workflows, reusable skills, domain copilots, and human validation rather than isolated experimentation.",
    impact: "Established a pragmatic direction for scaling AI-enabled work while keeping expert judgment at the center.",
    tags: ["AI governance", "Human validation", "Reusable capability"],
  },
  {
    id: "global-advisory",
    status: "verified",
    eyebrow: "Global healthcare advisory",
    title: "Turning unstructured questions into strategic clarity",
    challenge: "Healthcare leaders faced market, portfolio, evidence, and competitive questions across diverse geographies and regulatory contexts.",
    approach: "Blended clinical perspective, primary research, analytics, and structured consulting to frame the right question before recommending action.",
    impact: "Supported sustained client relationships across consumer health, pharmaceuticals, and medical devices in global markets.",
    tags: ["Strategy", "Analytics", "Healthcare"],
  },
];

const frameworkData: Framework[] = [
  { id: "evidence-insight", status: "verified", title: "Evidence to Insight", description: "A practical lens for converting dispersed information into decisions leaders can use.", stages: ["Frame", "Find", "Synthesize", "Recommend"] },
  { id: "human-ai", status: "verified", title: "Human-AI Augmentation", description: "A governance-first approach that assigns automation and judgment deliberately.", stages: ["Select", "Standardize", "Validate", "Scale"] },
  { id: "capability-scale", status: "verified", title: "Capability to Scale", description: "A people-centered model for turning expertise into repeatable enterprise capability.", stages: ["Codify", "Coach", "Govern", "Expand"] },
  { id: "future-framework", status: "draft", title: "Scientific Intelligence Operating Model", description: "Editorial placeholder pending review.", stages: [] },
];

const articleData: Article[] = [
  { id: "future-rd", status: "verified", topic: "Future of R&D", title: "From information access to decision intelligence", summary: "Why the next R&D advantage will come from better knowledge flow, not simply more information." },
  { id: "responsible-agentic", status: "verified", topic: "Responsible AI", title: "Agentic AI needs domain accountability", summary: "A point of view on designing useful autonomy around scientific standards and human responsibility." },
  { id: "teams-ai", status: "verified", topic: "Leadership", title: "AI adoption is a capability-building challenge", summary: "How leaders can move beyond tools toward reusable skills, governance, and confident teams." },
  { id: "unpublished", status: "draft", topic: "Editorial placeholder", title: "Unverified article", summary: "Not for publication." },
];

const speakingData: SpeakingTopic[] = [
  { id: "ai-rd", status: "verified", title: "Responsible AI in R&D", summary: "Building useful AI capability around evidence standards, domain expertise, and human validation.", audience: "Executive teams, R&D leaders, and innovation forums" },
  { id: "scientific-intelligence", status: "verified", title: "From scientific evidence to decision intelligence", summary: "Creating knowledge flows that help organizations move from research volume to strategic clarity.", audience: "Healthcare, medical affairs, and analytics audiences" },
  { id: "future-ready", status: "verified", title: "Building future-ready insight teams", summary: "Developing people from data gatherers into insight generators, recommenders, and solution builders.", audience: "Leadership offsites, universities, and capability academies" },
];

const mediaData: MediaItem[] = [
  { id: "ayurveda", status: "verified", year: "2019", title: "Understanding the Ayurvedic Services Market, including Services Tourism in India", type: "White paper", context: "Knowledge partnership with FICCI for the International Arogya Conference" },
  { id: "exports", status: "verified", year: "2019", title: "Opportunities in Pharmaceutical Exports", type: "White paper", context: "Knowledge partnership with PHARMEXCIL, Ministry of Commerce, India" },
  { id: "hospital-quality", status: "verified", year: "2009", title: "Customer perceptions of quality of services at a large hospital in New Delhi", type: "Management dissertation", context: "Institute of Management Technology, Ghaziabad" },
  { id: "osteoporosis", status: "verified", year: "2005", title: "Glucocorticosteroid-induced osteoporosis in elderly patients", type: "Clinical research", context: "Department of Age and Ageing, Dundee University and NHS Tayside" },
];

const testimonialData: Testimonial[] = [
  { id: "placeholder-one", status: "draft", quote: "Private editorial placeholder.", attribution: "Pending verification" },
];

export const metrics = verifiedOnly(metricsData);
export const career = verifiedOnly(careerData);
export const caseStudies = verifiedOnly(caseStudyData);
export const frameworks = verifiedOnly(frameworkData);
export const articles = verifiedOnly(articleData);
export const speakingTopics = verifiedOnly(speakingData);
export const mediaItems = verifiedOnly(mediaData);
export const testimonials = verifiedOnly(testimonialData);

export const expertise = [
  "R&D research operations",
  "Analytics and decision support",
  "Responsible AI adoption",
  "Consumer health",
  "Pharmaceuticals",
  "Medical devices",
  "Competitive intelligence",
  "Evidence generation",
  "Market modeling and forecasting",
  "Team and capability building",
  "Operating-model transformation",
  "Executive storytelling",
];

export const leadershipPrinciples = [
  {
    title: "Judgment before automation",
    text: "The value of AI is not in replacing scientific judgment, but in giving experts more time and better evidence with which to exercise it.",
  },
  {
    title: "Clarity before scale",
    text: "A capability should solve a real decision problem, earn trust in practice, and only then be standardized for wider adoption.",
  },
  {
    title: "People create the multiplier",
    text: "The strongest operating models develop ownership, make expertise reusable, and give emerging leaders room to grow.",
  },
];
