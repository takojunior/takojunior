# Xin Wang’s website

This repository contains the Hugo source for [takojunior.github.io](https://takojunior.github.io/). The deployment workflow uses Hugo 0.147.9.

| Path | What to edit |
| --- | --- |
| `content/_index.md` | Biography, role, affiliation, and homepage section order |
| `content/publications/`, `content/patents/`, `content/talks/` | Research entries |
| `layouts/` | Homepage, archive, and detail page templates |
| `static/` | CSS, JavaScript, images, and downloadable PDFs |
| `hugo.toml` | Site URL, profile links, and archive navigation |

Hugo builds homepage and detail pages as HTML directories under `public/`. Publication and talk pages are grouped under `publication/` and `talk/`, with patents under `patents/`. Images and PDFs live in `static/img/` and `static/pdf/`. Existing page URLs redirect as needed, and Hugo also publishes assets at their original URLs.

Run `hugo server` to preview locally. Run `hugo --minify` to generate `public/`, which Git ignores. GitHub Actions generates a fresh copy of that folder and uploads it to GitHub Pages.

In **Settings → Pages**, set **Source** to **GitHub Actions**. Pushes to `master` trigger the deployment workflow, which can also be run manually from the **Actions** tab.
