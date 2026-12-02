# AbIcons: third-party notices

AbIcons geometry is original (not Google Material path data), with the exceptions below.

| Icon | Source | License | Notes |
|---|---|---|---|
| `github` (outlined + filled, all weights) | GitHub Octicons `mark-github-24` (@primer/octicons 19.40.0) | MIT, © GitHub Inc. | Path unchanged, scaled into the 2–22 box. Use of the GitHub mark is subject to GitHub's logo guidelines (https://github.com/logos). It is a solid brand mark, so `weight` does not change it. |
| `history`, `wifi_off` (outlined, one file per weight 100–700) | Material Symbols (Outlined), `@material-symbols/svg-100` … `@material-symbols/svg-700` 0.49.0 | Apache-2.0, © Google LLC (https://www.apache.org/licenses/LICENSE-2.0) | Path data unchanged. Only the wrapper differs: a 24 × 24 `viewBox` and `transform="matrix(0.025 0 0 0.025 0 24)"` map Google's 960-unit grid onto it, and `fill="currentColor"`. The weight-200 file is the default `outlined/` art. Material Symbols draws no separate fill for these two glyphs (the `-fill` files are identical), so there is no `filled/` copy. They are solid outlines, so the `weight` option of `getAbIconSvg` does not change them; the `weights/<w>/` files (and `.abicon-w<w>`) do. |
