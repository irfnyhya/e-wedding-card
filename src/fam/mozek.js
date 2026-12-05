/* mozek: the polished terrazzo (mozek) floor of an old Malaysian house. Three pours of cement and marble chips,
   a dark border band, a pale field and a cream medallion with chamfered corners, are kept apart by brass divider
   strips; a brass compass star is set into the field above. The names are on the medallion.
   Cover: tap the brass plate "Buka Jemputan" and the slab slides down out of the frame like a tile lifted out.
   Page: the field and medallion again, a brass plate leading to the details.
   Skin: medallion cards with chamfered brass-strip borders on the dark band. */
needFont('Instrument+Serif:ital@0;1');
const zF=v=>(+v).toFixed(1);
// a tile of marble chips (irregular polygons), drawn white for use as a mask
function zChips(seed,n,min,max,S=240){const r=rng(seed);let d='';
  for(let i=0;i<n;i++){const cx=r()*S,cy=r()*S,sz=min+Math.pow(r(),2.2)*(max-min),k=4+Math.floor(r()*4),rot=r()*6.28;let p='';
    for(let j=0;j<k;j++){const a=rot+j/k*Math.PI*2+(r()-.5)*.7,rr=sz*(.55+r()*.5);p+=(j?'L':'M')+zF(cx+Math.cos(a)*rr)+' '+zF(cy+Math.sin(a)*rr*(.7+r()*.3))}
    d+=p+'Z';
    // repeat across the tile edges so the tile wraps without seams
    if(cx<max||cx>S-max||cy<max||cy>S-max)[[S,0],[-S,0],[0,S],[0,-S]].forEach(([dx,dy])=>{d+=p.replace(/(-?[\d.]+) (-?[\d.]+)/g,(m,x,y)=>zF(+x+dx)+' '+zF(+y+dy))+'Z'})}
  return K.uri(`<svg ${NS} viewBox="0 0 ${S} ${S}"><path fill="#fff" d="${d}"/></svg>`)}
let zT=null;
const zTiles=()=>zT||(zT={a:zChips(3,260,1.6,9),b:zChips(11,380,1.2,6),c:zChips(23,520,.7,3.6),f:zChips(41,260,.5,2.2)});
// a pour: base cement plus three layers of chips and the polish
const zPour=(cls,base,fine)=>{const t=zTiles();return `<div class="mzk-pour ${cls}" style="--zb:${base};--ta:${t.a};--tb:${t.b};--tc:${t.c};--tf:${t.f}">${fine?'<i class="mzk-ch kf"></i>':'<i class="mzk-ch ka"></i><i class="mzk-ch kb"></i><i class="mzk-ch kc"></i>'}<i class="mzk-pol"></i></div>`};
// the brass compass star set into the field
const Z_STAR=`<svg class="mzk-star" viewBox="-50 -50 100 100" aria-hidden="true"><g class="mzk-br">
  <path d="${K.star(8,46,19)}"/><path d="${K.star(8,30,13)}" class="t"/><circle r="9"/><circle r="4" class="t"/></g>
  <path d="M0 -46V46M-46 0H46M-32.5 -32.5L32.5 32.5M32.5 -32.5L-32.5 32.5" class="mzk-hair"/></svg>`;
