---
title: Managing branches
parent: Troubleshooting
nav_order: 4
---

# Managing branches

The Branches tab lists every branch: who created it, its status, and when it last changed. Show archived adds the merged and abandoned ones.

- **Open.** The app on a branch that is ready.
- **Session.** The branch's build chat, where it is merged, updated or abandoned. See [Builds](../builds.md).
- **Check updates.** See [Upgrading](upgrading.md).

## Revert

Takes production back to where a merged branch started.

- **Code.** Main returns to the commit the branch started from. Every merge since goes with it.
- **Data.** The production database is restored to when the branch was created. Everything written since is lost: the household's data, and also users, sign-ins and branches.
- **Progress** shows in the branch's build chat.
