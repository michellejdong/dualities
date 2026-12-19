LABS.push({
 id:'t-duality',title:'A circle and its dual',subtitle:'Can a very small circle have the same spectrum as a large one?',type:'Exact zero modes',nodes:['circle','iia','iib','bosonic'],refs:['extrat','extratong','strings1'],
 intro:String.raw`Measure lengths in string units $\ell_s=\sqrt{\alpha^\prime}$. Let $r=R/\ell_s$ and choose integer momentum $n$ and winding $w$. The graph displays the zero-mode part of the squared mass in string units. Oscillators, intercepts, and projections are separate. The circle drawing illustrates the radius ratio on a compressed scale.`,
 formula:String.raw`\ell_s^2 M_0^2=n^2/r^2+w^2r^2`,
 controls:[{key:'x',label:'Log₂ radius',min:-3,max:3,step:.05,value:1.25},{key:'n',label:'Momentum number n',min:0,max:5,step:1,value:2},{key:'w',label:'Winding number w',min:0,max:5,step:1,value:1}],
 render({x,n,w}){
 let r=2**x,fn=(x,a,b)=>a*a*2**(-2*x)+b*b*2**(2*x),f=u=>fn(u,n,w),X=u=>292+77*u,top=Math.max(1,f(-3),f(3)),Y=y=>333-165*Math.log1p(y)/Math.log1p(top),format=y=>+y.toFixed(4);
 const label=(x,y,s,c='muted',anchor='middle')=>`<text text-anchor="${anchor}" x="${x}" y="${y}" font-size="16" fill="var(--${c})">${s}</text>`;
 const loop=(x,y,r,a,b,c)=>`<g stroke="var(--${c})" fill="none"><circle cx="${x}" cy="${y}" r="${28*r**.28}" stroke-width="2"/>${Array.from({length:b},(_,j)=>`<ellipse cx="${x}" cy="${y}" rx="${28*r**.28+4+j*2.5}" ry="${28*r**.28+4+j*2.5}" stroke-dasharray="3 3"/>`).join('')}</g>${label(x,y+5,a+','+b,c)}${label(x,146,'Radius '+format(r),c)}`;
 const curve=(a,b,c)=>`<polyline fill="none" stroke="var(--${c})" stroke-width="2.5" ${c==='violet'?'stroke-dasharray="7 5"':''} points="${Array.from({length:161},(_,i)=>{let u=i*6/160-3;return X(u)+','+Y(fn(u,a,b))}).join(' ')}"/>`;
 let svg=`<svg viewBox="0 0 560 402" role="img" aria-label="Momentum and winding energies of two dual states versus log radius">${loop(145,65,r,n,w,'teal')}${loop(409,65,1/r,w,n,'violet')}${label(278,53,'Swap n, w','ink')}${label(278,78,'Invert r','ink')}
 ${[-3,-2,-1,0,1,2,3].map(u=>`<path stroke="var(--line)" d="M${X(u)} 168 V333"/>${label(X(u),356,u)}`).join('')}
 ${[0,1,10,100,1000].filter(z=>z<=top).map(y=>`<path stroke="var(--line)" d="M61 ${Y(y)} H523"/>${label(52,Y(y)+5,y,'muted','end')}`).join('')}
 ${curve(n,w,'teal')}${curve(w,n,'violet')}<circle cx="${X(x)}" cy="${Y(f(x))}" r="5.5" fill="var(--teal)"/><circle cx="${X(-x)}" cy="${Y(f(x))}" r="5.5" fill="var(--violet)"/><path d="M${X(x)} ${Y(f(x))}H${X(-x)}" stroke="var(--ink)" stroke-dasharray="2 4"/>${label(287,387,'Log₂ radius  ·  mass squared on a log(1 + y) scale','ink')}</svg>`;
 return {svg,caption:`The solid teal curve uses $(n,w)=(${n},${w})$. The dashed violet curve exchanges the two charges. The marked states have the same squared mass contribution, $${format(f(x))}$ in string units.`,result: x===0?'At the self-dual radius, exchanging charges leaves the radius fixed.':n===w?'The two curves coincide because the charges are equal. Move the radius to see the markers reflect across the center.':'The dots have equal height at opposite log radii. Try setting the two charges equal.'}
 },
 steps:[String.raw`A wave on the circle carries dimensionless momentum $n/r$. A string wound $w$ times has dimensionless energy $|w|r$, from tension times length.`,String.raw`Exchanging $n$ and $w$ while replacing $r$ with $1/r$ interchanges the two squares. Their sum is unchanged.`,String.raw`The right-moving momentum flips sign and the left-moving momentum is unchanged. A full string statement also transforms right-moving oscillators and, in a superstring, acts on spacetime chirality.`],
 quiz:{q:'At fixed nonzero momentum and zero winding, how does the squared contribution change when the radius doubles?',choices:['It doubles.','It falls by a factor of four.','It stays fixed.'],answer:1,hint:'Momentum is inversely proportional to the radius.',why:'Squaring the inverse radius produces a factor of one quarter. Exchanging charges and inverting the radius would be a different operation.'}
})

