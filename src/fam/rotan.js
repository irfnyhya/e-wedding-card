/* rotan (round 12, redrawn): rattan furniture drawn flat in fine line, the weave and the bent rods making the card.
   Every drawing keeps the parts a rattan maker uses: Vienna cane webbing (paired horizontals and verticals, two
   diagonals, octagonal holes), bent rods drawn as outlined tubes with a node mark every so often, and cane bindings
   wrapped round each joint.
   Three layouts, spread over light and dark colourways:
     kerusi  the back of a bentwood cane chair: a double hoop of rod, webbing inside, and an oval medallion left open
             in the cane, held by four spokes, with the names written in it;
     pintu   a rattan cabinet door: a rod frame, an arched cane panel above a crossbar, a small bound porthole with the
             day of the month, and the wording set flush left on the plain panel below;
     gelung  a single rod running round the card that curls into bound loops at the corners, with a cluster of loops
             at the head, the largest one caned.
   Cover: tap "Buka Jemputan"; the rattan lifts a little and the card fades into the opened page.
   Skin: paper cards edged with a thin rod and bound at the corners, each heading under a small caned ring. */
needFont('Alex+Brush');
needFont('EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500');
const rLay=th=>th.c.lay||'kerusi';
/* one tile of Vienna cane in fine line: each strand is an outlined band (line colour, then the cane fill inside).
   Drawn diagonal, vertical pair, diagonal, horizontal pair, so the later strands lie over the earlier ones. */
const rTile=(ln,fl)=>{const s=22,h=s/2,g=2.3;
  const band=(d,w)=>`<path d="${d}" stroke="${ln}" stroke-width="${w+1.4}"/><path d="${d}" stroke="${fl}" stroke-width="${w}"/>`;
  const H=`M-2 ${-g}H${s+2}M-2 ${g}H${s+2}M-2 ${s-g}H${s+2}M-2 ${s+g}H${s+2}`,V=`M${-g} -2V${s+2}M${g} -2V${s+2}M${s-g} -2V${s+2}M${s+g} -2V${s+2}`;
  const D1=`M${h-3} -3L${s+3} ${h+3}M-3 ${h-3}L${h+3} ${s+3}`,D2=`M-3 ${h+3}L${h+3} -3M${h-3} ${s+3}L${s+3} ${h-3}`;
  return `<svg ${NS} width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><g fill="none" stroke-linecap="butt">${band(D1,1.1)}${band(V,1.4)}${band(D2,1.1)}${band(H,1.4)}</g></svg>`};
const rC={};
const rWeb=c=>{const k=c.ln+c.fl;return rC[k]||(rC[k]=K.uri(rTile(c.ln,c.fl)))};
/* masks, drawn in a 100x100 box stretched to the element */
const rMask=d=>K.uri(`<svg ${NS} viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${d}" fill="#000" fill-rule="evenodd"/></svg>`);
/* kerusi: the chair back. Outer hoop, inner hoop (the cane is laced to it), the medallion and the spokes */
const rkOut='M8 100V34C8 12 28 3 50 3C72 3 92 12 92 34V100',rkIn='M11.5 100V34.6C11.5 14.4 29 5.4 50 5.4C71 5.4 88.5 14.4 88.5 34.6V100';
const rkMed=[50,48,33,22.5];
const rkEll=([cx,cy,rx,ry])=>`M${cx-rx} ${cy}A${rx} ${ry} 0 1 0 ${cx+rx} ${cy}A${rx} ${ry} 0 1 0 ${cx-rx} ${cy}Z`;
const rkWebMask=rMask(rkIn+'Z'+rkEll(rkMed));
/* pintu: the arch of the cane panel */
const rpArch='M0 100V44C0 17 22 0 50 0C78 0 100 17 100 44V100';
const rpWebMask=rMask(rpArch+'Z');
const rV=c=>`--rln:${c.ln};--rfl:${c.fl};--rnm:${c.nm};--rlab:${c.lab};--rweb:${rWeb(c)};--rpbl:${parseInt(c.ground.slice(1,3),16)<128?'multiply':'soft-light'};--rkmask:${rkWebMask};--rpmask:${rpWebMask}`;
/* a rod: a line-coloured band with the cane inside, and a node mark every so often */
const rRod=(d,cls='')=>`<path class="r0 ${cls}" d="${d}"/><path class="r1 ${cls}" d="${d}"/><path class="r2 ${cls}" d="${d}"/>`;
/* a binding wrapped round a joint, placed in % of its box; v = across a vertical rod */
const rBd=(x,y,v,cls='')=>`<i class="rtn-bd${v?' v':''}${cls?' '+cls:''}" style="left:${x}%;top:${y}%"></i>`;
const rKerusi=()=>{const [cx,cy,rx,ry]=rkMed,t=cy-ry,b=cy+ry,l=cx-rx,r=cx+rx;
  return `<div class="rtn-chair" aria-hidden="true"><i class="rtn-web"></i>
    <svg class="rtn-rods" viewBox="0 0 100 100" preserveAspectRatio="none">
      ${rRod(`M50 5.4V${t}M50 ${b}V97M11.5 ${cy}H${l}M${r} ${cy}H88.5`,'sp')}
      ${rRod('M4 97H96','seat')}${rRod(rkIn)}${rRod(rkOut)}${rRod(rkEll(rkMed),'med')}
      <path class="hl" d="${rkEll([cx,cy,rx-1.6,ry-1.3])}"/></svg>
    ${rBd(50,6,0)}${rBd(50,t-.6,0)}${rBd(50,b+.6,0)}${rBd(50,96.4,0)}${rBd(12.4,cy,1)}${rBd(l-.4,cy,1)}${rBd(r+.4,cy,1)}${rBd(87.6,cy,1)}${rBd(9.7,97,1,'s')}${rBd(90.3,97,1,'s')}</div>`};
