/* wayang (batch 2, redrawn): the gunungan (pohon beringin) of the Kelantan shadow play, drawn crisply in inline SVG
   as a sheet of punched hide: a leaf with a flame edge, two bands of tatah holes (round punches, then lens cuts)
   inside its border, a field pierced in a lattice, and the tree, cloud scrolls and pavilion left solid with a cut
   outline. No figures. One drawing, two materials, set by CSS variables:
     shadow  the hide as a dark silhouette and every hole as light (what the audience sees on the screen);
     line    the same hide drawn on paper in one ink: the holes become dots, the cuts become hairlines.
   Three layouts, each in a light and a dark colourway:
     kelir   the screen itself: the gunungan's shadow cast in lamplight, the names under it;
     tatah   the gunungan drawn large as the card's frame, the names in an arched window at its heart;
     condong the gunungan leaning in from the right edge, as the dalang plants it before the play; wording flush left.
   Cover: tap "Buka Jemputan". On the screen the shadow swells and softens as the puppet is drawn back to the lamp;
   on paper the gunungan sweeps aside, as it does to open a play. */
let wyN=0;
const f1=v=>(+v).toFixed(1);
/* the leaf: half-width profile from the tip (t=0, y=6) to the foot (t=1, y=258) */
const wHW=t=>t<.6?92*Math.pow(Math.sin(t/.6*Math.PI/2),1.3):92-20*Math.pow((t-.6)/.4,1.5);
const wHY=t=>6+252*t;
const wOut=(()=>{const P=[],N=96;for(let i=0;i<=N;i++){const t=i/N;P.push([100+wHW(t),wHY(t)])}
  for(let i=1;i<8;i++)P.push([172-144*i/8,258]);for(let i=N;i>0;i--){const t=i/N;P.push([100-wHW(t),wHY(t)])}return P})();
// an inset copy of a closed outline, d units inward (mitred, clamped at the tip)
function wInset(P,d){const n=P.length,sn=[];
  for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;sn.push([-dy/l,dx/l])}
  // which way is in: test the first right-side segment
  const s=sn[3][0]<0?1:-1;
  return P.map((p,i)=>{const n1=sn[(i-1+n)%n],n2=sn[i];let nx=n1[0]+n2[0],ny=n1[1]+n2[1];const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;
    const m=Math.min(2.6,1/Math.max(.2,nx*n2[0]+ny*n2[1]));let x=p[0]+s*nx*d*m,y=p[1]+s*ny*d*m;
    if(p[0]>100.5&&x<100)x=100;if(p[0]<99.5&&x>100)x=100;return [x,y]})}
const wPath=P=>P.map((p,i)=>(i?'L':'M')+f1(p[0])+' '+f1(p[1])).join('')+'Z';
// points every s units along a closed outline, with the direction of travel
function wAlong(P,s,off=0){const out=[];let acc=-off;
  for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);
    while(acc+s<=l){acc+=s;const k=acc/l;out.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,Math.atan2(b[1]-a[1],b[0]-a[0])])}acc-=l}return out}
/* the flame edge: tongues of hide along both sides, leaning up toward the tip */
const wFlames=(()=>{const R=[];for(let i=0;i<=96;i++){const t=i/96;R.push([100+wHW(t),wHY(t)])}
  const pts=wAlong(R.concat([[172,258.1]]),7.2,-1.6).filter(p=>p[1]>13&&p[1]<253);let d='';
  for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],tx=bx-ax,ty=by-ay,l=Math.hypot(tx,ty),ux=tx/l,uy=ty/l,nx=uy,ny=-ux;
    const mx=(ax+bx)/2,my=(ay+by)/2,h=5.4+1.2*Math.sin(i*.9),px=mx+nx*h-ux*5,py=my+ny*h-uy*5;
    for(const sg of [1,-1]){const X=x=>f1(100+sg*(x-100));
      d+=`M${X(ax)} ${f1(ay)}C${X(ax+nx*3.4+ux*1.2)} ${f1(ay+ny*3.4+uy*1.2)} ${X(px+ux*1.6)} ${f1(py+uy*1.6)} ${X(px)} ${f1(py)}C${X(mx+nx*2.6)} ${f1(my+ny*2.6)} ${X(mx+nx*.6+ux*2.2)} ${f1(my+ny*.6+uy*2.2)} ${X(bx)} ${f1(by)}Z`}}
  return d})();
