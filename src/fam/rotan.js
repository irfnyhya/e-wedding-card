/* rotan (round 11c): a pale card framed in bent rattan. A thin rattan rod runs round the card with cane bindings near
   each corner, and in each corner sits a small fan of Vienna cane webbing (the open octagonal weave) under a curved
   rod, as on the corner braces of a rattan chair. The middle is plain cream paper with the names in brush script.
   Cover: tap "Buka Jemputan" and the framed panel swings up on its top edge like a cabinet door.
   Page: the first screen is the framed card (kicker, names, date row, venue); photo, Hijri date, time and the
   details button follow below on the same paper. Skin: cards with a strip of cane webbing across the top. */
needFont('Alex+Brush');
needFont('EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500');
const rF=v=>(+v).toFixed(1);
// one 14px tile of Vienna cane: paired horizontals and verticals, two diagonals; each strand a dark edge, the cane, a highlight
const rTile=(id,s)=>{const h=s/2,str=(d,w)=>`<path d="${d}" class="rt-e" stroke-width="${w+1.1}"/><path d="${d}" class="rt-c" stroke-width="${w}"/><path d="${d}" class="rt-h" stroke-width="${rF(w*.32)}" transform="translate(-.35 -.35)"/>`;
  const H=`M-2 -1.3H${s+2}M-2 1.3H${s+2}M-2 ${s-1.3}H${s+2}M-2 ${s+1.3}H${s+2}`,V=`M-1.3 -2V${s+2}M1.3 -2V${s+2}M${s-1.3} -2V${s+2}M${s+1.3} -2V${s+2}`;
  const D1=`M${h-2} -2L${s+2} ${h+2}M-2 ${h-2}L${h+2} ${s+2}`,D2=`M-2 ${h+2}L${h+2} -2M${h-2} ${s+2}L${s+2} ${h-2}`;
  return `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${s}" height="${s}"><g fill="none">${str(D1,1.7)}${str(V,1.6)}${str(D2,1.7)}${str(H,1.6)}</g></pattern>`};
// the webbing in the theme's own cane colours, as a repeating image
const rWeb=(c)=>K.uri(`<svg ${NS} width="56" height="56" viewBox="0 0 56 56"><defs>${rTile('t',14)}<style>.rt-e{stroke:${c.cdk}}.rt-c{stroke:${c.cane}}.rt-h{stroke:#fff6e0;opacity:.7}</style></defs><rect width="56" height="56" fill="url(#t)"/></svg>`);
const rC={};
const rV=(th)=>{const c=th.c,k=th.id||'x';return `--cane:${c.cane};--cdk:${c.cdk};--lab:${c.lab};--rweb:${rC[k]||(rC[k]=rWeb(c))}`};
const rWhen=(o)=>{const d=new Date((o.date||'')+'T00:00:00');if(isNaN(d))return '';const l=o.lang==='en'?'en':'ms';
  return `<div class="rtn-when"><span>${DAYS[l][d.getDay()]}</span><b>${d.getDate()}</b><span>${MONTHS[l][d.getMonth()]} ${d.getFullYear()}</span></div>`};
