---
title: "What Should AI Include When It Escalates a Security Alert?"
description: "What an AI security alert should tell the on-call engineer, from the evidence and actions already taken to who needs to respond next."
category: AI Security
published: "2026-12-16"
draft: false
keywords: [AI triage, security alerts, incident response, ransomware prevention, Microsoft Sentinel, on-call handoffs]
relatedWork: [service-desk]
cover:
  src: "./images/what-should-ai-include-when-it-escalates-a-security-alert.png"
  alt: "Three cards showing a laptop, an ID badge, and a shared folder beside an incident brief with a red tab."
---

About ten minutes after I got off the phone with an employee, I was piecing together what had happened from Microsoft Sentinel and Defender alerts. Someone outside our organization had messaged the employee on Teams and posed as our help desk. The employee shared their screen and gave the caller control of the computer. The caller downloaded several suspicious files and copied them to two company file shares.

We contained the incident before any files were encrypted. The alerts were hard to trace because they were spread across different parts of the environment. Some were tied to the file shares, others to her laptop, and others directly to her Microsoft Entra account. It took putting those alerts in order to see how the Teams message, screen control, downloads, and file-share activity fit together.

That’s where I’d want AI to help. If I’m the engineer getting paged, I want to know what happened, what’s already been done, and what I need to do when I pick up the phone.

## What I’d want to see in the alert

Here’s a fictional alert based on that incident. The timestamps are illustrative.

> ### Critical · High confidence of compromise
>
> An external Teams contact impersonated the help desk and gained control of an employee’s workstation. The caller downloaded suspicious files and copied them to two shared drives. Possible ransomware activity.
>
> ### Scope of impact
>
> - One employee account and workstation identified.
> - Suspicious files copied to two company file shares.
> - No encryption observed at the time of escalation.
> - Additional affected accounts and devices have yet to be ruled out.
>
> ### Completed under the account compromise policy
>
> - Disabled the employee’s account.
> - Reset the employee’s password.
> - Submitted a request to revoke active sessions.
>
> ### Next action for the on-call engineer
>
> Call the employee using the verified number in the incident record (+1 713-555-5555). Confirm what the caller asked them to do and what they saw on screen. Then help them regain access through the approved recovery process once their device and sign-in are cleared.
>
> ### Related evidence
>
> 1. **14:02 UTC · Teams.** An external account contacted the employee and claimed to be from the help desk.
> 2. **14:06 UTC · Remote-control activity.** The employee granted screen control to the external contact.
> 3. **14:08–14:10 UTC · Endpoint activity.** Several suspicious files were downloaded in a terminal session. The download alerts are grouped in the incident record.
> 4. **14:11–14:13 UTC · File-share activity.** The downloaded files were copied to two company shares. The related file-write alerts are grouped by destination.
>
> ### Escalation status
>
> Primary on-call paged. Page the backup if the alert goes unacknowledged within the configured five-to-ten-minute window.

## Give the engineer enough evidence to verify the story

I’d link each line of the timeline to its original alerts or logs. The engineer can read the whole sequence in a few seconds and still open the evidence if they need to check a timestamp, identify a file, or see exactly which share was involved. Microsoft Defender already groups alerts into incidents and provides timelines and evidence. AI can help turn that material into a handoff that tells the engineer where to start. [Microsoft Defender incident documentation](https://learn.microsoft.com/en-us/defender-xdr/incidents-overview)

I’d also keep confidence and severity separate. The evidence gave us good reason to treat the account and workstation as compromised. The possibility of ransomware made the incident urgent, even though we hadn’t seen encryption. A percentage like 90% would tell me less than those two facts.

I’ve also seen what happens when ransomware has already taken hold. While working a weekend shift on the service desk at DYOPATH, I received a call from a user who couldn’t open their PowerPoint presentations. Less than ten minutes later, I was on the phone with our on-call engineer explaining that I’d found the same unfamiliar file extension across multiple users’ home drives and shared folders. It took weeks for the customer to return to normal operations.

That experience is why I’d also want the AI to explain how widespread the problem appears to be. Is this happening on one employee’s laptop? Are other employees reporting similar issues? How many file shares are showing signs of encryption? What parts of the environment haven’t been checked yet?

For a suspicious download, the alert could include a VirusTotal hash lookup. If an engineer needs to examine a company file that might have been affected by encryption, I’d use an approved internal sandbox or private scanning service permitted to handle that data. [VirusTotal Private Scanning documentation](https://docs.virustotal.com/docs/private-scanning)

## Decide who can take each action before an alert arrives

I’d let a preapproved policy temporarily disable a compromised employee account, even if it belongs to the CEO. The engineer should see which actions succeeded and which still need verification. For example, a session revocation request can be accepted before every application has actually ended the user’s access. That distinction matters when deciding whether it’s safe to restore the account. [Microsoft Entra emergency access revocation](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access)

I’d leave wider decisions, like cutting off VPN access or shutting down major file shares, to the incident lead. If evidence of active encryption appears, the system should page the lead immediately and report which systems appear affected. That gives the lead a starting point for coordinating containment. [CISA ransomware response checklist](https://www.cisa.gov/sites/default/files/2025-03/StopRansomware-Guide%20508.pdf#page=21)

I’d page the primary on-call engineer right away and track who acknowledges the alert in the incident record. If the backup page also goes unanswered, a call desk can work through the emergency roster. A phone call is especially valuable when the systems people normally use to coordinate could be affected.

## Test the alert with the people who get paged

Give the mock alert to an on-call engineer and ask what they’d do first. Could they tell which actions had already happened? Did they know how to reach the employee? Could they find the original evidence without searching through several dashboards?

I’d time how long it takes them to acknowledge the alert and decide on their first action. Then I’d ask one question: “What did you need to know right then that the alert didn’t tell you?” Their answer is what I’d change before the next drill.
