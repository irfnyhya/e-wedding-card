/* kompang: a wedding kompang seen from straight above, resting on a songket runner. A turned nangka-wood rim with a row of
   domed brass tacks, the goatskin stretched over it, mottled and a little translucent at the edge, and the couple's names
   printed on the skin inside a ring of tiny leaves. A second drum lies half out of frame beside it; a brass plaque is the button.
   Cover: tap "Buka Jemputan" and the drum lifts and tilts away; the card that lay under it rises.
   Page: the cream card with a small drum resting on its top edge, the date printed on its skin.
   Skin: cream cards edged with a row of brass tacks, headings in engraved small capitals under a tiny drum ring. */
const kF=v=>(+v).toFixed(1);
let kN=0;
// one drum, viewBox -200..200. Rim from r=166 to 198, skin r=166.
function kDrum(seed,print){const u=++kN,r=rng(seed);
  const tacks=K.ring(32,182,0,0).map(([x,y])=>`<g transform="translate(${kF(x)} ${kF(y)})"><circle cx="1.3" cy="1.8" r="5.4" fill="#000" opacity=".35"/><circle r="5.2" fill="url(#kT${u})"/><circle cx="-1.6" cy="-1.8" r="1.4" fill="#fffbe6" opacity=".85"/></g>`).join('');
  const leaves=K.ring(44,150,0,0).map(([x,y,a],i)=>`<path d="M0-4.6C2.4-2.6 2.4 1.8 0 4C-2.4 1.8-2.4-2.6 0-4.6Z" transform="translate(${kF(x)} ${kF(y)}) rotate(${kF(a*180/Math.PI+(i%2?40:-40))})"/>`).join('');
  const dots=K.ring(44,150,0,0,-Math.PI/2+Math.PI/44).map(([x,y])=>`<circle cx="${kF(x)}" cy="${kF(y)}" r="1.1"/>`).join('');
  return `<svg class="kmp-svg" viewBox="-200 -200 400 400" aria-hidden="true"><defs>
    <radialGradient id="kT${u}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff4c8"/><stop offset=".3" stop-color="#e3be62"/><stop offset=".75" stop-color="#9a7024"/><stop offset="1" stop-color="#5c3f12"/></radialGradient>
    <filter id="kG${u}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".004 .09" numOctaves="3" seed="${seed}"/><feColorMatrix values="0 0 0 0 .12  0 0 0 0 .06  0 0 0 0 .02  0 0 0 -2.2 1.25"/></filter>
    <filter id="kH${u}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".028" numOctaves="4" seed="${seed+3}"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .24  0 0 0 0 .12  0 0 0 -1.9 1.05"/></filter>
    <radialGradient id="kR${u}" r=".5" cx=".5" cy=".5"><stop offset=".83" stop-color="#fff" stop-opacity=".0"/><stop offset=".845" stop-color="#fff" stop-opacity=".5"/><stop offset=".88" stop-color="#fff" stop-opacity="0"/><stop offset=".965" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
    <radialGradient id="kS${u}" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".72" stop-color="#fff" stop-opacity="0"/><stop offset=".93" stop-color="#5a3a1a" stop-opacity=".12"/><stop offset="1" stop-color="#3a220c" stop-opacity=".5"/></radialGradient>
    <linearGradient id="kL${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
    <clipPath id="kC${u}"><circle r="198"/></clipPath><mask id="kM${u}"><circle r="198" fill="#fff"/><circle r="166" fill="#000"/></mask></defs>
    <circle r="198" class="kmp-wood"/>
    <g mask="url(#kM${u})"><rect x="-200" y="-200" width="400" height="400" filter="url(#kG${u})" transform="rotate(${kF(r()*180)})"/></g>
    <circle r="198" fill="url(#kR${u})"/>
    <circle r="190" fill="none" stroke="#000" stroke-opacity=".22" stroke-width=".8"/><circle r="172" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width=".8"/>
    ${tacks}
    <circle r="166" class="kmp-hide"/>
    <g clip-path="url(#kC${u})"><circle r="166" filter="url(#kH${u})" opacity=".2"/></g>
    <circle r="166" fill="url(#kS${u})"/>
    ${print?`<g class="kmp-print"><circle r="158" fill="none" stroke-width=".7"/><circle r="142" fill="none" stroke-width=".7"/><circle r="139" fill="none" stroke-width=".35"/><g class="kmp-lv">${leaves}${dots}</g></g>`:''}
    <circle r="198" fill="url(#kL${u})"/>
    <circle r="166" fill="none" stroke="#3a220c" stroke-opacity=".35" stroke-width="1.2"/></svg>`}
