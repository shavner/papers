// Generates the archive from papers.json. Run: node build/build.mjs
import fs from 'fs'; import path from 'path'; import {fileURLToPath} from 'url'; import {execFileSync} from 'child_process';
const here=path.dirname(fileURLToPath(import.meta.url)), out=path.join(here,'..');
const BASE='https://shavner.github.io/papers/', HOME='https://www.avnershlain.com/', ME='Avner Strulov-Shlain';
const papers=JSON.parse(fs.readFileSync(path.join(here,'papers.json'),'utf8'));
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const css=`body{font:17px/1.6 Georgia,serif;max-width:46rem;margin:2rem auto;padding:0 1rem;color:#222}
h1{font-size:1.6rem;line-height:1.25}h2{font-size:1.2rem;margin:2rem 0 .2rem}a{color:#800000}
.meta{color:#555;margin:.1rem 0}.links a{margin-right:1rem;font-weight:bold}.abs{margin:.5rem 0 0}
nav,footer{font-size:.9rem;color:#555}footer{margin-top:3rem;border-top:1px solid #ddd;padding-top:1rem}`;
const cite=p=>{let s=p.venue; if(p.status!=='published') s=(p.status==='forthcoming'?'Forthcoming, ':'Conditionally accepted, ')+s;
  if(p.volume) s+=` ${p.volume}`+(p.issue?`(${p.issue})`:'')+(p.firstpage?`: ${p.firstpage}`+(p.lastpage?`–${p.lastpage}`:''):'');
  return s+(p.status==='published'||p.status==='forthcoming'?`, ${p.year}`:` (${p.year})`)+'.';};
const links=(p,pre)=>{const a=[];
  if(p.pdf) a.push(`<a href="${pre}pdf/${p.pdf}">PDF</a>`);
  if(p.fulltext) a.push(`<a href="${pre}${p.slug}/fulltext.html">Full text (HTML)</a>`);
  if(p.appendix_pdf) a.push(`<a href="${pre}pdf/${p.appendix_pdf}">Supplemental appendix (PDF)</a>`);
  if(p.fulltext) a.push(`<a href="${pre}${p.slug}/fulltext.md">Markdown</a>`);
  if(p.appendix_fulltext) a.push(`<a href="${pre}${p.slug}/appendix.html">Appendix (HTML)</a>`);
  if(p.alt_pdf) a.push(`<a href="${pre}pdf/${p.alt_pdf.file}">PDF: ${e(p.alt_pdf.label)}</a>`);
  if(p.doi) a.push(`<a href="https://doi.org/${p.doi}">Published version (DOI)</a>`); else if(p.publisher_url) a.push(`<a href="${p.publisher_url}">Published version</a>`);
  for(const l of p.other_links||[]) a.push(`<a href="${l.url}">${e(l.label)}</a>`);
  return a.join(' ');};
