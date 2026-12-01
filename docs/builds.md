---
title: Builds
nav_order: 4
---

# Builds

Changing the app from inside it. For owners and admins.

![The Builds page on a branch: one build, ready, with Chat, Abandon, Review and Merge](images/builds.png)

1. **Ask.** The Build button opens the build chat. Describe the change.
   - A planner writes a plan.
   - When the request says enough, the build starts at once. Otherwise the planner asks what is open and waits for a yes.
   - A message can carry pictures and files.
2. **Build.** A coding agent makes the change on a branch and deploys it beside the app, with its own copy of the household's data.
   - Usually five to ten minutes.
   - The chat shows the progress, then gives a link.
3. **Try.** The link, or the branch switcher, opens the app on the branch.
   - Data changed on a branch is not kept.
   - The same chat takes further requests for that change.
4. **Review** (owners). The branch's code: the builder's summary, the change in groups, and each file's diff. Questions about the code are answered there.
5. **Merge** (owners). Releases the branch for everyone.
   - Every test runs first. If one fails, nothing changes.
   - When main has moved since the branch started, Update comes first: the builder brings the branch up to date.
6. **Abandon.** Discards the branch's code and data. For owners, and the admin who asked for the change.

- **The Builds page** lists the build chats. A new build starts from main.
- **After a merge:** [reverting](troubleshooting/managing-branches.md#revert), and [upgrading Matron itself](troubleshooting/upgrading.md).
