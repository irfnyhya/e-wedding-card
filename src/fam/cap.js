/* cap (round 11c): a length of pale cotton stamped with a batik cap only at its head and foot, the way a kain is printed with
   a kepala band and left plain in the body. The bands carry the kawung motif, each impression a touch off true as a hand
   stamp lands, closed by a row of pucuk rebung; a double dye line runs down each selvedge. The middle is plain cloth for
   the names in Rouge Script, everything else in Cormorant Garamond.
   Cover: tap "Buka Jemputan"; the printed cloth rolls up into the opened page.
   Page: the same framed first screen (kicker, names, date row, venue); the photo, Hijri date, time and details below.
   Skin: paper reserves edged with stamped pucuk rebung. */
needFont('Rouge+Script');
const cF=v=>(+v).toFixed(1);
// the motif, 64 units: four kawung petals pointing to the corners, a star at the heart, seeds and dots (isen-isen)
const C_MOTIF=(()=>{let s='';[[16,16,45],[48,16,-45],[16,48,-45],[48,48,45]].forEach(([x,y,a])=>{
    s+=`<ellipse cx="${x}" cy="${y}" rx="14.5" ry="8.2" transform="rotate(${a} ${x} ${y})"/><ellipse cx="${x}" cy="${y}" rx="9" ry="4.2" transform="rotate(${a} ${x} ${y})"/>`;
    s+=`<circle cx="${x}" cy="${y}" r="1.5" class="f"/>`});
  s+=`<path d="M32 23L34.6 29.4 41 32 34.6 34.6 32 41 29.4 34.6 23 32 29.4 29.4Z"/><circle cx="32" cy="32" r="1.6" class="f"/>`;
  [[0,0],[64,0],[0,64],[64,64]].forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y}" r="5"/><circle cx="${x}" cy="${y}" r="1.4" class="f"/>`);
  [[32,6],[32,58],[6,32],[58,32]].forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y}" r="1.2" class="f"/>`);
  return s})();
const C_TILE=K.uri(`<svg ${NS} viewBox="0 0 64 64"><g fill="none" stroke="#000" stroke-width="2">${C_MOTIF.replace(/class="f"/g,'fill="#000" stroke="none"')}</g></svg>`);
// the pucuk rebung row: a triangle with a smaller solid one inside, and a line under them
const C_TUMPAL=K.uri(`<svg ${NS} viewBox="0 0 24 18"><path d="M1 16L12 2 23 16Z" fill="none" stroke="#000" stroke-width="1.3"/><path d="M7 16L12 9.6 17 16Z"/><path d="M0 17.3H24" stroke="#000" stroke-width="1.1"/></svg>`);
// one band of hand-stamped impressions: 44px blocks, each landing a touch off true
const cBand=(n,seed)=>{const r=rng(seed);let s='';for(let i=0;i<n;i++)
  s+=`<i style="left:${cF(i*44+(r()-.5)*1.6)}px;top:${cF((r()-.5)*1.6)}px;transform:rotate(${cF((r()-.5)*1.2)}deg);opacity:${cF(.8+r()*.2)}"></i>`;return s};
let cBT=null,cBB=null;
const cFrame=()=>`<div class="cap-kp t"><div class="cap-row">${cBT||(cBT=cBand(12,11))}</div><i class="cap-tum"></i></div><div class="cap-kp b"><div class="cap-row">${cBB||(cBB=cBand(12,23))}</div><i class="cap-tum"></i></div><i class="cap-sel l"></i><i class="cap-sel r"></i>`;
const cV=c=>`--dye:${c.dye};--cloth:${c.ground};--cpk:${c.nm};--cpl:${c.lab};--ctile:${C_TILE};--ctum:${C_TUMPAL}`;
const cWhen=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';
  return `<div class="cap-when"><span>${esc(DAYS[o.lang][d.getDay()])}</span><b>${d.getDate()}</b><span>${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}</span></div>`};
