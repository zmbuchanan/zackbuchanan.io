export const projects = [
  {
    id: "cloud-security",
    label: "AWS Cloud Security",
    company: "Amazon Web Services",
    discipline: "Containers Team",
    title: "Testing Cloud Security Controls at AWS",
    paragraphs: [
      "For my capstone as a Cloud Support Engineer intern at AWS, I built a platform that tested a sample cloud application, applied security controls, and reran the same tests to verify the fixes.",
      "The tests ran in a controlled environment against five deliberately seeded vulnerabilities. The platform used Amazon Bedrock to help recommend controls, remediated all five vulnerabilities, and blocked every repeat attack in follow-up testing.",
      "I deployed the platform across four Amazon EKS clusters and one Amazon ECS cluster. It stayed available throughout a live demonstration of the workflow for 30 interns, engineers, and operations managers.",
    ],
  },
  {
    id: "universal-plant-services",
    label: "Universal Plant Services AI Security",
    company: "Universal Plant Services",
    discipline: "AI Security",
    title: "Testing AI Safeguards",
    paragraphs: [
      "While supporting Universal Plant Services through DYOPATH, I ran authorized security tests on an enterprise AI platform with seven integrated agents. I evaluated how the platform responded to attempts to bypass its safeguards and documented when it required human approval.",
      "I shared my findings with the VP of Application Development. The results helped the team update its safeguards and decide which actions should require human approval.",
    ],
  },
  {
    id: "sagemaker",
    label: "SageMaker and Data Licensing",
    company: "INEOS Energy Petroleum USA",
    discipline: "Systems Engineering",
    title: "Flagging Geophysical Data Licensing Risks with SageMaker Before an Acquisition",
    paragraphs: [
      "Before the acquisition, I helped define the training data and guided a data scientist’s work with Amazon SageMaker to identify geophysical records scattered throughout a 20 PB file share. We needed to flag records that would pose a vendor licensing risk only if we kept them after joining the acquiring organization.",
      "The initiative identified the affected records in the share, helping the business focus its review of vendor licensing agreements before deciding which data to retain.",
    ],
  },
  {
    id: "file-share",
    label: "File Access Recovery",
    company: "CNOOC Petroleum USA",
    discipline: "Incident Response & Automation",
    title: "Restoring Access to Files After a Migration",
    paragraphs: [
      "After a file-share migration, engineers couldn’t open partner documentation for almost any of their wells. More than 5,000 files were affected across a 20 PB share. I traced the problem to file paths that had grown too long and worked with the engineers to decide which folders they needed back first.",
      "I wrote a PowerShell script that looked for filenames longer than 80 characters that matched the document naming pattern. I tested the fix on copies, restored the priority folders, and asked the engineers to verify access before I expanded the rollout to the rest of the share.",
    ],
  },
  {
    id: "service-desk",
    label: "Ransomware Response",
    company: "DYOPATH – Service Desk",
    discipline: "Incident Response & Escalation",
    title: "Identifying and Escalating a Ransomware Attack",
    paragraphs: [
      "I was the only service desk analyst working a weekend shift when a user called because they couldn’t open any of the PowerPoint presentations on their home drive. Instead of the .pptx extension I expected, each filename ended in the same seemingly random string of characters.",
      "I checked other folders on their home drive and found the same extension on every file, regardless of file type. When I started checking other users’ home drives and shared folders, I found the same pattern everywhere I looked. The customer was experiencing a ransomware attack.",
      "Less than ten minutes after receiving the initial call, I contacted our on-call engineer and walked him through what I’d discovered. I worked alongside him for the remainder of my shift, answering questions and relaying information from affected users as additional calls came in. The damage was extensive, and it took weeks for the organization to return to normal operations.",
    ],
  },
  {
    id: "leader-follower",
    label: "Army Communications",
    company: "United States Army",
    discipline: "Communications Leadership",
    title: "Bringing Radio Communications to the Leader-Follower Fleet",
    paragraphs: [
      "Our unit was the first in the Army to test the Leader-Follower program’s autonomous trucks. They arrived without communications equipment. As the company communications representative, I led over 150 soldiers through radio installation and testing to get the trucks ready to operate together.",
      "Every truck in the test group was ready to operate with its new radios, and our unit began driving them regularly in convoys of up to 60 vehicles.",
    ],
  },
];