const rTime=(o)=>o.start?fmtTime(o.start,o.lang)+(o.end?' – '+fmtTime(o.end,o.lang):''):'';
// the frame: four corner fans of webbing, the rod, and eight bindings
const rFrame=`<i class="rtn-fan f1"></i><i class="rtn-fan f2"></i><i class="rtn-fan f3"></i><i class="rtn-fan f4"></i><i class="rtn-rod"></i>${['t1','t2','b1','b2','l1','l2','r1','r2'].map(k=>`<i class="rtn-w ${k}"></i>`).join('')}`;
FAMILY({key:'rotan',name:'Rotan',meaning:'Rattan frame',
  blurb:'A pale card framed in bent rattan, with small fans of cane webbing in the corners and the names in brush script. The framed panel swings up like a cabinet door to open.',
  fonts:{d:"'EB Garamond', serif",s:"'Alex Brush', cursive",b:"'EB Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=rTime(o);
    return `<section class="page pg-rotan" style="${rV(th)}">
      <div class="rtn-hero">${rFrame}
        ${o.bismillah?'<p class="rtn-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <p class="rtn-k kicker reveal">${ev(o,L)}</p>
        <h1 class="rtn-names reveal">${esc(n1)}<i>&amp;</i>${esc(n2)}</h1>
        <div class="reveal d2">${rWhen(o)}</div>
        ${o.venue?`<p class="rtn-ven reveal d2">${esc(o.venue)}</p>`:''}</div>
      <div class="rtn-more"><i class="rtn-strip"></i>
        ${o.hijri?`<p class="rtn-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="rtn-tm">${esc(tm)}</p>`:''}
        <a class="rtn-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-rotan" style="${rV(th)}"><i class="rtn-wall"></i>
      <div class="rtn-door"><i class="rtn-paper"></i>${rFrame}
        <div class="rtn-txt"><p class="rtn-k">${ev(o,L)}</p><p class="rtn-names">${esc(n1)}<i>&amp;</i>${esc(n2)}</p><p class="rtn-date">${esc(fmtDate(o.date,o.lang))}</p></div>
        <div class="rtn-guest">${guest?`<p class="rtn-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="rtn-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+rV(th);const sc=$('.scroller',el);
    // the first screen is one phone screen tall, its frame ending above the dock; the photo goes below it
    const fit=()=>{const h=sc?sc.clientHeight:0,d=$('.dock',el)?.offsetHeight||0;if(h>300){el.style.setProperty('--rtfold',h+'px');el.style.setProperty('--rtdock',d+'px')}};
    fit();requestAnimationFrame(fit);if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    const ph=$('.pg-rotan .couple-ph.front',el),more=$('.pg-rotan .rtn-more',el);if(ph&&more)more.insertBefore(ph,more.children[1]||null);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'asli',n:'Rotan Asli',desc:'Cream card framed in natural rattan',c:{ground:'#ece4d4',sheet:'#fcf8ef',ink:'#3a2c1c',accent:'#6a4420',lab:'#664825',gold:'#b08d55',pagefg:'#3a2c1c',cane:'#d7b47a',cdk:'#7a5426'}},
    {k:'sage',n:'Sage',desc:'Sage-tinted card framed in natural rattan',c:{ground:'#dfe5d6',sheet:'#fafbf5',ink:'#2b3328',accent:'#3d5837',lab:'#475c40',gold:'#a8935f',pagefg:'#2b3328',cane:'#d4b57e',cdk:'#6f5028'}},
    {k:'jambu',n:'Jambu',desc:'Blush card framed in light rattan',c:{ground:'#f2e2dc',sheet:'#fffaf7',ink:'#442e2c',accent:'#7a3a43',lab:'#734249',gold:'#bf9a7a',pagefg:'#442e2c',cane:'#dfc28d',cdk:'#7d5a2f'}},
    {k:'terakota',n:'Terakota',desc:'Peach card framed in honey rattan',c:{ground:'#f3e0d3',sheet:'#fdf7f1',ink:'#3a2418',accent:'#86391e',lab:'#7a3f25',gold:'#b5844c',pagefg:'#3a2418',cane:'#dcb97f',cdk:'#74461f'}},
    {k:'hitam',n:'Rotan Hitam',desc:'White card framed in black lacquered rattan',c:{ground:'#e6e2da',sheet:'#fcfaf6',ink:'#2a2622',accent:'#2a2622',lab:'#4a433b',gold:'#8c7a62',pagefg:'#2a2622',cane:'#3d362f',cdk:'#0d0b0a'}},
    {k:'zaitun',n:'Zaitun',desc:'Deep olive card framed in pale rattan',c:{ground:'#33381f',sheet:'#3f4429',ink:'#f3f0e0',accent:'#ecd59a',lab:'#e0dac0',gold:'#c8ae70',pagefg:'#f1efdf',cane:'#dbbd84',cdk:'#2a2610'}},
    {k:'nila',n:'Biru Dakwat',desc:'Ink-blue card framed in natural rattan',c:{ground:'#162034',sheet:'#1f2c46',ink:'#eef0f4',accent:'#e8cb92',lab:'#d6dae4',gold:'#c5a368',pagefg:'#eef0f4',cane:'#dcbc80',cdk:'#3a2810'}},
    {k:'walnut',n:'Walnut',desc:'Walnut-brown card framed in stained rattan',c:{ground:'#261b12',sheet:'#36271d',ink:'#f2e8d8',accent:'#ebcb90',lab:'#e0d2bb',gold:'#b8905a',pagefg:'#f2e8d8',cane:'#b98450',cdk:'#1a0f06'}},
  ]});
