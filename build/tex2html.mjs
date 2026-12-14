// Converts a paper's LaTeX source to a full-text HTML page.
// node build/tex2html.mjs --slug <slug> --dir <tex dir> --tex main.tex [--aux a.aux,b.aux] [--bib refs.bib] [--out fulltext.html] [--label "Supplemental appendix"]
// Needs pandoc and pdftocairo on PATH. Compile the paper first so the .aux files exist (cross-reference numbers come from them).
import fs from 'fs'; import path from 'path'; import {fileURLToPath} from 'url'; import {execFileSync} from 'child_process';
const here = path.dirname(fileURLToPath(import.meta.url)), site = path.join(here, '..');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
const slug = arg('slug'), dir = arg('dir'), texName = arg('tex'), outName = arg('out') || 'fulltext.html', label = arg('label');
const papers = JSON.parse(fs.readFileSync(path.join(here, 'papers.json'), 'utf8')), paper = papers.find(p => p.slug === slug);
if (!paper) throw new Error('unknown slug ' + slug);
const outDir = path.join(site, slug), imgDir = path.join(outDir, 'img');
fs.mkdirSync(imgDir, {recursive: true});

// --- cross-reference numbers from .aux
const refs = {};
for (const a of (arg('aux') || '').split(',').filter(Boolean)) {
  const t = fs.readFileSync(path.join(dir, a), 'utf8');
  for (const m of t.matchAll(/\\newlabel\{([^}]+)\}\{\{((?:[^{}]|\{[^{}]*\})*)\}/g)) if (!(m[1] in refs)) refs[m[1]] = m[2].replace(/[{}]/g, '').replace(/~/g, ' ').replace(/\\[a-zA-Z]+ ?/g, '');
}
// --- helpers
const stripComments = s => s.replace(/(^|[^\\])%.*$/gm, '$1');
const matchBrace = (s, i) => { let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === '\\') { j++; continue; } if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) return j; } return -1; };
const inline = (s, base, depth = 0) => depth > 5 ? s : s.replace(/\\(?:input|include)\{([^}]+)\}/g, (m, f) => {
  for (const c of [f, f + '.tex']) { const p = path.join(base, c); if (fs.existsSync(p) && fs.statSync(p).isFile()) return inline(stripComments(fs.readFileSync(p, 'utf8')), base, depth + 1); }
  if (/glyphtounicode/.test(f)) return '';
  console.warn('missing input:', f); return `\\textbf{[Table or section omitted in the HTML conversion: see the PDF.]}`;
});

