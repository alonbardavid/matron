---
title: Managing branches
parent: Administration
nav_order: 5
---

# Managing branches

Every [build](../builds.md) works on a branch. Owners see all of them on **Troubleshooting**, under **Branches**: who created each, its status, and when it last changed. **Show archived** adds the merged and the abandoned ones.

From a branch's row:

- **Open** shows the app on a branch that is ready.
- **Session** opens the branch's build chat, where it is merged, updated or abandoned.

## Reverting a merge

**Revert** takes production back to where a merged branch started.

| What | Goes back to                                                        |
| ---- | ------------------------------------------------------------------- |
| Code | The commit the branch started from. Every merge since goes with it. |
| Data | The production database as it was when the branch was created.      |

{: .warning }
Everything written since the branch was created is lost: the household's data, and also users, sign-ins and branches.

The revert's progress shows in the branch's build chat.

## Upgrading

**Check updates** is on this page too. See [Upgrading](upgrading.md).
