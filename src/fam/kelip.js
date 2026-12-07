/* kelip (round 12, redrawn): kelip-kelip, the fireflies of the berembang trees on the Selangor river at Kuala Selangor.
   The card is the river at night (or at dusk on the light colourways), drawn flat: berembang trees as one silhouette
   with a hairline rim, their leaves in small ragged clusters on drooping limbs, the breathing roots spiking out of the mud,
   the water ruled with broken hairlines, and the reflection cut into ripples. The fireflies are small points of light,
   most of them in the trees, a few drifting; their reflections are short dashes. No glow, no blur.
   Three ways of laying out the card, each in light and dark:
     tebing  the far bank seen straight on from the boat: the tree line across the lower half, open sky above for the
             wording, the guest line and button on the water;
     pohon   one old berembang leaning in from the right bank, its crown across the head of the card; the wording set
             flush left under the crown;
     sungai  the river running away to the horizon between two banks of trees; the names in the sky, the date and
             the button on the water.
   Cover: tap "Buka Jemputan"; the wording fades, the river sinks a little and the cover fades (1.2 s).
   Ambient: the fireflies blink together, slowly, as they do on the river.
   Skin: night (or paper) cards with a sliver of the tree line along the foot, headings in Caslon italic under three points of light. */
needFont('Libre+Caslon+Display');
needFont('Libre+Caslon+Text:ital,wght@0,400;0,700;1,400');
let klpN=0;
const kr=v=>(+v).toFixed(1);
const kC=(x,y,r)=>`M${kr(x-r)} ${kr(y)}a${kr(r)} ${kr(r)} 0 1 0 ${kr(2*r)} 0a${kr(r)} ${kr(r)} 0 1 0 ${kr(-2*r)} 0`;
const kQ=(a,c,b,t)=>{const u=1-t;return [u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]]};

/* one berembang. x,base: foot of the trunk; h: to the top of the crown; w: crown width; dir: which way it leans.
   The crown is layered: each limb carries flat tiers of foliage, each tier a solid core with a lacy rim of small leaf
   clusters and a few strands hanging from its underside; the tips of the limbs droop.
   o.sk shifts the limbs to one side, o.flat keeps the crown low and wide, o.fork = height of the fork.
   Returns {d: filled silhouette (a union of circles and the trunk), s: hanging strands (stroked), flies}. */
const kLimb=(A,Q,B,w0,w1)=>{const L=[],R=[];for(let i=0;i<=14;i++){const t=i/14,p=kQ(A,Q,B,t),dx=2*(1-t)*(Q[0]-A[0])+2*t*(B[0]-Q[0]),dy=2*(1-t)*(Q[1]-A[1])+2*t*(B[1]-Q[1]),l=Math.hypot(dx,dy)||1,ww=(w0+(w1-w0)*t)/2;
  L.push(kr(p[0]-dy/l*ww)+' '+kr(p[1]+dx/l*ww));R.unshift(kr(p[0]+dy/l*ww)+' '+kr(p[1]-dx/l*ww))}return 'M'+L.join('L')+'L'+R.join('L')+'Z'};