let tex = stripComments(fs.readFileSync(path.join(dir, texName), 'utf8'));
// expand the house macros \addtab[w]{file}{caption}{notes} / \addfig[w]{file}{caption}{notes} into plain floats
for (const name of ['addtab', 'addfig']) {
  const def = tex.indexOf('\\newenvironment{' + name + '}'); if (def < 0) continue;
  const doc = tex.indexOf('\\begin{document}'), pm = tex.slice(def, doc).match(/\\(?:input|includegraphics)(?:\[[^\]]*\])?\{([^#}]*)#2\}/), prefix = pm ? pm[1] : '';
  let head = tex.slice(0, doc), rest = tex.slice(doc), out = '', i = 0;
  const re = new RegExp('\\\\(?:begin\\{' + name + '\\}|' + name + '(?![A-Za-z]))(\\[[^\\]]*\\])?\\s*\\{', 'g');
  for (let m; (m = re.exec(rest));) {
    const o1 = m.index + m[0].length - 1, c1 = matchBrace(rest, o1), c2 = matchBrace(rest, c1 + 1), c3 = matchBrace(rest, c2 + 1);
    if (c1 < 0 || c2 < 0 || c3 < 0 || rest[c1 + 1] !== '{' || rest[c2 + 1] !== '{') continue;
    const file = rest.slice(o1 + 1, c1).trim(), cap = rest.slice(c1 + 2, c2), notes = rest.slice(c2 + 2, c3).trim();
    const lab = /\\label\{/.test(cap) ? '' : '\\label{' + file + '}', nt = notes ? '\n\n\\textit{Notes:} ' + notes + '\n' : '';
    let blk;
    if (name === 'addfig') blk = '\\begin{figure}\\includegraphics{' + prefix + file + '}\\caption{' + cap + '}' + lab + nt + '\\end{figure}';
    else {
      let t = inline('\\input{' + prefix + file + '}', dir).replace(/\\(begin|end)\{(table|sidewaystable)\*?\}(\[[^\]]*\])?/g, '').replace(/\\centering/g, '');
      for (let c; (c = t.indexOf('\\caption{')) >= 0;) { const e = matchBrace(t, c + 8); if (e < 0) break; t = t.slice(0, c) + t.slice(e + 1); }
      t = t.replace(/\\label\{[^}]*\}/g, '');
      blk = '\\begin{table}\\caption{' + cap + '}' + lab + '\n' + t + nt + '\\end{table}';
    }
    out += rest.slice(i, m.index) + blk; i = c3 + 1; re.lastIndex = i;
  }
  tex = head + (out + rest.slice(i)).replace(new RegExp('\\\\end\\{' + name + '\\}', 'g'), '');
}
tex = inline(tex, dir);
tex = tex.replace(/\\externaldocument\{[^}]*\}/g, '').replace(/\\processdelayedfloats/g, '');
// stargazer-style tables: empty "$" cells start display math in pandoc and swallow the table; \\[-1.8ex] is spacing only
tex = tex.replace(/\$\$(?=\s*(&|\\\\))/g, '').replace(/\\\\\[-?[\d.]+(ex|em|pt)\]/g, '\\\\').replace(/@\{\\extracolsep\{[^}]*\}\}/g, '');
// unwrap sizing boxes pandoc drops, and \text{} used outside math in table headers
for (const [cmd, nargs] of [['resizebox', 2], ['scalebox', 1]]) for (;;) {
  const i = tex.indexOf('\\' + cmd + '{'); if (i < 0) break;
  let j = i + cmd.length + 1, ok = true;
  for (let k = 0; k < nargs; k++) { const c = matchBrace(tex, j); if (c < 0 || tex[c + 1] !== '{') { ok = false; break; } j = c + 1; }
  const c = ok ? matchBrace(tex, j) : -1;
  tex = c < 0 ? tex.slice(0, i) + tex.slice(i + cmd.length + 1) : tex.slice(0, i) + tex.slice(j + 1, c) + tex.slice(c + 1);
}
tex = tex.replace(/\\(begin|end)\{adjustbox\}(\{[^}]*\})?/g, '').replace(/(\\multicolumn\{[^}]*\}\{[^}]*\}\{)\\text\{((?:[^{}]|\{[^{}]*\})*)\}/g, '$1$2');
for (let i; (i = tex.search(/\\(makecell|shortstack)(\[[^\]]*\])?\{/)) >= 0;) {   // multi-line cells break pandoc's table parser
  const o = tex.indexOf('{', i), c = matchBrace(tex, o); if (c < 0) break;
  tex = tex.slice(0, i) + tex.slice(o + 1, c).replace(/\\\\/g, ' ') + tex.slice(c + 1);
}
tex = tex.replace(/\\(textit|emph|textbf)\{(\s*\\begin\{(?:itemize|enumerate)\})/g, '{$2');   // pandoc cannot parse a list inside an inline font command
const nTabular = (tex.match(/\\begin\{tabular[x*]?\}/g) || []).length;

// --- number captions from the .aux (pandoc does not number floats)
let missing = new Set();
// subfig's \subfloat[caption]{body} -> subfigure environment (pandoc drops \subfloat bodies)
for (let from = 0, i; (i = tex.indexOf('\\subfloat', from)) >= 0;) {
  let j = i + 9, cap = '';
  if (tex[j] === '[') { let d = 0, k = j; for (; k < tex.length; k++) { if (tex[k] === '\\') { k++; continue; } if (tex[k] === '{') d++; else if (tex[k] === '}') d--; else if (tex[k] === ']' && d === 0) break; } cap = tex.slice(j + 1, k); j = k + 1; }
  const c = tex[j] === '{' ? matchBrace(tex, j) : -1; if (c < 0) { from = i + 9; continue; }
  tex = tex.slice(0, i) + '\\begin{subfigure}{\\linewidth}' + tex.slice(j + 1, c) + (cap ? '\\caption{' + cap + '}' : '') + '\\end{subfigure}' + tex.slice(c + 1);
}
const capNum = (blk, kind, moveToEnd) => {           // prefix the first \caption in blk with "Kind N: "
  const c = blk.indexOf('\\caption{'); if (c < 0) return blk;
  const open = c + 8, close = matchBrace(blk, open); if (close < 0) return blk;
  const lab = (blk.match(/\\label\{([^}]+)\}/) || [])[1], num = lab && refs[lab];
  const cap = '\\caption{' + (num ? (/Table|Figure/.test(num) ? '' : kind + ' ') + num + ': ' : '') + blk.slice(open + 1, close) + '}';
  if (!moveToEnd) return blk.slice(0, c) + cap + blk.slice(close + 1);
  const rest = blk.slice(0, c) + blk.slice(close + 1), e2 = rest.lastIndexOf('\\end{');
  return rest.slice(0, e2) + cap + '\n' + rest.slice(e2);     // pandoc wants the outer caption after the subfigures
};
tex = tex.replace(/\\begin\{(figure|table|sidewaystable|sidewaysfigure)\*?\}([\s\S]*?)\\end\{\1\*?\}/g, (blk, env) => {
  const kind = /table/.test(env) ? 'Table' : 'Figure', subs = [];
  let masked = blk.replace(/\\begin\{(subfigure|subtable)\}[\s\S]*?\\end\{\1\}/g, m => { subs.push(capNum(m, kind, false)); return '@@SUB' + (subs.length - 1) + '@@'; });
  masked = capNum(masked, kind, subs.length > 0);
  return masked.replace(/@@SUB(\d+)@@/g, (m, i) => subs[+i]);
});
// --- resolve \ref / \eqref / \autoref
tex = tex.replace(/\\(eqref|ref|autoref|cref|Cref)\{([^}]+)\}/g, (m, cmd, l) => {
  if (!(l in refs)) { missing.add(l); return '??'; }
  return cmd === 'eqref' ? `(${refs[l]})` : refs[l];
});
// --- equation numbers: \tag them from the aux so they match the PDF
tex = tex.replace(/\\begin\{(equation|align|gather|multline)\}([\s\S]*?)\\end\{\1\}/g, (blk, env, body) =>
  `\\begin{${env}}` + body.replace(/\\label\{([^}]+)\}/g, (m, l) => refs[l] ? `\\tag{${refs[l]}}` : '') + `\\end{${env}}`);
