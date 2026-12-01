---
title: Installation
parent: Getting started
nav_order: 1
---

# Installation

Deploy once from your machine. After that the app releases its own changes.

## Requirements

- A Cloudflare account on the Workers Paid plan.
- Anthropic models through Cloudflare AI Gateway.
- On your machine: Node 22+ and pnpm 10+.
- [Docker](https://docs.docker.com/get-started/get-docker/), installed and running. The deploy builds the builder image with it.

## Steps

1. Clone and install.

   ```sh
   git clone https://github.com/alonbardavid/matron.git
   cd matron
   pnpm install
   ```

2. Sign wrangler in. The deploy runs with this login.

   ```sh
   pnpm --filter @app/backend exec wrangler login
   ```

   Several accounts: also `export CLOUDFLARE_ACCOUNT_ID=...`.

3. Create the app's [API token](../troubleshooting/configuring-cloudflare.md#api-token) and export it.

   ```sh
   export WORKER_API_TOKEN=...
   ```

4. Give the [AI Gateway](../troubleshooting/configuring-cloudflare.md#ai-gateway) access to Anthropic.

5. Start Docker and deploy.

   ```sh
   pnpm run deploy
   ```

   - Creates the database, the file bucket, the code repository and the builder image.
   - Asks for the owner's email, name and password.
   - `--name <worker>` names the Worker (default `matron`).
   - `--origin https://...` sets a [custom domain](../troubleshooting/configuring-cloudflare.md#custom-domain).
   - [Every flag, and what to do when the deploy stops](https://github.com/alonbardavid/matron/blob/main/docs/deployment.md).

6. Open the printed URL, sign in as the owner, and [add the household](../management/user-management.md).