FAMILY({key:'cap',name:'Batik Cap',meaning:'Copper batik block',
  blurb:'Pale cotton stamped with a batik cap only at its head and foot: kawung bands closed by pucuk rebung, plain cloth in the middle for the names in a flowing script. The cloth rolls up to open.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Rouge Script', cursive",b:"'Cormorant Garamond', serif"},ms:1350,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang);
    return `<section class="page pg-cap" style="${cV(th.c)}">
      <div class="cap-fold">${cFrame()}
        <div class="cap-front">
          <p class="cap-k kicker reveal">${ev(o,L)}</p>
          <h1 class="cap-names reveal d1">${esc(n1)}<i>&amp;</i>${esc(n2)}</h1>
          <div class="reveal d2">${cWhen(o)}</div>
          ${o.venue?`<p class="cap-ven reveal d2">${esc(o.venue)}</p>`:''}
        </div></div>
      <div class="cap-more">
        ${o.bismillah?'<p class="cap-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="cap-dia"></i>
        ${o.hijri?`<p class="cap-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="cap-tm">${tm}</p>`:''}
        <a class="cap-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-cap" style="${cV(th.c)}"><div class="cap-cloth">${cFrame()}
        <div class="cap-txt"><p class="cap-k">${ev(o,L)}</p><p class="cap-names">${esc(n1)}<i>&amp;</i>${esc(n2)}</p>${cWhen(o)}</div>
        <div class="cap-foot">${guest?`<p class="cap-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="cap-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+cV(th.c);const sc=$('.scroller',el),pg=$('.pg-cap',el);
    const ph=$('.couple-ph.front',el),more=$('.cap-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'nila',n:'Nila',desc:'Ivory cotton stamped in indigo',c:{ground:'#f6f1e4',sheet:'#fdfaf2',ink:'#1f2440',accent:'#22306a',gold:'#b87a4a',pagefg:'#262a40',dye:'#2a3a72',nm:'#22306a',lab:'#46507a'}},
    {k:'mawar',n:'Mawar',desc:'Blush cotton stamped in rose',c:{ground:'#fbf0ef',sheet:'#fffafa',ink:'#3e2028',accent:'#8a3a4e',gold:'#b8804a',pagefg:'#3e2028',dye:'#a65468',nm:'#7c2c42',lab:'#7e4a58'}},
    {k:'jed',n:'Jed',desc:'Celadon cotton stamped in jade',c:{ground:'#eff2e8',sheet:'#fbfcf6',ink:'#1d3029',accent:'#1c5446',gold:'#b8804a',pagefg:'#1d3029',dye:'#2d6a58',nm:'#1a5244',lab:'#445e54'}},
    {k:'soga',n:'Soga',desc:'Cream cotton stamped in soga brown',c:{ground:'#f7eedd',sheet:'#fdf8ec',ink:'#3a2412',accent:'#6b3c18',gold:'#b8804a',pagefg:'#3a2412',dye:'#7e4c26',nm:'#683a16',lab:'#765232'}},
    {k:'kunyit',n:'Kunyit',desc:'Pale cotton stamped in turmeric',c:{ground:'#fbf4df',sheet:'#fffbef',ink:'#3e2a0e',accent:'#7a5214',gold:'#b8804a',pagefg:'#3e2a0e',dye:'#a8771e',nm:'#74500f',lab:'#765824'}},
    {k:'marun',n:'Marun',desc:'Maroon dye, ivory lines',c:{ground:'#5b1a24',sheet:'#f8eee2',ink:'#3a1a1e',accent:'#6e1d2a',gold:'#b8804a',pagefg:'#f8eee2',dye:'#f0dcc8',nm:'#f7e3c8',lab:'#ecd2b4'}},
    {k:'ungu',n:'Ungu',desc:'Plum dye, blush lines',c:{ground:'#47203e',sheet:'#f8eef0',ink:'#341a2e',accent:'#57264b',gold:'#b8804a',pagefg:'#f8eef0',dye:'#efd9e2',nm:'#f7e2ec',lab:'#e6cbd8'}},
    {k:'arang',n:'Arang',desc:'Charcoal dye, bone lines',c:{ground:'#29292c',sheet:'#f1ede4',ink:'#232326',accent:'#2b2b2e',gold:'#b8804a',pagefg:'#f1ede4',dye:'#e6dfd0',nm:'#f2ebd9',lab:'#d9d1c1'}},
  ]});
