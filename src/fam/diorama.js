/* diorama: a tunnel-book shadowbox of hand-cut paper behind glass. Five sheets of one colour family stand one behind the
   other, palest at the back: the back wall carries the printed wording; then far deckled hills with two cut kelapa palms; an
   arched frame whose edge is torn soft; fern fronds (pakis) and veined leaves rising from both sides; a sprig of cut melur
   in cream card; and the deepest-coloured front frame with a grass bed. Light falls from the top left, so every sheet throws
   its shadow down and right on the next, and the upward-facing cut edges catch a pale line of paper core.
   Cover: tap "Buka Jemputan" and the sheets lift towards you one after another, front first, until only the wall is left.
   Page: a shallower box, the wall with the wording, framed by the front sheet. Skin: cards with a two-sheet deckled hill
   and a fern sprig along the foot; headings in spaced caps under a cut leaf. */
needFont('Bodoni+Moda:ital,opsz,wght@0,6..96,400..600;1,6..96,400..600');
const dF=n=>(+n).toFixed(1);
// deckle: a soft hand-torn edge, sampled along a function
const dEdge=(fx,x0,x1,step,amp,seed)=>{const R=rng(seed);let d='';for(let x=x0;x<=x1+.01;x+=step){const y=fx(x)+(R()-.5)*amp;d+=`${d?'L':'M'}${dF(x)} ${dF(y)}`}return d};
// a lanceolate leaf with its midrib and side veins cut out (each leaf is its own element so the cuts stay holes)
function dLeaf(x,y,a,L,W,seed=1){const v=[];v.push(`M-.55 ${dF(-L*.1)}L0 ${dF(-L*.86)}L.55 ${dF(-L*.1)}Z`);
  for(let k=0;k<4;k++){const t=.22+k*.16,yy=-t*L,dx=W*.5*(1-k*.16),dy=L*.13;
    v.push(`M.9 ${dF(yy)}L${dF(dx)} ${dF(yy-dy)}L${dF(dx-.2)} ${dF(yy-dy+.9)}Z`,`M-.9 ${dF(yy)}L${dF(-dx)} ${dF(yy-dy)}L${dF(-dx+.2)} ${dF(yy-dy+.9)}Z`)}
  return `<path fill-rule="evenodd" fill="#fff" transform="translate(${dF(x)} ${dF(y)}) rotate(${dF(a)})" d="M0 0C${dF(W)} ${dF(-L*.18)} ${dF(W*.82)} ${dF(-L*.72)} 0 ${dF(-L)}C${dF(-W*.82)} ${dF(-L*.72)} ${dF(-W)} ${dF(-L*.18)} 0 0Z${v.join('')}"/>`}
// a fern frond: a curved rachis with paired pinnae that shrink towards a curled tip
function dFern(x,y,a,len,bend,side=1){const P=[[0,0],[bend*len*.45*side,-len*.55],[bend*len*.2*side,-len]];
  const at=t=>{const u=1-t;return[u*u*P[0][0]+2*u*t*P[1][0]+t*t*P[2][0],u*u*P[0][1]+2*u*t*P[1][1]+t*t*P[2][1]]};
  const tg=t=>{const u=1-t;return Math.atan2(2*u*(P[1][1]-P[0][1])+2*t*(P[2][1]-P[1][1]),2*u*(P[1][0]-P[0][0])+2*t*(P[2][0]-P[1][0]))*180/Math.PI};
  let s=`<path d="M0 0Q${dF(P[1][0])} ${dF(P[1][1])} ${dF(P[2][0])} ${dF(P[2][1])}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`;
  const n=15;for(let i=1;i<n;i++){const t=i/n,[px,py]=at(t),g=tg(t),l=len*.17*(1-t*.8)+2,w=l*.26;
    [-62,62].forEach(o=>{s+=`<path fill="#fff" transform="translate(${dF(px)} ${dF(py)}) rotate(${dF(g+90+o)})" d="M0 0C${dF(w)} ${dF(-l*.3)} ${dF(w*.7)} ${dF(-l*.8)} 0 ${dF(-l)}C${dF(-w*.7)} ${dF(-l*.8)} ${dF(-w)} ${dF(-l*.3)} 0 0Z"/>`})}
  const [tx,ty]=at(1);s+=`<circle cx="${dF(tx)}" cy="${dF(ty)}" r="1.8" fill="#fff"/>`;
  return `<g transform="translate(${dF(x)} ${dF(y)}) rotate(${dF(a)})">${s}</g>`}
