export interface CaseStudy {
  slug: string
  title: string
  tagline: string
  description: string
  category: string
  coverColor: string
  overview: string
  challenge: string
  solution: string
  outcome: string
  tags: string[]
}

export const cases: CaseStudy[] = [
  {
    slug: "jebelk9",
    title: "Jebel K9",
    tagline: "Website design for Oman based pet resort",
    description: "Website design for Oman based pet resort",
    category: "Website Design",
    coverColor: "#4CAF82",
    overview:
      "Jebel K9 is Oman's premier luxury dog boarding and training facility. We designed a website that conveys warmth, trust, and premium care.",
    challenge:
      "The client needed a website that communicates premium pet care services to affluent pet owners in Oman, building trust and driving bookings.",
    solution:
      "We created a warm, photography-forward website with clear service listings, easy booking flow, and strong social proof elements.",
    outcome:
      "The redesigned website increased online inquiries by 3x and established Jebel K9 as the go-to premium pet resort in Oman.",
    tags: ["Web Design", "Branding", "UX"],
  },
  {
    slug: "facemyresume",
    title: "FaceMyResume",
    tagline: "Dashboard design for recruiter and candidates",
    description: "Dashboard design for recruiter and candidates to reduce the interview process",
    category: "Dashboard Design",
    coverColor: "#6366F1",
    overview:
      "FaceMyResume is a platform that streamlines the hiring process with video resumes and AI-assisted screening for both recruiters and candidates.",
    challenge:
      "Design a dual-sided dashboard that serves both recruiters and job seekers without overwhelming either persona with irrelevant information.",
    solution:
      "We built a role-based dashboard system with clear navigation hierarchies, smart defaults, and context-aware UI that adapts to user type.",
    outcome:
      "Reduced average time-to-hire by 40% and improved candidate satisfaction scores significantly after launch.",
    tags: ["Dashboard", "UX Design", "Product Strategy"],
  },
  {
    slug: "wallet",
    title: "Wallet Redesign",
    tagline: "Redesigning of wallet section for a leading gaming app",
    description: "Redesigning of wallet section for a leading gaming app",
    category: "Mobile App Design",
    coverColor: "#10B981",
    overview:
      "A complete overhaul of the in-app wallet experience for one of India's top gaming platforms, handling millions of daily transactions.",
    challenge:
      "The existing wallet UI had a high drop-off rate during add-cash flows and lacked clear transaction history, causing user frustration.",
    solution:
      "We redesigned the entire wallet section with a cleaner hierarchy, instant feedback patterns, and a streamlined 3-step add-cash flow.",
    outcome:
      "Add-cash conversion improved by 28% and support tickets related to wallet confusion dropped by 60% within the first month.",
    tags: ["Mobile Design", "Fintech", "UX Research"],
  },
  {
    slug: "dollarbull",
    title: "Dollarbull",
    tagline: "End to end Desktop and mobile app design for a fintech platform",
    description: "End to end Desktop and mobile app design for a fintech platform",
    category: "Fintech Design",
    coverColor: "#F59E0B",
    overview:
      "Dollarbull is a US-focused personal finance and investment platform. We designed the complete product experience across web and mobile.",
    challenge:
      "Create a financial product that feels approachable to first-time investors while providing the depth experienced traders expect.",
    solution:
      "Progressive disclosure UI that starts simple and reveals complexity on demand — clean dashboards, smart onboarding, and intuitive portfolio views.",
    outcome:
      "Successfully launched with strong App Store ratings and positioned as one of the cleanest fintech UIs in its category.",
    tags: ["Fintech", "End-to-End Design", "Mobile & Web"],
  },
  {
    slug: "euforbia",
    title: "Euforbia",
    tagline: "Website design for Climate first recruiting firm",
    description: "Website design for Climate first recruiting firm",
    category: "Website Design",
    coverColor: "#84CC16",
    overview:
      "Euforbia connects climate-focused professionals with mission-driven companies. We designed a brand and website that embodies their environmental ethos.",
    challenge:
      "Stand out in the crowded recruiting space while conveying a genuine commitment to climate — not just greenwashing.",
    solution:
      "A clean, editorial-style website with nature-inspired typography and data-forward content that highlights real climate impact metrics.",
    outcome:
      "Launched to strong industry reception, featured in several climate tech newsletters, and drove a 2x increase in job listings in Q1.",
    tags: ["Web Design", "Branding", "Climate Tech"],
  },
  {
    slug: "ucuoro",
    title: "Ucuoro Luxury Furniture",
    tagline: "Website design for Luxury artisanal furniture",
    description: "Websites design for Luxury artisanal furniture",
    category: "E-commerce Design",
    coverColor: "#78716C",
    overview:
      "Ucuoro crafts bespoke luxury furniture for high-end residential and commercial spaces. We designed an immersive website that does justice to their craftsmanship.",
    challenge:
      "Translate the tactile, premium nature of handcrafted furniture into a digital experience that converts discerning luxury buyers.",
    solution:
      "Full-bleed photography, generous white space, and editorial-style storytelling that puts the artisanship front and center.",
    outcome:
      "The new website increased average session duration by 3 minutes and direct inquiry conversions by 45%.",
    tags: ["E-commerce", "Luxury", "Editorial Design"],
  },
  {
    slug: "s2u",
    title: "Speak 2 University",
    tagline: "Responsive website design for students exploring global universities",
    description: "Responsive website design for students to explore and connect with global universities",
    category: "EdTech Design",
    coverColor: "#F97316",
    overview:
      "Speak 2 University is an EdTech platform helping students worldwide discover, connect with, and apply to global universities.",
    challenge:
      "Design for a diverse, global student audience with varying levels of tech comfort, across multiple device types and connection speeds.",
    solution:
      "Mobile-first, accessible design with clear information architecture, progressive filtering, and guided application workflows.",
    outcome:
      "Platform engagement increased by 55% post-redesign, with mobile users now accounting for 70% of total traffic.",
    tags: ["EdTech", "Responsive Design", "UX Research"],
  },
]

export function getCaseBySlug(slug: string): CaseStudy | undefined {
  return cases.find((c) => c.slug === slug)
}
