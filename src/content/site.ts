/**
 * Central content & copy configuration for Phengos Consulting.
 *
 * Edit this single file to update navigation labels, hero copy, service cards,
 * process steps, contact details, and footer text across the entire site.
 */

export type ServiceIconKey = "compass" | "share" | "target" | "pen";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const siteContent = {
  brand: {
    name: "Phengos Consulting",
    wordmark: "PHENGOS",
    established: "EST. 2026",
    logoSrc: "/logo.jpeg",
    logoAlt: "Phengos Consulting crest featuring a gold shield and growth arrow",
    email: "hello@phengosconsulting.com",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://phengosconsulting.com",
  },

  nav: {
    links: [
      { label: "Services", href: "#services" },
      { label: "Process", href: "#process" },
      { label: "Contact", href: "#contact" },
    ],
    cta: {
      label: "Book a consultation",
      href: "#contact",
    },
  },

  hero: {
    eyebrow: "MARKETING CONSULTING · EST. 2026",
    heading: "Marketing that builds brands people trust.",
    description:
      "We help ambitious businesses clarify their positioning, reach the right audience, and turn attention into sustained growth. [ONE-LINE PROMISE]",
    primaryCta: {
      label: "Chat on WhatsApp",
      whatsappMessage:
        "Hello Phengos Consulting, I would like to discuss a marketing consultation.",
    },
    secondaryCta: {
      label: "Our services",
      href: "#services",
    },
  },

  services: {
    eyebrow: "WHAT WE DO",
    heading: "Four ways we grow your business.",
    items: [
      {
        id: "brand-strategy",
        title: "Brand Strategy",
        description:
          "Clear positioning, messaging frameworks, and market differentiation built to command authority.",
        icon: "compass",
      },
      {
        id: "social-media",
        title: "Social Media",
        description:
          "Consistent editorial presence and community stewardship tailored to high-value audiences.",
        icon: "share",
      },
      {
        id: "paid-advertising",
        title: "Paid Advertising",
        description:
          "Disciplined media buying across search and social with transparent attribution and return.",
        icon: "target",
      },
      {
        id: "content-creative",
        title: "Content & Creative",
        description:
          "Sharp copywriting and campaign creative designed to earn attention and convert prospects.",
        icon: "pen",
      },
    ] satisfies ServiceItem[],
  },

  process: {
    eyebrow: "HOW IT WORKS",
    heading: "Simple, structured, accountable.",
    steps: [
      {
        number: "01",
        title: "Discovery call",
        description:
          "We audit your current brand, commercial goals, and customer journey in a focused working session.",
      },
      {
        number: "02",
        title: "Strategy & plan",
        description:
          "You receive a prioritised roadmap with clear channels, messaging, deliverables, and timelines.",
      },
      {
        number: "03",
        title: "Execute & report",
        description:
          "We launch campaigns with rigour and deliver straightforward reporting tied to real outcomes.",
      },
    ] satisfies ProcessStep[],
  },

  contact: {
    eyebrow: "GET IN TOUCH",
    heading: "Let's talk about your growth.",
    description:
      "Share what you are building below or start a conversation directly on WhatsApp. We respond to all new enquiries within [RESPONSE TIME].",
    whatsappCta: {
      label: "Chat on WhatsApp",
      whatsappMessage:
        "Hello Phengos Consulting, I'd like to talk about growing our brand.",
    },
    emailLabel: "Or email us directly",
    form: {
      title: "Send an enquiry",
      subtitle: "Tell us briefly about your business and what you want to achieve.",
      nameLabel: "Name",
      namePlaceholder: "Your full name",
      emailLabel: "Email",
      emailPlaceholder: "you@company.com",
      messageLabel: "Message",
      messagePlaceholder:
        "Tell us about your goals, timeline, and where you need support...",
      submitLabel: "Send message",
      submittingLabel: "Sending...",
      successTitle: "Message received",
      successBody:
        "Thank you for reaching out. We will review your note and reply within [RESPONSE TIME].",
      sendAnotherLabel: "Send another message",
    },
  },

  footer: {
    copyright: "© 2026 Phengos Consulting. All rights reserved.",
    established: "EST. 2026",
  },

  seo: {
    title: "Phengos Consulting | Marketing Consulting · Est. 2026",
    description:
      "Phengos Consulting is a marketing agency helping businesses build brands people trust through brand strategy, social media, paid advertising, and content & creative.",
  },
} as const;

