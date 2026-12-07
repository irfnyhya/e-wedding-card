/* cap (round 12, redrawn): batik cap, the copper-block print. A tjanting draws by hand; a cap is a block of soldered
   copper strip dipped in hot wax and pressed on the cloth, one square at a time, in rows. Every square is the same, and
   no two land the same: a little off the line, a little turned, heavier or lighter with the wax.
   Here each square is one impression, placed one by one with its own small error, the wax lines left pale and the rest
   dyed, the waxed cloth crazed with the fine veins the dye finds when the wax cracks.
   Two ways of laying out the card, each light and dark:
     tumpal  the cloth stamped edge to edge, a stepped tumpal left unstamped up its middle, the steps the size of the
             block; the wording sits in the reserve, widening as the steps do; a hem of small tumpal blocks at the foot.
     jalur   rows stamped from the top, a different block in each row, the last row only half done along its
             chalk line; the wording set flush left on the plain cloth below.
   Cover: tap "Buka Jemputan"; the cloth is lifted off the table. Skin: plain cotton cards, each headed by a strip of
   stamped blocks. */
needFont('Rouge+Script');
const cF=v=>(+v).toFixed(2);
const cR=Math.PI/180;
/* one stamp of wax: the lines the copper strip leaves (the cloth under them stays undyed) */
const cBlock=(wax,h=64)=>K.uri(`<svg ${NS} viewBox="0 0 64 ${h}">${wax}</svg>`);
const cLine=(d,w)=>`<path d="${d}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const cDot=(x,y,r)=>`<circle cx="${cF(x)}" cy="${cF(y)}" r="${r}" fill="#000"/>`;
const cEll=(x,y,rx,ry,a)=>`M${cF(x+rx*Math.cos(a))} ${cF(y+rx*Math.sin(a))}A${rx} ${ry} ${cF(a/cR)} 1 1 ${cF(x-rx*Math.cos(a))} ${cF(y-rx*Math.sin(a))}A${rx} ${ry} ${cF(a/cR)} 1 1 ${cF(x+rx*Math.cos(a))} ${cF(y+rx*Math.sin(a))}Z`;
/* ceplok: an eight-petal flower in a ring of seeds; quarter flowers and half lozenges at the edges meet the next
   impression's to make the second flower and the diamonds between */
const C_CEPLOK=cBlock((()=>{let s='',p='';
  for(let k=0;k<8;k++){const a=k*45*cR;p+=cEll(32+10.5*Math.cos(a),32+10.5*Math.sin(a),7.2,3.3,a)}
  let v='';for(let k=0;k<8;k++){const a=k*45*cR,b=a+22.5*cR;v+=`M${cF(32+6*Math.cos(a))} ${cF(32+6*Math.sin(a))}L${cF(32+14.5*Math.cos(a))} ${cF(32+14.5*Math.sin(a))}`;s+=cDot(32+16.5*Math.cos(b),32+16.5*Math.sin(b),1.25)}
  s+=cLine(p,1.5)+cLine(v,.7)+cLine(cEll(32,32,4.4,4.4,0),1)+cDot(32,32,2);
  s+=cLine(cEll(32,32,20.5,20.5,0),1.3);
  K.ring(16,24.6,32,32).forEach(([x,y])=>s+=cDot(x,y,1.05));
  let q='';[[0,0],[64,0],[0,64],[64,64]].forEach(([x,y])=>{const a=Math.atan2(32-y,32-x);q+=cEll(x+8*Math.cos(a),y+8*Math.sin(a),6.4,2.9,a);s+=cDot(x,y,3.2)});
  s+=cLine(q,1.4);
  let z='';[[32,0],[32,64],[0,32],[64,32]].forEach(([x,y])=>{z+=`M${x-6} ${y}L${x} ${y-6}L${x+6} ${y}L${x} ${y+6}Z`;s+=cDot(x,y,1.6)});
  s+=cLine(z,1.2);
  [[18,18],[46,18],[18,46],[46,46]].forEach(([x,y])=>s+=cDot(x+(x<32?-3.2:3.2),y+(y<32?-3.2:3.2),.9));
  return s})());
/* kawung: four seeds pointing to the corners, a star at the heart */
const C_KAWUNG=cBlock((()=>{let s='',p='',q='';
  [[16,16,45],[48,16,-45],[16,48,-45],[48,48,45]].forEach(([x,y,a])=>{p+=cEll(x,y,14.2,8,a*cR);q+=cEll(x,y,8.4,3.6,a*cR);s+=cDot(x,y,1.5)});
  s+=cLine(p,1.6)+cLine(q,1);
  s+=cLine('M32 24.5L34.2 29.8 39.5 32 34.2 34.2 32 39.5 29.8 34.2 24.5 32 29.8 29.8Z',1.1)+cDot(32,32,1.2);
  [[0,0],[64,0],[0,64],[64,64]].forEach(([x,y])=>s+=cLine(cEll(x,y,4.6,4.6,0),1.1)+cDot(x,y,1.3));
  [[32,5.5],[32,58.5],[5.5,32],[58.5,32]].forEach(([x,y])=>s+=cDot(x,y,1.1));
  return s})());
/* a half-height block of pucuk rebung (the tumpal tooth): two teeth with a seed in each, a line along the base */
const C_TUMPAL=cBlock(cLine('M2 29L16 4.5 30 29M34 29L48 4.5 62 29',1.4)+cLine('M9 29L16 16.5 23 29M41 29L48 16.5 55 29',1)+cDot(16,24.5,1.3)+cDot(48,24.5,1.3)+cLine('M0 30.6H64',1)+cDot(32,14,1.1)+cDot(0,14,1.1)+cDot(64,14,1.1),32);
/* the crazing: fine veins where the dye found its way through cracked wax; drawn on a tile that wraps */
const C_CRACK=(()=>{const r=rng(71),T=300;let d='';
  for(let n=0;n<34;n++){let x=r()*T,y=r()*T,a=r()*Math.PI*2;const len=4+Math.floor(r()*9);let seg=`M${cF(x)} ${cF(y)}`;
    for(let i=0;i<len;i++){a+=(r()-.5)*1.1;const l=6+r()*16;x+=Math.cos(a)*l;y+=Math.sin(a)*l;seg+=`L${cF(x)} ${cF(y)}`}
    d+=seg}
  const g=[-T,0,T].flatMap(ox=>[-T,0,T].map(oy=>`<path transform="translate(${ox} ${oy})" d="${d}"/>`)).join('');
  return K.uri(`<svg ${NS} viewBox="0 0 ${T} ${T}"><g fill="none" stroke="#000" stroke-width=".55" stroke-linejoin="round">${g}</g></svg>`)})();
/* one impression: where it should land (in blocks), and how far off it landed */
const cImp=(r,c,y,cls,o={})=>{const w=o.w||1;
  return `<i class="cap-i ${cls}" style="--c:${cF(c)};--r:${cF(y)};--w:${w};--jx:${cF((r()-.5)*2.6+(o.dx||0))}px;--jy:${cF((r()-.5)*2.6+(o.dy||0))}px;--jr:${cF((r()-.5)*1.4)}deg;--jo:${cF(o.op||(.8+r()*.2))}"></i>`};
/* tumpal: seven columns, two rows stamped edge to edge, then the reserve opening 1, 3, 5 blocks wide, then the full width
   (two more rows above the top edge, for when the wording is moved to the middle and the field with it) */
const cTumpal=(()=>{const r=rng(19);let s='';const open=[0,0,0,0,1,3,5,5,5,5];
  open.forEach((n,i)=>{for(let c=0;c<7;c++){if(Math.abs(c-3)<n/2)continue;s+=cImp(r,c-3.5,i-2.3,'ce')}});
  return `<div class="cap-f">${s}</div>`})();
const cHem=(()=>{const r=rng(5);let s='';for(let c=0;c<9;c++)s+=cImp(r,c-4.5,0,'tu');return `<div class="cap-hem">${s}</div>`})();
/* jalur: rows from the top, the last one stopped part way along its chalk line */
const cJalur=(()=>{const r=rng(43);let s='';const row=(y,n,off,cls,stop=99)=>{let dy=0;for(let c=0;c<n&&c<stop;c++){dy+=(r()-.45)*.5;
    s+=cImp(r,c-n/2+off,y,cls,{dy,op:c===stop-1?.55:0})}};
  for(let c=0;c<9;c++)s+=cImp(r,c-4.5,0,'tu',{dy:-.5});
  row(.5,8,0,'ka');row(1.5,9,0,'ce');row(2.5,8,0,'ka');row(3.5,9,0,'ce',4);
  return `<div class="cap-f">${s}<i class="cap-chalk"></i></div>`})();
const cLay=th=>th.c.lay||'tumpal';
const cDark=c=>parseInt(c.ground.slice(1,3),16)<128;
const cV=c=>`--dye:${c.dye};--cloth:${c.ground};--cpk:${c.nm};--cpl:${c.lab};--crk:${cDark(c)?c.ground:c.dye};--cbl:${cDark(c)?'multiply':'soft-light'};--cce:${C_CEPLOK};--cka:${C_KAWUNG};--ctu:${C_TUMPAL};--ccr:${C_CRACK}`;
const cArt=lay=>`<div class="cap-art">${lay==='jalur'?cJalur:cTumpal+cHem}<i class="cap-crk"></i></div>`;
const cWhen=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';
  return `<p class="cap-when"><span>${esc(DAYS[o.lang][d.getDay()])}</span> <b>${d.getDate()} ${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}</b></p>`};
const cHead=(o,L,n1,n2,tagN,rv)=>`<p class="cap-k${rv?' kicker reveal':''}">${ev(o,L)}</p>
  <${tagN} class="cap-names${rv?' reveal d1':''}" style="--nl:${Math.max(String(n1).length,String(n2).length,6)}">${esc(n1)}<i>&amp;</i>${esc(n2)}</${tagN}>`;

FAMILY({key:'cap',name:'Batik Cap',meaning:'Copper-block batik',
  blurb:'Cotton printed square by square with a copper batik block, your names in the part left unstamped.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Rouge Script', cursive",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=cLay(th);
    return `<section class="page pg-cap cap-${lay}" style="${cV(th.c)}">
      <div class="cap-fold">${cArt(lay)}
        <div class="cap-front">${cHead(o,L,n1,n2,'h1',1)}
          <div class="reveal d2">${cWhen(o)}</div>
          ${o.venue?`<p class="cap-ven reveal d2">${esc(o.venue)}</p>`:''}
        </div></div>
      <div class="cap-more">
        ${o.bismillah?'<p class="cap-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="cap-mark"></i>
        ${o.hijri?`<p class="cap-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="cap-tm">${tm}</p>`:''}
        <a class="cap-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=cLay(th);
    return `<div class="cover cv-cap cap-${lay}" style="${cV(th.c)}">${cArt(lay)}
      <div class="cap-txt">${cHead(o,L,n1,n2,'p')}${cWhen(o)}${o.venue?`<p class="cap-ven">${esc(o.venue)}</p>`:''}</div>
      <div class="cap-foot">${guest?`<p class="cap-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="cap-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+cV(th.c);const sc=$('.scroller',el),pg=$('.pg-cap',el);
    const ph=$('.couple-ph.front',el),more=$('.cap-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the two layouts
  themes:[
    {k:'nila',n:'Nila',desc:'Indigo blocks on ivory cotton, a stepped reserve for the names',c:{show:1,lay:'tumpal',ground:'#f4efe2',sheet:'#fdfaf2',ink:'#1f2440',accent:'#22306a',gold:'#9a7a4a',pagefg:'#262a40',dye:'#27346c',nm:'#22306a',lab:'#4a5482'}},
    {k:'mawar',n:'Mawar',desc:'Rose blocks on blush cotton, a stepped reserve',c:{lay:'tumpal',ground:'#f9efec',sheet:'#fffafa',ink:'#3e2028',accent:'#8a3a4e',gold:'#a8804a',pagefg:'#3e2028',dye:'#8e3a50',nm:'#7c2c42',lab:'#7e4a58'}},
    {k:'jed',n:'Jed',desc:'Rows of jade blocks on celadon cotton',c:{show:1,lay:'jalur',ground:'#eef1e6',sheet:'#fbfcf6',ink:'#1d3029',accent:'#1c5446',gold:'#9a8048',pagefg:'#1d3029',dye:'#245e4e',nm:'#1a5244',lab:'#445e54'}},
    {k:'soga',n:'Soga',desc:'Rows of soga-brown blocks on cream cotton',c:{show:1,lay:'jalur',ground:'#f6ecda',sheet:'#fdf8ec',ink:'#3a2412',accent:'#6b3c18',gold:'#a8804a',pagefg:'#3a2412',dye:'#6e3e1c',nm:'#683a16',lab:'#765232'}},
    {k:'kunyit',n:'Kunyit',desc:'Rows of turmeric blocks on pale cotton',c:{lay:'jalur',ground:'#faf3de',sheet:'#fffbef',ink:'#3e2a0e',accent:'#7a5214',gold:'#a8804a',pagefg:'#3e2a0e',dye:'#94661a',nm:'#6e4a0e',lab:'#765824'}},
    {k:'marun',n:'Marun',desc:'Ivory blocks on maroon cloth, a stepped reserve',c:{show:1,lay:'tumpal',ground:'#561923',sheet:'#f8eee2',ink:'#3a1a1e',accent:'#6e1d2a',gold:'#b8804a',pagefg:'#f8eee2',dye:'#ecd8c2',nm:'#f7e3c8',lab:'#e2c6a6'}},
    {k:'ungu',n:'Ungu',desc:'Blush blocks on plum cloth, a stepped reserve',c:{lay:'tumpal',ground:'#43203b',sheet:'#f8eef0',ink:'#341a2e',accent:'#57264b',gold:'#b8804a',pagefg:'#f8eef0',dye:'#ecd6df',nm:'#f7e2ec',lab:'#dcc0ce'}},
    {k:'arang',n:'Arang',desc:'Rows of bone blocks on charcoal cloth',c:{show:1,lay:'jalur',ground:'#29292c',sheet:'#f1ede4',ink:'#232326',accent:'#2b2b2e',gold:'#b8804a',pagefg:'#f1ede4',dye:'#e2dbcc',nm:'#f2ebd9',lab:'#cfc7b6'}},
  ]});
