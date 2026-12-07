/* limar: a length of Terengganu kain limar, weft-ikat silk whose motifs bleed softly along the weft, folded and pressed
   flat on a table. The near end of the cloth is turned back over itself, so the kepala (head panel) lies on top: deeper
   silk framed by fine gold weft stripes, the names set on it. A songket pucuk rebung border runs across the foot of the
   cloth above a short fringe, and a cream silk selvedge label is stitched over it with the guest's name.
   Cover: tap "Buka Jemputan" and the turned-back fold flips up and away. Page: the cloth laid out flat with a cream card on it.
   Skin: ivory silk cards with an ikat selvedge strip along the top and a pucuk rebung rule under each heading. */
const lmF=v=>(+v).toFixed(1);
// a stepped lozenge (ikat motifs are built from steps, one per bundle of tied threads)
const lmLoz=(cx,cy,R,step,fill)=>{let s='';for(let y=-R;y<R;y+=step){const w=Math.max(0,R-Math.abs(y+step/2))*.95;if(w>.4)s+=`<rect x="${lmF(cx-w)}" y="${lmF(cy+y)}" width="${lmF(w*2)}" height="${lmF(step-.35)}" fill="${fill}"/>`}return s};
// weft bleed: noise that changes fast down the cloth and slowly across it, shifting each row of weft sideways
const lmBleed=(id,sc)=>`<filter id="${id}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035 .55" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="${sc}" xChannelSelector="R" yChannelSelector="B"/><feGaussianBlur stdDeviation=".35 .05"/></filter>`;
const lmTile=(inner,w,h,f=3.2)=>K.uri(`<svg ${NS} viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs>${lmBleed('b',f)}<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}">${inner}</mask></defs><g filter="url(#b)"><rect width="${w}" height="${h}" fill="#fff" mask="url(#m)"/></g></svg>`);
// main motif (ivory): lattice of hollow stepped lozenges with an arrow-tip (pucuk) between them
const LM_W=44,LM_H=66;
const lmMain=()=>{let s='';
  const hollow=(cx,cy)=>lmLoz(cx,cy,17,3,'#fff')+lmLoz(cx,cy,12,3,'#000')+lmLoz(cx,cy,6,3,'#fff');
  s+=hollow(22,33);[[0,0],[44,0],[0,66],[44,66]].forEach(([x,y])=>s+=hollow(x,y));
  // small arrows on the side points
  [[0,33,1],[44,33,-1]].forEach(([x,y,d])=>{s+=`<path d="M${x} ${y-4}l${d*4} 4-${d*4} 4z" fill="#fff"/>`});
  return `<rect width="${LM_W}" height="${LM_H}" fill="#000"/>${s}`};
// second motif (gold/secondary colour): small stepped cores and dots between the lozenges
const lmSec=()=>`<rect width="${LM_W}" height="${LM_H}" fill="#000"/>${lmLoz(22,33,3.2,1.6,'#fff')}${[[22,0],[22,66],[0,33],[44,33]].map(([x,y])=>lmLoz(x,y,4.4,2.2,'#fff')).join('')}
  <g fill="#fff">${[[11,16.5],[33,16.5],[11,49.5],[33,49.5]].map(([x,y])=>`<rect x="${x-1.6}" y="${y-.7}" width="3.2" height="1.4"/>`).join('')}</g>`;
// songket border: pucuk rebung (bamboo shoot) triangles filled with a fine lattice, between gold weft stripes
const lmRebung=(w,h,dir=1)=>{const n=7,tw=w/n;let tri='',lat='';
  for(let i=0;i<n;i++){const x=i*tw,y0=dir>0?h*.86:h*.14,y1=dir>0?h*.14:h*.86;
    tri+=`<path d="M${lmF(x+2)} ${lmF(y0)}L${lmF(x+tw/2)} ${lmF(y1)}L${lmF(x+tw-2)} ${lmF(y0)}" fill="none" stroke="#fff" stroke-width="1.3"/>`;
    tri+=`<path d="M${lmF(x+6)} ${lmF(y0)}L${lmF(x+tw/2)} ${lmF(y1+(y0-y1)*.2)}L${lmF(x+tw-6)} ${lmF(y0)}" fill="none" stroke="#fff" stroke-width=".7"/>`;
    for(let k=1;k<5;k++){const yy=y0+(y1-y0)*k/5.6,hw=(tw/2-4)*(1-k/5.6);lat+=`<path d="M${lmF(x+tw/2-hw)} ${lmF(yy)}h${lmF(hw*2)}" stroke="#fff" stroke-width=".55" stroke-dasharray="1.2 1.4"/>`}
    tri+=`<path d="M${lmF(x+tw/2)} ${lmF(y1+(y0-y1)*.35)}l2.6 3.2-2.6 3.2-2.6-3.2z" fill="#fff"/>`;
    if(i<n)tri+=`<path d="M${lmF(x+tw)} ${lmF(y1)}l2.2 2.8-2.2 2.8-2.2-2.8z" fill="#fff"/>`}
  const st=[.03,.075,.925,.97].map(f=>`<rect x="0" y="${lmF(h*f-.6)}" width="${w}" height="1.2" fill="#fff"/>`).join('');
  const dots=`<path d="M0 ${lmF(dir>0?h*.9:h*.1)}H${w}" stroke="#fff" stroke-width="1.2" stroke-dasharray="0 3.4" stroke-linecap="round"/>`;
  return K.uri(`<svg ${NS} viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${st}${dots}${tri}<g fill="none">${lat}</g></svg>`)};
