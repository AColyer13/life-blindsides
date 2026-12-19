# Life Blindsides

Which adverse events are most likely to blindside an American over a lifetime, and what are the published chances of each?

This repository holds the research wiki for that question and a static reading edition of the gated pages. The site quotes figures only as the wiki already recorded them: with the year, the population, and the source. A group rate is not a personal destiny.

Live site: [https://acolyer13.github.io/life-blindsides/](https://acolyer13.github.io/life-blindsides/)

## Build locally

```bash
node scripts/build.js
```

The script uses Node’s built-in `fs` and `path` only. It parses `research/wiki/` into `_site/`, writes `.nojekyll`, and fails if entries are empty, internal links are broken, or a non-allowlisted file would be published.

Open `_site/index.html` through a local static server so `./data/wiki.json` can load:

```bash
python3 -m http.server 4173 --directory _site
```

Then visit [http://127.0.0.1:4173/](http://127.0.0.1:4173/).

## Layout

- `research/wiki/` is the compiled wiki: syntheses, concepts, sources, and entities.
- `site/` is the zero-dependency HTML, CSS, and JavaScript shell.
- `scripts/build.js` renders the wiki into `_site/`.
- `research/program.md` stays `DRAFT` / `BLOCKED`. Do not run `research/lab/prepare.py` or `research/lab/train.py`.
- `research/research-brief.md`, `research/findings.tsv`, and `research/findings-log.md` are provenance. Leave them byte for byte.

Internal logs and lab files are not copied into the published site.
