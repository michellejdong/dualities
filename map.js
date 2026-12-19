// A paper contributes at most once to one documented relation.
// Closely connected papers may also appear elsewhere in the bibliography.
function edgeReadings(e,reviews=S.reviews){
 return fullrefs(e.refs).filter(p=>p.type==='Paper'||(reviews&&p.type==='Notes & reviews'))
}
function countFor(e,reviews=S.reviews){return edgeReadings(e,reviews).length}
function targetLength(n){return n?244/(1+.235*Math.log2(n)):310}
const lineColors=light=>light?
 {dual:'#7041ce',holography:'#b95109',compact:'#017d74',twist:'#c32871',limit:'#1a65b3',construction:'#566886',symmetry:'#85700d'}:
 {dual:'#c0a0ff',holography:'#ffb65e',compact:'#48d7c2',twist:'#ff94c2',limit:'#7eb6ff',construction:'#aebfdf',symmetry:'#ead669'};
const briefKinds={dual:'Duality',holography:'Holography',compact:'Reduction',limit:'Limit',construction:'Construction',twist:'Twist',symmetry:'Symmetry'};
function forcePoints(ids,links,config={}){
 const m=ids.length,idx=new Map(ids.map((id,i)=>[id,i])),rand=randGen(1783);
 if(!m)return {};
 if(m===1)return {[ids[0]]:[0,0]};
 const bias=config.reviews,adj=Array.from({length:m},()=>[]),pairs=[];
 for(const e of links){
  if(e.a===e.b)continue;
  const a=idx.get(e.a),b=idx.get(e.b);
  if(a==null||b==null)continue;
  let n=countFor(e,bias),len=targetLength(n);
  adj[a].push(b);adj[b].push(a);pairs.push([a,b,len,n])
 }
 // Establish distances in the connected graph, even when this view filters out a bridge.
 const dist=Array.from({length:m},(_,i)=>{let row=new Float64Array(m).fill(Infinity);row[i]=0;return row});
 for(let [i,j,d] of pairs)dist[i][j]=dist[j][i]=d;
 for(let k=0;k<m;k++){
  for(let i=0;i<m;i++){
   const aik=dist[i][k],row=dist[i];if(aik===Infinity)continue;
   for(let j=0;j<m;j++){let d=aik+dist[k][j];if(d<row[j])row[j]=d}
  }
 }
 let focus=idx.get(config.center),radial=focus!==undefined&&adj[focus].length===m-1;
 let radii=ids.map((id,i)=>!radial||i===focus?0:1.34*targetLength(countFor(between(config.center,id),bias)));
 const isDirect=Array.from({length:m},()=>new Uint8Array(m));
 for(const [i,j]of pairs)isDirect[i][j]=isDirect[j][i]=1;
 const settings=[],maxLoose=Math.min(1480,250*Math.sqrt(m));
 for(let i=0;i<m;i++)for(let j=0;j<i;j++){
  let d=dist[i][j];
  if(isDirect[i][j])continue;
  const same=N[ids[i]].group===N[ids[j]].group;
  if(d===Infinity)d=maxLoose*(same?.68:.94);
  let desired=radial?Math.min(545,d):Math.min(2240,Math.max(195,d*.845));
  settings.push([i,j,desired,(same?.225:.206)*Math.pow(260/desired,2)])
 }
 // Majorize graph-distance stress. The short springs and final collision pass
 // keep the local count signal strong, without forcing a rigid planar embedding.
 const compact=m<42,tries=config.tries||(radial?10:config.prefer?48:m<=24?9:compact?4:m<75?2:1);
 let best,high=Infinity;
 const landscape=config.ratio||1.48,rounds=radial?100:compact?155:112;
 const list=pairs.map(([a,b,d,count])=>[a,b,d,2+(m>100?Math.pow(count,.96):Math.sqrt(count))*.75]);
 function cross(x,y,a,b,c){return (x[b]-x[a])*(y[c]-y[a])-(x[c]-x[a])*(y[b]-y[a])}
 for(let run=0;run<tries;run++){
  let x=new Float64Array(m),y=new Float64Array(m),gx=new Float64Array(m),gy=new Float64Array(m),wt=new Float64Array(m),a0=rand()*Math.PI;
  for(let i=0;i<m;i++){
   let theta=rand()*Math.PI*2+a0,L=radial?radii[i]:Math.sqrt(rand()*m)*105;
   x[i]=Math.cos(theta)*L;y[i]=Math.sin(theta)*L
  }
  for(let step=0;step<rounds;step++){
   gx.fill(0);gy.fill(0);wt.fill(.005);const t=step/rounds;
   const nonlocal=1-t*.91;
   for(let arr of [settings,list]){
    const direct=arr===list;
    for(let k=0;k<arr.length;k++){
     let item=arr[k],a=item[0],b=item[1],u=x[a]-x[b],v=y[a]-y[b],d=Math.sqrt(u*u+v*v)||.01;
     let target=item[2],w=direct?item[3]:item[3]*nonlocal;
     if(!direct&&d<152){target=Math.max(152,Math.min(170,target));w=1.6+2*t}
     if(radial&&direct&&(a===focus||b===focus))continue;
     let c=(target/d-1)*w;
     gx[a]+=u*c;gx[b]-=u*c;gy[a]+=v*c;gy[b]-=v*c;wt[a]+=w;wt[b]+=w;
    }
   }
   for(let i=0;i<m;i++){
    let rate=.68/wt[i];x[i]+=gx[i]*rate;y[i]+=gy[i]*rate;
    if(radial){let f=radii[i]/(Math.sqrt(x[i]*x[i]+y[i]*y[i])||1);x[i]*=f;y[i]*=f}
   }
  }
  // Alternate distance constraints and soft separation to resolve dense crossings.
  for(let pass=0;pass<(m>60?145:50);pass++){
   if(!radial&&pass<50)for(let edge of pairs){
    const [a,b,len,num]=edge,dx=x[a]-x[b],dy=y[a]-y[b],d=Math.hypot(dx,dy)||1;
    const step=(len/d-1)*(.053+Math.min(.39,.045*num))*(1-pass/51);
    x[a]+=step*dx;y[a]+=step*dy;x[b]-=step*dx;y[b]-=step*dy
   }
   const clearance=m>100?48:m>60?55:95;
   for(let a=0;a<m;a++)for(let b=0;b<a;b++){
    let dx=x[a]-x[b],dy=y[a]-y[b];
    if(Math.abs(dx)>=clearance||Math.abs(dy)>=clearance)continue;
    let d=Math.hypot(dx,dy)||.001;
    if(d>=clearance)continue;
    const s=(clearance/d-1)*.5;
    x[a]+=s*dx;y[a]+=s*dy;x[b]-=s*dx;y[b]-=s*dy
   }
   if(radial)for(let a=0;a<m;a++){
    let factor=radii[a]/(Math.hypot(x[a],y[a])||1);
    x[a]*=factor;y[a]*=factor
   }
  }
  let stress=0;
  for(let [a,b,len] of pairs){
   if(radial&&(a===focus||b===focus))continue;
   const d=Math.hypot(x[a]-x[b],y[a]-y[b]);
   stress+=18*((d/len)-1)**2
  }
  for(let i=0;i<m;i++)for(let j=0;j<i;j++){
   const d=Math.hypot(x[i]-x[j],y[i]-y[j]);if(d<123)stress+=.004*(123-d)**2;
  }
  if(m<65)for(let [a,b] of pairs){
   for(let [c,d] of pairs){
    if(cross(x,y,a,b,c)*cross(x,y,a,b,d)<0&&cross(x,y,c,d,a)*cross(x,y,c,d,b)<0)stress+=1.6
   }
   for(let i=0;i<m;i++)if(i!==a&&i!==b){
    let u=x[b]-x[a],v=y[b]-y[a],r=((x[i]-x[a])*u+(y[i]-y[a])*v)/(u*u+v*v);
    if(r<=0||r>=1)continue;
    let near=Math.hypot(x[i]-x[a]-r*u,y[i]-y[a]-r*v);
    if(near<52)stress+=(52-near)*.18
   }
  }
  // Rotate the whole solution for the available viewport. Never stretch one axis.
  for(let k=0;k<36;k++){
   let co=Math.cos(k*Math.PI/36),si=Math.sin(k*Math.PI/36);
   let X=Array.from(x,(_,i)=>co*x[i]-si*y[i]),Y=Array.from(y,(_,i)=>si*x[i]+co*y[i]);
   let left=Math.min(...X),right=Math.max(...X),top=Math.min(...Y),bottom=Math.max(...Y);
   let w=right-left||1,h=bottom-top||1;
   let penalty=Math.abs(Math.log((w+90)/(h+90)/landscape))*13;
   if(m<65)for(let [a,b] of pairs){if(Math.abs(X[a]-X[b])<20&&Math.abs(Y[a]-Y[b])<135)penalty+=.36}
   if(config.prefer&&idx.has(config.prefer)){
    let i=idx.get(config.prefer);
    penalty+=18*(Math.abs((X[i]-left)/w-.5)+Math.abs((Y[i]-top)/h-.5))
   }
   if(config.prefer){
    penalty+=Math.max(w/landscape,h)*.049;
    let ax=0,ay=0;
    for(let i=0;i<m;i++){
      ax+=(X[i]-left)/w-.5;ay+=(Y[i]-top)/h-.5
    }
    penalty+=Math.hypot(ax,ay)*2.35
   }
   let total=penalty+stress;
   if(total<high){
    high=total;
    let mx=radial?0:(left+right)*.5,my=radial?0:(top+bottom)*.5;
    let dir=idx.has('iia')&&idx.has('n4')&&X[idx.get('iia')]>X[idx.get('n4')]?-1:1;
    best=Object.fromEntries(ids.map((id,j)=>[id,[(X[j]-mx)*dir,Y[j]-my]]))
   }
  }
 }
 return best
}

