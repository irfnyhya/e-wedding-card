/* tanjak: a songket tanjak (tengkolok) folded into its peaked shape and set on a small velvet cushion with gold piping and
   tassels, resting on the head of a thick cream card with a gilt edge. The songket is the real woven cloth: gold bunga
   tabur on the body and a gold border on the band, recoloured to each colourway; each pleat has its own light and a gold
   trim. The names are on the card below in a flowing script.
   Cover: tap "Buka Jemputan"; the tanjak is lifted up and away and the card comes forward.
   Page: the card with the tanjak resting small at its head. Skin: cream cards headed by a strip of songket. */
needFont('Great+Vibes');
let tnN=0;
// the tanjak and its cushion, one svg; ids are numbered so several cards on one page never share them
const tnHat=()=>{const id='tnj'+(++tnN),T=A+'pd-textile-2.jpg';
  const piece=(d,m,shade,lit)=>`<path d="${d}" style="fill:var(--accent)"/><path d="${d}" style="fill:var(--gold)" mask="url(#${id}${m})"/>
    ${shade?`<path d="${d}" fill="#000" opacity="${shade}"/>`:''}${lit?`<path d="${d}" fill="url(#${id}l)" opacity="${lit}"/>`:''}
    <path d="${d}" fill="none" style="stroke:var(--gold)" stroke-width="2.4" stroke-linejoin="round"/><path d="${d}" fill="none" style="stroke:var(--accent)" stroke-width=".8" stroke-linejoin="round" opacity=".9"/>`;
  const band='M36 150C90 136 210 136 264 150L268 196C210 214 90 214 32 196Z';
  return `<svg class="tnj-svg" viewBox="0 0 300 250" aria-hidden="true"><defs>
    <filter id="${id}g" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="3.4" intercept="-.62"/><feFuncG type="linear" slope="3.4" intercept="-.62"/><feFuncB type="linear" slope="3.4" intercept="-.62"/></feComponentTransfer></filter>
    <mask id="${id}b" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="250"><image href="${T}" x="-30" y="-40" width="520" height="437" preserveAspectRatio="none" filter="url(#${id}g)"/></mask>
    <mask id="${id}n" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="250"><image href="${T}" x="-120" y="146" width="620" height="521" preserveAspectRatio="none" filter="url(#${id}g)"/></mask>
    <linearGradient id="${id}l" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient></defs>
    <g class="tnj-cush"><path d="M14 214C14 192 286 192 286 214C286 240 14 240 14 214Z" style="fill:var(--cush)"/><path d="M14 214C14 192 286 192 286 214C286 240 14 240 14 214Z" fill="url(#${id}c)"/>
      <path d="M14 214C14 192 286 192 286 214C286 240 14 240 14 214Z" fill="none" style="stroke:var(--gold)" stroke-width="1.6"/>
      <path d="M16 214C40 220 260 220 284 214" fill="none" style="stroke:var(--gold)" stroke-width=".8" stroke-dasharray="1.2 2.2"/>
      ${[[12,214,-1],[288,214,1]].map(([x,y,d])=>`<circle cx="${x}" cy="${y}" r="3.4" style="fill:var(--gold)"/>${Array.from({length:7},(_,i)=>`<path d="M${x} ${y+2}q${d*(i-3)*.6} 10 ${d*(1.5+(i-3)*1.1)} 22" fill="none" style="stroke:var(--gold)" stroke-width=".7"/>`).join('')}`).join('')}</g>
    <g class="tnj-cloth">
      ${piece('M40 152L72 92L114 150Z','b',.3)}
      ${piece('M126 150L198 26L248 150Z','b',.38)}
      ${piece(band,'n',0,.18)}
      ${piece('M106 152L160 12L232 152Z','b',.06,.35)}
      ${piece('M142 154L174 42L210 156Z','b',.24)}
      ${piece('M108 198L150 148L194 200C172 206 128 206 108 198Z','b',.14,.2)}
      <path d="M40 158C92 146 208 146 260 158" fill="none" style="stroke:var(--gold)" stroke-width=".8" stroke-dasharray="1 2.4"/>
      <path d="M34 190C90 206 210 206 266 190" fill="none" style="stroke:var(--gold)" stroke-width=".8" stroke-dasharray="1 2.4"/>
      <circle cx="160" cy="12" r="2.6" style="fill:var(--gold)"/></g></svg>`};
