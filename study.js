const href=(t,id)=>'#'+t+(id?'/'+id:'');
function wrap(s,c=''){main.innerHTML=`<div class="read ${c}">${s}</div>`}
const tag=(s,c='violet')=>`<span class="tag" ${style(c)}>${dot(c)}${esc(s)}</span>`;
const tabs=(arr,cur)=>`<div class="tabs">${arr.map(([id,title,link])=>`<a class="${cur===id?'current':''}" href="#${link}">${esc(title)}</a>`).join('')}</div>`;
const hero=(k,title,s='',extra='')=>`<div class="intro">${k?`<div class="eyebrow">${esc(k)}</div>`:''}<h1>${esc(title)}</h1>${s?`<p>${esc(s)}</p>`:''}${extra}</div>`;
const nodePill=i=>`<a class="nodepill" href="#entry/${i}">${dot(i)}${esc(N[i].short)}</a>`;
const nodePills=ids=>`<div class="btns">${unique(ids).map(nodePill).join('')}</div>`;
const edgePair=e=>`<div class="pair">${nodePill(e.a)} <span>${['holography','dual'].includes(e.kind)?'⟷':'⟶'}</span> ${nodePill(e.b)}</div>`;
const topicRefs=i=>papers.filter(p=>p.nodes.includes(i));
const topicResults=i=>results.filter(r=>r.nodes.includes(i));
const relatedLabs=i=>LABS.filter(l=>l.nodes.includes(i));
function source(r,note=true){
 return `<div class="source"><div class="row between"><small>${esc(r.type)} · ${r.year}</small>${bookmark('p-'+r.id)}</div><a class="srcTitle" href="#paper/${r.id}">${esc(r.title)}</a>
 <small class="author">${esc(r.authors)}</small>${note?`<p>${rich(r.note)}</p>`:''}
 <div class="row sourcelinks"><a href="${esc(r.url)}" rel="noopener noreferrer" target="_blank">Open source</a><a href="#papers/p-${r.id}">View in web</a></div></div>`
}
const sources=(ids,title='Selected sources')=>!ids.length?'':`<section class="sources"><h2>${esc(title)}</h2>${fullrefs(ids).map(r=>source(r)).join('')}</section>`;
const listed=(url,title,meta,ic='book')=>`<a href="#${url}" class="listed">${ico(ic)}<span>${esc(title)}<small>${esc(meta)}</small></span>${ico('next',16)}</a>`;
const rlink=r=>listed('result/'+r.id,r.name,r.type,'layers');
const llink=l=>listed('labs/'+l.id,l.title,l.subtitle,'lab');
function edgeDetail(e,from){
 const q=at(e,from);
 return `<details class="fold"><summary>${dot(q)}<span>${esc(N[q].short)}<small>${esc(e.label)}</small></span>${chip(kinds[e.kind])}${ico('down',16)}</summary>
 <div class="foldbody">${edgePair(e)}${chip(statuses[e.status])}<p>${rich(e.text)}</p>
 <a class="textlink" href="#map/${from}/local/${e.id}">Explore this connection</a>${fullrefs(e.refs).map(r=>listed('paper/'+r.id,r.title,r.year+' · '+r.authors,'papers')).join('')}</div></details>`
}
function entry(id){
 const n=N[id],rs=topicResults(id),ls=relatedLabs(id),bs=topicRefs(id).filter(r=>r.type==='Book'),idx=nodes.indexOf(n);
 if(!seen.includes(id)){seen.push(id);write('seen',seen)}
 wrap(`<div class="row between strip"><a href="#map/${id}/local">${ico('map')}Theory map</a><div class="row">${iconBtn('link','link','Copy link')}${bookmark(id)}</div></div>
 <div class="columns" ${style(n)}><article>
 ${tag(family[n.group]+' · '+dim(n),n)}<h1>${esc(n.name)}</h1>
 <p class="lead">${rich(n.summary,id)}</p><p>${rich(n.body,id)}</p>${eq(n.formula)}
 <div class="example"><h3>Worked example</h3><p>${rich(n.example,id)}</p></div>
 ${ls.length?`<h2>Experiment</h2>${ls.map(llink).join('')}`:''}
 ${rs.length?`<h2>Theorems & calculations</h2>${rs.map(rlink).join('')}`:''}
 <h2>Connections <small>${rel[id].length}</small></h2>${rel[id].slice().sort((a,b)=>countFor(b)-countFor(a)).map(e=>edgeDetail(e,id)).join('')}
 ${sources(n.refs)}${bs.length?sources(bs.map(r=>r.id),'Books to explore'):''}
 <div class="btns"><a href="#library" class="btn">Browse all entries</a><a href="#entry/${nodes[(idx+1)%nodes.length].id}" class="btn">Next · ${esc(nodes[(idx+1)%nodes.length].short)}</a></div>
 </article><aside class="rail"><h3>Explore this theory</h3>
 ${listed('map/'+id+'/local','Local map',rel[id].length+' connections','map')}
 ${listed('papers/n-'+id,'Research web','Papers and results','papers')}
 <button class="listed" data-do="path:${id}">${ico('routes')}<span>Trace a path<small>Choose a second theory</small></span></button>
 ${trails.filter(t=>t.ids.includes(id)).map(t=>listed('routes/'+t.id,t.title,'Guided route','routes')).join('')}
 </aside></div>`)
}
function glossPage(id){
 const g=termObjs[id];
 wrap(`<a class="textlink" href="#library/glossary">Glossary</a><article>${hero('Definition',g.name)}<p class="lead">${esc(g.summary)}</p><p>${rich(g.body,id)}</p><div class="example"><h3>Example</h3><p>${rich(g.example,id)}</p></div>${listed('entry/'+g.see,N[g.see].name,'Related entry and references')}</article>`,'narrow')
}
const sorted=nodes.slice().sort((a,b)=>a.name.localeCompare(b.name));
const options=(id)=>sorted.map(n=>`<option value="${n.id}" ${n.id===id?'selected':''}>${esc(n.name)} · ${dim(n)}</option>`).join('');
const familyOpts=()=>`<option value="">All areas</option>${groupIDs.map(i=>`<option value="${i}">${family[i]}</option>`).join('')}`;
const dimOpts=()=>`<option value="">Every dimension</option>${unique(nodes.map(n=>n.dim)).sort((a,b)=>(+a||0)-(+b||0)).map(i=>`<option value="${i}">${i==='var'?'Various':i+'D'}</option>`).join('')}`;
const input=(s,id='query')=>`<input type="search" placeholder="${esc(s)}" aria-label="${esc(s)}" autocomplete="off" id="${id}">`;
const match=(s,q)=>q.split(' ').every(t=>key(s).includes(t));
const nodeSearch=n=>key([n.name,n.short,n.summary,n.body,n.example,family[n.group],dim(n),n.id].join(' '));
const paperSearch=p=>key([p.title,p.authors,p.year,p.url,p.note,...p.nodes.map(x=>N[x].short)].join(' '));
const resultSearch=t=>key([t.name,t.type,t.assume,t.statement,...t.nodes.map(x=>N[x].short)].join(' '));
const nlink=n=>`<a class="listed" href="#entry/${n.id}">${dot(n)}<span>${esc(n.name)}<small>${esc(n.summary)}</small></span>${chip(dim(n))}</a>`;
const glink=g=>listed('glossary/g'+glossary.indexOf(g),g.name,g.summary);
function searchBox(){
 modal(mhead('Search theories, papers and more')+`${input('Theory, connection, theorem or author','global')}<div id="hits"></div>`);
 let v=$('#global'),o=$('#hits');v.focus();
 function run(){
 let q=key(v.value);if(!q){o.innerHTML='<h3>Explore theories</h3>'+unique([...hist,'m','n4','cs3','a','geomlang']).filter(x=>N[x]).slice(0,6).map(i=>nlink(N[i])).join('');return}
 let groups=[['Entries',sorted.filter(x=>match(nodeSearch(x),q)).sort((a,b)=>Number(match(b.name+b.short,q))-Number(match(a.name+a.short,q))),nlink],['Glossary',glossary.filter(g=>match(g.name+' '+g.also.join(' '),q)),glink],['Labs',LABS.filter(l=>match(l.title+' '+l.subtitle,q)),llink],['Connections',edges.filter(e=>match([e.label,e.tag,kinds[e.kind],N[e.a].short,N[e.b].short,...e.checks.map(c=>c.label)].join(' '),q)),e=>listed('map/'+e.a+'/local/'+e.id,e.label,N[e.a].short+' · '+N[e.b].short,'map')],['Results',results.filter(x=>match(resultSearch(x),q)),rlink],['Readings',papers.filter(x=>match(paperSearch(x),q)),p=>listed('paper/'+p.id,p.title,p.authors+' · '+p.year,'papers')]];
 o.innerHTML=groups.filter(x=>x[1].length).map(([s,items,f])=>`<h3>${s}</h3>${items.slice(0,6).map(f).join('')}${items.length>6?`<details><summary>More matches</summary>${items.slice(6).map(f).join('')}</details>`:''}`).join('')||'<p>No matches. Try a shorter term or a surname.</p>'
 }
 v.oninput=run;v.onkeydown=e=>{if(e.key==='Enter')o.querySelector('a')?.click()};run()
}
function library(section='entries'){
 const sub=section||'entries',gl=sub==='glossary',cp=sub==='reductions',sv=sub==='saved';
 wrap(hero('Library',gl?'Glossary':cp?'Compactifications':sv?'Bookmarks':'Theory index',cp?'Compare a parent theory with its compactification. Each row states what was held fixed or discarded.':gl?'Open any term for its definition, notation, and an example.':sv?'Bookmarks and recently read entries stay in this browser.':'Explore '+nodes.length+' entries across '+groupIDs.length+' areas. Dimensions refer to the named theory, worldsheet, or AdS factor.')+
 tabs([['entries','Entries','library'],['reductions','Compactifications','library/reductions'],['glossary','Glossary','library/glossary'],['saved','Bookmarks','library/saved'],['about','About','library/about']],sub)+
 (sub==='about'?`<article><h2>How to explore</h2><p>Start from a question. A path shows how two entries are related. Each step may change the scale, background, field content or observables. Read the assumptions before composing steps. Use the paper web to follow an argument to its sources.</p><h2>How the map is arranged</h2><p>Distances depend on the number of distinct research papers attached to each specific relation. You can also include reviews and lectures in Filters. Focus puts the selected theory at the center. Its closest neighbors have the most indexed papers in common with it on a direct link. The complete map balances all desired distances at once, so some are approximate. Node colors identify subject areas. The color and short label of a line describe its relationship.</p><h2>What a label means</h2>
 ${[['Exact in scope','An identity, mathematical statement or exact calculation under the assumptions given. It need not establish a broader physical duality.'],['Protected sector','A statement about particular supercharges, observables or indices.'],['Effective','A controlled approximation, truncation or low-energy regime.'],['Construction','A definition, engineering prescription, deformation or model.'],['Conjecture','A proposed identification with evidence and open questions.']].map(x=>listedText(...x)).join('')}
 <h2>Reading the evidence</h2><p>This is a curated research collection. The sources include original work, surveys, lecture notes and monographs. Years may refer to the preprint or edition shown. A paper attached to a link can support a particular step without proving the entire correspondence. The paper web is built from shared subjects and explicit references in this collection. It does not report citation counts.</p><p>Choose a reading list and export its filtered matches as RIS for reference managers. Entries preserve the author lists, dates and URLs displayed here. Import metadata may differ from the final published edition.</p><p>Equations use local KaTeX fonts. The diagrams are schematic unless an experiment gives a precise numerical prescription. Natural units are used unless specified. External links require a connection and some books require access.</p></article>`:
 `<div class="filters">${input(gl?'Search definitions':cp?'Search a space or theory':'Search entries')}${gl?'':`<select aria-label="Area" id="fam">${familyOpts()}</select><select aria-label="Dimension" id="dim">${dimOpts()}</select>`}${iconBtn('reset','clearFields','Reset filters')}</div>
 <div id="listcount"></div><div id="listing"></div>`));
 if(sub==='about')return;
 function fill(){
 let q=key($('#query').value),f=$('#fam')?.value,d=$('#dim')?.value,ok=n=>(!f||f===n.group)&&(!d||d===n.dim);
 let a=gl?glossary.filter(g=>match(g.name+' '+g.also.join(' ')+' '+g.summary,q)):cp?edges.filter(e=>e.kind==='compact'&&[N[e.a],N[e.b]].some(ok)&&match([N[e.a].name,N[e.b].name,e.label,e.text].join(' '),q)):sorted.filter(n=>(!sv||saved.includes(n.id))&&ok(n)&&match(nodeSearch(n),q));
 let x=sv?papers.filter(r=>saved.includes('p-'+r.id)&&r.nodes.some(i=>ok(N[i]))&&match(paperSearch(r),q)):[],z=sv?results.filter(r=>saved.includes('t-'+r.id)&&r.nodes.some(i=>ok(N[i]))&&match(resultSearch(r),q)):[];
 $('#listcount').textContent=a.length+x.length+z.length+' matches';
 $('#listing').innerHTML=(gl?a.map(glink):cp?a.map(e=>`<div class="reduction">${edgePair(e)}<div><h3>${esc(e.label)}</h3><p>${rich(e.text)}</p><a class="textlink" href="#map/${e.a}/local/${e.id}">Assumptions & sources</a></div></div>`):a.map(nlink)).join('')+x.map(r=>source(r,false)).join('')+z.map(rlink).join('')||'<p>No matches here.</p>';
 if(sv&&!q&&!f&&!d)$('#listing').innerHTML+='<h2>Reading history</h2>'+seen.slice().reverse().filter(i=>N[i]).map(i=>nlink(N[i])).join('')
 }
 $$('.filters input,.filters select').forEach(e=>e.oninput=fill);fill()
}
const listedText=(s,t)=>`<h3>${esc(s)}</h3><p>${esc(t)}</p>`;
const trails=[
 ['strings','Five superstrings, one web','What happens to momentum, winding, and coupling as you cross the web?','m iia iib typei hetso hete8 m','Why does Type IIB lead to Type I on this path?','The orientifold projection changes the spectrum. It is a construction with extra open-string data, so this step cannot be inverted as a simple T-duality.'],
 ['langlands','From six dimensions to Langlands','Follow the twist from a torus compactification to mirror symmetry on Hitchin moduli.','six20 five n4 gltwist hitchin langlands geomlang','Where does a mathematical theorem enter?','The final unramified mathematical statement uses precisely specified categories. Its proof is separate from the physical motivation by electric–magnetic duality.'],
 ['knots','From knots to mirror curves','Follow a Wilson loop from a three-manifold to a curve in a mirror geometry.','cs3 conifold knotbrane btop bcov','What might go wrong when you solve a mirror equation for just one coordinate?','Dividing by a coefficient that vanishes in a limit can hide an entire vertical component. Try the unknot experiment at the factorization point.'],
 ['twists','Two twists, two geometries','Compare the observables of the A- and B-models and their boundary conditions.','sigma a fukaya hms bbrane b sigma','Do the two twists on a single target generally agree?','No. The mirror statement generally changes the target. Also check the axial R-symmetry anomaly before defining the B twist.'],
 ['gravity','Two limits of the D3-brane','Why do a gauge theory and strings in anti-de Sitter space describe related physics?','iib d3 ads5 n4 wilson-ads','Can classical gravity compute every finite-rank answer?','No. Suppressing both curvature corrections and string loops requires a suitable large-rank, large-coupling regime.'],
 ['fields','From BF to two-dimensional QCD','Track what the area term and dynamical quarks change.','bf4 bf2 ym2 qcd2 wzw','When is there an area dependence?','The quadratic auxiliary-field term introduces area in Yang–Mills. Dynamical quarks add further information beyond the pure gauge heat kernel.'],
 ['cs','Three meanings of Chern–Simons','Find the common structures and locate the differences in dimension and holomorphy.','sixcs btop atop cs3 cs4 integrable','Why does the extra complex direction matter?','Line operators can move holomorphically in a spectral parameter. Four-dimensional Chern–Simons theory is topological only along the other two directions.'],
 ['agt','Class S and conformal blocks','Cut a surface, choose a duality frame and compare an instanton sum to a conformal block.','six20 classs n2 omega instanton agt liouville','Is a single block already a full correlator?','A block depends on the chosen channel and internal weight. Gluing, including measures and structure constants, enters a full correlator.'],
 ['three','An M5-brane and a three-manifold','Compare compact Chern–Simons, its analytic continuation, and protected three-dimensional observables.','six20 three3 complexcs cs3 khovanov blocks','What extra datum enters analytic continuation?','A choice of integration cycle controls which flat connections contribute and how the decomposition changes across Stokes walls.'],
 ['qcd','Confinement and generalized symmetry','Decide when a line can be screened and why that changes a confinement diagnostic.','qcd4 ym4 oneform defects noninv symtft','What can screen a fundamental Wilson line?','Dynamical fundamental matter can break the electric center symmetry. An area law in pure Yang–Mills no longer serves as the same sharp test.'],
 ['torus','Geometric engineering','Compactify through a threefold and read a four-dimensional gauge theory from its periods.','m sixcy iia-cy n2 sw maxwell','Does the Abelian description remain sufficient at a singular point?','A BPS state can become massless. Keeping only photons then integrates out a state that should be retained in the effective theory.'],
 ['chain','From four-dimensional Chern–Simons to a spin chain','Follow spectral parameters through integrable lattices to a planar dilatation operator.','cs4 integrable spin n4 ads5','Does integrability prove the full gauge/gravity correspondence?','The one-loop spin chain tests a small set of operators. It does not control all couplings, nonplanar effects or every observable.'],
 ['poisson','From a bivector to a product','See how a boundary observable in two dimensions encodes an associative multiplication.','bf2 psm deform','What does the deformation parameter mean here?','It is a formal variable. Associativity holds order by order, without assuming the series converges for a nonzero numerical value.'],
 ['rw','A three-dimensional path to the B-model','Travel through a topological twist of a theory with eight supercharges.','mirror3 rw b bbrane hms','Can any target be used in the three-dimensional model?','The original Rozansky–Witten construction uses hyperkähler geometry. Ordinary complex geometry alone does not supply its symplectic pairing.'],
 ['ym','A ladder of gauge theories','Separate classical dimensional reduction from decoupling dynamical fields.','ym6 ym5 ym4 ym3 adj2 ym2 gt','Why is pure Yang–Mills not automatic in the next dimension?','Internal components of the gauge field can survive as light adjoint scalars. Their potential and masses must be examined before dropping them.']
].map(([id,title,question,path,q,answer])=>({id,title,question,ids:path.split(' '),q,answer}));
function shortest(a,b,ban=false,directed=false){
 const queue=[[a]],seen=new Set([a]);while(queue.length){
 let path=queue.shift(),last=path.at(-1);if(last===b)return path;
 for(let e of rel[last]){if(ban&&e.status==='conjecture'||directed&&last!==e.a&&!['dual','holography'].includes(e.kind))continue;
 let i=at(e,last);if(!seen.has(i)){queue.push([...path,i]);seen.add(i)}}
 }return []
}
function pathBox(start='m'){
 modal(mhead('Find a path')+`<p>Find a shortest chain of documented connections. Reading a reduction backward gives context without reconstructing the higher-dimensional theory.</p>
 <label class="field">From<select id="from">${options(start)}</select></label><label class="field">To<select id="to">${options(start==='geomlang'?'cs3':'geomlang')}</select></label>
 <label class="row"><input type="checkbox" id="noc">Exclude conjectural links</label><label class="row"><input type="checkbox" id="dir">Respect the direction of constructions</label>
 <div class="btns"><button class="btn primary" data-do="trace">Trace path</button><button class="btn" data-do="swap">Swap endpoints</button></div><p id="err"></p>`)
}
function routes(id,...args){
 if(!id){
 const last=read('resume',null);
 wrap(hero('Guided reading','Routes through the web','Choose a question or find a path between any two entries. A chain may pass through several different regimes.',`<div class="btns"><button class="btn primary" data-do="path:m">${ico('routes')}Find a path</button>${last?`<a class="btn" href="#routes/${last}">Resume reading</a>`:''}</div>`)+`<div class="tracklist">${trails.map(t=>`<a href="#routes/${t.id}" class="track"><span><h2>${esc(t.title)}</h2><p>${esc(t.question)}</p></span><div class="chain">${t.ids.map(i=>dot(i)).join('')}<small>${done.includes('r-'+t.id)?'Complete':t.ids.length-1+' steps'}</small></div>${ico('next')}</a>`).join('')}</div>`);return
 }
 let t=trails.find(t=>t.id===id),custom=id==='path';
 if(custom){let [a,b,bc,d]=args;if(!N[a]||!N[b])return routes();t={id,title:N[a].short+' to '+N[b].short,question:'A shortest path on the map. Each step has its own assumptions.',ids:shortest(a,b,bc==='1',d==='1')}}
 if(!t||!t.ids.length)return routes();
 write('resume',[id,...args].join('/'));
 wrap(`<a href="#routes" class="textlink">All routes</a>${hero('',t.title,t.question)}<div class="trail">${t.ids.map((i,k)=>{
 let n=N[i],j=t.ids[k+1],e=j?between(i,j):null;
 return `<div class="stop" ${style(n)}>${dot(i)}<a href="#entry/${i}"><h2>${esc(n.name)}</h2></a><p>${rich(n.summary,i)}</p>
 ${e?`<div class="pass"><div class="row">${chip(statuses[e.status])}${chip(kinds[e.kind])}</div><h3>${esc(e.label)}</h3>
 ${e.a!==i&&!['dual','holography'].includes(e.kind)?`<small>Following the link back to ${esc(N[j].short)}</small>`:''}
 <p>${rich(e.text)}</p><a class="textlink" href="#map/${i}/local/${e.id}">Inspect sources</a></div>`:''}</div>`
 }).join('')}</div>
 ${!custom?`<div class="example"><h3>${esc(t.q)}</h3><details><summary>Check your reasoning</summary><p>${rich(t.answer)}</p></details></div><button class="btn primary" data-do="finish:${t.id}">${done.includes('r-'+t.id)?'Completed':'Mark complete'}</button>`:''}
 <div class="btns"><button class="btn" data-do="path:${t.ids.at(-1)}">Trace another path</button><a class="btn" href="#routes">All routes</a></div>`,'narrow')
}

