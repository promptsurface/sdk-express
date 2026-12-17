# Changelog

## 0.2.0

### Minor Changes

- 44ba9be: Renamed from `@doclight/express` to `@promptsurface/express` (Doclight is now PromptSurface). Use promptSurfaceMiddleware in place of doclightMiddleware. The default session header is now x-promptsurface-session-id; x-doclight-session-id is still read. The default ingest endpoint is now `https://ingest.promptsurface.com`; the old host keeps being served.

## Unreleased

- Release Please configuration and release runbook (workflow swap pending trusted maintainer).

- Middleware exposes bounded `flush()` / `shutdown()`.
- `pnpm validate:consumer`: packed-tarball consumer validation (Express 4/5, ESM/CJS); runnable example and integration skill.
- Agent-only collection by default (`express.collect`: `agents` | `all` | `none`); conservative bot User-Agent classification marked observed/untrusted.
- Exactly one event per request across finish/close/error; aborted connections are `cancelled`.
- Bounded session/agent headers, sanitized referrer origin, hardened route sanitization.
