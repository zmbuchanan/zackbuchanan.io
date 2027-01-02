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
      "I built Career Sync to find jobs that match my experience and meet my requirements for pay and location. When an opening appears on multiple job boards, Career Sync links the listings by employer and requisition ID in Cloudflare D1 so I only review it once.",
      "My source list has 2,701 entries, including major job boards, employer career pages and industry directories. Career Sync checks them twice a day, either directly or through web searches. An AI agent then verifies when each job was posted, whether it’s still open and whether I’m eligible. It flags unclear cases for review.",
      "For each promising role, the agent compares the employer’s requirements with my background and experience. I can tell it whether I agree with its assessment and explain why. That feedback helps guide future searches.",
      "From December 23, 2026, through January 1, 2027, I tracked 113 distinct job postings across all sources, including archived postings and any awaiting verification. On January 1 alone, Career Sync ran 117,896 listing checks across job boards and employer sites during its morning and afternoon scans. I applied to 26 of the 52 new roles that appeared on my dashboard that day, bringing my 10-day total to 52 applications across 48 organizations.",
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
        title: "Delivery reliability",
        icon: "calendar",
        copy: [
          "The Sync Worker checks each batch of listings from GitHub before saving it in D1 and sending a receipt. When a revised assessment arrives, Career Sync updates the existing listing and ",
          { strong: "preserves my notes and decision" },
          ".",
        ],
      },
      {
        title: "Private reviews",
        icon: "shield",
        copy: [
          "Cloudflare Access protects the dashboard with multi-factor authentication (MFA). The Web Worker verifies my identity. The Sync Worker sends application status and shared feedback through private GitHub. The AI agent reads my confirmed preferences and only the comments I choose to share. My private notes stay in D1.",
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
