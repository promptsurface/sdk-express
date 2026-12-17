# Deprecating `@doclight/express` (prepared, not run)

Run this only after `@promptsurface/express` is published and installs cleanly. Requires an npm
account with publish rights on the `@doclight` scope and 2FA.

```bash
npm deprecate "@doclight/express@*" "Renamed to @promptsurface/express. Install @promptsurface/express instead: https://www.npmjs.com/package/@promptsurface/express"
```

Check afterwards:

```bash
npm view @doclight/express deprecated
```

Do not unpublish `@doclight/express`: existing lockfiles still resolve it.
