# Xin Wang’s website

The site is built with [Hugo](https://gohugo.io/). Run `hugo server` from the repository root for local preview, or `hugo --minify` to build the static site in `public/`. The deployment workflow uses Hugo 0.147.9.

Edit the homepage in `content/_index.md` and add research entries in `content/publications/`, `content/patents/`, and `content/talks/`. Set profile links and navigation in `hugo.toml`. The existing `images/` and `files/` directories are served at their original URLs.

On GitHub, set **Settings → Pages → Source** to **GitHub Actions**. The deployment workflow runs on pushes to `profile` and uses the Pages URL supplied by GitHub. It can also be run manually from the **Actions** tab.
