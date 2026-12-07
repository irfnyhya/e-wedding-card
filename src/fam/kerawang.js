/* kerawang (round 12, redrawn): Malay cut-work on cotton, as on the neck of a baju kurung or the edge of a telekung.
   The motif is cut out of the cloth and every cut edge is closed in buttonhole stitch, so the colour underneath shows
   through each hole; drawn-thread ladders run beside it where threads were pulled and the rest bundled into bars.
   The cloth is the card: it fills the screen, cut where the work is, plain where the words are.
   Two ways of laying out the card, each light (white cloth on a coloured lining) and dark (dark cloth, pale thread):
     leher  the neckline of a baju kurung: a scalloped round neck cut from the top of the card, with rows of
            cut-work spreading round it (eyelets, small flowers, flowers on a satin stem, a row of points); the event
            title sits in the neck opening, the names on the plain cloth below.
     birai  the edge of a telekung: down the left side a scalloped cut edge, two drawn-thread ladders and a satin
            stem with cut leaves and flowers; the wording flush left beside it.
   Cover: tap "Buka Jemputan"; the cloth lifts toward you and fades. Skin: cotton cards edged with a row of eyelets,
   each heading under a small cut flower. */
const kF=v=>(+v).toFixed(2);
const kTear=(cx,cy,a,r0,len,w)=>{const c=Math.cos(a),s=Math.sin(a),P=(u,v)=>`${kF(cx+c*u-s*v)} ${kF(cy+s*u+c*v)}`;
  return `M${P(r0,0)}C${P(r0+len*.3,w)} ${P(r0+len*.8,w*.8)} ${P(r0+len,0)}C${P(r0+len*.8,-w*.8)} ${P(r0+len*.3,-w)} ${P(r0,0)}Z`};
const kLeaf=(x,y,a,len,w)=>{const c=Math.cos(a),s=Math.sin(a),P=(u,v)=>`${kF(x+c*u-s*v)} ${kF(y+s*u+c*v)}`;
  return `M${P(0,0)}Q${P(len*.5,w)} ${P(len,0)}Q${P(len*.5,-w)} ${P(0,0)}Z`};
const kDot=(x,y,r)=>`M${kF(x-r)} ${kF(y)}a${r} ${r} 0 1 0 ${kF(2*r)} 0a${r} ${r} 0 1 0 ${kF(-2*r)} 0Z`;
const kFlower=(x,y,n,len,w,r0,rot=-Math.PI/2)=>{let d=kDot(x,y,Math.max(.9,r0*.5));for(let i=0;i<n;i++)d+=kTear(x,y,rot+i/n*Math.PI*2,r0,len,w);return d};

/* points along a half ellipse round the neck (cx,0), t from the right shoulder round the bottom to the left;
   each with its outward normal angle, spaced evenly by length */
const kArc=(a,b,step,cx=195)=>{const pts=[];let prev=null,acc=0,want=0;
  for(let i=0;i<=1200;i++){const t=Math.PI*i/1200,x=cx+a*Math.cos(t),y=b*Math.sin(t);
    if(prev)acc+=Math.hypot(x-prev[0],y-prev[1]);prev=[x,y];
    if(acc>=want){pts.push([x,y,Math.atan2(Math.sin(t)/b,Math.cos(t)/a)]);want+=step}}
  return pts};