// The overview selects topics. Locations always come from the paper-weighted graph.
const panorama=['m','iia','iib','typei','hetso','hete8','six20','five','n4','ads5','ads7','d3','iia-cy','iib-cy','atop','btop','cs3'];
const smallPanorama=['m','iia','iib','six20','five','n4','ads5','ads7','d3'];
let mapState={id:'m',mode:'overview',open:true,edge:null,zoom:1,tx:0,ty:0,kind:'',dim:'',status:'',min:0,
 reviews:read('reviews',false),labels:read('relationLabels',true),grid:null,hot:null};
const S=mapState;
const isMobile=()=>innerWidth<780;
const isSmall=()=>innerWidth<620||(innerWidth>=780&&innerWidth<950&&S.open);
const isTwoWay=e=>e.kind==='dual'||e.kind==='holography';
const shortRelation=e=>e.a===e.b?'Self':isTwoWay(e)?'↔':'→';
function matchesMap(e){
 return (!S.kind||e.kind===S.kind)&&(!S.status||e.status===S.status)&&(!S.dim||[N[e.a].dim,N[e.b].dim].includes(S.dim))
}
function visibleGraph(){
 const focus=S.id,mode=S.mode;
 let ids=[],links=edges;
 if(mode==='overview'){
  ids=isSmall()&&smallPanorama.includes(focus)?smallPanorama.slice():panorama.slice();
  if(S.edge!==null&&[edges[S.edge].a,edges[S.edge].b].some(i=>!ids.includes(i)))ids=panorama.slice()
 }else if(mode==='local'){
  ids=unique([focus,...rel[focus].map(e=>at(e,focus))])
 }else if(mode==='all')ids=nodes.map(n=>n.id);
 else if(mode==='filter'){
  links=edges.filter(matchesMap);ids=unique(links.flatMap(e=>[e.a,e.b]))
 }else if(family[mode])ids=nodes.filter(n=>n.group===mode).map(n=>n.id);
 else ids=[focus];
 const set=new Set(ids);
 links=links.filter(e=>set.has(e.a)&&set.has(e.b));
 if(mode==='overview')links=links.filter(e=>e.a!==e.b||e.id===S.edge);
 return {ids,links}
}
function mapHash(id=S.id,edge=S.edge){
 const f=S.mode==='filter'?'/'+[S.kind,S.status,S.dim,S.min].join('/'):'';
 return 'map/'+id+'/'+S.mode+((edge!==null||f)?'/'+(edge??'')+f:'')
}
function showMap(id,mode,edge,kind='',status='',dimension='',minimum='0'){
 S.id=N[id]?id:'m';S.mode=mode||(panorama.includes(S.id)?'overview':'local');S.open=true;
 if(!['filter','overview','all','local',...groupIDs].includes(S.mode))S.mode='local';
 S.edge=edge!==undefined&&edge!==''&&edges[+edge]?+edge:null;
 S.kind=S.status=S.dim='';S.min=0;
 if(S.mode==='filter'){S.kind=kinds[kind]?kind:'';S.status=statuses[status]?status:'';S.dim=nodes.some(n=>n.dim===dimension)?dimension:'';S.min=Number.isFinite(+minimum)?Math.max(0,Math.floor(+minimum)):0}
 if(S.mode==='overview'&&!panorama.includes(S.id))S.mode='local';
 let q=visibleGraph();
 if(S.edge!==null&&(!q.links.includes(edges[S.edge])||S.mode==='local'&&!rel[S.id].includes(edges[S.edge]))){
  const e=edges[S.edge];
  if(S.mode==='filter')S.edge=null;
  else{if(S.id!==e.a&&S.id!==e.b)S.id=e.a;S.mode='local';q=visibleGraph()}
 }
 if(!q.ids.length)S.open=false;else if(!q.ids.includes(S.id))S.id=q.ids[0];
 if(S.edge!==null) document.title=edges[S.edge].label+' · Dualities and Correspondences';
 S.grid=null;S.hot=null;
 main.innerHTML=`<div class="space"><section class="chart" aria-label="Theory network">
 <div class="mapbar"><button data-do="collection" class="btn mode" title="Switch between the overview, all theories and individual fields" aria-haspopup="dialog">${ico('layers')} <span id="mode"></span>${ico('down',15)}</button>
 <button class="btn findfocus" data-do="chooseFocus" aria-haspopup="dialog" aria-label="Focus on a theory">${ico('center')}<span>Focus on…</span></button>
 <button class="btn" data-do="filters" id="mapFilters" aria-label="Map filters">${ico('filter')}<span>Filters</span></button>
 <button class="btn" data-do="path" aria-label="Find a path">${ico('routes')}<span>Find path</span></button></div>
 <span class="maptip">Select a label or arrow for details</span>
 <div id="plot" tabindex="0" aria-description="Enter focuses a theory. Shift and Enter opens its page." aria-label="Theory map. Drag to pan. Plus and minus zoom. Select a line, an arrow or its label to read about a connection."><div id="plane"></div></div><div id="hint" role="tooltip" hidden></div>
 <div class="bottomTools">
 <div class="clickhelp"><span class="desktopkeys">Click a theory to focus · Double-click to open</span><span class="touchkeys">Tap to focus · Double-tap to open</span></div>
 <button class="weightguide" data-do="guide" aria-label="Map key and layout"><span class="weightline"></span><span id="weightNote"></span>${ico('info',16)}</button>
 <div class="zoom">${iconBtn('minus','zoomOut','Zoom out')}<button class="zoomvalue" data-do="reset" title="Fit map" aria-label="Fit map"></button>${iconBtn('plus','zoomIn','Zoom in')}${iconBtn('fit','reset','Fit map')}</div>
 </div><div id="legend"></div>
 </section><aside id="aside" aria-label="Selected theory or connection" tabindex="-1"></aside></div>`;
 setupPan();panel();observer=new ResizeObserver(()=>{if(screenName==='map')paintMap()});observer.observe($('.chart'));paintMap();
 if(isMobile()&&S.edge!==null&&S.open)$('#aside').scrollIntoView({block:'start'})
}
function randGen(q=3121){return ()=>{q=(Math.imul(q,1664525)+1013904223)>>>0;return q/4294967296}}
function context(c){
 const w=c.clientWidth,h=c.clientHeight,ratio=Math.max(1.5,Math.min(2.25,window.devicePixelRatio||1.5));
 if(!w||!h)return null;
 c.width=w*ratio;c.height=h*ratio;let x=c.getContext('2d');x.scale(ratio,ratio);return [x,w,h]
}
function evidenceList(e){
 const refs=fullrefs(e.refs),counted=edgeReadings(e),extra=refs.filter(r=>!counted.includes(r));
 const noteFor=r=>e.checks?.flatMap(c=>c.papers).find(p=>p.id===r.id)?.note||e.pointers?.[r.id]||r.note;
 const line=r=>`<details class="map-source"><summary><span class="ref-year">${r.year}</span><span>${esc(r.title)}</span>${ico('down',15)}</summary>
 <small>${esc(r.authors)} · ${esc(r.type)}</small><p>${rich(noteFor(r))}</p><div class="sourcelinks row"><a href="${esc(r.url)}" rel="noopener noreferrer" target="_blank">Open source</a><a href="#paper/${r.id}">Reading note</a><a href="#papers/p-${r.id}">Paper web</a></div></details>`;
 return `<section id="paperlist"><div class="row between"><h3>${S.reviews?'Papers & reviews':'Research papers'}</h3>${counted.length?'<button class="export-pair" data-do="pairris">Export RIS</button>':''}</div>
 ${counted.length?counted.sort((a,b)=>a.year-b.year).map(line).join(''):'<p>Only background readings are indexed for this link.</p>'}
 ${extra.length?'<h3>Other reading</h3>'+extra.map(line).join(''):''}</section>`
}
function showReason(e){
 const a=N[e.a],b=N[e.b],checks=e.checks||[];
 let related=results.filter(t=>e.a!==e.b&&t.nodes.includes(e.a)&&t.nodes.includes(e.b)&&t.refs.some(i=>e.refs.includes(i)));
 const pairNode=x=>`<a class="endnode" href="#map/${x.id}/local" title="Focus on ${esc(x.short)}" ${style(x)}>${dot(x)}${esc(x.short)}</a>`;
 const subtitle=e.a===e.b?'Action on one theory':isTwoWay(e)?'Two descriptions':'Direction of the construction';
 return `<div class="inspect edgeinfo" ${style(a)}>
 <div class="row between edgebar"><button class="backtext" data-do="unedge">${ico('back',17)}${esc(N[S.id].short)}</button>
 <div class="row">${iconBtn('link','link','Copy connection link')}${iconBtn('close','hidePanel','Close details')}</div></div>
 <div class="endpointpair" aria-label="${subtitle}">${pairNode(a)}<span>${e.a===e.b?'↻':shortRelation(e)}</span>${e.a===e.b?'<span>Self-map</span>':pairNode(b)}</div>
 <h2>${esc(e.label)}</h2><div class="reasonmeta"><span class="wirechip" style="--wire:${lineColors(light)[e.kind]}"><i></i>${kinds[e.kind]}</span>${chip(statuses[e.status])}<button class="paperjump" data-do="jumppapers">${ico('papers',16)} Sources</button></div>
 <h3>How they connect</h3><p>${rich(e.text)}</p>
 ${checks.length?`<section class="checks"><h3>${checks.length===1?'A closer look':'Evidence & examples'}</h3>${checks.map((c,i)=>`<details class="checkrow" ${i===0?'open':''}><summary>${esc(c.label)}${ico('down',16)}</summary><p>${rich(c.text)}</p>
 <div class="checkrefs">${c.papers.map(ref=>{const r=R[ref.id];return `<a href="#paper/${ref.id}" title="${esc(r.title)}">${ico('book',15)}${esc(r.authors.split(/,| and | & /)[0])}${r.authors.search(/,| and | & /)>-1?' et al.':''} · ${r.year}</a>`}).join('')}</div></details>`).join('')}</section>`:''}
 <a class="orbitlink" href="#papers/orbit/e-${e.id}">${ico("map",17)}Explore these papers in orbit ${ico("next",15)}</a>${evidenceList(e)}
 ${related.length?'<h3>Related results</h3>'+related.map(rlink).join(''):''}
 <div class="exploreends"><h3>Focus on</h3>${unique([e.a,e.b]).map(i=>`<a class="btn" href="#map/${i}/local">${ico('center',16)}${esc(N[i].short)}</a>`).join('')}</div></div>`
}
function panel(){
 const box=$('#aside'),n=N[S.id];
 $('.space').classList.toggle('closed',!S.open);
 if(!S.open){box.innerHTML='';return}
 if(S.edge!==null)box.innerHTML=showReason(edges[S.edge]);
 else{
 const links=rel[n.id].filter(e=>S.mode!=='filter'||matchesMap(e)).sort((a,b)=>countFor(b)-countFor(a)||N[at(a,n.id)].short.localeCompare(N[at(b,n.id)].short));
 box.innerHTML=`<div class="inspect" ${style(n)}>
 <div class="fig"><canvas aria-hidden="true" id="mesh"></canvas><div class="row between"><div class="tag">${dot(n)}${family[n.group]}</div><div class="row">${bookmark(n.id)}${iconBtn('close','hidePanel','Hide panel')}</div></div></div>
 <div class="details"><div class="row titleline"><h1>${esc(n.name)}</h1>${chip(dim(n))}</div>
 <p>${rich(n.summary,n.id)}</p>
 <div class="row actions"><a href="#entry/${n.id}" class="btn primary">${ico('book')}Read entry</a>${S.mode==='local'?`<a href="#map" class="btn">${ico('map')}Overview</a>`:`<a href="#map/${n.id}/local" class="btn" title="Compare the nearest neighbors of this theory">${ico('center')}Focus</a>`}</div>
 <div class="connhead row between"><h3>Connections <small>${links.length}</small></h3><button class="sortlabel" data-do="filters">${ico("filter",15)} Filters</button></div>
 ${links.map(e=>{const q=N[at(e,n.id)];return `<button class="connection" data-do="edge:${e.id}" aria-label="${esc(q.short+', '+e.label)}">${dot(q)}<span><strong>${esc(q.short)}</strong><small><i class="strand" style="--wire:${lineColors(light)[e.kind]}"></i>${esc(e.label)}</small></span>${ico('next',15)}</button>`}).join('')}
 <div class="afterList"><h3>Focus on</h3><div class="focuspicks">${focusLinks(unique(links.map(e=>at(e,n.id))).filter(i=>i!==n.id).slice(0,6))}<button data-do="chooseFocus" class="focuspick">All theories ${ico('find',15)}</button></div></div></div></div>`;
 }
 box.scrollTop=0;
}
function mesh(c,id){
 if(!c)return;const a=context(c);if(!a)return;
 const [x,w,h]=a,k=nodes.findIndex(n=>n.id===id),cc=getComputedStyle(c).getPropertyValue('--c').trim()||'#7753e8',shift=k*.17;
 const P=(u,v)=>{
 let t=k%4===1?1:2,l=k%4===2?5:3,H=k%4===3?.3:.45;
 let rho=1+H*Math.cos(l*u+shift)+.245*Math.cos(v),X=rho*Math.cos(t*u),Y=rho*Math.sin(t*u),Z=.65*Math.sin(l*u+shift)+.245*Math.sin(v);
 let D=Z*.68-Y*.73,V=.68*Y+.73*Z,s=Math.min(w*.23,h*.37);
 return [w*.5+s*(X*.97-V*.24)*1.18,h*.515+s*(X*.24+V*.97)*.82,D]
 };
 let faces=[],p=2*Math.PI/144,q=2*Math.PI/28;
 for(let i=0;i<144;i++)for(let j=0;j<28;j++){let u=i*p,v=j*q;faces.push([P(u,v),P(u+p,v),P(u+p,v+q),P(u,v+q)])}
 faces.sort((a,b)=>a[0][2]-b[0][2]);x.lineJoin='round';
 for(let f of faces){let z=(f[0][2]+1.7)/3.4;
 x.beginPath();f.forEach(pt=>x.lineTo(pt[0],pt[1]));x.closePath();x.globalAlpha=.9;x.fillStyle=light?'#ffffff':'#191927';x.fill();x.globalAlpha=.07+.24*z;x.fillStyle=cc;x.fill();x.strokeStyle=cc;x.lineWidth=.65;x.globalAlpha=.24+.64*z;x.stroke()}
}

