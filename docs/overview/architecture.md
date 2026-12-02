---
title: Architecture
parent: Overview
nav_order: 2
---

# Architecture

Matron runs as one Cloudflare Worker that is router, application and builder at once. A change to the app is built on a branch, which runs as a Preview of the same Worker with its own copy of the database.

![The router in the main Worker sends a request to main or to a branch's Preview Worker, each with its own D1](../architecture.svg)

The diagram shows a request reaching the router, which sends it to the application on main or to a branch's Preview Worker.

## Main Worker

The main Worker has three parts:

1. **Router.** Signs members in and sends each request to main or to a branch.
2. **Application.** The household app, as it is on main.
3. **Builder.** A Durable Object that runs [builds](../builds.md) in a container.

## Branches

A branch is a Preview Worker: the application alone, running the branch's code. It gets a clone of the production database when it is built, so a change can be tried with real data and without touching it.

## Builder container

The container holds the coding agent (Claude Code), the tests and wrangler. It writes the change, pushes it to the repository and deploys the branch. Merging deploys production from it too.

## Storage

| Where     | What                                                                                                   |
| --------- | ------------------------------------------------------------------------------------------------------ |
| D1        | Production: router tables (users, sign-ins, branches, builds) and app tables (calendar, lists, files). |
| Artifacts | The deployment's own git repository, main and branches. It is the source of truth for the app's code.  |
| R2        | Uploaded files, one prefix per branch.                                                                 |

## Models

Every model call (the planner, the builder and the assistant) goes through Cloudflare [AI Gateway](../administration/configuring-cloudflare.md#ai-gateway).

## Further reading

On GitHub:

- [Router and builder](https://github.com/alonbardavid/matron/blob/main/docs/router-architecture.md)
- [Application](https://github.com/alonbardavid/matron/blob/main/docs/app-architecture.md)
- [The self-releasing pattern](https://github.com/cloudflare/self-releasing-guide)
