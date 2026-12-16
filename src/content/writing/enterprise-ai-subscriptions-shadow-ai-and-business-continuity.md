---
title: "Enterprise AI Subscriptions, Shadow AI and Business Continuity"
description: "How company-managed AI subscriptions and tested handoffs can help teams recover work when an employee leaves."
category: Governance & Compliance
published: "2026-12-15"
draft: false
keywords: [enterprise AI subscriptions, shadow AI, business continuity, AI governance, employee offboarding, workflow recovery]
relatedWork: [file-share]
cover:
  src: "./images/enterprise-ai-subscriptions-shadow-ai-and-business-continuity.png"
  alt: "An empty report tray with a red tab beside stacks of reports and a desk clock showing 3:00."
---

Imagine it’s Tuesday morning and Finance is preparing for a board meeting that afternoon. A report usually arrives every Monday at 3 p.m. This week, it never came. The employee who built and maintained the workflow left on Friday. They had built the agent under their personal Claude subscription, and it was deleted after they left. Now the person presenting to the board has a few hours to find out what happened and put something together.

An agent can disappear in a way that’s obvious. A scheduled task stops, an email fails to arrive, or a teammate can no longer run a report. Losing months of work in a chat can be harder to spot. The team may still have the finished document and discover the missing context only when someone needs to update it and can’t tell how the original decisions were made.

## Why people use their own AI accounts

When an employer hasn’t provided an approved AI tool, people still have work to finish. I understand the appeal of paying for a tool yourself when it can save you days of work. That can turn into shadow AI, where useful work happens in accounts the company doesn’t manage.

At CNOOC Petroleum USA, a file-share migration left engineers unable to open thousands of files. I found that mapping an affected folder to a network drive gave me a short enough path to open and rename those files. Knowing that still left me with a script to write.

I spent most of the next three to four hours explaining the problem to AI and testing the PowerShell it helped me write. I had to explain the filename format, the path-length problem, and why the drive mapping worked. Once one piece worked on a single folder, I asked for the next change and tested it again. That’s how I went from renaming one file to checking subfolders and finding affected files throughout the share.

I estimate I would have spent weeks writing that script on my own. The three to four hours covered developing and testing the script with AI. I rolled it out in stages afterward, starting with the folders engineers needed first and asking them to verify access before I expanded the fix. [When Is an IT Problem Worth Automating?](/writing/when-is-an-it-problem-worth-automating/)

## What I’d do on Tuesday morning

I’d start by asking Finance which figures they need for the board meeting and when those figures have to be ready. At the same time, I’d ask IT to check whether anyone still has the agent’s instructions, scripts, project files, or an older copy of the report. The person who received the report each week may know where it was saved or who reviewed the numbers. That gives us somewhere to start while IT looks for the workflow itself.

Once we had people working on both, I’d update Finance.

> We’re checking for a recoverable copy of the workflow. In parallel, we’re working with your team to identify the figures you need this afternoon and what we can verify from the source data.

If the workflow is gone, I’d give one person responsibility for rebuilding it with Finance and another responsibility for taking the recovery gap to IT leadership. The people who originally asked for the report can help reconstruct its requirements. If the former employee is available, I’d consider bringing them back as a temporary consultant to rebuild the workflow alongside a current engineer. They may still have useful context they can share from their chats, and they may remember decisions and exceptions that never made it into the documentation. I’d use that time to document the rebuilt workflow and have the current engineer run it independently before the engagement ends.

The prevention work can start while the report is being rebuilt. Find out where the agent lived, who could manage it, and what the company could recover when the original account was removed. Use those answers to decide which workflows need a tested handoff before another employee leaves.

## What the company needs to be able to recover

I’d give employees a company-managed AI subscription and set the expectation that they use the approved workspace for company work. Before relying on it for continuity, I’d check what the plan lets an administrator retain, access, and transfer. The answers differ by platform.

- **ChatGPT.** A departing member’s projects and custom GPTs can be reassigned to a workspace owner. The member’s conversations and files remain inaccessible to that owner through the reassignment. [OpenAI workspace offboarding documentation](https://help.openai.com/en/articles/8266418-data-retention-when-a-member-is-removed-from-a-workspace)
- **Claude Team and Enterprise.** Teammates may keep access to shared projects, depending on the sharing settings and the version of Projects in use. The organization’s Primary Owner can export retained chat data. [Claude Team and Enterprise offboarding documentation](https://support.claude.com/en/articles/12053672-what-happens-to-a-user-s-data-when-they-are-removed-from-a-team-or-enterprise-organization)
- **Microsoft 365 Copilot.** With a Microsoft Purview retention policy in place, authorized staff can retrieve retained prompts and responses through eDiscovery. Administrators can also reassign ownership of supported shared agents built with Agent Builder or Copilot Studio. [Microsoft Purview retention documentation](https://learn.microsoft.com/en-us/purview/retention-policies-copilot) · [Microsoft agent ownership documentation](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-actions)

For a critical workflow, I’d ask the team to save the things a second person needs to run it. For the Finance report, that might mean the script or agent instructions, where the inputs come from, how to check the output, and who to contact when a run fails. Code can live in a private repository the company controls. Decisions made in chats can go into the project’s documentation. I’d name an owner and a backup, and have users report problems through the help desk so IT can route them to the right team.

For the pilot, I’d have one test user build a representative workflow, then remove that account and ask someone else to take over. I’d run the workflow anywhere from a dozen to hundreds of times, depending on its complexity. Those runs should cover ordinary inputs, known exceptions, and failures someone would need to recover from. Then I’d ask the people who use the report whether the result satisfies their requirements.

## How I’d make the case for paying for it

I’d start with a small IT pilot to test the tools, work through access and recovery, and agree on which materials employees should save in company systems. Once that’s in place, give department leaders seats to try on work their teams actually do. Each department can decide whether the value warrants paying for more seats from its own budget.

I’d track how many people use the tool regularly and compare how long similar work takes, including the time spent checking and correcting the output. I’d also look at the documentation. Can a teammate pick up a project, understand the decisions that went into it, and produce a result the original stakeholders can use?

For the Finance report, I’d want the pilot to end with a second person opening the instructions, running the workflow, and getting a report Finance can check. That’s a result I’d bring to leadership when asking the company to pay for more seats.
