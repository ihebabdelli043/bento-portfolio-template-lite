/**
 * Portfolio configuration.
 * Edit this file to personalise every text, link and image in the template.
 *
 * isProVersion: false -> Lite edition (Pro cards are shown locked with a PRO badge)
 * isProVersion: true  -> Pro edition (theme picker, contact, booking, resume & analytics unlocked)
 */

export const isProVersion = false

export const siteConfig = {
  name: "Youssef Ben Amor",
  role: "Product Designer & Front-end Engineer",
  location: "Tunis, Tunisia",
  availability: "Available for freelance — Q1 2027",
  bio: "I design and build calm, precise digital products for fintech and SaaS teams. Ten years of turning messy problems into interfaces people trust.",
  avatar: "/images/avatar.png",
  email: "hello@youssef.design",

  featuredProject: {
    title: "Ledgerline",
    category: "Fintech dashboard · 2026",
    description: "A treasury tool that helped 40+ finance teams close their books two days faster.",
    image: "/images/project.png",
    url: "https://example.com/ledgerline",
  },

  socials: [
    { label: "Dribbble", handle: "@youssef", url: "https://dribbble.com" },
    { label: "GitHub", handle: "@youssef-dev", url: "https://github.com" },
    { label: "LinkedIn", handle: "in/youssef", url: "https://linkedin.com" },
    { label: "X / Twitter", handle: "@youssef_ui", url: "https://x.com" },
  ],

  skills: ["Product Design", "Design Systems", "React", "Next.js", "TypeScript", "Motion", "Prototyping", "Figma"],

  experience: [
    { company: "Northwind Bank", role: "Lead Product Designer", period: "2023 — Now" },
    { company: "Halo Studio", role: "Senior UI Engineer", period: "2020 — 2023" },
    { company: "Freelance", role: "Designer & Developer", period: "2016 — 2020" },
  ],

  // 3 dedicated slots for your own SVG art icons. Drop files in /public/art and update the paths.
  // Icons are rendered as masks, so they automatically follow the active theme colour.
  artIcons: [
    { name: "Orbit", src: "/art/icon-1.svg" },
    { name: "Tide", src: "/art/icon-2.svg" },
    { name: "Knot", src: "/art/icon-3.svg" },
  ],

  // ---- Pro sections ----
  bookingUrl: "https://cal.com/youssef/intro",
  bookingLabel: "30 min intro call",
  resumeUrl: "/resume.pdf",
  resumeUpdated: "Updated Dec 2026",
  stats: [
    { label: "Projects shipped", value: "64" },
    { label: "Happy clients", value: "38" },
    { label: "Years active", value: "10" },
  ],
  monthlyVisits: [32, 41, 38, 52, 47, 60, 58, 71, 66, 79, 84, 92],
}

export const proConfig = {
  author: "Iheb Abdelli",
  purchaseUrl: "https://example.com/pro-template",
}
