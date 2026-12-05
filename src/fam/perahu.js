/* perahu: the prow of a painted Terengganu perahu besar in side view: a tall bangau board rising from the stem, painted in
   folk colours with a vine of awan larat curls inside a yellow carved edge, the hull banded rail by rail (a lozenge strake,
   a strake of painted flowers, a waterline stripe) riding a stylised sea of scalloped swells. The sky is plain paper with a
   pale cut-paper sun behind the board. The guest's name is painted on a cartouche on the hull.
   Cover: tap "Buka Jemputan" and the boat glides out to the right. Page: a painted panel with the bangau standing beside it.
   Skin: paper cards with a painted rail at the top and a scalloped swell at the foot, headings between two painted curls. */
needFont('Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600');
const pF=n=>(+n).toFixed(1);
// the sheer of the hull: a quadratic from the stern (off the left edge) rising to the stem
const pSh=[[-30,292],[170,316],[330,264]];
const pAt=(t,dy=0)=>{const u=1-t;return[u*u*pSh[0][0]+2*u*t*pSh[1][0]+t*t*pSh[2][0],u*u*pSh[0][1]+2*u*t*pSh[1][1]+t*t*pSh[2][1]+dy]};
const pBand=(d0,d1,fill)=>`<path d="M${pSh[0][0]} ${pSh[0][1]+d0}Q${pSh[1][0]} ${pSh[1][1]+d0} ${pSh[2][0]} ${pSh[2][1]+d0}L${pSh[2][0]} ${pSh[2][1]+d1}Q${pSh[1][0]} ${pSh[1][1]+d1} ${pSh[0][0]} ${pSh[0][1]+d1}Z" style="fill:var(${fill})"/>`;
const pLine=(dy,st,w,extra='')=>`<path d="M${pSh[0][0]} ${pSh[0][1]+dy}Q${pSh[1][0]} ${pSh[1][1]+dy} ${pSh[2][0]} ${pSh[2][1]+dy}" fill="none" style="stroke:var(${st})" stroke-width="${w}" ${extra}/>`;
const HULL='M-30 290Q170 314 330 262C346 256 356 260 358 268C354 306 338 344 300 380L-30 394Z';
// a painted flower with curling leaves (local units), for the main strake
const pFlower=(x,y,a)=>`<g transform="translate(${pF(x)} ${pF(y)}) rotate(${pF(a)})">
  <path d="M-14 2c-4-8 2-14 8-10M14 2c4-8-2-14-8-10" fill="none" style="stroke:var(--p3)" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M-15 6c-6 2-10-2-8-6M15 6c6 2 10-2 8-6" fill="none" style="stroke:var(--p3)" stroke-width="1.2" stroke-linecap="round"/>
  ${[0,72,144,216,288].map(r=>`<ellipse cx="0" cy="-4.6" rx="2.9" ry="4.6" transform="rotate(${r})" style="fill:var(--sheet)"/>`).join('')}<circle r="2.3" style="fill:var(--p1)"/><circle r="2.3" fill="none" stroke="#000" stroke-opacity=".35" stroke-width=".4"/></g>`;
