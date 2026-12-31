# NADCA AI session resources

A plain static site. No build step and no outside scripts or fonts, so it loads on weak conference Wi-Fi.

- `index.html`: the landing page
- `hvac-teardown/`: the 3D HVAC system teardown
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

GitHub Pages, from the root of the published branch. All links are relative, so it works at a subdomain or under `/nadca/`. `.nojekyll` tells Pages to serve the files as they are.