function klpTree(seed,x,base,h,w,dir,o={}){
  const r=rng(seed),flies=[];let d='',lm='',s='',ht='';
  const ls=o.ls||Math.max(.42,Math.min(1.5,Math.sqrt(w/150)));
  const tx=x+dir*w*.1,ty=base-h*(o.fork||.45),tw=Math.max(.8,w*.024),mx=(x+tx)/2-dir*w*.06,my=(base+ty)/2;
  lm+=`M${kr(x-tw*1.9)} ${kr(base)}Q${kr(mx-tw)} ${kr(my)} ${kr(tx-tw*.6)} ${kr(ty)}L${kr(tx+tw*.6)} ${kr(ty)}Q${kr(mx+tw)} ${kr(my)} ${kr(x+tw*2.1)} ${kr(base)}Z`;
  const prim=[],n=Math.max(3,Math.min(8,3+Math.round(w/50))),st=w<50?.3:w<110?.2:.13;
  const ord=Array.from({length:n},(_,i)=>i).sort((p,q)=>Math.abs(p-(n-1)/2)-Math.abs(q-(n-1)/2)+((p*7+q*3)%3-1)*.6);
  for(let i=0;i<n;i++){
    const u=(ord[i]+.5)/n,side=u-.5+(o.sk||0)+(r()-.5)*.08,as=Math.abs(side),sd=Math.sign(side)||dir;
    const ex=tx+side*w*(1+r()*.18),ey=o.flat?base-h*(.76+(1-Math.min(1,as*1.3))*.24)+r()*h*.04:base-h*(.64+(1-Math.min(1,as*1.7))*.36*(.85+r()*.2));
    // the first three limbs leave the fork; the others branch off one of them part way out
    let A=[tx,ty],w0=tw*1.1;if(i>=3&&prim.length){const P=prim[Math.floor(r()*prim.length)],t0=.25+r()*.3;A=kQ(P[0],P[1],P[2],t0);w0=tw*(.75-t0)}
    const B=[ex,ey],Q=[A[0]+(ex-A[0])*.25,A[1]-(A[1]-ey)*1.02-h*.05];if(i<3)prim.push([A,Q,B]);
    lm+=kLimb(A,Q,B,w0,Math.max(ls*.5,tw*.18));
    for(let t=.36+r()*.06;t<=1.02;t+=st+r()*st*.5){
      const [px,py]=kQ(A,Q,B,Math.min(t,1)),a=w*(.055+r()*.045)*(.75+t*.4),b=a*(.3+r()*.12);
      const cx=px+sd*a*(.1+r()*.3),cy=py-ls*(1+r()*3);
      lm+=kLimb([px,py],[(px+cx)/2,py],[cx,cy],ls*1.1,ls*.6);
      // the tier: two to four clumps, each a solid core with a lacy rim, hatched along its underside
      const nc=w<50?1:2+Math.floor(r()*3);
      for(let c=0;c<nc;c++){const ccx=cx+(nc>1?(c/(nc-1)-.5)*a*1.2:0)+(r()-.5)*a*.2,ccy=cy+(r()-.5)*b*.9,ca=a*(nc>1?.38+r()*.22:.8),cb=b*(.75+r()*.4);
        d+=kC(ccx-ca*.3,ccy,cb*.82)+kC(ccx+ca*.3,ccy,cb*.82);
        const m=Math.max(5,Math.round(ca/(ls*1.4)*2.2));
        for(let j=0;j<m;j++){const g=r()*Math.PI*2,sn=Math.sin(g),k=.8+r()*.28;d+=kC(ccx+Math.cos(g)*ca*k,ccy+sn*cb*k*(sn<0?1.2:.9),ls*(.7+r()*1.1))}
        if(w>=50)for(let j=0;j<2;j++){const yy=ccy+cb*(.15+j*.35),xx=ca*(.7-j*.25);ht+=`M${kr(ccx-xx)} ${kr(yy)}Q${kr(ccx)} ${kr(yy+cb*.35)} ${kr(ccx+xx)} ${kr(yy)}`}}
      const hn=1+Math.floor(r()*3);
      for(let j=0;j<hn;j++){const sx=cx+(r()-.5)*a*1.5,sy=cy+b*.6,L=ls*(2+r()*6);s+=`M${kr(sx)} ${kr(sy)}l${kr((r()-.5)*ls)} ${kr(L)}`;d+=kC(sx,sy+L+ls*.5,ls*.75)}
      if(o.fly){const f=Math.round(a/ls*o.fly*.5);for(let j=0;j<f;j++){const g=r()*Math.PI*2;flies.push([cx+Math.cos(g)*a*(.4+r()*.8),cy+Math.sin(g)*b*(.4+r()*1.4),.5+r()*.7])}}}
    let px=ex,py=ey;for(let k=0;k<5;k++){px+=sd*ls*2.2;py+=ls*2.6;d+=kC(px,py,ls*(1.9-k*.25))}}
  return {g:`<path d="${d}"/><path d="${lm}"/>`,s,h:ht,flies}}
