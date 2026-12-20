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
    "Graphic Designer and Content Creator with experience producing banners, posters, visual identities, photography and video for a dental clinic, an English academy and a school. Also a software developer who brings technical skill to creative work.",
  roles: ["Graphic Designer","Content Creator"],
  experience: {
    number: "04",
    heading: "Professional Experience",
    items: [
      {
        period: "2024-2025",
        title: "Head of IT & Instructor",
        company: "Future Scholars Academy",
        bullets: [
          "Handled general design and media: banners, posters, video.",
          "Led the computer department and taught IT subjects.",
        ],
      },
      {
        period: "2023-2024",
        title: "Developer & General Designer",
        company: "Bilal Dental Care",
        bullets: [
          "Created visual identities, banners, stickers and posters.",
          "Photographed and filmed the centre's activities.",
        ],
      },
      {
        period: "2022-2023",
        title: "Administrative Manager & Developer",
        company: "Muslimy English Academy",
        bullets: [
          "Designed banners, stickers and posters for the academy.",
          "Covered activities through photography and video.",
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
