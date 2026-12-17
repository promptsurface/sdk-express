export { promptSurfaceMiddleware } from "./middleware"
export type { PromptSurfaceExpressMiddleware } from "./middleware"
export type { PromptSurfaceExpressOptions, PromptSurfaceMiddlewareConfig } from "./types"

// Pre-rename (Doclight) names, kept so code written against @doclight/express
// keeps compiling after switching the import. Removed in a future major version.
import { promptSurfaceMiddleware } from "./middleware"
import type { PromptSurfaceExpressMiddleware } from "./middleware"
import type { PromptSurfaceExpressOptions, PromptSurfaceMiddlewareConfig } from "./types"

/** @deprecated Renamed to {@link promptSurfaceMiddleware}. */
export const doclightMiddleware = promptSurfaceMiddleware
/** @deprecated Renamed to {@link PromptSurfaceExpressMiddleware}. */
export type DoclightExpressMiddleware = PromptSurfaceExpressMiddleware
/** @deprecated Renamed to {@link PromptSurfaceExpressOptions}. */
export type DoclightExpressOptions = PromptSurfaceExpressOptions
/** @deprecated Renamed to {@link PromptSurfaceMiddlewareConfig}. */
export type DoclightMiddlewareConfig = PromptSurfaceMiddlewareConfig