// --- section numbers (pandoc would not switch to letters after \appendix)
{ let n = [0, 0, 0], app = /\\renewcommand\{?\\thesection\}?\{\\Alph/.test(tex);
  const lvl = {section: 0, subsection: 1, subsubsection: 2};
  tex = tex.replace(/\\appendix\b|\\setcounter\{section\}\{(\d+)\}|\\(section|subsection|subsubsection)\{/g, (m, set, s, off) => {
    if (m === '\\appendix') { app = true; n = [0, 0, 0]; return ''; }
    if (set !== undefined) { n = [+set, 0, 0]; return ''; }
    const k = lvl[s]; n[k]++; for (let j = k + 1; j < 3; j++) n[j] = 0;
    const lab = (tex.slice(off, off + 400).match(/^[^\n]*(?:\n\s*)?\\label\{([^}]+)\}/) || [])[1], auxNum = lab && refs[lab];
    if (k === 0 && auxNum && /^[A-Z]$/.test(auxNum)) { app = true; n = [auxNum.charCodeAt(0) - 64, 0, 0]; }   // trust the .aux: appendix starts here
    const parts = n.slice(0, k + 1); if (app) parts[0] = String.fromCharCode(64 + n[0]);
    return `\\${s}{${parts.join('.')}~~`;
  }); }
// --- figures: convert to PNG next to the page
let nimg = 0, lost = [];
const imgFor = f => {
  f = f.trim(); let src = null;
  for (const c of [f, f + '.pdf', f + '.png', f + '.jpg', f + '.jpeg']) { const p = path.join(dir, c); if (fs.existsSync(p) && fs.statSync(p).isFile()) { src = p; break; } }
  if (!src) { lost.push(f); return null; }
  const name = path.basename(src).replace(/\.[^.]+$/, '').replace(/[^A-Za-z0-9_-]+/g, '-');
  if (/\.pdf$/i.test(src)) { execFileSync('pdftocairo', ['-png', '-singlefile', '-r', '130', src, path.join(imgDir, name)]); nimg++; return `img/${name}.png`; }
  const ext = path.extname(src).toLowerCase(); fs.copyFileSync(src, path.join(imgDir, name + ext)); nimg++; return `img/${name}${ext}`;
};
// \includegraphics{{"./figures/name with spaces"}.pdf} and {{./figures/a.b}.pdf} -> plain path
tex = tex.replace(/(\\includegraphics(?:\[[^\]]*\])?)\{\{"?([^"}]+)"?\}(\.[A-Za-z]+)?\}/g, '$1{$2$3}');
tex = tex.replace(/\\includegraphics(\[[^\]]*\])?\{([^}]+)\}/g, (m, o, f) => { const r = imgFor(f); return r ? `\\includegraphics{${r}}` : `\\textit{[Figure not available in the HTML conversion: see the PDF.]}`; });

