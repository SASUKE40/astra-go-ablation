# Astra code policy ablation

[English](https://edward40.com/astra-go-ablation/) · [中文](https://edward40.com/astra-go-ablation/?lang=zh) · [Ablation](https://edward40.com/astra-go-ablation/#ablation) · [Original study](https://trinkle23897.github.io/beating-neural-nets/#en)

Compare direct play, the code policy, search-assisted play, and search alone against Pachi 500 on a 19×19 Go board. Select a game to inspect the moves, search tree, and final position.

The default language is English. The header switch updates the URL and keeps the selected game, board view, and continuation. English text lives in the HTML, with Chinese translations in `data-zh` attributes.

## Local preview

Run `python3 -m http.server 8000 --directory site` and open [localhost:8000](http://localhost:8000/).

## Deployment

[GitHub Actions](https://github.com/SASUKE40/astra-go-ablation/actions/workflows/pages.yml) publishes `site/` to GitHub Pages on each push to `main`. The dashboard is static, with the game records and charts embedded in `site/index.html`.