// kepala frame: gold weft stripes around a plain centre, a scatter of small bunga tabur in the corners
const lmKepala=()=>{const W=300,H=400;let s='';
  const fr=(i,w)=>`<rect x="${i}" y="${i}" width="${W-2*i}" height="${H-2*i}" fill="none" stroke="#fff" stroke-width="${w}"/>`;
  s+=fr(10,1.4)+fr(14,.6)+fr(26,.6)+fr(30,1.4);
  s+=`<rect x="20" y="20" width="${W-40}" height="${H-40}" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="0 4.5" stroke-linecap="round"/>`;
  const fl=(x,y,r)=>K.ring(4,r,x,y,Math.PI/4).map(([px,py])=>`<path d="M${lmF(px)} ${lmF(py-r*.55)}l${lmF(r*.4)} ${lmF(r*.55)}-${lmF(r*.4)} ${lmF(r*.55)}-${lmF(r*.4)}-${lmF(r*.55)}z"/>`).join('')+`<circle cx="${x}" cy="${y}" r="${lmF(r*.3)}"/>`;
  [[52,54],[W-52,54],[52,H-54],[W-52,H-54]].forEach(([x,y])=>s+=`<g fill="#fff">${fl(x,y,8)}</g>`);
  [[82,48],[48,84],[W-82,48],[W-48,84],[82,H-48],[48,H-84],[W-82,H-48],[W-48,H-84]].forEach(([x,y])=>s+=`<g fill="#fff">${fl(x,y,4)}</g>`);
  // corner brackets inside the stripes
  [[38,38,1,1],[W-38,38,-1,1],[38,H-38,1,-1],[W-38,H-38,-1,-1]].forEach(([x,y,a,b])=>s+=`<path d="M${x} ${y+b*26}V${y}H${x+a*26}" fill="none" stroke="#fff" stroke-width=".8"/>`);
  return K.uri(`<svg ${NS} viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${s}</svg>`)};
