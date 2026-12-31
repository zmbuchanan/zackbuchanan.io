export const profile = {
  name: "Zack Buchanan",
  tagline: "Systems Engineering | Reliability, Incident Response & Technical Leadership",
  location: "Houston, TX",
  email: "zack@zackbuchanan.io",
  linkedin: "https://www.linkedin.com/in/zackbuchanan/",
  linkedinLabel: "linkedin.com/in/zackbuchanan",
  service: "U.S. Army Veteran",
  clearance: "Previously held Secret security clearance"
};

export const summary = "Systems engineer focused on infrastructure reliability and incident response, with experience across AWS, Azure, and on-premises environments. Coordinated a zero-downtime Azure migration and restored access to thousands of files after a migration, working with engineers to prioritize critical folders and verify the fix before expanding the rollout. Validated AWS security controls through repeat testing and briefed application leadership on findings from authorized AI security testing.";

export const accomplishments = [
  "Restored access to more than 5,000 files after a migration by prioritizing critical folders with engineers and verifying access before expanding the PowerShell fix.",
  "Coordinated the post-acquisition migration of six on-premises servers to Azure with zero downtime.",
  "Led over 150 soldiers through radio installation and testing for the Army’s Leader-Follower program, achieving full communications readiness across the test fleet.",
  "Built an AWS security testing platform that remediated five deliberately seeded vulnerabilities and blocked every repeat attack in follow-up testing."
];

export const education = {
  institution: "University of Houston, Cullen College of Engineering",
  period: "Aug 2021 – Dec 2025",
  degree: "Bachelor of Science in Computer Information Systems",
  location: "Houston, TX",
  minor: "Minor in Business Administration"
};

export const certifications = [
  { name: "CompTIA Security+", url: "https://www.comptia.org/en-us/certifications/security/" },
  { name: "CompTIA Network+", url: "https://www.comptia.org/en-us/certifications/network/" },
  { name: "AWS Certified Cloud Practitioner", url: "https://aws.amazon.com/certification/certified-cloud-practitioner/" },
  { name: "AWS Certified AI Practitioner", url: "https://aws.amazon.com/certification/certified-ai-practitioner/" },
];

export const achievements = [
  "1st Place, UH Hacks AWS Skill Builder Competition (2025), an AWS-sponsored technical skills competition.",
  "2nd Place, cloudathon@UH Cloud Computing Architecture and Implementation Competition (2025), designing, documenting, and defending an AWS architecture for a small-to-medium business scenario.",
  "Completed DEF CON 2024 SOC Analyst 101 training."
];

export const skills = [
  {
    group: "Cloud Platforms",
    detail: "AWS (EKS, ECS, Fargate, EC2, VPC, WAF, Kinesis, DynamoDB, Route 53, ACM, Secrets Manager, SageMaker, Bedrock); Microsoft Azure (Virtual Machines, File Servers)"
  },
  {
    group: "Containers & IaC",
    detail: "Kubernetes, Amazon EKS, Docker, Amazon ECS, Terraform, AWS CloudFormation"
  },
  {
    group: "Databases & Data",
    detail: "SQL, Amazon RDS, Amazon DynamoDB, Microsoft SQL Server, PostgreSQL, MySQL, MongoDB"
  },
  {
    group: "Scripting & Dev Tools",
    detail: "PowerShell, Python, Git, GitHub"
  },
  {
    group: "Systems & Identity",
    detail: "Windows Server, Linux, Active Directory, Entra ID, Group Policy, Microsoft 365"
  },
  {
    group: "Security & Endpoint",
    detail: "Intune, Microsoft Defender, Defender for Cloud, Wazuh, CrowdStrike, Microsoft Sentinel, Elastic, Duo, Microsoft Authenticator, Okta, FIDO, Vulnerability Management"
  },
  {
    group: "Networking",
    detail: "AWS Networking, Windows Networking, Meraki, TCP/IP, DNS, WAN/LAN, Load Balancing"
  }
];

