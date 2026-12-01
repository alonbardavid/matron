---
title: Managing databases
parent: Troubleshooting
nav_order: 2
---

# Managing databases

The Databases tab lists the deployment's D1 databases.

- **Production.** One database, named after the Worker. It holds the household's data, and the users, sign-ins, branches and builds.
- **A branch's.** A clone of production, made when the branch is built and removed when it is merged or abandoned.
- **Size.** Shown against the most a database may hold: yellow past half, red past four fifths.
- **Delete.** For a branch's database only, such as one left behind. A branch that is still open loses its data.
- **Restoring production** is done by [reverting a branch](managing-branches.md#revert).