/* pintu: the frame rods are CSS; the arch rod and the crossbar are drawn */
const rPintu=(o)=>{const d=o.date?new Date(o.date+'T00:00:00'):null,ok=d&&!isNaN(d);
  return `<div class="rtn-door" aria-hidden="true"><i class="rtn-st t"></i><i class="rtn-st b"></i><i class="rtn-st l"></i><i class="rtn-st r"></i>
    <div class="rtn-arch"><i class="rtn-web"></i><svg class="rtn-rods" viewBox="0 0 100 100" preserveAspectRatio="none">${rRod(rpArch)}</svg><svg class="rtn-rods rtn-xb" viewBox="0 0 100 100" preserveAspectRatio="none">${rRod('M0 100H100','seat')}</svg>
      <span class="rtn-port">${ok?`<b>${d.getDate()}</b><small>${esc(MONTHS[o.lang==='en'?'en':'ms'][d.getMonth()].slice(0,3))}</small>`:''}</span></div>
    <i class="rtn-cj tl"></i><i class="rtn-cj tr"></i><i class="rtn-cj bl"></i><i class="rtn-cj br"></i><i class="rtn-pn"></i></div>`};
/* gelung: corner curls (100px squares, rod centre 18px in) and the cluster of loops at the head */
const rLoopCorner=`<svg viewBox="0 0 100 100">${rRod('M101 18H30A12 12 0 0 0 18 30V101')}${rRod('M54 18A12 12 0 1 1 54 42A12 12 0 1 1 54 18','lp')}${rRod('M18 54A12 12 0 1 0 42 54A12 12 0 1 0 18 54','lp')}
  <g class="wr"><rect x="49.5" y="13.5" width="9" height="12" rx="1.6"/><path d="M51.3 13.5V25.5M53.1 13.5V25.5M54.9 13.5V25.5M56.7 13.5V25.5"/><rect x="12.5" y="49.5" width="12" height="9" rx="1.6"/><path d="M12.5 51.3H24.5M12.5 53.1H24.5M12.5 54.9H24.5M12.5 56.7H24.5"/></g></svg>`;
const rLoopHead=cl=>`<div class="rtn-head ${cl}" aria-hidden="true"><i class="rtn-web"></i><svg viewBox="0 0 160 80">${rRod('M-1 18H161')}
  ${rRod('M80 18A26 26 0 1 1 80 70A26 26 0 1 1 80 18','lp')}${rRod('M42 18A12 12 0 1 1 42 42A12 12 0 1 1 42 18','lp')}${rRod('M118 18A12 12 0 1 1 118 42A12 12 0 1 1 118 18','lp')}
  <g class="wr">${[42,80,118].map(x=>`<rect x="${x-4.5}" y="13.5" width="9" height="11" rx="1.6"/><path d="M${x-2.7} 13.5V24.5M${x-.9} 13.5V24.5M${x+.9} 13.5V24.5M${x+2.7} 13.5V24.5"/>`).join('')}</g></svg></div>`;
const rGelung=()=>`<div class="rtn-loops" aria-hidden="true"><i class="rtn-hr t"></i><i class="rtn-hr b"></i><i class="rtn-vr l"></i><i class="rtn-vr r"></i>
  ${['tl','tr','bl','br'].map(k=>`<span class="rtn-cn ${k}">${rLoopCorner}</span>`).join('')}${rLoopHead('t')}${rLoopHead('b')}</div>`;
const rArt=(o,lay)=>lay==='pintu'?rPintu(o):lay==='gelung'?rGelung():rKerusi();
const rWhen=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';const l=o.lang==='en'?'en':'ms';
  return `<p class="rtn-when"><i>${esc(DAYS[l][d.getDay()])}</i><span>${d.getDate()} ${esc(MONTHS[l][d.getMonth()])} ${d.getFullYear()}</span></p>`};
/* each name on one line; --rnl (the longer name's length) lets the CSS shrink a long name to fit */
const rNames=(n1,n2,tag)=>`<${tag} class="rtn-names" style="--rnl:${Math.max(6,String(n1).length,String(n2).length)}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`;

