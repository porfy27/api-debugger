# API Incident Lab

A React + TypeScript portfolio prototype for reproducing API failure scenarios, inspecting HTTP responses, and practicing incident triage. Created with AI assistance as a learning project.

## Run locally

Requires Node.js 22 and npm.

```sh
npm install
npm test
npm run dev
```

Open the URL printed by Vite. Run `npm run build` to type-check and produce the static site.

## Features

- Offline simulations of 200, 401, 429 and 500 responses.
- Optional live GET/HEAD requests to authorized public HTTPS endpoints.
- HTTP status, observed latency, selected response headers and bounded response preview.
- Rule-based troubleshooting recommendations and session incident history.
- Ten-second timeout, no credential forwarding and blocked redirects.

## Architecture

`src/main.tsx` handles React state, the interface, browser Fetch API logic and session history. `src/diagnose.ts` contains pure TypeScript functions for URL validation, simulation and diagnostic guidance. Node tests cover the logic and GitHub Actions runs tests and the build.

## Debugging exercise

Run a 401 simulation and explain authentication versus authorization (401 versus 403). Run a 429 simulation and inspect Retry-After. Run a 500 simulation and explain why observed latency does not itself establish root cause. Add a 404 scenario and a regression test.

## Limitations and safe usage

This is a browser-only teaching tool, not production monitoring. Simulated values are fictional; live calls depend on browser CORS and network permissions. There is no authenticated API testing, continuous monitoring, backend or live LLM. Use only public endpoints you are authorized to test; never enter credentials, private URLs or customer data. Response previews remain in memory. Future work includes a securely designed backend, incident persistence, structured logs and end-to-end tests.
