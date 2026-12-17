---
"@promptsurface/express": minor
---

Renamed from `@doclight/express` to `@promptsurface/express` (Doclight is now PromptSurface). Use promptSurfaceMiddleware in place of doclightMiddleware. The default session header is now x-promptsurface-session-id; x-doclight-session-id is still read. The default ingest endpoint is now `https://ingest.promptsurface.com`; the old host keeps being served.
