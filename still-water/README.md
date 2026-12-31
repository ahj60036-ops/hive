# سُكون / Still Water

Opening scene (49 s, 24 fps) of an original animated film. Two original characters, Sahab and Nimr, meet in a flooded station.
Everything is drawn and synthesised by code: no models, textures, recordings or motion capture. Every frame is a function of time.

- Open `index.html` in a browser to play the picture (silent).
- `src/film/timeline.js` holds the cuts, steps, drips and bell rings used by both picture and sound.
- `src/character/` the two characters, `src/world/` the station, water and air, `src/film/` acting, cameras and direction.
- The rendering engine is shared with `../zero-hour/src`.

```
npm install && npm run build                              # dist/still-water.js
node tools/render.mjs frames 1920x1080 "0:49:24"          # needs Playwright + Chromium
python3 tools/score.py still.wav                          # needs numpy
ffmpeg -framerate 24 -i frames/f%05d.jpg -i still.wav -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 256k still-water.mp4
```
