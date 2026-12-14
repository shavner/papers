# Research papers — Avner Strulov-Shlain

Public archive served at https://shavner.github.io/papers/

To add a paper: put the PDF in `pdf/`, add an entry to `build/papers.json`, run `node build/build.mjs`, commit and push.

Full-text HTML: compile the paper (so `.aux` files exist), then
`node build/tex2html.mjs --slug <slug> --dir <tex folder> --tex main.tex --aux main.aux --bib refs.bib`,
set `"fulltext": true` in `build/papers.json` and rebuild.
