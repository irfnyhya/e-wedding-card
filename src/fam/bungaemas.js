/* bungaemas (round 13, redrawn): Bunga Emas, the tiered tree of beaten gold and silver leaves that Malay states sent
   to the royal court. The tree is not a picture on the card; it is the card:
     tingkat   one tree is the spine of the card: its crown at the head, its tiers of gold leaf set between the lines of
               wording as the rules, and its footed vessel at the foot. The wording sits where the stem would be.
     pasangan  the tribute pair, bunga emas and bunga perak: a slender gold tree and a slender silver tree stand the
               full height of the card on either side, and the wording stands between them.
   Every leaf is drawn in fine line (an outline, a midrib, a faint body) and cut out of foil: a gold or silver gradient
   with assets/foil.jpg laid over it. Light and dark colourways for each layout.
   Type: the names in Pinyon Script, the rest in Cormorant Garamond, the event title in italic (no spaced caps).
   Opening: the foil catches a band of light from top to bottom, then the cover fades (1.3 s).
   Skin: plain sheet cards with a fine metal rule; each heading in italic under one tier of gold leaves. */
needFont('Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600');
const bF=n=>(+n).toFixed(1);
/* a leaf from (x,y) pointing at angle a, length L, half-width W: outline, faint body, midrib */
const bgeLeaf=(x,y,a,L,W)=>{const c=Math.cos(a),s=Math.sin(a),px=-s,py=c,tx=x+c*L,ty=y+s*L,mx=x+c*L*.45,my=y+s*L*.45;
  return {d:`M${bF(x)} ${bF(y)}Q${bF(mx+px*W*1.6)} ${bF(my+py*W*1.6)} ${bF(tx)} ${bF(ty)}Q${bF(mx-px*W*1.6)} ${bF(my-py*W*1.6)} ${bF(x)} ${bF(y)}Z`,
    r:`M${bF(x)} ${bF(y)}L${bF(x+c*L*.8)} ${bF(y+s*L*.8)}`}};
/* a small six-petalled flower */
const bgeFlower=(x,y,r)=>{let p='';for(let i=0;i<6;i++){const a=i/6*Math.PI*2-Math.PI/2,cx=x+Math.cos(a)*r*.55,cy=y+Math.sin(a)*r*.55;
  p+=`<ellipse cx="${bF(cx)}" cy="${bF(cy)}" rx="${bF(r*.48)}" ry="${bF(r*.26)}" transform="rotate(${bF(a*180/Math.PI)} ${bF(cx)} ${bF(cy)})"/>`}
  return {p,c:`<circle cx="${bF(x)}" cy="${bF(y)}" r="${bF(r*.24)}"/>`}};
/* one tier at (cx,y): a wire drooping out to each side with leaves along it and a flower at its tip, a shorter wire
   rising inside it, two leaves hanging on threads, and the collar on the stem. w half-width, dr droop, L leaf length.
   Returns the parts so the caller can draw all the bodies, then all the lines. */
