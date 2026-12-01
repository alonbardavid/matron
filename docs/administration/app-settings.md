---
title: App settings
parent: Administration
nav_order: 2
---

# App settings

**App settings** is where an owner chooses the models and connects the household's Google services.

## Models

| Setting             | Used by                                                 |
| ------------------- | ------------------------------------------------------- |
| **Builder model**   | The planner and the builder of a [build](../builds.md). |
| **Assistant model** | The [assistant](../features/assistant.md).              |

Both are Anthropic models, reached through the [AI Gateway](configuring-cloudflare.md#ai-gateway).

## Google Calendar app

Members can [connect their Google Calendar](../features/google-calendar.md) once the household has its own Google OAuth app.

1. In the [Google Cloud console](https://console.cloud.google.com/apis/credentials), enable the Google Calendar API for a project.
2. On the OAuth consent screen, add the scope `calendar.readonly`.
3. Create an OAuth client ID of type Web application. Give it the authorized redirect URI that App settings shows.
4. Paste the client ID and the client secret into App settings and press **Save Google app**.

{: .warning }
While the Google app is in Testing, every member must be added to it as a test user, and Google expires their connections after 7 days. Publish the app to keep them.

## Google Places key

With a Places key, the calendar suggests places as a member types a [location](../features/calendar.md#locations).

1. In the [Google Cloud console](https://console.cloud.google.com/apis/library/places.googleapis.com), enable Places API (New) for a project. Google asks for a billing account, even within its free monthly use.
2. Under Credentials, create an API key and restrict it to Places API (New). Leave the website restriction off.
3. Paste the key into App settings and press **Save Places key**.

{: .note }
What members type in a location goes to Google.

## Saving a Google setting

- Saving or removing one deploys Matron again. It takes a moment and can interrupt a running build.
- A branch gets the change the next time it is built.
- It needs the app's [API token](configuring-cloudflare.md#api-token).
- A saved secret shows only its first characters. **Replace** takes a new one.
