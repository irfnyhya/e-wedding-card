/* rotan: a cabinet panel of Vienna cane webbing (the open octagonal weave) set in a bent-rattan frame with wrapped corners.
   Behind it lies a cream card; through an oval hoop of cane in the middle of the webbing the names show, the weave's shadow
   falls on the card through every opening. A linen tag on a cord hangs from the bottom rail with the guest's name and the button.
   Cover: tap "Buka Jemputan" and the cane panel swings up on its top edge like a cabinet door.
   Page: the cream card, framed by a band of cane, with the linen tag tied to its corner.
   Skin: cream cards with a strip of cane webbing across the top and soft serif italic headings. */
needFont('Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600');
needFont('Jost:wght@300;400;500');
const rF=v=>(+v).toFixed(1);
let rN=0;
// one 14px tile of Vienna cane: paired horizontals and verticals, two diagonals; each strand a dark edge, the cane, a highlight
const rTile=(id,s)=>{const h=s/2,str=(d,w)=>`<path d="${d}" class="rt-e" stroke-width="${w+1.1}"/><path d="${d}" class="rt-c" stroke-width="${w}"/><path d="${d}" class="rt-h" stroke-width="${rF(w*.32)}" transform="translate(-.35 -.35)"/>`;
  const H=`M-2 -1.3H${s+2}M-2 1.3H${s+2}M-2 ${s-1.3}H${s+2}M-2 ${s+1.3}H${s+2}`,V=`M-1.3 -2V${s+2}M1.3 -2V${s+2}M${s-1.3} -2V${s+2}M${s+1.3} -2V${s+2}`;
  const D1=`M${h-2} -2L${s+2} ${h+2}M-2 ${h-2}L${h+2} ${s+2}`,D2=`M-2 ${h+2}L${h+2} -2M${h-2} ${s+2}L${s+2} ${h-2}`;
  return `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${s}" height="${s}"><g fill="none">${str(D1,1.7)}${str(V,1.6)}${str(D2,1.7)}${str(H,1.6)}</g></pattern>`};
// the bent-rattan rod: dark edge, cane, a round highlight, node rings
const rRod=(d,w,cls='')=>`<g class="rt-rod ${cls}" fill="none"><path d="${d}" class="rt-e" stroke-width="${w+2}"/><path d="${d}" class="rt-c" stroke-width="${w}"/><path d="${d}" class="rt-s" stroke-width="${rF(w*.45)}" transform="translate(${rF(w*.18)} ${rF(w*.2)})"/>
  <path d="${d}" class="rt-h" stroke-width="${rF(w*.22)}" transform="translate(${rF(-w*.18)} ${rF(-w*.2)})"/><path d="${d}" class="rt-node" stroke-width="${w}" stroke-dasharray="1.4 74"/></g>`;
// cane wrapping: a few turns of binding across the rod at (x,y), rod running at angle a
const rWrap=(x,y,a,w)=>{let s='';for(let i=-3;i<=3;i++)s+=`<path d="M${rF(i*2.1)} ${rF(-w/2-1)}V${rF(w/2+1)}" class="rt-w" stroke-width="1.8"/>`;return `<g transform="translate(${x} ${y}) rotate(${a})" fill="none">${s}</g>`};
function rPanel(W,H,R,ov){const u=++rN,rect=`M${R} 8H${W-R}Q${W-8} 8 ${W-8} ${R}V${H-R}Q${W-8} ${H-8} ${W-R} ${H-8}H${R}Q8 ${H-8} 8 ${H-R}V${R}Q8 8 ${R} 8Z`;
  const [cx,cy,rx,ry]=ov,oval=`M${cx-rx} ${cy}a${rx} ${ry} 0 1 0 ${2*rx} 0a${rx} ${ry} 0 1 0 ${-2*rx} 0Z`;
  return `<svg class="rtn-panel" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs>${rTile('rc'+u,14)}
    <mask id="rm${u}"><rect width="${W}" height="${H}" fill="#000"/><path d="${rect}" fill="#fff"/><path d="${oval}" fill="#000"/></mask></defs>
    <g mask="url(#rm${u})" class="rt-web"><rect width="${W}" height="${H}" fill="url(#rc${u})"/></g>
    <path d="${oval}" class="rt-lip" fill="none" stroke-width="14"/>
    ${rRod(oval,9,'hoop')}${rWrap(cx,cy-ry,0,9)}${rWrap(cx,cy+ry,0,9)}${rWrap(cx-rx,cy,90,9)}${rWrap(cx+rx,cy,90,9)}
    ${rRod(rect,15,'frame')}${[[R,8,0],[W-R,8,0],[R,H-8,0],[W-R,H-8,0],[8,R,90],[W-8,R,90],[8,H-R,90],[W-8,H-R,90]].map(([x,y,a])=>rWrap(x,y,a,15)).join('')}</svg>`}