/* leher: the neck and its yoke of cut-work, 390 units wide */
const KL_W=390,KL_H=236;
const kLeher=(()=>{const A=98,B=108;let holes='',sat='',run='';
  // the neck, its edge scalloped: each scallop a bulge of cloth into the opening
  const sc=kArc(A,B,15.2);let neck=`M${kF(sc[0][0])} -2`;
  sc.forEach(([x,y,n],i)=>{if(!i){neck+=`L${kF(x)} ${kF(y)}`;return}const [px,py]=sc[i-1],mx=(px+x)/2,my=(py+y)/2,nx=Math.cos(n),ny=Math.sin(n);
    neck+=`Q${kF(mx-nx*9)} ${kF(my-ny*9)} ${kF(x)} ${kF(y)}`});
  neck+=`L${kF(sc[sc.length-1][0])} -2Z`;
  holes+=neck;
  // eyelets close to the edge
  kArc(A+14,B+14,11).forEach(([x,y])=>holes+=kDot(x,y,2));
  // small four-petal flowers alternating with pairs of leaves
  kArc(A+33,B+33,22).forEach(([x,y,n],i)=>{holes+=i%2?kLeaf(x,y,n+Math.PI/2,9.5,3.5)+kLeaf(x,y,n-Math.PI/2,9.5,3.5):kFlower(x,y,4,7.4,3.2,2.2,n+Math.PI/4)});
  kArc(A+47,B+47,9).forEach(([x,y])=>holes+=kDot(x,y,1.25));
  // a satin stem, with six-petal flowers cut on its crests and leaf pairs between
  const stem=kArc(A+62,B+62,2);let sp='';stem.forEach(([x,y,n],i)=>{const w=Math.sin(i*2/23*Math.PI*2)*5;sp+=(i?'L':'M')+kF(x+Math.cos(n)*w)+' '+kF(y+Math.sin(n)*w)});
  sat+=`<path d="${sp}"/>`;
  kArc(A+62,B+62,23).forEach(([x,y,n],i)=>{const w=i%2?-5:5,px=x+Math.cos(n)*w,py=y+Math.sin(n)*w;
    if(i%2)holes+=kLeaf(px,py,n+Math.PI-.5,10.5,3.8)+kLeaf(px,py,n+Math.PI+.5,10.5,3.8);
    else holes+=kFlower(px,py,6,9.6,3.7,3,n);});
  // a row of points, like the teeth of a scallop shell, and two lines of stitch closing the yoke
  kArc(A+88,B+88,13).forEach(([x,y,n])=>holes+=kTear(x,y,n,0,11,3.1));
  run+=kArc(A+103,B+103,2).map(([x,y],i)=>(i?'L':'M')+kF(x)+' '+kF(y)).join('');
  sat+=`<path d="${kArc(A+108,B+108,2).map(([x,y,n],i)=>{const w=Math.abs(Math.sin(i*Math.PI/8))*4;return (i?'L':'M')+kF(x+Math.cos(n)*w)+' '+kF(y+Math.sin(n)*w)}).join('')}"/>`;
  return {holes,sat,run}})();
/* birai: a strip down the left edge, 130 units wide and long enough for any phone */
const KB_W=130,KB_H=1200;
const kBirai=(()=>{let holes='',sat='',run='',lad='';
  // the scalloped edge of the cloth, bulging out over the lining
  let e=`M-2 -2H12`;for(let y=0;y<KB_H;y+=16)e+=`Q3 ${y+8} 12 ${y+16}`;e+=`H-2Z`;holes+=e;
  for(let y=8;y<KB_H;y+=10)holes+=kDot(20,y,1.9);
  // two drawn-thread ladders: the rungs left open where the threads were pulled, bars of bundled thread between
  [[28,36],[106,114]].forEach(([x0,x1])=>{for(let y=1;y<KB_H;y+=4.6)lad+=`M${x0} ${kF(y)}H${x1}V${kF(y+2.3)}H${x0}Z`;
    run+=`M${x0-2.5} 0V${KB_H}M${x1+2.5} 0V${KB_H}`});
  // the stem: a slow wave down the middle, flowers on its crests, leaves between
  let sp='';for(let y=0;y<=KB_H;y+=3)sp+=(y?'L':'M')+kF(71+Math.sin(y/120*Math.PI*2)*9)+' '+y;sat+=`<path d="${sp}"/>`;
  for(let k=0;k*30<KB_H;k++){const y=30+k*30,x=71+Math.sin(y/120*Math.PI*2)*9,s=(k%4<2?1:-1);
    if(k%2===0)holes+=kFlower(x+s*7,y-3,6,10,4,3,s>0?0:Math.PI);
    else holes+=kLeaf(x,y,-Math.PI/2+s*1.05,14,4.6)+kLeaf(x,y,Math.PI/2-s*1.25,12,4);}
  for(let y=8;y<KB_H;y+=10)holes+=kDot(121,y,1.7);
  sat+=`<path d="M127.5 0V${KB_H}"/>`;
  return {holes,sat,run,lad}})();
