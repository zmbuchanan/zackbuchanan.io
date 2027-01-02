import CareerSyncArchitecture from "../components/CareerSyncArchitecture.astro";
import inboxLight from "../assets/career-sync/inbox-light.webp";
import inboxDark from "../assets/career-sync/inbox-dark.webp";
import mobileLight from "../assets/career-sync/inbox-mobile-light.webp";
import mobileDark from "../assets/career-sync/inbox-mobile-dark.webp";

export const personalProjects = [
  {
    id: "career-sync",
    title: "Career Sync",
    category: "Private web app",
    month: "2026-12",
    paragraphs: [
      "I built Career Sync to avoid reviewing the same job twice. It matches postings by employer and requisition ID in Cloudflare D1, so my notes and decisions stay with each opening.",
      "My source list has 2,701 entries, including 180 job boards checked twice a day. The December 31 morning search covered 21,402 listings across those boards.",
      "Over the 10 days from December 23, 2026, through January 1, 2027, I applied to 52 postings across 48 organizations.",
    ],
    tools: ["Cloudflare Workers", "Cloudflare D1 (serverless SQL)", "GitHub", "React", "TypeScript"],
    diagram: CareerSyncArchitecture,
    screenshot: {
      light: inboxLight, dark: inboxDark,
      mobile: { light: mobileLight, dark: mobileDark },
      note: "Fictional job listings shown for privacy.",
      alt: "Career Sync ranks three fictional jobs by qualification matches. The AI Engineer role at Stark Industries is new, the Wayne Enterprises role is pending, and the Aperture Science role is marked applied.",
    },
    highlights: [
      {
        title: "Production results",
        icon: "calendar",
        copy: [
          "By December 31, the GitHub exchange had delivered 12 job records covering 10 distinct openings. Two were revised assessments. By January 1, deliveries totaled ",
          { strong: "28 records for 26 distinct openings" },
          ". The dashboard included 25 of those openings. One was held separately for review.",
        ],
      },
      {
        title: "Private reviews",
        icon: "shield",
        copy: [
          "Cloudflare Access handles sign-in. The Web Worker verifies the signed token and checks that it belongs to me. The Sync Worker shares review status, selected reasons and comments I choose to send. My private notes stay in D1.",
        ],
      },
      {
        title: "Automatic recovery",
        icon: "history",
        copy: [
          "The Delivery Worker checks its D1 checkpoint against GitHub before retrying a transfer. In an isolated test, I simulated a lost response and a failed read. Delivery resumed without duplicates or a manual restart.",
        ],
      },
    ],
  },
];
