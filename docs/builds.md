---
title: Builds
nav_order: 3
---

# Builds

A build changes Matron itself. You describe a change in a chat, a coding agent builds it on a branch, you try it with a copy of the household's data, and an owner merges it for everyone.

Builds are for owners and admins.

![The Builds page on a branch: one build, ready, with Chat, Abandon, Review and Merge](https://raw.githubusercontent.com/alonbardavid/matron/docs-assets/builds.png)

## Asking for a change

Press **Build**, on any page, and describe the change. A message can carry pictures and files.

A planner turns the request into a plan. When the request says enough, the build starts at once. Otherwise the planner asks what is still open and waits for your yes.

{: .note }
A new build starts from main. Switch to main first.

## While it builds

The coding agent makes the change on a branch and deploys it beside the app. This usually takes five to ten minutes. The chat shows the progress, then gives a link.

## Trying the branch

Open the link, or pick the branch in the branch switcher. The app reloads on the branch, with its own copy of the household's data.

- Data changed on a branch is not kept.
- The same chat takes further requests for that change.

## Reviewing the code

Owners can press **Review** to read what the builder wrote: its summary, the change in groups, and each file's diff. **Ask about the code** answers questions about it.

## Merging

**Merge** releases the branch for everyone. Only owners merge.

- Every test runs first. If one fails, nothing changes.
- When main has moved since the branch started, **Update** takes Merge's place. The builder brings the branch up to date, and then it can be merged.

## Abandoning

**Abandon** discards the branch's code and data. Owners can abandon any branch; an admin, the ones they asked for.

## After a merge

- [Reverting a merge](administration/managing-branches.md#reverting-a-merge)
- [Upgrading Matron itself](administration/upgrading.md)
