<div align="center">
  <img src="https://raw.githubusercontent.com/rawfeed/rawfeed-brand/refs/heads/main/SVG/rawfeed-mark.svg" alt="RAWFeed" width="120">
  <br>
  <strong>Hugo</strong>
  <br><br>
  <sub>A minimalist, feature-rich RAWFeed site built with Hugo.</sub>
  <br><br>
  <a href="https://gohugo.io/installation/"><img src="https://img.shields.io/badge/Hugo-0.172.0%2B-FF4088?logo=hugo&logoColor=white" alt="Hugo 0.172.0 or newer"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-22.23.4%2B-339933?logo=nodedotjs&logoColor=white" alt="Node.js 22.23.4 or newer"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-CC%20BY%204.0-blue" alt="CC BY 4.0"></a>
  <br><br>
  <a href="https://rawfeed.github.io/rawfeed-hugo/docs/">Documentation</a>
</div>

## About

RAWFeed Hugo is a customizable static site for blogs, personal pages, and portfolios. It combines Hugo's build workflow with RAWFeed's terminal-inspired home page and content tools.

## Features

- Terminal home page with commands for navigating the site and changing the theme or language.
- Blog with search, tags, categories, a yearly archive, and Atom and JSON feed options.
- Pixels photo gallery, plus templates for a résumé, contact page, donations, and licenses.
- Light and dark themes, a language dropdown, and support for localized content and interface labels.
- Markdown shortcodes for alerts, tabs, expandable details, charts, images, and video.
- Static output with minified HTML and JavaScript and WebP and AVIF image variants.

## Quick start

Install Git, curl, Hugo Extended 0.172.0 or newer, Node.js 22.23.4 or newer, npm, and standalone Dart Sass 1.109.0. Put Hugo and Sass on your PATH. [Official Hugo installation guide](https://gohugo.io/installation/)

Then run the installer from the directory where you want your site created:

```sh
sh -c "$(curl -fsSL https://rawfeed.github.io/install/rawfeed-hugo.sh)"
cd rawfeed-hugo
npm run serve
```

The installer asks for a destination (default: `rawfeed-hugo`), creates a clean site without Git history, developer documentation, or tests, and installs npm dependencies. Pass a destination after `--` to skip the prompt. Open [http://localhost:4321](http://localhost:4321). Write posts in `content/blog/`, edit the home page in `content/_index.md`, and customize the theme in `config/_default/params.yaml`. Run `npm run rawfeed` to list the available commands.

Before publishing, set `baseURL` in `config/_default/hugo.yaml` to your public site URL. Run `npm run build` to generate the site in `public/`. Use `npm run preview` to inspect that output locally.

## Documentation

- [User guides and command reference](https://rawfeed.github.io/rawfeed-hugo/docs/)
- [Developer setup and workflow](https://github.com/rawfeed/rawfeed-hugo/blob/main/DEVELOPMENT.md)
- [Content and shortcodes](https://rawfeed.github.io/rawfeed-hugo/docs/user-guide/03-content/)
- [Configuration](https://rawfeed.github.io/rawfeed-hugo/docs/user-guide/04-configuration/)
- [Deployment](https://rawfeed.github.io/rawfeed-hugo/docs/user-guide/05-deployment/)
