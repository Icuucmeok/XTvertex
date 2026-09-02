import { SeoPackage, SmmPackage } from '../types';

export const SEO_PACKAGES: SeoPackage[] = [
  {
    id: 'seo-starter-geo',
    name: 'Starter SEO Booster',
    badge: 'ENTRY LEVEL',
    tagline: 'Foundational on-page hygiene, weekly rank tracking, and essential schema for local & boutique brands.',
    monthlyPrice: 59,
    yearlyMonthlyPrice: 39,
    sitesCount: '1 Website',
    articlesCount: '12 Authority Articles / mo',
    aiVisibilityPrompts: '10 AI Prompts Tracked Weekly',
    features: [
      '1 Website Full On-Page Optimization',
      '12 Target Keyword Articles / month',
      'Google Search Console & GA4 Setup',
      'Basic JSON-LD Organization Schema',
      '10 AI Visibility Prompts Tracked',
      'Monthly Ranking & Indexation PDF Report',
      'Cancel or Upgrade Anytime'
    ]
  },
  {
    id: 'seo-launchpilot',
    name: 'LaunchPilot (SEO + GEO Autopilot)',
    badge: 'MOST POPULAR · ALL-INCLUSIVE',
    tagline: 'Your SEO + GEO autopilot. Finds the gaps, writes the content, gets you recommended — hands-off.',
    monthlyPrice: 99,
    yearlyMonthlyPrice: 60,
    sitesCount: '1 Site',
    articlesCount: '~30 Articles / month, auto-published',
    aiVisibilityPrompts: '25 AI-visibility prompts tracked weekly',
    features: [
      '1 Site Full Coverage & Automated Deployment',
      '~30 High-Authority Articles / Month (Auto-Published to your CMS)',
      'Optimized for Google Top Rankings + AI Answers (ChatGPT, Perplexity, Gemini, Claude)',
      '25 AI-Visibility Prompts Tracked & Benchmarked Weekly',
      'llms.txt + JSON-LD Schema Kept Fresh Automatically',
      'Topical Authority Gap Analysis & Internal Link Equity',
      'Direct CMS Integration (WordPress, Webflow, Shopify, Ghost, Next.js)',
      'High-CTR Meta Titles, Descriptions & Responsive OpenGraph Cards',
      'Zero Keyword Cannibalization with Semantic Clustered Silos',
      'Live AI Citation & Search Traffic Dashboard'
    ],
    popular: true
  },
  {
    id: 'seo-enterprise-dominance',
    name: 'Enterprise Authority & Multi-Brand',
    badge: 'MAXIMUM DOMINANCE',
    tagline: 'Aggressive multi-site organic expansion, custom digital PR, and omni-channel Generative AI citation dominance.',
    monthlyPrice: 249,
    yearlyMonthlyPrice: 179,
    sitesCount: 'Up to 3 Sites',
    articlesCount: '90+ Articles / month, auto-published',
    aiVisibilityPrompts: '100 AI-visibility prompts tracked weekly',
    features: [
      'Up to 3 Websites / Domains Managed',
      '90+ Deep-Research Pillar & Cluster Articles / Month',
      'Advanced llms.txt + Dynamic Multi-Schema Architecture',
      '100 AI Prompts Monitored Across Perplexity, SearchGPT & Google AI',
      'High-Authority DR 50+ Editorial Backlink Placements (3-5/mo)',
      'Custom Programmatic Landing Page Templates',
      'Dedicated Senior SEO Lead & Weekly Strategy Call',
      'Competitor Theft & Keyword Hijack Tracking'
    ]
  }
];

export const SMM_PACKAGES: SmmPackage[] = [
  {
    id: 'smm-single-account',
    name: 'Single Platform Starter',
    badge: 'ESSENTIAL',
    tagline: 'Perfect for single brand channels needing consistent, professional weekly creatives and engaging video reels.',
    accountsCount: 1,
    monthlyPrice: 20,
    postsPerMonth: '20–22 Posts & Reels / month',
    features: [
      '1 Social Media Account of Your Choice',
      '20–22 High-Converting Posts & Reels per month',
      'Custom Branded Graphic Design (Carousels & Statics)',
      'Viral Short-Form Reels/Video Editing (with dynamic captions & hooks)',
      'Niche & Trending Hashtag Matrix Research',
      'Strategic Direct-Response Caption Copywriting',
      'Automated Scheduling & Auto-Publishing at Peak Traffic Hours',
      'Monthly Follower & Engagement Telemetry Report'
    ],
    supportedPlatforms: ['Facebook', 'Instagram', 'TikTok', 'Twitter (X)', 'LinkedIn', 'YouTube', 'Pinterest']
  },
  {
    id: 'smm-5-accounts-bundle',
    name: '5 Accounts Power Growth Bundle',
    badge: 'BEST VALUE · SAVE $21/MO',
    tagline: 'Complete multi-platform omnipresence across all major networks to dominate feeds and convert followers into buyers.',
    accountsCount: 5,
    monthlyPrice: 79,
    postsPerMonth: '100–110 Total Posts & Reels / month (20–22 per account)',
    features: [
      '5 Social Media Accounts Included (Any combination)',
      '100–110 Total High-Production Posts & Reels / month',
      'Full Multi-Format Adaptation (Reels, Carousels, Stories, Infographics, Threads)',
      'Pro Video Editing with Trending Audio, Sound FX & Subtitles',
      'Cross-Platform Platform-Specific Hashtag & Tagging Optimization',
      'Viral 3-Second Hook Testing & Direct-Response CTAs',
      'Auto-Publishing Across All 5 Channels on Perfect Calendars',
      'Dedicated Social Media Content Manager & Creative Designer',
      'Monthly Multi-Channel ROAS & Engagement Growth Review'
    ],
    supportedPlatforms: ['Facebook', 'Instagram', 'TikTok', 'Twitter (X)', 'LinkedIn', 'YouTube', 'Pinterest', 'Threads'],
    popular: true
  },
  {
    id: 'smm-agency-10-accounts',
    name: '10 Accounts Agency / Multi-Brand',
    badge: 'ENTERPRISE / AGENCIES',
    tagline: 'Built for agencies, e-commerce empires, and multi-location franchises requiring relentless content production.',
    accountsCount: 10,
    monthlyPrice: 149,
    postsPerMonth: '200–220 Total Posts & Reels / month (20–22 per account)',
    features: [
      '10 Social Media Accounts Supported',
      '200–220 Custom Tailored Posts, Carousels & Reels / month',
      'Custom Brand Kits, Fonts & Colorway Isolation per Account',
      'High-Retention Video Editing & Motion Graphics',
      'Daily Stories & Community Engagement Scripts',
      'Bi-Weekly Creative Review Sprints via Shared Trello/Notion Board',
      'White-Label Ready Analytics Reports for Agency Clients',
      'Priority Turnaround (24h revisions) & Dedicated Art Director'
    ],
    supportedPlatforms: ['Facebook', 'Instagram', 'TikTok', 'Twitter (X)', 'LinkedIn', 'YouTube', 'Pinterest', 'Threads', 'Snapchat']
  }
];

