<div align="center">
  <img src="https://raw.githubusercontent.com/rawfeed/rawfeed-brand/refs/heads/main/SVG/rawfeed-mark.svg" alt="RAWFeed" width="120">
  <h1>Hugo</h1>
  <p>A RAWFeed theme and starter site for blogs, personal sites, and portfolios.</p>
  <a href="https://gohugo.io/installation/"><img src="https://img.shields.io/badge/Hugo-0.172.0%2B-FF4088?logo=hugo&logoColor=white" alt="Hugo 0.172.0 or newer"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-22.23.4%2B-339933?logo=nodedotjs&logoColor=white" alt="Node.js 22.23.4 or newer"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-CC%20BY%204.0-blue" alt="CC BY 4.0"></a>
</div>

## Features

- Terminal home page with commands for navigating the site and changing the theme or language.
- Blog with search, tags, categories, a yearly archive, and Atom and JSON feed options.
- Pixels photo gallery, plus templates for a résumé, contact page, donations, and licenses.
- Light and dark themes, a language dropdown, and support for localized content and interface labels.
- Markdown shortcodes for alerts, tabs, expandable details, charts, images, and video.
- Static output with minified HTML and JavaScript and WebP and AVIF image variants.

## Quick start

Install Hugo Extended 0.172.0 or newer, Node.js 22.23.4 or newer, and standalone Dart Sass 1.109.0. Put Hugo and Sass on your PATH. [Official Hugo installation guide](https://gohugo.io/installation/)

Clone or download this repository, open its directory, and run the development server.

```sh
npm ci
npm run serve
```

Open [http://localhost:4321](http://localhost:4321). Write posts in `content/blog/`, edit the home page in `content/_index.md`, and customize the theme in `config/_default/params.yaml`. Run `npm run rawfeed` to list the available commands.

Before publishing, set `baseURL` in `config/_default/hugo.yaml` to your public site URL. Run `npm run build` to generate the site in `public/`. Use `npm run preview` to inspect that output locally.

## Documentation

- [User guides and command reference](docs/README.md)
- [Developer setup and workflow](DEVELOPMENT.md)
- [Content and shortcodes](docs/user-guide/03-content.md)
- [Configuration](docs/user-guide/04-configuration.md)
- [Deployment](docs/user-guide/05-deployment.md)
