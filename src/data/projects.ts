export const projects = [
  {
    id: "cloud-security",
    label: "AWS Cloud Security",
    company: "Amazon Web Services",
    discipline: "Containers Team",
    title: "Testing Cloud Security Controls at AWS",
    paragraphs: [
      "For my capstone project as a Cloud Support Engineer intern at AWS, I built a platform to automate a manual security review. The challenge was to verify that each recommended control would stop the attack that prompted it.",
      "In a controlled environment, the platform ran red-team tests by simulating attacks against a sample cloud application with five deliberately seeded vulnerabilities. It used Amazon Bedrock to help recommend security controls, applied them, and ran the same tests again.",
      "The platform remediated all five vulnerabilities and blocked every repeat attack in follow-up testing. I deployed it across four Amazon EKS clusters and one Amazon ECS cluster. It stayed available throughout a live demonstration for 30 interns, engineers, and operations managers.",
    ],
  },
  {
    id: "universal-plant-services",
    label: "Universal Plant Services AI Security",
    company: "Universal Plant Services",
    discipline: "AI Security",
    title: "Testing AI Safeguards at Universal Plant Services",
    paragraphs: [
      "While supporting Universal Plant Services through DYOPATH, I ran authorized security tests on an enterprise AI platform with seven integrated agents. I evaluated how the platform responded to attempts to bypass its safeguards and documented when it required human approval.",
      "I shared my findings with the VP of Application Development. The findings informed updates to the platform’s safeguards and helped clarify which actions should require a person’s approval.",
    ],
  },
  {
    id: "sagemaker",
    label: "SageMaker and Data Licensing",
    company: "INEOS Energy Petroleum USA",
    discipline: "Systems Engineering",
    title: "Finding Unlicensed Geophysical Data with SageMaker",
    paragraphs: [
      "Our team needed to identify geophysical data that fell outside vendor licensing agreements. The records were scattered throughout a 20 PB file share. As the systems engineer leading the initiative, I helped define which training data the project needed and guided our data scientist’s work with Amazon SageMaker.",
      "The initiative identified unlicensed geophysical records within the share. Knowing which records were affected helped the business focus its licensing review and reduce the risk of using data outside its vendor agreements.",
    ],
  },
  {
    id: "file-share",
    label: "PowerShell File Access",
    company: "CNOOC Petroleum USA",
    discipline: "PowerShell Automation",
    title: "Restoring Access to Files After a Migration",
    paragraphs: [
      "After a file-share migration, users could no longer open some of their data. The combined folder and file names made the full paths too long. Thousands of files were affected across a 20 PB share.",
      "I wrote a PowerShell script to search the share for paths over the limit and automatically shorten the affected filenames. As soon as their paths fell within the limit, users could reopen the files and continue their work.",
    ],
  },
  {
    id: "leader-follower",
    label: "Army Communications",
    company: "United States Army",
    discipline: "Communications Leadership",
    title: "Bringing Radio Communications to the Leader-Follower Fleet",
    paragraphs: [
      "Our unit was the first in the Army to test the Leader-Follower program’s autonomous trucks. When the trucks arrived, they had no communications equipment. As the company communications representative, I led a team of 180 soldiers to install and test the radios.",
      "Every truck in the test group was ready to operate with its new radios, and our unit began driving them regularly in convoys of up to 60 vehicles.",
    ],
  },
];
