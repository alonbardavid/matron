---
title: Architecture
parent: Getting started
nav_order: 3
---

# Architecture

![The router in the main Worker sends a request to main or to a branch's Preview Worker, each with its own D1](../architecture.svg)

- **Main Worker.** Three parts in one Worker:
  - **Router**: signs members in and sends each request to main or to a branch.
  - **Application**: the household app, as it is on main.
  - **Builder**: a Durable Object that runs builds in its container.
- **Production D1.** Router tables (users, sessions, branches, builds) and app tables (calendar, lists, files, reminders).
- **Builder container.** The coding agent (Claude Code), the tests and wrangler. It pushes code and deploys.
- **Artifacts.** The deployment's own git repository, main and branches: the source of truth for its code.
- **Preview Worker.** One per branch: the application alone, running the branch's code on a clone of the database.
- **R2.** Uploaded files, one prefix per branch.
- **AI Gateway.** Every model call: planner, builder, assistant.

In depth, on GitHub:

- [Router and builder](https://github.com/alonbardavid/matron/blob/main/docs/router-architecture.md)
- [Application](https://github.com/alonbardavid/matron/blob/main/docs/app-architecture.md)
- [The self-releasing pattern](https://github.com/cloudflare/self-releasing-guide)
