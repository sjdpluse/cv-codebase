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
    "General Manager and Administrative Manager with experience running day-to-day operations in a restaurant and an English academy, and leading an IT department. Combines organisational discipline with software skills to streamline workflows and build practical digital tools.",
  roles: ["General Manager","Admin Manager"],
  experience: {
    number: "04",
    heading: "Professional Experience",
    items: [
      {
        period: "2024-2025",
        title: "General Manager & Developer",
        company: "Savor Fast Food",
        bullets: [
          "Led general management and daily restaurant operations.",
          "Built ordering system; reported 50% rise in net profit.",
        ],
      },
      {
        period: "2024-2025",
        title: "Head of IT & Instructor",
        company: "Future Scholars Academy",
        bullets: [
          "Led the computer department; taught CIT, Programming, AI.",
          "Handled design and media: banners, posters, video.",
        ],
      },
      {
        period: "2022-2023",
        title: "Administrative Manager & Developer",
        company: "Muslimy English Academy",
        bullets: [
          "Organised and oversaw the centre's daily administration.",
          "Produced banners, posters and media content.",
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
