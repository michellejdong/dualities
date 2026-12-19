'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), main=$('#main'), popup=$('#popup'), term=$('#term');
const nodes=DATA.nodes, edges=DATA.edges, papers=DATA.refs, results=DATA.results, glossary=DATA.glossary, LABS=[];
const byID=arr=>Object.fromEntries(arr.map(x=>[x.id,x])), N=byID(nodes), R=byID(papers), T=byID(results);
const family={strings:'Strings & M-theory',gauge:'Gauge theory',holography:'Holography',topstrings:'Topological strings',tqft:'Topological fields',bridges:'Geometry & duality',frontiers:'Symmetries & limits',phases:'Matter & phases',worldsheet:'Worldsheet & CFT'};
const hues={strings:'violet',gauge:'teal',holography:'gold',topstrings:'pink',tqft:'blue',bridges:'coral',frontiers:'aqua',phases:'lime',worldsheet:'mauve'};
const tint=g=>'var(--'+(hues[g]||g||'violet')+')', col=n=>tint(typeof n==="object"?n.group:N[n]?.group||n), style=n=>`style="--c:${col(n)}"`;
const kinds={dual:"Duality",compact:"Compactification",limit:"Effective limit",holography:"Holography",construction:"Construction",twist:"Twist",symmetry:"Symmetry"};
const statuses={conjecture:"Conjecture",exact:"Exact in scope",effective:"Effective",protected:"Protected sector",framework:"Construction"};
const groupIDs=Object.keys(family);
const icons={
map:'M8 7l7 3m-8 1 4 6m5-3-2 3 M8 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M21 11a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M15 19a2.6 2.6 0 1 1-5.2 0 2.6 2.6 0 1 1 5.2 0',
routes:'M6 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm0 0v6a4 4 0 0 0 8 0v-4a4 4 0 0 1 8 0v3 M22 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M21.5 12 20 15.5',
lab:'M9 3h6m-5 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
papers:'M4 5v15m4-17v17m4-14v14m3-16 5 15',
book:'M12 6C9 4 5 4 2 5v14q5-2 10 0 5-2 10 0V5q-5-2-10 1v13',
sun:'M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
moon:'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
close:'M6 6l12 12M6 18 18 6',next:'m9 6 6 6-6 6',back:'m15 6-6 6 6 6',down:'m6 9 6 6 6-6',
find:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0m-2 6 5 5',
filter:'M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
fit:'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5',
plus:'M5 12h14M12 5v14',minus:'M5 12h14',check:'m4 12 5 5 11-11',
pin:'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4Z',
center:'M12 2v4m0 12v4M2 12h4m12 0h4M19 12a7 7 0 1 0-14 0 7 7 0 1 0 14 0M13.5 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
info:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 11v5m0-8v.2',
reset:'M4 11a8 8 0 1 1 1 6M4 5v6h6',
grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
layers:'M2 8l10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5',
link:'M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2',
list:'M8 6h13M8 12h13M8 18h13M3 6h.2M3 12h.2M3 18h.2'
};
const ico=(name,size=18)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const iconBtn=(icon,action,label,c='')=>`<button class="icon ${c}" data-do="${action}" title="${esc(label)}" aria-label="${esc(label)}">${ico(icon,19)}</button>`;
const chip=(text,cl="")=>`<span class="chip ${cl}">${esc(text)}</span>`;
const dot=n=>`<span class="dot" ${style(n)}></span>`;
const unique=a=>Array.from(new Set(a));
const dim=n=>n.dim==='var'?'Various dimensions':n.dim+'D';
const at=(e,id)=>e.a===id?e.b:e.a;
const rel=Object.fromEntries(nodes.map(n=>[n.id,edges.filter(e=>[e.a,e.b].includes(n.id))]));
edges.forEach((x,i)=>{x.id=i});
const between=(a,b)=>rel[a]?.find(e=>at(e,a)===b);
const fullrefs=list=>unique(list.map(r=>DATA.alias[r]||r)).map(r=>R[r]).filter(Boolean);
function read(k,d){try{return JSON.parse(localStorage.getItem('da:'+k)??'null')??d}catch{return d}}
function write(k,v){try{localStorage.setItem('da:'+k,JSON.stringify(v))}catch{}}
let light=read('light',true), saved=read('saved',[]), seen=read('seen',[]), done=read('done',[]), hist=read('history',[]), screenName='', pageID='', params=[], observer;
const bookmark=id=>iconBtn('pin','save:'+id,saved.includes(id)?'Remove bookmark':'Bookmark',saved.includes(id)?'pinned':'');
const navs={map:['map','Map'],routes:['routes','Routes'],labs:['lab','Labs'],papers:['papers','Papers'],library:['book','Library']};
function header(){
 document.documentElement.dataset.theme=light?'light':'dark';
 const logo=`<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="48" height="48" fill="none"><title>D-brane with both ends of an open string attached</title><defs><linearGradient id="braneSurface" x1="10" y1="25" x2="48" y2="59" gradientUnits="userSpaceOnUse"><stop stop-color="#a78bfa"/><stop offset=".55" stop-color="#7551e3"/><stop offset="1" stop-color="#4932bb"/></linearGradient></defs><path d="M2 33Q22 35 46 21Q52 38 62 46Q38 61 17 58Q6 47 2 33Z" fill="url(#braneSurface)" stroke="#7350dc" stroke-width="2.2" stroke-linejoin="round"/><path d="M12.3 33Q16.5 47 27.7 58 M23.3 30.9Q28 46 39 55.8 M34.4 26.9Q40 43 50 51.8 M5.3 41.3Q25 43.5 50.4 31 M10.5 50.1Q31 52 55.7 39.5" stroke="white" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round"/><path d="M41 12C37 0 15 2 16 15C17 30 42 19 44 37" class="string-border" stroke="white" stroke-width="8" stroke-linecap="round"/><path d="M41 12C37 0 15 2 16 15C17 30 42 19 44 37" class="string-core" stroke="#008a82" stroke-width="4.8" stroke-linecap="round"/><path d="M19 44C17 25 46 29 41 12" class="string-border" stroke="white" stroke-width="8" stroke-linecap="round"/><path d="M19 44C17 25 46 29 41 12C37 0 15 2 16 15" class="string-core" stroke="#008a82" stroke-width="4.8" stroke-linecap="round"/><g fill="#063d53" stroke="white" stroke-width="2.3"><circle cx="19" cy="44" r="4.4"/><circle cx="44" cy="37" r="4.4"/></g></svg>`;
 $('#head').innerHTML=`<a class="logo" href="#map" aria-label="Dualities and Correspondences home">${logo}<span class="brand-title"><span>Dualities and</span> <span>Correspondences</span></span></a>
 <nav>${Object.entries(navs).map(([k,[ic,title]])=>`<a href="#${k}" ${(screenName===k||k==='library'&&['entry','glossary'].includes(screenName)||k==='papers'&&['result','paper'].includes(screenName))?'aria-current="page"':''}>${ico(ic)}${title}</a>`).join('')}</nav>
 <div class="tools"><button class="topsearch" data-do="search" aria-label="Search theories, papers and more">${ico('find')}<span>Search</span><kbd>/</kbd></button>
 ${iconBtn('pin','saved','Bookmarks')}${iconBtn(light?'moon':'sun','theme',light?'Switch to dark mode':'Switch to light mode')}</div>`;
}
const math=(s,d=false)=>s?katex.renderToString(s,{displayMode:d,throwOnError:false,strict:'ignore',trust:false}):'';
const eq=s=>s?`<div class="equation">${math(s,true)}</div>`:'';
const key=s=>String(s).toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[–—‑−-]/g,' ').replace(/\s+/g,' ').trim();
const terms=new Map(), termObjs={};
function makeTerms(){
 nodes.forEach(n=>{termObjs[n.id]=n;for(let s of [n.name,n.short])if(s.length>=3)terms.set(s.toLowerCase(),n.id)});
 glossary.forEach((t,i)=>{let id='g'+i;termObjs[id]=t;for(let s of [t.name,...(t.also||[])])if(s.length>1)terms.set(s.toLowerCase(),id)});
 return new RegExp('(?<![\\p{L}\\p{N}_])('+[...terms.keys()].sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^\x24{}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}\\p{N}_])','giu');
}
const termRx=makeTerms();
function rich(s,except='',hot=true){
 return (s||'').split('$').map((v,i)=>{
 if(i%2)return math(v);
 if(!hot)return esc(v);
 let p=0,h='';
 for(let m of v.matchAll(termRx)){let id=terms.get(m[0].toLowerCase());if(!id||id===except)continue;
 h+=esc(v.slice(p,m.index))+`<button class="term" data-do="define:${id}">${esc(m[0])}</button>`;p=m.index+m[0].length}
 return h+esc(v.slice(p))}).join('');
}
function modal(html,small=false){
 const d=small?term:popup;if(d.open)d.close();
 d.innerHTML=`<div class="modalbody">${html}</div>`;d.showModal();d.scrollTop=0;
}
const mhead=title=>`<div class="row between mhead"><h2>${esc(title)}</h2>${iconBtn('close','close','Close')}</div>`;
function definition(id){
 const n=termObjs[id],t=N[id];
 modal(`${mhead(n.name)}<p class="lead">${rich(n.summary,id,false)}</p><p>${rich(n.body,id,false)}</p>${eq(n.formula)}<div class="btns"><a class="btn primary" href="#${t?'entry/'+id:'glossary/'+id}">Full definition & example</a><a class="btn" href="#map/${t?id:n.see}">Locate on map</a></div>`,true)
}
let tm;
function say(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(tm);tm=setTimeout(()=>$('#toast').classList.remove('show'),2100)}
function nav(s){if(location.hash==='#'+s)route();else location.hash=s}
function route(){
 popup.close();term.close();observer?.disconnect();observer=null;
 try{[screenName,pageID,...params]=decodeURIComponent(location.hash.slice(1)).split('/')}catch{screenName='map';pageID='';params=[]}
 if(!screenName)screenName='map';
 if(screenName==='entry'&&!N[pageID]||screenName==='result'&&!T[pageID]||screenName==='paper'&&!R[pageID]||screenName==='glossary'&&!termObjs[pageID])screenName='library';
 document.body.className=screenName==='map'?'mapview':'reading';
 header();window.scrollTo(0,0);main.focus({preventScroll:true});
 if(N[pageID]){hist=unique([pageID,...hist]).slice(0,12);write('history',hist)}
 document.title=screenName==='map'&&!pageID?'Dualities and Correspondences':(N[pageID]?.name||T[pageID]?.name||R[pageID]?.title||navs[screenName]?.[1]||'Explore')+' · Dualities and Correspondences';
 const views={map:showMap,entry:entry,library:library,glossary:glossPage,routes:routes,labs:labs,papers:paperMap,paper:paperPage,result:resultPage};
 (views[screenName]||library)(pageID,...params)
}
function boot(){
 document.addEventListener('click',ev=>{
 const a=ev.target.closest('a');if(a?.classList.contains('skip')){ev.preventDefault();main.focus();return}if(a?.hash&&a.getAttribute('href').startsWith('#')){if(a.hash===location.hash){ev.preventDefault();route()}else{term.close();popup.close()}return}
 const b=ev.target.closest('[data-do]');if(!b){if(ev.target.matches('dialog'))ev.target.close();return}
 const [action,arg,arg2]=b.dataset.do.split(':');
 if(action==='close')b.closest('dialog')?.close();
 else if(action==='define')definition(arg);
 else if(action==='theme'){light=!light;write('light',light);header();if(screenName==='map')paintMap();if(screenName==='labs')renderLab()}
 else if(action==='save'){
 const add=!saved.includes(arg);saved=add?unique([arg,...saved]):saved.filter(k=>k!==arg);write('saved',saved);
 $$('[data-do="save:'+arg+'"]').forEach(el=>{el.classList.toggle('pinned',add);el.title=add?'Remove bookmark':'Bookmark';el.setAttribute('aria-label',el.title)});say(add?'Bookmark added':'Bookmark removed')
 }else if(action==='search')searchBox();else if(action==='saved')nav('library/saved');
 else if(action==='go')nav(arg);
 else if(action==='link'){let u=location.href; navigator.clipboard?.writeText(u).then(()=>say('Link copied'),()=>say('Use the address bar to copy this link'))||say('Use the address bar to copy this link')}
 else if(!mapAction(action,arg,arg2,b)) studyAction(action,arg,arg2,b);
 });
 window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&screenName==='map'&&!popup.open&&!term.open&&mapState.open){mapAction('hidePanel');return}
 if((e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.key==='k'&&(e.metaKey||e.ctrlKey))&&!term.open){e.preventDefault();searchBox()}
 });
 window.addEventListener('hashchange',route);route()
}
