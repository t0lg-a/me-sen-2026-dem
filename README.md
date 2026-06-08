# VoteHub Visuals — Project Template

Starter template for a VoteHub interactive visual. Author it like a normal
web project; CI converts it into the folder format the
[`votehub-visuals`](https://github.com/VoteHubUS/votehub-visuals-wp)
WordPress plugin expects.

## Structure

```
.
├── src/                  # ← author your visual here
│   ├── index.html        #   full HTML document (edit this)
│   ├── css/style.css
│   └── js/app.js
├── .github/workflows/    # CI that runs the conversion
└── dist/                 # build output (git-ignored)
```

The converter itself lives in the shared
[`votehub-visuals-converter`](https://github.com/VoteHubUS/votehub-visuals-converter)
repo and is consumed by CI as a GitHub Action.

## Develop

Edit the files in `src/`. Open `src/index.html` in a browser to preview —
it's a normal, self-contained web page. Use plain HTML/CSS/JS, multiple
CSS/JS files, inline `<style>`/`<script>`, and CDN `<link>`/`<script>` if
needed; the converter handles all of these.

## Build locally

The converter is not in this repo; grab it from the shared repo and run it:

```bash
git clone https://github.com/VoteHubUS/votehub-visuals-converter.git /tmp/vhc
python3 /tmp/vhc/convert.py src dist --name my-visual
```

This produces `dist/my-visual/` containing `index.html` (a body-only
fragment), `css/`, `js/`, and `config.json` — ready to drop into the
plugin's `projects/` directory.

What the converter does:

- Flattens the HTML to a body-only fragment (the plugin `include`s it
  inside a `<div>`).
- Moves all CSS into `css/`, all JS into `js/` (inline blocks become
  `inline-N.css` / `inline-N.js`).
- Downloads external CDN assets and localizes them (no runtime
  dependencies). Pass `--offline` to skip downloads.
- Preserves load order and the `<meta viewport>` in `config.json`.

> **Note:** images, SVGs, and fonts are not yet copied/rewritten — see the
> converter's limitations. Keep visuals to HTML/CSS/JS (and inline SVG) for
> now.

## CI

`.github/workflows/build.yml` runs on every push to `main`, on pull
requests, and via manual dispatch. It:

1. Runs the shared `VoteHubUS/votehub-visuals-converter` action on `src/`.
2. Uploads the converted `dist/<repo-name>/` folder as a build artifact.
3. Uploads a plugin-ready `<repo-name>.zip` as a second artifact.

The project name is taken from the repository name, so a repo named
`turnout-map` produces a project usable as
`[votehub_visual project="turnout-map"]`.

Download the artifact from the workflow run and unzip it into the plugin's
`projects/` directory to deploy.

## Using a new project from this template

1. Create a repo from this template (name it after your visual).
2. Edit `src/`.
3. Push — CI builds the artifact.
4. Drop the artifact into `votehub-visuals/projects/` and use the shortcode.
