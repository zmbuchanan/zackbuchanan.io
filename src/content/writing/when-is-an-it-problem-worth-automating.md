---
title: "When Is an IT Problem Worth Automating?"
description: "How I used PowerShell to restore access to more than 5,000 files after a migration, and what the incident taught me about when to automate IT work."
category: Systems Engineering
published: "2026-12-13"
draft: false
keywords: [IT automation, PowerShell, file share migration, Windows file paths]
relatedWork: [file-share]
cover:
  src: "./images/when-is-an-it-problem-worth-automating.png"
  alt: "Stacks of PDF documents marked with red Xs, with one unmarked PDF standing apart."
---

Two engineers at CNOOC Petroleum USA reached out after checking with each other. Both were getting the same message when they tried to open files. “Access Denied.” Within an hour, we realized the engineering team couldn’t review partner documentation for almost any of our wells.

I signed in to the file server as a domain admin and tried opening a file myself. Same message. I couldn’t edit or rename it either. Then I tried opening a copy on my desktop, and it worked. I put a copy named `test.pdf` back on the share. That opened too.

The migration had rearranged folders, and some files now sat much deeper in the share. Their names were already long. Together, the folder names and the filename made a path too long for the tools we were using. A shorter name gave the same document a path the tools could handle. [Microsoft’s guide to Windows path-length limits](https://learn.microsoft.com/en-us/windows/win32/fileio/maximum-file-path-limitation)

Some of the engineers were already talking about asking our partners to reorganize and resend the documents. More than 5,000 files were affected, spread across a 20 PB share that held a few million files. I could fix a folder when someone called. The next engineer who needed a document from a rarely used well folder would still have to wait for us.

## Finding a rule we could trust

The filenames looked intimidating at first, but they all followed almost the same format. Each section held a different detail, and an exclamation mark separated one section from the next. The engineers helped me decide which details they needed to recognize a file and what order they should stay in. A made-up example shows the difference.

```text
Document!Completion!Partner!Downtown!Houston!Texas!UnitedStates!GulfRegion!FieldEngineering!Well21!.pdf
Downtown!Houston!Well21!.pdf
```

I wrote a regular expression to recognize that naming pattern in PowerShell. The filename also had to be longer than 80 characters. Very few filenames on the share were that long, and the format narrowed the search further. We wanted to shorten every file that matched those rules, even if it still opened. That gave us some room if a folder moved or got a longer name later.

The rename itself needed a workaround. I mapped the affected subfolder directly to a drive letter, so I could reach a file as `Z:\filename.pdf` without going through the full network path. The script did the renames through that shorter path, then removed the drive mapping. A CSV recorded the old and new filenames, when the script attempted each rename, and whether it succeeded.

## Start with one file

I started with one mapped drive and one file. Then I added a subfolder, then several. I tested folders that contained a file the script should rename alongside one it should leave alone. It was much easier to see which part was wrong when there were only two files to check.

Before changing files on the share, I ran a read-only search and gave the engineers a list of the folders it found. A few locations looked strange. When we checked them, we found copies of the well documents that had landed there at some point. I also ran the rename on local copies of dozens of folders and checked the results. When some files still wouldn’t open, I checked the originals and found the same problems there.

For the first day or two, I asked the engineers which folders they needed to get back to work. I made copies and ran the script on roughly 10 to 20 priority folders. I checked the results and asked the engineers to open the documents they needed. Once those folders were back in use and the calls slowed down, I expanded the rollout to the rest of the share.

If I did it again, I’d preview the full old and new paths before changing anything. I’d also skip and log any rename where the destination already existed or two files would get the same name. Finally, I’d use the CSV to test undoing one rename before I trusted it as a way to recover from a mistake.

## When the script can’t tell what happened

At Universal Plant Services, we had an automation that treated an inactive laptop as a sign that it was no longer in use. The automation looked up the person assigned to the laptop, disabled their account, and removed the laptop from the domain.

That rule missed how people actually worked. An office employee might sign in every day. A contractor at a plant or refinery could go two months without turning on the laptop and still need it on their next assignment. We’d hear from people who came back and couldn’t sign in.

Finance needed to know which laptops were out of use so it could take them off the books. I had the depot send Finance regular updates about returned laptops that were no longer being used. The depot could confirm what had happened to a laptop. The inactivity report only gave us the time since its last recorded activity.

## What I ask before I automate

**How much time is this costing, and who’s waiting?** A task that takes a couple of minutes can add up if several people do it dozens of times a day. A one-time repair can justify a script when thousands of files are involved and an entire team is stuck.

**How often do the steps change?** If someone saves one PDF from an email to SharePoint every month, I’d probably leave it alone. I’d give it another look if it was a compliance report that had arrived in the same format for ten years and would keep coming. I’d also ask what happens if somebody misses it.

**Can I tell when the rule should apply?** I like to watch someone do the work and write down every time they say “except when.” At CNOOC, the engineers could explain which parts of a filename mattered. At Universal Plant Services, the depot knew which laptops had actually come out of use. The people who do the work can usually tell you where a rule will break.

If I had an afternoon to make the call, I’d watch someone do the task, time it, and ask how often it comes up and what happens if someone gets it wrong. If the work is worth automating, I’d start with the smallest step I can test and have the people who depend on it try the result. For the file share, that first step was getting one document open again.