/* the tatah bands inside the border: round punches, then lens cuts, between hairlines */
const wIn={a:wInset(wOut,4.3),l1:wInset(wOut,7.6),b:wInset(wOut,11.2),l2:wInset(wOut,14.8),f:wInset(wOut,16.4)};
const wDots=wAlong(wIn.a,3.5).map(([x,y])=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="1"/>`).join('');
const wLens=wAlong(wIn.b,5.2).map(([x,y,a])=>`<path d="M0 -2.2Q.95 0 0 2.2Q-.95 0 0 -2.2Z" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a*180/Math.PI)})"/>`).join('');
/* a spiral branch: up and out, then curling in, s = side */
function wBranch(x0,y0,s,L,turn,n=22){let d=`M${x0} ${y0}`,x=x0,y=y0,a=-Math.PI/2+s*1.05;const st=L/15,pts=[];
  for(let i=0;i<n;i++){const k=i/n;a+=s*(.03+k*k*turn*1.7);const r=st*(1-k*.55);x+=Math.cos(a)*r;y+=Math.sin(a)*r;d+=`L${f1(x)} ${f1(y)}`;pts.push([x,y,a])}
  return {d,pts}}
const wLeaf=(x,y,deg)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(deg)})"><path class="wy-lf" d="M0 0Q3.3 -6 0 -12.5Q-3.3 -6 0 0Z"/><path class="wy-cl" d="M0 -1.5V-10"/></g>`;
function wTree(levels,top,bottom){let br='',lv='';
  for(const [y,L,tu] of levels)for(const s of [-1,1]){const b=wBranch(100,y,s,L,tu);br+=b.d;
    b.pts.forEach(([x,y2,a],i)=>{if(i%3!==1||i>17)return;lv+=wLeaf(x,y2,a*180/Math.PI+90+s*(i%2?-62:62))})}
  const trunk=`M100 ${bottom}C98.4 ${f1(bottom-(bottom-top)*.3)} 101.6 ${f1(bottom-(bottom-top)*.6)} 100 ${top}`;
  // cut-outline trick: a wide stroke in the cut colour under a narrower one in the hide colour
  return `<path class="wy-co" d="${trunk}" stroke-width="7.6"/><path class="wy-hs" d="${trunk}" stroke-width="5.8"/>
    <path class="wy-co" d="${br}" stroke-width="4.4"/><path class="wy-hs" d="${br}" stroke-width="2.8"/>${lv}
    <path class="wy-cl" d="${trunk}" stroke-width=".7" stroke-dasharray="2.4 2.2"/>
    <g transform="translate(100 ${top-2})"><path class="wy-lf" d="M0 0Q6 -8 0 -19Q-6 -8 0 0Z"/><path class="wy-cl" d="M0 -3V-15M-2.2 -6Q0 -9 2.2 -6"/></g>`}
// cloud scrolls (awan larat) either side of the trunk's foot
const wAwan=y=>{let d='';for(const s of [1,-1]){const X=v=>f1(100+s*v);
  d+=`M${X(6)} ${y}C${X(18)} ${y-1} ${X(30)} ${y-9} ${X(28)} ${y-19}C${X(26)} ${y-27} ${X(14)} ${y-27} ${X(13)} ${y-20}C${X(12)} ${y-14} ${X(20)} ${y-13} ${X(21)} ${y-18}`
    +`M${X(34)} ${y+5}C${X(46)} ${y+3} ${X(58)} ${y-6} ${X(55)} ${y-15}C${X(52)} ${y-22} ${X(42)} ${y-21} ${X(42)} ${y-15}C${X(42)} ${y-11} ${X(48)} ${y-10} ${X(49)} ${y-14}`}
  return `<path class="wy-co" d="${d}" stroke-width="4.2"/><path class="wy-hs" d="${d}" stroke-width="2.6"/>`};
