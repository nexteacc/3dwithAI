# Astra Disco

Drag the mirror ball to the right to turn daylight into a disco. Colored reflections sweep across the wall as the music comes into focus. Reverse direction halfway and the track stays on beat while the lights catch up.

**[Try the live demo](https://nexteacc.github.io/3dwithAI/astra-disco/)**

[![The switch in daylight on the left and under pink and blue disco lights on the right](preview.jpg)](https://nexteacc.github.io/3dwithAI/astra-disco/)

Use **中** or **EN** to switch languages without changing the current wish. Your browser remembers your preference. Leave the switch on to scroll through ten New Year wishes, one every four seconds. Hold the switch to pause or use the waveform button to mute the sound.

## Controls

- **Mouse or touch** — Click or tap to toggle. Drag the ball in either direction to control the transition.
- **Keyboard** — Press Tab to focus the switch, then Space or Enter to toggle. Left Arrow or Home turns it off. Right Arrow or End turns it on.
- **Reduced motion** — Enable reduced motion in your system settings to stop continuous rotation and automatic wish changes. You can still drag the ball.

## Run offline

Download [index.html](https://github.com/nexteacc/3dwithAI/raw/refs/heads/main/astra-disco/index.html) and open it in a browser that supports WebGL 2. The file includes Three.js, the shaders, the music, and both sound effects. You can also serve it from the root of any static website.

## Build from source

With Node.js 22 installed, run these commands from the astra-disco folder to rebuild `index.html`.

```sh
npm install
npm run build
```

The `main` branch contains the source and the standalone build. GitHub Pages serves the copy of `index.html` on the `gh-pages` branch.

## How it works

### Motion and lighting

The ball travels from 0 to 1 along the track. The target darkness follows `smoothstep(0.32, 0.88, position)`. An exponential filter with a time constant of about 117 ms lets the lighting trail the ball. Drag through the midpoint from opposite directions to see the difference.

### Mirror tiles and reflections

Each tile has its own surface normal. The vertex shader uses that normal to project a reflected ray onto the wall. Nearby rays determine how the patch of light stretches and tilts. The upper wall and curved ends of the recess receive separate projections, which the `innerWall` mask confines to the shaded surfaces. This approximates the reflections in real time without tracing the entire scene.

### Sound

The first interaction activates Web Audio. The sweep follows the ball in stereo and reverses when you slide back. A brief echo adds depth. The bass stays in the original stereo mix while a filtered layer above 1.6 kHz follows the slide and fades away at either end. Closing the switch fades out the music and keeps the loop alive for 460 ms so a quick reversal stays on beat. Hiding the page pauses audio.

Sound generated the original instrumental track and both effects. [Afterglow.wav](Afterglow.wav) is edited into a 16-second loop. [sweep.wav](sweep.wav) and [latch.wav](latch.wav) are trimmed and mixed for the sliding motion and the closing click.

## Source files

| File | Purpose |
| --- | --- |
| [page.html](page.html) | Page layout, styles, and accessible switch control |
| [greetings.js](greetings.js) | English and Chinese wishes, shuffle order and language preference |
| [years.js](years.js), [numerals.js](numerals.js), [metal.glsl](metal.glsl) | Custom number outlines, beveled metallic lettering and animated year labels |
| [main.js](main.js) | Pointer and keyboard input, ball rotation, and lighting transitions |
| [common.glsl](common.glsl) | Mirror grid, coordinate transforms, and three light directions. One unit equals the ball radius. Positive axes point right and down. |
| [wall.glsl](wall.glsl) | Wall texture, recessed track, contact shadow, and cast shadow |
| [ball.glsl](ball.glsl) | Tile orientation, environment reflections, and highlights |
| [reflect.vert.glsl](reflect.vert.glsl) | Projection and distortion of reflected light |
| [reflect.frag.glsl](reflect.frag.glsl) | Soft edges, glow, and surface masks |
| [audio.js](audio.js) | Audio playback, filtering, and fades |
| [space.js](space.js) | Stereo movement, directional sweeps and room echo |
| [build.mjs](build.mjs) | Bundling Three.js, shaders, and audio into a single HTML file |

See the [Three.js license](THREE-LICENSE.txt) for third-party licensing details.