let kCache={};
const kD=(seed,print)=>kCache[seed+'-'+print]||(kCache[seed+'-'+print]=kDrum(seed,print));
const kSash=(c,cls)=>`<div class="kmp-sash ${cls}"><i class="kmp-songket" style="${c.sash?`--sash:${c.sash}`:''}"></i></div>`;
const kTacks=K.uri(`<svg ${NS} viewBox="0 0 22 14"><defs><radialGradient id="t" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff4c8"/><stop offset=".3" stop-color="#e3be62"/><stop offset=".75" stop-color="#9a7024"/><stop offset="1" stop-color="#5c3f12"/></radialGradient></defs><circle cx="11.8" cy="7.9" r="4" fill="#000" opacity=".25"/><circle cx="11" cy="7" r="3.8" fill="url(#t)"/></svg>`);
const kRing=K.uri(`<svg ${NS} viewBox="-20 -20 40 40"><circle r="17" fill="none" stroke="#000" stroke-width="2.4"/><circle r="12" fill="none" stroke="#000" stroke-width=".8"/>${K.ring(12,14.6,0,0).map(([x,y])=>`<circle cx="${kF(x)}" cy="${kF(y)}" r="1.1"/>`).join('')}<circle r="2"/></svg>`);
FAMILY({key:'kompang',name:'Kompang',meaning:'Wedding drum',
  blurb:'A kompang seen from above: a turned wood rim set with brass tacks, the names printed on the stretched skin, resting on a songket runner. The drum lifts away to open.',
  fonts:{d:"'IM Fell English SC', serif",s:"'IM Fell English', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',d=o.date?new Date(o.date+'T00:00:00'):null,ok=d&&!isNaN(d);
    return `<section class="page pg-kompang" style="--hide:${th.c.hide}">${kSash(th.c,'pg')}
      <div class="kmp-card reveal"><i class="kmp-tk"></i>
        <div class="kmp-mini">${kD(7,0)}<p class="kmp-day">${ok?`<b>${d.getDate()}</b><small>${esc(MONTHS[o.lang][d.getMonth()])}</small>`:''}</p></div>
        ${o.bismillah?'<p class="kmp-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <p class="kmp-k kicker">${ev(o,L)}</p>
        <h1 class="kmp-names">${esc(n1)}<i>&amp;</i>${esc(n2)}</h1>
        <p class="kmp-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="kmp-hj">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="kmp-ven">${esc(o.venue)}</p>`:''}
        <a class="kmp-plaque" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-kompang" style="--hide:${th.c.hide}"><i class="kmp-mat"></i>${kSash(th.c,'cv')}
      <div class="kmp-d2">${kD(29,0)}</div>
      <div class="kmp-lift"><div class="kmp-d1">${kD(13,1)}</div>
        <div class="kmp-txt"><p class="kmp-k">${ev(o,L)}</p><p class="kmp-names">${esc(n1)}<i>&amp;</i>${esc(n2)}</p>
          <p class="kmp-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div></div>
      <div class="kmp-foot">${guest?`<p class="kmp-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="kmp-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.setProperty('--ktacks',kTacks);el.style.setProperty('--kring',kRing);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'nangka',n:'Nangka',desc:'Honey jackfruit wood on a dark table',c:{ground:'#2b211a',sheet:'#fbf4e4',ink:'#33261b',accent:'#7c2a1f',gold:'#b8914a',pagefg:'#f1e6d2',wood:'#c58a43',hide:'#efe0c0'}},
    {k:'merbau',n:'Merbau',desc:'Dark merbau rim on pale mengkuang',c:{ground:'#d8c9ad',sheet:'#fdf8ec',ink:'#33261b',accent:'#6a2c1c',gold:'#a88644',pagefg:'#33261b',wood:'#5e321d',hide:'#f1e4c6'}},
    {k:'lakar',n:'Merah Lakar',desc:'Red lacquer rim on deep green',c:{ground:'#18302a',sheet:'#fbf5e8',ink:'#2d2420',accent:'#9a2620',gold:'#c4a055',pagefg:'#eef0e4',wood:'#9a2a20',hide:'#f0e3c6'}},
    {k:'zamrud',n:'Zamrud',desc:'Cream skin with an emerald songket sash',c:{ground:'#e6ddc9',sheet:'#fdf9ef',ink:'#26302a',accent:'#1f5a44',gold:'#a88a4c',pagefg:'#26302a',wood:'#a8723f',hide:'#f3e8cf',sash:'#1d5a42'}},
    {k:'marun',n:'Marun',desc:'Honey rim on a maroon cloth',c:{ground:'#4a1820',sheet:'#fbf3e6',ink:'#35221e',accent:'#7a1f2a',gold:'#c6a157',pagefg:'#f6e8dc',wood:'#94603a',hide:'#efe0c2'}},
    {k:'nila',n:'Nila',desc:'Warm wood on indigo, indigo sash',c:{ground:'#1c2846',sheet:'#fbf6ea',ink:'#252a38',accent:'#2b3f78',gold:'#c4a259',pagefg:'#eef0f5',wood:'#a8733f',hide:'#f0e4c8',sash:'#283c78'}},
    {k:'sage',n:'Sage',desc:'Light wood on sage, sage sash',c:{ground:'#cbd3bf',sheet:'#fbfcf4',ink:'#2b3329',accent:'#334c2d',gold:'#a6905a',pagefg:'#2b3329',wood:'#a87a4a',hide:'#f2e8cf',sash:'#4f6c48'}},
    {k:'eboni',n:'Eboni',desc:'Ebony rim, gold tacks, black cloth',c:{ground:'#121110',sheet:'#f8f2e4',ink:'#24201b',accent:'#563a12',gold:'#c9a65a',pagefg:'#eee6d4',wood:'#2c2520',hide:'#ede0c2'}},
  ]});
