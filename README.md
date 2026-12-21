# Hero Shmero Points

![Supported FVTT](https://img.shields.io/endpoint?url=https%3A%2F%2Ffoundryshields.com%2Fversion%3Fstyle%3Dflat%26url%3Dhttps%3A%2F%2Fgithub.com%2Feryon%2Fhero-shmero-points%2Freleases%2Flatest%2Fdownload%2Fmodule.json)

This FoundryVTT module is intended to allow gamemasters to customize the display of hero points (and mythic points) in
their world. Use it for renaming hero points to _villain points_ for evil campaigns, restyling the iconography of hero
points, or whatever your imagination allows!

## Development

```sh
pnpm install
pnpm dev:setup     # writes .env, links dist/ into Data/modules, links Foundry source into foundry/
pnpm dev           # build + watch + launch Foundry with --hotReload
```

Set `FOUNDRY_WORLD` in `.env` to launch straight into a world.

| Script       | Purpose                                   |
| ------------ | ----------------------------------------- |
| `pnpm build` | Clean production build into `dist/`       |
| `pnpm watch` | Build and watch without launching Foundry |
| `pnpm lint`  | Biome check (`lint:fix` to apply fixes)   |

### Layout

- `src/` — bundled by esbuild: `index.mjs` → `scripts/module.js`
- `static/` — copied verbatim into `dist/` (`module.json`, `lang/`, `templates/`)

## Releasing

1. Add a version section to `CHANGELOG.md`.
2. Publish a GitHub release tagged `vX.Y.Z`.

The `Publish Release` workflow stamps the version and download URLs into `module.json`, builds, attaches
`module.json` and `module.zip` to the release, and publishes to the Foundry package registry. Requires a
`PACKAGE_TOKEN` repository secret.
