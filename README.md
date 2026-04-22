# 🔥 Inferno Test Dashboard

A lightweight, single-page dashboard for running [Inferno](https://inferno-framework.github.io/) SMART App Launch tests ad hoc and watching results live.

![Status](https://img.shields.io/badge/status-alpha-orange)

## Features

- **Suite selector** — auto-populated from the Inferno API
- **Configuration panel** — pre-filled with sensible defaults (FHIR URL, auth, client creds)
- **Sequential test runner** — creates a session and runs each test group one by one
- **Live progress bar** — X/Total with pass/fail/skip badges
- **Per-test status** — ✅ pass / ❌ fail / ⚠️ skip / 🔄 running / ⬜ waiting
- **Collapsible error details** on failures
- **Activity log** — timestamped events as tests run
- **Stop button** — abort after the current group finishes

## Requirements

- **Inferno CE** running locally (default: `http://localhost` on port 80)
- **Node.js** 18+ (for the proxy server)

## Quick Start

```bash
# Clone
git clone https://github.com/seanMcKenzie/inferno-dashboard.git
cd inferno-dashboard

# Start the proxy server (avoids CORS issues)
node server.js

# Open in browser
open http://localhost:3456
```

The proxy serves `index.html` at the root and forwards all `/api/*` requests to Inferno at `localhost:80`.

## Direct File Usage (no proxy)

If Inferno is configured to allow CORS from `file://` origins (unlikely), you can open `index.html` directly in a browser. In practice, **use the Node proxy**.

## Configuration Defaults

| Field | Default |
|-------|---------|
| FHIR Server URL | `https://fhir.quorum-md.com/fhir` |
| Auth Server URL | `https://auth.quorum-md.com/realms/smart` |
| Client ID | `smart_inferno_client` |
| Client Secret | `smart_inferno_secret_staging_2026` |
| Test Suite | `smart_stu2` |
| Auth Type | Confidential Symmetric |

All values are editable in the UI before running tests.

## How It Works

1. Fetches available test suites from `GET /api/test_suites`
2. On "Run Tests", creates a session via `POST /api/test_sessions`
3. Runs each leaf test group sequentially via `POST /api/test_sessions/:id/test_runs`
4. Polls `GET /api/test_runs/:id` every 2s until each group completes
5. Aggregates results from `GET /api/test_sessions/:id` and updates the UI

## Tech Stack

- Pure HTML + vanilla JavaScript (no frameworks, no build step)
- Node.js `http` module for the proxy (zero dependencies)
- Fetch API for all HTTP calls

## License

MIT
