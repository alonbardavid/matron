---
title: Managing containers
parent: Administration
nav_order: 6
---

# Managing containers

A [build](../builds.md) runs in a container on Cloudflare. Containers cost money while they run, so Matron stops them when they are not needed. Owners see them on **Troubleshooting**, under **Containers**: each one's state, how long it has run, its last activity, and what it cost at most, at list prices.

## When a container stops

A container stops on its own:

- when its build ends, or
- after five idle minutes, when it waits for an answer or has failed.

Its workspace is saved first, and restored for the next request in the same chat.

## Stopping a container

**Stop** stops one container and **Stop all** every one of them. The workspace is saved first. A run in progress waits for the next message in its chat.

**Show stopped** adds the containers that have ended.

## Updating the builder image

Matron reuses the builder image of its last deploy from a terminal. A change to the builder, which only an [upgrade](upgrading.md) brings, needs that deploy again.

1. Take the deployment's code into a checkout. Its repository is in Artifacts, named after the Worker:

   ```sh
   wrangler() { pnpm --filter @app/backend exec wrangler "$@"; }
   remote=$(wrangler artifacts repos get <worker> --namespace <worker> --json | jq -r .remote)
   token=$(wrangler artifacts repos issue-token <worker> --namespace <worker> --scope read --ttl 900 --json | jq -r .plaintext)
   git -c http.extraHeader="Authorization: Bearer $token" pull "$remote" main
   ```

2. Start Docker and deploy, with the flags of the first deploy:

   ```sh
   pnpm install
   pnpm run deploy --name <worker>
   ```