// grass blades: tapered, leaning
const dBlades=(x0,x1,base,h,seed)=>{const R=rng(seed);let s='';for(let x=x0;x<x1;x+=4+R()*4){const hh=h*(.45+R()*.65),lean=(R()-.5)*hh*.5,w=1.3+R()*1.3;
  s+=`<path fill="#fff" d="M${dF(x-w)} ${base}Q${dF(x+lean*.3)} ${dF(base-hh*.6)} ${dF(x+lean)} ${dF(base-hh)}Q${dF(x+lean*.3+w*.6)} ${dF(base-hh*.55)} ${dF(x+w)} ${base}Z"/>`}return s};
// a small kelapa palm: leaning trunk with ring scars, a crown of combed fronds
function dPalm(x,y,h,lean,seed){const R=rng(seed),tx=x+lean,ty=y-h;let s=`<path fill="#fff" d="M${dF(x-2.4)} ${y}Q${dF(x+lean*.3)} ${dF(y-h*.5)} ${dF(tx-1)} ${dF(ty)}L${dF(tx+1)} ${dF(ty)}Q${dF(x+lean*.3+2)} ${dF(y-h*.5)} ${dF(x+2.4)} ${y}Z"/>`;
  [-160,-128,-100,-74,-46,-18,12].forEach((g,i)=>{const L=h*(.42+R()*.12),r=g*Math.PI/180,ex=tx+Math.cos(r)*L,ey=ty+Math.sin(r)*L+L*.35,cx=tx+Math.cos(r)*L*.5,cy=ty+Math.sin(r)*L*.5-L*.12;
    s+=`<path d="M${dF(tx)} ${dF(ty)}Q${dF(cx)} ${dF(cy)} ${dF(ex)} ${dF(ey)}" fill="none" stroke="#fff" stroke-width="1.1"/>`;
    for(let k=1;k<9;k++){const t=k/9,u=1-t,px=u*u*tx+2*u*t*cx+t*t*ex,py=u*u*ty+2*u*t*cy+t*t*ey,ll=L*.2*(1-t*.6);s+=`<path d="M${dF(px)} ${dF(py)}l${dF(-ll*.3)} ${dF(ll)}M${dF(px)} ${dF(py)}l${dF(ll*.35)} ${dF(ll*.9)}" stroke="#fff" stroke-width=".8"/>`}});
  return s}