const chartMemo=new Map();
function composition(){
 const {ids,links}=visibleGraph(),v=$('#plot'),w=v.clientWidth,h=v.clientHeight;
 const key=[S.mode,S.mode==='local'?S.id:'',ids.join('.'),links.map(e=>e.id).join('.'),S.reviews,Math.round(w/h*8)].join('/');
 let pos=chartMemo.get(key);
 if(!pos){
  pos=forcePoints(ids,links,{ratio:w/h,prefer:S.mode==='overview'?'m':null,center:S.mode==='local'?S.id:null,reviews:S.reviews});
  if(chartMemo.size>24)chartMemo.delete(chartMemo.keys().next().value);chartMemo.set(key,pos)
 }
 const width=2*Math.max(1,...ids.map(i=>Math.abs(pos[i][0]))),height=2*Math.max(1,...ids.map(i=>Math.abs(pos[i][1])));
 const scale=Math.max(.085,Math.min(ids.length<=3?1.5:1.45,(w-(w<510?89:145))/width,(h-(w<510?84:113))/height));
 return {ids,links:S.mode==='local'?links.filter(e=>e.a===S.id||e.b===S.id):links,w,h,scale,pos,key}
}
const shapeColors={
 light:{strings:'#7045d5',gauge:'#008776',holography:'#c56113',topstrings:'#c73980',tqft:'#2564be',bridges:'#bd4a37',frontiers:'#12778e',phases:'#5e7a12',worldsheet:'#993ca0',wire:'#99a4bb',text:'#202437',muted:'#515f77',active:'#6740d1',base:'#f7f9fd',plate:'#ffffff',border:'#ccd3e1'},
 dark:{strings:'#b499ff',gauge:'#56d9ba',holography:'#ffbc71',topstrings:'#ff90be',tqft:'#86baff',bridges:'#ff9680',frontiers:'#6ed9f1',phases:'#bfd881',worldsheet:'#e0a0fc',wire:'#65728c',text:'#e9ecf8',muted:'#b6bfd6',active:'#b59aff',base:'#0d1220',plate:'#181f31',border:'#42506a'}
};
const smallText=(s,size)=>Math.ceil(Array.from(s).reduce((a,c)=>a+(/[ .·:ʹ′iI1lt|]/.test(c)?.31:/[MWEΩw@%⇄]/.test(c)?.91:/[A-Z0-9]/.test(c)?.65:/[₀-₉²³]/.test(c)?.44:.558),0)*size);
const rnd=x=>Math.round(x*100)/100;
function wirePath(a,b,other,scale,loop){
 const x=a.x,y=a.y,u=b.x-x,v=b.y-y,L=Math.hypot(u,v),circ=loop||!L;
 let points=[],d='',t0=0,t1=1;
 if(circ){
  const r=Math.max(a.r+20,Math.min(45,34*scale)),f=other.filter(o=>o.y<y&&Math.abs(o.x-x)<90&&y-o.y<80).length?1:-1;
  let X=x-(a.r+3)*.74,Y=y+f*(a.r+4)*.74,U=x-X;
  const curve=t=>{let q=1-t;return [q*q*q*X+3*q*q*t*(x-r*1.48)+3*q*t*t*(x+r*1.48)+t*t*t*(x+U),(q*q*q+t*t*t)*Y+3*q*t*(y+f*r*2.05)]};
  for(let j=0;j<=20;j++)points.push(curve(j/20));
  d=`M${X} ${Y} C${x-r*1.48} ${y+f*r*2.05} ${x+r*1.48} ${y+f*r*2.05} ${x+U} ${Y}`;
 }else{
  let bend=Math.min(19,L*.082),best=Infinity,signed=bend;
  for(let k of [bend,-bend,0,2.75*bend,-2.75*bend]){
   let cost=Math.abs(k)*.042+(k===0?(S.mode==='local'?.05:1):0);
   for(let o of other){
    if(o===a||o===b)continue;
    let fx=o.x-x,fy=o.y-y,t=(u*fx+v*fy)/(L*L);
    if(t<=0||t>=1)continue;
    let gap=Math.abs((u*fy-v*fx)/L-4*t*(1-t)*k);
    if(gap<o.r+12)cost+=(o.r+12-gap)*1.6
   }
   if(cost<best){best=cost;signed=k}
  }
  let ax=-v/L*4*signed,ay=u/L*4*signed;
  const curve=t=>[x+t*u+t*(1-t)*ax,y+t*v+t*(1-t)*ay];
  t0=Math.min(.33,(a.r+5)/L);t1=Math.max(.67,1-(b.r+5)/L);
  for(let j=0;j<=20;j++)points.push(curve(t0+(t1-t0)*j/20));
  const [X,Y]=points[0],[A,B]=points[10],[U,V]=points[20];
  d=`M${rnd(X)} ${rnd(Y)} Q${rnd(2*A-.5*(X+U))} ${rnd(2*B-.5*(Y+V))} ${rnd(U)} ${rnd(V)}`;
 }
 return {points,d}
}
function drawNetwork(g,zoom,theme=light){
 const {ids,links,w,h,pos}=g,colors=shapeColors[theme?'light':'dark'],small=w<590,over=S.mode==='overview',dense=ids.length>40&&zoom<.93;
 const selected=S.edge===null?null:edges[S.edge],high=selected?[selected.a,selected.b]:[S.id];
 const focused=e=>selected?e===selected:e.a===S.id||e.b===S.id;
 const hot=new Set(links.filter(focused).flatMap(e=>[e.a,e.b]));
 let nodes=ids.map(i=>{
  const n=N[i],current=high.includes(i),connected=hot.has(i);
  let r=current?(dense?10:small?13:17):dense?(connected?6.3:4.65):small?7.5:10;
  return {i,n,x:w/2+pos[i][0]*zoom,y:h/2+pos[i][1]*zoom,r,current,connected,c:colors[n.group]}
 });
 const lut=Object.fromEntries(nodes.map(o=>[o.i,o]));
 let lines=links.map(e=>{
  const a=lut[e.a],b=lut[e.b],count=countFor(e);
  let shape=wirePath(a,b,dense?[]:nodes,zoom,a===b);
  let active=focused(e),picked=selected===e;
  return {e,a,b,...shape,active,picked,count}
 });
 lines.sort((a,b)=>Number(b.active)-Number(a.active)||b.count-a.count||a.e.id-b.e.id);
 g.hitLines=lines.map(({points,e})=>{
  let xx=points.map(p=>p[0]),yy=points.map(p=>p[1]);
  return {points,id:e.id,minx:Math.min(...xx)-16,maxx:Math.max(...xx)+16,miny:Math.min(...yy)-16,maxy:Math.max(...yy)+16}
 });
 let boxes=nodes.map(({x,y,r})=>[x-r-5,y-r-5,x+r+5,y+r+5]),marks=[],nodeNames={},captions={};
 function overlaps(x,y,bw,bh,pad=3){
  let l=x-bw/2,r=x+bw/2,t=y-bh/2,b=y+bh/2;
  return boxes.some(m=>m[0]<r+pad&&m[2]>l-pad&&m[1]<b+pad&&m[3]>t-pad)
 }
 const put=(x,y,bw,bh)=>boxes.push([x-bw/2,y-bh/2,x+bw/2,y+bh/2]);
 const inview=(x,y,bw,bh)=>zoom>g.scale*1.025||(x>bw/2+4&&x<w-bw/2-4&&y>bh/2&&y<h-bh/2);
 const specs=nodes.slice().sort((a,b)=>Number(b.current)-Number(a.current)||Number(b.connected)-Number(a.connected)||rel[b.i].length-rel[a.i].length);
 const tagSize=small?13:14.4;
 // Keep labels off arrows, then place link counts in the remaining gaps.
 for(let p of specs){
  if(dense&&!p.current&&!p.connected&&rel[p.i].length<4)continue;
  let size=p.current?(dense?14:small?15:17):dense?12:tagSize,bw=smallText(p.n.short,size)+8,bh=size+7;
  let r=p.r+(p.current?12:9),dx=r+bw/2,dy=r+bh/2;
  let opts=[[0,dy],[0,-dy],[dx,0],[-dx,0],[dx*.75,dy],[-dx*.75,dy],[dx*.75,-dy],[-dx*.75,-dy],[dx*.94,dy*.7],[-dx*.94,dy*.7],[dx*.94,-dy*.7],[-dx*.94,-dy*.7]];
  let best=null,cost=Infinity;
  for(let i=0;i<opts.length;i++){
   let x=p.x+opts[i][0],y=p.y+opts[i][1];
   if(zoom<=g.scale*1.025&&Math.abs(opts[i][1])>=dy){
    x=Math.max(6+bw/2,Math.min(w-bw/2-6,x))
   }
   if(!inview(x,y,bw,bh)||overlaps(x,y,bw,bh))continue;
   let score=i*.22+Math.abs(x-p.x-opts[i][0])*.23;
   for(let l of lines){
    if(Math.max(l.a.x,l.b.x)<x-bw/2-60||Math.min(l.a.x,l.b.x)>x+bw/2+60||Math.max(l.a.y,l.b.y)<y-bh/2-65||Math.min(l.a.y,l.b.y)>y+bh/2+65)continue;
    for(let j=0;j<21;j+=2){
     let z=l.points[j];
     if(Math.abs(z[0]-x)<bw/2+2&&Math.abs(z[1]-y)<bh/2+3){score+=(j===0||j===20?5:1)*(l.active?2:1)}
    }
    if(score>cost)break
   }
   if(score<cost){best=[x,y];cost=score}
  }
  if(!best){if(!p.current)continue;best=[p.x,p.y+dy]}
  put(best[0],best[1],bw,bh);
  nodeNames[p.i]={x:best[0],y:best[1],size,bw,bh};
 }
 // Place a short physics name on the curve. Prioritize direct correspondences,
 // then try nearby space with a leader for crowded intersections.
 if(S.labels){
  const priority=l=>(l.picked?100:0)+(['dual','holography','symmetry'].includes(l.e.kind)?10:0)+(l.active?4:0);
  for(const item of lines.slice().sort((a,b)=>priority(b)-priority(a))){
   const {e,active,picked,points}=item;
   if(!active&&!over&&(dense||ids.length>30&&zoom<.91))continue;
   if(dense&&!picked&&zoom<.72&&!active)continue;
   const title=e.tag,size=small?11.7:w>=935?12.7:12.1,ht=size+8;
   const bw=smallText(title,size)+13;
   let best=null,cost=Infinity;
   const important=picked||over||active;
   for(let offset of (important?[0,15,-15,25,-25,36,-36]:[0,16,-16])){
    for(let j of [10,8,12,6,14,4,16]){
     const [px,py]=points[j],dx=points[j+1][0]-points[j-1][0],dy=points[j+1][1]-points[j-1][1],len=Math.hypot(dx,dy)||1;
     let x=px-offset*dy/len*(Math.abs(dy)>Math.abs(dx)?1.6:1),y=py+offset*dx/len;
     if(!inview(x,y,bw,ht)||overlaps(x,y,bw,ht,2))continue;
     if(offset&&Math.abs(x-px)<bw/2+1&&Math.abs(y-py)<ht/2+1)continue;
     let score=Math.abs(j-10)*.33+Math.abs(offset)*.18;
     if(score>=cost)continue;
     for(let l of lines){
      if(l===item)continue;
      if(l.points.some(v=>Math.abs(x-v[0])<bw/2+2&&Math.abs(y-v[1])<ht/2+2))score+=l.active?12:7;
      if(score>=cost)break
     }
     if(score<cost){best={x,y,bw,ht,label:title,size,px,py,offset};cost=score}
    }
    if(cost<2.5)break
   }
   if(!best||!picked&&cost>(dense?3:important?13:6))continue;
   put(best.x,best.y,bw,ht);captions[e.id]=best
  }
 }

 let html=`<svg class="net" xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="visible" font-family="Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif" aria-label="Theories arranged by shared research" role="group">`;
 if(S.mode==='local'&&links.length>=4){
  const radii=unique(nodes.filter(p=>p.i!==S.id).map(p=>rnd(Math.hypot(p.x-w/2,p.y-h/2))));
  for(let radius of radii)html+=`<circle cx="${w/2}" cy="${h/2}" r="${radius}" stroke="${colors.wire}" stroke-width="1" stroke-dasharray="3 6" opacity=".38" fill="none" pointer-events="none"/>`
 }
 const arrow=(a,b,color,size)=>{
  let t=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
  return `<path class="tip" transform="translate(${rnd(b[0])} ${rnd(b[1])}) rotate(${rnd(t)})" d="M0 0L-${size} -${size*.58}L-${size*.8} 0L-${size} ${size*.58}Z" fill="${color}"/>`
 };
 for(let item of lines.slice().reverse()){
  const {a,b,e,d,points,active,picked,count}=item;
  const c=lineColors(theme)[e.kind],alpha=selected&&!picked?.24:active?1:dense?.22:.72;
  let width=(dense?1.15:1.8)+(picked?1.7:active?.72:0);
  let tip=dense&&!active?4:Math.min(10,5+width*1.19);
  let label=a.n.short+' '+shortRelation(e)+' '+b.n.short+' · '+e.label;
  html+=`<g role="button" tabindex="0" class="net-edge${active?' strong':''}${picked?' picked':''}" data-do="edge:${e.id}" aria-label="${esc(label)}" aria-pressed="${picked}" opacity="${alpha}" color="${c}"><path d="${d}" class="target" stroke="transparent" stroke-width="${dense?12:small?29:24}" fill="none" pointer-events="stroke"/><path d="${d}" class="stroke" stroke="${c}" stroke-width="${rnd(width)}" stroke-linecap="round" fill="none" ${count===0?'stroke-dasharray="3 5"':''}/>${arrow(points[19],points[20],c,tip)}${isTwoWay(e)&&a!==b?arrow(points[1],points[0],c,tip):''}</g>`;
  if(captions[e.id]){
   const {x,y,bw,ht,label,size,px,py,offset}=captions[e.id];
   const leader=offset?`<path d="M0 0 L${rnd(px-x)} ${rnd(py-y)}" stroke="${c}" stroke-width="1" opacity=".83"/><circle cx="${rnd(px-x)}" cy="${rnd(py-y)}" r="2" fill="${c}"/>`:'';
   marks.push(`<g class="net-badge" data-do="edge:${e.id}" color="${c}" aria-hidden="true" opacity="${!picked&&selected?.58:1}" transform="translate(${rnd(x)} ${rnd(y)})">${leader}<rect fill="transparent" x="${-bw/2-2}" width="${bw+4}" y="-13" height="26" rx="8"/><rect class="badgeplate" x="${-bw/2}" width="${bw}" y="${-ht/2}" height="${ht}" rx="6" fill="${picked?c:colors.plate}" stroke="${c}" stroke-opacity="${picked?1:active?.63:.29}" stroke-width="1"/><text x="0" y="${size*.345}" font-size="${size}" font-weight="550" text-anchor="middle" fill="${picked?colors.plate:c}">${esc(label)}</text></g>`)
  }
 }

 html+=marks.join('');
 for(let p of specs.reverse()){
  let {x,y,r,n,i,current,connected,c}=p,l=nodeNames[i];
  let alpha=selected&&!current?.52:1;
  html+=`<g class="theory${current?' selected':''}" data-do="select:${i}" tabindex="0" role="button" aria-label="${esc(n.name)}" aria-pressed="${current}" opacity="${alpha}"><circle cx="${x}" cy="${y}" r="${dense?10:small?18:16}" fill="transparent"/>`;
  if(current)html+=`<circle cx="${x}" cy="${y}" r="${r+9}" fill="${c}" opacity=".1"/><circle cx="${x}" cy="${y}" r="${r+6}" stroke="${c}" opacity=".47" stroke-width="1.25" fill="none"/>`;
  html+=`<circle class="ring" cx="${x}" cy="${y}" r="${r}" fill="${current?c:colors.plate}" stroke="${c}" stroke-width="${dense?1.45:2}"/><circle cx="${x}" cy="${y}" r="${current?r*.4:r*.58}" fill="${current?colors.plate:c}"/>`;
  if(l)html+=`<text x="${l.x}" y="${l.y+l.size*.33}" class="node-caption" text-anchor="middle" font-size="${l.size}" font-weight="${current?680:560}" fill="${current?c:colors.text}" stroke="${colors.base}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${esc(n.short).replace('ₖ','<tspan dy="3" font-size="75%">k</tspan>')}</text>`;
  html+='</g>'
 }
 return html+'</svg>'
}