const bgeTierParts=(cx,y,w,dr,L,sw=1,low=1)=>{let wires='',leaves='',ribs='',fl='',flc='',th='';
  const bez=(p0,p1,p2,t)=>[(1-t)*(1-t)*p0[0]+2*(1-t)*t*p1[0]+t*t*p2[0],(1-t)*(1-t)*p0[1]+2*(1-t)*t*p1[1]+t*t*p2[1]];
  const tan=(p0,p1,p2,t)=>Math.atan2(2*(1-t)*(p1[1]-p0[1])+2*t*(p2[1]-p1[1]),2*(1-t)*(p1[0]-p0[0])+2*t*(p2[0]-p1[0]));
  for(const d of[-1,1]){
    // the main wire
    const A=[cx,y],B=[cx+d*w*.52,y-dr*.4],C=[cx+d*w,y+dr];wires+=`M${bF(A[0])} ${bF(A[1])}Q${bF(B[0])} ${bF(B[1])} ${bF(C[0])} ${bF(C[1])}`;
    const n=Math.max(3,Math.round(w/(L*.46)));
    for(let i=1;i<=n;i++){const t=.1+.84*i/(n+.4),[x,yy]=bez(A,B,C,t),th0=tan(A,B,C,t),s=(i%2?1:-1)*d,len=L*(1.05-.38*t);
      const lf=bgeLeaf(x,yy,th0+s*.78,len,len*.25);leaves+=lf.d;ribs+=lf.r}
    const f=bgeFlower(C[0],C[1],L*.5);fl+=f.p;flc+=f.c;
    // the inner wire, rising, with smaller leaves and a bud
    const A2=[cx,y-L*.15],B2=[cx+d*w*.26,y-dr*1.25],C2=[cx+d*w*.6,y-dr*.55];wires+=`M${bF(A2[0])} ${bF(A2[1])}Q${bF(B2[0])} ${bF(B2[1])} ${bF(C2[0])} ${bF(C2[1])}`;
    const n2=Math.max(2,Math.round(w*.6/(L*.55)));
    for(let i=1;i<=n2;i++){const t=.18+.8*i/(n2+.3),[x,yy]=bez(A2,B2,C2,t),th0=tan(A2,B2,C2,t),s=(i%2?-1:1)*d,len=L*.72*(1.05-.3*t);
      const lf=bgeLeaf(x,yy,th0+s*.85,len,len*.2);leaves+=lf.d;ribs+=lf.r}
    {const tip=bgeLeaf(C2[0],C2[1],tan(A2,B2,C2,1)-d*.35,L*.62,L*.15);leaves+=tip.d;ribs+=tip.r}
    // a lower wire, drooping further, under the main one
    if(low){const A3=[cx,y+L*.2],B3=[cx+d*w*.3,y+dr*.5],C3=[cx+d*w*.76,y+dr*1.8];wires+=`M${bF(A3[0])} ${bF(A3[1])}Q${bF(B3[0])} ${bF(B3[1])} ${bF(C3[0])} ${bF(C3[1])}`;
      const n3=Math.max(2,Math.round(w*.7/(L*.55)));
      for(let i=1;i<=n3;i++){const t=.22+.74*i/(n3+.3),[x,yy]=bez(A3,B3,C3,t),th0=tan(A3,B3,C3,t),s=(i%2?1:-1)*d,len=L*.8*(1.05-.3*t);
        const lf=bgeLeaf(x,yy,th0+s*.8,len,len*.2);leaves+=lf.d;ribs+=lf.r}
      const f3=bgeFlower(C3[0],C3[1],L*.38);fl+=f3.p;flc+=f3.c}
    // two leaves hanging on threads from the main wire
    [.5,.82].forEach((t,j)=>{const [x,yy]=bez(A,B,C,t),hl=L*(j?.7:.95)*.55;th+=`M${bF(x)} ${bF(yy)}V${bF(yy+hl)}`;
      const lf=bgeLeaf(x,yy+hl,Math.PI/2,L*(j?.6:.75),L*.13);leaves+=lf.d;ribs+=lf.r})}
  const col=`<ellipse cx="${bF(cx)}" cy="${bF(y)}" rx="${bF(L*.42)}" ry="${bF(L*.15)}"/>`;
  return {wires,leaves,ribs,fl,flc,th,col,sw}};
/* draw tier parts as a mask: faint bodies, then fine lines */
const bgeInk=parts=>{const P=[].concat(parts),j=k=>P.map(p=>p[k]).join(''),sw=P[0]?P[0].sw:1;
  return `<g fill="#000" fill-opacity=".26"><path d="${j('leaves')}"/>${j('fl')}${j('col')}</g>
  <g fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">
    <path d="${j('wires')}" stroke-width="${bF(sw*.9)}"/><path d="${j('th')}" stroke-width="${bF(sw*.5)}"/>
    <path d="${j('leaves')}" stroke-width="${bF(sw*.75)}"/><path d="${j('ribs')}" stroke-width="${bF(sw*.45)}"/></g>
  <g fill="none" stroke="#000" stroke-width="${bF(sw*.6)}">${j('fl')}${j('col')}</g><g fill="#000">${j('flc')}</g>`};