// the pavilion (balai) at the foot of the tree: tiered roof and a latticed base, no doors or figures
const wBalai=`<path class="wy-sl" d="M48 222L64 208H136L152 222ZM64 208L78 197H122L136 208ZM78 197L92 187H108L122 197Z"/>
  <path class="wy-cl" d="M56 219H144M70 205.5H130M84 194.5H116" stroke-width=".7" stroke-dasharray="1.6 1.6"/>
  <path class="wy-sl" d="M58 222H142V246H58Z"/><path class="wy-cl" d="M66 228H134V240H66Z" stroke-width=".7"/>
  <path class="wy-cl" d="${Array.from({length:11},(_,i)=>`M${72+i*6} 228V240`).join('')}" stroke-width=".6"/>`;
const wFoot=`<path class="wy-sl" d="M40 258H160L148 267H52Z"/><path class="wy-cl" d="M50 261.8H150" stroke-width=".6" stroke-dasharray="1.4 1.4"/><path class="wy-sl" d="M93 267H107L104 276H96Z"/>`;
/* the window in the heart of the tatah layout: an ogee arch, edged with a band of punches */
const wCart='M38 248V160C38 136 86 134 100 112C114 134 162 136 162 160V248Z';
const wCartIn='M43.5 243V161C43.5 140 89 139 100 120.5C111 139 156.5 140 156.5 161V243Z';
/* one gunungan. cart = with the window (and a shorter tree above it), else the full tree over the pavilion */
function wKayon(cart){const id='wyk'+(++wyN);
  const tree=cart?wTree([[46,34,.46],[70,50,.42],[94,60,.38]],30,114):wTree([[64,40,.42],[96,62,.36],[130,76,.34],[164,72,.38]],34,226)+wAwan(234);
  // punches along the window: walk its edge
  let cd='';if(cart){const P=[];for(let i=0;i<=26;i++)P.push([41,246-84*i/26]);
      for(let i=1;i<=24;i++){const u=i/24;const x=41+(59)*u;const y=161-(20+5*Math.sin(u*Math.PI))*Math.pow(u,.9)-26*Math.pow(u,2.4);P.push([x,y])}
      const R=P.map(([x,y])=>[200-x,y]).reverse();const all=P.concat(R.slice(1));
      cd=wAlong(all.concat([[159,246]]),4,0).filter(p=>p[1]<243).map(([x,y])=>`<circle cx="${f1(x)}" cy="${f1(y)}" r=".8"/>`).join('')}
  return `<svg class="wy-kay" viewBox="-14 -14 228 302" aria-hidden="true"><defs>
    <pattern id="${id}p" width="5" height="4.4" patternUnits="userSpaceOnUse"><circle class="wy-ho" cx="1.25" cy="1.1" r=".72"/><circle class="wy-ho" cx="3.75" cy="3.3" r=".72"/></pattern>
    <clipPath id="${id}c"><path d="${wPath(wIn.f)}"/></clipPath></defs>
    <path class="wy-fl" d="${wFlames}"/>
    <path class="wy-hide" d="${wPath(wOut)}"/>
    <path class="wy-edge" d="${wPath(wOut)}"/>
    <g class="wy-ho">${wDots}</g><path class="wy-cl" d="${wPath(wIn.l1)}" stroke-width=".75"/>
    <g class="wy-ho">${wLens}</g><path class="wy-cl" d="${wPath(wIn.l2)}" stroke-width=".75"/>
    <rect x="0" y="0" width="200" height="${cart?250:252}" fill="url(#${id}p)" clip-path="url(#${id}c)"/>
    <g clip-path="url(#${id}c)">${tree}${cart?'':wBalai}</g>
    ${cart?`<path class="wy-win" d="${wCart}"/><path class="wy-cl" d="${wCartIn}" stroke-width=".75"/><g class="wy-ho">${cd}</g>`:''}
    <path class="wy-hide" d="M100 -4l5 8-5 9-5-9z"/><path class="wy-edge" d="M100 -4l5 8-5 9-5-9z"/>${wFoot}</svg>`}

