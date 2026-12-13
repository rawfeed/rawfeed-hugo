# RAWFeed Hugo

RAWFeed is a Hugo theme and starter site with a terminal home page, a searchable weblog, a photo gallery and configurable light and dark themes.

Install Hugo Extended 0.172.0 or newer, standalone Dart Sass, and Node.js 22.23.4 or newer. Put the Hugo and Sass executables on your PATH. [Official Hugo installation guide](https://gohugo.io/installation/)

```sh
npm ci
npm run serve
npm run build
npm run preview
```

The development server listens on port 4321. Publish the contents of `public/` after setting your production `baseURL` in `config/_default/hugo.yaml`.

See the [documentation](docs/README.md) for setup, configuration, content and all RAWFeed commands. Run `npm run rawfeed` to see the command list.