/* the stem: a gilt rod, two hairlines with beads */
const bgeStem=(cx,y0,y1,sw=1)=>`<path d="M${bF(cx-1.1*sw)} ${bF(y0)}V${bF(y1)}M${bF(cx+1.1*sw)} ${bF(y0)}V${bF(y1)}" fill="none" stroke="#000" stroke-width="${bF(sw*.7)}"/>`;
/* the finial: a closed lotus bud on a beaded collar */
const bgeBud=(cx,y,s)=>`<g fill="none" stroke="#000" stroke-width="${bF(.8*Math.min(1,s+.2))}" stroke-linejoin="round">
  <path d="M${bF(cx)} ${bF(y)}C${bF(cx+7*s)} ${bF(y+8*s)} ${bF(cx+9*s)} ${bF(y+18*s)} ${bF(cx)} ${bF(y+26*s)}C${bF(cx-9*s)} ${bF(y+18*s)} ${bF(cx-7*s)} ${bF(y+8*s)} ${bF(cx)} ${bF(y)}Z" fill="#000" fill-opacity=".26"/>
  <path d="M${bF(cx)} ${bF(y+26*s)}C${bF(cx-12*s)} ${bF(y+22*s)} ${bF(cx-14*s)} ${bF(y+12*s)} ${bF(cx-10*s)} ${bF(y+7*s)}C${bF(cx-9*s)} ${bF(y+16*s)} ${bF(cx-5*s)} ${bF(y+22*s)} ${bF(cx)} ${bF(y+26*s)}Z
    M${bF(cx)} ${bF(y+26*s)}C${bF(cx+12*s)} ${bF(y+22*s)} ${bF(cx+14*s)} ${bF(y+12*s)} ${bF(cx+10*s)} ${bF(y+7*s)}C${bF(cx+9*s)} ${bF(y+16*s)} ${bF(cx+5*s)} ${bF(y+22*s)} ${bF(cx)} ${bF(y+26*s)}Z" fill="#000" fill-opacity=".18"/>
  <path d="M${bF(cx)} ${bF(y+4*s)}V${bF(y+24*s)}" stroke-width="${bF(.45*Math.min(1,s+.2))}"/>
  <ellipse cx="${bF(cx)}" cy="${bF(y+28.5*s)}" rx="${bF(6*s)}" ry="${bF(2.2*s)}"/></g>
  ${[-4,0,4].map(dx=>`<circle cx="${bF(cx+dx*s)}" cy="${bF(y+32*s)}" r="${bF(1.1*s)}"/>`).join('')}`;
/* the crown of the tingkat tree: an open blossom in a ring of leaves */
const bgeTop=(cx,cy)=>{let lv='',rb='';for(let i=0;i<10;i++){const a=-Math.PI/2+(i-4.5)/10*Math.PI*1.7,lf=bgeLeaf(cx+Math.cos(a)*9,cy+Math.sin(a)*9,a,13,3.2);lv+=lf.d;rb+=lf.r}
  const f=bgeFlower(cx,cy,15),f2=bgeFlower(cx,cy,8);
  return `<g fill="#000" fill-opacity=".22"><path d="${lv}"/>${f.p}</g><g fill="none" stroke="#000" stroke-width=".75" stroke-linejoin="round"><path d="${lv}"/><path d="${rb}" stroke-width=".45"/>${f.p}${f2.p}</g><g fill="#000">${f2.c}</g>`};
