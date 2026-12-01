---
title: Managing containers
parent: Troubleshooting
nav_order: 5
---

# Managing containers

Builds run in the builder's containers. The Containers tab lists them: state, how long each has run, its last activity, and what it cost at most, at list prices.

- **Stopping on its own.** A container stops when its build ends, or after five idle minutes when it waits for an answer or has failed. Its workspace is saved, and restored for the next request.
- **Stop, Stop all.** The workspace is saved first. A run in progress waits for the next message in its chat.
- **Show stopped** adds the ones that ended.

## Updating the builder image

The app reuses the builder image of its last deploy from a terminal. A change to the builder, which only an [upgrade](upgrading.md) brings, needs that deploy again.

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