/* breathing roots: thin spikes out of the mud along the water line */
const klpRoots=(seed,x0,x1,y,hm)=>{const r=rng(seed);let s='';for(let x=x0;x<x1;x+=1.8+r()*3.4){const h=(2+r()*hm);s+=`M${kr(x)} ${kr(y)}l${kr((r()-.5)*1.6)} ${kr(-h)}`}return s};
/* the water: broken hairlines, more open further down */
const klpWater=(seed,y0,y1,x0=-10,x1=410)=>{const r=rng(seed);let s='',y=y0+3;while(y<y1){let x=x0+r()*30;while(x<x1){const L=8+r()*70*(1+(y-y0)/(y1-y0));s+=`M${kr(x)} ${kr(y)}h${kr(L)}`;x+=L+6+r()*30}y+=2.8+(y-y0)/(y1-y0)*8+r()*2}return s};
/* ripples for the reflection mask: rows of white bars with breaks */
const klpRipple=(seed,y0,y1)=>{const r=rng(seed);let s='',y=y0;while(y<y1){const hh=1+r()*1.6+(y-y0)*.012;let x=-12;while(x<412){const L=14+r()*80;s+=`M${kr(x)} ${kr(y)}h${kr(L)}v${kr(hh)}h${kr(-L)}z`;x+=L+2+r()*12}y+=hh+.9+r()*1.2+(y-y0)*.01}return s};
/* fireflies: a point and a faint ring; split in two groups that blink a little apart */
const klpFlies=fl=>{let a='',b='';fl.forEach(([x,y,R],i)=>{const p=`<circle cx="${kr(x)}" cy="${kr(y)}" r="${kr(R)}"/><circle class="h" cx="${kr(x)}" cy="${kr(y)}" r="${kr(R*2.6)}"/>`;i%3?a+=p:b+=p});
  return `<g class="klp-fl a">${a}</g><g class="klp-fl b">${b}</g>`};
const klpDash=fl=>fl.map(([x,y,R])=>`M${kr(x-R*2.2)} ${kr(y)}h${kr(R*4.4)}`).join('');
const klpFree=(seed,n,x0,x1,y0,y1)=>{const r=rng(seed);return Array.from({length:n},()=>[x0+r()*(x1-x0),y0+r()*(y1-y0),.5+r()*.6])};
/* a silhouette drawn once in defs and used three times: the rim (a hairline, drawn under), the fill, the reflection */
const klpMir=(y,k)=>`matrix(1 0 0 ${-k} 0 ${kr(y*(1+k))})`;