const kMask=(W,H,c)=>K.uri(`<svg ${NS} width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path fill="#000" fill-rule="evenodd" d="M-4 -4H${W+4}V${H+4}H-4Z${c.holes}${c.lad||''}"/></svg>`);
const kStitch=(W,H,c)=>`<svg class="krw-st" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path class="krw-bh" d="${c.holes}"/><path class="krw-bc" d="${c.holes}"/>${c.lad?`<path class="krw-lad" d="${c.lad}"/>`:''}<g class="krw-sat">${c.sat}</g><path class="krw-run" d="${c.run}"/></svg>`;
const KL_M=kMask(KL_W,KL_H,kLeher),KB_M=kMask(KB_W,KB_H,kBirai);
let kSL=null,kSB=null;
const kArt=lay=>lay==='birai'?`<div class="krw-cl"><i class="krw-cloth" style="--km:${KB_M}"></i></div>${kSB||(kSB=kStitch(KB_W,KB_H,kBirai))}`
  :`<div class="krw-cl"><i class="krw-cloth" style="--km:${KL_M}"></i></div>${kSL||(kSL=kStitch(KL_W,KL_H,kLeher))}`;
/* a small cut flower for the skin's headings */
const K_FLOWER=K.uri(`<svg ${NS} viewBox="-20 -20 40 40"><path fill-rule="evenodd" d="${kFlower(0,0,6,13,5,4.2)}"/></svg>`);
const kLay=th=>th.c.lay||'leher';
const kV=c=>`--cloth:${c.cloth};--thr:${c.thr};--knm:${c.nm};--klb:${c.lab};--kfg:${c.fg};--kflower:${K_FLOWER}`;
const kDate=o=>esc(fmtDate(o.date,o.lang));
const kNames=(n1,n2,tagN,cls)=>`<${tagN} class="krw-names${cls}" style="--nl:${Math.max(String(n1).length,String(n2).length,6)}">${esc(n1)}<i>&amp;</i>${esc(n2)}</${tagN}>`;

