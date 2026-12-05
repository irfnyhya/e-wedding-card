/* aura: modern stationery in light. Soft orbs of colour, out of focus, behind a sheet of frosted glass with a polished
   edge: fine sans caps, the names in a high-contrast serif, the date set large in thin numerals, a printer's register
   mark in each corner and a few etched rings in the glass. A fine grain sits over everything like a printed gradient.
   Cover: tap "Buka Jemputan" and the glass clears and slides up. Page: a second pane of glass over the same light.
   Skin: frosted panes with a hairline edge, spaced sans headings over a short gradient rule. */
const auF=n=>(+n).toFixed(1);
const AU_GRAIN=K.uri(`<svg ${NS} viewBox="0 0 160 160"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .55 0"/></filter><rect width="160" height="160" filter="url(#n)"/></svg>`);
// etched rings and register marks, drawn in white on the glass
const auEtch=`<svg class="aur-etch" viewBox="0 0 300 460" preserveAspectRatio="none" ${NS} aria-hidden="true">
  <g fill="none" stroke="#fff" stroke-width=".7" opacity=".55">${[60,74,88,102].map(r=>`<circle cx="300" cy="0" r="${r}"/>`).join('')}${[40,52].map(r=>`<circle cx="0" cy="460" r="${r}"/>`).join('')}</g>
  <g fill="none" stroke="currentColor" stroke-width=".6" opacity=".6">${[[16,16],[284,16],[16,444],[284,444]].map(([x,y])=>`<path d="M${x-7} ${y}H${x+7}M${x} ${y-7}V${y+7}"/><circle cx="${x}" cy="${y}" r="3.4"/>`).join('')}</g></svg>`;
const auDate=o=>{const d=String(o.date||'').split('-');return d.length===3?`${d[2]}<i>.</i>${d[1]}`:''};
const auYear=o=>String(o.date||'').slice(0,4);
const auVars=c=>`--o1:${c.o1};--o2:${c.o2};--o3:${c.o3};--gl:${c.gl};--gt:${c.gt};--gk:${c.gk};--augrain:${AU_GRAIN}`;
const auOrbs=`<i class="aur-orbs"><b class="a"></b><b class="b"></b><b class="c"></b><b class="d"></b></i><i class="aur-grain"></i>`;
FAMILY({key:'aura',name:'Aura',meaning:'Soft gradient',
  blurb:'Modern: a frosted-glass card over soft, out-of-focus orbs of colour, fine sans caps and the names in a clean serif. The glass clears and slides up.',
  fonts:{d:"'Jost', sans-serif",s:"'Bodoni Moda', serif",b:"'Jost', sans-serif"},ms:1250,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-aura" style="${auVars(th.c)}">${auOrbs}
      <div class="aur-pane aur-ppane reveal">${auEtch}
        <p class="aur-meta"><span>${en?'Invitation':'Jemputan'}</span><span>${esc(auYear(o))}</span></p>
        <p class="aur-k kicker">${ev(o,L)}</p>
        <h1 class="aur-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <p class="aur-big">${auDate(o)}</p>
        <p class="aur-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="aur-hj">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="aur-ven">${esc(o.venue)}</p>`:''}</div>
      <a class="aur-pill reveal d2" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-aura" style="${auVars(th.c)}">${auOrbs}
      <div class="aur-pane aur-glass">${auEtch}
        <p class="aur-meta"><span>${en?'Invitation':'Jemputan'}</span><span>${esc(auYear(o))}</span></p>
        <p class="aur-k">${ev(o,L)}</p>
        <p class="aur-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>
        <p class="aur-big">${auDate(o)}</p>${o.venue?`<p class="aur-v">${esc(o.venue)}</p>`:''}
        <div class="aur-foot">${guest?`<p class="aur-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}
          <${tag} class="aur-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+auVars(th.c);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'lilac',n:'Lilac Pic',desc:'Lilac and peach light',c:{ground:'#efe6f0',sheet:'#fbf8fb',ink:'#2e2836',accent:'#3a2f4a',gold:'#b49ab8',pagefg:'#2e2836',o1:'#c9a7e6',o2:'#ffc2a6',o3:'#f2d7ef',gl:'rgba(255,255,255,.34)',gt:'#2e2836',gk:'#6b5482'}},
    {k:'pudina',n:'Pudina Langit',desc:'Mint and sky light',c:{ground:'#e3f1ee',sheet:'#f8fcfb',ink:'#1f2e2d',accent:'#1f3a3a',gold:'#8fb8b2',pagefg:'#1f2e2d',o1:'#9fe0cc',o2:'#a9cdf2',o3:'#e6f6d9',gl:'rgba(255,255,255,.34)',gt:'#1f2e2d',gk:'#2f6a66'}},
    {k:'mawar',n:'Mawar Emas',desc:'Rose and gold light',c:{ground:'#f4e4e0',sheet:'#fdf9f6',ink:'#3a2629',accent:'#4a2a30',gold:'#c8a46a',pagefg:'#3a2629',o1:'#f0a9b4',o2:'#f3d08e',o3:'#fbe1dc',gl:'rgba(255,255,255,.32)',gt:'#3a2629',gk:'#8a4a52'}},
    {k:'biru',n:'Biru Ungu',desc:'Blue and violet light',c:{ground:'#e3e6f6',sheet:'#f8f9fd',ink:'#1f2340',accent:'#232a55',gold:'#9aa2d4',pagefg:'#1f2340',o1:'#8ea8f2',o2:'#c5a3ef',o3:'#dcecff',gl:'rgba(255,255,255,.3)',gt:'#1f2340',gk:'#3b4794'}},
    {k:'sage',n:'Sage Krim',desc:'Sage and cream light',c:{ground:'#eceee2',sheet:'#fbfbf5',ink:'#262c22',accent:'#2c3626',gold:'#b2b893',pagefg:'#262c22',o1:'#b9cca0',o2:'#f2e3bf',o3:'#dfe8d0',gl:'rgba(255,255,255,.34)',gt:'#262c22',gk:'#566a48'}},
    {k:'koral',n:'Koral Merah Jambu',desc:'Coral and pink light',c:{ground:'#fbe4de',sheet:'#fffaf7',ink:'#3a2420',accent:'#4a2722',gold:'#e8a796',pagefg:'#3a2420',o1:'#ff9a83',o2:'#f7a8c8',o3:'#ffe0c9',gl:'rgba(255,255,255,.3)',gt:'#3a2420',gk:'#a2453a'}},
    {k:'malam',n:'Malam',desc:'Violet, plum and blue light at night',c:{ground:'#0f1022',sheet:'#1a1b2f',ink:'#ecebf5',accent:'#f4eefe',gold:'#8f86c4',pagefg:'#ecebf5',o1:'#4b33a8',o2:'#a23a82',o3:'#1f5a9a',gl:'rgba(14,14,32,.58)',gt:'#f4f2fb',gk:'#c9bff0'}},
    {k:'mono',n:'Mono',desc:'Silver greys, black type',c:{ground:'#e6e6e6',sheet:'#fafafa',ink:'#1c1c1c',accent:'#141414',gold:'#a8a8a8',pagefg:'#1c1c1c',o1:'#bdbdbd',o2:'#f4f4f4',o3:'#d3d3d3',gl:'rgba(255,255,255,.32)',gt:'#161616',gk:'#555555'}},
  ]});
