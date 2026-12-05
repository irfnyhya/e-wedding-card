/* tanjak (round 11c): an ivory wedding card framed like a royal invitation. A band of songket runs along the head and foot of
   the card, a fine gilt double rule with pucuk rebung corners frames the paper, and a small songket tanjak sits on the top
   band as the crest. The middle is plain paper: the names in Alex Brush, everything else in Cormorant Garamond.
   Cover: tap "Buka Jemputan"; the tanjak crest is lifted away and the card fades into the opened page.
   Page: the same framed first screen (kicker, names, date row, venue); the photo, Hijri date, time and details below.
   Skin: paper cards headed by a strip of songket. */
needFont('Alex+Brush');
let tnN=0;
// the tanjak (no cushion): a small crest; ids are numbered so several cards on one page never share them
const tnHat=()=>{const id='tnj'+(++tnN),T=A+'pd-textile-2.jpg';
  const piece=(d,m,shade,lit)=>`<path d="${d}" style="fill:var(--accent)"/><path d="${d}" style="fill:var(--gold)" mask="url(#${id}${m})"/>
    ${shade?`<path d="${d}" fill="#000" opacity="${shade}"/>`:''}${lit?`<path d="${d}" fill="url(#${id}l)" opacity="${lit}"/>`:''}
    <path d="${d}" fill="none" style="stroke:var(--gold)" stroke-width="3" stroke-linejoin="round"/>`;
  const band='M36 150C90 136 210 136 264 150L268 196C210 214 90 214 32 196Z';
  return `<svg class="tnj-svg" viewBox="20 0 260 220" aria-hidden="true"><defs>
    <filter id="${id}g" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="3.4" intercept="-.62"/><feFuncG type="linear" slope="3.4" intercept="-.62"/><feFuncB type="linear" slope="3.4" intercept="-.62"/></feComponentTransfer></filter>
    <mask id="${id}b" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="250"><image href="${T}" x="-30" y="-40" width="520" height="437" preserveAspectRatio="none" filter="url(#${id}g)"/></mask>
    <mask id="${id}n" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="250"><image href="${T}" x="-120" y="146" width="620" height="521" preserveAspectRatio="none" filter="url(#${id}g)"/></mask>
    <linearGradient id="${id}l" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <g class="tnj-cloth">
      ${piece('M40 152L72 92L114 150Z','b',.3)}
      ${piece('M126 150L198 26L248 150Z','b',.38)}
      ${piece(band,'n',0,.18)}
      ${piece('M106 152L160 12L232 152Z','b',.06,.35)}
      ${piece('M142 154L174 42L210 156Z','b',.24)}
      ${piece('M108 198L150 148L194 200C172 206 128 206 108 198Z','b',.14,.2)}
      <circle cx="160" cy="12" r="3.2" style="fill:var(--gold)"/></g></svg>`};
// a gilt corner: a pucuk rebung bracket (mask)
const TN_CORNER=K.uri(`<svg ${NS} viewBox="0 0 40 40"><path d="M2 38V2H38" fill="none" stroke="#000" stroke-width="1.2"/><path d="M6 34V6H34" fill="none" stroke="#000" stroke-width=".5"/><path d="M10 10l8 3-5 5zM10 22l5-3v9zM22 10l-3 5h9z"/><circle cx="10" cy="10" r="1.6"/></svg>`);
// the songket band: a repeat of small gold lozenges and pucuk rebung teeth (mask), laid over the songket colour
const TN_BAND=K.uri(`<svg ${NS} viewBox="0 0 36 22"><path d="M0 2.2H36M0 19.8H36" stroke="#000" stroke-width="1"/><path d="M18 5.5L23 11 18 16.5 13 11Z" fill="none" stroke="#000" stroke-width="1"/><path d="M18 8.6L20.2 11 18 13.4 15.8 11Z"/><path d="M0 5L4 11 0 17M36 5L32 11 36 17" fill="none" stroke="#000" stroke-width=".9"/><circle cx="9" cy="11" r="1.1"/><circle cx="27" cy="11" r="1.1"/></svg>`);
const TN_RULE=K.uri(`<svg ${NS} viewBox="0 0 140 14"><path d="M0 7H54M86 7H140" stroke="#000" stroke-width=".7"/><path d="M70 2L75 7 70 12 65 7Z" fill="none" stroke="#000" stroke-width=".8"/><circle cx="70" cy="7" r="1.3"/><circle cx="59" cy="7" r="1"/><circle cx="81" cy="7" r="1"/></svg>`);
const tnVars=c=>`--pbl:${parseInt(c.ground.slice(1,3),16)<128?'multiply':'soft-light'};--tnk:${c.nm};--tnl:${c.lab};--tnln:${c.ln};--tncorner:${TN_CORNER};--tnband:${TN_BAND};--tnrule:${TN_RULE}`;
const tnFrame=()=>`<i class="tnj-band t"></i><i class="tnj-band b"></i><i class="tnj-fr"></i><i class="tnj-cn a"></i><i class="tnj-cn b"></i><i class="tnj-cn c"></i><i class="tnj-cn d"></i>`;
const tnWhen=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';
  return `<div class="tnj-when"><span>${esc(DAYS[o.lang][d.getDay()])}</span><b>${d.getDate()}</b><span>${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}</span></div>`};