let rC=null;const rCover=()=>rC||(rC=rPanel(340,560,44,[170,268,126,174]));
const rStrip=()=>{const u='s';return K.uri(`<svg ${NS} width="56" height="28" viewBox="0 0 56 28"><defs>${rTile('t',14)}<style>.rt-e{stroke:#5a3c1c}.rt-c{stroke:#d2ae72}.rt-h{stroke:#fff3d6}</style></defs><rect width="56" height="28" fill="url(#t)"/></svg>`)};
let rS=null;
const rV=c=>`--cane:${c.cane};--cdk:${c.cdk};--tag:${c.tag}`;
FAMILY({key:'rotan',name:'Rotan',meaning:'Cane webbing',
  blurb:'A panel of Vienna cane webbing in a bent-rattan frame, a cream card showing through an oval hoop, and a linen tag on a cord. The cane panel swings up like a cabinet door to open.',
  fonts:{d:"'Jost', sans-serif",s:"'Fraunces', serif",b:"'Fraunces', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-rotan" style="${rV(th.c)}"><div class="rtn-pcard reveal"><i class="rtn-band t"></i><i class="rtn-band b"></i>
        ${o.bismillah?'<p class="rtn-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <p class="rtn-k kicker">${ev(o,L)}</p>
        <h1 class="rtn-names">${esc(n1)}<i>&amp;</i>${esc(n2)}</h1>
        <p class="rtn-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="rtn-hj">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="rtn-ven">${esc(o.venue)}</p>`:''}</div>
      <a class="rtn-ptag reveal d2" data-go="when" href="#"><i class="rtn-cord"></i><span>${en?'Event details':'Maklumat Majlis'}</span></a></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-rotan" style="${rV(th.c)}"><i class="rtn-wall"></i>
      <div class="rtn-cab"><i class="rtn-card"></i>
        <div class="rtn-door">${rCover()}</div>
        <div class="rtn-txt"><p class="rtn-k">${ev(o,L)}</p><p class="rtn-names">${esc(n1)}<i>&amp;</i>${esc(n2)}</p><p class="rtn-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div></div>
      <div class="rtn-tagw"><i class="rtn-cord"></i><div class="rtn-tag">${guest?`<p class="rtn-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="rtn-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div></div>`},
  skin(el,o,th,L){K.cards(el);const c=th.c;['cane','cdk','tag'].forEach(k=>el.style.setProperty('--'+k,c[k]));el.style.setProperty('--rstrip',rS||(rS=rStrip()));
    const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'asli',n:'Rotan Asli',desc:'Natural cane on a cream wall',c:{ground:'#e8dfcd',sheet:'#fbf6ea',ink:'#3a2c1c',accent:'#6b4a22',gold:'#b08d55',pagefg:'#3a2c1c',cane:'#d7b47a',cdk:'#6e4c22',tag:'#ece2cc'}},
    {k:'hitam',n:'Rotan Hitam',desc:'Black lacquered cane on stone',c:{ground:'#e3ded6',sheet:'#fcfaf5',ink:'#2a2622',accent:'#2a2622',gold:'#8c7a62',pagefg:'#2a2622',cane:'#3a332d',cdk:'#0d0b0a',tag:'#e9e3d7'}},
    {k:'sage',n:'Sage',desc:'Natural cane on a sage wall',c:{ground:'#cbd4c1',sheet:'#fbfbf4',ink:'#2b3328',accent:'#4a6343',gold:'#a8935f',pagefg:'#2b3328',cane:'#d4b57e',cdk:'#6a4d26',tag:'#e7e4d2'}},
    {k:'terakota',n:'Terakota',desc:'Honey cane on a terracotta wall',c:{ground:'#d49b7c',sheet:'#fdf6ee',ink:'#3a2418',accent:'#8a3e22',gold:'#b5844c',pagefg:'#2e1a10',cane:'#dcb97f',cdk:'#6e4320',tag:'#efe3d0'}},
    {k:'zaitun',n:'Zaitun',desc:'Pale cane on deep olive',c:{ground:'#4f5535',sheet:'#fbf8ec',ink:'#2e3020',accent:'#55602f',gold:'#b8a066',pagefg:'#f1efdf',cane:'#dbbd84',cdk:'#6a5027',tag:'#e9e3cc'}},
    {k:'jambu',n:'Jambu',desc:'Light cane on a blush wall',c:{ground:'#ecd5cd',sheet:'#fffaf7',ink:'#442e2c',accent:'#80444b',gold:'#bf9a7a',pagefg:'#442e2c',cane:'#dfc28d',cdk:'#77562c',tag:'#f1e6de'}},
    {k:'nila',n:'Biru Dakwat',desc:'Natural cane on ink blue',c:{ground:'#21304a',sheet:'#fbf7ee',ink:'#232b3c',accent:'#2b3f68',gold:'#c5a368',pagefg:'#eef0f4',cane:'#dcbc80',cdk:'#6a4c24',tag:'#e8e2d2'}},
    {k:'walnut',n:'Walnut',desc:'Walnut-stained cane on dark wood',c:{ground:'#36271d',sheet:'#fbf5e9',ink:'#33251a',accent:'#6a4426',gold:'#b8905a',pagefg:'#f2e8d8',cane:'#93633a',cdk:'#2e1c0e',tag:'#e6dcc6'}},
  ]});
