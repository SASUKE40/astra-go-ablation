# The Missing Search Baseline in Astra’s Go Test

[Open the dashboard](https://edward40.com/astra-go-ablation/) · [Ablation](https://edward40.com/astra-go-ablation/#ablation) · [Original study](https://trinkle23897.github.io/beating-neural-nets/#en)

Compare 6.3 Astra direct, 6.3 Astra policy, 6.3 Astra with search, and search alone against Pachi 500 on a 19×19 Go board. Select a game to inspect the moves, search tree, and final position.

## Local preview

Run `python3 -m http.server 8000 --directory site` and open [localhost:8000](http://localhost:8000/).

## Deployment

[GitHub Actions](https://github.com/SASUKE40/astra-go-ablation/actions/workflows/pages.yml) publishes `site/` to GitHub Pages on each push to `main`. The dashboard is static, with the game records and charts embedded in `site/index.html`.