function moveNet(){
 const v=$('#plane');if(!v)return;
 clearHot();
 v.style.transform=`translate3d(${S.tx}px,${S.ty}px,0)`;
 $('#hint').hidden=true;
}
function renderNet(){
 const g=S.grid;if(!g||!$('#plane'))return;
 $('#plane').innerHTML=g.ids.length?drawNetwork(g,S.zoom):'';
 $('.zoomvalue').textContent=Math.round(100*S.zoom/g.scale)+'%';
 moveNet()
}
function paintMap(){
 if(!$('#plot')||!$('#plot').clientWidth||!$('#plot').clientHeight)return;
 const prev=S.grid,g=composition();
 const changed=!prev||g.key!==prev.key||g.w!==prev.w||g.h!==prev.h;
 S.grid=g;
 if(changed){S.zoom=g.scale;S.tx=S.ty=0}
 const groups=groupIDs.filter(k=>g.ids.some(i=>N[i].group===k));
 const names={local:'Focus view',overview:'Overview',all:'All theories',filter:'Filtered map',...family};
 $('#mode').textContent=names[S.mode];
 $('#weightNote').textContent=g.w<535?'Key':'Map key';
 const visibleTypes=Object.keys(kinds).filter(k=>g.links.some(e=>e.kind===k));
 $('#legend').innerHTML=`<button class="legcount" data-do="collection" title="Switch map">${g.ids.length===nodes.length?'All theories':g.ids.length+' of '+nodes.length} · ${g.links.length} links</button>`+
 visibleTypes.map(k=>`<button class="link-key" data-do="kindpick:${k}" style="--wire:${lineColors(light)[k]}" title="Filter all connections by ${kinds[k].toLowerCase()}"><i></i>${briefKinds[k]}</button>`).join('');

 $('#mapFilters').classList.toggle('applied',S.mode==='filter'||S.reviews||!S.labels);
 let blank=$('.nomatches');if(blank)blank.remove();
 if(!g.ids.length)$('.chart').insertAdjacentHTML('beforeend','<div class="nomatches"><h3>No matching connections</h3><p>Try removing one of the filters.</p><button class="btn" data-do="filters">Edit filters</button></div>');
 renderNet();
 if(S.open&&S.edge===null){
  const c=$('#mesh'),key=S.id+'-'+light+'-'+c.clientWidth+'-'+c.clientHeight;
  if(c.dataset.drawing!==key){mesh(c,S.id);c.dataset.drawing=key}
 }
}
function zoomBy(factor,ox=0,oy=0){
 let g=S.grid;if(!g)return;
 let z=Math.max(g.scale*.55,Math.min(Math.max(3.8,g.scale*4.6),S.zoom*factor));
 S.tx=ox+(S.tx-ox)*z/S.zoom;S.ty=oy+(S.ty-oy)*z/S.zoom;S.zoom=z;
 renderNet()
}
function clearHot(){
 if(S.hot){$$('#plane .hovered').forEach(b=>b.classList.remove('hovered'));S.hot=null}
}
function glow(action){
 if(!action||S.hot===action)return;
 clearHot();S.hot=action;
 const [act,id]=action.split(':');
 let keys=[action];
 if(act==='edge'){
  const e=edges[id];keys.push('select:'+e.a,'select:'+e.b);
 }else if(act==='select'){
  keys.push(...rel[id].map(e=>'edge:'+e.id))
 }
 $$(keys.map(k=>'#plane [data-do="'+k+'"]').join(',')).forEach(b=>b.classList.add('hovered'))
}
function trackHint(target,x,y){
 const tip=$('#hint');if(!tip)return;
 if(!target){clearHot();tip.hidden=true;return}
 glow(target.dataset.do)
 let [act,id]=target.dataset.do.split(':'),e=act==='edge'&&edges[id],n=N[id],desc;
 if(e){
  desc=`<b>${esc(e.label)}</b><span>${esc(N[e.a].short)} ${e.a===e.b?'↻':shortRelation(e)+' '+esc(N[e.b].short)}</span><small>${kinds[e.kind]} · ${statuses[e.status]}</small>`
 }else if(n)desc=`<b>${esc(n.name)}</b><small>${family[n.group]} · ${rel[id].length} links</small><small>Click to focus · Double-click to open</small>`;
 else return;
 if(tip.dataset.for!==target.dataset.do||tip.hidden){tip.innerHTML=desc;tip.dataset.for=target.dataset.do}
 tip.hidden=false;
 const r=$('.chart').getBoundingClientRect(),tw=tip.offsetWidth,th=tip.offsetHeight;
 tip.style.left=Math.max(8,Math.min(x-r.left+14,r.width-tw-9))+'px';
 tip.style.top=Math.max(6,Math.min(r.height-th-8,y-r.top>th+22?y-r.top-th-16:y-r.top+20))+'px'
}
// Pick the nearest visible curve wherever two transparent touch targets overlap.
function mapTarget(e){
 const b=e.target.closest('[data-do]');
 if(!b||!e.target.classList.contains('target')||!S.grid?.hitLines)return b;
 let r=$('#plane').getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,near=Infinity,sid=null;
 for(const l of S.grid.hitLines){
  if(x<l.minx||x>l.maxx||y<l.miny||y>l.maxy)continue;
  for(let i=1;i<l.points.length;i++){
   const [a,c]=l.points[i-1],[d,f]=l.points[i];
   const u=d-a,v=f-c,dx=x-a,dy=y-c;
   const t=Math.max(0,Math.min(1,(dx*u+dy*v)/(u*u+v*v||1)));
   const ds=(dx-t*u)**2+(dy-t*v)**2;
   if(ds<near){sid=l.id;near=ds}
  }
 }
 return sid===null||b.dataset.do==='edge:'+sid?b:$('#plane .net-edge[data-do="edge:'+sid+'"]')||b
}
function setupPan(){
 let pending=null;
 function cancelChoice(){
  if(!pending)return;
  clearTimeout(pending.timer);pending.node.classList.remove('pending');pending=null
 }
 function choose(b,e){
  const id=b.dataset.do.slice(7);
  const dbl=pending?.id===id&&Math.hypot(e.clientX-pending.x,e.clientY-pending.y)<16;
  cancelChoice();
  if(dbl){nav('entry/'+id);return}
  // Hold the geometry steady while the second click or tap can still arrive.
  b.classList.add('pending');
  pending={id,x:e.clientX,y:e.clientY,node:b,timer:setTimeout(()=>{
   cancelChoice();
   if(b.isConnected&&v===$('#plot')&&!popup.open&&!term.open)mapAction('select',id,null,b)
  },325)}
 }
 const v=$('#plot'),pointers=new Map();
 const aside=$('#aside');
 aside.addEventListener('pointerover',e=>{
  let b=e.target.closest('.connection');if(!b)clearHot();else glow(b.dataset.do)
 });
 aside.addEventListener('pointerleave',clearHot);
 let start=null,drag=false,wheel=0,scheduled=false,ox=0,oy=0;
 const distance=()=>{const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)};
 const center=()=>{const [a,b]=pointers.values();return [(a.x+b.x)/2,(a.y+b.y)/2]};
 v.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  if(!pointers.size){start=[e.clientX,e.clientY];drag=false}
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});trackHint(null)
 });
 v.addEventListener('pointermove',e=>{
  let o=pointers.get(e.pointerId);
  if(!o){if(e.pointerType!=='touch'&&!pointers.size)trackHint(mapTarget(e),e.clientX,e.clientY);return}
  if(e.pointerType==='mouse'&&!e.buttons){pointers.delete(e.pointerId);return}
  if(pointers.size>1||Math.hypot(e.clientX-start[0],e.clientY-start[1])>4)drag=true;
  if(!drag)return;cancelChoice();
  if(!v.hasPointerCapture(e.pointerId))v.setPointerCapture(e.pointerId);
  const pinch=pointers.size===2,d=pinch?distance():0,mid=pinch?center():null,dx=e.clientX-o.x,dy=e.clientY-o.y;
  o.x=e.clientX;o.y=e.clientY;
  if(pinch&&d>1){
   const r=v.getBoundingClientRect(),next=center();
   zoomBy(distance()/d,mid[0]-r.left-r.width/2,mid[1]-r.top-r.height/2);
   S.tx+=next[0]-mid[0];S.ty+=next[1]-mid[1]
  }else{S.tx+=dx;S.ty+=dy}
  moveNet()
 });
 for(let event of ['pointerup','pointercancel','lostpointercapture'])v.addEventListener(event,e=>pointers.delete(e.pointerId));
 v.addEventListener('pointerleave',e=>{if(!v.hasPointerCapture(e.pointerId))pointers.delete(e.pointerId);trackHint(null)});
 v.addEventListener('click',e=>{if(drag&&e.detail){e.stopPropagation();e.preventDefault();drag=false;return}
  const b=e.target.closest('.theory');
  if(b&&e.detail){e.preventDefault();e.stopPropagation();choose(b,e);return}
  cancelChoice();
  if(e.detail&&e.target.classList.contains('target')){
   let b=mapTarget(e);if(b&&b!==e.target.closest('[data-do]')){
    e.stopPropagation();mapAction('edge',b.dataset.do.split(':')[1],null,b)
   }
  }
 },true);
 v.addEventListener('dblclick',e=>{
  const b=e.target.closest('.theory');if(!b)return;
  e.preventDefault();e.stopPropagation();cancelChoice();
  const id=b.dataset.do.slice(7);if(location.hash!=='#entry/'+id)nav('entry/'+id)
 });
 v.addEventListener('wheel',e=>{
  e.preventDefault();const r=v.getBoundingClientRect();
  ox=e.clientX-r.left-r.width/2;oy=e.clientY-r.top-r.height/2;
  wheel+=e.deltaY*(e.deltaMode?15:1)*(e.ctrlKey?4:1);
  if(!scheduled){scheduled=true;requestAnimationFrame(()=>{
   if(v===$('#plot'))zoomBy(Math.exp(-Math.max(-280,Math.min(280,wheel))*.0027),ox,oy);
   scheduled=false;wheel=0
  })}
 },{passive:false});
 v.addEventListener('keydown',e=>{
  const target=e.target.closest('[data-do]');
  if(e.key==='Enter'&&e.shiftKey&&target?.classList.contains('theory'))nav('entry/'+target.dataset.do.slice(7));
  else if((e.key==='Enter'||e.key===' ')&&target)target.dispatchEvent(new MouseEvent('click',{bubbles:true}));
  else if(e.key==='+'||e.key==='=')zoomBy(1.25);
  else if(e.key==='-')zoomBy(.8);
  else if(e.key==='0')mapAction('reset');
  else if(['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].includes(e.key)){
   S.tx+=e.key==='ArrowLeft'?50:e.key==='ArrowRight'?-50:0;
   S.ty+=e.key==='ArrowUp'?50:e.key==='ArrowDown'?-50:0;moveNet()
  }else return;e.preventDefault()
 });
 v.addEventListener('focusin',e=>{
  let b=e.target.closest('[data-do]');if(!b||!b.matches(':focus-visible'))return;
  let box=b.getBoundingClientRect(),r=v.getBoundingClientRect(),x=box.left+box.width/2,y=box.top+box.height/2;
  if(x<r.left||x>r.right||y<r.top||y>r.bottom){
   let u=r.left+r.width/2,t=r.top+r.height/2;S.tx+=u-x;S.ty+=t-y;moveNet();x=u;y=t
  }
  trackHint(b,x,y)
 });
 v.addEventListener('focusout',()=>trackHint(null))
}
function inspectMap(b){
 const keyboard=b?.matches?.(':focus-visible'),hash='#'+mapHash();
 if(hash!==location.hash){try{history.pushState(null,'',hash)}catch{location.hash=hash.slice(1)}}
 document.title=(S.edge!==null?edges[S.edge].label:N[S.id].name)+' · Dualities and Correspondences';
 hist=unique([S.id,...hist]).slice(0,12);write('history',hist);
 S.open=true;panel();paintMap();
 if(keyboard)$('#aside').focus({preventScroll:true});
 if(isMobile()&&S.edge!==null)$('#aside').scrollIntoView({block:'start'})
}
function filterDialog(){
 const options=[['kind','Relation',kinds],['status','Scope of the claim',statuses],['dim','Dimension of either theory',Object.fromEntries(unique(nodes.map(n=>n.dim)).sort((a,b)=>parseInt(a)-parseInt(b)).map(d=>[d,d==='var'?'Various':d+'D']))]];
 modal(mhead('Map filters')+`<p>Filter the map by relationship, scope or dimension.</p>
 <div class="filtergrid">${options.map(([k,label,opts])=>`<label class="field">${label}<select id="f-${k}"><option value="">Any</option>${Object.entries(opts).map(([a,v])=>`<option value="${a}" ${String(S[k])===a?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`).join('')}</div>
 <label class="row switch"><input id="reviews" type="checkbox" ${S.reviews?'checked':''}> Include reviews and lectures when arranging theories</label>
 <label class="row switch"><input id="labels" type="checkbox" ${S.labels?'checked':''}> Show short relationship names</label>
 <div class="btns"><button class="btn primary" data-do="apply">Apply changes</button><button class="btn" data-do="clear">Reset all</button></div>`)
}


function mapAction(act,id,arg,b){
 if(act==='chooseFocus'){focusChooser();return true}
 if(act==='path'){pathBox(id||S.id);return true}
 if(screenName!=='map')return false;
 if(act==='select'){
  if(!N[id])return true;
  S.id=id;S.edge=null;S.mode='local';S.kind=S.dim=S.status='';S.min=0;S.grid=null;inspectMap(b)
 }else if(act==='edge'){
  const e=edges[id];if(!e)return true;
  if(!S.grid?.links.includes(e)){
   const focus=[e.a,e.b].includes(S.id)?S.id:e.a;nav('map/'+focus+'/local/'+id);return true
  }
  S.edge=+id;inspectMap(b)
 }else if(act==='unedge'){S.edge=null;inspectMap(b)}
 else if(act==='hidePanel'){S.open=false;S.edge=null;panel();paintMap();
  if(S.grid?.ids.length)try{history.replaceState(null,'','#'+mapHash());document.title=N[S.id].name+' · Dualities and Correspondences'}catch{}
  if(isMobile())window.scrollTo(0,0);$('#plot').focus({preventScroll:true})}
 else if(act==='jumppapers')$('#paperlist')?.scrollIntoView({block:'start'});
 else if(act==='pairris'&&S.edge!==null)saveRIS(edgeReadings(edges[S.edge]));
 else if(act==='zoomIn')zoomBy(1.25);
 else if(act==='zoomOut')zoomBy(.8);
 else if(act==='reset'){S.zoom=S.grid.scale;S.tx=S.ty=0;renderNet()}
 else if(act==='sector'){
  let item=nodes.filter(n=>n.group===id).sort((a,b)=>rel[b.id].length-rel[a.id].length)[0];
  if(item)nav('map/'+(N[S.id].group===id?S.id:item.id)+'/'+id)
 }else if(act==='collection'){
  modal(mhead('Choose a map')+`<div class="indexlist"><a href="#map">${ico('map')} Overview <small>Selected theories</small></a>
  <a href="#map/${S.id}/local">${ico('center')} Focus on ${esc(N[S.id].short)}<small>${rel[S.id].length} links</small></a>
  <a href="#map/${S.id}/all">${ico('grid')} All theories<small>${nodes.length} entries</small></a>
  <button data-do="chooseFocus">${ico('find')} Focus on another theory ${ico('next',16)}</button>
  <div class="focusshelf"><h3>Focus on</h3><div class="focuspicks">${focusLinks(['m','iia','iib','a','b','cs3','cs4','n4','six20','geomlang'].filter(i=>i!==S.id))}</div></div>
  ${groupIDs.map(g=>`<button data-do="sector:${g}">${dot(g)}${family[g]}<small>${nodes.filter(n=>n.group===g).length}</small></button>`).join('')}</div>`)
 }else if(act==='kindpick'){
  S.mode='filter';S.kind=id;S.dim=S.status='';S.min=0;
  const ids=visibleGraph().ids;nav(mapHash(ids.includes(S.id)?S.id:ids[0],null))
 }else if(act==='filters')filterDialog();
 else if(act==='clear'||act==='apply'){
  const clear=act==='clear';
  S.reviews=!clear&&$('#reviews').checked;S.labels=clear||$('#labels').checked;
  write('reviews',S.reviews);write('relationLabels',S.labels);
  for(let k of ['kind','status','dim'])S[k]=clear?'':$('#f-'+k).value;S.min=0;
  if(clear)nav('map');
  else if(S.kind||S.status||S.dim||S.min){
   S.mode='filter';let ids=visibleGraph().ids;nav(mapHash(ids.includes(S.id)?S.id:ids[0]||S.id,null))
  }else if(S.mode==='filter')nav('map/'+S.id+'/all');
  else{popup.close();panel();paintMap()}
 }else if(act==='guide'){
  modal(mhead('How to read this map')+`<div class="guidebody">
  <p>Click once to focus on a theory and double-click to open its full page. Keyboard users can press Enter to focus, or Shift + Enter to open the entry.</p><p>Select a line or its label to read the details. Double arrows mark dual descriptions or holography. Single arrows follow a construction, reduction or limit. A loop acts on one theory.</p>
  <h3>Line colors</h3><div class="strandlist">${Object.keys(kinds).map(k=>`<button class="link-key" style="--wire:${lineColors(light)[k]}" data-do="kindpick:${k}"><i></i>${kinds[k]}</button>`).join('')}</div>
  <h3>Theory colors</h3><div class="strandlist">${groupIDs.map(g=>`<button data-do="sector:${g}">${dot(g)}${family[g]}</button>`).join('')}</div>
  <h3>Distance and evidence</h3><p>The layout brings theories closer together when more of the selected literature discusses their relationship. Focus makes this easiest to compare. Other views balance many links at once. Distances depend on this bibliography’s coverage and say nothing about the strength of a proof.</p>
  <p>Zoom in to reveal more names in crowded areas. Each line also has a preview and opens the full explanation.</p>
  <p>Drag to pan. Scroll or pinch to zoom. Use <kbd>0</kbd> to fit the map and <kbd>/</kbd> to search.</p></div>
  <div class="btns"><a href="#map/${S.id}/local" class="btn primary">Focus on ${esc(N[S.id].short)}</a><button class="btn" data-do="filters">Filters</button></div>`)
 }else return false;
 return true
}


// Search both theories and the names of relationships touching those theories.
const focusSets=[
 ['Superstrings & M-theory','m iia iib typei hete8 hetso ftheory dbrane m-g2'],
 ['Yang–Mills & supersymmetry','sym2 sym3 n4 five six20 six11 ym2 ym3 ym4 ym5 ym6 qcd2'],
 ['Mirror symmetry & branes','a b atop btop hms syz fukaya bbrane knotbrane mirror3'],
 ['Chern–Simons & BF','cs3 cs4 cs5 sixcs complexcs bf2 bf3 bf4 wzw'],
 ['Holography','ads5 ads4 ads7 ads3 jt abjm twistads wilson-ads'],
 ['Langlands & correspondences','geomlang langlands gltwist hitchin classs agt sw three3 khovanov'],
 ['Symmetry & matter','maxwell noninv symtft lines oneform ising vortex levelrank'],
 ['Worldsheet & CFT','circle rcft lg glsm n2min gepner airy']
];
function focusLinks(ids,cl=''){
 return ids.filter(i=>N[i]).map(i=>`<a href="#map/${i}/local" class="focuspick ${cl}" aria-label="Focus on ${esc(N[i].name)}">${dot(i)}${esc(N[i].short)}</a>`).join('')
}
function focusChooser(){
 modal(mhead('Focus on a theory')+`<div class="focussearch">${input('Find a theory, duality or correspondence','focusQuery')}<select aria-label="Focus by area" id="focusArea">${familyOpts()}</select></div>
 <div id="focusItems"></div>`);
 const v=$('#focusQuery'),area=$('#focusArea'),o=$('#focusItems');
 const row=n=>`<a class="listed" href="#map/${n.id}/local">${dot(n)}<span>${esc(n.name)}<small>${family[n.group]} · ${dim(n)}</small></span>${ico('center',17)}</a>`;
 function fill(){
  const q=key(v.value);
  if(!q&&!area.value){
   const recent=unique([S.id,...hist]).filter(k=>N[k]).slice(0,5);
   const groups=[['Recently explored',recent.join(' ')],...focusSets];
   o.innerHTML=groups.map(([title,ids])=>`<h3>${title}</h3><div class="focuspicks">${focusLinks(ids.split(' '))}</div>`).join('')+`<details><summary>Browse the entire index</summary>${sorted.map(row).join('')}</details>`;
   return
  }
  const list=sorted.filter(n=>!area.value||area.value===n.group).map(n=>{
   const a=key([n.id,n.short,n.name,family[n.group],dim(n)].join(' '));
   const b=rel[n.id].map(e=>e.tag+' '+e.label).join(' ');
   return {n,score:!q||a.includes(q)?3:match(a,q)?2:match(a+' '+b,q)?1:0}
  }).filter(i=>i.score).sort((a,b)=>b.score-a.score);
  o.innerHTML=list.map(v=>row(v.n)).join('')||'<p>Try a shorter name or another subject.</p>'
 }
 v.oninput=area.onchange=fill;
 v.onkeydown=e=>{if(e.key==='Enter')o.querySelector('a')?.click()};
 fill();if(!isMobile())v.focus()
}