const Z_DIA=K.uri(`<svg ${NS} viewBox="0 0 120 14"><path d="M0 7H48M72 7H120" stroke="#000" stroke-width="1.4"/><path d="M60 1l6 6-6 6-6-6z"/><circle cx="44" cy="7" r="1.8"/><circle cx="76" cy="7" r="1.8"/></svg>`);
const zMed=(inner,cls='')=>`<div class="mzk-strip ${cls}"><div class="mzk-medin">${zPour('pm','var(--sheet)',1)}${inner||''}</div></div>`;
FAMILY({key:'mozek',name:'Mozek',meaning:'Terrazzo floor',
  blurb:'A polished terrazzo floor from an old Malaysian house: a dark border, a pale field and a cream medallion with chamfered corners, kept apart by brass strips. The slab slides away to open.',
  fonts:{d:"'Jost', sans-serif",s:"'Instrument Serif', serif",b:"'Jost', sans-serif"},ms:1200,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',c=th.c;
    return `<section class="page pg-mozek" style="--fb:${c.fb};--zA:${c.A};--zB:${c.B};--zC:${c.C};--zdia:${Z_DIA}">
      ${zPour('pb','var(--ground)')}<div class="mzk-fstrip">${zPour('pf','var(--fb)')}</div>
      ${zMed(`<div class="mzk-ptxt">${Z_STAR}
        <p class="mzk-k kicker">${ev(o,L)}</p>
        <h1 class="mzk-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <i class="mzk-dia"></i>
        <p class="mzk-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="mzk-ven">${esc(o.hijri)}</p>`:''}${o.venue?`<p class="mzk-ven">${esc(o.venue)}</p>`:''}
        <a class="mzk-plate" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div>`,'mzk-pmed reveal')}</section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',c=th.c;
    return `<div class="cover cv-mozek" style="--fb:${c.fb};--zA:${c.A};--zB:${c.B};--zC:${c.C};--zdia:${Z_DIA}"><div class="mzk-slab">
      ${zPour('pb','var(--ground)')}<div class="mzk-fstrip">${zPour('pf','var(--fb)')}</div>
      ${Z_STAR}${zMed('<i class="mzk-hline"></i>','mzk-cmed')}
      <div class="mzk-txt">
        <p class="mzk-k">${ev(o,L)}</p>
        <p class="mzk-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>
        <i class="mzk-dia"></i>
        <p class="mzk-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p>
        ${o.venue?`<p class="mzk-ven">${esc(o.venue)}</p>`:''}
      </div>
      ${guest?`<p class="mzk-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<div class="mzk-foot"><${tag} class="mzk-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div></div>`},
  skin(el,o,th,L){K.cards(el);const c=th.c,t=zTiles();
    [['--fb',c.fb],['--zA',c.A],['--zB',c.B],['--zC',c.C],['--zdia',Z_DIA],['--ta',t.a],['--tb',t.b],['--tc',t.c],['--tf',t.f]].forEach(([k,v])=>el.style.setProperty(k,v));
    const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'pudina',n:'Pudina',desc:'Mint terrazzo, a green border, cream medallion',c:{ground:'#3d6856',fb:'#cfe2d5',sheet:'#f4efe4',ink:'#22302a',accent:'#2c5444',gold:'#c4a35e',pagefg:'#f2f4ef',A:'#2c4a3d',B:'#87a996',C:'#ffffff'}},
    {k:'jambu',n:'Jambu',desc:'Rose terrazzo with a clay-pink border',c:{ground:'#96585a',fb:'#ecd3cd',sheet:'#f9f0ea',ink:'#3a2526',accent:'#7f3c41',gold:'#c2a062',pagefg:'#fff6f2',A:'#6b3236',B:'#c89a94',C:'#fffaf6'}},
    {k:'kelabu',n:'Kelabu',desc:'Grey terrazzo with a charcoal border',c:{ground:'#505357',fb:'#d9d8d3',sheet:'#f3f2ee',ink:'#25272a',accent:'#34373b',gold:'#c0a160',pagefg:'#f2f2ef',A:'#2c2e31',B:'#9b9a95',C:'#ffffff'}},
    {k:'kunyit',n:'Kunyit',desc:'Ochre terrazzo with a turmeric border',c:{ground:'#8d6221',fb:'#e9d5a6',sheet:'#f8f0dd',ink:'#33260f',accent:'#6e4813',gold:'#b58a3c',pagefg:'#fff8ea',A:'#5a3c10',B:'#c39b55',C:'#fffaf0'}},
    {k:'laut',n:'Laut',desc:'Sea-green terrazzo with a deep teal border',c:{ground:'#28625e',fb:'#bdd8d2',sheet:'#eff5f2',ink:'#173230',accent:'#1d4f4b',gold:'#c3a45f',pagefg:'#eef6f4',A:'#163f3c',B:'#6fa39a',C:'#ffffff'}},
    {k:'nila',n:'Nila',desc:'White terrazzo with navy chips and border',c:{ground:'#22355a',fb:'#efeee9',sheet:'#fbfaf7',ink:'#1c2438',accent:'#22355a',gold:'#c4a865',pagefg:'#eef1f7',A:'#22355a',B:'#8d9bb6',C:'#c8ccd6'}},
    {k:'terakota',n:'Terakota',desc:'Terracotta terrazzo with a brick-red border',c:{ground:'#9a4b2b',fb:'#e8c6ad',sheet:'#f8ece2',ink:'#3a2014',accent:'#86391c',gold:'#c09a5a',pagefg:'#fff4ec',A:'#652a14',B:'#cf8b63',C:'#fff6ee'}},
    {k:'hitam',n:'Hitam',desc:'Black terrazzo with brass and pale chips',c:{ground:'#121212',fb:'#2c2b29',sheet:'#1f1e1c',ink:'#efe6cf',accent:'#e9d7a8',gold:'#cfab5a',pagefg:'#efe6cf',A:'#050505',B:'#6c6760',C:'#d9cfb8'}},
  ]});
