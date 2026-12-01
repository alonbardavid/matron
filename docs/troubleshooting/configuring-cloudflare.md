---
title: Configuring Cloudflare
parent: Troubleshooting
nav_order: 1
---

# Configuring Cloudflare

## API token

The app keeps one Cloudflare API token, as a secret of its Worker. It builds, deploys and reaches the models with it.

- **Create it** at <https://dash.cloudflare.com/profile/api-tokens>, with these permissions and no others:

  | Permission                          | For                                                                         |
  | ----------------------------------- | --------------------------------------------------------------------------- |
  | Account / Workers Scripts / Edit    | Deploying branches and production; saving Google settings.                  |
  | Account / D1 / Edit                 | Branch databases, reverts, the Databases tab.                               |
  | Account / AI Gateway / Run          | The planner, the builder and the assistant.                                 |
  | Account / Workers Containers / Edit | Production deploys, which set up the builder container; the Containers tab. |
  | Account / Workers R2 Storage / Edit | Deleting a branch's files when it ends.                                     |

- **A build refused** with "No access to the specified resource" lacks Workers Scripts / Edit.
- **Give it** to the first deploy as `WORKER_API_TOKEN`: see [Installation](../getting-started/installation.md).
- **Replace it** by deploying again with the variable set:

  ```sh
  export WORKER_API_TOKEN=...
  pnpm run deploy --name <worker>
  ```

- **Without one** the app runs and cannot build.

## AI Gateway

Every model call goes through the account's `default` AI Gateway, with the app's token. There is no Anthropic key on the Worker.

- In the Cloudflare dashboard, under AI, AI Gateway, `default`: enable Unified Billing, or store an Anthropic key under Provider Keys.
- The gateway is created by the app's first request to a model. If it is not there yet, come back after that request.

## Custom domain

- Deploy with `--origin https://your.domain`, every time.
- Add the domain to the Worker in the dashboard. The deploy does not.

## Variables and secrets

What the Worker's settings list in the dashboard, under Variables and Secrets.

| Name                                       | Kind     | For                                                                   | Set                                                     |
| ------------------------------------------ | -------- | --------------------------------------------------------------------- | ------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`                     | Secret   | The [API token](#api-token).                                          | By you: `WORKER_API_TOKEN` at a deploy.                 |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Secret   | The Google Calendar import.                                           | By you: [App settings](../management/configuration.md). |
| `GOOGLE_PLACES_API_KEY`                    | Secret   | Location suggestions.                                                 | By you: App settings.                                   |
| `BETTER_AUTH_SECRET`                       | Secret   | Signing members' sign-ins.                                            | Automatic, at the first deploy.                         |
| `SIGNING_KEY`                              | Secret   | Signing who a request is from, between the router and the app.        | Automatic, at the first deploy.                         |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`    | Secret   | The key pair that sends [reminders](../application/pwa.md#reminders). | Automatic, at the first deploy.                         |
| `APP_ORIGIN`                               | Variable | The app's address: sign-in, links, Google's redirect.                 | Automatic, at every deploy. `--origin` overrides it.    |
| `WORKER_NAME`                              | Variable | The name of the Worker and of its database, bucket and repository.    | Automatic, at every deploy: `matron`, or `--name`.      |
| `CLOUDFLARE_ACCOUNT_ID`                    | Variable | The account its Cloudflare calls and the AI Gateway belong to.        | Automatic, at every deploy.                             |
| `WORKER_ROLE`                              | Variable | `router` on production, `application` on a branch.                    | Automatic, at every deploy.                             |
| `BUILDER_IMAGE`                            | Variable | The builder image in use.                                             | Automatic, at every deploy.                             |
| `NODE_ENV`                                 | Variable | Always `production`.                                                  | Automatic, at every deploy.                             |

- **Automatic secrets** are made once. Later deploys keep them.
- **A new push key pair** unsubscribes every device. Do not replace it.
- **Branches** get every variable, and every secret but the push key pair.
- **A secret set by hand** goes in both places, or branches lack it:

  ```sh
  wrangler secret put <NAME> --name <worker>
  wrangler preview base-config secret put <NAME> --worker-name <worker>
  ```

- [What a deploy reads from your shell](https://github.com/alonbardavid/matron/blob/main/docs/deployment.md#what-pnpm-run-deploy-does).