export const SUPPORTED_SOCIAL_PLATFORMS = [
  {
    id: 'instagram',
    name: 'Instagram',
    color: 'from-pink-500 via-red-500 to-amber-500',
    iconBg: 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600',
    description: 'Reels, Carousels, Grid Aesthetics & Interactive Stories',
    recommendedAudience: 'B2C, Lifestyle, E-commerce, Fashion, Tech'
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    color: 'from-slate-900 to-teal-500',
    iconBg: 'bg-black text-cyan-400',
    description: 'High-Retention UGC Videos, 3s Hook Scripting & Viral Sounds',
    recommendedAudience: 'Gen Z, Millennial, Direct E-commerce, Viral Brands'
  },
  {
    id: 'facebook',
    name: 'Facebook',
    color: 'from-blue-600 to-blue-800',
    iconBg: 'bg-blue-600 text-white',
    description: 'Community Pages, Long-Form Copy, Video Posts & Discussion Groups',
    recommendedAudience: 'Local Business, Real Estate, Professional Services'
  },
  {
    id: 'twitter',
    name: 'Twitter / X',
    color: 'from-slate-900 to-slate-700',
    iconBg: 'bg-slate-950 text-white',
    description: 'Viral Thought Leadership Threads, Trend Jacking & Banners',
    recommendedAudience: 'SaaS, Tech, Crypto, Investors, Founders'
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    color: 'from-blue-700 to-cyan-700',
    iconBg: 'bg-[#0A66C2] text-white',
    description: 'B2B Case Study Sliders, PDF Carousels & Executive Branding',
    recommendedAudience: 'B2B Enterprise, Tech Startups, High-Ticket Services'
  },
  {
    id: 'youtube',
    name: 'YouTube Shorts',
    color: 'from-red-600 to-red-800',
    iconBg: 'bg-red-600 text-white',
    description: 'High-Converting Shorts, Custom Video Thumbnails & Community Hub',
    recommendedAudience: 'Educational, Software Demos, Reviews, Evergreen Search'
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    color: 'from-rose-600 to-red-700',
    iconBg: 'bg-red-700 text-white',
    description: 'High-Clickthrough Product Rich Pins & Infographic Graphics',
    recommendedAudience: 'E-commerce, Home Decor, Health, Fashion, Food'
  }
];

export const SEO_SMM_FAQS = [
  {
    q: 'How does the LaunchPilot auto-publishing work with my CMS?',
    a: 'LaunchPilot connects seamlessly to your WordPress, Webflow, Shopify, Ghost, or custom Next.js/headless CMS via secure REST API tokens. Articles are written, formatted with headers, images, alt tags, and internal links, then staged as drafts or published automatically according to your custom editorial schedule.'
  },
  {
    q: 'What is Generative Engine Optimization (GEO) and why does llms.txt matter?',
    a: 'Over 30% of search queries now occur on ChatGPT, Perplexity, Claude, and Google AI Overviews. GEO ensures that AI search engines can ingest your brand facts, service catalog, and authority data. By deploying a dynamic `llms.txt` file and structured schema, we guarantee AI models cite your business as the authoritative recommendation.'
  },
  {
    q: 'Can I mix and match different social platforms in the 5 Accounts Bundle ($79/mo)?',
    a: 'Yes, 100%! You can choose any combination of 5 accounts—for instance: 2 Instagram accounts, 1 TikTok, 1 LinkedIn, and 1 Facebook page, or 5 different regional branch accounts. Each account receives 20-22 custom posts/reels per month.'
  },
  {
    q: 'Do you create original video reels and graphic designs from scratch?',
    a: 'Yes. Our in-house creative design and video editing squad creates custom branded templates, motion text animations, licensed background audio, color grading, and compelling copywriting specifically tailored to your brand guidelines.'
  },
  {
    q: 'What is the turnaround time to launch after subscribing?',
    a: 'Onboarding takes less than 24 hours. Within 2 business days, you will receive your initial content calendar and first batch of creatives/articles for review, with regular automated publishing starting immediately thereafter.'
  },
  {
    q: 'Are there any hidden setup fees or long-term contracts?',
    a: 'Zero hidden fees and no restrictive lock-ins. You can subscribe month-to-month or choose annual billing to lock in the lowest rates. You can pause, upgrade, or cancel at any time.'
  }
];