/* the three scenes; built once per layout (colours come from the CSS vars), ids made unique per render */
const klpCache={};
function klpScene(lay){if(klpCache[lay])return klpCache[lay].replace(/@/g,'klp'+(++klpN));
  let out='';const head=(W,y0,extra='')=>`<svg class="klp-scene" viewBox="0 0 400 ${W}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><mask id="@m"><path fill="#fff" d="${klpRipple(7+W,y0,W)}"/></mask>${extra}</defs>
    <rect y="${y0}" width="400" height="${W-y0}" class="wat"/><path class="wl" d="${klpWater(8+W,y0,W)}"/>`;
  if(lay==='pohon'){const W=760,wl=712;
    const t=klpTree(71,384,wl,690,470,-1,{sk:-.24,flat:1,fork:.36,fly:.5}),fr={g:'',flies:[]};let fb='';{const rr=rng(77);for(let x=-6;x<240;x+=7+rr()*10){fb+=klpTree(700+Math.round(x),x,wl,6+rr()*9,10+rr()*10,1,{}).g}}fr.g=fb;
    const fl=[...t.flies.filter(p=>p[1]<300),...klpFree(73,18,30,290,250,320),...fr.flies];
    out=head(W,wl,`<g id="@t">${t.g}</g><g id="@f">${fr.g}</g>`)+`
      <g mask="url(#@m)" class="ref"><use href="#@t" transform="${klpMir(wl,.3)}"/><use href="#@f" transform="${klpMir(wl,.6)}"/></g>
      <use href="#@f" class="far"/><use href="#@t" class="rim"/><use href="#@t" class="sil"/><path class="hat" d="${t.h}"/><path class="str" d="${t.s}"/>
      <path class="root" d="${klpRoots(76,250,410,wl,9)}"/>
      ${klpFlies(fl)}<path class="dash" d="${klpDash(fl.filter(p=>p[0]>40&&p[0]<330).slice(0,7).map(([x,y,R])=>[x,wl+(wl-y)*.05+6,R]))}"/></svg>`}
  else if(lay==='sungai'){const W=760,hz=318;let far='',defs='',uses='',refs='',str='',hat='',roots='',fl=[],q=0;
    {const rr=rng(201);for(let x=126;x<278;x+=5+rr()*11){const T=klpTree(200+Math.round(x),x,hz,7+rr()*12,11+rr()*12,rr()<.5?1:-1,{fly:.35});far+=T.g;fl.push(...T.flies.map(p=>[p[0],p[1],.4]))}}
    const bank=(sd,seed,x0,x1,y1)=>{const N=7;for(let k=0;k<N;k++){const t=k/(N-1),e=t*t,bx=x0+(x1-x0)*(t*.55+e*.45),by=hz+2+(y1-hz)*e,sc=.14+t*.95;
      const T=klpTree(seed+k,bx,by,160*sc,185*sc,sd,{fly:.5,sk:sd*.12,fork:.34});defs+=`<g id="@b${q}">${T.g}</g>`;uses+=`<use href="#@b${q}"/>`;refs+=`<use href="#@b${q}" transform="${klpMir(by,.72)}"/>`;q++;
      str+=T.s;hat+=T.h;fl.push(...T.flies);roots+=klpRoots(seed+k,bx-30*sc,bx+30*sc,by,7*sc+1)}};
    bank(-1,300,150,-30,500);bank(1,400,252,436,528);
    fl=fl.concat(klpFree(310,24,100,300,hz-120,hz-14));
    out=head(W,hz,`${defs}<g id="@B">${uses}</g><g id="@F">${far}</g>`)+`
      <g mask="url(#@m)" class="ref">${refs}<use href="#@F" transform="${klpMir(hz,1)}"/></g>
      <use href="#@F" class="far"/><use href="#@B" class="rim"/><use href="#@B" class="sil"/><path class="hat" d="${hat}"/><path class="str" d="${str}"/><path class="root" d="${roots}"/>
      ${klpFlies(fl)}<path class="dash" d="${klpDash(fl.filter(p=>p[1]>hz-150&&p[1]<hz+260).map(([x,y,R])=>[x,hz+(hz-y)*.5+6,R]))}"/></svg>`}
  else {const W=420,wl=262;let far='',sil='',str='',hat='',fl=[];
    {const rr=rng(501);for(let x=100;x<306;x+=8+rr()*12){const T=klpTree(500+Math.round(x),x,wl,22+rr()*28,26+rr()*20,x<200?-1:1,{fly:.35});far+=T.g;fl.push(...T.flies.map(p=>[p[0],p[1],.42]))}}
    [[-14,212,170,1,.1],[56,160,124,1,.05],[116,104,84,-1,0],[288,112,88,1,0],[344,170,128,-1,-.05],[414,206,166,-1,-.1]]
      .forEach(([x,h,w,dd,sk],i)=>{const T=klpTree(600+i,x,wl,h,w,dd,{fly:.5,sk});sil+=T.g;str+=T.s;hat+=T.h;fl.push(...T.flies)});
    fl=fl.concat(klpFree(610,10,150,260,140,215));
    out=head(W,wl,`<g id="@t">${sil}</g><g id="@f">${far}</g>`)+`
      <g mask="url(#@m)" class="ref"><use href="#@f" transform="${klpMir(wl,.8)}"/><use href="#@t" transform="${klpMir(wl,.8)}"/></g>
      <use href="#@f" class="far"/><use href="#@t" class="rim"/><use href="#@t" class="sil"/><path class="hat" d="${hat}"/><path class="str" d="${str}"/>
      <path class="root" d="${klpRoots(613,-10,150,wl,10)+klpRoots(614,262,410,wl,10)}"/>
      ${klpFlies(fl)}<path class="dash" d="${klpDash(fl.filter(p=>p[1]>120).map(([x,y,R])=>[x,wl+(wl-y)*.8,R]))}"/></svg>`}
  klpCache[lay]=out;return out.replace(/@/g,'klp'+(++klpN))}

