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