const wLay=th=>th.c.lay||'kelir';
const wGlyph=K.uri(`<svg ${NS} viewBox="-14 -14 228 302"><path fill-rule="evenodd" d="${wPath(wOut)}${wFlames}M100 -4l5 8-5 9-5-9z${wPath(wIn.l2)}"/><path d="M97 250V40h6v210zM100 120l-38-30 4-5 34 27 34-27 4 5zM100 170l-50-36 4-5 46 33 46-33 4 5z"/><path d="M40 258H160V272H40Z"/></svg>`);
const wV=c=>`--wyg:${wGlyph};--scr:${c.scr||c.ground};--wln:${c.ln||c.gold};--wshd:${c.shd||'#000'};--whol:${c.hol||c.scr||c.ground};--wglow:${c.glow||'transparent'};--wnm:${c.nm};--wlab:${c.lab};--pbl:${c.dk?'multiply':'soft-light'}`;
const wDiv='<i class="wy-dv" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b></i>';
// the wording, in the order each layout reads it
// names shrink with their length, so each stays on one line in the width its layout gives it
const wCap={kelir:13.5,tatah:9.6,condong:11.5};
function wWords(o,L,lay,tagN,cls){const [n1,n2]=coverNames(o),r=cls?' reveal':'';
  const ln=Math.max(String(n1||'').length,String(n2||'').length+1.3),ns=Math.max(.6,Math.min(1,(wCap[lay]||12)/ln)).toFixed(3);
  const names=`<div class="wy-head${r}"><${tagN} class="wy-names" style="--ns:${ns}"><span>${esc(n1)}</span><span><i>&amp;</i> ${esc(n2)}</span></${tagN}></div>`,
    evp=`<p class="wy-ev${r}">${ev(o,L)}</p>`,dt=`<p class="wy-dt${r?' reveal d2':''}">${esc(fmtDate(o.date,o.lang))}</p>`;
  return lay==='kelir'?names+`<div class="wy-sub${r?' reveal d2':''}">${wDiv}<p class="wy-ev">${ev(o,L)}</p><p class="wy-dt">${esc(fmtDate(o.date,o.lang))}</p></div>`
    :evp+names+wDiv+dt}

