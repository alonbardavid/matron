# Matron

> [!WARNING]
> This is a POC and not production ready. Expect bugs and frequent breaking changes. Use at your own risk.

A self-releasing family organizer app (A.K.A household manager) where you can manage your family's calendar events and tasks.      

[Docs](https://alonbardavid.github.io/matron)    
Matron is unique in that it is both the app you use and the coding agent that lets you customize the program to fit your needs.    
Matron can deploy changes to itself upon request, and you can review the changes in the app itself.

https://github.com/user-attachments/assets/3ed03702-e299-4a86-97f8-d64aade773f2

Matron runs as one Cloudflare Worker provisioned automatically with all the resources it requires via cloudflare.    
It uses:    
* Cloudflare artifact to keep the code alongside the app itself
* Cloudflare containers to run claude code and deploy changes to the code to the worker and artifact
* Cloudflare worker previews to route and expose multiple branches of the app 
* Cloudflare AI Gateway to connect to claude
* Cloudflare D1 to keep the data and fork off clones for different branches

![Matron's architecture: the main Worker's router sends a request to main or to a branch's Preview Worker, each with its own D1](docs/architecture.svg)

Documentation for the app can be found in [the docs](https://alonbardavid.github.io/matron/).    
The baseline of how self-releasing apps work can be found in [self-releasing-guide](https://github.com/cloudflare/self-releasing-guide).    
Code architecture and related docs can be found in [app architecture](docs/app-architecture.md), [router architecture](docs/router-architecture.md) and [deployment](docs/deployment.md).

## Requirements

- A Cloudflare account on the Workers Paid plan.
- Anthropic api access through cloudflare AI Gateway (either through unified billing or provider keys) 
- Local development environment for first deploy with wrangler, node and docker

## Installation

Installing Matron means deploying it once from your machine. After that the app releases its own changes.

1. Clone the repository and install its dependencies (Node 22+ and pnpm 10+):

   ```sh
   git clone https://github.com/alonbardavid/matron.git
   cd matron
   pnpm install
   ```

2. Sign in to your Cloudflare account with wrangler. The deploy runs with this login:

   ```sh
   pnpm --filter @app/backend exec wrangler login
   ```

3. Create a Cloudflare API token for the app itself at <https://dash.cloudflare.com/profile/api-tokens>
   with the permissions listed in [Configuring Cloudflare](docs/administration/configuring-cloudflare.md#api-token),
   and export it for the first deploy:

   ```sh
   export WORKER_API_TOKEN=...
   ```

   The token is stored on the Worker as a secret. The app deploys its own branches and reaches
   Claude with it, so it holds only what the running app needs, not what installing it does.

4. Give the account's `default` AI Gateway access to Anthropic: in the Cloudflare dashboard,
   under AI → AI Gateway → `default`, enable Unified Billing or store an Anthropic key under
   Provider Keys. If the gateway is not there yet, it is created by the app's first request
   to Claude; come back to this step then.

5. Start Docker and deploy:

   ```sh
   pnpm run deploy
   ```

   The first deploy creates everything the app needs (database, bucket, code repository,
   builder image), deploys the Worker, and asks for the owner's email, name and password.
   The Worker is named `matron` unless you pass `--name <worker>`; see
   [docs/deployment.md](docs/deployment.md) for the other flags.

6. Open the URL printed at the end, sign in as the owner, and add the rest of the household
   from user management.

## Develop

```sh
pnpm install
pnpm db:migrate        # local D1
# apps/backend/.dev.vars: CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN, for the planner
pnpm dev               # worker on :8301, SPA on :5173
pnpm test              # Playwright e2e
```

## Deploy

```sh
pnpm run deploy
```
