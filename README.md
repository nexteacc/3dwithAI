# 3DwithAI

[Open the collection](https://nexteacc.github.io/3dwithAI/) and use the top-left menu to explore interactive 3D experiments.

| [Astra Disco](https://nexteacc.github.io/3dwithAI/astra-disco/) | [Neon Disco](https://nexteacc.github.io/3dwithAI/neon-disco/) |
| --- | --- |
| [![Astra Disco](astra-disco/preview.jpg)](https://nexteacc.github.io/3dwithAI/astra-disco/) | [![Neon Disco](neon-disco/preview.jpg)](https://nexteacc.github.io/3dwithAI/neon-disco/) |
| Ring in 2027 with a mirror ball and ten wishes in English and Chinese. | Pick one of five tracks and watch the light move with the beat. |
| [Source and offline build](astra-disco/) | [Source and development guide](neon-disco/) |

## Build and preview

Use Node.js 22. Astra Disco includes a standalone HTML build. Rebuild it after editing its source. Neon Disco requires a Vite production build.

```sh
(cd astra-disco && npm install && npm run build)
(cd neon-disco && npm ci && npm run build)
node site.mjs
python3 -m http.server 8080 --directory site
```

## Add a project

Create a folder matching the new project slug and add an entry to [projects.json](projects.json). The first entry plays on the homepage.

- For standalone pages use `{"slug":"orbit","name":"Orbit"}`. The publisher copies only `orbit/index.html`.
- For bundled projects add `"dist":true` and build into `orbit/dist/` with relative asset URLs.
- To preserve older links list their slugs in `aliases`. The original `disco/` link redirects to Astra Disco.

## Publish

Commit the source on main. GitHub Pages serves the gh-pages branch. After previewing the build, use a clean deployment worktree. Create it only once.

```sh
git worktree add ../published gh-pages
git -C ../published pull --ff-only origin gh-pages
cp -R site/. ../published/
git -C ../published add .
git -C ../published diff --cached --stat
git -C ../published commit -m "Publish project collection"
git -C ../published push origin gh-pages
```

Use a fresh site directory for releases. Remove retired public assets from the deployment worktree explicitly.