FAMILY({key:'tanjak',name:'Tanjak',meaning:'Songket headcloth',
  blurb:'An ivory card framed with bands of songket and a fine gilt rule, a small songket tanjak as its crest, the names in a flowing script. The tanjak is lifted away to open.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Alex Brush', cursive",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang);
    return `<section class="page pg-tanjak" style="${tnVars(th.c)}">
      <div class="tnj-fold">${tnFrame()}<div class="tnj-crest reveal">${tnHat()}</div>
        <div class="tnj-front">
          <p class="tnj-k kicker reveal">${ev(o,L)}</p>
          <h1 class="tnj-names reveal d1">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
          <div class="reveal d2">${tnWhen(o)}</div>
          ${o.venue?`<p class="tnj-ven reveal d2">${esc(o.venue)}</p>`:''}
        </div></div>
      <div class="tnj-more">
        ${o.bismillah?'<p class="tnj-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="tnj-rule"></i>
        ${o.hijri?`<p class="tnj-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="tnj-tm">${tm}</p>`:''}
        <div class="tnj-links"><a href="#" data-go="when">${en?'Event details':'Maklumat Majlis'}</a>${o.x_rsvp?`<a href="#" data-go="rsvp">${en?'Kindly reply':'Sahkan Kehadiran'}</a>`:''}</div>
      </div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-tanjak" style="${tnVars(th.c)}">${tnFrame()}<div class="tnj-crest">${tnHat()}</div>
      <div class="tnj-txt"><p class="tnj-k">${ev(o,L)}</p><p class="tnj-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>${tnWhen(o)}</div>
      <div class="tnj-foot">${guest?`<p class="tnj-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="tnj-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+tnVars(th.c);const sc=$('.scroller',el),pg=$('.pg-tanjak',el);
    // the couple photo goes below the first screen
    const ph=$('.couple-ph.front',el),more=$('.tnj-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'krim',n:'Krim',desc:'Ivory paper, maroon songket bands, gilt rule',c:{ground:'#f8f2e6',sheet:'#fffcf4',ink:'#3a2a1c',accent:'#6e1622',gold:'#c9a04e',pagefg:'#3a2a1c',nm:'#6a1622',lab:'#7a5320',ln:'#b08a40'}},
    {k:'kuning',n:'Kuning Diraja',desc:'Champagne paper, royal yellow songket',c:{ground:'#f7f0dc',sheet:'#fffbef',ink:'#33291a',accent:'#b8860e',gold:'#f8e7a8',pagefg:'#33291a',nm:'#6e4606',lab:'#6e5420',ln:'#b08a40'}},
    {k:'teal',n:'Teal',desc:'Sea-mist paper, teal songket with gold',c:{ground:'#edf3f1',sheet:'#fbfdfc',ink:'#1d2e2e',accent:'#155e63',gold:'#d2ae5c',pagefg:'#1d2e2e',nm:'#10494d',lab:'#3a5c59',ln:'#a88a45'}},
    {k:'ungu',n:'Ungu',desc:'Lilac paper, purple songket with gold',c:{ground:'#f4eef3',sheet:'#fdfafc',ink:'#2c1f33',accent:'#4d1f64',gold:'#d4ae5e',pagefg:'#2c1f33',nm:'#481c5e',lab:'#664670',ln:'#a8884a'}},
    {k:'marun',n:'Marun Emas',desc:'Deep maroon with gold songket',c:{ground:'#3b1219',sheet:'#fbf4e4',ink:'#33201c',accent:'#6e1420',gold:'#d6aa52',pagefg:'#f2e6cf',nm:'#f1d9a2',lab:'#dcbb72',ln:'#c69c4c'}},
    {k:'zamrud',n:'Zamrud',desc:'Dark jade with emerald songket',c:{ground:'#0f2a20',sheet:'#f8f4e4',ink:'#1c2a22',accent:'#12553c',gold:'#d6ae55',pagefg:'#e9e5d2',nm:'#efdcaa',lab:'#d6b462',ln:'#bd9a4c'}},
    {k:'nila',n:'Nila',desc:'Midnight navy with gold songket',c:{ground:'#121b36',sheet:'#f8f3e6',ink:'#1d2336',accent:'#23356a',gold:'#d8b05a',pagefg:'#ece6d6',nm:'#efdcae',lab:'#d8b866',ln:'#c09c50'}},
    {k:'hitam',n:'Hitam',desc:'Charcoal with black and gold songket',c:{ground:'#1c1b1a',sheet:'#f6f0e2',ink:'#1f1b17',accent:'#0f0e0e',gold:'#d4ae5e',pagefg:'#eee6d4',nm:'#ecd7a4',lab:'#d4b468',ln:'#bc9a52'}},
  ]});
