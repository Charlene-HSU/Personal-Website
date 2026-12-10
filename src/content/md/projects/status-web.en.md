## What it does

- The public page shows overall status, 90-day uptime per service, incidents and scheduled maintenance, in both languages.
- A login-only dashboard shows nodes, workloads, events and health checks live.

## How it works

One Go binary runs three roles. Only the `collector` can read the cluster; the public API serves public-safe data only, and the page marks data as stale when observations stop.