// a gilt corner for the card: a pucuk rebung bracket (mask)
const TN_CORNER=K.uri(`<svg ${NS} viewBox="0 0 40 40"><path d="M2 38V2H38" fill="none" stroke="#000" stroke-width="1.4"/><path d="M6 34V6H34" fill="none" stroke="#000" stroke-width=".6"/><path d="M10 10l8 3-5 5zM10 22l5-3v9zM22 10l-3 5h9z"/><circle cx="10" cy="10" r="1.6"/></svg>`);
const TN_RULE=K.uri(`<svg ${NS} viewBox="0 0 140 14"><path d="M0 7H50M90 7H140" stroke="#000" stroke-width=".8"/><path d="M58 12L64 2L70 12M70 12L76 2L82 12" fill="none" stroke="#000" stroke-width=".9"/><path d="M53 7l3-3 3 3-3 3zM81 7l3-3 3 3-3 3z"/></svg>`);
const tnVars=c=>`--cush:${c.cush};--tnk:${c.nm||'var(--accent)'};--tncorner:${TN_CORNER};--tnrule:${TN_RULE}`;
const tnCorners='<i class="tnj-cn a"></i><i class="tnj-cn b"></i><i class="tnj-cn c"></i><i class="tnj-cn d"></i>';
FAMILY({key:'tanjak',name:'Tanjak',meaning:'Songket headcloth',
  blurb:'A songket tanjak folded into its peak and set on a velvet cushion at the head of a gilt-edged card, the names in a flowing script below. The tanjak is lifted away to open.',
  fonts:{d:"'Marcellus', serif",s:"'Great Vibes', cursive",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-tanjak" style="${tnVars(th.c)}"><i class="tnj-ground"></i>
      <div class="tnj-phat reveal">${tnHat()}</div>
      <div class="tnj-pcard reveal d1">${tnCorners}
        <p class="tnj-k kicker">${ev(o,L)}</p>
        <h1 class="tnj-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <i class="tnj-rule"></i>
        <p class="tnj-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="tnj-hj">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="tnj-ven">${esc(o.venue)}</p>`:''}
        <div class="tnj-links"><a href="#" data-go="when">${en?'Event details':'Maklumat Majlis'}</a>${o.x_rsvp?`<a href="#" data-go="rsvp">${en?'Kindly reply':'Sahkan Kehadiran'}</a>`:''}</div>
      </div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-tanjak" style="${tnVars(th.c)}"><i class="tnj-ground"></i>
      <div class="tnj-card">${tnCorners}
        <div class="tnj-foot">${guest?`<p class="tnj-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="tnj-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>
      <div class="tnj-hat">${tnHat()}</div>
      <div class="tnj-zone"><div class="tnj-txt"><p class="tnj-k">${ev(o,L)}</p><p class="tnj-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p><p class="tnj-d">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+tnVars(th.c);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'marun',n:'Marun Emas',desc:'Maroon songket with gold, on a deep velvet',c:{ground:'#2a1014',sheet:'#fbf4e4',ink:'#33201c',accent:'#6e1420',gold:'#d6aa52',pagefg:'#f2e6cf',cush:'#3d2b5a'}},
    {k:'kuning',n:'Kuning Diraja',desc:'Royal yellow songket with pale gold, on deep green',c:{ground:'#15261c',sheet:'#fffaea',ink:'#2e2616',accent:'#c9930f',gold:'#fbefc0',pagefg:'#f1ead2',cush:'#6e1420',nm:'#8a5a06'}},
    {k:'nila',n:'Nila',desc:'Navy songket with gold, on midnight velvet',c:{ground:'#0f1730',sheet:'#f8f3e6',ink:'#1d2336',accent:'#1c2c5c',gold:'#d8b05a',pagefg:'#ece6d6',cush:'#7a1a26'}},
    {k:'zamrud',n:'Zamrud',desc:'Emerald songket with gold, on dark jade',c:{ground:'#0e211a',sheet:'#f8f4e4',ink:'#1c2a22',accent:'#12553c',gold:'#d6ae55',pagefg:'#e9e5d2',cush:'#5a1a2a'}},
    {k:'hitam',n:'Hitam',desc:'Black songket with gold, on charcoal',c:{ground:'#1b1a19',sheet:'#f6f0e2',ink:'#1f1b17',accent:'#151313',gold:'#d4ae5e',pagefg:'#eee6d4',cush:'#6e1420'}},
    {k:'krim',n:'Krim',desc:'Cream songket with gold, on warm ivory',c:{ground:'#e8dcc6',sheet:'#fffaf0',ink:'#38291a',accent:'#e6d3a8',gold:'#a3771f',pagefg:'#38291a',cush:'#7a5a2e',nm:'#7a5320'}},
    {k:'ungu',n:'Ungu',desc:'Purple songket with gold, on plum velvet',c:{ground:'#22132c',sheet:'#fbf5ec',ink:'#2c1f33',accent:'#4d1f64',gold:'#d8b062',pagefg:'#efe5ee',cush:'#14404a'}},
    {k:'teal',n:'Teal',desc:'Teal songket with gold, on pale sea-grey',c:{ground:'#cfdcd9',sheet:'#fdfaf2',ink:'#1d2e2e',accent:'#155e63',gold:'#c79c45',pagefg:'#1d2e2e',cush:'#7a1a26'}},
  ]});
