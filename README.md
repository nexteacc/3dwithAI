# 3DwithAI

A collection of interactive 3D experiments for the browser. [Open the collection](https://nexteacc.github.io/3dwithAI/) and use the top-left menu to explore.

## Disco Ball Switch

[![Disco Ball Switch in daylight and after dark](disco/preview.jpg)](https://nexteacc.github.io/3dwithAI/disco/)

[Play Disco Ball Switch](https://nexteacc.github.io/3dwithAI/disco/) · [Source and build instructions](disco/)

Slide into 2027 with a spinning mirror ball, original music and ten New Year wishes in English and Chinese.

## Manage the collection

Each project lives in its own folder on main. Standalone HTML builds are checked in so each project can be downloaded or published independently.

1. Give the project a stable lowercase slug, such as `orbit`. Put its standalone build at `orbit/index.html` and keep its source alongside it. Inline any required assets.
2. Append `{"slug":"orbit","name":"Orbit"}` to [projects.json](projects.json). The first entry plays on the homepage. Keep existing slugs stable so shared links keep working.
3. Run `node site.mjs` with Node.js 22 and preview with `python3 -m http.server 8080 --directory site`. Check the homepage menu and the direct project link.
4. Commit the source and standalone builds to main. GitHub Pages serves the gh-pages branch. To publish from a clean checkout, run the following commands. Create the worktree only once.

```sh
git worktree add ../published gh-pages
git -C ../published pull --ff-only origin gh-pages
node site.mjs
cp -R site/. ../published/
(cd ../published && git add .nojekyll index.html */index.html)
git -C ../published diff --cached --stat
git -C ../published commit -m "Publish project collection"
git -C ../published push origin gh-pages
```

The build copies only registered standalone pages and the homepage. To retire a project, remove its entry and explicitly remove its published folder from the deployment worktree.
