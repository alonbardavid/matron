---
title: Configuration
parent: Management
nav_order: 2
---

# Configuration

The App settings page, for owners.

- **Builder model.** The Anthropic model the planner and the builder use.
- **Assistant model.** The Anthropic model the assistant answers with.
- **Google Calendar.** The household's own Google OAuth app, for the [calendar import](../application/calendar.md).
  - Needs a Google Cloud project with the Google Calendar API, the `calendar.readonly` scope, and a Web application OAuth client.
  - The page lists the steps and gives the redirect URI.
  - While the Google app is in Testing, connections expire after 7 days. Publish it to keep them.
- **Google Places.** An API key, for location suggestions in events.
  - Needs Places API (New), which asks for a billing account. The page lists the steps.
  - What is typed in a location goes to Google.
- **Secrets** are never shown again in full.
- **Saving a Google setting** deploys Matron again. It takes a moment and can interrupt a running build. A branch gets the change the next time it is built.
- Google settings need the app's [API token](../troubleshooting/configuring-cloudflare.md#api-token).