const page=(title,desc,canon,head,body)=>`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}</title><meta name="description" content="${e(desc)}"><link rel="canonical" href="${canon}">
${head}<style>${css}</style></head><body>
${body}
<footer>Research archive of <a href="${HOME}">${ME}</a>, University of Chicago Booth School of Business. <a href="${BASE}">All papers</a>.</footer>
</body></html>`;
for(const p of papers){
  const url=`${BASE}${p.slug}/`, m=[['citation_title',p.title],...p.authors.map(a=>['citation_author',a]),['citation_publication_date',p.date],
    [p.status==='conditionally accepted'?'citation_technical_report_institution':'citation_journal_title',p.status==='conditionally accepted'?'University of Chicago Booth School of Business':p.venue],
    ['citation_volume',p.volume],['citation_issue',p.issue],['citation_firstpage',p.firstpage],['citation_lastpage',p.lastpage],['citation_doi',p.doi],
    ['citation_abstract_html_url',url],['citation_fulltext_html_url',p.fulltext&&`${url}fulltext.html`],['citation_pdf_url',p.pdf&&`${BASE}pdf/${p.pdf}`]].filter(x=>x[1]);
  const ld={'@context':'https://schema.org','@type':'ScholarlyArticle',headline:p.title,author:p.authors.map(n=>({'@type':'Person',name:n})),datePublished:String(p.date).replace(/\//g,'-'),
    isPartOf:{'@type':'Periodical',name:p.venue},abstract:p.abstract,url,...(p.doi?{sameAs:`https://doi.org/${p.doi}`}:{})};
  const head=m.map(([k,v])=>`<meta name="${k}" content="${e(v)}">`).join('\n')+`\n<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>\n`;
  const body=`<nav><a href="../">← All papers</a></nav>
<article><h1>${e(p.title)}</h1>
<p class="meta">${p.authors.map(e).join(', ')}</p>
<p class="meta"><em>${e(cite(p))}</em>${p.note?' '+e(p.note):''}</p>
<p class="links">${links(p,'../')}</p>
<h2>Abstract</h2><p class="abs">${e(p.abstract)}</p></article>`;
  fs.mkdirSync(path.join(out,p.slug),{recursive:true});
  fs.writeFileSync(path.join(out,p.slug,'index.html'),page(`${p.title} | ${ME}`,p.abstract.slice(0,300),url,head,body));
}
const idx=`<h1>Research papers — ${ME}</h1>
<p>Papers by <a href="${HOME}">${ME}</a> (University of Chicago Booth School of Business) on behavioral economics, quantitative marketing, firm pricing, and public economics. Each entry has its own page with the abstract, citation details, and links to the paper.</p>
`+papers.map(p=>`<section><h2><a href="${p.slug}/">${e(p.title)}</a></h2>
<p class="meta">${p.authors.map(e).join(', ')}</p><p class="meta"><em>${e(cite(p))}</em>${p.note?' '+e(p.note):''}</p>
<p class="links">${links(p,'')}</p><p class="abs">${e(p.abstract)}</p></section>`).join('\n');
fs.writeFileSync(path.join(out,'index.html'),page(`Research papers | ${ME}`,`Research papers by ${ME}: abstracts, citation details, PDFs and full text.`,BASE,'',idx));
const today=new Date().toISOString().slice(0,10), urls=[BASE,...papers.flatMap(p=>[`${BASE}${p.slug}/`,p.fulltext&&`${BASE}${p.slug}/fulltext.html`,p.fulltext&&`${BASE}${p.slug}/fulltext.md`,p.appendix_fulltext&&`${BASE}${p.slug}/appendix.md`,p.appendix_fulltext&&`${BASE}${p.slug}/appendix.html`,p.pdf&&`${BASE}pdf/${p.pdf}`,p.appendix_pdf&&`${BASE}pdf/${p.appendix_pdf}`,p.alt_pdf&&`${BASE}pdf/${p.alt_pdf.file}`])].filter(Boolean);
fs.writeFileSync(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`<url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(out,'llms.txt'),`# ${ME} — research papers\n\n> Research archive of ${ME}, University of Chicago Booth School of Business: behavioral economics of firms and consumers, pricing, heuristics, inertia, privacy, redistribution. Homepage: ${HOME}\n\n## Papers\n\n`+papers.map(p=>`- [${p.title}](${BASE}${p.slug}/): ${p.authors.join(', ')}. ${cite(p)}${p.pdf?` PDF: ${BASE}pdf/${p.pdf}`:''}${p.fulltext?` Full text (Markdown): ${BASE}${p.slug}/fulltext.md`:''}${p.appendix_fulltext?` Appendix (Markdown): ${BASE}${p.slug}/appendix.md`:''}\n  ${p.abstract}`).join('\n\n')+'\n');
fs.writeFileSync(path.join(out,'.nojekyll'),'');

// --- post-process the full-text pages: figure alt text, and a Markdown copy of each (needs pandoc)
const plain=h=>h.replace(/<span class="math[^"]*">([\s\S]*?)<\/span>/g,'$1').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const dec=t=>t.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
let nAlt=0,nMd=0;
for(const p of papers) for(const [flag,name] of [['fulltext','fulltext'],['appendix_fulltext','appendix']]){
  const file=path.join(out,p.slug,name+'.html'); if(!p[flag]||!fs.existsSync(file)) continue;
  let html=fs.readFileSync(file,'utf8');
  // alt text = the caption that follows the image (sub-caption first, else the figure caption)
  html=html.replace(/<img\b([^>]*?)\s*\/?>/g,(m,attrs,off)=>{
    if(/\balt="(?!image"|")[^"]+"/.test(attrs)) return m;
    const cap=(html.slice(off,off+6000).match(/<figcaption>([\s\S]*?)<\/figcaption>/)||[])[1]; if(!cap) return m;
    nAlt++; return '<img '+attrs.replace(/\s*\balt="[^"]*"/,'').trim()+' alt="'+e(plain(cap).slice(0,400))+'" />';
  });
  fs.writeFileSync(file,html);
  // Markdown copy: math kept as LaTeX between $...$, images as absolute URLs
  let art=(html.match(/<article>([\s\S]*)<\/article>/)||[])[1]; if(!art) continue;
  const math=[]; art=art.replace(/<span class="math (inline|display)">([\s\S]*?)<\/span>/g,(m,kind,t)=>{ t=dec(t).trim().replace(/^\\[(\[]/,'').replace(/\\[)\]]$/,'').trim(); math.push(kind==='inline'?'$'+t+'$':'\n\n$$\n'+t+'\n$$\n\n'); return 'ZZMATH'+(math.length-1)+'ZZ'; });
  art=art.replace(/src="img\//g,'src="'+BASE+p.slug+'/img/');
  let md=execFileSync('pandoc',['-f','html','-t','gfm','--wrap=none'],{input:art,maxBuffer:1<<28}).toString().replace(/ZZMATH(\d+)ZZ/g,(m,i)=>math[+i]);
  const pdf=name==='fulltext'?p.pdf:(p.appendix_pdf||p.pdf);
  md='> Markdown copy of '+(name==='appendix'?'the supplemental appendix of ':'')+'"'+p.title+'" by '+p.authors.join(', ')+'. '+cite(p)+(p.doi?' https://doi.org/'+p.doi:'')+'\n> Automatically converted from the LaTeX source; tables, equations and figures may contain conversion errors. The authoritative text is the PDF: '+BASE+'pdf/'+pdf+'\n> Paper page: '+BASE+p.slug+'/\n\n'+md.replace(/\r\n/g,'\n');
  fs.writeFileSync(path.join(out,p.slug,name+'.md'),md); nMd++;
}
console.log('alt texts added:',nAlt,'| markdown copies:',nMd);
console.log('built',papers.length,'papers,',urls.length,'urls');