// --- pandoc
const tmp = path.join(dir, '__fulltext_tmp.tex'), tpl = path.join(dir, '__tpl.html');
fs.writeFileSync(tmp, tex);
fs.writeFileSync(tpl, `<h1>$title$</h1>\n<p class="meta">$for(author)$$author$$sep$, $endfor$</p>\n$if(abstract)$<h2>Abstract</h2><div class="abs">$abstract$</div>$endif$\n$body$\n`);
const pargs = ['-f', 'latex', '-t', 'html5', '--mathjax', '--wrap=none', '--shift-heading-level-by=1', '--template', '__tpl.html', '-o', '__out.html'];
const bib = arg('bib'); if (bib) pargs.push('--citeproc', '--bibliography', bib, '-M', 'reference-section-title=References', '-M', 'link-citations=true');
pargs.push('__fulltext_tmp.tex');
try { execFileSync('pandoc', pargs, {cwd: dir, stdio: ['ignore', 'inherit', 'pipe']}); } catch (e) { console.error(String(e.stderr)); throw e; }
let body = fs.readFileSync(path.join(dir, '__out.html'), 'utf8');
body = body.replace(/<tr[^>]*>\s*(?:<t[dh][^>]*>\s*<\/t[dh]>\s*)+<\/tr>\s*/g, '');   // drop spacing-only table rows
{ // pandoc's heading depth varies by document: make top-level sections <h2>
  const lv = [...body.matchAll(/<h([1-6]) id=/g)].map(m => +m[1]), d = lv.length ? Math.min(...lv) - 2 : 0;
  if (d) body = body.replace(/<(\/?)h([1-6])(?=[ >])/g, (m, c, n) => (+n === 1 || (+n === 2 && !c && false)) ? m : '<' + c + 'h' + Math.max(2, Math.min(6, +n - d)));
  body = body.replace(/<h(\d)>Abstract<\/h\d>/, '<h2>Abstract</h2>'); }
for (const f of ['__fulltext_tmp.tex', '__tpl.html', '__out.html']) if (!process.env.KEEP) fs.rmSync(path.join(dir, f));

// --- wrap
const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const BASE = 'https://shavner.github.io/papers/', pdfFile = outName === 'fulltext.html' ? paper.pdf : (paper.appendix_pdf || paper.pdf);
const title = (label ? label + ': ' : '') + paper.title;
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)} (full text) | Avner Strulov-Shlain</title>
<meta name="description" content="Full text of ${e(title)} by ${e(paper.authors.join(', '))}.">
<link rel="canonical" href="${BASE}${slug}/${outName}">
<script>window.MathJax={tex:{tags:'none'}};</script>
<script defer src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js"></script>
<style>body{font:17px/1.6 Georgia,serif;max-width:48rem;margin:2rem auto;padding:0 1rem;color:#222}
h1{font-size:1.6rem;line-height:1.25}h2{font-size:1.25rem;margin-top:2rem}h3{font-size:1.1rem}a{color:#800000}
.meta{color:#555}.notice{background:#fff8e1;border:1px solid #e0c97f;padding:.7rem 1rem;font:15px/1.5 sans-serif}
img{max-width:100%;height:auto}figure{margin:1.5rem 0;text-align:center}figcaption{font-size:.9rem;text-align:left}
table{border-collapse:collapse;margin:1rem auto;font-size:.85rem;display:block;overflow-x:auto;max-width:100%}td,th{padding:.2rem .6rem}
caption{font-weight:bold;text-align:left;padding:.3rem 0}.footnotes{font-size:.88rem}nav,footer{font:14px sans-serif;color:#555}
footer{margin-top:3rem;border-top:1px solid #ddd;padding-top:1rem}mjx-container{overflow-x:auto;overflow-y:hidden}</style></head><body>
<nav><a href="./">← Paper page</a> · <a href="../">All papers</a></nav>
<p class="notice">This page was automatically converted from the paper's LaTeX source so that it can be read as ordinary web text. Tables, equations and figures may contain conversion errors. <strong>Please refer to the <a href="../pdf/${pdfFile}">linked PDF</a> for the authoritative text of the paper.</strong></p>
<article>
${body}
</article>
<footer>Research archive of <a href="https://www.avnershlain.com/">Avner Strulov-Shlain</a>, University of Chicago Booth School of Business. <a href="../">All papers</a>.</footer>
</body></html>`;
fs.writeFileSync(path.join(outDir, outName), html);
console.log(`wrote ${slug}/${outName}: ${(html.length / 1024) | 0} KB, ${nimg} images, ${Object.keys(refs).length} labels`);
const nTable = (body.match(/<table/g) || []).length;
if (nTable !== nTabular) console.log(`CHECK tables: ${nTabular} tabular environments in the source, ${nTable} tables in the HTML`);
if (missing.size) console.log('UNRESOLVED refs:', [...missing].join(', '));
if (lost.length) console.log('MISSING figures:', lost.join(', '));