/* the vessel the tree stands in: a fluted cup on a stepped foot, cx at the stem, top at y */
const bgePot=(cx,y,s)=>{const X=v=>bF(cx+v*s),Y=v=>bF(y+v*s);let fl='';
  for(let i=-4;i<=4;i++){const x0=i*9.6,x1=i*4.2;fl+=`M${X(x0)} ${Y(9)}Q${X(x0*.92)} ${Y(30)} ${X(x1)} ${Y(44)}`}
  return `<g fill="none" stroke="#000" stroke-linejoin="round" stroke-linecap="round" stroke-width="${bF(.85)}">
  <path d="M${X(-50)} ${Y(4)}H${X(50)}L${X(46)} ${Y(9)}H${X(-46)}Z" fill="#000" fill-opacity=".3"/>
  <path d="M${X(-46)} ${Y(9)}C${X(-44)} ${Y(30)} ${X(-30)} ${Y(44)} ${X(-12)} ${Y(46)}H${X(12)}C${X(30)} ${Y(44)} ${X(44)} ${Y(30)} ${X(46)} ${Y(9)}" fill="#000" fill-opacity=".14"/>
  <path d="${fl}" stroke-width=".5"/>
  <path d="M${X(-42)} ${Y(15)}H${X(42)}" stroke-width=".5"/>
  <path d="M${X(-12)} ${Y(46)}V${Y(54)}H${X(12)}V${Y(46)}M${X(-15)} ${Y(50)}H${X(15)}"/>
  <path d="M${X(-12)} ${Y(54)}C${X(-16)} ${Y(60)} ${X(-30)} ${Y(62)} ${X(-34)} ${Y(66)}H${X(34)}C${X(30)} ${Y(62)} ${X(16)} ${Y(60)} ${X(12)} ${Y(54)}" fill="#000" fill-opacity=".14"/>
  <path d="M${X(-40)} ${Y(66)}H${X(40)}V${Y(71)}H${X(-40)}Z" fill="#000" fill-opacity=".3"/></g>
  ${[-36,-24,-12,0,12,24,36].map(v=>`<circle cx="${X(v)}" cy="${Y(6.5)}" r="${bF(1*s)}"/>`).join('')}`};
const bgeMask=(vb,inner)=>K.uri(`<svg ${NS} viewBox="${vb}">${inner}</svg>`);

/* tingkat: the pieces of the one tree */
const bgeCrown=(()=>{const W=220,H=176,cx=110;const T=[[64,70,13,11],[106,80,15,12],[150,76,15,12]].map(([y,w,dr,L])=>bgeTierParts(cx,y,w,dr,L,1,0));
  return bgeMask(`0 0 ${W} ${H}`,bgeStem(cx,34,H)+bgeInk(T)+bgeTop(cx,20))})();
const bgeBand=(w,dr,L)=>{const W=320,y=Math.round(L*1.1+dr*1.25),H=Math.round(y+dr*1.9+L*1.1);
  return {m:bgeMask(`0 0 ${W} ${H}`,bgeStem(160,0,H)+bgeInk(bgeTierParts(160,y,w,dr,L))),ar:`${W}/${H}`}};
const bgeB1=bgeBand(112,20,13.5),bgeB2=bgeBand(126,22,14),bgeB3=bgeBand(92,17,12.5);
const bgeVessel=bgeMask('0 0 220 80',bgeStem(110,0,6)+bgePot(110,2,1.05));
/* pasangan: one slender tree, 8 tiers on a stem, the vessel at its foot */
const bgeSlim=(()=>{const W=84,cx=42,H=760;const ws=[.52,.68,.82,.92,1,1,.94,.84,.7],T=ws.map((k,i)=>bgeTierParts(cx,86+i*68,37*k,9+4*k,8.5+1.6*k,.95,1));
  return bgeMask(`0 0 ${W} ${H}`,bgeStem(cx,32,688)+bgeInk(T)+bgeBud(cx,4,.95)+bgePot(cx,686,.62))})();
/* one tier for the skin's headings */
const bgeHead=bgeBand(120,20,14);

const bgeLay=th=>th.c.lay||'tingkat';
const bgeDark=c=>parseInt(c.ground.slice(1,3),16)<110;
const bgeV=c=>{const g=(a,b,cc)=>`url(assets/foil.jpg) 0 0/240px,linear-gradient(165deg,${a} 0%,${b} 38%,${cc} 62%,${b} 82%,${a} 100%) 0 0/100% 260%`;
  return `--pbl:${bgeDark(c)?'multiply':'soft-light'};--bbl:${bgeDark(c)?'overlay':'soft-light'};--bfoil:${g(c.gl,c.gm,c.gd)};--bsilv:${g(c.sl,c.sm,c.sd)};--bnm:${c.nm};--blab:${c.lab};--bln:${c.ln};--bcrown:${bgeCrown};--bvessel:${bgeVessel};--bslim:${bgeSlim};--bhead:${bgeHead.m};--bheadar:${bgeHead.ar}`};