// rule for the skin: a row of tiny rebung between two hairlines
const LM_RULE=K.uri(`<svg ${NS} viewBox="0 0 160 16"><path d="M0 8H56M104 8H160" stroke="#000" stroke-width=".8"/>${[62,72,82,92].map(x=>`<path d="M${x} 13L${x+5} 3L${x+10} 13" fill="none" stroke="#000" stroke-width=".9"/>`).join('')}<circle cx="57" cy="8" r="1.3"/><circle cx="103" cy="8" r="1.3"/></svg>`);
let lmCache=null;
const lmVars=()=>lmCache||(lmCache=`--lm1:${lmTile(lmMain(),LM_W,LM_H)};--lm2:${lmTile(lmSec(),LM_W,LM_H,2.4)};--lmrb:${lmRebung(280,70,1)};--lmrt:${lmRebung(280,70,-1)};--lmk:${lmKepala()};--lmrule:${LM_RULE}`);
const lmT=c=>`;--fg:${c.fg};--m2:${c.m2};--deep:${c.deep};--ik:${c.ik||c.sheet}`;
const lmCloth=cls=>`<div class="lmr-cloth ${cls||''}"><i class="lmr-silk"></i><i class="lmr-ik"></i><i class="lmr-ik2"></i><i class="lmr-sheen"></i></div>`;
FAMILY({key:'limar',name:'Limar',meaning:'Terengganu ikat silk',
  blurb:'A folded length of Terengganu kain limar, its ikat motifs feathered along the weft, with the names set on the turned-back head panel and a songket border at its foot. The fold flips back to open.',
  fonts:{d:"'Cinzel', serif",s:"'Pinyon Script', cursive",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-limar" style="${lmVars()+lmT(th.c)}">${lmCloth('full')}<i class="lmr-pband top"></i><i class="lmr-pband bot"></i>
      <div class="lmr-card reveal">
        <p class="lmr-k kicker">${ev(o,L)}</p>
        <h1 class="lmr-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <i class="lmr-rule"></i>
        <p class="lmr-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="lmr-hj">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="lmr-ven">${esc(o.venue)}</p>`:''}
        <div class="lmr-links"><a href="#" data-go="when">${en?'Event details':'Maklumat Majlis'}</a>${o.x_rsvp?`<a href="#" data-go="rsvp">${en?'Reply':'Sahkan Kehadiran'}</a>`:''}</div>
      </div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-limar" style="${lmVars()+lmT(th.c)}"><i class="lmr-table"></i>
      <div class="lmr-body">${lmCloth()}<i class="lmr-band"></i><i class="lmr-fringe"></i>
        <div class="lmr-sel">${guest?`<p class="lmr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="lmr-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>
      <div class="lmr-flapw"><div class="lmr-flap"><div class="lmr-face">${lmCloth()}<div class="lmr-panel"><i class="lmr-back"></i><i class="lmr-kep"></i></div><i class="lmr-fold"></i></div><div class="lmr-under">${lmCloth()}</div></div></div>
      <div class="lmr-zone"><div class="lmr-txt"><p class="lmr-k">${ev(o,L)}</p><p class="lmr-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p><p class="lmr-d">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+lmVars()+lmT(th.c);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'merah',n:'Merah Emas',desc:'Red limar with ivory ikat and a gold songket foot, on dark teak',c:{ground:'#2b1d17',sheet:'#f8efdc',ink:'#33221c',accent:'#9c1f2a',gold:'#d2a650',pagefg:'#f3e6cf',fg:'#fbf1de',m2:'#d2a650',deep:'#6e121c'}},
    {k:'ungu',n:'Ungu Terung',desc:'Plum limar with ivory and rose ikat on dove grey',c:{ground:'#d9d3d6',sheet:'#fbf5ee',ink:'#33232f',accent:'#5e2350',gold:'#c3a05a',pagefg:'#33232f',fg:'#fbf1e8',m2:'#e39bb0',deep:'#3f1736'}},
    {k:'teal',n:'Hijau Laut',desc:'Sea-teal limar with ivory and coral ikat on sand',c:{ground:'#e6dccb',sheet:'#fcf7ec',ink:'#1f3232',accent:'#1f6366',gold:'#c39a4c',pagefg:'#1f3232',fg:'#f8f2e4',m2:'#e88d6a',deep:'#134447'}},
    {k:'kunyit',n:'Kunyit',desc:'Saffron limar with maroon ikat on cream linen',c:{ground:'#efe6d4',sheet:'#fff9ea',ink:'#3a2417',accent:'#d99a1e',gold:'#9b6a1c',pagefg:'#3a2417',fg:'#3d1d12',m2:'#7c1e22',deep:'#c07f10',ik:'#7c1e22'}},
    {k:'zamrud',n:'Zamrud',desc:'Emerald limar with ivory and gold ikat on dark wood',c:{ground:'#1d2420',sheet:'#f6f0df',ink:'#1e2b23',accent:'#16573f',gold:'#d0a853',pagefg:'#ece5d2',fg:'#f8f1de',m2:'#d0a853',deep:'#0d3a29'}},
    {k:'nila',n:'Nila',desc:'Indigo limar with ivory and gold ikat on slate',c:{ground:'#232a38',sheet:'#f6f2e7',ink:'#1f2638',accent:'#253a6e',gold:'#cfaa5c',pagefg:'#ebe6da',fg:'#f6f1e4',m2:'#cfaa5c',deep:'#17264d'}},
    {k:'jambu',n:'Jambu',desc:'Rose limar with ivory and wine ikat on blush linen',c:{ground:'#f1e1dc',sheet:'#fff8f4',ink:'#42262b',accent:'#c0607a',gold:'#b88a52',pagefg:'#42262b',fg:'#fff6f2',m2:'#7d2238',deep:'#9b4560'}},
    {k:'hitam',n:'Hitam',desc:'Black limar with gold and ivory ikat on charcoal',c:{ground:'#3a3633',sheet:'#f4eee0',ink:'#211d1a',accent:'#1a1716',gold:'#d4ad5c',pagefg:'#efe8d8',fg:'#f3e9d2',m2:'#d4ad5c',deep:'#0c0b0a',ik:'#d9cfb8'}},
  ]});
