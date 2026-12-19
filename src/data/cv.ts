/**
 * CV CONTENT — the single source of truth for every word on the CV.
 *
 * To tailor the CV for a job posting, edit ONLY this file:
 *   - `summary`           the paragraph under the portrait (keep it to ~3 lines, about 300 characters)
 *   - `roles`             the two pills (keep each under ~20 characters)
 *   - `pillars`           the two captions beside the portrait
 *   - `experience.items`  exactly three columns; each has up to 2 short bullets (~55 characters each)
 *   - `contact`           footer details; `portfolio.url` also drives the QR code
 *
 * Layout, sizes and colors live in src/components/cv/CvSheet.tsx and the
 * "CV sheet" block of src/styles.css — they do not need to change for copy edits.
 */

export interface CvExperience {
  period: string;
  title: string;
  company: string;
  bullets: string[];
}

export interface CvData {
  greeting: string;
  firstName: string;
  lastName: string;
  pillars: { left: string; right: string };
  summary: string;
  roles: string[];
  experience: { number: string; heading: string; items: CvExperience[] };
  contact: {
    email: string;
    phone: string;
    location: string;
    portfolio: { label: string; url: string };
  };
}

export const cv: CvData = {
  greeting: "Hello, i’m",
  firstName: "Sajad Ali",
  lastName: "Mohammadi",
  pillars: {
    left: "Technical execution",
    right: "Business understanding",
  },
  summary:
    "Project Manager and Software Developer with experience in digital product development, business operations, IT leadership, and technology-driven solutions. Combines technical execution with business understanding to transform ideas into practical digital products and improve operational processes.",
  roles: ["Project Manager", "Software Developer"],
  experience: {
    number: "04",
    heading: "Professional Experience",
    items: [
      {
        period: "2024-2025",
        title: "General Manager & Developer",
        company: "Savor Fast Food",
        bullets: [
          "Managed business operations and daily activities.",
          "Developed database-based ordering system.",
        ],
      },
      {
        period: "2023-2024",
        title: "Developer & General Designer",
        company: "Bilal Dental Care",
        bullets: [
          "Created visual identities and digital content.",
          "Managed photography and videography projects.",
        ],
      },
      {
        period: "2022-2023",
        title: "Administrative Manager & Developer",
        company: "Muslimy English Academy",
        bullets: [
          "Coordinated administrative operations and workflows.",
          "Developed graphic and digital media materials.",
        ],
      },
    ],
  },
  contact: {
    email: "sajadalimohammadi394@gmail.com",
    phone: "+93 775 146 747",
    location: "Kabul, Afghanistan",
    portfolio: { label: "sjdplus.pages.dev", url: "https://sjdplus.pages.dev/" },
  },
};