const paperTabs=(sub)=>tabs([['web','Research web','papers'],['orbit','Literature in orbit','papers/orbit'],['results','Results · '+results.length,'papers/results'],['readings','Papers & notes','papers/readings'],['books','Books','papers/books']],sub);
function paperMap(id,chosen,lens){
 if(id==='orbit')return paperOrbit(chosen,lens);
 if(['results','readings','books'].includes(id))return catalog(id);
 const [role,code]=[(id||'').slice(0,1),(id||'').slice(2)];
 const r=role==='p'?R[code]:null,t=role==='t'?T[code]:null,n=!r&&!t?(N[code]||N.iia):null,
   related=r?results.filter(s=>s.refs.includes(r.id)):t?[t]:topicResults(n.id),
   topics=r?r.nodes:t?t.nodes:[n.id],
   refs=r?[r]:t?fullrefs(t.refs):unique([...fullrefs(n.refs),...related.flatMap(x=>fullrefs(x.refs)),...topicRefs(n.id)]);
 const descriptor=(k,i)=>{let a=k==='p'?R[i]:k==='t'?T[i]:N[i];return {k,i,label:k==='p'?a.title:a.name,meta:k==='p'?a.type+' · '+a.year:k==='t'?a.type:family[a.group],c:k==='p'?'gold':k==='t'?'teal':a.group}};
 const focus=descriptor(n?'n':r?'p':'t',n?.id||r?.id||t?.id);
 const A=refs.map(p=>descriptor('p',p.id)),B=related.map(x=>descriptor('t',x.id)),C=topics.map(i=>descriptor('n',i));
 const also=unique(topics.flatMap(i=>topicRefs(i))).filter(p=>p!==r).sort((a,b)=>b.nodes.filter(x=>topics.includes(x)).length-a.nodes.filter(x=>topics.includes(x)).length);
 let left=r?C:A,right=t?C:B;
 let context=false;
 if(r&&!right.length){right=also.slice(0,12).map(p=>descriptor('p',p.id));context=true}
 if(n&&!right.length){right=unique(rel[n.id].map(e=>at(e,n.id))).map(i=>descriptor('n',i));context=true}
 const centerurl=(n?'entry/':r?'paper/':'result/')+focus.i;
 const pick=d=>`<a href="#papers/${d.k}-${d.i}" class="twig" ${style(d.c)} title="${esc(d.label)}"><small>${esc(d.meta)}</small><b>${esc(d.label)}</b></a>`;
 const topTitle=r?'Linked theories':'Sources',bottomTitle=t?'Linked theories':context?(r?'Shared subjects':'Related entries'):'Results';
 wrap(`${paperTabs('web')}<div class="row between webhead"><h1>Research web</h1><div class="row"><a class="btn" href="#papers/orbit/${r?'p-'+r.id:t?'t-'+t.id:related.length?'t-'+related[0].id:'p-'+refs[0].id}">${ico('map')}Full web</a><button class="btn" data-do="pick">${ico('find')}Change focus</button></div></div>
 <p class="webcaption">${r?(context?'These readings share a subject with the selected source. The lines do not indicate citations.':'See which theories and worked results use this reading.'):t?'Read the sources for this result and explore the theories where it applies.':'Follow a subject to its readings and '+(context?'neighboring entries.':'worked results.')} Select a branch to recenter the web.</p>
 <section class="papergraph">
 <div class="hub" ${style(focus.c)}>${tag(focus.meta,focus.c)}<h2>${esc(focus.label)}</h2><a class="btn primary" href="#${centerurl}">${ico('book')}${r?'Read note':t?'See argument':'Read entry'}</a></div>
 <div class="branches left"><div class="branchhead">${topTitle}</div>${left.slice(0,5).map(pick).join('')}</div>
 <div class="branches right"><div class="branchhead">${bottomTitle}</div>${right.slice(0,5).map(pick).join('')}</div><svg id="threads" aria-hidden="true"></svg></section>
 <div class="row between graphnotes"><small>Up to five branches per side. All links are listed below.</small><a class="textlink" href="#library/about">How links work</a></div>
 <div class="paircols"><section><h2>${topTitle}</h2>${left.map(pick).join('')}</section><section><h2>${bottomTitle}</h2>${right.map(pick).join('')}</section></div>`);
 const frame=$('.papergraph');
 function draw(){
 if(!$('#threads'))return;
 const rect=frame.getBoundingClientRect(),hub=$('.hub').getBoundingClientRect(),svg=$('#threads');
 svg.innerHTML=$$('.papergraph .twig').map(b=>{
 let br=b.getBoundingClientRect(),onLeft=br.left<hub.left,ax=(onLeft?br.right:br.left)-rect.left,ay=br.top+br.height/2-rect.top,bx=(onLeft?hub.left:hub.right)-rect.left,by=hub.top+hub.height/2-rect.top,c=(ax+bx)/2;
 return `<g stroke="${getComputedStyle(b).getPropertyValue('--c')}" stroke-width="1.35" fill="none"><path opacity=".65" d="M${ax} ${ay} C${c} ${ay} ${c} ${by} ${bx} ${by}"/><circle cx="${ax}" cy="${ay}" r="3"/><circle cx="${bx}" cy="${by}" r="4"/></g>`
 }).join('')
 }observer=new ResizeObserver(draw);observer.observe(frame);draw()
}
function catalog(id){
 let rt=id==='results',book=id==='books';
 wrap(paperTabs(id)+hero('',rt?'Theorems & calculations':book?'Books & monographs':'Papers & lecture notes',rt?'Open a statement to check its hypotheses, follow the argument, and find the original literature.':book?'Reading pointers for the main subject areas. Publisher access varies by title.':'Open a title to explore its related results. External links lead to the original papers or publishers.')+
 `<div class="filters">${input(rt?'Search statements':'Search by author, topic or year')}<select aria-label="Area" id="fam">${familyOpts()}</select>
 <select id="type" aria-label="${rt?'Result type':'Sort by'}">${rt?`<option value="">All results</option>${unique(results.map(x=>x.type)).map(s=>`<option>${esc(s)}</option>`).join('')}`:'<option>Newest first</option><option>Oldest first</option><option>By author</option>'}</select>${iconBtn('reset','clearFields','Reset filters')}</div><div id="listcount"></div><div id="listing"></div>`);
 function fill(){
 const f=$('#fam').value,q=key($('#query').value),t=$('#type').value;
 let items=(rt?results:papers).filter(o=>(!f||o.nodes.some(i=>N[i].group===f))&&(rt?!t||o.type===t:(o.type==='Book')===book)&&match(rt?resultSearch(o):paperSearch(o),q));
 if(!rt)items.sort((x,y)=>t==='By author'?x.authors.localeCompare(y.authors):t==='Newest first'?y.year-x.year:x.year-y.year);
 $('#listcount').textContent=rt?items.length+' matches':items.length?'':'No matches';if(!rt&&items.length){$('#listcount').insertAdjacentHTML('beforeend',' <button class="textlink" id="ris">Export matches as RIS</button>');$('#ris').onclick=()=>saveRIS(items)}
 const el=$('#listing');el.innerHTML='';let k=0;
 function more(){let chunk=items.slice(k,k+30);k+=30;$('#more')?.remove();el.insertAdjacentHTML('beforeend',chunk.map(x=>rt?rlink(x):source(x)).join('')+(k<items.length?'<button class="btn" id="more">Show more</button>':''));if($('#more'))$('#more').onclick=more}
 more()
 }
 $$('.filters input,.filters select').forEach(e=>e.oninput=fill);fill()
}
function paperPage(id){
 const r=R[id],rs=results.filter(x=>x.refs.includes(r.id)),ed=edges.filter(e=>e.refs.includes(id)),ls=LABS.filter(l=>fullrefs(l.refs).includes(r));
 wrap(`<div class="row between strip"><a href="#papers/${r.type==='Book'?'books':'readings'}">${ico('papers')} Browse readings</a>${bookmark('p-'+id)}</div>
 <article>${tag(r.type+' · '+r.year,'gold')}<h1>${esc(r.title)}</h1><p class="lead">${esc(r.authors)}</p><p>${rich(r.note)}</p>
 <div class="btns"><a class="btn primary" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Open source</a><a class="btn" href="#papers/p-${id}">Research web</a><a class="btn" href="#papers/orbit/p-${id}">Literature in orbit</a>${iconBtn('link','link','Copy link')}</div>
 <h2>Related subjects</h2>${nodePills(r.nodes)}
 ${rs.length?'<h2>Results</h2>'+rs.map(rlink).join(''):''}${ls.length?'<h2>Labs</h2>'+ls.map(llink).join(''):''}
 ${ed.length?'<h2>Connections using this source</h2>'+ed.map(e=>listed('map/'+e.a+'/local/'+e.id,e.label,N[e.a].short+' · '+N[e.b].short,'map')).join(''):''}</article>`,'narrow')
}
function resultPage(id){
 const r=T[id],ls=LABS.filter(l=>l.nodes.some(i=>r.nodes.includes(i))).slice(0,3);
 wrap(`<div class="row between strip"><a href="#papers/results">${ico('layers')} Theorems & calculations</a>${bookmark('t-'+id)}</div>
 <article>${tag(r.type,'teal')}<h1>${esc(r.name)}</h1>
 <h2>Assumptions</h2><p>${rich(r.assume)}</p><div class="example"><h3>Statement</h3><p>${rich(r.statement)}</p></div>
 <h2>${r.type==='Theorem'?'Proof outline':r.type==='Conjecture'?'Evidence':'Argument'}</h2>${steps(r.steps)}
 <h2>Scope</h2><p>${rich(r.caveat)}</p>
 <div class="btns"><a href="#papers/t-${r.id}" class="btn primary">${ico('map')}Open research web</a>${iconBtn('link','link','Copy link')}</div>
 ${nodePills(r.nodes)}${ls.length?'<h2>Related experiments</h2>'+ls.map(llink).join(''):''}${sources(r.refs)}</article>`,'narrow')
}
const steps=items=>`<ol class="steps">${items.map(x=>`<li>${rich(x)}</li>`).join('')}</ol>`;
function pickFocus(){
 modal(mhead('Focus the research web')+`${input('Enter a subject, result or author','pickq')}<div id="hits"></div>`);
 const fill=()=>{let q=key($('#pickq').value);
 let sets=[['Entries',sorted,n=>n.name+' '+n.short, 'n'],['Results',results,t=>t.name,'t'],['Readings',papers,p=>p.title+' '+p.authors+' '+p.year,'p']];
 $('#hits').innerHTML=sets.map(([label,arr,fn,k])=>{
 let items=arr.filter(x=>match(fn(x),q));return items.length?'<h3>'+label+'</h3>'+items.slice(0,15).map(x=>listed('papers/'+k+'-'+x.id,x.title||x.name,x.authors||x.type||family[x.group],'map')).join(''):''}).join('')||'<p>No matches.</p>'
 };$('#pickq').oninput=fill;$('#pickq').focus();fill()
}
let activeLab=null;
function labs(id){
 const lab=LABS.find(x=>x.id===id);activeLab=lab;
 if(!lab){
 wrap(hero('Interactive physics','Experiments','Make a prediction, change one quantity, and compare the new outcome with the equations. Each experiment states its approximation.')+`<div class="labgallery">${LABS.map(l=>`<a class="labcard" href="#labs/${l.id}"><div class="mini">${l.render(Object.fromEntries(l.controls.map(c=>[c.key,c.value]))).svg}</div><div class="ltext">${tag(l.type,l.nodes[0])}<h2>${esc(l.title)}</h2><p>${esc(l.subtitle)}</p><small>${done.includes('l-'+l.id)?'Checkpoint passed':'Open experiment'}</small></div></a>`).join('')}</div>`);return
 }
 let l=lab;
 wrap(`<div class="strip row between"><a href="#labs">${ico('lab')} All experiments</a>${iconBtn('link','link','Copy link')}</div>${hero(l.type,l.title,l.subtitle)}
 <div class="labspace"><div class="viz"><div id="svg"></div><p id="caption" aria-live="polite"></p></div>
 <div class="labcontrols"><div class="row between"><h3>Parameters</h3><button class="btn" data-do="resetlab">${ico('reset')}Reset</button></div>
 ${l.controls.map(c=>`<label class="field"><span class="row between">${esc(c.label)}<output id="o-${c.key}"></output></span>${c.options?`<select id="c-${c.key}">${c.options.map(([k,v])=>`<option value="${k}" ${k===c.value?'selected':''}>${esc(v)}</option>`).join('')}</select>`:`<input type="range" id="c-${c.key}" step="${c.step}" min="${c.min}" max="${c.max}" value="${c.value}">`}</label>`).join('')}<div id="result"></div>
 </div></div><article class="labtext"><h2>What the plot measures</h2><p>${rich(l.intro)}</p>${eq(l.formula)}
 <h2>Work it out</h2>${steps(l.steps)}<div id="quiz"></div>
 <h2>Explore the theories</h2>${nodePills(l.nodes)}${sources(l.refs)}
 <div class="btns"><a class="btn" href="#labs">All labs</a><a class="btn primary" href="#labs/${LABS[(LABS.indexOf(l)+1)%LABS.length].id}">Next experiment</a></div></article>`);
 $$('.labcontrols input,.labcontrols select').forEach(c=>c.oninput=renderLab);renderLab();quiz()
}
function renderLab(){
 let l=activeLab;if(!l||!$('#svg'))return;
 const p={};for(let c of l.controls){let u=$('#c-'+c.key);p[c.key]=+u.value;if(!c.options)$('#o-'+c.key).textContent=u.value}
 let r=l.render(p);$('#svg').innerHTML=r.svg;$('#caption').innerHTML=rich(r.caption);$('#result').innerHTML=rich(r.result)
}
function quiz(){
 const q=activeLab.quiz;$('#quiz').innerHTML=`<div class="eyebrow">Checkpoint</div><h3>${rich(q.q)}</h3>${q.choices.map((x,i)=>`<button class="choice" data-do="quiz:${i}">${rich(x,'',false)}</button>`).join('')}<details><summary>Hint</summary>${rich(q.hint)}</details><div id="response" role="status"></div>`
}
function studyAction(a,id,unused,b){
 if(a==='pick')pickFocus();if(a==='allris')saveRIS(papers);
 if(a==='clearFields'){$$('.filters select').forEach(el=>el.selectedIndex=0);$('#query').value='';$('#query').oninput()}
 if(a==='swap'){let x=$('#from'),y=$('#to');[x.value,y.value]=[y.value,x.value]}
 if(a==='trace'){
 let x=$('#from').value,y=$('#to').value,z=$('#noc').checked,d=$('#dir').checked;
 if(x===y){$('#err').textContent='Choose two different entries.';return}
 if(!shortest(x,y,z,d).length){$('#err').textContent='No path with those restrictions. Try allowing a reverse step or a conjectural link.';return}
 nav('routes/path/'+[x,y,+z,+d].join('/'))
 }
 if(a==='finish'){done=unique([...done,'r-'+id]);write('done',done);b.textContent='Completed';say('Reading progress saved')}
 if(a==='resetlab'){activeLab.controls.forEach(c=>$('#c-'+c.key).value=c.value);renderLab();quiz()}
 if(a==='retry')quiz();
 if(a==='quiz'){let l=activeLab,q=l.quiz,ok=q.answer===Number(id);
 if(ok){done=unique([...done,'l-'+l.id]);write('done',done)}
 $$('.choice').forEach(el=>el.className='choice');b.classList.add(ok?'correct':'wrong');
 $('#response').innerHTML=`<p><b>${ok?'Correct.':'Try again.'}</b> ${rich(ok?q.why:q.hint)}</p>${ok?'<button class="btn" data-do="retry">Retry</button>':'<details><summary>Worked answer</summary>'+rich(q.why)+'</details>'}`}
}


