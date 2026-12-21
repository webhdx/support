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

### Update the libpicoboot API reference manually

Use Python 3.9+, Doxygen 1.18.0 on PATH and a PicoBoot checkout at the revision
you want to document. From the website repository, run

```sh
npm run docs:libpicoboot -- /path/to/PicoBoot
npm run build
```

Edit the Doxygen comments in PicoBoot's `libpicoboot/include/`. The script
regenerates the reference and sidebar in `docs/gc/picoboot-v2/libpicoboot/`.
Review and commit the generated changes with the website.
Normal website builds use the checked-in pages and need no generator.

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
