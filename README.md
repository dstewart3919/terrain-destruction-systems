# Terrain Destruction System

A 3D sandbox for making realistic land and blowing it apart. Blast, dig, sculpt and erode a 3.2 km landscape: explosions throw up raised dirt and rock debris, and craters stay where you leave them.

Runs in the browser on phones and computers (WebGL 2). There is nothing to build.

## Run it

Serve the folder with any web server, for example `python3 -m http.server`, and open the page. Opening `index.html` straight from disk will not work, because browsers block modules there. three.js r170 and the font load from a CDN.

## What is where

| Path | What it does |
|---|---|
| `js/main.js` | Scene, camera, input and the main loop |
| `js/ground.js` | Streams 160 m blocks of ground to the graphics card and shares work between helpers |
| `js/terrain.js` | Layers, craters, brushes, slumping, rain and undo |
| `js/land.js`, `js/land.worker.js` | Land generation, run beside the page |
| `js/kernel_*.js` | Compiled land generator: SIMD, plain WebAssembly, and a JavaScript fallback |
| `js/fx.js`, `js/debris.js` | Explosions, rocks, clods, grit, dust and smoke |
| `js/tools.js`, `js/ui.js` | The tools and the controls |
| `js/biomes.js`, `js/mats.js` | Grounds and their materials |
| `js/shaders.js`, `js/sound.js` | Shaders and sound |
| `assets/` | Ground and smoke textures; many are from Material Manager |
| `tools/kernel/` | C source of the land generator; `bash build.sh` rebuilds `js/kernel_*.js` |
| `tools/textures/` | C source of the ground and smoke texture bakers |