FAMILY({key:'kerawang',name:'Kerawang',meaning:'Malay cut-work',
  blurb:'Cotton cut and edged in buttonhole stitch, the colour beneath showing through every hole.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Pinyon Script', cursive",b:"'Cormorant Garamond', serif"},ms:1250,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=kLay(th);
    return `<section class="page pg-kerawang krw-${lay}" style="${kV(th.c)}">
      <div class="krw-fold">${kArt(lay)}
        ${lay==='leher'?`<p class="krw-ev kicker reveal">${ev(o,L)}</p>`:''}
        <div class="krw-front">
          ${kNames(n1,n2,'h1',' reveal d1')}
          ${lay==='birai'?`<p class="krw-ev kicker reveal d2">${ev(o,L)}</p>`:''}
          <p class="krw-date reveal d2">${kDate(o)}</p>
          ${o.venue?`<p class="krw-ven reveal d2">${esc(o.venue)}</p>`:''}
        </div></div>
      <div class="krw-more">
        ${o.bismillah?'<p class="krw-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="krw-fl"></i>
        ${o.hijri?`<p class="krw-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="krw-tm">${tm}</p>`:''}
        <a class="krw-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=kLay(th);
    return `<div class="cover cv-kerawang krw-${lay}" style="${kV(th.c)}"><div class="krw-lift">${kArt(lay)}
      ${lay==='leher'?`<p class="krw-ev">${ev(o,L)}</p>`:''}
      <div class="krw-txt">${kNames(n1,n2,'p','')}${lay==='birai'?`<p class="krw-ev">${ev(o,L)}</p>`:''}<p class="krw-date">${kDate(o)}</p>${o.venue?`<p class="krw-ven">${esc(o.venue)}</p>`:''}</div>
      <div class="krw-foot">${guest?`<p class="krw-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="krw-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+kV(th.c);const sc=$('.scroller',el),pg=$('.pg-kerawang',el);
    const ph=$('.couple-ph.front',el),more=$('.krw-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working. ground = the lining seen through the cut-work,
  // cloth = the cotton, thr = the thread, nm/lab/fg = names, small words and text on the cloth
  themes:[
    {k:'jambu',n:'Jambu',desc:'Blush cotton cut round the neck over a rose lining',c:{show:1,lay:'leher',ground:'#a14e62',sheet:'#fcf9f4',ink:'#3d2a30',accent:'#8e3a4f',gold:'#b99862',pagefg:'#fff6f2',cloth:'#f5e6e1',thr:'#fffbf8',nm:'#86354a',lab:'#8a5a66',fg:'#3d2a30'}},
    {k:'laut',n:'Laut',desc:'Teal cotton with a cut-work edge in ivory thread',c:{show:1,lay:'birai',ground:'#d9c99e',sheet:'#f9f4e8',ink:'#1f2e2e',accent:'#1b5f5f',gold:'#a88a4e',pagefg:'#1f2e2e',cloth:'#174a4b',thr:'#f1ead8',nm:'#f4ead2',lab:'#c9c3ad',fg:'#eee8d8'}},
    {k:'marun',n:'Marun',desc:'Maroon cotton cut round the neck in cream thread',c:{show:1,lay:'leher',ground:'#d8b878',sheet:'#f7f0e0',ink:'#3a2124',accent:'#6e1f2b',gold:'#b08a48',pagefg:'#3a2124',cloth:'#561820',thr:'#f3e4cc',nm:'#f5dfc0',lab:'#d9b9a0',fg:'#f3e6d8'}},
    {k:'nila',n:'Nila',desc:'Pale blue cotton with a cut-work edge over navy',c:{show:1,lay:'birai',ground:'#1f2f55',sheet:'#fbfbf8',ink:'#1e2638',accent:'#24385f',gold:'#a8925a',pagefg:'#eef0f5',cloth:'#e9edf3',thr:'#ffffff',nm:'#22355c',lab:'#56617c',fg:'#1e2638'}},
    {k:'sage',n:'Sage',desc:'Pearl cotton cut round the neck over sage',c:{lay:'leher',ground:'#66755c',sheet:'#f8f7f1',ink:'#2c3328',accent:'#4b5a44',gold:'#a89259',pagefg:'#fafaf3',cloth:'#e8ecdf',thr:'#fdfdf8',nm:'#435239',lab:'#6a7560',fg:'#2c3328'}},
    {k:'ungu',n:'Ungu',desc:'Plum cotton with a cut-work edge in blush thread',c:{lay:'birai',ground:'#e2c4c6',sheet:'#f9eeeb',ink:'#36222f',accent:'#5d2d4f',gold:'#b08a68',pagefg:'#36222f',cloth:'#45203b',thr:'#f6e4e6',nm:'#f7e2e6',lab:'#d6b9c6',fg:'#f3e6ea'}},
    {k:'kunyit',n:'Kunyit',desc:'Ecru cotton with a cut-work edge over turmeric',c:{lay:'birai',ground:'#a87a1c',sheet:'#f6f0e1',ink:'#3a2e18',accent:'#7d5c14',gold:'#9c762a',pagefg:'#fff8e8',cloth:'#f4e8cc',thr:'#fffcf2',nm:'#6e500f',lab:'#7c6a48',fg:'#3a2e18'}},
    {k:'hitam',n:'Hitam',desc:'Black cotton cut round the neck in white thread',c:{show:1,lay:'leher',ground:'#c2a66e',sheet:'#faf9f6',ink:'#1d1d1f',accent:'#1c1c1f',gold:'#a88d55',pagefg:'#1d1d1f',cloth:'#161618',thr:'#f1efe9',nm:'#f1ece0',lab:'#bdb6a6',fg:'#ece8de'}},
  ]});
