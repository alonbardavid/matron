---
title: User management
parent: Management
nav_order: 1
---

# User management

- **A closed group.** Nobody signs up, and there are no pages for people outside the household.
- **The Users page** (owners and admins):
  - Add a member: name, email, password, role.
  - Change a role, or remove a member. An admin cannot do either to an owner.

![The Users page](../images/users.png)

## Roles

Every member has one role.

| Role   | Pages                                    | May                                                                                                                            |
| ------ | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| member | Calendar, Lists, Conversations, Settings | Use the app.                                                                                                                   |
| admin  | Also Users and Builds                    | Also manage members, ask for [changes to the app](../builds.md) and try them on a branch.                                      |
| owner  | Also App settings and Troubleshooting    | Also read a branch's code, merge it, set the [app settings](configuration.md) and [troubleshoot](../troubleshooting/index.md). |

Using the app is the same for every role: an owner sees only the events and lists they made or were given.
