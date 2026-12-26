export interface StudioStat {
  value: string;
  label: string;
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  detail: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  timeline: string;
  startingAt: string;
  image: string;
}

export type ProjectCategory = 'Branding' | 'Websites' | 'Growth';

export interface CaseStudy {
  id: string;
  client: string;
  category: ProjectCategory;
  year: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  image: string;
  stack: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
  rating: number;
  avatar: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  location: string;
  bio: string;
  specialty: string[];
  avatar: string;
  email: string;
}

export interface NavLinkItem {
  label: string;
  to: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  duration: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const STUDIO_INFO = {
  name: 'Kora Studio',
  email: 'hello@korastudio.example',
  availability: 'Booking Q1 2027',
  responseTime: 'Under 24 hours',
  location: 'Distributed across London, Warsaw & Toronto',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const CLIENT_LOGOS = [
  'Meridian Pay',
  'Verda Studio',
  'Northbeam',
  'Solstice Health',
  'Kestrel Labs',
  'Harborly',
];

export const STATS: StudioStat[] = [
  {
    value: '45+',
    target: 45,
    suffix: '+',
    label: 'Projects Delivered',
    detail: 'Web apps, marketing sites & design systems',
  },
  {
    value: '98%',
    target: 98,
    suffix: '%',
    label: 'Client Satisfaction',
    detail: 'Measured across post-launch reviews',
  },
  {
    value: '2.1s',
    target: 2.1,
    decimals: 1,
    suffix: 's',
    label: 'Median Load Time',
    detail: 'Core Web Vitals verified before handoff',
  },
  {
    value: '5.0★',
    target: 5.0,
    decimals: 1,
    suffix: '★',
    label: 'Average Rating',
    detail: 'Across 32 verified client engagements',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-apps',
    title: 'High-Converting Web Platforms',
    tagline: 'React, TypeScript & Tailwind CSS',
    description:
      'Custom marketing sites and web applications engineered for sub-second load times, clean SEO structure, and sharp editorial polish.',
    deliverables: [
      'Responsive Figma-to-code build',
      'Framer Motion scroll & state animations',
      'Technical SEO & Open Graph setup',
      'Vercel deployment & domain handoff',
    ],
    timeline: '2–3 weeks',
    startingAt: '$1,200',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'product-ui',
    title: 'Product UI & Design Systems',
    tagline: 'Component Libraries & Prototypes',
    description:
      'Scalable design tokens, accessible UI primitives, and interactive prototypes so your team can ship new features without visual drift.',
    deliverables: [
      'Color, type & spacing token system',
      'Reusable React component library',
      'Interactive clickable prototypes',
      'Dark/light theme readiness',
    ],
    timeline: '1–2 weeks',
    startingAt: '$850',
    image:
      'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'optimization',
    title: 'Speed Audits & Bug Fixing',
    tagline: 'Core Web Vitals & Refactoring',
    description:
      'Targeted rescue sprints for slow, broken, or outdated frontends—fixing layout shifts, TypeScript errors, API bottlenecks, and mobile UX.',
    deliverables: [
      'Full Core Web Vitals & bundle audit',
      'State & routing bug resolution',
      'Mobile responsiveness overhaul',
      'Before/after performance report',
    ],
    timeline: '3–5 days',
    startingAt: '$300',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Scope',
    description:
      'We clarify your audience, conversion goals, and page map into a fixed timeline and deliverable list before a single line of code is written.',
    duration: 'Days 1–2',
  },
  {
    step: '02',
    title: 'Design System & Wireframes',
    description:
      'Typography, color tokens, and responsive layouts are locked early so every page feels cohesive across desktop and mobile.',
    duration: 'Days 3–6',
  },
  {
    step: '03',
    title: 'Engineering & Motion',
    description:
      'Built from scratch in React, TypeScript, and Tailwind CSS with purposeful Framer Motion transitions and clean component architecture.',
    duration: 'Days 7–12',
  },
  {
    step: '04',
    title: 'QA & Launch Handoff',
    description:
      'Cross-device testing, Lighthouse checks, Vercel deployment, and full repository ownership delivered ready to scale.',
    duration: 'Days 13–14',
  },
];

export const PROJECT_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Branding',
  'Websites',
  'Growth',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'meridian-pay',
    client: 'Meridian Pay',
    category: 'Websites',
    year: '2026',
    title: 'Rebuilding a clunky checkout portal into a 1.1s global flow',
    summary:
      'Replaced legacy templates with a modular React + TypeScript interface featuring live currency calculation, inline validation, and micro-feedback.',
    challenge:
      'Meridian’s legacy checkout suffered from slow bundle loads and confusing validation errors, causing high mobile drop-off.',
    solution:
      'We engineered a lightweight React + Tailwind checkout flow with instant client-side validation, clean state transitions, and sub-second asset delivery.',
    metrics: [
      { label: 'Conversion Lift', value: '+38%' },
      { label: 'Load Time', value: '1.1s' },
    ],
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80',
    stack: ['React', 'TypeScript', 'Tailwind'],
  },
  {
    id: 'verda-architecture',
    client: 'Verda Studio',
    category: 'Branding',
    year: '2026',
    title: 'A gallery-grade showcase for an architectural practice',
    summary:
      'Designed a calm, image-first layout with smooth parallax transitions, instant project filtering, and a streamlined client inquiry funnel.',
    challenge:
      'Verda’s previous site felt dated and buried their architectural photography behind cluttered menus.',
    solution:
      'We crafted an editorial visual identity, generous whitespace, calm typography, and a filterable portfolio with instant modal case studies.',
    metrics: [
      { label: 'Inbound Leads', value: '2.4x' },
      { label: 'Bounce Rate', value: '-31%' },
    ],
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    stack: ['Vite', 'Framer Motion', 'Design System'],
  },
  {
    id: 'northbeam-saas',
    client: 'Northbeam',
    category: 'Growth',
    year: '2026',
    title: 'Turning a slow marketing site into a fast lead engine',
    summary:
      'Audited Core Web Vitals, trimmed bloated scripts, and refactored landing page hierarchy to double demo bookings.',
    challenge:
      'Page loads averaged over 5 seconds on mobile, hurting both paid ad quality scores and organic search rankings.',
    solution:
      'We eliminated unused dependencies, converted hero media to responsive lazy-loaded formats, and redesigned the above-the-fold CTA flow.',
    metrics: [
      { label: 'Lighthouse Score', value: '99/100' },
      { label: 'Demo Bookings', value: '+64%' },
    ],
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
    stack: ['Performance', 'TypeScript', 'SEO'],
  },
  {
    id: 'solstice-roastery',
    client: 'Solstice Roastery',
    category: 'Branding',
    year: '2025',
    title: 'Editorial brand identity & direct-to-consumer launch site',
    summary:
      'Built a warm, tactile digital storefront identity that translated a boutique coffee brand into a cohesive web experience.',
    challenge:
      'Solstice had strong local recognition but no unified digital brand system or mobile-friendly product showcase.',
    solution:
      'Delivered a complete type and color system, packaging-inspired UI cards, and a crisp launch site optimized for mobile shoppers.',
    metrics: [
      { label: 'Mobile Sessions', value: '78%' },
      { label: 'Avg. Time on Site', value: '3m 12s' },
    ],
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80',
    stack: ['Brand Identity', 'React', 'Tailwind'],
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    title: 'Clarity over clutter',
    description:
      'Every section, headline, and interaction earns its place. If it does not help the visitor understand or act, we cut it.',
  },
  {
    title: 'Speed is a feature',
    description:
      'Fast sites feel trustworthy. We write lean, type-safe frontend code with zero bloated plugins or unnecessary scripts.',
  },
  {
    title: 'Direct collaboration',
    description:
      'You speak directly with the designers and engineers building your project—no account-manager telephone game.',
  },
];

