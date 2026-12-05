/* kompang (round 11c): a pale wedding card with a pair of kompang peeking in at its top corners, the way the drums are
   raised as the couple arrives. Each drum is seen from above: a turned nangka-wood rim set with domed brass tacks and the
   goatskin stretched over it. A fine rule frames the paper with a row of brass tacks along its head and foot; the middle is
   plain paper, the names in Parisienne and everything else in EB Garamond.
   Cover: tap "Buka Jemputan"; the two drums swing out of the corners and the card fades into the opened page.
   Page: the same framed first screen (kicker, names, date row, venue); the photo, Hijri date, time and details below.
   Skin: paper cards edged with a row of brass tacks, headings in the script under a tiny drum ring. */
needFont('Parisienne');
needFont('EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500');
const kF=v=>(+v).toFixed(1);
let kN=0;
// one drum, viewBox -200..200. Rim from r=166 to 198, skin r=166.
function kDrum(seed){const u=++kN,r=rng(seed);
  const tacks=K.ring(32,182,0,0).map(([x,y])=>`<g transform="translate(${kF(x)} ${kF(y)})"><circle cx="1.3" cy="1.8" r="5.4" fill="#000" opacity=".3"/><circle r="5.2" fill="url(#kT${u})"/><circle cx="-1.6" cy="-1.8" r="1.4" fill="#fffbe6" opacity=".85"/></g>`).join('');
  return `<svg class="kmp-svg" viewBox="-200 -200 400 400" aria-hidden="true"><defs>
    <radialGradient id="kT${u}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff4c8"/><stop offset=".3" stop-color="#e3be62"/><stop offset=".75" stop-color="#9a7024"/><stop offset="1" stop-color="#5c3f12"/></radialGradient>
    <filter id="kG${u}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".004 .09" numOctaves="3" seed="${seed}"/><feColorMatrix values="0 0 0 0 .12  0 0 0 0 .06  0 0 0 0 .02  0 0 0 -2.2 1.25"/></filter>
    <radialGradient id="kR${u}" r=".5" cx=".5" cy=".5"><stop offset=".83" stop-color="#fff" stop-opacity=".0"/><stop offset=".845" stop-color="#fff" stop-opacity=".5"/><stop offset=".88" stop-color="#fff" stop-opacity="0"/><stop offset=".965" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
    <radialGradient id="kS${u}" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset=".72" stop-color="#fff" stop-opacity="0"/><stop offset=".93" stop-color="#5a3a1a" stop-opacity=".1"/><stop offset="1" stop-color="#3a220c" stop-opacity=".4"/></radialGradient>
    <mask id="kM${u}"><circle r="198" fill="#fff"/><circle r="166" fill="#000"/></mask></defs>
    <circle r="198" class="kmp-wood"/>
    <g mask="url(#kM${u})"><rect x="-200" y="-200" width="400" height="400" filter="url(#kG${u})" transform="rotate(${kF(r()*180)})"/></g>
    <circle r="198" fill="url(#kR${u})"/>
    <circle r="190" fill="none" stroke="#000" stroke-opacity=".2" stroke-width=".8"/><circle r="172" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width=".8"/>
    ${tacks}
    <circle r="166" class="kmp-hide"/><circle r="166" fill="url(#kS${u})"/>
    <circle r="150" fill="none" class="kmp-pr" stroke-width="1"/><circle r="144" fill="none" class="kmp-pr" stroke-width=".5"/>
    <circle r="166" fill="none" stroke="#3a220c" stroke-opacity=".3" stroke-width="1.2"/></svg>`}
let kCache={};
const kD=seed=>kCache[seed]||(kCache[seed]=kDrum(seed));
const kTacks=K.uri(`<svg ${NS} viewBox="0 0 22 14"><defs><radialGradient id="t" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff4c8"/><stop offset=".3" stop-color="#e3be62"/><stop offset=".75" stop-color="#9a7024"/><stop offset="1" stop-color="#5c3f12"/></radialGradient></defs><circle cx="11.6" cy="7.6" r="3.2" fill="#000" opacity=".2"/><circle cx="11" cy="7" r="3" fill="url(#t)"/></svg>`);
const kRing=K.uri(`<svg ${NS} viewBox="-20 -20 40 40"><circle r="17" fill="none" stroke="#000" stroke-width="2.4"/><circle r="12" fill="none" stroke="#000" stroke-width=".8"/>${K.ring(12,14.6,0,0).map(([x,y])=>`<circle cx="${kF(x)}" cy="${kF(y)}" r="1.1"/>`).join('')}<circle r="2"/></svg>`);
const kV=c=>`--pbl:${parseInt(c.ground.slice(1,3),16)<128?'multiply':'soft-light'};--wood:${c.wood};--hide:${c.hide};--kmk:${c.nm};--kml:${c.lab};--kmln:${c.ln};--ktacks:${kTacks};--kring:${kRing}`;
const kFrame=()=>`<i class="kmp-fr"></i><i class="kmp-tk t"></i><i class="kmp-tk b"></i><div class="kmp-dr l">${kD(13)}</div><div class="kmp-dr r">${kD(29)}</div>`;
const kWhen=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';
  return `<div class="kmp-when"><span>${esc(DAYS[o.lang][d.getDay()])}</span><b>${d.getDate()}</b><span>${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}</span></div>`};