/* a sliver of the tree line for the foot of each section card (a mask) */
const klpStrip=(()=>{let d='';for(let i=0;i<14;i++){const T=klpTree(900+i,i*31+(i%3)*5,40,22+((i*17)%14),30+((i*11)%16),i%2?1:-1);d+=T.g}
  return K.uri(`<svg ${NS} viewBox="0 0 420 40" preserveAspectRatio="none">${d}<rect y="39" width="420" height="1"/></svg>`)})();
/* three points of light over each heading */
const klpDots=K.uri(`<svg ${NS} viewBox="0 0 40 12"><circle cx="8" cy="8" r="1.4"/><circle cx="20" cy="3.5" r="1.8"/><circle cx="32" cy="7" r="1.2"/><g opacity=".25"><circle cx="8" cy="8" r="3.4"/><circle cx="20" cy="3.5" r="4.2"/><circle cx="32" cy="7" r="3"/></g></svg>`);

const klpLay=th=>th.c.lay||'tebing';
const klpDark=c=>parseInt(c.ground.slice(1,3),16)<128;
const klpV=c=>`--klsky:${c.sky};--klwat:${c.wat};--klsil:${c.sil};--klln:${c.ln};--klfly:${c.fly};--klnm:${c.nm};--kllab:${c.lab};--klfar:color-mix(in srgb,${c.sil} ${klpDark(c)?55:60}%,${c.sky});--klstrip:${klpStrip};--kldots:${klpDots};--klrimw:${klpDark(c)?.9:1.1}`;
const klpWhen=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';
  return `<p class="klp-when"><i>${esc(DAYS[o.lang][d.getDay()])}</i><span>${d.getDate()} ${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}</span></p>`};
const klpNames=(o,tagN,cls='')=>{const [n1,n2]=coverNames(o),lg=Math.max(n1.length,n2.length)>9?' klp-long':'';return `<${tagN} class="klp-names${cls}${lg}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tagN}>`};