// the bangau board: body, a painted vine inside a carved yellow edge, and a big curl at the top
const BANGAU='M310 284C314 214 316 156 324 108C330 70 344 40 364 22C371 16 378 13 385 13L390 30C374 44 364 72 360 108C354 160 356 222 360 278Z';
const pCurl=(x,y,s,a,col)=>`<path d="M0 0c0-9 12-12 15-4s-4 13-9 9-1-9 3-6" transform="translate(${pF(x)} ${pF(y)}) rotate(${a}) scale(${s})" fill="none" style="stroke:var(${col})" stroke-width="${pF(1.5/s)}" stroke-linecap="round"/>`;
function pBangau(u){
  const vine='M335 276C331 236 339 200 335 164C331 128 342 96 352 66C358 48 368 34 378 26';
  const curls=[[333,262,.8,190,'--p3'],[338,244,.8,-10,'--sheet'],[331,222,.8,195,'--p3'],[338,200,.75,-12,'--sheet'],[331,178,.75,198,'--p3'],[338,156,.7,-15,'--sheet'],[333,134,.7,200,'--p3'],[341,112,.65,-20,'--sheet'],[343,92,.6,205,'--p3'],[351,74,.55,-25,'--sheet'],[357,56,.5,210,'--p3']];
  const leaves=[[328,270,-150],[345,252,-30],[326,230,-155],[345,208,-25],[326,186,-150],[345,164,-30],[328,142,-150],[348,120,-35],[337,100,-150]].map(([x,y,a])=>`<path d="M0 0c4-3 9-3 12 0-3 3-8 3-12 0z" transform="translate(${x} ${y}) rotate(${a})" style="fill:var(--p3)" opacity=".9"/>`).join('');
  return `<clipPath id="pbc${u}"><path d="${BANGAU}"/></clipPath>
    <path d="${BANGAU}" style="fill:var(--p1)"/>
    <g clip-path="url(#pbc${u})"><path d="${BANGAU}" fill="none" style="stroke:var(--p3)" stroke-width="7"/><path d="${BANGAU}" fill="none" style="stroke:var(--p2)" stroke-width="2.4"/>
      <path d="${vine}" fill="none" style="stroke:var(--p2)" stroke-width="1.6" stroke-linecap="round"/>${leaves}${curls.map(c=>pCurl(...c)).join('')}
      <path d="M310 284C314 214 316 156 324 108C330 70 344 40 364 22" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.4" transform="translate(2 0)"/></g>
    <path d="${BANGAU}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width=".6"/>
    <path d="M384 13C396 9 408 21 402 33C396 43 382 41 382 31C382 25 390 23 392 29" fill="none" style="stroke:var(--p1)" stroke-width="8" stroke-linecap="round"/>
    <path d="M384 13C396 9 408 21 402 33C396 43 382 41 382 31C382 25 390 23 392 29" fill="none" style="stroke:var(--p3)" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="378" cy="23" r="2.2" style="fill:var(--sheet)"/>`}
// a line of paper pennants from the top of the bangau back towards the stern
function pFlags(){const P=[[384,18],[150,150],[-40,120]];let s=`<path d="M384 18Q150 150 -40 120" fill="none" style="stroke:var(--ink)" stroke-opacity=".55" stroke-width=".6"/>`;
  const cols=['--p1','--p3','--p2','--sheet'];for(let i=1;i<12;i++){const t=i/12.5,u=1-t,x=u*u*P[0][0]+2*u*t*P[1][0]+t*t*P[2][0],y=u*u*P[0][1]+2*u*t*P[1][1]+t*t*P[2][1];
    const a=Math.atan2(2*u*(P[1][1]-P[0][1])+2*t*(P[2][1]-P[1][1]),2*u*(P[1][0]-P[0][0])+2*t*(P[2][0]-P[1][0]))*180/Math.PI+180;
    s+=`<path d="M-7 0L7 0L0 15Z" transform="translate(${pF(x)} ${pF(y)}) rotate(${pF(a)})" style="fill:var(${cols[i%4]})" stroke="#000" stroke-opacity=".25" stroke-width=".4"/>`}
  return `<g class="prh-flags">${s}</g>`}
function pBoat(u){let s=`<defs><clipPath id="phc${u}"><path d="${HULL}"/></clipPath><linearGradient id="phg${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs>`;
  s+=pFlags()+pBangau(u);
  s+=`<g clip-path="url(#phc${u})"><path d="${HULL}" style="fill:var(--p1)"/>`;
  s+=pBand(0,9,'--p3')+pBand(9,22,'--p1')+pBand(22,66,'--p2')+pBand(66,71,'--sheet')+pBand(71,84,'--p1')+pBand(84,140,'--hulld');
  // lozenge strake
  for(let t=.0;t<=1.02;t+=.022){const [x,y]=pAt(t,15.5);s+=`<path d="M${pF(x)} ${pF(y-4.6)}l3.6 4.6-3.6 4.6-3.6-4.6z" style="fill:var(--sheet)"/>`}
  // painted flowers along the main strake (the cartouche sits over the middle)
  [.06,.17,.78,.89].forEach(t=>{const [x,y]=pAt(t,44),a=(t-.4)*-22;s+=pFlower(x,y,a)});
  for(let t=.0;t<=1.02;t+=.05){const [x,y]=pAt(t,77.5);s+=`<circle cx="${pF(x)}" cy="${pF(y)}" r="1.6" style="fill:var(--p3)"/>`}
  // plank seams and the light across the hull
  [9,22,66,71,84].forEach(d=>{s+=pLine(d,'--ink',.5,'stroke-opacity=".45"')});
  s+=`<path d="${HULL}" fill="url(#phg${u})"/></g><path d="${HULL}" fill="none" stroke="#000" stroke-opacity=".45" stroke-width=".7"/>`;
  // the rail cap
  s+=pLine(-1.5,'--p2',3,'stroke-linecap="round"')+`<path d="M330 262C346 256 356 260 358 268" fill="none" style="stroke:var(--p2)" stroke-width="3" stroke-linecap="round"/>`;
  return s}
