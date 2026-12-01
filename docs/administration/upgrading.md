---
title: Upgrading
parent: Administration
nav_order: 7
---

# Upgrading

A deployment's code began as a copy of [Matron's repository](https://github.com/alonbardavid/matron), the upstream. Since then the two have gone their own ways: the household builds its changes, and upstream gets new versions. An upgrade merges upstream's newer version into the deployment, as a [build](../builds.md) like any other.

## Upgrading the app

1. On **Troubleshooting**, under **Branches**, press **Check updates**.
2. When upstream has updates, press **Merge into a new branch**. A build starts with its plan already written.
3. Try the branch, then merge it.

One upgrade is open at a time.

## Conflicts with your own changes

Where upstream and the household changed the same code, the builder keeps both sides. For the build and deploy tooling it takes upstream's version.

## When the upgrade changes the builder

The chat says so. That part of the upgrade applies after the next [deploy from a terminal](managing-containers.md#updating-the-builder-image).