FAMILY({key:'kompang',name:'Kompang',meaning:'Wedding drum',
  blurb:'A pale card with a pair of kompang peeking in at its top corners, a fine rule set with brass tacks, the names in a flowing script. The drums swing away to open.',
  fonts:{d:"'EB Garamond', serif",s:"'Parisienne', cursive",b:"'EB Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang);
    return `<section class="page pg-kompang" style="${kV(th.c)}">
      <div class="kmp-fold">${kFrame()}
        <div class="kmp-front">
          <p class="kmp-k kicker reveal">${ev(o,L)}</p>
          <h1 class="kmp-names reveal d1">${esc(n1)}<i>&amp;</i>${esc(n2)}</h1>
          <div class="reveal d2">${kWhen(o)}</div>
          ${o.venue?`<p class="kmp-ven reveal d2">${esc(o.venue)}</p>`:''}
        </div></div>
      <div class="kmp-more">
        ${o.bismillah?'<p class="kmp-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="kmp-ring"></i>
        ${o.hijri?`<p class="kmp-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="kmp-tm">${tm}</p>`:''}
        <a class="kmp-btn" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-kompang" style="${kV(th.c)}">${kFrame()}
      <div class="kmp-txt"><p class="kmp-k">${ev(o,L)}</p><p class="kmp-names">${esc(n1)}<i>&amp;</i>${esc(n2)}</p>${kWhen(o)}</div>
      <div class="kmp-foot">${guest?`<p class="kmp-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="kmp-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+kV(th.c);const sc=$('.scroller',el),pg=$('.pg-kompang',el);
    const ph=$('.couple-ph.front',el),more=$('.kmp-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'nangka',n:'Nangka',desc:'Cream paper, honey jackfruit drums',c:{ground:'#faf4e8',sheet:'#fffcf4',ink:'#3a2a1c',accent:'#7c2a1f',gold:'#b8914a',pagefg:'#3a2a1c',wood:'#c58a43',hide:'#f3e6c8',nm:'#7a281d',lab:'#74552a',ln:'#b8914a'}},
    {k:'sage',n:'Sage',desc:'Sage-tint paper, light wood drums',c:{ground:'#eef1e6',sheet:'#fbfcf6',ink:'#2b3329',accent:'#334c2d',gold:'#a6905a',pagefg:'#2b3329',wood:'#b0824e',hide:'#f4ebd3',nm:'#2e4a2a',lab:'#4c5c3e',ln:'#9a8a58'}},
    {k:'merbau',n:'Merbau',desc:'Pale mengkuang paper, dark merbau rims',c:{ground:'#f4ecde',sheet:'#fdf8ec',ink:'#33261b',accent:'#6a2c1c',gold:'#a88644',pagefg:'#33261b',wood:'#6a3a22',hide:'#f3e7cb',nm:'#5e2a1a',lab:'#6c5032',ln:'#a88644'}},
    {k:'zamrud',n:'Zamrud',desc:'Ivory paper, emerald names, warm drums',c:{ground:'#f4f2e7',sheet:'#fdfcf4',ink:'#26302a',accent:'#1f5a44',gold:'#a88a4c',pagefg:'#26302a',wood:'#a8723f',hide:'#f4eacf',nm:'#1b4e3c',lab:'#485a46',ln:'#a88a4c'}},
    {k:'marun',n:'Marun',desc:'Maroon cloth, honey drums',c:{ground:'#4a1820',sheet:'#fbf3e6',ink:'#35221e',accent:'#7a1f2a',gold:'#c6a157',pagefg:'#f6e8dc',wood:'#a06a3e',hide:'#efe0c2',nm:'#f2d9a8',lab:'#dcb877',ln:'#c6a157'}},
    {k:'lakar',n:'Merah Lakar',desc:'Deep green with red lacquer drums',c:{ground:'#18302a',sheet:'#fbf5e8',ink:'#2d2420',accent:'#9a2620',gold:'#c4a055',pagefg:'#eef0e4',wood:'#a02c22',hide:'#f0e3c6',nm:'#f0dcae',lab:'#d0b46a',ln:'#c4a055'}},
    {k:'nila',n:'Nila',desc:'Indigo with warm wood drums',c:{ground:'#1c2846',sheet:'#fbf6ea',ink:'#252a38',accent:'#2b3f78',gold:'#c4a259',pagefg:'#eef0f5',wood:'#a8733f',hide:'#f0e4c8',nm:'#efdcae',lab:'#d4b869',ln:'#c4a259'}},
    {k:'eboni',n:'Eboni',desc:'Black cloth, ebony drums, gold tacks',c:{ground:'#161514',sheet:'#f8f2e4',ink:'#24201b',accent:'#563a12',gold:'#c9a65a',pagefg:'#eee6d4',wood:'#3e332b',hide:'#ede0c2',nm:'#ecd6a2',lab:'#d0b068',ln:'#c9a65a'}},
  ]});