export const roles = [
  {
    id: "cloud-security",
    organization: "Amazon Web Services (AWS)",
    period: "May 2026 – Aug 2026",
    title: "Cloud Support Engineer Intern, Containers Team",
    location: "Dallas, TX",
    overview: "I built and deployed an AI-powered security testing platform across Amazon EKS and ECS. In a controlled environment, the platform red-teamed a sample cloud application, remediated five deliberately seeded vulnerabilities, and blocked every repeat attack in follow-up testing.",
    bullets: [
      "Architected and delivered an AI-powered cloud security testing platform on 5 purpose-built clusters (4 Amazon EKS for red-team, blue-team, AI automation, and target app; 1 Amazon ECS for load testing), remediating 5 seeded vulnerabilities in real time and blocking 100% of repeat attacks once automated controls were applied.",
      "Automated recommendations and enforcement for Kubernetes NetworkPolicies, AWS WAF rules and regex patterns, and WAF IP blocks, streaming telemetry through Amazon Kinesis to replace a previously manual review process.",
      "Delivered a highly available design across 2 Availability Zones with 2 pods per service, sustaining zero downtime during a live demo to 30 interns, engineers, and Operations managers.",
      "Improved Cloud Support Engineer efficiency by 30+ minutes of hands-on work per ticket, potentially impacting thousands of daily support cases, by partnering with a 6-person multi-site team to redesign the AWS Support Center from both the customer and engineering sides of support."
    ]
  },
  {
    id: "universal-plant-services",
    organization: "DYOPATH – Universal Plant Services",
    period: "Jan 2026 – May 2026",
    title: "Field Service Technician",
    location: "Houston, TX",
    overview: "I ran authorized red-team tests on an enterprise AI platform and shared my findings with the VP of Application Development. The findings informed updates to platform safeguards and helped clarify when an action should require human approval. I also supported IT operations for approximately 2,500 employees and contractors and provided on-site technical support to executives at headquarters.",
    bullets: [
      "Performed authorized adversarial security testing against a custom Claude-based enterprise AI platform with 7 integrated agents, evaluating prompt injection, jailbreak and guardrail bypass, system-prompt disclosure, data leakage, privilege escalation, malicious instruction handling, and cross-user context exposure.",
      "Partnered with the VP of Application Development during AI security testing, documenting attempted attack paths and approval-boundary behavior; testing informed iterative changes to agent guardrails and human-in-the-loop approval workflows, with no unauthorized access successfully achieved.",
      "Served as an on-site infrastructure resource supporting approximately 2,500 employees and contractors and 500 endpoints, maintaining hardware inventory, laptop provisioning, equipment assignment, replacements, and peripheral stock with same-day turnaround typically under 4 hours.",
      "Delivered white-glove technical support for C-suite executives, private-equity stakeholders, plant managers, and site leadership across dozens of operating locations while supporting endpoint, server, and hybrid on-premises/Azure infrastructure.",
      "Administered discretionary access controls across Active Directory groups, file shares, privileged accounts, and physical access while supporting DAC and infrastructure servers through outage validation, manual recovery, hardware replacement, and lifecycle planning."
    ]
  },
  {
    id: "sagemaker",
    organization: "INEOS Energy Petroleum USA",
    period: "May 2025 – Oct 2025",
    title: "IT Systems Engineer",
    location: "Houston, TX",
    overview: "I supported engineering, finance, HR, and other teams involved in INEOS Energy Petroleum USA’s offshore operations. I also provided hands-on IT support for INEOS Energy Trading USA in Houston without disrupting trading operations. I coordinated the post-acquisition migration of six on-premises servers to Azure with zero downtime. Before the acquisition, I guided a data scientist in using Amazon SageMaker to identify geophysical records scattered throughout a 20 PB file share that would have posed a licensing risk if retained after the acquisition.",
    bullets: [
      "Scoped the training data and guided a data scientist in using Amazon SageMaker to identify geophysical records across a 20 PB file share. The vendor licensing risk applied only if the acquiring organization kept the flagged records.",
      "Migrated 6 on-premises servers, Teams telephony, and legacy services into Azure with zero downtime during a post-acquisition cutover for a 50-user subsidiary.",
      "Reduced infrastructure and licensing cost by 10% by moving Azure VMs into the INEOS parent licensing structure and consolidating 70 endpoints under existing SLB contracts as a 1:1 replacement.",
      "Integrated 20 TB of SharePoint data for 1 site into the INEOS parent tenant with UK-based teams, replicating permissions and reaching 100% Day 1 readiness.",
      "Reduced recurring IT tickets by 5 per week with written and recorded guides on issues such as Wi-Fi access.",
      "Supported engineering, finance, and HR teams in INEOS Energy Petroleum USA’s offshore business. Provided hands-on IT support for INEOS Energy Trading USA’s Houston operations with zero disruption."
    ]
  },
  {
    id: "file-share",
    organization: "DYOPATH – CNOOC Petroleum USA",
    period: "May 2022 – Apr 2025",
    title: "Dedicated Strategic Account Systems Engineer",
    location: "Houston, TX",
    overview: "After a file-share migration left thousands of files inaccessible, I worked with engineers to prioritize the folders they needed most. I used PowerShell to restore access and asked them to verify that they could open their files before I expanded the fix across the share. As CNOOC’s dedicated systems engineer, I also standardized endpoint and access policies and continued the quarterly compliance reporting I’d started as a service desk analyst.",
    bullets: [
      "Served as sole dedicated engineer for CNOOC Petroleum USA, supporting 70 endpoints and 50 users across 1 site and integrating with North American support centers in Calgary for SAP operations.",
      "Raised device compliance from 15% to 80% by integrating Microsoft Intune and Defender with Entra ID and managing USB-access exceptions for approved stakeholders.",
      "Redesigned Active Directory Group Policy across all 70 internal servers and user endpoints in a hybrid Entra ID environment, standardizing device policies and security controls.",
      "Delivered quarterly NSA compliance reports for CNOOC's international communications from Q3 2021 through Q1 2025, with a 100% audit pass rate. Began this work as a service desk analyst and continued it after being selected as CNOOC's dedicated systems engineer in May 2022."
    ]
  },
  {
    id: "service-desk",
    organization: "DYOPATH – Service Desk",
    period: "Apr 2021 – May 2022",
    title: "Senior Analyst",
    location: "Houston, TX",
    overview: "While working a weekend shift, I identified and escalated a ransomware attack within ten minutes of receiving what initially appeared to be a routine support call. I also patched hundreds of servers within a six-hour SLA and helped reduce average handle time from four hours to two and a half through process improvements, documentation, and analyst training.",
    bullets: [
      "Identified and escalated a ransomware attack within 10 minutes of the initial user report, coordinating with the on-call engineer and relaying findings from affected users throughout my shift.",
      "Patched over 1,000 servers for hundreds of MSP clients within a 6-hour SLA, monitoring failures and resolving post-deployment issues.",
      "Reduced average handle time from 4 hours to 2.5 hours (~38%) by driving process improvements, knowledge documentation, and analyst training."
    ]
  },
  {
    id: "leader-follower",
    organization: "United States Army",
    period: "Nov 2017 – Jul 2020",
    title: "Signal Support Systems Specialist / Company Communications Representative",
    location: "Fort Polk, LA",
    overview: "I led over 150 soldiers through radio installation and testing for the Army’s Leader-Follower vehicle program. I also introduced an equipment assignment process and managed $1.3 million in communications equipment with zero loss or damage over 2.5 years.",
    bullets: [
      "Managed $1.3 million in communications equipment with zero loss or damage over a 2.5-year period and introduced an operator-assignment process that improved accountability.",
      "Restored communications maintenance records from noncompliance to the most current status, the top unit among 5 companies.",
      "Directed over 150 soldiers during deployment and testing of radio systems for the Army's Leader-Follower autonomous vehicle program, achieving 100% operational readiness on vehicles with no pre-existing communications equipment."
    ]
  }
];
