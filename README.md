# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

### Installation

```
$ yarn
```

### Local Development

```
$ yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Refresh the libpicoboot API

Use Python 3.9+, Doxygen 1.18.0 on PATH and a PicoBoot checkout at the revision
you want to document. From the website repository, run

```sh
npx --yes --package=@xpack/doxygen2docusaurus@2.2.8 -- python3 scripts/generate-libpicoboot.py /path/to/PicoBoot
npm run build
```

Edit the Doxygen comments in PicoBoot's `libpicoboot/include/`. The script
regenerates the reference and sidebar in `docs/gc/picoboot-v2/libpicoboot/`.
Review the generated diff and include the PicoBoot commit SHA in the update PR.
Normal website builds use the checked-in pages and need no generator.

### Sync from GitHub Actions

Land the receiver in `webhdx/support` on `main` first. In Settings → Actions →
General → Workflow permissions, enable “Allow GitHub Actions to create and
approve pull requests”. In `webhdx/PicoBoot`, set the Actions secret
`SUPPORT_DISPATCH_TOKEN` to a fine-grained token scoped to `webhdx/support`
with Contents read and write access.

After both workflows land, run “Trigger libpicoboot documentation update”
in PicoBoot for the initial sync. Pushes to `main` that change
`libpicoboot/include/**` trigger subsequent updates. The receiver builds the
site from the supplied PicoBoot SHA and opens or updates a draft PR on
`feature/libpicoboot-docs` when the generated files change.

### Build

```
$ yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Deployment

Using SSH:

```
$ USE_SSH=true yarn deploy
```

Not using SSH:

```
$ GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
