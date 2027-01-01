# Neon Disco

[Play Neon Disco](https://nexteacc.github.io/3dwithAI/neon-disco/)

[![Neon Disco with the lights off and on](preview.jpg)](https://nexteacc.github.io/3dwithAI/neon-disco/)

Drag the mirror ball or tap the stage to switch the lights. Open the track drawer from the bottom dock to choose 70s Funk, French House, 80s City Pop, 85 Tokyo Neon or Italo Disco. Use the speaker to mute or unmute. The scene reacts to the beat through Web Audio.

## Development

Run these commands in the neon-disco folder with Node.js 22.

```sh
npm ci
npm run dev
```

Run `npm run build` to type-check and generate the production site in `dist/`. Run `npm run preview` to test the production build locally. The React and Three.js app loads its tracks relative to the page so it works under the collection’s GitHub Pages path.
