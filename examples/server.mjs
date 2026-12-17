// Runnable example: PROMPTSURFACE_API_KEY=... PROMPTSURFACE_PROJECT_ID=... node examples/server.mjs
// Requires `pnpm build` (or an installed @promptsurface/express).
import express from "express"
import { promptSurfaceMiddleware } from "../dist/index.mjs"

const promptsurface = promptSurfaceMiddleware({
  apiKey: process.env.PROMPTSURFACE_API_KEY ?? "",
  projectId: process.env.PROMPTSURFACE_PROJECT_ID ?? "",
  enabled: Boolean(process.env.PROMPTSURFACE_API_KEY && process.env.PROMPTSURFACE_PROJECT_ID),
  express: { ignoreRoutes: ["/healthz"] },
})

const app = express()
app.use(promptsurface)
app.get("/healthz", (_req, res) => res.send("ok"))
app.get("/api/items/:id", (req, res) => res.json({ id: req.params.id }))

const server = app.listen(Number(process.env.PORT ?? 3000), () => console.log("listening"))

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => {
    server.close()
    // Bounded: resolves within 5s even if ingestion is unreachable.
    void promptsurface.shutdown(5000).finally(() => process.exit(0))
  })
}