export const TEAM: TeamMember[] = [
  {
    id: 'maya-lin',
    name: 'Maya Lin',
    role: 'Principal Product Designer',
    location: 'London, UK',
    bio: 'Leads visual direction, editorial typography, and design systems for B2B SaaS and consumer brands.',
    specialty: ['Design Systems', 'UX Strategy'],
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80',
    email: 'maya@korastudio.example',
  },
  {
    id: 'tomasz-kowalski',
    name: 'Tomasz Kowalski',
    role: 'Lead Frontend Engineer',
    location: 'Warsaw, PL',
    bio: 'Architects type-safe React applications, clean API integrations, and production deployments on Vercel.',
    specialty: ['React & TS', 'Architecture'],
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80',
    email: 'tomasz@korastudio.example',
  },
  {
    id: 'amara-okafor',
    name: 'Amara Okafor',
    role: 'Brand & Motion Director',
    location: 'Toronto, CA',
    bio: 'Crafts interaction choreography, Framer Motion micro-states, and high-converting launch narratives.',
    specialty: ['Motion UI', 'Brand Voice'],
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80',
    email: 'amara@korastudio.example',
  },
  {
    id: 'david-park',
    name: 'David Park',
    role: 'Performance Engineer',
    location: 'Austin, US',
    bio: 'Obsesses over Core Web Vitals, bundle budgets, accessibility audits, and zero-jank mobile rendering.',
    specialty: ['Speed Audits', 'Accessibility'],
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80',
    email: 'david@korastudio.example',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'daniel-brooks',
    quote:
      'Kora Studio took our messy draft and turned it into a checkout flow that actually closes enterprise calls. Fast, direct, and zero fluff.',
    author: 'Daniel Brooks',
    role: 'Founder',
    company: 'Meridian Pay',
    metric: '+38% conversion lift',
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'nadia-rahman',
    quote:
      'Our mobile bounce rate dropped almost immediately after launch. Every animation feels intentional rather than distracting.',
    author: 'Nadia Rahman',
    role: 'Creative Director',
    company: 'Verda Studio',
    metric: '-31% bounce rate',
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'hannah-meyer',
    quote:
      'They shipped our redesigned marketing site ahead of schedule, cleaned up years of TypeScript debt, and handed us docs our engineers actually enjoy reading.',
    author: 'Hannah Meyer',
    role: 'Head of Product',
    company: 'Northbeam',
    metric: '1.4s page load',
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Do I own the source code and Vercel deployment?',
    answer:
      'Yes—100%. Upon completion, we transfer full repository ownership and deploy directly to your Vercel or preferred hosting account with zero lock-in.',
  },
  {
    question: 'How fast can you launch a multi-page website?',
    answer:
      'Most 5-to-6-page marketing sites launch in 10 to 14 days, including responsive QA, smooth animations, and basic technical SEO.',
  },
  {
    question: 'Can you work with my existing brand or Figma file?',
    answer:
      'Absolutely. We can either build pixel-for-pixel from your Figma file or establish a clean editorial design system from scratch.',
  },
  {
    question: 'Are revisions included?',
    answer:
      'Every project includes structured milestone reviews so we refine spacing, copy, and interactions before final handoff.',
  },
];