// A paper can be followed to a worked result, a specific relationship or a subject.
// Only editorial links enter this graph. All three views reuse the same records.
function orbitData(){
 const all={},connect=(a,b)=>{if(all[a]&&all[b]){all[a].to.push(b);all[b].to.push(a)}};
 function add(k,o,title,about,ids,url){
  let id=k+'-'+o.id;
  all[id]={id,k,o,title,about,ids,g:N[ids[0]].group,url,to:[],find:key([title,about,o.authors||'',o.year||'',...ids.map(i=>N[i].short)].join(' '))}
 }
 for(const p of papers)add('p',p,p.title,p.type+' · '+p.year,p.nodes,'paper/'+p.id);
 for(const t of results)add('t',t,t.name,t.type,t.nodes,'result/'+t.id);
 for(const e of edges)add('e',e,e.label,N[e.a].short+' '+(e.a===e.b?'↻':shortRelation(e)+' '+N[e.b].short),unique([e.a,e.b]),'map/'+e.a+'/local/'+e.id);
 for(const n of nodes)add('n',n,n.name,family[n.group],[n.id],'entry/'+n.id);
 for(const [k,rows]of [['t',results],['e',edges]])for(const o of rows)for(const p of fullrefs(o.refs))connect(k+'-'+o.id,'p-'+p.id);
 for(const p of papers)for(const i of unique(p.nodes))connect('p-'+p.id,'n-'+i);
 return all
}
function orbitGeometry(all,layer,area,through){
 const inner=Object.values(all).filter(o=>o.k===layer&&(!area||o.ids.some(i=>N[i].group===area))&&o.to.some(i=>all[i].o.year<=through));
 const outer=unique(inner.flatMap(o=>o.to)).map(i=>all[i]).filter(o=>o.o.year<=through);
 const visible=inner.concat(outer),pairs=[],pos={},sections=[],neighbors=Object.fromEntries(visible.map(x=>[x.id,[]]));
 for(const o of inner)for(const id of o.to)if(neighbors[id]){
  neighbors[o.id].push(id);neighbors[id].push(o.id);pairs.push([o.id,id])
 }
 const rings=outer.length>1100?8:outer.length>540?5:outer.length>230?3:outer.length>100?2:1;
 const bands=inner.length>320?5:inner.length>165?3:inner.length>65?2:1;
 let groups=groupIDs.map(g=>{
  const a=inner.filter(o=>o.g===g),b=outer.filter(o=>o.g===g).sort((a,b)=>a.o.year-b.o.year||a.title.localeCompare(b.title));
  return {g,a,b,w:Math.max(16,Math.ceil(b.length/rings),Math.ceil(a.length/bands)*1.55)+3}
 }).filter(v=>v.a.length+v.b.length);
 let start=-Math.PI/2,unit=2*Math.PI/groups.reduce((z,o)=>z+o.w,0);
 for(const {g,a,b,w} of groups){
  let delta=w*unit,lo=start+.025,hi=start+delta-.025,mid=(lo+hi)/2;
  sections.push({g,lo,hi,mid});
  for(let ar of [a,b]){
   let steps=ar===a?bands:rings;
   ar.forEach((o,j)=>{
    let size=ar.length;
    let t=lo+(hi-lo)*(j+.5)/size;
    let radius=ar===a?207+14*(j%steps-(steps-1)/2):307+10.4*(j%steps-(steps-1)/2);
    pos[o.id]={x:400+radius*Math.cos(t),y:400+radius*Math.sin(t),t}
   })
  }
  start+=delta
 }
 return {inner,outer,visible,pairs,pos,sections,neighbors}
}
const orbitPoint=(t,r)=>[400+r*Math.cos(t),400+r*Math.sin(t)];
function orbitPath(a,b){
 const x=400+(a.x+b.x-800)*.325,y=400+(a.y+b.y-800)*.325;
 return `M${rnd(a.x)} ${rnd(a.y)}Q${rnd(x)} ${rnd(y)} ${rnd(b.x)} ${rnd(b.y)}`
}
function orbitSVG(g){
 const {sections,visible,pairs,pos}=g;
 const short={strings:'Strings',gauge:'Gauge',holography:'AdS',topstrings:'A / B',tqft:'TFT',bridges:'Geometry',frontiers:'Limits',phases:'Matter',worldsheet:'CFT'};
 let svg=`<svg id="wheel" viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" aria-label="Literature network. Select a dot, diamond or thread to pin it." role="group">
 <g id="orbitSpace"><circle cx="400" cy="400" r="354" fill="var(--panel)" stroke="var(--line)" stroke-width=".8"/>
 <circle cx="400" cy="400" r="263" fill="none" stroke="var(--line)" stroke-dasharray="2 6"/>`;
 for(const {g:k,lo,hi,mid} of sections){
  let [a,b]=orbitPoint(lo,356),[x,y]=orbitPoint(hi,356),[u,v]=orbitPoint(mid,378),angle=mid*180/Math.PI+90+(Math.sin(mid)>0?180:0);
  let n=(hi-lo)*372,title=smallText(family[k],14)<n?family[k]:short[k];
  svg+=`<g class="orb-arc" data-sector="${k}"><title>Filter by ${esc(family[k])}</title><path d="M${a} ${b}A356 356 0 ${hi-lo>Math.PI?1:0} 1 ${x} ${y}" stroke="${tint(k)}" stroke-width="3.3" stroke-linecap="round" fill="none"/>${smallText(title,13)<n?`<text transform="translate(${u} ${v}) rotate(${angle})" font-size="14" font-weight="550" fill="${tint(k)}" text-anchor="middle">${esc(title)}</text>`:''}</g>`
 }
 const fade=pairs.length>1000?.092:pairs.length>400?.14:.23;
 svg+=`<g class="orb-lines" opacity="${fade}" fill="none" stroke-width="1.05">`;
 for(let [a,b]of pairs)svg+=`<path data-from="${a}" data-to="${b}" d="${orbitPath(pos[a],pos[b])}" stroke="${tint(g.visibleMap[a].g)}"/>`;
 svg+='</g><g id="activeChord"></g><g class="orb-points">';
 for(const o of visible){
  let p=pos[o.id],r=o.k==='p'?(g.outer.length>940?3.1:g.outer.length>400?4.2:5.1):g.inner.length>=200?5.4:7.8;
  svg+=`<g class="orbitmark" data-marker="${o.id}" transform="translate(${rnd(p.x)} ${rnd(p.y)})" color="${tint(o.g)}"><circle r="${r+2.4}" fill="transparent"/>${o.k==='p'?`<circle class="orb-shape" r="${r}" fill="currentColor"/>`:`<path class="orb-shape" d="M0 -${r}L${r} 0L0 ${r}L-${r} 0Z" fill="currentColor"/>`}</g>`
 }
 svg+=`</g><g id="orbHalo" pointer-events="none"></g><g id="orbLabel" pointer-events="none"></g></g></svg>`;
 return svg
}
function paperOrbit(code='t-unramified-equivalence',requested){
 const all=orbitData(),labels={t:'Results',e:'Connections',n:'Theories'},order=['t','e','n'];
 const topic=Object.values(all),firstYear=Math.min(...papers.map(p=>p.year)),lastYear=Math.max(...papers.map(p=>p.year));
 let layer='t',selected=all[code]?code:'t-unramified-equivalence',area='',through=lastYear,isolated=false,scale=1,tx=0,ty=0,g,timer,historyStack=[],hot=null,duo=null;
 function layerFor(o,choice=layer){
  if(o.k!=='p')return o.k;
  return [choice,...order].find(k=>o.to.some(i=>all[i].k===k))||'n'
 }
 layer=layerFor(all[selected],labels[requested]?requested:'t');
 const cmd=(id,txt,title,cl='')=>`<button class="${cl}" data-orbit="${id}" title="${title}" aria-label="${title}">${txt}</button>`;
 wrap(`${paperTabs('orbit')}<div class="orbitIntro"><h1>The literature in orbit</h1>
 <p>Choose a reading on the outer ring or a diamond inside it. Follow a thread to see why they connect.</p></div>
 <section class="orbitbox">
 <div class="orbitbar"><div class="lens">${order.map(k=>cmd('layer-'+k,labels[k],'Connect papers to '+labels[k].toLowerCase())).join('')}</div>
 <select id="orbarea" aria-label="Filter by subject">${familyOpts()}</select>
 ${cmd('reset',ico('reset',16)+' Reset','Reset entire orbit','btn')}</div>
 <div class="orblayout"><div class="orbitLeft">
 <div class="orbviz" id="orbitpan" tabindex="0" aria-label="Pan and zoom the literature diagram. Left and right arrow keys move between items.">
 <div id="orbCanvas"></div><div id="orbHint" hidden></div>
 <div class="orbtools">${cmd('minus',ico('minus'),'Zoom out','icon')}${cmd('fit','Fit','Fit diagram','icon')}${cmd('plus',ico('plus'),'Zoom in','icon')}</div>
 ${cmd('isolate',ico('center',16)+' Isolate','Show only the pinned selection and its direct threads','btn orbiso')}</div>
 <div class="orbkey"><span>● Reading</span><span id="diaKey"></span><span>Drag to pan · Select a colored arc to filter</span></div>
 <div class="yearline">${cmd('play','▶','Play or pause publication timeline','icon')}<label for="yearLimit">Through <b id="yearLabel"></b></label><input type="range" id="yearLimit" min="${firstYear}" max="${lastYear}" value="${through}" aria-label="Include works published through this year"></div>
 </div>
 <aside class="orbitSide"><div class="orbfinder">${input('Find a paper, author, theory or result','orbitsearch')}<div id="orbitmatches" hidden></div></div>
 <div class="orbnav">${cmd('back',ico('back',15)+' Back','Previous pinned item','backtext')}<span>${cmd('prev',ico('back'),'Previous item','icon')}${cmd('next',ico('next'),'Next item','icon')}</span></div>
 <div id="orbside" aria-live="polite"></div></aside></div></section>
 <div class="orbfoot"><small>Threads show links in this collection. The year filter applies to publications. The inner ring includes entries with a visible reading. Each color identifies the first associated subject.</small>
 <button class="btn" data-do="allris">Export bibliography</button></div>`,'orbitpage');
 const box=$('.orbitbox'),pad=$('#orbitpan'),canvas=$('#orbCanvas'),hint=$('#orbHint'),search=$('#orbitsearch'),matches=$('#orbitmatches');
 const op=k=>$('[data-orbit="'+k+'"]');
 function transform(){
  const group=$('#orbitSpace');if(!group)return;
  tx=Math.max(-390*scale,Math.min(390*scale,tx));ty=Math.max(-390*scale,Math.min(390*scale,ty));
  group.setAttribute('transform',`translate(${400+tx} ${400+ty}) scale(${scale}) translate(-400 -400)`);
  op('fit').textContent=scale===1?'Fit':Math.round(scale*100)+'%';
  pad.classList.toggle('magnified',scale>1.01)
 }
 function zoom(by,x=0,y=0){
  let z=Math.max(1,Math.min(6,scale*by));tx=x+(tx-x)*z/scale;ty=y+(ty-y)*z/scale;scale=z;
  if(scale===1)tx=ty=0;transform()
 }
 function resetView(){scale=1;tx=ty=0;transform()}
 function toggleState(){
  for(let k of order)op('layer-'+k).setAttribute('aria-pressed',k===layer?'true':'false');
  op('isolate').setAttribute('aria-pressed',String(isolated));
  pad.classList.toggle('solo',isolated);
  op('back').disabled=!historyStack.length;
  $('#diaKey').textContent='◆ '+({n:'Theory',t:'Result',e:'Connection'})[layer];
  $('#yearLimit').value=through;$('#yearLabel').textContent=through;$('#orbarea').value=area
 }
 function viewEntry(o){
  let r=o.o,description=o.k==='p'?r.note:o.k==='t'?r.statement:o.k==='e'?r.text:r.summary;
  return `${tag(o.about,o.g)}<h2>${esc(o.title)}</h2>${o.k==='p'?`<small>${esc(r.authors)}</small>`:''}
  <p>${rich(description,'',false)}</p><div class="row orbActions">
  <a class="btn primary" href="#${o.url}">${o.k==='t'?'See argument':o.k==='e'?'See connection':o.k==='n'?'Read theory':'Reading note'}${ico('next',15)}</a>
  ${o.k==='p'?`<a class="btn" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Source</a>`:cmd('export','Save RIS','Export linked readings','btn')}</div>`
 }
 function side(){
  const box=$('#orbside'),o=all[selected];
  if(!o){box.innerHTML='<p>No linked readings in this time range. Move the year forward or choose a different area.</p>';return}
  let list=g.neighbors[selected].map(k=>all[k]).sort((a,b)=>(a.o.year||0)-(b.o.year||0)||a.title.localeCompare(b.title));
  if(duo&&list.some(q=>q.id===duo))list=[all[duo],...list.filter(q=>q.id!==duo)];
  let links=o.k==='p'?order.filter(k=>o.to.some(i=>all[i].k===k)):[];
  const jump=v=>`<button class="orbJump" data-point="${v.id}">${dot(v.g)}<span>${esc(v.title)}<small>${esc(v.about)}${v.k==='p'?' · '+esc(v.o.authors.split(',')[0]):''}</small></span>${ico('next',15)}</button>`;
  box.innerHTML=viewEntry(o)+
  (duo?`<div class="pairnote"><strong>Selected thread</strong><p>${esc(all[duo].title)}</p>${cmd('follow','Follow thread →','Follow selected thread','textlink')}</div>`:'')+
  (links.length>1?`<div class="lensmini">${links.map(k=>cmd('layer-'+k,labels[k],'Follow this paper to '+labels[k].toLowerCase(),layer===k?'on':'')).join('')}</div>`:'')+
  `<div class="orbitFocus"><h3>Focus on</h3><div class="focuspicks">${focusLinks(o.ids.slice(0,6))}</div></div>
  <h3>${o.k==='p'?'Linked '+labels[layer].toLowerCase():'Linked readings'}</h3>${list.map(jump).join('')}`;
  box.scrollTop=0
 }

 function glowOrbit(id,other=null){
  if(!id||!g.pos[id])return;
  const o=all[id],pos=g.pos,links=g.neighbors[id],marked=other?[other]:links;
  let ring='',lines='';
  for(let b of marked){
   if(!pos[b])continue;
   let a=o.k==='p'?all[b]:o,c=a.k==='e'?lineColors(light)[a.o.kind]:tint(a.g);
   lines+=`<path d="${orbitPath(pos[id],pos[b])}" stroke="${c}" stroke-width="${other?3.7:links.length>24?1.65:2.6}" opacity=".94" fill="none"/>`
  }
  const point=(k,isPin)=>{
   const a=pos[k],r=isPin?10:6.6;
   if(all[k].k!=='p')return `<g transform="translate(${a.x},${a.y}) rotate(45)"><rect x="-${r*.78}" y="-${r*.78}" width="${r*1.56}" height="${r*1.56}" fill="var(--panel)" stroke="${tint(all[k].g)}" stroke-width="2"/><rect x="-${r*.45}" y="-${r*.45}" width="${r*.9}" height="${r*.9}" fill="${tint(all[k].g)}"/></g>`;
   return `<circle cx="${a.x}" cy="${a.y}" r="${r}" stroke="${tint(all[k].g)}" stroke-width="${isPin?2.5:1.7}" fill="var(--panel)"/><circle cx="${a.x}" cy="${a.y}" r="${isPin?5.7:3.9}" fill="${tint(all[k].g)}"/>`
  };
  for(const b of marked)if(pos[b])ring+=point(b,false);
  if(id!==selected&&pos[selected])ring+=point(selected,true);
  ring+=point(id,true);
  $('#activeChord').innerHTML=lines;$('#orbHalo').innerHTML=ring;
  let caption=o.k==='p'?o.o.year+' · '+o.o.type:o.k==='e'?kinds[o.o.kind]:o.k==='t'?o.o.type:dim(o.o)+' · Theory';
  let chunks=[],line='';
  for(let word of o.title.split(/\s+/)){
   if(line&&smallText(line+' '+word,14)>157){chunks.push(line);line=''}
   if(word.length>19)word=word.slice(0,17)+'…';
   line+=(line?' ':'')+word
  }
  if(line)chunks.push(line);if(chunks.length>4){chunks.length=4;chunks[3]=chunks[3].replace(/…$/,'')+'…'}
  $('#orbLabel').innerHTML=`<circle cx="400" cy="400" r="100" fill="var(--panel)" opacity=".98" stroke="var(--line)"/><g text-anchor="middle" fill="var(--ink)"><text x="400" y="347" fill="${tint(o.g)}" font-weight="620" font-size="12">${esc(caption)}</text>${chunks.map((u,i)=>`<text x="400" y="${405-(chunks.length-1)*10+20*i}" font-size="14.4" font-weight="580">${esc(u)}</text>`).join('')}<text x="400" y="464" font-size="12" fill="var(--quiet)">${id===selected?'Pinned':'Select to pin'}</text></g>`
 }
 function spotlight(){
  if(!g.visible.length)return;
  const lit=new Set([selected,...g.neighbors[selected]]);
  for(const mark of canvas.querySelectorAll('[data-marker]')){
   mark.classList.toggle('lit',lit.has(mark.dataset.marker))
  }
 }
 function updatePin(){
  hot=null;hint.hidden=true;toggleState();spotlight();side();glowOrbit(selected,duo);
  if(!selected)return;
  try{history.replaceState(null,'','#papers/orbit/'+selected+'/'+layer)}catch{}
 }
 function rebuild(){
  g=orbitGeometry(all,layer,area,through);
  g.visibleMap=Object.fromEntries(g.visible.map(o=>[o.id,o]));
  if(!g.pos[selected])selected=g.inner[0]?.id||null;
  if(duo&&!g.neighbors[selected]?.includes(duo))duo=null;
  canvas.innerHTML=g.visible.length?orbitSVG(g):'<div class="orbempty">No linked readings in this period. Try a later year.</div>';
  transform();updatePin()
 }
 function pause(){
  if(timer){clearInterval(timer);timer=null}
  op('play').textContent='▶'
 }
 function save(){
  if(selected){historyStack.push({selected,area,through,layer,duo,isolated});if(historyStack.length>45)historyStack.shift()}
 }
 function navigate(id,other=null){
  if(!all[id])return;
  pause();if(id!==selected||other!==duo)save();
  hideMatches();let o=all[id];selected=id;duo=other;
  if(!g.pos[id]){
   area='';through=lastYear;layer=layerFor(o);resetView();rebuild()
  }else updatePin();
  if(scale>1&&g.pos[selected]){
   const {x,y}=g.pos[selected];if(Math.abs((x-400)*scale+tx)>355||Math.abs((y-400)*scale+ty)>355){tx=-(x-400)*scale;ty=-(y-400)*scale;transform()}
  }
 }
 function changeLens(k){
  if(k===layer)return;
  save();pause();let o=all[selected],id=o?.k==='p'?o.id:g.neighbors[selected]?.find(i=>all[i].to.some(x=>all[x].k===k));
  selected=id&&all[id].to.some(i=>all[i].k===k)?id:null;
  layer=k;duo=null;isolated=false;resetView();rebuild()
 }
 function move(n){
  if(!selected)return;
  const options=all[selected].k==='p'?g.outer:g.inner;
  const index=options.indexOf(all[selected]);
  navigate(options[(index+n+options.length)%options.length].id)
 }
 function hideMatches(){matches.hidden=true;search.value=''}
 function findMatches(){
  const s=key(search.value);matches.hidden=!s;if(!s)return;
  const words=s.split(' '),candidates=topic.filter(o=>words.every(w=>o.find.includes(w))).sort((a,b)=>(+key(b.title).includes(s)- +key(a.title).includes(s))||(+!!g.pos[b.id]- +!!g.pos[a.id])||a.title.length-b.title.length);
  matches.innerHTML=candidates.slice(0,36).map(o=>`<button data-point="${o.id}" class="orbJump">${dot(o.g)}<span>${esc(o.title)}<small>${esc(o.about)}${g.pos[o.id]?'':' · Opens full view'}</small></span></button>`).join('')||'<p>No matches. Try a surname or a shorter phrase.</p>'
 }
 function changeArea(id){save();pause();area=id;duo=null;isolated=false;resetView();rebuild()}
 function run(action){
  if(action.startsWith('layer-')){changeLens(action.slice(6));return}
  switch(action){
   case 'next':move(1);break;
   case 'prev':move(-1);break;
   case 'plus':zoom(1.34);break;
   case 'minus':zoom(1/1.34);break;
   case 'fit':resetView();break;
   case 'back':if(historyStack.length){pause();({selected,area,through,layer,duo,isolated}=historyStack.pop());resetView();rebuild()}break;
   case 'isolate':if(selected){isolated=!isolated;toggleState();glowOrbit(selected,duo)}break;
   case 'follow':if(duo)navigate(duo);break;
   case 'export':if(selected)saveRIS(g.neighbors[selected].map(k=>all[k].o));break;
   case 'reset':
    pause();area='';through=lastYear;isolated=false;selected='t-unramified-equivalence';layer='t';duo=null;historyStack=[];hideMatches();resetView();rebuild();break;
   case 'play':
    if(timer){pause();break}
    if(through===lastYear)through=Math.max(1970,firstYear);
    isolated=false;resetView();rebuild();op('play').textContent='Ⅱ';
    timer=setInterval(()=>{
     if(!box.isConnected){clearInterval(timer);return}
     through=Math.min(lastYear,through+(through<1990?4:2));rebuild();
     if(through===lastYear)pause()
    },820);break;
  }
 }
 search.oninput=findMatches;search.onkeydown=e=>{
  if(e.key==='Enter'){let b=matches.querySelector('button');if(b&&!matches.hidden)navigate(b.dataset.point)}
  if(e.key==='Escape')hideMatches()
 };
 $('#orbarea').onchange=e=>changeArea(e.target.value);
 $('#yearLimit').oninput=e=>{pause();through=+e.target.value;duo=null;isolated=false;resetView();rebuild()};
 let pts=new Map(),drag=false,start=null;
 function world(e){
  let r=pad.getBoundingClientRect();
  return [(e.clientX-r.left-r.width/2)*800/r.width,(e.clientY-r.top-r.height/2)*800/r.height]
 }
 const pinch=()=>{let [p,q]=pts.values();return Math.hypot(p[0]-q[0],p[1]-q[1])};
 function pick(e){
  const t=e.target.closest('[data-marker],[data-from],[data-sector]');
  if(!t)return null;
  if(t.dataset.marker){
   let [u,v]=world(e),x=(u-tx)/scale+400,y=(v-ty)/scale+400;
   let best=t.dataset.marker,d=Infinity;
   for(const o of g.visible){
    let p=g.pos[o.id],dist=(x-p.x)**2+(y-p.y)**2;
    if(dist<d&&(!isolated||o.id===selected||g.neighbors[selected].includes(o.id))){d=dist;best=o.id}
   }
   return {id:best}
  }
  if(t.dataset.from){
   let {from:a,to:b}=t.dataset;
   return selected===a?{id:b,other:a}:{id:a,other:b}
  }
  return {group:t.dataset.sector}
 }
 function preview(e){
  const h=pick(e);if(!h||h.group){unhover();return}
  let p=all[h.id],mark=h.id+'|'+(h.other||'');
  if(mark!==hot){
   hot=mark;glowOrbit(h.id,h.other||(isolated&&h.id!==selected?selected:null));
   hint.innerHTML=`<b>${esc(p.title)}</b><small>${esc(h.other?all[h.other].title:p.k==='p'?p.o.year+' · '+p.o.authors:p.about)}</small>`
  }
  hint.hidden=false;
  const r=pad.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  hint.style.left=Math.max(5,Math.min(r.width-hint.offsetWidth-5,x+13))+'px';
  hint.style.top=Math.max(4,y>hint.offsetHeight+18?y-hint.offsetHeight-14:y+14)+'px'
 }
 function unhover(){if(hot){hot=null;hint.hidden=true;glowOrbit(selected,duo)}}

 pad.addEventListener('pointerdown',e=>{
  if(e.button!==0||e.target.closest('button'))return;
  const p=world(e);if(!pts.size){start=p;drag=false}
  pts.set(e.pointerId,p);unhover()
 });
 pad.addEventListener('pointermove',e=>{
  let a=pts.get(e.pointerId);
  if(!a){if(e.pointerType!=='touch'&&!pts.size)preview(e);return}
  let p=world(e);
  if(pts.size>1||Math.hypot(p[0]-start[0],p[1]-start[1])>5)drag=true;
  if(!drag)return;
  if(!pad.hasPointerCapture(e.pointerId))pad.setPointerCapture(e.pointerId);
  const old=pts.size===2?pinch():0;
  pts.set(e.pointerId,p);
  if(old>1){const [u,v]=pts.values();zoom(pinch()/old,(u[0]+v[0])/2,(u[1]+v[1])/2)}
  else{tx+=p[0]-a[0];ty+=p[1]-a[1];transform()}
 });
 for(const name of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(name,e=>pts.delete(e.pointerId));
 pad.addEventListener('pointerleave',e=>{unhover();if(!pad.hasPointerCapture(e.pointerId))pts.delete(e.pointerId)});
 pad.addEventListener('wheel',e=>{
  if(!e.ctrlKey&&!e.metaKey)return;
  e.preventDefault();zoom(Math.exp(-e.deltaY*.012),...world(e))
 },{passive:false});
 pad.onkeydown=e=>{
  if(e.target!==pad)return;
  let a={ArrowLeft:'prev',ArrowRight:'next','+':'plus','=':'plus','-':'minus','0':'fit',Escape:'reset'}[e.key];
  if(a){e.preventDefault();run(a)}
 };
 pad.ondblclick=e=>{
  const b=e.target.closest('[data-marker]');if(!b)return;
  const o=all[b.dataset.marker];if(o){e.preventDefault();nav(o.url)}
 };
 box.onclick=e=>{
  const b=e.target.closest('[data-orbit],[data-point]');
  if(b?.dataset.orbit){run(b.dataset.orbit);return}
  if(b?.dataset.point){navigate(b.dataset.point);return}
  if(!e.target.closest('.orbfinder'))hideMatches();
  if(!pad.contains(e.target)||drag)return;
  let h=pick(e);if(!h)return;
  if(h.group)changeArea(area===h.group?'':h.group);else navigate(h.id,h.other||null)
 };
 rebuild()
}


function bibliography(list){
 return list.map(p=>{
 let editor=/,\s*eds?\./i.test(p.authors);
 let authors=p.authors.replace(/,\s*eds?\./i,'').split(/,\s*(?:and |& )?|\s+(?:&|and)\s+/).filter(Boolean);
 let doi=p.url.includes('doi.org/')?['DO  - '+p.url.split('doi.org/')[1]]:[];
 let arxiv=p.url.includes('arxiv.org/abs/')?['AN  - arXiv:'+p.url.split('/abs/')[1]]:[];
 return ['TY  - '+(p.type==='Book'?'BOOK':doi.length?'JOUR':'GEN'),'TI  - '+p.title,...authors.map(x=>(editor?'ED':'AU')+'  - '+x),'PY  - '+p.year,'UR  - '+p.url,...doi,...arxiv,...unique(p.nodes.map(i=>'KW  - '+family[N[i].group])),'N1  - '+p.note,'ER  - '].join('\r\n')
 }).join('\r\n\r\n')+'\r\n'
}
function saveRIS(items){
 if(!items.length)return;
 const url=URL.createObjectURL(new Blob([bibliography(items)],{type:'application/x-research-info-systems;charset=utf-8'}));
 let a=document.createElement('a');a.href=url;a.download='Dualities-and-Correspondences.ris';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