FAMILY({key:'wayang',name:'Wayang Kulit',meaning:'Shadow-play puppet',
  blurb:'The gunungan of the shadow play, punched hide drawn in fine line: as a shadow on the screen, as the frame, or leaning in from the edge.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Cormorant Garamond', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const en=o.lang==='en',lay=wLay(th),tm=timeRange(o.start,o.end,o.lang),cart=lay==='tatah';
    const ven=o.venue?`<p class="wy-ven reveal d2">${esc(o.venue)}</p>`:'';
    return `<section class="page pg-wayang wy-${lay}${th.c.dk?' wy-dk':''}" style="${wV(th.c)}">
      <div class="wy-fold"><i class="wy-gr"></i>
        ${lay==='kelir'?`<div class="wy-cast reveal">${wKayon(false)}</div><div class="wy-txt">${wWords(o,L,lay,'h1',1)}${ven}</div>`
        :cart?`<div class="wy-frame reveal">${wKayon(true)}<div class="wy-cart">${wWords(o,L,lay,'h1',1)}</div></div>${ven}`
        :`<div class="wy-lean"><i class="wy-rod"></i>${wKayon(false)}</div><div class="wy-txt">${wWords(o,L,lay,'h1',1)}${ven}</div>`}
      </div>
      <div class="wy-more">
        ${o.bismillah?'<p class="wy-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        ${wDiv}${o.hijri?`<p class="wy-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="wy-tm">${tm}</p>`:''}
        <a class="wy-btn" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const en=o.lang==='en',lay=wLay(th);
    const foot=`<div class="wy-foot">${guest?`<p class="wy-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="wy-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>`;
    return `<div class="cover cv-wayang wy-${lay}${th.c.dk?' wy-dk':''}" style="${wV(th.c)}"><i class="wy-gr"></i>
      ${lay==='kelir'?`<div class="wy-cast">${wKayon(false)}</div><div class="wy-txt">${wWords(o,L,lay,'p')}</div>`
      :lay==='tatah'?`<div class="wy-frame">${wKayon(true)}<div class="wy-cart">${wWords(o,L,lay,'p')}</div></div>`
      :`<div class="wy-lean"><i class="wy-rod"></i>${wKayon(false)}</div><div class="wy-txt">${wWords(o,L,lay,'p')}</div>`}${foot}</div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+wV(th.c);el.classList.add('wy-'+wLay(th));const sc=$('.scroller',el),pg=$('.pg-wayang',el);
    const ph=$('.couple-ph.front',el),more=$('.wy-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the three layouts, dk = dark ground
  themes:[
    {k:'merah',n:'Merah',desc:'Maroon, the gunungan in gold line framing your names',c:{show:1,lay:'tatah',dk:1,ground:'#3a1116',scr:'#3a1116',sheet:'#fbf2e2',ink:'#33201a',accent:'#7d1f22',gold:'#c9a25a',pagefg:'#f5e6d0',ln:'#d4ad62',nm:'#f4dfb4',lab:'#dcb978'}},
    {k:'biru',n:'Biru',desc:'Indigo, the gunungan leaning in from the edge in gold',c:{show:1,lay:'condong',dk:1,ground:'#131b31',scr:'#131b31',sheet:'#f8f3e6',ink:'#1f2536',accent:'#253a6b',gold:'#c7a35c',pagefg:'#eceef3',ln:'#cfac62',nm:'#f0dfb4',lab:'#d6b874'}},
    {k:'hijau',n:'Hijau',desc:'Pale sage paper, the gunungan framing your names in green',c:{show:1,lay:'tatah',ground:'#eceee1',scr:'#eceee1',sheet:'#fbfcf5',ink:'#25302a',accent:'#2c5139',gold:'#8c7a44',pagefg:'#25302a',ln:'#2f5538',nm:'#22422c',lab:'#56684a'}},
    {k:'senja',n:'Senja',desc:'Dusk, the shadow on a screen lit rose and amber',c:{lay:'kelir',dk:1,ground:'#241019',scr:'#241019',sheet:'#faf0e6',ink:'#2c1820',accent:'#842c4a',gold:'#dca35c',pagefg:'#f5e2da',shd:'#13070c',hol:'#f3b874',glow:'#c9663e',nm:'#f7dcbc',lab:'#e6ad82'}},
    {k:'kunyit',n:'Kunyit',desc:'Turmeric paper, the gunungan leaning in, in umber ink',c:{show:1,lay:'condong',ground:'#f5e8c6',scr:'#f5e8c6',sheet:'#fffaea',ink:'#33230f',accent:'#7c4313',gold:'#a5772c',pagefg:'#33230f',ln:'#77461a',nm:'#5b3210',lab:'#88602a'}},
    {k:'gading',n:'Gading',desc:'The lit screen, the gunungan cast on it in shadow',c:{show:1,lay:'kelir',ground:'#eee1c3',scr:'#f3e6c9',sheet:'#fffaf0',ink:'#2c2016',accent:'#7a3b22',gold:'#a8803e',pagefg:'#2c2016',shd:'#2a1c13',glow:'#fff3d6',nm:'#2a1c13',lab:'#7a3b22'}},
    {k:'malam',n:'Malam',desc:'Night, one lamp shining through the punched hide',c:{show:1,lay:'kelir',dk:1,ground:'#0d0b0a',scr:'#0d0b0a',sheet:'#f6eedc',ink:'#1c1712',accent:'#4a3416',gold:'#d3a752',pagefg:'#ede1c6',shd:'#050404',hol:'#f2c46c',glow:'#b8691f',nm:'#f2deae',lab:'#d9b066'}},
    {k:'ungu',n:'Ungu',desc:'Plum, the gunungan in gold line framing your names',c:{lay:'tatah',dk:1,ground:'#24142f',scr:'#24142f',sheet:'#f7f0f4',ink:'#271a2e',accent:'#5b2d7a',gold:'#cfa65e',pagefg:'#f1e6f0',ln:'#d6b06a',nm:'#f2e0b8',lab:'#d8b67c'}},
  ]});
