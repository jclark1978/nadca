# NADCA AI session resources

A plain static site. No build step and no outside scripts or fonts, so it loads on weak conference Wi-Fi.

- `index.html`: the landing page
- `hvac-teardown/`: the 3D HVAC system teardown
- `research-with-ai/`: the Gemini Notebook page, with the podcast and video files
- `podcast/`: forwards the old podcast link to the page above
- `assets/`: styles, fonts, pictures (the sun, palms and clouds are SVG drawings) and the three.js library

## Preview it

```
python3 -m http.server
```

Then open http://localhost:8000.

## Add a tool

1. Put it in its own folder with an `index.html`, for example `my-tool/index.html`. Link back to `../`.
2. In the landing page, copy the block from `TOOL` to `END TOOL`, then change the picture, name, description and links. The list of views is optional.

## Link to one view of the teardown

Add `#parts`, `#air`, `#dirt`, `#clean` or `#quiz`, for example `hvac-teardown/#quiz`.

## Hosting

GitHub Pages at https://nadca.jeffclark.fyi (the `CNAME` file sets the address). Pages publishes from the root of the branch chosen in the repo's Pages settings, so a push there updates the live site. `.nojekyll` tells Pages to serve the files as they are.