const bgeBandEl=(b,cls)=>`<i class="bge-m bge-band ${cls}" style="--m:${b.m};aspect-ratio:${b.ar}"></i>`;
const bgeNames=(o,tagN,cls='')=>{const [n1,n2]=coverNames(o),nl=Math.max(String(n1||'').length,String(n2||'').length,5);
  return `<${tagN} class="bge-names${cls}" style="--nl:${nl}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tagN}>`};
const bgeWhen=(o,lay)=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';
  const day=esc(DAYS[o.lang][d.getDay()]),mon=esc(MONTHS[o.lang][d.getMonth()]);
  return lay==='pasangan'?`<p class="bge-when"><span>${day}</span><b>${d.getDate()}</b><span>${mon} ${d.getFullYear()}</span></p>`
    :`<p class="bge-when"><span>${day},</span> ${d.getDate()} ${mon} ${d.getFullYear()}</p>`};
/* the wording, laid out for each tree */
const bgeBody=(o,L,lay,tagN,page)=>{const k=`<p class="bge-k${page?' kicker reveal':''}">${ev(o,L)}</p>`,nm=bgeNames(o,tagN,page?' reveal d1':''),
  ven=page&&o.venue?`<p class="bge-ven">${esc(o.venue)}</p>`:'',r=page?' reveal d2':'';
  if(lay==='pasangan')return `${k}${nm}<div class="bge-mid${r}"><i class="bge-fl"></i>${bgeWhen(o,lay)}${ven}</div>`;
  return `<i class="bge-m bge-crown"></i>${k}${nm}<div class="bge-rest${r}">${bgeBandEl(bgeB1,'b1')}${bgeWhen(o,lay)}${ven}${bgeBandEl(page?bgeB2:bgeB3,'b2')}<i class="bge-m bge-vessel"></i></div>`};
const bgeTrees=()=>`<i class="bge-tree l" aria-hidden="true"></i><i class="bge-tree r" aria-hidden="true"></i>`;

