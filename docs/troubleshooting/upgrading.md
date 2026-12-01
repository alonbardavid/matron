---
title: Upgrading
parent: Troubleshooting
nav_order: 3
---

# Upgrading

A deployment's code began as a copy of [Matron's repository](https://github.com/alonbardavid/matron), the upstream. Its newer versions are merged like any other change.

1. On Troubleshooting, Branches tab: **Check updates**.
2. When upstream has updates: **Merge into a new branch**. A [build](../builds.md) starts with its plan already written.
3. Try the branch, then merge it.

- One upgrade is open at a time.
- **Conflicts** with the household's own changes: the builder keeps both sides. For the build and deploy tooling it takes upstream's version.
- **The builder itself.** When an upgrade changes it, the chat says so. That part applies after the next [deploy from a terminal](managing-containers.md#updating-the-builder-image).
