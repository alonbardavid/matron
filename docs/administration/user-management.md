---
title: User management
parent: Administration
nav_order: 1
---

# User management

A Matron deployment is a closed group. Nobody signs up: an owner or an admin adds each member, and there are no pages for people outside the household.

![The Users page](https://raw.githubusercontent.com/alonbardavid/matron/docs-assets/users.png)

## Adding a member

On **Users**, press **Add user** and fill in a name, an email, a password and a role. Pass the email and the password on; the member can change the password in their [settings](../features/account.md).

## Roles

Every member has one role.

| Role   | Adds                                                                                                                                                                                                              |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Member | Every [feature](../features/index.md).                                                                                                                                                                            |
| Admin  | Managing users, asking for [changes to the app](../builds.md) and trying them on a branch.                                                                                                                        |
| Owner  | Reviewing and merging a branch, the [app settings](app-settings.md), and the Troubleshooting page: [databases](managing-databases.md), [branches](managing-branches.md) and [containers](managing-containers.md). |

A role does not open other people's data. An owner sees only the events and lists they made or were given, like everyone else.

## Changing a role or removing a member

Both are done from the member's row on **Users**. An admin cannot change or remove an owner.