FAMILY({key:'rotan',name:'Rotan',meaning:'Woven rattan',
  blurb:'Rattan in fine line: a caned chair back, a cane-panelled door, or a rod curled into loops.',
  fonts:{d:"'EB Garamond', serif",s:"'Alex Brush', cursive",b:"'EB Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=rLay(th);
    return `<section class="page pg-rotan rtn-${lay}" style="${rV(th.c)}">
      <div class="rtn-fold">${rArt(o,lay)}
        <div class="rtn-txt">
          <p class="rtn-k kicker reveal">${ev(o,L)}</p>
          <div class="reveal d1">${rNames(n1,n2,'h1')}</div>
          <div class="reveal d2">${rWhen(o)}</div>
          ${o.venue?`<p class="rtn-ven reveal d2">${esc(o.venue)}</p>`:''}
        </div></div>
      <div class="rtn-more">
        ${o.bismillah?'<p class="rtn-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="rtn-ring"></i>
        ${o.hijri?`<p class="rtn-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="rtn-tm">${tm}</p>`:''}
        <a class="rtn-btn" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=rLay(th);
    return `<div class="cover cv-rotan rtn-${lay}" style="${rV(th.c)}">${rArt(o,lay)}
      <div class="rtn-txt"><p class="rtn-k">${ev(o,L)}</p>${rNames(n1,n2,'p')}${rWhen(o)}</div>
      <div class="rtn-foot">${guest?`<p class="rtn-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="rtn-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+rV(th.c);const sc=$('.scroller',el),pg=$('.pg-rotan',el);
    const ph=$('.couple-ph.front',el),more=$('.rtn-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg&&sc.clientHeight>300)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the three layouts
  // ln = the line of the drawing, fl = the cane inside it, nm = the names, lab = the quieter wording
  themes:[
    {k:'asli',n:'Rotan Asli',desc:'Cream paper, a caned chair back in brown line',c:{show:1,lay:'kerusi',ground:'#f5eddc',sheet:'#fffaf0',ink:'#3a2a1a',accent:'#6e3f1c',gold:'#a8823f',pagefg:'#3a2a1a',ln:'#6b4522',fl:'#ecd8ad',nm:'#6a3a18',lab:'#6c5132'}},
    {k:'sage',n:'Sage',desc:'Sage paper, a rattan rod curled into loops',c:{show:1,lay:'gelung',ground:'#e6ebdc',sheet:'#fafbf4',ink:'#2a3227',accent:'#36502f',gold:'#8f7c46',pagefg:'#2a3227',ln:'#4e5d3a',fl:'#e7dcb4',nm:'#30492b',lab:'#4f5d40'}},
    {k:'jambu',n:'Jambu',desc:'Blush paper, a caned chair back in rose line',c:{lay:'kerusi',ground:'#f6e7e1',sheet:'#fffaf7',ink:'#43292a',accent:'#7a3440',gold:'#b48f72',pagefg:'#43292a',ln:'#7d4a45',fl:'#efd9c0',nm:'#77313d',lab:'#74504d'}},
    {k:'terakota',n:'Terakota',desc:'Peach paper, rattan loops in terracotta line',c:{lay:'gelung',ground:'#f4e2d2',sheet:'#fdf7f1',ink:'#3a2418',accent:'#86391e',gold:'#b5844c',pagefg:'#3a2418',ln:'#8a4524',fl:'#efd5ab',nm:'#80351b',lab:'#77462c'}},
    {k:'hitam',n:'Rotan Hitam',desc:'White paper, a cane door in black line',c:{show:1,lay:'pintu',ground:'#f4f1ea',sheet:'#fdfcf8',ink:'#24211d',accent:'#24211d',gold:'#8c7a62',pagefg:'#24211d',ln:'#24211d',fl:'#e6dfcf',nm:'#1f1c19',lab:'#4d463e'}},
    {k:'zaitun',n:'Zaitun',desc:'Olive, rattan loops in pale cane',c:{show:1,lay:'gelung',ground:'#30361f',sheet:'#fbf6e8',ink:'#2b2a1d',accent:'#4a5226',gold:'#c8ae70',pagefg:'#f1efdf',ln:'#dcc38c',fl:'#3d4429',nm:'#f0dfac',lab:'#d6c99c'}},
    {k:'nila',n:'Biru Dakwat',desc:'Ink blue, a caned chair back in pale cane',c:{show:1,lay:'kerusi',ground:'#18223a',sheet:'#fbf6ea',ink:'#232838',accent:'#2b3f78',gold:'#c5a368',pagefg:'#eef0f4',ln:'#dcc08a',fl:'#233050',nm:'#f0dcae',lab:'#d3c6a4'}},
    {k:'walnut',n:'Walnut',desc:'Walnut brown, a cane door in honey line',c:{show:1,lay:'pintu',ground:'#2a1d13',sheet:'#fbf3e6',ink:'#2d2218',accent:'#6a3c1a',gold:'#b8905a',pagefg:'#f2e8d8',ln:'#d8b47a',fl:'#38281b',nm:'#f0d29c',lab:'#d9c4a2'}},
  ]});
