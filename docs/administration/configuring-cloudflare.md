---
title: Configuring Cloudflare
parent: Administration
nav_order: 3
---

# Configuring Cloudflare

Matron lives in one Cloudflare account. This page covers what it needs there: an API token, access to the models, and optionally a domain of its own. It ends with a reference of the Worker's variables and secrets.

## API token

Matron keeps one Cloudflare API token, as a secret of its Worker. It builds, deploys and reaches the models with it.

{: .note }
Without a token the app runs, and builds are off.

### Creating the token

Create it at <https://dash.cloudflare.com/profile/api-tokens>, with these permissions and no others:

| Permission                          | For                                                                         |
| ----------------------------------- | --------------------------------------------------------------------------- |
| Account / Workers Scripts / Edit    | Deploying branches and production; saving Google settings.                  |
| Account / D1 / Edit                 | Branch databases, reverts, the Databases tab.                               |
| Account / AI Gateway / Run          | The planner, the builder and the assistant.                                 |
| Account / Workers Containers / Edit | Production deploys, which set up the builder container; the Containers tab. |
| Account / Workers R2 Storage / Edit | Deleting a branch's files when it ends.                                     |

A build that is refused with "No access to the specified resource" has a token without Workers Scripts / Edit.

### Giving it to the app

The first deploy takes the token from `WORKER_API_TOKEN`: see [Installation](../overview/installation.md). To replace it later, deploy again with the variable set:

```sh
export WORKER_API_TOKEN=...
pnpm run deploy --name <worker>
```

## AI Gateway

Every model call goes through the account's `default` AI Gateway, with the app's token. There is no Anthropic key on the Worker.

To give the gateway access to Anthropic, open the Cloudflare dashboard, go to AI, AI Gateway, `default`, and either enable Unified Billing or store an Anthropic key under Provider Keys.

{: .note }
The gateway is created by the app's first request to a model. If it is not there yet, come back after that request.

## Custom domain

To serve Matron from your own domain:

- Deploy with `--origin https://your.domain`, this time and every time after.
- Add the domain to the Worker in the Cloudflare dashboard. The deploy does not do this.

## Variables and secrets

Everything the Worker's settings list in the Cloudflare dashboard, under Variables and Secrets. You set four of them; the rest are automatic.

| Name                                       | Kind     | For                                                                | Set                                                  |
| ------------------------------------------ | -------- | ------------------------------------------------------------------ | ---------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`                     | Secret   | The [API token](#api-token).                                       | By you: `WORKER_API_TOKEN` at a deploy.              |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Secret   | The Google Calendar import.                                        | By you: [App settings](app-settings.md).             |
| `GOOGLE_PLACES_API_KEY`                    | Secret   | Location suggestions.                                              | By you: App settings.                                |
| `BETTER_AUTH_SECRET`                       | Secret   | Signing members' sign-ins.                                         | Automatic, at the first deploy.                      |
| `SIGNING_KEY`                              | Secret   | Signing who a request is from, between the router and the app.     | Automatic, at the first deploy.                      |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`    | Secret   | The key pair that sends [reminders](../features/reminders.md).     | Automatic, at the first deploy.                      |
| `APP_ORIGIN`                               | Variable | The app's address: sign-in, links, Google's redirect.              | Automatic, at every deploy. `--origin` overrides it. |
| `WORKER_NAME`                              | Variable | The name of the Worker and of its database, bucket and repository. | Automatic, at every deploy: `matron`, or `--name`.   |
| `CLOUDFLARE_ACCOUNT_ID`                    | Variable | The account its Cloudflare calls and the AI Gateway belong to.     | Automatic, at every deploy.                          |
| `WORKER_ROLE`                              | Variable | `router` on production, `application` on a branch.                 | Automatic, at every deploy.                          |
| `BUILDER_IMAGE`                            | Variable | The builder image in use.                                          | Automatic, at every deploy.                          |
| `NODE_ENV`                                 | Variable | Always `production`.                                               | Automatic, at every deploy.                          |

Good to know:

- The automatic secrets are made once, and later deploys keep them.
- Do not replace the push key pair: a new one unsubscribes every device.
- A branch gets every variable, and every secret but the push key pair.

### Setting a secret by hand

Set it in both places, or branches lack it:

```sh
wrangler secret put <NAME> --name <worker>
wrangler preview base-config secret put <NAME> --worker-name <worker>
```

A deploy also reads a few variables from your shell: see [the deploy reference](https://github.com/alonbardavid/matron/blob/main/docs/deployment.md#what-pnpm-run-deploy-does) on GitHub.