;
;(function gaugeExperiments(){
  const raw=String.raw
  const number=(n,p=2)=>(Math.abs(n)<.0000001?0:n).toFixed(p)
  const minus=n=>String(n).replace('-','−')
  const math=s=>'$'+s+'$'
  const col=c=>`var(--${c})`
  const tick=(x,y,t,c='muted',a='middle',s=16,w=450)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="${a}" font-weight="${w}" fill="${col(c)}">${t}</text>`
  const line=(x1,y1,x2,y2,c='line',w=1,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col(c)}" stroke-width="${w}" ${dash?'stroke-dasharray="'+dash+'"':''}/>`
  const dot=(x,y,r,c,b=c,w=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${col(c)}" stroke="${col(b)}" stroke-width="${w}"/>`
  const diamond=(x,y,d,c)=>`<path d="M${x} ${y-d}l${d} ${d}l${-d} ${d}l${-d} ${-d}Z" fill="${col(c)}" stroke="${col("surface")}" stroke-width="1.6"/>`
  const shape=(x,y,w,h,c,r=0,alpha=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${col(c)}" opacity="${alpha}"/>`
  const frame=(h,alt,body)=>`<svg viewBox="0 0 560 ${h}" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title>${body}</svg>`
  
  LABS.push({
    id:'em-duality',title:'Turn electric charge into magnetic charge',
    subtitle:'When a coupling inverts, which length on the charge lattice stays fixed?',
    type:'Exact calculation', nodes:['maxwell','n4','lines','iib'], refs:['gauge20','gauge19','strings6'],
    intro:raw`Choose a complex coupling $\tau=x+iy$ in the upper half-plane and integral electric and magnetic charges $(e,m)$. In a rank-one duality frame, the modular generator $S$ sends $\tau$ to $-1/\tau$ and $(e,m)$ to $(m,-e)$. Compare the normalized charge length $L$ before and after. The dashed semicircle marks $|\tau|=1$.`,
    formula:raw`L_\tau(e,m)=\frac{|e+\tau m|}{\sqrt{\operatorname{Im}\tau}}`,
    controls:[
      {key:'x',label:'Real part x',min:-1.2,max:1.2,step:.05,value:.35},
      {key:'y',label:'Imaginary part y',min:.4,max:2.4,step:.05,value:1.65},
      {key:'e',label:'Electric charge e',min:-2,max:2,step:1,value:1},
      {key:'m',label:'Magnetic charge m',min:-2,max:2,step:1,value:0}
    ],
    render({x,y,e,m}){
      const r2=x*x+y*y, u=-x/r2, v=y/r2
      const norm=(a,b,p,q)=>Math.hypot(p+a*q,b*q)/Math.sqrt(b)
      const L=norm(x,y,e,m), Ld=norm(u,v,m,-e)
      const cpl=(a,b)=>`${number(a)}+${number(b)}i`
      const X=a=>154+78*a,Y=b=>275-78*b,U=p=>429+48*p,V=q=>167-48*q
      let s=tick(44,33,'Im τ','ink','start',18,650)+tick(321,33,'Magnetic m','ink','start',18,650)
      s+=shape(43,57,222,218,'bg',7)+shape(320,57,218,218,'bg',7)
      for(let j=0;j<=5;j++){
        const b=j/2
        s+=line(43,Y(b),265,Y(b),j?'line':'muted')+tick(34,Y(b)+5,b,'muted','end')
      }
      for(let a=-1;a<=1;a+=.5){
        s+=line(X(a),57,X(a),275,a?'line':'muted')
        if(Number.isInteger(a))s+=tick(X(a),298,minus(a))
      }
      s+=`<path d="M76 275 A78 78 0 0 1 232 275" stroke="${col('gold')}" stroke-width="2" stroke-dasharray="5 4" fill="none"/>`
      for(let j=-2;j<=2;j++){
        s+=line(U(j),57,U(j),275,j?'line':'muted')+line(320,V(j),538,V(j),j?'line':'muted')
        s+=tick(U(j),298,minus(j))+tick(312,V(j)+5,minus(j),'muted','end')
        for(let k=-2;k<=2;k++)s+=dot(U(j),V(k),2.4,'muted')
      }
      s+=line(X(x),Y(y),X(u),Y(v),'muted',1.5,'4 5')
      s+=line(U(0),V(0),U(e),V(m),'violet',2.7)+line(U(0),V(0),U(m),V(-e),'teal',2.7)
      for(const [a,b,c,d] of [[X(x),Y(y),X(u),Y(v)],[U(e),V(m),U(m),V(-e)]]){
        s+=dot(a,b,10,'violet','surface',2)+diamond(c,d,8,'teal')
      }
      s+=tick(154,323,'Re τ','ink','middle',17,600)+tick(429,323,'Electric e','ink','middle',17,600)
      s+=line(22,341,538,341)
      for(const [k,a,b,p,q,l,c] of [[0,x,y,e,m,L,'violet'],[1,u,v,m,-e,Ld,'teal']]){
        const h=372+32*k
        s+=k?diamond(34,h-6,9,c):dot(34,h-6,7,c)
        s+=tick(53,h,k?'After S':'Start',c,'start',17,650)
        s+=tick(136,h,minus(cpl(a,b)),'ink','start',17)+tick(342,h,`(${minus(p)}, ${minus(q)})`,'ink','middle',17)+tick(532,h,`L = ${number(l,3)}`,'ink','end',17,600)
      }
      const fixed=Math.abs(x)<1e-8&&Math.abs(y-1)<1e-8
      const alt=`The coupling ${cpl(x,y)} maps to ${cpl(u,v)}. Charge (${e}, ${m}) becomes (${m}, ${-e}). Both normalized lengths are ${number(L,3)}.`
      return {
        svg:frame(426,alt,s),
        caption:`${math(`\\tau=${cpl(x,y)}`)} maps to ${math(`\\tau'\\approx ${cpl(u,v)}`)}. The charges change from ${math(`(${e},${m})`)} to ${math(`(${m},${-e})`)} while both lengths equal ${math(number(L,3))} to three decimals.`,
        result:(fixed?raw`At $\tau=i$ the two coupling markers coincide. `:Math.abs(1-r2)<1e-8?raw`On the unit semicircle the imaginary part stays fixed and the real part changes sign. `:raw`Inverting $\tau$ rescales its imaginary part by $1/|\tau|^2$. `)+(L===0?'Both charges vanish. Choose a nonzero charge for a stronger test.':raw`The charge norm is an algebraic check. For nonabelian theories, duality also acts on the global gauge group and on which lines are genuine.`)
      }
    },
    steps:[
      raw`Multiply $-1/\tau$ by $\bar\tau/\bar\tau$. The result is $(-x+iy)/(x^2+y^2)$, so the new imaginary part is positive.`,
      raw`Transform the charges at the same time. The complex numerator becomes $m+e/\tau=(e+\tau m)/\tau$. Its magnitude picks up the factor $1/|\tau|$.`,
      raw`The denominator $\sqrt{\operatorname{Im}\tau}$ picks up the same factor. At $\tau=2i$ a unit electric probe has length $1/\sqrt{2}$, as does the transformed magnetic probe at $\tau'=i/2$. This tests a charge dictionary without assuming every lattice point is a stable particle.`
    ],
    quiz:{q:raw`Apply $S$ twice to a nonzero charge pair. What returns to its initial value?`,choices:['Both coupling and charges','Only the coupling. Both charges reverse sign.','Only the charges. The coupling changes sign.'],answer:1,why:raw`The fractional map gives $-1/(-1/\tau)=\tau$. The charge pair goes from $(e,m)$ to $(m,-e)$ to $(-e,-m)$. Thus $S^2$ acts by charge conjugation.`,hint:raw`Follow the first electric basis vector $(1,0)$ through two quarter turns.`}
  })


  LABS.push({
    id:'circle-modes',title:'Resolve a hidden circle',
    subtitle:'Which Fourier modes are light enough to appear in a lower-dimensional experiment?',
    type:'Free-field spectrum', nodes:['ym5','five','n4','ym4'],refs:['gauge44','gauge41','gauge43'],
    intro:raw`Put a free massless complex field on a circle of radius $R$. Going around once multiplies it by $e^{2\pi i\alpha}$. The integer $n$ labels a Fourier mode and $m_n$ is its lower-dimensional mass. Measure energies in a chosen unit and radii in its inverse, with $\hbar=c=1$. Count one mode for each integer with $m_n\leq E$, including equality.`,
    formula:raw`m_n=\frac{|n+\alpha|}{R},\quad n\in\mathbb Z`,
    controls:[
      {key:'r',label:'Circle radius R',min:.3,max:3,step:.05,value:1.65},
      {key:'E',label:'Available energy E',min:.1,max:2.25,step:.05,value:1.25},
      {key:'a',label:'Boundary twist α',min:0,max:.5,step:.025,value:.25}
    ],
    render({r,E,a}){
      const eps=1e-9
      const low=Math.ceil(-r*E-a-eps), high=Math.floor(r*E-a+eps)
      const count=Math.max(0,high-low+1)
      const X=n=>288+n*33, Y=t=>216-55*t
      const P=z=>57+(z-.3)*(462/2.7), Q=n=>394-n*6.05
      const crossings=[]
      let s=tick(31,28,'Mass m(n)','ink','start',18,650)
      s+=dot(185,22,6,'teal')+tick(197,28,'m(n) ≤ E','ink','start')+dot(289,22,5.5,'surface','muted',2)+tick(302,28,'m(n) > E','ink','start')
      s+=`<path d="M398 28 l6 -12 l6 12 Z" fill="${col('muted')}"/>`+tick(416,28,'Above scale','ink','start')
      s+=shape(41,Y(E),495,216-Y(E),'teal',0,.075)
      for(let j=0;j<=3;j++)s+=line(41,Y(j),536,Y(j),j?'line':'muted')+tick(29,Y(j)+5,j,'muted','end')
      s+=line(41,Y(E),536,Y(E),'teal',2,'5 5')
      for(let n=-7;n<=7;n++){
        const m=Math.abs(n+a)/r, accessible=m<=E+eps
        const c=accessible?'teal':'muted'
        const top=Y(Math.min(m,3))
        s+=line(X(n),216,X(n),top,c,accessible?2.5:1.2,accessible?'':'3 4')
        if(m>3+eps)s+=`<path d="M${X(n)-6} 59 l6 -12 l6 12 Z" fill="${col('muted')}"/>`
        else s+=dot(X(n),top,6,accessible?'teal':'surface',accessible?'surface':'muted',1.8)
        s+=tick(X(n),240,minus(n),accessible?'ink':'muted')
        crossings.push(Math.abs(n+a)/E)
      }
      s+=tick(288,262,'Fourier mode n','ink','middle',16,550)+line(26,274,534,274)
      s+=tick(30,292,'Accessible modes vs. radius','ink','start',17,600)
      s+=tick(531,292,`N = ${count}`,'teal','end',18,700)
      for(const j of [0,7,14])s+=line(57,Q(j),519,Q(j),j?'line':'muted')+tick(41,Q(j)+6,j,'muted','end')
      for(const z of [.3,1,2,3])s+=line(P(z),Q(14),P(z),394,'line')+tick(P(z),416,z)
      let total=crossings.filter(x=>x<=.3+eps).length
      let staircase=`M57 ${Q(total)}`
      for(const z of crossings.sort((x,y)=>x-y)){
        if(z<=.3+eps||z>3+eps)continue
        staircase+=` H${P(z)} V${Q(++total)}`
      }
      s+=`<path d="${staircase} H519" fill="none" stroke="${col('violet')}" stroke-width="2.8" stroke-linejoin="round"/>`
      s+=line(P(r),Q(14),P(r),394,'teal',1.8,'4 3')+dot(P(r),Q(count),6,'teal','surface',1.5)
      s+=tick(288,439,'Radius R','ink','middle',16,550)
      const lightest=a/r, next=crossings.find(z=>z>r+eps)
      const visible=count===0?'No modes fit below or at the chosen energy.':count===1?`Only ${math('n='+low)} is accessible.`:`${count} modes are accessible, from ${math('n='+low)} through ${math('n='+high)}.`
      const alt=`Free masses at radius ${number(r)}, energy ${number(E)}, twist ${number(a,3)}. ${visible.replaceAll('$','')} The lightest mass is ${number(lightest,3)}.`
      return {
        svg:frame(450,alt,s),
        caption:`${visible} The lightest mass is ${math(number(lightest,3))}. `+(next===undefined||next>3+eps?'There is no further threshold within the plotted radius range.':`The next step occurs at ${math('R\\approx '+number(next,4))} for this energy and twist.`),
        result:(a===.5?raw`At half a turn the paired labels $n$ and $-n-1$ have identical masses. Both lightest modes cost $1/(2R)$.`:a===0?raw`Periodic boundary conditions leave an exact zero mode. Each nonzero pair $n$ and $-n$ enters at the same radius.`:raw`A generic twist lifts the zero mode and splits opposite momenta. The two lightest masses are $\alpha/R$ and $(1-\alpha)/R$.`)+raw` The staircase counts only this field’s Fourier labels. Interactions can shift masses in a gauge theory.`
      }
    },
    steps:[
      raw`Write a wave $e^{ipy}$ at coordinate $y$ on the circle. The boundary condition gives $e^{2\pi i R p}=e^{2\pi i\alpha}$, hence $Rp=n+\alpha$. A massless higher-dimensional particle carries lower-dimensional rest energy $|p|$.`,
      raw`Solve $m_n\leq E$ by counting integers in $[-ER-\alpha,ER-\alpha]$. For $R=1$, $E=1$ and $\alpha=0$, the allowed labels are $-1,0,1$. Change $\alpha$ to $1/2$ and only $-1,0$ remain.`,
      raw`At fixed $E$ and $\alpha$ each positive threshold occurs at $R=|n+\alpha|/E$. Far above the first threshold, the interval has length $2ER$, so the number of accessible modes approaches $2ER$ up to an error of at most one.`
    ],
    quiz:{q:raw`Keep $E$ finite and send $R$ toward zero. Which twist leaves a mode accessible at arbitrarily small radius?`,choices:[raw`$\alpha=0$ only`,raw`$\alpha=1/2$ only`,'Both twists'],answer:0,why:raw`A periodic field has $m_0=0$. At half a turn the lightest mass $1/(2R)$ diverges as the circle shrinks.`,hint:raw`Minimize $|n+\alpha|$ over integers before taking the limit.`}
  })


  LABS.push({
    id:'ym-sum',title:'Weigh the spins of 2D Yang–Mills',
    subtitle:'How much of the partition function survives a spin cutoff, and what changes when you add a handle?',
    type:'Truncated sum',nodes:['ym2','bf2','gt'],refs:['tqft1','tqft2'],
    intro:raw`On a closed oriented genus-$h$ surface of area $A$, pure $SU(2)$ Yang–Mills has an exact sum over spins $j=0,\tfrac12,1,\ldots$. Use the dimensionless area $t=g^2A/2$ and Casimir $j(j+1)$. Keep only spins through $J$ and compare with a reference sum through spin $40$. Each bar shows the weight before normalization.`,
    formula:raw`Z_h^{(J)}=\sum_{j\leq J}(2j+1)^{2-2h}e^{-t\,j(j+1)}`,
    controls:[
      {key:'t',label:'Scaled area t',min:.1,max:2,step:.025,value:.225},
      {key:'h',label:'Surface',options:[[0,'Sphere · genus 0'],[1,'Torus · genus 1'],[2,'Genus 2'],[3,'Genus 3']],value:0},
      {key:'J',label:'Maximum spin J',min:0,max:10,step:.5,value:2}
    ],
    render({t,h,J}){
      const k=2*J
      const weights=Array.from({length:81},(_,n)=>Math.pow(n+1,2-2*h)*Math.exp(-t*n*(n+2)/4))
      const sum=x=>x.reduce((a,b)=>a+b,0)
      const z=sum(weights.slice(0,k+1)),tail=sum(weights.slice(k+1)),ref=z+tail
      const missing=tail/ref
      const value=x=>x.toFixed(5)
      const perc=x=>x<.0001?math((100*x).toExponential(2).replace(/e(-?\d+)/,'\\times10^{$1}')+'\\%'):(x*100).toFixed(3)+'%'
      const small=missing<.0001
      const ratio=(100*z/ref).toFixed(2)
      const captured=small?'Over 99.99%':`${ratio}%`
      const mode=weights.indexOf(Math.max(...weights))/2
      const top=Math.ceil(Math.max(...weights)*2)/2
      const X=n=>68+n*22.5,Y=w=>243-180*w/top
      const boundary=X(k)+11.25
      let s=tick(31,32,'Spin weight','ink','start',18,650)
      s+=shape(241,19,14,14,'violet',2)+tick(263,32,'Kept','ink','start')
      s+=`<rect x="364" y="19" width="14" height="14" rx="2" fill="none" stroke="${col('gold')}" stroke-width="2" stroke-dasharray="3 2"/>`
      s+=tick(386,32,'Omitted','ink','start')
      s+=shape(56.75,52,boundary-56.75,191,'violet',3,.065)
      for(const w of [0,top/2,top])s+=line(56.75,Y(w),529.25,Y(w),w?'line':'muted')+tick(47,Y(w)+5,w,'muted','end')
      for(let n=0;n<=20;n++){
        const w=weights[n],y=Y(w),height=243-y
        if(height>.12){
          s+=shape(X(n)-8,y,16,height,n<=k?'violet':'gold',Math.min(2,height/2),n<=k?.9:.13)
          if(n>k)s+=`<path d="M${X(n)-8} 243 V${y} h16 V243" fill="none" stroke="${col('gold')}" stroke-width="1.8" stroke-dasharray="4 3"/>`
        }
        if(n%2===0)s+=tick(X(n),267,n/2,n<=k?'ink':'muted')
      }
      s+=line(boundary,52,boundary,244,'violet',1.7,'4 4')
      s+=tick(292,293,'Spin j  ·  half-integer steps','ink','middle',17,550)
      s+=line(28,308,532,308)+tick(29,335,'Fraction retained','ink','start',17,600)
      s+=tick(531,335,captured,'violet','end',18,700)
      s+=shape(30,348,500,12,'gold',4,.7)+shape(30,348,500*z/ref,12,'violet',Math.min(4,250*z/ref))
      s+=tick(30,388,`Partial Z = ${value(z)}`,'ink','start',16,550)
      s+=tick(530,388,`Reference Z = ${value(ref)}`,'ink','end',16,550)
      const alt=`Genus ${h}, scaled area ${number(t,3)}, cutoff ${J}. Largest weight at spin ${mode}. Partial sum ${value(z)}, reference ${value(ref)}. ${captured} retained.`
      return {
        svg:frame(410,alt,s),
        caption:`Through spin ${math(J)} the partial sum is ${math(value(z))}. The omitted fraction of the reference is ${perc(missing)}. `+(mode>J?`The cutoff excludes the largest bar at ${math('j='+mode)}.`:`The largest weight occurs at ${math('j='+mode)}.`),
        result:(h===0?raw`On the sphere, the squared dimension can outweigh the Casimir penalty at low spin. Reducing the area moves the peak to larger spins.`:h===1?raw`On a torus, the dimension drops out and each nonzero spin is suppressed only by the area factor.`:raw`At genus two or higher, even at zero area the dimension factor suppresses high spins enough for convergence.`)+raw` The plot ends at spin $10$. The omitted fraction includes all reference terms beyond $J$, even those outside the plot.`
      }
    },
    steps:[
      raw`Cutting and regluing a surface gives an irreducible representation of dimension $d=2j+1$ a factor $d^{2-2h}$. Adding one handle multiplies that term by $d^{-2}$. For $j=\tfrac12$ the sphere contribution is $4e^{-3t/4}$ and the torus contribution is $e^{-3t/4}$.`,
      raw`Set $n=2j$. The weight becomes $w_n=(n+1)^{2-2h}e^{-tn(n+2)/4}$. Sum the retained terms and the omitted terms separately to avoid subtracting two nearly equal numbers. The displayed loss is $\sum_{n=2J+1}^{80} w_n/\sum_{n=0}^{80}w_n$.`,
      raw`The reference also has a tail. For $n\geq81$, the ratio $w_{n+1}/w_n$ is at most $(83/82)^2 e^{-165t/4}$. At the minimum $t=0.1$ this is below $0.017$, and higher areas only improve the bound. The omitted reference tail is bounded by $w_{81}/(1-0.017)<10^{-68}$ throughout the controls, apart from floating-point rounding.`
    ],
    quiz:{q:raw`Hold $t$ fixed. How does the weight of spin $j=1$ change from a sphere to a torus?`,choices:['It triples.','It is divided by three.','It is divided by nine.'],answer:2,why:raw`The dimension is $2j+1=3$. The Euler characteristic falls by two, so the factor changes by $3^{-2}=1/9$. The Casimir exponent stays the same.`,hint:raw`Compare the powers $2-2h$ before and after adding one handle.`}
  })

})();


;
;(()=>{
  const math=String.raw;
  const color=c=>'var(--'+c+')';
  const round=(x,n=3)=>Number(x.toFixed(n)).toString();
  const tick=x=>round(x,2).replace('-','−');
  const plot=(height,label,body)=>`<svg viewBox="0 0 560 ${height}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><title>${label}</title><g font-family="inherit" fill="var(--ink)" font-variant-numeric="tabular-nums">${body}</g></svg>`;
  const text=(x,y,t,c='ink',size=17,anchor='middle',w=500,rotate=0)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${color(c)}" font-weight="${w}"${rotate?` transform="rotate(${rotate} ${x} ${y})"`:''}>${t}</text>`;
  const line=(x1,y1,x2,y2,c='line',w=1.5,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color(c)}" stroke-width="${w}" stroke-dasharray="${dash||'none'}" stroke-linecap="round"/>`;
  const path=(d,c,w=3,dash='',opacity=1)=>`<path d="${d}" fill="none" stroke="${color(c)}" opacity="${opacity}" stroke-dasharray="${dash||'none'}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const wash=(d,c,opacity=.09)=>`<path d="${d}" fill="${color(c)}" fill-opacity="${opacity}"/>`;
  const dot=(x,y,c,r=6,edge='surface')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color(c)}" stroke="${color(edge)}" stroke-width="2.3"/>`;
  const poly=(start,end,steps,point)=>Array.from({length:steps+1},(_,i)=>{const [x,y]=point(start+(end-start)*i/steps);return `${i?'L':'M'}${round(x,2)} ${round(y,2)}`}).join(' ');
  LABS.push({
    id:'ads-rt',title:'Two intervals, two geodesic pairings',
    subtitle:'When does a connected entanglement region split in two?',
    type:'Classical gravity',nodes:['rt','ads3','d1d5'],refs:['holography16','holography33','holography19'],
    intro:math`Take two disjoint intervals in the vacuum of a holographic CFT on a line. Use the length of $A$ as the unit, so $B$ has length $b$ and the gap is $s$. On a static slice of Poincaré $\mathrm{AdS}_3$, semicircular geodesics compete to compute the union’s entropy. Compare their regulated hyperbolic lengths. Here $I$ is the leading mutual information and $c$ is the central charge.`,
    formula:math`\frac{3I(A:B)}{c}=\max\!\left(0,\log\frac{b}{s(1+b+s)}\right)`,
    controls:[
      {key:'b',label:'Length of B / length of A',min:0.5,max:2,step:0.05,value:1},
      {key:'r',label:'Gap / critical gap',min:0.2,max:2.5,step:0.05,value:0.6},
      {key:'mode',label:'Show geodesics',options:[[0,'Both pairings'],[1,'Minimum only'],[2,'Connected only'],[3,'Disconnected only']],value:0}
    ],
    render({b,r,mode}){
      const crit=2*b/(Math.sqrt((1+b)**2+4*b)+1+b), s=crit*r;
      const diff=t=>Math.log(b/(t*crit*(1+b+t*crit)));
      const mi=t=>Math.max(0,diff(t)), val=mi(r), tie=Math.abs(r-1)<1e-8;
      const connected=r<1||tie, disconnected=r>1||tie;
      const state=tie?'Equal length':connected?'Connected region':'Disconnected region';
      const X=x=>75+410*x/(1+b+s), a=X(0),v=X(1),u=X(1+s),z=X(1+s+b),y=50;
      const arc=(x1,x2)=>`M${x1} ${y} A${(x2-x1)/2} ${(x2-x1)/2} 0 0 0 ${x2} ${y}`;
      const con=arc(a,z)+' '+arc(v,u), dis=arc(a,v)+' '+arc(u,z);
      let p='';
      const pair=(d,c,best,on)=>{
        if(!on)return;
        if(best)p+=`<path d="${d}" fill-rule="evenodd" fill="${color(c)}" fill-opacity=".075"/>`;
        p+=path(d,c,best?3.8:2.5,best?'':'7 6',best?1:.8);
      };
      pair(con,'teal',connected,[0,2].includes(mode)||(mode===1&&connected));
      pair(dis,'violet',disconnected,[0,3].includes(mode)||(mode===1&&disconnected));
      p+=line(39,y,531,y,'muted')+line(39,y,39,239,'muted')+path('M33 230 L39 239 L45 230','muted',1.8);
      p+=text(528,39,'x','muted')+text(20,153,'Depth z','muted',16,'middle',500,-90);
      p+=line(a,y,v,y,'ink',5)+line(u,y,z,y,'ink',5);
      p+=[a,v,u,z].map(t=>dot(t,y,'ink',4.7)).join('');
      p+=text((a+v)/2,40,'A','ink',17,'middle',700)+text((u+z)/2,40,'B','ink',17,'middle',700);
      p+=text((v+u)/2,19,`Gap ${round(s)}`,'muted',16)+line((v+u)/2,25,(v+u)/2,43,'muted',1.2);
      p+=line(66,278,95,278,'teal',3.5,connected?'':'6 5')+text(105,284,'Connected','teal',17,'start',650);
      p+=line(302,278,331,278,'violet',3.5,disconnected?'':'6 5')+text(341,284,'Disconnected','violet',17,'start',650);
      const gx=t=>63+458*(t-.2)/2.3,gy=amount=>390-40*amount;
      for(const q of [0,1,2])p+=line(63,gy(q),521,gy(q),q?'line':'muted')+text(52,gy(q)+6,q,'muted',16,'end');
      for(const q of [.2,.5,1,1.5,2,2.5])p+=line(gx(q),391,gx(q),397,'muted',1)+text(gx(q),414,q,'muted',16);
      p+=text(20,353,'3I / c','ink',17,'middle',600,-90)+text(289,439,'Gap / critical gap','ink',17);
      const curve=poly(.2,1,110,t=>[gx(t),gy(mi(t))]);
      p+=wash(curve+` L${gx(.2)} 390 Z`,'teal',.1)+path(curve,'teal',3)+line(gx(1),390,521,390,'violet',3);
      p+=line(gx(1),307,gx(1),390,'muted',1.8,'4 5')+line(gx(r),gy(val),gx(r),390,'ink',1.6,'3 3');
      p+=text(511,336,state,'ink',17,'end',650)+text(511,362,`3I / c = ${round(val)}`,'muted',17,'end');
      p+=dot(gx(r),gy(val),'ink',6.5);
      const shown=mode===0?'Both pairings are shown.':mode===1?'Only minimal pairings are shown.':mode===2?'Only the connected pairing is shown.':'Only the disconnected pairing is shown.';
      const result=tie?math`Both pairings minimize at this gap. The leading entropy is continuous but its derivative changes. Bulk quantum corrections can still yield nonzero mutual information.`:
        connected?math`The outer semicircle and the small arc spanning the gap enclose a connected region with $A$ and $B$. Compare hyperbolic lengths, since Euclidean arc lengths would favor separate semicircles at every positive gap.`:
        math`The two individual semicircles win. Their entropy sum cancels out of $I(A:B)$ at leading order. Quantum correlations can remain once bulk loop corrections are included.`;
      return {svg:plot(450,`Two intervals of lengths 1 and ${b} separated by ${round(s)}. ${shown} ${state}. Leading normalized mutual information ${round(val)}.`,p),
        caption:math`The critical gap is $s_*=${round(crit)}$ and the selected gap is $s=${round(s)}$, giving $3I/c=${round(val)}$. ${shown}`,
        result};
    },
    steps:[
      math`The vacuum entropy of an interval of length $\ell$ is $(c/3)\log(\ell/\epsilon)$ up to a common constant, with a shared ultraviolet cutoff $\epsilon$ much smaller than all intervals and gaps.`,
      math`The disconnected lengths are $1,b$. The connected pairing uses the outer span $1+b+s$ and the gap $s$. Subtract the two entropy sums. The cutoff cancels, leaving the logarithm in the plot.`,
      math`Since $I=S(A)+S(B)-S(A\cup B)$, minimizing the union entropy selects the positive part of this difference. The switch solves $s_*(1+b+s_*)=b$. For $b=1$ the positive root is $\sqrt2-1$. The drawing rescales the total span to fit.`
    ],
    quiz:{q:'For equal intervals, what happens to the critical physical gap if you double both lengths?',choices:['It stays fixed.','It doubles.','It grows by a factor of four.'],answer:1,hint:'Which length ratios change if the entire configuration is dilated?',why:math`For physical length $a$ the critical gap is $a(\sqrt2-1)$. A dilation multiplies every length by the same factor and leaves the normalized mutual information unchanged.`}
  });
  LABS.push({
    id:'ads-scalar',title:'One mass, two dimensions',
    subtitle:'When can either near-boundary falloff define an operator?',
    type:'Free scalar calculation',nodes:['gkpw','ads5','ads4'],refs:['holography4','holography5'],
    intro:math`Consider a free scalar of mass $m$ in $\mathrm{AdS}_{d+1}$ of radius $L$, with conformally invariant boundary conditions. The Breitenlohner–Freedman (BF) stability bound is $m^2L^2\ge -d^2/4$. Move the signed offset $u=m^2L^2+d^2/4$ through zero. The roots are possible radial exponents. Boundary conditions determine which can serve as the dimension of a local scalar operator.`,
    formula:math`m^2L^2=\Delta(\Delta-d),\qquad \Delta_\pm=\frac d2\pm\sqrt{u}`,
    controls:[
      {key:'d',label:'Boundary dimension d',options:[[2,'2 · AdS₃'],[3,'3 · AdS₄'],[4,'4 · AdS₅'],[5,'5 · AdS₆'],[6,'6 · AdS₇']],value:4},
      {key:'u',label:'Offset u from BF bound',min:-1,max:4,step:.05,value:.25},
      {key:'roots',label:'Lower branch',options:[[0,'Include formal roots'],[1,'Only the open alternate window']],value:0}
    ],
    render({d,u,roots}){
      const x=q=>65+(q+1)*91,y=D=>323-(D+1.25)*39;
      const half=d/2, bound=-(half**2), mass=u+bound,nu=Math.sqrt(Math.abs(u));
      const high=half+nu,low=half-nu, edge=Math.abs(u-1)<1e-8, tie=Math.abs(u)<1e-8;
      const alt=u>0&&u<1&&!edge, stable=u>=0;
      let p='';
      for(const [a,b,label,c] of [[-1,0,'Unstable','pink'],[0,1,'Either','teal'],[1,4,'Standard','violet']]){
        p+=wash(`M${x(a)} 46 H${x(b)} V323 H${x(a)}Z`,c,.075)+text((x(a)+x(b))/2,29,label,c,16,'middle',650);
      }
      for(let q=-1;q<=5;q++)p+=line(65,y(q),520,y(q))+text(53,y(q)+6,tick(q),'muted',16,'end');
      p+=line(65,46,65,323,'muted')+line(65,323,520,323,'muted');
      for(let q=-1;q<=4;q++)p+=line(x(q),323,x(q),330,'muted')+text(x(q),349,tick(q),'muted',16);
      p+=text(21,183,'Scaling dimension Δ','ink',17,'middle',600,-90)+text(294,377,'Offset u from the BF bound','ink',17);
      p+=line(x(0),46,x(0),323,'pink',1.4,'4 5')+line(x(1),46,x(1),323,'teal',1.4,'4 5');
      const br=(a,b,sign)=>poly(a,b,140,v=>[x(v*v),y(half+sign*v)]);
      p+=path(br(0,2,1),'violet',3.8)+path(br(0,1,-1),'teal',3.8);
      if(roots===0)p+=path(br(1,2,-1),'muted',2.5,'7 6');
      p+=line(x(1),y(half-1),520,y(half-1),'muted',1.6,'2 5');
      p+=dot(x(1),y(half-1),'surface',5.5,'teal');
      p+=line(x(u),46,x(u),323,'ink',1.7,'5 5');
      if(stable){
        p+=dot(x(u),y(high),tie?'ink':'violet',6.8);
        if(!tie&&(alt||roots===0))p+=dot(x(u),y(low),alt?'teal':'surface',6.8,alt?'surface':'muted');
      }else {
        p+=path(`M${x(u)-6} ${y(half)-6} l12 12 M${x(u)-6} ${y(half)+6} l12 -12`,'pink',3.8);
      }
      p+=line(52,403,77,403,'violet',3.5)+text(87,409,'Δ₊','violet',18,'start',650);
      p+=line(162,403,187,403,'teal',3.5)+text(197,409,'Δ₋','teal',18,'start',650);
      p+=line(275,403,304,403,'muted',2,'2 5')+text(314,409,'Scalar unitarity bound','muted',16,'start');
      const dims=stable?tie?math`$\Delta_+=\Delta_-=${half}$`:math`$\Delta_+=${round(high)}$ and $\Delta_-=${round(low)}$`:math`$\Delta=${half}\pm ${round(nu)}i$`;
      const label=stable?tie?'Repeated radial root':alt?'Two admissible quantizations':edge?'Upper endpoint of the alternate window':'Standard quantization only':'Unstable scalar with complex exponents';
      const message=!stable?math`The cross marks the real part of a complex pair. This mass violates the BF bound. The usual stable AdS vacuum with real operator dimensions is unavailable.`:
        tie?math`At the BF bound, both exponents coincide. A second solution involves $z^{d/2}\log(z/L)$, where $z$ is the radial coordinate. The open interval with two distinct choices has ended.`:
        edge?math`At $u=1$, the lower root saturates the scalar unitarity bound. This endpoint can require a separate limiting construction for a free boundary field. It is excluded from the ordinary alternate window.`:
        alt?math`Both choices are admissible with the appropriate boundary terms. They exchange which coefficient supplies the source and which supplies the response. Selecting a quantization gives one operator dimension.`:
        math`The lower root falls below the scalar unitarity bound $(d-2)/2=${round(half-1)}$. It remains a radial power in the bulk equation, but only the upper root gives the usual unitary operator dimension.`;
      return {svg:plot(426,`Boundary dimension ${d}, squared mass times radius squared ${round(mass)}, offset ${round(u)}. ${label}.`,p),
        caption:math`For $d=${d}$ and $m^2L^2=${round(mass)}$, the BF bound is $${bound}$. The radial equation gives ${dims}.`,
        result:message};
    },
    steps:[
      math`The leading radial terms in the Klein–Gordon equation near the conformal boundary $z=0$ give $z^2\phi''-(d-1)z\phi'-m^2L^2\phi=0$ for field $\phi$, where primes denote $z$ derivatives.`,
      math`Substitute $\phi\sim z^\Delta$. Completing the square gives $(\Delta-d/2)^2=u$. Real powers require $u\ge0$, which explains how a negative mass squared can be stable in AdS.`,
      math`With the appropriate boundary conditions, the lower root can define a second quantization in the open window $0<u<1$. For $d=4$ and $m^2L^2=-15/4$, one finds $u=1/4$, hence $\Delta_+=5/2$ and $\Delta_-=3/2$. Dashed continuation below the dotted line shows excluded formal roots.`
    ],
    quiz:{q:math`At $d=4$ and $m^2L^2=-2$, which dimension gives an ordinary unitary scalar primary?`,choices:[math`Both $2\pm\sqrt2$`,math`Neither, because the mass squared is negative`,math`Only $2+\sqrt2$`],answer:2,hint:math`Find $u$, then compare the lower root with $(d-2)/2$.`,why:math`The BF bound is $-4$, so the mass is stable. But $u=2$ lies beyond the open alternate window, and $2-\sqrt2$ is less than the scalar unitarity bound $1$.`}
  });
  LABS.push({
    id:'ads-abjm',title:'Which gravity limit survives?',
    subtitle:'How does the growth of the level select a membrane or string description?',
    type:'Asymptotic scaling',nodes:['abjm','ads4','ads4iia'],refs:['holography9','holography10','holography11'],
    intro:math`The ABJM gauge theory has rank $N$ in each gauge factor and opposite levels $k,-k$. Follow a large-rank sequence with positive $k$ close to $N^p$. The ’t Hooft coupling $\lambda$ measures the scale of the geometry in string units. The ratio $h=N/k^5$ tests whether the M-theory circle is large in Planck units. The colored regions describe different asymptotic approximations to the same family.`,
    formula:math`\lambda=\frac Nk\sim N^{1-p},\qquad h=\frac{N}{k^5}\sim N^{1-5p}`,
    controls:[
      {key:'p',label:'Growth exponent p',min:0,max:1.5,step:.05,value:.5},
      {key:'n',label:'Rank exponent log₁₀ N',min:2,max:10,step:1,value:6}
    ],
    render({p,n}){
      const x=q=>70+45*q,y=q=>320-18*q,level=t=>Math.round(10**(p*t));
      const k=level(n), N=10**n,lambda=N/k,h=N/k**5;
      const punct=v=>Math.abs(v)<1e-8;
      const fmt=v=>{if(v>=.01&&v<1e4)return Number(v.toPrecision(3)).toString();
        const [a,b]=v.toExponential(2).split('e');
        return `${Number(a)}\\times10^{${Number(b)}}`;};
      let a='';
      const palette=['violet','teal','gold'];
      a+=wash('M70 320 L520 284 L520 320 Z','violet',.21);
      a+=wash('M70 320 L520 140 L520 284 Z','teal',.13);
      a+=wash('M70 320 L70 50 L520 50 L520 140 Z','gold',.105);
      for(const t of [0,3,6,9,12,15])a+=line(70,y(t),520,y(t),t===0?'muted':'line',1.1)+text(55,y(t)+6,t,'muted',16,'end');
      for(const t of [0,2,4,6,8,10])a+=line(x(t),50,x(t),320,t===0?'muted':'line',1.1)+text(x(t),346,t,'muted',16);
      a+=text(19,185,'Level  ·  log₁₀ k','ink',17,'middle',600,-90)+text(295,375,'Rank  ·  log₁₀ N','ink',17);
      for(const [i,tx,t] of [[0,45,'M-theory'],[1,213,'Type IIA'],[2,366,'Weak gauge']]){
        a+=`<rect x="${tx}" y="14" width="14" height="14" rx="3" fill="${color(palette[i])}"/>`+text(tx+23,27,t,'ink',16,'start',600);
      }
      a+=line(x(0),y(0),x(10),y(2),'violet',2.8)+line(x(0),y(0),x(10),y(10),'teal',2.8);
      a+=line(x(0),y(0),x(10),y(10*p),'ink',2.4,'6 6');
      for(let i=2;i<=10;i++)if(i!==n)a+=dot(x(i),y(Math.log10(level(i))),'ink',4);
      const px=x(n),py=y(Math.log10(k));
      a+=line(px,py,px,320,'ink',1.5,'2 6')+line(70,py,px,py,'ink',1.5,'2 6');
      a+=dot(px,py,'surface',9.5,'ink')+dot(px,py,'ink',5.3);
      a+=line(45,402,72,402,'violet',3)+text(82,408,'h = 1','ink',16,'start');
      a+=line(171,402,198,402,'teal',3)+text(208,408,'λ = 1','ink',16,'start');
      a+=line(301,402,331,402,'ink',2.4,'6 6')+text(341,408,`Slope p = ${round(p,2)}`,'ink',16,'start');
      const regime=punct(p-.2)?'Circle crossover':punct(p-1)?'Curvature crossover':p<.2?'M-theory regime':p<1?'Type IIA supergravity regime':'Weak gauge theory regime';
      const message=punct(p-.2)?math`At $p=1/5$, the quotient circle remains of order the Planck length up to constants. Raising the rank alone gives no parametric separation between the eleven-dimensional and string descriptions.`:
        punct(p-1)?math`At $p=1$ this trajectory has $\lambda=1$. String loops become small at large rank, but curvature in string units stays finite. The exponent alone does not justify a classical IIA gravity calculation.`:
        p<.2?math`For $p<1/5$ the ratio $h$ grows. The Hopf circle grows in Planck units, favoring eleven-dimensional supergravity at sufficiently large rank. At finite rank, check how far $h$ lies above one.`:
        p<1?math`For $1/5<p<1$, the coupling $\lambda$ grows and $h$ falls. At sufficiently large rank both curvature and string loop corrections become small, favoring classical type IIA supergravity.`:
        math`For $p>1$, the gauge coupling parameter $\lambda$ tends to zero. Weak gauge perturbation theory is favored. Small string coupling alone cannot overcome strong curvature corrections.`;
      return {svg:plot(427,`Logarithmic rank and level plot with slope ${round(p)}. At rank ${N} the level is ${k}. ${regime} as rank increases.`,a),
        caption:math`At $N=10^{${n}}$ the nearest integer level is $k=${k}$, with $\lambda\approx ${fmt(lambda)}$ and $h\approx ${fmt(h)}$. The ring selects one of the integer samples along the dashed power law.`,
        result:message};
    },
    steps:[
      math`Start with M-theory on $\mathrm{AdS}_4\times S^7/\mathbb Z_k$. The covering sphere radius $R$ obeys $R/\ell_p\sim(Nk)^{1/6}$ up to constants, with $\ell_p$ the eleven-dimensional Planck length. The quotient divides the Hopf radius by $k$, giving $R/(k\ell_p)\sim h^{1/6}$.`,
      math`For a small circle, reduction gives type IIA on $\mathrm{AdS}_4\times\mathbb{CP}^3$. The string coupling squared scales as $g_s^2\sim h^{1/2}$. Weakly curved classical IIA needs both $h\ll1$ and $\lambda\gg1$. These are scale hierarchies, so the guide lines indicate crossovers in approximation quality.`,
      math`Hold $p=1/2$ and increase $\log_{10}N$ by two. Ignoring level rounding, $\lambda$ grows by ten while $h$ falls by a factor of a thousand. A line at fixed $p$ is straight on logarithmic axes because $\log k=p\log N$.`
    ],
    quiz:{q:math`Keep the positive level $k$ fixed as $N$ tends to infinity. Which description becomes appropriate?`,choices:['Eleven-dimensional supergravity','Classical type IIA supergravity','Weakly coupled ABJM perturbation theory'],answer:0,hint:math`Compare $N$ with $k^5$ as well as with $k$.`,why:math`At fixed $k$, both $N/k$ and $N/k^5$ diverge. The geometry grows in Planck units and the Hopf circle decompactifies in those units, so the eleven-dimensional description is natural.`}
  });
})();

;
;(() => {
  "use strict";
  const raw = String.raw;
  const C = n => 'var(--'+n+')';
  const fmt = (n,d=2) => String(+n.toFixed(d));
  const fixed = (n,d=2) => (+n.toFixed(d)).toFixed(d).replace('-','−');
  const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const svg = (height,desc,content) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 '+height+'" role="img" aria-label="'+esc(desc)+'"><title>'+esc(desc)+'</title>'+content+'</svg>';
  const label = (x,y,s,c='ink',size=18,anchor='start',weight=500) =>
    `<text x="${x}" y="${y}" fill="${C(c)}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}">${esc(s)}</text>`;
  const path = (d,c,w=2,dash='',alpha=1) =>
    `<path d="${d}" stroke="${C(c)}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${alpha}"${dash?' stroke-dasharray="'+dash+'"':''}/>`;
  const line = (x,y,xx,yy,c='line',w=1,dash='',alpha=1) => path('M'+fmt(x)+' '+fmt(y)+'L'+fmt(xx)+' '+fmt(yy),c,w,dash,alpha);
  const dot = (x,y,r,c,stroke='surface',w=1.8,alpha=1) =>
    `<circle cx="${fmt(x)}" cy="${fmt(y)}" r="${r}" fill="${C(c)}" stroke="${C(stroke)}" stroke-width="${w}" opacity="${alpha}"/>`;
  const rect = (x,y,w,h,c,alpha=1,rx=0) =>
    `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" fill="${C(c)}" opacity="${alpha}" rx="${rx}"/>`;
  const seq = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
  const key = (x,y,c,s,dash='') => line(x,y-6,x+22,y-6,c,3.4,dash) + label(x+31,y,s,'ink',17);
  const twoPi = 2*Math.PI;
  LABS.push({
    id:'unknot-curve',
    title:'The missing branch',
    subtitle:'What does solving for one holonomy erase at the conifold point?',
    type:'Exact algebraic curve',
    nodes:['knotbrane','conifold','cs3','btop'],
    refs:['topstrings17','topstrings16'],
    intro:raw`An unknot brane probes the resolved conifold. In one choice of framing, the exponential holonomies $X,P$ obey the mirror curve below. Set the background two-form to zero and write $Q=e^{-t}$ for dimensionless sphere area $t\ge0$. The plot shows the positive real slice of $(\mathbb C^*)^2$. Slide $Q$ to one, then move the probe to $X=1$.`,
    formula:raw`1-P-X(1-QP)=0`,
    controls:[
      {key:'q',label:'Closed modulus Q',min:0.6,max:1,step:0.01,value:0.82},
      {key:'x',label:'Probe X',min:0.05,max:2.95,step:0.01,value:0.72}
    ],
    render({q,x}){
      // The integer hundredths identify exact special points, independently of slider rounding.
      const Q=Math.round(q*100), X=Math.round(x*100);
      q=Q/100; x=X/100;
      const split=Q===100, vertical=split&&X===100, pole=Q*X===10000;
      const p=pole?null:100*(100-X)/(10000-Q*X);
      const xp=t=>44+98*t, yp=t=>325-98*t, u=1/q;
      let g=rect(44,31,294,294,'bg',0.52);
      g+=seq(7,i=>line(xp(i/2),31,xp(i/2),325)+line(44,yp(i/2),338,yp(i/2)));
      g+=line(44,31,44,325,'muted',1.5)+line(44,325,338,325,'muted',1.5);
      g+=label(13,185,'P','ink',19,'middle',700)+label(191,349,'X','ink',19,'middle',700);
      g+=label(31,349,'0','muted',16,'middle')+seq(3,i=>label(xp(i+1),349,i+1,'muted',17,'middle')+label(29,yp(i+1)+6,i+1,'muted',17,'end'));
      g+=line(366,18,366,352,'line');
      if(!split){
        g+=rect(xp(1),31,xp(u)-xp(1),294,'violet',0.10);
        g+=line(xp(u),31,xp(u),325,'violet',1.7,'5 6')+line(44,yp(u),338,yp(u),'violet',1.7,'5 6');
        // Parameterize (1−QX)(1−QP) = 1−Q using reciprocal factors.
        // Each positive branch is sampled separately. No segment crosses a pole.
        const branch=(sign,span)=>{
          const v=1-q, l0=Math.log(v/span), l1=Math.log(span);
          return seq(121,i=>{
            const a=Math.exp(l0+(l1-l0)*i/120);
            return (i===0?'M':'L')+fmt(xp((1+sign*a)/q))+' '+fmt(yp((1+sign*v/a)/q));
          });
        };
        g+=path(branch(-1,1),'teal',3.8)+path(branch(1,3*q-1),'teal',3.8);
        g+=dot(44,yp(1),4.6,'surface','teal',2.4)+dot(xp(1),325,4.6,'surface','teal',2.4);
      }else{
        g+=line(44,yp(1),338,yp(1),'teal',3.8)+line(xp(1),31,xp(1),325,'pink',4.5);
        g+=dot(44,yp(1),4.6,'surface','teal',2.4)+dot(xp(1),325,4.6,'surface','pink',2.4);
        g+=dot(xp(1),yp(1),6,'ink','surface',2);
      }
      if(vertical){
        g+=line(xp(1)-6,31,xp(1)-6,325,'gold',1.7,'4 6')+line(xp(1)+6,31,xp(1)+6,325,'gold',1.7,'4 6');
      }else{
        g+=line(xp(x),31,xp(x),325,'gold',2.3,'4 5');
        if(p!==null&&p>0&&p<=3){
          g+=line(44,yp(p),xp(x),yp(p),'gold',1.4,'3 4',0.9)+dot(xp(x),yp(p),6,'gold','surface',2.2);
        }else if(p!==null&&p>3){
          g+=path(`M${xp(x)-5} 41l5 -9l5 9`,'gold',2.6);
        }
      }
      const pText=vertical?'Any P > 0':pole?'None':p<=0?'None':fixed(p,3);
      let state=vertical?'Whole branch':pole?'At the pole':p===0?'P = 0 excluded':p<0?'P is negative':p>3?'Above plot':'On the curve';
      const t= -Math.log(q);
      g+=label(384,40,'Probe X','muted',17)+label(384,73,fixed(x),'gold',28,'start',650);
      g+=label(384,112,'Allowed P','muted',17)+label(384,143,pText,'ink',pText.length>8?22:26,'start',650);
      g+=label(384,171,state,'muted',16);
      g+=line(384,190,544,190)+label(384,219,'Area t','muted',17)+label(384,248,fixed(t,3),'ink',23,'start',650);
      g+=key(384,292,'teal',split?'P = 1':'Mirror curve');
      g+=key(384,325,split?'pink':'violet',split?'X = 1':'Asymptotes',split?'':'5 5');
      let observed, meaning;
      if(vertical){
        observed='At $Q=X=1$, every positive $P$ is allowed. The gold guides bracket the vertical component.';
        meaning='At the crossing $(1,1)$ both first derivatives of the polynomial vanish. Canceling $1-X$ would keep only the horizontal branch and erase this singularity.';
      }else if(split){
        observed=raw`At $Q=1$ the probe $X=${fixed(x)}$ meets the horizontal component at $P=1$. The pink vertical component is the whole fiber over $X=1$.`;
        meaning='The factorization $(1-X)(1-P)=0$ describes a union. Move the probe to $X=1$ to see why division by the first factor fails.';
      }else{
        const local=pole?'the coefficient of $P$ vanishes while $1-X$ does not. No finite solution exists.':p===0?'the formal solution $P=0$ is excluded because an exponential cannot vanish.':p<0?raw`the solution $P\approx ${p.toFixed(3)}$ lies outside the positive real slice.`:raw`the probe gives $P\approx ${p.toFixed(3)}$${p>3?', above the plotted window':''}.`;
        observed=raw`For $Q=${fixed(q)}$ and $X=${fixed(x)}$, ${local}`;
        meaning=raw`The two plotted arcs belong to one smooth complex curve. Its real asymptotes lie at $X=1/Q$ and $P=1/Q$, with $1/Q\approx ${u.toFixed(3)}$. The shaded band has no positive finite solution.`;
      }
      return {
        svg:svg(368,`Positive-real unknot curve for Q = ${q}. Probe X = ${x}. ${state}. Allowed positive P: ${pText}. ${split?'The lines X = 1 and P = 1 cross.':'Two arcs separated by asymptotes.'}`,g),
        caption:observed, result:meaning
      };
    },
    steps:[
      raw`Collect the terms linear in $P$. They give $(1-QX)P=1-X$. Whenever $1-QX\ne0$, the probe has the unique value $P=(1-X)/(1-QX)$.`,
      raw`For $0<Q<1$ rewrite the equation as $(1-QX)(1-QP)=1-Q$. Neither factor can vanish. Both factors have the same sign, which separates the two arcs on this real slice.`,
      raw`At $Q=1$ the product is zero. Setting $X=1$ directly in the original equation leaves $0=0$. For instance $(X,P)=(1,2)$ is a valid point absent from the canceled equation $P=1$.`
    ],
    quiz:{
      q:'At $Q=1$, which point satisfies the original equation but disappears if you cancel $1-X$?',
      choices:['$(2,1)$','$(1,2)$','$(2,2)$'],answer:1,
      hint:'Substitute each pair into the factored equation. Then keep only the pairs with $P$ different from one.',
      why:'The point $(1,2)$ has a zero first factor and a nonzero second factor. Dividing by the first factor excludes the very component on which it lies.'
    }
  },
  {
    id:'sw-loop',
    title:'A loop around a massless state',
    subtitle:'Can the vacuum return to its starting point while its electric and magnetic periods change?',
    type:'Exact monodromy',
    nodes:['sw','n2','maxwell','swmono'],
    refs:['bridges13'],
    intro:raw`In pure $SU(2)$ gauge theory with $\mathcal N=2$, measure the Coulomb parameter $u$ and curve coordinate $x$ in units of $\Lambda^2$. Rescale $y$ by $\Lambda^3$. The elliptic curve is a double cover of the $x$-sphere, branched at $-1,+1,u,\infty$. Move the third finite point around $s=\pm1$ at radius $r$ and angle $\theta$. The violet diamonds mark fixed points. The matrices follow the counterclockwise loops and transported basis of Seiberg and Witten, equations (5.12)–(5.13).`,
    formula:raw`y^2=(x^2-1)(x-u),\qquad u=s+r\,e^{i\theta}`,
    controls:[
      {key:'s',label:'Encircled point s',value:1,options:[[1,'+1 · monopole'],[-1,'−1 · dyon']]},
      {key:'r',label:'Loop radius r',min:0,max:0.9,step:0.1,value:0.7},
      {key:'theta',label:'Angle θ in degrees',min:0,max:720,step:5,value:270}
    ],
    render({s,r,theta}){
      const turns=Math.floor(theta/360), rem=theta%360, t=rem*Math.PI/180;
      const a=s+r*Math.cos(t), b=r*Math.sin(t);
      const disc=4*((a-1)**2+b*b)*((a+1)**2+b*b);
      const ox=280,oy=139,k=104, cx=ox+k*s, px=ox+k*a, py=oy-k*b, rad=k*r;
      const tag=s===1?'+1':'−1', state=s===1?'monopole':'dyon';
      const mat=s===1?[[1,0],[-2*turns,1]]:[[1-2*turns,2*turns],[-2*turns,1+2*turns]];
      const pt=fixed(a)+' '+(b< -1e-7?'−':'+')+' '+fixed(Math.abs(b))+'i';
      let g=rect(38,24,484,230,'bg',0.45);
      g+=seq(9,i=>line(ox+k*(i/2-2),24,ox+k*(i/2-2),254));
      g+=seq(5,i=>line(38,oy+k*(i/2-1),522,oy+k*(i/2-1)));
      g+=line(38,oy,522,oy,'muted',1.3)+line(ox,24,ox,254,'muted',1.3);
      g+=path('M514 134l8 5l-8 5M275 32l5 -8l5 8','muted',1.3);
      g+=label(280,18,'Im x','muted',16,'middle')+label(553,128,'Re x','muted',16,'end');
      g+=label(26,40,'1','muted',16,'end')+label(26,248,'−1','muted',16,'end');
      g+=seq(5,i=>label(ox+k*(i-2),276,['−2','−1','0','+1','+2'][i],i%2?'violet':'muted',17,'middle',i%2?700:500));
      if(r>0) {
        g+=`<circle cx="${cx}" cy="${oy}" r="${rad}" fill="${C('teal')}" fill-opacity="0.06" stroke="${C('teal')}" stroke-opacity="0.58" stroke-width="1.7" stroke-dasharray="3 5"/>`;
        if(turns>0)g+=`<circle cx="${cx}" cy="${oy}" r="${rad}" stroke="${C('teal')}" stroke-width="3.1" stroke-opacity="${rem?0.45:0.95}" fill="none"/>`;
        if(rem)g+=path(`M${fmt(cx+rad)} ${oy} A${fmt(rad)} ${fmt(rad)} 0 ${rem>180?1:0} 0 ${fmt(px)} ${fmt(py)}`,'teal',3.3);
        if(r>=0.3)g+=path(`M${cx+6} ${fmt(oy-rad-5)}l-8 5l8 5`,'teal',2.4);
        g+=line(cx,oy,px,py,'gold',2,'4 4',0.95);
        g+=dot(cx+rad,oy,3.7,'surface','teal',1.8);
      }
      const diamond=x=>`<path d="M${x} 132l7 7l-7 7l-7 -7z" fill="${C('violet')}" stroke="${C('surface')}" stroke-width="1.5"/>`;
      g+=diamond(ox-k)+diamond(ox+k);
      if(r>0)g+=dot(px,py,r<=0.1?4:6.3,'gold','surface',1.8);
      else g+=`<circle cx="${cx}" cy="${oy}" r="12" stroke="${C('pink')}" fill="none" stroke-width="3"/>`;
      const lx=s===1?51:320;
      g+=dot(lx+6,58,5,r?'gold':'pink','surface',1)+label(lx+21,64,r?'Moving point u':'Collision at u','ink',16);
      g+=label(lx,92,pt,r?'gold':'pink',20,'start',700);
      g+=label(lx,200,'Fourth point at ∞','muted',16);
      g+=line(32,294,528,294)+line(173,310,173,377)+line(342,310,342,377);
      g+=label(93,324,'|Discriminant|','muted',17,'middle');
      g+=label(93,359,fixed(disc,3),r?'ink':'pink',23,'middle',650);
      g+=label(257,324,'Full turns','muted',17,'middle')+label(257,359,r?turns:'No loop',r?'teal':'pink',23,'middle',650);
      g+=label(442,319,'Period transport','muted',17,'middle');
      if(r){
        g+=path('M406 329h-7v48h7M478 329h7v48h-7','violet',1.8);
        g+=seq(2,i=>seq(2,j=>label(423+j*38,348+i*23,String(mat[i][j]).replace('-','−'),'ink',19,'middle',600)));
      }else g+=label(442,359,'Singular fiber','pink',20,'middle',650);
      const w=s===1?'(1,0)':'(1,-1)';
      const str=s===1?raw`$a_D$`:raw`$a_D-a$`;
      const u=fmt(a,3)+(Math.abs(b)>1e-7?((b>0?'+':'-')+fmt(Math.abs(b),3)+'i'):'');
      const M=s===1?raw`\begin{pmatrix}1&0\\-2&1\end{pmatrix}`:raw`\begin{pmatrix}-1&2\\-2&3\end{pmatrix}`;
      const desc=r?`The moving point u = ${pt} circles ${tag} counterclockwise. ${turns} full turns. The period matrix has rows ${mat[0].join(', ')} and ${mat[1].join(', ')}. The cubic discriminant has modulus ${fixed(disc,3)}.`:`The moving branch point and ${tag} coincide. The discriminant vanishes. A collapsed path has no monodromy matrix in the singular fiber.`;
      const transport=turns===0?(rem?'No complete circuit yet. The identity matrix records zero full turns.':'At the starting point the matrix is the identity.'):rem?'The matrix records one full turn. The last '+rem+'° trace an open path.':turns===1?'One full turn has closed the loop. Compare the period matrix with the identity.':'After two turns the point is back at its start. The matrix now records both turns.';
      const cap=r?
        raw`At $u\approx ${u}$ the gold segment has length $${fmt(r)}$. The cubic discriminant has modulus $${fixed(disc,3)}$. ${transport}`:
        raw`The two branch points at $x=${s}$ have merged. The double root pinches a cycle of the elliptic curve. The loop has collapsed, so there is no transport around the singularity at this setting.`;
      const result=r?
        raw`One full counterclockwise circuit acts on the column $(a_D,a)^T$ by $M=${M}$. The ${state} charge row $(n_m,n_e)=${w}$ is fixed by right multiplication by $M$. Its central charge ${str} vanishes at the center.${theta===0?' Raise the angle to 360° to test the loop.':''}`:
        raw`The central charge ${str} of the ${state} vanishes. The abelian description that integrated out this particle is incomplete here. Choose a positive radius and increase the angle to 360° to recover monodromy.`;
      return {svg:svg(393,desc,g),caption:cap,result};
    },
    steps:[
      raw`The roots of the cubic in $x$ are $-1,1,u$. Their squared pairwise differences multiply to $\Delta=4(u-1)^2(u+1)^2$. Thus only $u=\pm1$ gives a finite collision. The fourth branch point of this odd-degree cover is at infinity.`,
      raw`Set $s=1$ and choose $0<r<1$. One positive loop leaves $a_D$ fixed and takes $a\mapsto a-2a_D$ in this basis. Near the monopole point the electric period contains a contribution $(i/\pi)a_D\log(u-1)$. A turn adds $2\pi i$ to the logarithm, producing the shift.`,
      raw`For either marked point write $M=I+N$ and check $N^2=0$. After $k$ complete turns, $M^k=I+kN$. The graph uses this analytic transport law. It does not numerically integrate the periods or track the stable BPS spectrum across walls.`
    ],
    quiz:{
      q:raw`Start with $s=1$ and $r>0$. Which electric period results after two counterclockwise turns in the displayed basis?`,
      choices:[raw`$a$`,raw`$a-2a_D$`,raw`$a-4a_D$`],answer:2,
      hint:'Each turn leaves the magnetic period fixed. Apply the electric shift twice.',
      why:raw`A single turn sends $a$ to $a-2a_D$. The second uses the same $a_D$ and subtracts another $2a_D$, even though the base point has returned to its original coordinates.`
    }
  },
  {
    id:'mirror-torus',
    title:'Count open strings on a torus',
    subtitle:'How can a crossing of two circles become a section of a line bundle?',
    type:'Exact graded dimensions',
    nodes:['hms','fukaya','a','bbrane'],
    refs:['topstrings31','topstrings32'],
    intro:raw`Identify opposite sides of the square to get a flat torus. Keep one A-brane at $y=1/4$. Give the other integer slope $d$ and relative shift $\delta$. Use the standard gradings and matching trivial local systems. On the mirror elliptic curve $E$, their relative line bundle $L$ has degree $d$. Predict the cohomology dimensions $h^i=\dim H^i(E,L)$ for $i=0,1$ before reversing the slope.`,
    formula:raw`y=\tfrac14+dx+\delta\pmod 1,\qquad h^0-h^1=d`,
    controls:[
      {key:'d',label:'Slope d',min:-6,max:6,step:1,value:3},
      {key:'shift',label:'Relative shift δ',min:0,max:1,step:0.01,value:0.34}
    ],
    render({d,shift}){
      const mod=x=>((x%1)+1)%1, y0=0.25, offset=shift+y0, n=Math.abs(d);
      const seam=Math.abs(shift-Math.round(shift))<1e-7, same=!n&&seam;
      const h0=same?1:Math.max(d,0), h1=same?1:Math.max(-d,0);
      const xs=Array.from({length:n},(_,i)=>mod((i-shift)/d)).sort((a,b)=>a-b);
      const X=x=>36+280*x,Y=y=>321-280*y;
      let g=rect(36,41,280,280,'bg',0.5);
      g+=seq(9,i=>line(X(i/8),41,X(i/8),321)+line(36,Y(i/8),316,Y(i/8)));
      g+=path('M36 41h280v280H36z','muted',1.3);
      g+=label(36,24,'Fundamental square','muted',16);
      g+=label(23,48,'1','muted',16,'end')+label(23,327,'0','muted',16,'end')+label(316,346,'1','muted',16,'middle');
      g+=label(176,347,'x','muted',18,'middle')+label(15,186,'y','muted',18,'middle');
      // Pair the four sides with single and double arrows lying outside the square.
      g+=path('M240 27l7 -4l-7 -4M240 340l7 -4l-7 -4','muted',1.5);
      g+=path('M22 114l4 -6l4 6M22 106l4 -6l4 6M322 114l4 -6l4 6M322 106l4 -6l4 6','muted',1.5);
      g+=line(X(0),Y(y0),X(1),Y(y0),'violet',same?5:3.4);
      if(!n){
        const y=mod(offset);
        g+=line(36,Y(y),316,Y(y),'teal',3.5,same?'8 8':'');
        if(Math.abs(y)<1e-8)g+=line(36,Y(1),316,Y(1),'teal',3.5,'5 4',0.8);
      }else {
        // Clip the lift y = dx + offset − k against 0 ≤ y ≤ 1, before taking the quotient.
        const lo=Math.floor(Math.min(offset,offset+d)),hi=Math.floor(Math.max(offset,offset+d));
        for(let l=lo;l<=hi;l++){
          const a=(l-offset)/d,b=(l+1-offset)/d,x1=Math.max(0,Math.min(a,b)),x2=Math.min(1,Math.max(a,b));
          if(x2-x1>1e-9)g+=line(X(x1),Y(offset+d*x1-l),X(x2),Y(offset+d*x2-l),'teal',3.2);
        }
        for(const xi of xs)g+=dot(X(xi),Y(y0),5.6,'gold','surface',1.8);
        if(seam)g+=dot(X(1),Y(y0),5.6,'surface','gold',2);
      }
      g+=line(343,18,343,353);
      // Orthographic projection of the embedded torus. Dot product with the camera direction
      // dims back-facing paths so a wrapped line can still be followed across the back.
      const ca=0.68,sa=Math.sqrt(1-ca*ca);
      function project(x,y){
        const a=twoPi*x+0.62,b=twoPi*y,rad=68+18*Math.cos(b);
        return [451+rad*Math.cos(a),100-ca*rad*Math.sin(a)-18*sa*Math.sin(b),ca*Math.sin(b)-sa*Math.cos(b)*Math.sin(a)>0];
      }
      function torusPath(fn,num,c,w,opacity,backs=true,dashed=''){
        let prev=fn(0),fd='',bd='',last=null;
        for(let i=1;i<=num;i++){
          const p=fn(i/num),front=p[2];
          const seg=(last===front?'':'M'+fmt(prev[0])+' '+fmt(prev[1]))+'L'+fmt(p[0])+' '+fmt(p[1]);
          if(front)fd+=seg;else bd+=seg;
          prev=p;last=front;
        }
        return (backs&&bd?path(bd,c,w*0.78,'3 4',opacity*0.35):'')+(fd?path(fd,c,w,dashed,opacity):'');
      }
      g+=label(451,24,'Identified edges','muted',16,'middle');
      g+=seq(18,j=>torusPath(t=>project(j/18,t),40,'muted',1,0.32,false));
      g+=seq(12,j=>torusPath(t=>project(t,j/12),80,'muted',1,0.34,false));
      g+=torusPath(t=>project(t,y0),140,'violet',same?4:2.5,1);
      g+=torusPath(t=>project(t,offset+t*d),Math.max(140,54*n),'teal',2.4,1,true,same?'6 6':'');
      for(const xi of xs){
        const [x,y]=project(xi,y0);
        g+=dot(x,y,4.6,'gold','surface',1.3);
      }
      g+=key(363,194,'violet','Fixed circle')+key(363,222,'teal','Slope '+String(d).replace('-','−'));
      g+=line(361,242,540,242)+label(363,268,'Mirror dimensions','muted',16);
      function row(y,k,count){
        return label(363,y,k,'ink',20,'start',600)+seq(6,i=>i<count?dot(408+18*i,y-6,5.9,'gold','gold',0.5):dot(408+18*i,y-6,5.9,'surface','line',1.6))+label(537,y,count,'ink',20,'end',650);
      }
      g+=row(304,'H⁰',h0)+row(339,'H¹',h1);
      const story=n?`${n} transverse ${n===1?'intersection':'intersections'}`:same?'Coincident circles':'Disjoint circles';
      const desc=`${story} on the torus. Fixed circle at y = 1/4. Second slope ${d}, relative shift ${shift}. The mirror bundle has ${h0} independent sections and first cohomology of dimension ${h1}.`;
      const crossing=n?raw`The gold ${n===1?'point solves':'points solve'} $dx+\delta\in\mathbb Z$ at $x\approx ${xs.map(x=>fmt(x,3)).join(',\\,')}$. ${seam?'The hollow marker repeats the left edge, so count that crossing once.':'The faint dashed parts of the wrapped circle pass behind the torus.'}`:same?
        raw`The two circles coincide, and a raw intersection count fails. With matching local systems, the answer is the cohomology of a circle, one class in each of degrees zero and one.`:
        raw`Parallel, separated circles have no intersections. Their relative degree-zero line bundle is nontrivial, so both cohomology groups vanish. Set the shift to zero to change this without changing the degree.`;
      const answer=raw`Here $(h^0,h^1)=(${h0},${h1})$, so the Euler characteristic is $${d}$. `;
      const insight=n?d>0?'The positive-degree bundle has no first cohomology. Reversing the slope moves the states into degree one.':'Serre duality on an elliptic curve turns sections of the dual bundle into degree-one states. Change the sign of the slope to swap the two counts.':
        'Riemann–Roch fixes the difference of dimensions. The two degree-zero cases show why the difference alone cannot specify either dimension.';
      return {svg:svg(364,desc,g),caption:crossing,result:answer+insight};
    },
    steps:[
      raw`Subtract the two line equations modulo one. For $d\ne0$, the solutions of $dx+\delta\in\mathbb Z$ are spaced by $1/|d|$ around the horizontal circle. Their oriented count is $\det((1,0),(1,d))=d$.`,
      raw`The two straight circles meet with the same relative tangent angle at every crossing. Their Floer generators have equal grading, so a differential of degree one vanishes. On the mirror, let $h^i=\dim H^i(E,L)$. Riemann–Roch and the trivial canonical bundle give $h^0-h^1=d$ and $h^1=\dim H^0(E,L^{-1})$.`,
      raw`A negative-degree line bundle has no nonzero holomorphic sections. At degree zero a nonzero section has no zeros and would trivialize the bundle. Thus the two counts are both one for the trivial bundle and both zero for any other degree-zero bundle.`
    ],
    quiz:{
      q:raw`At $d=0$, slide the shift from $0.3$ to $0$. With the chosen local systems, what happens to $(h^0,h^1)$?`,
      choices:['It changes from $(0,0)$ to $(1,1)$.','It stays at $(0,0)$.','It changes from $(0,0)$ to $(1,0)$.'],answer:0,
      hint:'The index stays zero. For a coincident pair look at the cohomology of a single circle.',
      why:raw`The relative line bundle becomes trivial at zero shift. Its constant section and the Serre-dual degree-one class appear together, preserving $h^0-h^1=0$.`
    }
  });
})();


;
;(function stringExperiments(){
  const raw=String.raw
  const num=(v,d=3)=>Number(v.toFixed(d)).toString()
  const minus=v=>String(v).replaceAll('-','−')
  const color=c=>`var(--${c})`
  const panel=(height,alt,content)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 ${height}" role="img" aria-label="${alt}"><title>${alt}</title><g font-family="inherit" font-variant-numeric="tabular-nums">${content}</g></svg>`
  const txt=(x,y,s,c='ink',size=17,w=500,a='middle')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" text-anchor="${a}" fill="${color(c)}">${s}</text>`
  const ln=(x,y,u,v,c='line',w=1,dash='',opacity=1)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${color(c)}" stroke-width="${w}" stroke-linecap="round" opacity="${opacity}" stroke-dasharray="${dash||'none'}"/>`
  const pt=(x,y,r,c,b='surface',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color(c)}" stroke="${color(b)}" stroke-width="${w}"/>`
  const rect=(x,y,w,h,c,r=3,opacity=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color(c)}" opacity="${opacity}"/>`
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)
  const choices=[
    [[1,0],[0,1]], [[2,1],[1,0]], [[1,1],[1,1]], [[1,1],[1,-1]], [[2,1],[-1,1]], [[1,0],[1,0]]
  ]
  const pair=v=>`(${v.join(', ')})`
  LABS.push({
    id:'pq-tension',title:'Can a type IIB string split?',
    subtitle:'Which pairs of strings cost exactly the same tension as their combined charge?',
    type:'BPS tension calculation',nodes:['iib','dbrane','ftheory'],refs:['strings1','strings6'],
    intro:raw`Take parallel strings in a constant background $\tau=C_0+i/g_s$, with axion $C_0$ and coupling $g_s$. An integer pair $(p,q)$ measures fundamental and D-string charge. In units of $1/(2\pi\alpha')$ the Einstein-frame tension is the length of $z=(p-q\tau)/\sqrt{\operatorname{Im}\tau}$. Choose a proposed split and compare the direct segment with the two-step path.`,
    formula:raw`\Delta T=|z_1|+|z_2|-|z_1+z_2|`,
    controls:[
      {key:'split',label:'Charge split',options:choices.map((v,i)=>[i,minus(v.map(pair).join(' + '))]),value:0},
      {key:'axion',label:'Axion C₀',min:-1,max:1,step:.05,value:.4},
      {key:'coupling',label:'String coupling',min:.25,max:2.5,step:.05,value:1.25}
    ],
    render({split,axion,coupling}){
      const [a,b]=choices[split], t=a.map((v,i)=>v+b[i])
      const z=([p,q])=>[(p-q*axion)*Math.sqrt(coupling),-q/Math.sqrt(coupling)]
      const A=z(a), B=z(b), C=z(t)
      const t1=Math.hypot(...A),t2=Math.hypot(...B),direct=Math.hypot(...C),total=t1+t2
      const gap=Math.max(0,total-direct), threshold=gap<1e-9
      const scale=114/Math.max(1.7,t1,t2,direct), O=[147,186]
      const loc=([x,y])=>[O[0]+scale*x,O[1]-scale*y]
      const P=loc(A), Q=loc(C)
      let s=txt(147,29,'Charge lattice','ink',18,650)+txt(421,29,'Tension','ink',18,650)
      s+=ln(294,12,294,340)+ln(21,186,273,186)+ln(147,60,147,312)
      for(let i=-15;i<=15;i++)for(let j=-10;j<=10;j++){
        const [x,y]=loc(z([i,j]))
        if(x>22&&x<272&&y>61&&y<311)s+=pt(num(x,2),num(y,2),2.1,'muted','muted',0)
      }
      s+=ln(...O,...Q,'violet',threshold?10:4)+ln(...O,...P,'teal',4)+ln(...P,...Q,'gold',4)
      s+=pt(...O,5,'ink')+pt(...P,6,'teal')+pt(...Q,7,'violet')
      s+=txt(147,339,'Re z →     Im z ↑','muted',16)
      const start=312,width=217
      const label=(y,v,c)=>txt(start,y,v,c,16,650,'start')
      const read=(y,v)=>txt(540,y,num(v),'ink',17,600,'end')
      s+=label(73,'Split paths','ink')+read(73,total)
      const cut=width*t1/total
      s+=rect(start,86,cut-1,15,'teal',2)+rect(start+cut+1,86,width-cut-1,15,'gold',2)
      s+=label(126,minus(pair(a)),'teal')+read(126,t1)+label(152,minus(pair(b)),'gold')+read(152,t2)
      s+=label(202,'Combined','ink')+read(202,direct)
      s+=rect(start,215,width,15,'line',2)+rect(start,215,width*direct/total,15,'violet',2)
      s+=label(254,minus(pair(t)),'violet')
      s+=ln(311,278,541,278)+label(311,'Gap ΔT','ink')+read(311,gap)
      s+=txt(280,383,threshold?'At threshold  ·  collinear charges':'Positive gap  ·  split costs energy',threshold?'teal':'violet',18,650)
      const result=threshold?
        raw`Both charge vectors point in the same direction. This split is marginal in tension. A vanishing gap does not imply that the total charge corresponds to a new elementary bound state.`:
        gcd(t[0],t[1])===1?
        raw`The total charge is primitive. The two summands cannot lie on the same positive ray, so every nontrivial integer split has a strictly positive gap at finite coupling.`:
        raw`This split costs energy even though the total charge is divisible by ${gcd(t[0],t[1])}. A different split into parallel charges can sit at threshold.`
      return {
        svg:panel(401,`Combined tension ${num(direct)} versus split tension ${num(total)}. The gap is ${num(gap)}.`,s),
        caption:raw`The teal and gold displacements add to the violet charge vector $${pair(t)}$. The tension gap is $\Delta T\simeq ${num(gap)}$ in the stated units.`,
        result
      }
    },
    steps:[
      raw`Add the charges first. Since $z(p,q)$ is real-linear, the resulting complex vector is the sum of the two selected displacements.`,
      raw`The triangle inequality makes the direct segment no longer than the broken path. Equality requires both displacements to point along the same ray.`,
      raw`Choose $(1,1)+(1,-1)$ and then $(1,0)+(1,0)$. Both give $(2,0)$, yet only the second split has zero gap. Change $g_s$ and check whether that distinction survives.`
    ],
    quiz:{q:'Can tuning the axion make two nonparallel charges exactly parallel at finite positive coupling?',choices:['Yes, at zero axion','No, the charge map stays invertible','Yes, whenever their sum is divisible by two'],answer:1,why:'The determinant of the real charge-to-vector map is −1. Nonparallel vectors remain nonparallel for every finite positive coupling.',hint:'Look at the determinant of the map from the two charge coordinates to the real and imaginary parts.'}
},
  {
    id:'brane-wilson',title:'Turn a Wilson line into distance',
    subtitle:'When does a stretched string become a massless gauge boson?',
    type:'Open-string spectrum',nodes:['dbrane','iia','iib','typeip'],refs:['strings7','strings21'],
    intro:raw`Take two parallel supersymmetric D-branes wrapping a circle of radius $R$. Let $e^{2\pi i\theta}$ be the relative Wilson-line phase. In the dual picture, the branes sit at angles $0$ and $2\pi\theta$ on a circle of radius $R'=1/R$. Set the string length to one, so the string tension is $1/(2\pi)$. Compare two ways of connecting the branes around the circle.`,
    formula:raw`m_n=\frac{|n+\theta|}{R}=\frac{L_n}{2\pi}`,
    controls:[
      {key:'theta',label:'Phase in turns',min:0,max:1,step:.025,value:.65},
      {key:'radius',label:'Original radius',min:.7,max:1.5,step:.05,value:1},
      {key:'mode',label:'String path',options:[[0,'Shortest'],[1,'Clockwise  ·  n = 0'],[2,'Counterclockwise  ·  n = −1']],value:0}
    ],
    render({theta,radius,mode}){
      const n=mode===0?(theta<=.5?0:-1):(mode===1?0:-1)
      const f=Math.abs(n+theta),m=f/radius,L=2*Math.PI*m
      const c=n===0?'violet':'teal'
      const x=t=>58+206*t,y=u=>268-190*u
      let s=txt(154,28,'Vector mass','ink',18,650)+txt(423,28,'Dual circle','ink',18,650)+ln(290,13,290,328)
      for(const t of [0,.5,1]){
        s+=ln(x(0),y(t),x(1),y(t))+ln(x(t),y(0),x(t),y(1))
        s+=txt(49,y(t)+5,num(t/radius,2),'muted',16,450,'end')+txt(x(t),295,t,'muted',16)
      }
      s+=ln(x(0),y(0),x(1),y(1),'violet',3.2)+ln(x(0),y(1),x(1),y(0),'teal',3.2)
      s+=ln(x(theta),y(0),x(theta),y(f),'ink',1.6,'4 5')+pt(x(theta),y(f),7,c)
      s+=txt(160,322,'Phase θ in turns','muted',16)
      const cx=421,cy=168,r=62/radius,phi=2*Math.PI*theta
      const xp=cx+r*Math.sin(phi), yp=cy-r*Math.cos(phi)
      const ring=(co,w)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color(co)}" stroke-width="${w}"/>`
      s+=ring('line',5)
      if(f>=1-1e-10)s+=ring(c,6)
      else if(f>1e-10)s+=`<path d="M${cx} ${cy-r} A${r} ${r} 0 ${f>.5?1:0} ${n===0?1:0} ${xp} ${yp}" fill="none" stroke="${color(c)}" stroke-width="6"/>`
      s+=pt(cx,cy-r,9,'ink')+pt(xp,yp,6,c)
      s+=txt(cx,cy-4,'R′','muted',16)+txt(cx,cy+17,num(1/radius,2),'ink',17,600)
      s+=txt(cx,295,'Length = '+num(L),'ink',17,600)+txt(cx,322,'Mass = '+num(m),c,17,650)
      s+=ln(36,360,67,360,'violet',4)+txt(78,366,'n = 0','violet',17,600,'start')
      s+=ln(166,360,197,360,'teal',4)+txt(208,366,'n = −1','teal',17,600,'start')
      s+=txt(421,366,f===0?'Zero length':f===1?'Full circle':theta===.5?'Equal paths':f>.5?'Longer path':'Shorter path',c,17,650)
      const minimum=Math.min(theta,1-theta)/radius
      return {
        svg:panel(393,`For phase ${num(theta)} the selected open string has length ${num(L)} and mass ${num(m)}.`,s),
        caption:raw`The selected mode $n=${n}$ gives mass $${num(m)}$. Of all integer images, the lightest vector has mass $${num(minimum)}$ in inverse string lengths.`,
        result:minimum===0?raw`Both endpoints coincide on the dual circle. The lightest off-diagonal vector is massless and the gauge group enhances to $U(2)$, even if a longer winding path is selected.`:theta===.5?raw`At opposite points, both arcs have length $\pi R'$. Their masses agree and remain positive. A level crossing alone does not restore the gauge symmetry.`:raw`The phases are distinct and the two diagonal vectors stay massless. Increase $R$ while holding $\theta$ fixed. The dual circle shrinks and the off-diagonal vector becomes lighter.`
      }
    },
    steps:[
      raw`The $12$ entry of an open-string matrix picks up the relative phase under transport around the circle. Its allowed momenta are $(n+\theta)/R$.`,
      raw`Cut the dual circle at the first brane and unfold the images of the second. Their signed distances are $2\pi R'(n+\theta)$. Take the absolute value to find the length $L_n$.`,
      raw`Multiply length by tension. As $\theta$ crosses $1/2$, the lighter image switches from $n=0$ to $n=-1$. At $\theta=1$ the latter is massless, as periodicity requires.`
    ],
    quiz:{q:'At half a turn the two displayed energies coincide. What happens to the off-diagonal vectors?',choices:['They both become massless','One is removed by the duality','They have equal positive masses'],answer:2,why:'The branes are antipodal. Both paths have a nonzero length equal to half the circumference.',hint:'Gauge enhancement needs a zero-length path.'}
},
  {
    id:'stu-orbits',title:'Same entropy, different orbit',
    subtitle:'Can two black holes have the same classical entropy but inequivalent integral charges?',
    type:'Exact orbit obstruction',nodes:['stu','u4','uorbit'],refs:['strings44','strings45','strings48'],
    intro:raw`Keep one electric and three magnetic charges $x=(q_0,p^1,p^2,p^3)$ in a primitive STU charge basis. All omitted entries of the 56-component lattice vector are zero. For positive charges the leading two-derivative entropy is $S_{\rm BH}=\pi\sqrt{I_4}$. Compare the quartic invariant and the greatest common divisor $d$ of the charges. Try to preserve one while changing the other.`,
    formula:raw`I_4=4q_0p^1p^2p^3,\qquad d=\gcd(q_0,p^1,p^2,p^3)`,
    controls:[
      {key:'preset',label:'Reference charges',options:[[0,'2, 2, 2, 2'],[1,'1, 2, 2, 4'],[2,'1, 2, 3, 6']],value:0},
      {key:'q0',label:'Electric q₀',min:1,max:8,step:1,value:1},
      {key:'p1',label:'Magnetic p¹',min:1,max:8,step:1,value:2},
      {key:'p2',label:'Magnetic p²',min:1,max:8,step:1,value:2},
      {key:'p3',label:'Magnetic p³',min:1,max:8,step:1,value:4}
    ],
    render({preset,q0,p1,p2,p3}){
      const a=[[2,2,2,2],[1,2,2,4],[1,2,3,6]][preset],b=[q0,p1,p2,p3]
      const I=x=>x.reduce((total,v)=>total*v,4),D=x=>x.reduce(gcd)
      const sameI=I(a)===I(b),sameD=D(a)===D(b),identical=a.every((v,i)=>b[i]===v)
      const match=sameI&&sameD
      let s=rect(62,13,15,15,'violet')+txt(87,27,'Reference','violet',17,650,'start')
      s+=rect(312,13,15,15,'teal')+txt(337,27,'Your charges','teal',17,650,'start')
      for(const j of [0,2,4,6,8]){
        const y=231-19*j
        s+=ln(46,y,531,y)+txt(33,y+5,j,'muted',16,500,'end')
      }
      for(let j=0;j<4;j++){
        const cx=111+119*j
        for(const [dx,v,c] of [[-20,a[j],'violet'],[20,b[j],'teal']]){
          const h=19*v
          s+=rect(cx+dx-15,231-h,30,h,c,3)+txt(cx+dx,223-h,v,c,16,650)
        }
        s+=txt(cx,256,['q₀','p¹','p²','p³'][j],'ink',19,600)
      }
      s+=ln(26,276,535,276)
      s+=txt(215,301,'Quartic I₄','muted',16)+txt(343,301,'Entropy / π','muted',16)+txt(479,301,'GCD','muted',16)
      for(const [v,c,y,label] of [[a,'violet',331,'Reference'],[b,'teal',362,'Your charges']]){
        s+=txt(28,y,label,c,16,650,'start')+txt(215,y,I(v),c,18,650)+txt(343,y,num(Math.sqrt(I(v))),c,18,650)+txt(479,y,D(v),c,18,650)
      }
      s+=ln(26,381,535,381)
      const verdict=identical?'Identical charges':!sameI?'Different quartic invariants':!sameD?'Same entropy, distinct integral orbits':'Both tests agree · orbit undecided'
      s+=txt(280,411,verdict,match?'ink':'violet',18,650)
      return {
        svg:panel(430,`${verdict}. Quartic values ${I(a)} and ${I(b)}, greatest common divisors ${D(a)} and ${D(b)}.`,s),
        caption:raw`The quartic invariants are $${I(a)}$ and $${I(b)}$, with greatest common divisors $${D(a)}$ and $${D(b)}$. ${sameI?'The classical entropy agrees.':'The classical entropy differs.'}`,
        result:identical?'These are the same lattice vector. Change the electric charge and compensate with one magnetic charge to test which other data survive.':!sameI?'The quartic invariant already separates these charges under the continuous symmetry. An integral transformation cannot connect them either.':!sameD?'An integer matrix and its integer inverse preserve the common divisor. Even though the classical area agrees, these two charge vectors cannot lie on the same integral U-duality orbit.':'Both invariants agree. These tests alone cannot certify orbit equivalence. An explicit allowed transformation or additional classification data would answer the question.'
      }
    },
    steps:[
      raw`Start with $(2,2,2,2)$ and $(1,2,2,4)$. Both products equal 16. Thus $I_4=64$ and both entropies equal $8\pi$ at the classical level.`,
      raw`The first vector is divisible by two and the second is primitive. If $d$ divides every component of $x$, it divides each component of $gx$ for any integral matrix $g$.`,
      raw`For a lattice automorphism the inverse is also integral. Applying the same argument to $g^{-1}$ proves that the greatest common divisor is preserved exactly. This gives an obstruction independent of the entropy.`
    ],
    quiz:{q:'If the quartic invariant and common divisor match, what follows from these two tests alone?',choices:['Neither test rules out a shared orbit','The charge entries must be identical','The full quantum spectra agree'],answer:0,why:'These invariants are necessary tests for equivalence. More arithmetic data may be needed.',hint:'An obstruction can rule out a transformation without constructing one.'}
})
})()

