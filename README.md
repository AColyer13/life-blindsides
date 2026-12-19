# Life's Blindsides

Which adverse events are most likely to blindside an American over a lifetime, and what are the published chances of each?

Most people never picture the life that starts after a spouse dies. The same absence of a picture surrounds divorce, the death of a parent or a child, involuntary job loss, a serious diagnosis, disability, a serious accident, medical debt, eviction or foreclosure, crime victimization, and natural disasters. This repository holds a short front door for that question and a research wiki for the figures.

The app does not display rates. A number belongs in `research/wiki/` only after a primary source has been opened and the claim has been gated.

## Run locally

```bash
npm install
npm run dev
```

The dev server binds to `0.0.0.0` on port `43123`, or on `$PORT` when that variable is set. Open [http://127.0.0.1:43123](http://127.0.0.1:43123).

```bash
npm run build
```

## Layout

- `app/` is the skeleton: a title, a short introduction, and a shared layout.
- `research/` is the wiki and the blocked autoresearch workspace. Read `research/AGENTS.md` before changing it.
- `research/wiki/` is where sourced claims are filed.
- `research/program.md` is `DRAFT` / `BLOCKED`. `research/lab/prepare.py` and `research/lab/train.py` stay `UNCONFIGURED`. Do not run them.
- `research/raw/` is human-owned. Agents do not add sources there.

`research/research-brief.md`, `research/findings.tsv`, and `research/findings-log.md` are provenance. Leave them byte for byte.