// the sea: rows of scalloped swells, each with two fine painted crest lines
function pSea(y0,rows,w=400){let s='';for(let k=0;k<rows;k++){const y=y0+k*17,off=k%2?13:0,col=k%2?'--sea1':'--sea2';let d=`M-30 ${y+60}L-30 ${y}`,l1='',l2='';
    for(let x=-30+off;x<w+30;x+=26){d+=`Q${x+13} ${y-13} ${x+26} ${y}`;l1+=`M${x+5} ${y-1}Q${x+13} ${y-9} ${x+21} ${y-1}`;l2+=`M${x+9} ${y+1}Q${x+13} ${y-4} ${x+17} ${y+1}`}
    s+=`<path d="${d}L${w+30} ${y+60}Z" style="fill:var(${col})"/><path d="${l1}" fill="none" style="stroke:var(--foam)" stroke-width=".9" stroke-opacity=".8"/><path d="${l2}" fill="none" style="stroke:var(--foam)" stroke-width=".6" stroke-opacity=".55"/>`}
  return s}
const pSeaSvg=(cls,rows,h)=>`<svg class="${cls}" viewBox="0 ${-14} 400 ${h}" preserveAspectRatio="xMidYMin slice" ${NS} aria-hidden="true">${pSea(0,rows)}</svg>`;
// small tiles for the skin
const pRail=K.uri(`<svg ${NS} viewBox="0 0 20 10"><path d="M10 1.5l4 3.5-4 3.5-4-3.5z" fill="#000"/><circle cx="0" cy="5" r="1.3" fill="#000"/><circle cx="20" cy="5" r="1.3" fill="#000"/></svg>`);
const pSwell=K.uri(`<svg ${NS} viewBox="0 0 26 14"><path d="M0 14V13Q13 0 26 13V14Z" fill="#000"/></svg>`);
const pCurlIcon=K.uri(`<svg ${NS} viewBox="0 0 30 24"><path d="M4 20c0-12 16-16 20-5s-6 15-12 11-2-11 4-8" fill="none" stroke="#000" stroke-width="2.6" stroke-linecap="round"/></svg>`);
const pVars=c=>`--p1:${c.p1};--p2:${c.p2};--p3:${c.p3};--sea1:${c.sea1};--sea2:${c.sea2};--foam:${c.foam||c.sheet};--hulld:${c.hulld||'#2a2420'};--prail:${pRail};--pswell:${pSwell};--pcurl:${pCurlIcon}`;
let pN=0;
FAMILY({key:'perahu',name:'Perahu',meaning:'Painted boat',
  blurb:'The prow of a painted Terengganu perahu: a tall carved bangau board and a hull banded in folk colours, riding a scalloped sea under a paper sky. The boat glides out to the right.',
  fonts:{d:"'Marcellus', serif",s:"'Fraunces', serif",b:"'Cormorant Garamond', serif"},ms:1450,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',u=++pN;
    return `<section class="page pg-perahu" style="${pVars(th.c)}"><i class="prh-sky"></i>
      <div class="prh-panel reveal"><i class="prh-rail"></i>
        <p class="prh-k kicker">${ev(o,L)}</p>
        <h1 class="prh-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <i class="prh-rule"></i>
        <p class="prh-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="prh-hj">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="prh-ven">${esc(o.venue)}</p>`:''}<i class="prh-rail b"></i></div>
      <svg class="prh-pboard reveal d1" viewBox="300 0 110 300" ${NS} aria-hidden="true">${pBangau(u)}</svg>
      <a class="prh-pill reveal d2" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a>
      ${pSeaSvg('prh-psea',5,110)}</section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',u=++pN;
    return `<div class="cover cv-perahu" style="${pVars(th.c)}"><i class="prh-sky"></i><i class="prh-sun"></i>
      <div class="prh-head"><p class="prh-k">${ev(o,L)}</p><p class="prh-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>
        <p class="prh-d">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p>${o.venue?`<p class="prh-v">${esc(o.venue)}</p>`:''}</div>
      <div class="prh-boat"><div class="prh-bob"><svg class="prh-boatsvg" viewBox="0 0 410 400" ${NS} aria-hidden="true">${pBoat(u)}</svg>
        ${guest?`<p class="prh-card"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}</div></div>
      ${pSeaSvg('prh-sea',5,104)}
      <div class="prh-foot"><${tag} class="prh-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+pVars(th.c);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'merah',n:'Merah Hijau Laut',desc:'Red and teal boat on a cream sky',c:{ground:'#f1e5cc',sheet:'#fffaf0',ink:'#2a211c',accent:'#a3241c',gold:'#d9a22a',pagefg:'#2a211c',p1:'#b3261e',p2:'#1f6f6a',p3:'#e5ad2c',sea1:'#1d5866',sea2:'#2f8888',hulld:'#2a2420'}},
    {k:'biru',n:'Biru Kuning',desc:'Blue and yellow boat on a pale morning sky',c:{ground:'#d3e2ea',sheet:'#fffbf0',ink:'#1b2433',accent:'#1f4a8f',gold:'#d9a92a',pagefg:'#1b2433',p1:'#1f4f9a',p2:'#e8b524',p3:'#f5e3a8',sea1:'#163b6c',sea2:'#2d62a2',hulld:'#13213b'}},
    {k:'hijau',n:'Hijau Merah',desc:'Green and red boat on a straw-coloured sky',c:{ground:'#ebe3c6',sheet:'#fffaee',ink:'#1f2a20',accent:'#1c5f35',gold:'#d6a63a',pagefg:'#1f2a20',p1:'#1e6a3a',p2:'#c0392b',p3:'#ecbd45',sea1:'#1b4a45',sea2:'#2c7766',hulld:'#1d221c'}},
    {k:'putih',n:'Putih Nila',desc:'White and navy boat under a navy night',c:{ground:'#17284a',sheet:'#f8f4ea',ink:'#1b2233',accent:'#1f3a6e',gold:'#d8b25a',pagefg:'#f1ece0',p1:'#f2ede1',p2:'#1f3a6e',p3:'#c9302c',sea1:'#0c1a33',sea2:'#26467c',foam:'#c9d6ea',hulld:'#101a30'}},
    {k:'jambu',n:'Jambu',desc:'Pink boat with teal and saffron on a blush sky',c:{ground:'#f6e0e0',sheet:'#fffaf6',ink:'#3a2830',accent:'#a33c62',gold:'#d5a63e',pagefg:'#3a2830',p1:'#d4567e',p2:'#2b7a78',p3:'#f2c14e',sea1:'#356a80',sea2:'#62a0b4',hulld:'#2c2228'}},
    {k:'jingga',n:'Jingga',desc:'Orange boat with deep blue on a warm dusk',c:{ground:'#f4dfbf',sheet:'#fffaf0',ink:'#2c2118',accent:'#a64a0e',gold:'#d99a2a',pagefg:'#2c2118',p1:'#e06a1f',p2:'#1e5a7a',p3:'#f4c542',sea1:'#1b4259',sea2:'#2e6b88',hulld:'#22201d'}},
    {k:'hitam',n:'Hitam',desc:'Red and gold boat on a black night sea',c:{ground:'#151515',sheet:'#f5efe2',ink:'#1e1a16',accent:'#a3241f',gold:'#d6b04a',pagefg:'#f0e9da',p1:'#c62f2a',p2:'#1f1d1b',p3:'#e2b23c',sea1:'#1c262e',sea2:'#33495a',foam:'#b9c6cf',hulld:'#0e0d0c'}},
    {k:'firus',n:'Firus',desc:'Turquoise boat with red trim on an aqua sky',c:{ground:'#d4eeea',sheet:'#fbfbf4',ink:'#1b2b2b',accent:'#0b625d',gold:'#d6a83a',pagefg:'#1b2b2b',p1:'#17a39a',p2:'#c8352d',p3:'#f2c94c',sea1:'#0d6470',sea2:'#35a1a4',hulld:'#12302f'}},
  ]});
