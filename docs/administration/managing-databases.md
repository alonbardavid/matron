---
title: Managing databases
parent: Administration
nav_order: 4
---

# Managing databases

Matron keeps its data in Cloudflare D1. Production has one database, and every open [branch](../builds.md) has a clone of it.

| Database   | Holds                                                               | Lives                                                    |
| ---------- | ------------------------------------------------------------------- | -------------------------------------------------------- |
| Production | The household's data, and the users, sign-ins, branches and builds. | As long as the deployment. It is named after the Worker. |
| A branch's | A clone of production, taken when the branch is built.              | Until the branch is merged or abandoned.                 |

Owners see them all on **Troubleshooting**, under **Databases**.

## Checking the size

Each database shows its size against the most a D1 database may hold. It turns yellow past half and red past four fifths.

## Deleting a leftover database

**Delete** removes a branch's database, such as one left behind by a branch that no longer exists. Production cannot be deleted here.

{: .warning }
A branch that is still open loses its data.

## Restoring production

Production is restored by [reverting a merge](managing-branches.md#reverting-a-merge).