// melur: a cut jasmine bloom (eight narrow petals, the centre punched out) and a closed bud
const dMelur=(x,y,r,a=0)=>`<path fill-rule="evenodd" fill="#fff" transform="translate(${dF(x)} ${dF(y)}) rotate(${a})" d="${Array.from({length:8},(_,i)=>{const g=i*45*Math.PI/180,c=Math.cos(g),s=Math.sin(g),px=-s,py=c;return`M${dF(c*r*.22+px*r*.16)} ${dF(s*r*.22+py*r*.16)}Q${dF(c*r*.8+px*r*.34)} ${dF(s*r*.8+py*r*.34)} ${dF(c*r)} ${dF(s*r)}Q${dF(c*r*.8-px*r*.34)} ${dF(s*r*.8-py*r*.34)} ${dF(c*r*.22-px*r*.16)} ${dF(s*r*.22-py*r*.16)}Z`}).join('')}M0 ${dF(-r*.3)}A${dF(r*.3)} ${dF(r*.3)} 0 1 1 0 ${dF(r*.3)}A${dF(r*.3)} ${dF(r*.3)} 0 1 1 0 ${dF(-r*.3)}ZM0 ${dF(-r*.12)}A${dF(r*.12)} ${dF(r*.12)} 0 1 0 0 ${dF(r*.12)}A${dF(r*.12)} ${dF(r*.12)} 0 1 0 0 ${dF(-r*.12)}Z"/>`;
const dBud=(x,y,r,a)=>`<path fill="#fff" transform="translate(${dF(x)} ${dF(y)}) rotate(${a})" d="M0 0C${dF(r*.5)} ${dF(-r*.6)} ${dF(r*.35)} ${dF(-r*1.6)} 0 ${dF(-r*2)}C${dF(-r*.35)} ${dF(-r*1.6)} ${dF(-r*.5)} ${dF(-r*.6)} 0 0Z"/>`;
const dStem=(d)=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>`;
// the sheets, back to front, as masks in a 360x590 box
const dM=inner=>K.uri(`<svg ${NS} viewBox="0 0 360 590" preserveAspectRatio="xMidYMax slice">${inner}</svg>`);
const D_ARCH=(x0,x1,top,shoulder,seed,amp)=>{const cx=(x0+x1)/2,rx=(x1-x0)/2,R=rng(seed);let d=`M0 0H360V590H${x1}`;
  for(let y=590;y>shoulder;y-=6)d+=`L${dF(x1+(R()-.5)*amp)} ${y}`;
  for(let i=0;i<=40;i++){const g=i/40*Math.PI,x=cx+Math.cos(g)*rx,y=shoulder-Math.sin(g)*(shoulder-top);d+=`L${dF(x+(R()-.5)*amp)} ${dF(y+(R()-.5)*amp)}`}
  for(let y=shoulder;y<=590;y+=6)d+=`L${dF(x0+(R()-.5)*amp)} ${y}`;return `<path fill="#fff" d="${d}L0 590Z"/>`};
const hillA=x=>458+Math.sin(x/52)*9+Math.sin(x/21+1)*4-(x>200?(x-200)*.06:0);
const hillB=x=>520+Math.sin(x/70+2)*12+Math.sin(x/17)*3;
const D_L1=dM(`<path fill="#fff" d="${dEdge(hillA,-4,364,5,2.2,11)}L364 590L-4 590Z"/>${dPalm(54,458,74,-9,3)}${dPalm(76,462,56,7,5)}${dPalm(300,450,66,8,9)}`);
const D_L2=dM(D_ARCH(38,322,50,270,21,2.4)+`<path fill="#fff" d="${dEdge(hillB,-4,364,5,2.4,23)}L364 590L-4 590Z"/>`
  +dLeaf(57,168,64,40,11)+dLeaf(303,162,-62,42,11)+dLeaf(35,262,74,34,10)+dLeaf(325,274,-72,34,10));
const D_L3=dM(dFern(18,560,6,250,.5,1)+dFern(44,590,18,190,.6,1)+dFern(342,566,-6,240,.5,-1)+dFern(318,590,-20,180,.55,-1)
  +dLeaf(84,590,-8,96,22)+dLeaf(270,590,10,104,23)+dLeaf(104,592,22,70,17)+dLeaf(250,592,-24,74,17));
const D_LF=dM(dStem('M62 590C64 556 76 532 92 512')+dStem('M76 548C66 540 60 528 58 516')+dStem('M296 590C296 560 286 538 270 522')+dStem('M292 552C302 544 306 532 306 522')
  +dMelur(92,508,10,8)+dMelur(57,510,8,-12)+dMelur(80,530,6.5,20)+dBud(100,520,4,40)+dBud(46,522,3.4,-40)
  +dMelur(268,516,10,-6)+dMelur(307,515,8,14)+dMelur(284,534,6.5,-20)+dBud(258,528,4,-38)+dBud(318,526,3.4,36));
const D_L4=dM(D_ARCH(16,344,22,150,31,1.8)+`<path fill="#fff" d="${dEdge(x=>556+Math.sin(x/40)*5,-4,364,5,2,33)}L364 590L-4 590Z"/>`+dBlades(0,360,560,40,41));
// the front page keeps its foliage low, in the corners, so the wording has the wall to itself
const D_PF=dM(dFern(14,590,10,150,.5,1)+dFern(40,592,26,110,.6,1)+dFern(346,590,-10,146,.5,-1)+dFern(320,592,-26,104,.55,-1)
  +dLeaf(70,592,-14,62,16)+dLeaf(292,592,14,66,16)+`<path fill="#fff" d="${dEdge(x=>574+Math.sin(x/40)*4,-4,364,5,2,37)}L364 590L-4 590Z"/>`+dBlades(0,360,578,24,43));
const D_P1=dM(`<path fill="#fff" d="${dEdge(x=>540+Math.sin(x/52)*7+Math.sin(x/21+1)*3,-4,364,5,2.2,13)}L364 590L-4 590Z"/>${dPalm(30,542,52,-6,3)}${dPalm(46,546,38,6,5)}${dPalm(330,536,48,6,9)}`);
const D_PA=dM(D_ARCH(10,350,8,110,51,2));
const D_PM=dM(dStem('M64 590C66 572 74 560 84 552')+dStem('M296 590C296 572 288 562 278 556')+dMelur(84,549,8,8)+dMelur(62,560,6,-12)+dBud(92,560,3.4,40)+dMelur(277,552,8,-6)+dMelur(299,562,6,14)+dBud(268,562,3.4,-38));
const dLayer=(cls,m)=>`<div class="drm-ly ${cls}" style="--m:${m}"><i class="lt"></i><i class="pp"></i></div>`;
const dBox=()=>dLayer('d1',D_L1)+dLayer('d2',D_L2)+dLayer('d3',D_L3)+dLayer('df',D_LF)+dLayer('d4',D_L4);
const D_LEAF=K.uri(`<svg ${NS} viewBox="-12 -50 24 52">${dLeaf(0,0,0,48,11)}</svg>`.replace(/#fff/g,'#000'));
const D_HILL=K.uri(`<svg ${NS} viewBox="0 0 180 30" preserveAspectRatio="none"><path d="${dEdge(x=>14+Math.sin(x/28*Math.PI)*6,0,180,4,2,7)}L180 30L0 30Z"/></svg>`);
const D_FERN=K.uri(`<svg ${NS} viewBox="-40 -120 80 124">${dFern(0,0,62,118,.35,1).replace(/#fff/g,'#000')}</svg>`);
const dVars=c=>`--wall:${c.wall};--t1:${c.t1};--t2:${c.t2};--t3:${c.t3};--t4:${c.t4};--fl:${c.fl};--frame:${c.frame};--txt:${c.txt};--txk:${c.txk};--dleaf:${D_LEAF};--dhill:${D_HILL};--dfern:${D_FERN}`;
FAMILY({key:'diorama',name:'Diorama',meaning:'Paper shadowbox',
  blurb:'A tunnel book of hand-cut paper behind glass: deckled hills and kelapa palms, fern fronds and veined leaves, a sprig of cut melur, each sheet one shade deeper and casting its shadow on the next. The sheets lift towards you one by one.',
  fonts:{d:"'Jost', sans-serif",s:"'Bodoni Moda', serif",b:"'Jost', sans-serif"},ms:1400,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-diorama" style="${dVars(th.c)}"><div class="drm-pbox"><div class="drm-in">
        ${dLayer('d1',D_P1)}<div class="drm-pt"><p class="drm-k kicker reveal">${ev(o,L)}</p><h1 class="drm-names reveal d1">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
          <p class="drm-date reveal d2">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="drm-hj reveal d2">${esc(o.hijri)}</p>`:''}${o.venue?`<p class="drm-ven reveal d3">${esc(o.venue)}</p>`:''}
          <a class="drm-pill reveal d3" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div>
        ${dLayer('d2 pf',D_PA)+dLayer('d3 pf',D_PF)+dLayer('df pf',D_PM)}<i class="drm-depth"></i></div></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-diorama" style="${dVars(th.c)}"><i class="drm-frame"></i>
      <div class="drm-in"><i class="drm-wall"></i>
        <div class="drm-txt"><p class="drm-k">${ev(o,L)}</p><p class="drm-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p><p class="drm-d">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div>
        ${dBox()}<i class="drm-depth"></i></div>
      <div class="drm-foot">${guest?`<p class="drm-plaque"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="drm-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+dVars(th.c);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // each colourway is one family of papers, palest at the back (wall) to deepest at the front (t4); fl is the cream card of the melur
  themes:[
    {k:'taman',n:'Taman',desc:'Sage greens from pale wall to deep front, cream melur',c:{ground:'#e6e0d2',sheet:'#fbf8f0',ink:'#26332a',accent:'#3d6448',gold:'#b49a62',pagefg:'#26332a',wall:'#f1efe4',t1:'#cad8bc',t2:'#b3c8a8',t3:'#86a882',t4:'#557d5e',fl:'#fbf6e8',frame:'#e9e2d2',txt:'#26332a',txk:'#3d6448'}},
    {k:'pudina',n:'Pudina',desc:'Mint and sea-glass papers',c:{ground:'#dbe9e3',sheet:'#fbfdfb',ink:'#1d3830',accent:'#256652',gold:'#9fbcae',pagefg:'#1d3830',wall:'#eef6f2',t1:'#cfe6dc',t2:'#a7d2c1',t3:'#76b49d',t4:'#3f8a72',fl:'#fdfbf3',frame:'#dcebe4',txt:'#1d3830',txk:'#256652'}},
    {k:'pic',n:'Pic',desc:'Peach and apricot papers with cream melur',c:{ground:'#f0dfd0',sheet:'#fffaf5',ink:'#45291f',accent:'#9b4a2b',gold:'#d2a074',pagefg:'#45291f',wall:'#fcf1e7',t1:'#f8dcc6',t2:'#f1c0a0',t3:'#e29c77',t4:'#bf6e4a',fl:'#fffaf0',frame:'#f2e3d6',txt:'#45291f',txk:'#9b4a2b'}},
    {k:'lavender',n:'Lavender',desc:'Lilac to violet papers',c:{ground:'#e3ddee',sheet:'#fdfbff',ink:'#2a2440',accent:'#56478a',gold:'#b3a6d2',pagefg:'#2a2440',wall:'#f4f1fa',t1:'#e0d9ef',t2:'#c8bce4',t3:'#a594cf',t4:'#7564a8',fl:'#fdfaf2',frame:'#e6e0f0',txt:'#2a2440',txk:'#56478a'}},
    {k:'langit',n:'Langit',desc:'Sky blue to deep cornflower papers',c:{ground:'#dae5ef',sheet:'#fbfdff',ink:'#1c2a3d',accent:'#2c5a86',gold:'#9fb8d2',pagefg:'#1c2a3d',wall:'#f0f5fa',t1:'#d5e4f1',t2:'#b2cde6',t3:'#86acd3',t4:'#4f7db0',fl:'#fdfbf3',frame:'#dde8f1',txt:'#1c2a3d',txk:'#2c5a86'}},
    {k:'mentega',n:'Mentega',desc:'Butter to ochre papers',c:{ground:'#eee6cc',sheet:'#fffef8',ink:'#36301c',accent:'#6a5714',gold:'#cdb46a',pagefg:'#36301c',wall:'#fbf7e6',t1:'#f3e9bf',t2:'#e8d690',t3:'#d1b862',t4:'#a88a35',fl:'#fffdf4',frame:'#f1eacf',txt:'#36301c',txk:'#665312'}},
    {k:'blush',n:'Blush',desc:'Blush to rose papers with cream melur',c:{ground:'#f1e0e3',sheet:'#fffafa',ink:'#3b262c',accent:'#93445c',gold:'#d5a6b2',pagefg:'#3b262c',wall:'#fcf2f3',t1:'#f6dce1',t2:'#eebfc9',t3:'#dc98a9',t4:'#b86880',fl:'#fffaf2',frame:'#f3e3e6',txt:'#3b262c',txk:'#93445c'}},
    {k:'senja',n:'Senja',desc:'Dusk: indigo papers, the wall palest, cream melur',c:{ground:'#1c1d33',sheet:'#fbf6ee',ink:'#2a2838',accent:'#4a3f7a',gold:'#c7a96a',pagefg:'#f1eadf',wall:'#4a4d84',t1:'#3a3d6f',t2:'#2d2f5c',t3:'#232449',t4:'#171830',fl:'#efe3cf',frame:'#232440',txt:'#f8f2e6',txk:'#fbe2b8'}},
  ]});