FAMILY({key:'bungaemas',name:'Bunga Emas',meaning:'Gold tribute tree',
  blurb:'A tree of gold leaves in fine foil line, either one tree tiered through the wording or a gold and silver pair.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Pinyon Script', cursive",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=bgeLay(th);
    return `<section class="page pg-bungaemas bge-${lay}" style="${bgeV(th.c)}">
      <div class="bge-fold">${lay==='pasangan'?bgeTrees():''}<div class="bge-front">${bgeBody(o,L,lay,'h1',1)}</div></div>
      <div class="bge-more">
        ${o.bismillah?'<p class="bge-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        ${bgeBandEl(bgeHead,'bh')}
        ${o.hijri?`<p class="bge-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="bge-tm">${tm}</p>`:''}
        <a class="bge-btn" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const en=o.lang==='en',lay=bgeLay(th);
    return `<div class="cover cv-bungaemas bge-${lay}" style="${bgeV(th.c)}">${lay==='pasangan'?bgeTrees():''}
      <div class="bge-txt">${bgeBody(o,L,lay,'p',0)}</div>
      <div class="bge-foot">${guest?`<p class="bge-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="bge-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+bgeV(th.c);if(bgeDark(th.c))el.classList.add('bge-dk');
    const sc=$('.scroller',el),pg=$('.pg-bungaemas',el);
    const ph=$('.couple-ph.front',el),more=$('.bge-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  /* lay: which layout. gl/gm/gd: the gold foil (light, mid, deep); sl/sm/sd: the silver; nm: names; lab: small type; ln: rules */
  themes:[
    {k:'krim',n:'Krim',desc:'One gold tree tiered through the wording, on cream.',c:{show:1,lay:'tingkat',ground:'#f4ecdb',sheet:'#fcf8ee',ink:'#3a2e1d',accent:'#6e4d16',gold:'#a8823a',pagefg:'#3a2e1d',
      gl:'#d6ad55',gm:'#8f6214',gd:'#4a3006',sl:'#d7dade',sm:'#8b9097',sd:'#4a4f57',nm:'#5e400f',lab:'#7a5a26',ln:'#a8823a'}},
    {k:'jambu',n:'Emas Jambu',desc:'A gold and a silver tree either side, on blush.',c:{show:1,lay:'pasangan',ground:'#f5e6df',sheet:'#fcf3ef',ink:'#46302b',accent:'#7a3c30',gold:'#b47e62',pagefg:'#46302b',
      gl:'#dca46e',gm:'#97603a',gd:'#552e14',sl:'#b0acb4',sm:'#66626c',sd:'#322f36',nm:'#6e3427',lab:'#7d5446',ln:'#b47e62'}},
    {k:'nila',n:'Nila',desc:'A gold and a silver tree either side, on powder blue.',c:{show:1,lay:'pasangan',ground:'#e6ecf3',sheet:'#f5f8fb',ink:'#1f2a3d',accent:'#2c4170',gold:'#8a7a52',pagefg:'#1f2a3d',
      gl:'#d3ad5c',gm:'#8c6618',gd:'#4a3408',sl:'#a9b3c3',sm:'#59667c',sd:'#283142',nm:'#263b6a',lab:'#4a5a78',ln:'#8a95a6'}},
    {k:'ungu',n:'Ungu',desc:'One silver tree tiered through the wording, on lilac.',c:{lay:'tingkat',ground:'#ede6f0',sheet:'#f8f4fa',ink:'#33263a',accent:'#55386a',gold:'#8c809a',pagefg:'#33263a',
      gl:'#b3abc0',gm:'#625574',gd:'#2f2539',sl:'#b3abc0',sm:'#625574',sd:'#2f2539',nm:'#4c2f60',lab:'#6a5578',ln:'#948aa2'}},
    {k:'marun',n:'Marun',desc:'One gold tree tiered through the wording, on maroon.',c:{show:1,lay:'tingkat',ground:'#3d1119',sheet:'#fbf3e6',ink:'#35221e',accent:'#7a1f2a',gold:'#c9a050',pagefg:'#f4e5d6',
      gl:'#fbe6a8',gm:'#d1a552',gd:'#8a6224',sl:'#eceff2',sm:'#b3b8bf',sd:'#6f747c',nm:'#f2d9a2',lab:'#dcbd84',ln:'#c9a050'}},
    {k:'hitam',n:'Hitam',desc:'A gold and a silver tree either side, on black.',c:{show:1,lay:'pasangan',ground:'#141312',sheet:'#f8f2e4',ink:'#24201b',accent:'#5a3e12',gold:'#c9a65a',pagefg:'#eee6d4',
      gl:'#fbe6a8',gm:'#cfa450',gd:'#86602a',sl:'#f1f2f4',sm:'#b4b9c0',sd:'#6c7178',nm:'#ecd49c',lab:'#cdb27a',ln:'#c9a65a'}},
    {k:'zamrud',n:'Zamrud',desc:'One gold tree tiered through the wording, on emerald.',c:{lay:'tingkat',ground:'#10302a',sheet:'#fbf6ea',ink:'#26302a',accent:'#1f5a44',gold:'#c9a050',pagefg:'#eef0e4',
      gl:'#fbe6a8',gm:'#d1a552',gd:'#86602a',sl:'#eceff2',sm:'#b3b8bf',sd:'#6f747c',nm:'#f0dcaa',lab:'#d4bb84',ln:'#c9a050'}},
    {k:'laut',n:'Laut',desc:'A gold and a silver tree either side, on deep teal.',c:{lay:'pasangan',ground:'#0e3034',sheet:'#f7f4ea',ink:'#20302f',accent:'#1d5a5c',gold:'#c9a050',pagefg:'#eef0e6',
      gl:'#fbe6a8',gm:'#d1a552',gd:'#86602a',sl:'#eef1f3',sm:'#b3bbc0',sd:'#6c767c',nm:'#f2dcaa',lab:'#d2bc88',ln:'#c9a050'}},
  ]});