FAMILY({key:'kelip',name:'Kelip-kelip',meaning:'Fireflies',
  blurb:'Fireflies in the berembang trees over the river at Kuala Selangor, drawn in fine line.',
  fonts:{d:"'Libre Caslon Text', serif",s:"'Libre Caslon Display', serif",b:"'Libre Caslon Text', serif"},ms:1300,
  page(o,th,L){const en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=klpLay(th),ven=o.venue?`<p class="klp-ven">${esc(o.venue)}</p>`:'';
    const low=lay==='sungai';
    return `<section class="page pg-kelip klp-${lay}" style="${klpV(th.c)}">
      <div class="klp-fold">${klpScene(lay)}
        <div class="klp-txt"><p class="klp-k kicker reveal">${ev(o,L)}</p>${klpNames(o,'h1',' reveal d1')}
          ${low?'':`<div class="reveal d2">${klpWhen(o)}${ven}</div>`}</div>
        ${low?`<div class="klp-low reveal d2">${klpWhen(o)}${ven}</div>`:''}
      </div>
      <div class="klp-more">
        ${o.bismillah?'<p class="klp-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="klp-dots"></i>
        ${o.hijri?`<p class="klp-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="klp-tm">${tm}</p>`:''}
        <a class="klp-btn" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const en=o.lang==='en',lay=klpLay(th),low=lay==='sungai';
    return `<div class="cover cv-kelip klp-${lay}" style="${klpV(th.c)}">${klpScene(lay)}
      <div class="klp-txt"><p class="klp-k">${ev(o,L)}</p>${klpNames(o,'p')}${low?'':klpWhen(o)}</div>
      <div class="klp-foot">${low?klpWhen(o):''}${guest?`<p class="klp-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="klp-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+klpV(th.c);const sc=$('.scroller',el),pg=$('.pg-kelip',el);
    const ph=$('.couple-ph.front',el),more=$('.klp-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the three scenes
  themes:[
    {k:'hijau',n:'Hijau Senja',desc:'Pale green dusk, the far bank of berembang trees',c:{show:1,lay:'tebing',ground:'#eef0e4',sheet:'#fbfbf5',ink:'#2f3a2b',accent:'#35503a',gold:'#a8894c',pagefg:'#2f3a2b',
      sky:'#dfe4d2',wat:'#e6eadb',sil:'#c6cfb6',ln:'#495a42',fly:'#a9801f',nm:'#273a28',lab:'#56654c'}},
    {k:'ungu',n:'Ungu Senja',desc:'Lavender dusk, the river running away between the trees',c:{show:1,lay:'sungai',ground:'#f1ecf0',sheet:'#fcf9fb',ink:'#3a2f3f',accent:'#553a5b',gold:'#ad8b69',pagefg:'#3a2f3f',
      sky:'#e4dae5',wat:'#ebe4ea',sil:'#d1c3d3',ln:'#594460',fly:'#a7802e',nm:'#3f2a46',lab:'#66546c'}},
    {k:'biru',n:'Biru Subuh',desc:'Powder blue, one old berembang over the names',c:{show:1,lay:'pohon',ground:'#edf1f3',sheet:'#fafcfc',ink:'#283746',accent:'#2c4b68',gold:'#a38b60',pagefg:'#283746',
      sky:'#dde5ec',wat:'#e4eaee',sil:'#c3d0da',ln:'#35506a',fly:'#a8822e',nm:'#1f3a55',lab:'#506578'}},
    {k:'zaitun',n:'Zaitun Senja',desc:'Champagne dusk, the far bank in olive',c:{lay:'tebing',ground:'#f3eee0',sheet:'#fcf9f0',ink:'#3a3723',accent:'#545024',gold:'#a6873c',pagefg:'#3a3723',
      sky:'#e8e0ca',wat:'#ede7d6',sil:'#d2caa8',ln:'#5a5326',fly:'#a27b1e',nm:'#3f3a15',lab:'#68623d'}},
    {k:'teal',n:'Teal Malam',desc:'Teal night, the river running away between the trees',c:{show:1,lay:'sungai',ground:'#0f2427',sheet:'#13292c',ink:'#e4ece7',accent:'#ead6a0',gold:'#cdae66',pagefg:'#e4ece7',
      sky:'#081619',wat:'#0b1c1f',sil:'#040d0f',ln:'#4a6a68',fly:'#f3e6a8',nm:'#f2ecd8',lab:'#b4c7bf'}},
    {k:'nila',n:'Nila Malam',desc:'Indigo night, the far bank lit with fireflies',c:{show:1,lay:'tebing',ground:'#161c3b',sheet:'#181e3e',ink:'#e8e6f2',accent:'#e8d5a2',gold:'#cdb274',pagefg:'#e8e6f2',
      sky:'#0b0f27',wat:'#10152f',sil:'#060819',ln:'#434c7c',fly:'#f4e7ad',nm:'#f1ecdd',lab:'#b9bbd8'}},
    {k:'dakwat',n:'Dakwat',desc:'Ink-black night, one old berembang full of fireflies',c:{show:1,lay:'pohon',ground:'#141416',sheet:'#1a1a1d',ink:'#ece7dc',accent:'#e9d19c',gold:'#d2ae62',pagefg:'#ece7dc',
      sky:'#0c0c0e',wat:'#111113',sil:'#040405',ln:'#47474b',fly:'#f2dc98',nm:'#f0e9d8',lab:'#c3baa6'}},
    {k:'arang',n:'Arang',desc:'Charcoal night, the river between the trees',c:{lay:'sungai',ground:'#1d1e1d',sheet:'#232423',ink:'#edeae2',accent:'#e9d29e',gold:'#c9aa6a',pagefg:'#edeae2',
      sky:'#121312',wat:'#171817',sil:'#080908',ln:'#4c4e4a',fly:'#eedba2',nm:'#f0ece3',lab:'#c6c1b2'}},
  ]});
