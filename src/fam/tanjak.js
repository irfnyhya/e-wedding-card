/* tanjak (round 12, redrawn): the groom's tengkolok, drawn as folded songket in fine line on plain paper.
   Two ways of laying out the card, each in light and dark:
     mahkota  the tied tanjak, front view, as a large crest: a songket band round the head, the folds rising to the
              solek (the tall peak), each fold carrying bunga tabur and a crease, the shaded faces hatched;
              the names below in Marcellus, the date set between two lozenges.
     kain     the same cloth before it is tied: a square of songket laid on its point, pucuk rebung teeth round the
              border, bunga tabur inside it, creases at the corners, and the top corner folded down; the names sit in
              the plain middle of the cloth.
   Cover: tap "Buka Jemputan"; the crest rises a little (mahkota) or the folded corner lifts open (kain), then the
   card fades into the opened page.
   Skin: paper cards, each with its top corner folded down like the cloth, headings in Marcellus under a small tanjak. */
let tnN=0;
const tnF=v=>(+v).toFixed(2);
// shared defs: bunga tabur (scattered gold flowers), hatching for shaded faces, pucuk rebung teeth for bands
const tnDefs=(id,k=1)=>`<defs>
  <pattern id="${id}t" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="scale(${k})"><g fill="currentColor"><path d="M3.5 1.4L4.2 3.5 3.5 5.6 2.8 3.5Z M1.4 3.5L3.5 2.8 5.6 3.5 3.5 4.2Z"/><path d="M10.5 8.4L11.2 10.5 10.5 12.6 9.8 10.5Z M8.4 10.5L10.5 9.8 12.6 10.5 10.5 11.2Z"/></g></pattern>
  <pattern id="${id}h" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(35) scale(${k})"><path d="M0 0V3.2" stroke="currentColor" stroke-width=".55"/></pattern>
  <pattern id="${id}r" width="12" height="16" patternUnits="userSpaceOnUse"><path d="M0 15 6 3 12 15M3 15 6 9 9 15" fill="none" stroke="currentColor" stroke-width=".7" stroke-linejoin="round"/><circle cx="6" cy="12.6" r=".8" fill="currentColor"/></pattern></defs>`;
/* one fold: the cloth, its bunga tabur, a crease from the tip, the shaded face hatched, the edge and an inner selvedge.
   The rising edge bows out a little and the falling edge sweeps in, so the folds lean like starched cloth, not pyramids. */
const tnCtl=(p,q,bow)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);return [(p[0]+q[0])/2+dy/l*bow,(p[1]+q[1])/2-dx/l*bow]};
const tnFold=(id,a,tip,b,crease)=>{const c1=tnCtl(a,tip,4),c2=tnCtl(tip,b,-7),pts=[a,c1,tip,c2,b];
  const cx=(a[0]+tip[0]+b[0])/3,cy=(a[1]+tip[1]+b[1])/3,sc=k=>pts.map(([x,y])=>[tnF(cx+(x-cx)*k),tnF(cy+(y-cy)*k)].join(' '));
  const pd=k=>{const [A,C1,T,C2,B]=sc(k);return `M${A}Q${C1} ${T}Q${C2} ${B}Z`};
  const cb=`${crease} ${(a[1]+b[1])/2}`,d=pd(1),T=tip.join(' '),sh=`M${T}L${cb}L${b.join(' ')}Q${c2.map(tnF).join(' ')} ${T}Z`;
  return `<g class="tnj-f"><path class="tc" d="${d}"/><path d="${d}" fill="url(#${id}t)" opacity=".7"/><path d="${sh}" fill="url(#${id}h)" opacity=".55"/>
    <path class="tl" d="M${T}L${cb}" stroke-width=".7"/><path class="tl" d="${pd(.86)}" stroke-width=".45"/><path class="tl" d="${d}" stroke-width="1.25"/></g>`};
/* the tied tanjak, front view */
const tnHat=()=>{const id='tnj'+(++tnN);
  const band='M34 150C90 134 210 134 266 150L270 198C210 216 90 216 30 198Z';
  const bandIn='M37 156C92 141 208 141 263 156M33 192C92 209 208 209 267 192';
  // the band's songket: one row of pucuk rebung standing on the lower edge, a row of small lozenges under the upper edge
  const yb=x=>{const u=(x-150)/120;return 198+13*(1-u*u)},yt=x=>{const u=(x-150)/116;return 150-11*(1-u*u)};
  let rb='',lz='';for(let x=36;x<264;x+=12){const m=x+6,y0=yb(x)-6,y1=yb(x+12)-6,ym=yb(m)-6;
    rb+=`M${x} ${tnF(y0)}L${m} ${tnF(ym-24)}L${x+12} ${tnF(y1)}M${x+3} ${tnF(y0)}L${m} ${tnF(ym-13)}L${x+9} ${tnF(y1)}`;
    lz+=`M${m} ${tnF(yt(m)+9)}l2.2 2.4-2.2 2.4-2.2-2.4Z`}
  return `<svg class="tnj-hat" viewBox="20 0 260 222" aria-hidden="true">${tnDefs(id)}
    ${tnFold(id,[44,152],[84,94],[124,151],100)}
    ${tnFold(id,[132,151],[208,30],[258,152],222)}
    ${tnFold(id,[100,152],[176,5],[236,152],190)}
    ${tnFold(id,[146,153],[183,54],[218,154],196)}
    <g class="tnj-f"><path class="tc" d="${band}"/><path class="tl" d="${rb}" stroke-width=".6"/><path d="${lz}" fill="currentColor"/>
      <path class="tl" d="${bandIn}" stroke-width=".6"/><path class="tl" d="${band}" stroke-width="1.25"/></g>
    ${tnFold(id,[124,204],[156,148],[188,206],164)}
    <path d="M156 176L159.5 181 156 186 152.5 181Z" fill="currentColor"/>
    <circle cx="176" cy="5" r="2.4" fill="currentColor"/></svg>`};
/* the songket square laid on its point; the top corner is folded down along y=-80 */
const tnCloth=()=>{const id='tnk'+(++tnN),s=70;
  // pucuk rebung teeth along the four sides of the square (drawn axis-aligned, then the group is turned 45deg)
  let teeth='';const n=19,o=66.2,i=60.2,w=2*o/n;
  for(let k=0;k<n;k++){const x0=-o+k*w,x1=x0+w,xm=x0+w/2;
    teeth+=`M${tnF(x0)} ${-o}L${tnF(xm)} ${-i}L${tnF(x1)} ${-o}M${tnF(x0+w*.25)} ${-o}L${tnF(xm)} ${tnF(-o+(o-i)*.5)}L${tnF(x1-w*.25)} ${-o}`}
  const side=r=>`<g transform="rotate(${r})"><path d="${teeth}"/></g>`;
  const sq=h=>`M${-h} ${-h}H${h}V${h}H${-h}Z`;
  // creases: short dashed lines from each corner toward the middle, stopping at the plain field
  const cr=[[-s,-s],[s,-s],[s,s],[-s,s]].map(([x,y])=>`M${x*.98} ${y*.98}L${x*.74} ${y*.74}`).join('');
  const cut='M-19 -80L19 -80L99 0L0 99L-99 0Z';
  return `<svg class="tnj-cloth" viewBox="-100 -100 200 200" aria-hidden="true">${tnDefs(id,.42)}
    <clipPath id="${id}c"><path d="${cut}"/></clipPath>
    <path class="tnj-shade" d="${cut}" transform="translate(1.2 2)"/>
    <g clip-path="url(#${id}c)"><g transform="rotate(45)">
      <path class="tc" d="${sq(s)}"/>
      <path d="${sq(59.4)}M${-51} ${-51}V51H51V${-51}Z" fill="url(#${id}t)" fill-rule="evenodd" opacity=".75"/>
      <g class="tl" stroke-width=".5">${side(0)}${side(90)}${side(180)}${side(270)}</g>
      <path class="tl" d="${sq(68.6)}" stroke-width=".9"/><path class="tl" d="${sq(67.4)}" stroke-width=".4"/>
      <path class="tl" d="${sq(59.4)}" stroke-width=".6"/><path class="tl" d="${sq(51)}" stroke-width=".9"/><path class="tl" d="${sq(49.8)}" stroke-width=".4"/>
      <path class="tl" d="${cr}" stroke-width=".45" stroke-dasharray="1.6 1.4"/>
      ${[[-s,0],[s,0],[0,-s],[0,s]].map(([x,y])=>`<path d="M${x*.775} ${y*.775-1.5}L${x*.775+1.5} ${y*.775}L${x*.775} ${y*.775+1.5}L${x*.775-1.5} ${y*.775}Z" fill="currentColor"/>`).join('')}
    </g></g>
    <path class="tl" d="${cut}" stroke-width="1.1"/>
    <g class="tnj-flap"><path class="tnj-back" d="M-19 -80L19 -80L0 -61Z"/><path d="M-19 -80L19 -80L0 -61Z" fill="url(#${id}h)" opacity=".6"/>
      <path class="tl" d="M-19 -80L19 -80L0 -61Z" stroke-width=".9"/><path class="tl" d="M-14 -78.5L14 -78.5L0 -64.5Z" stroke-width=".35"/></g></svg>`};
// the small tanjak over each heading of the skin (mask)
const TN_GLYPH=K.uri(`<svg ${NS} viewBox="0 0 40 30"><g fill="none" stroke="#000" stroke-width="1.3" stroke-linejoin="round"><path d="M6 21L11 13 16 21M14 21L23 2 31 21M20 21L27 9 35 21"/><path d="M4 21C14 19 26 19 36 21L37 27C26 29 14 29 3 27Z"/></g><path d="M20 22L22 24.5 20 27 18 24.5Z"/></svg>`);
const TN_LOZ=K.uri(`<svg ${NS} viewBox="0 0 12 12"><path d="M6 .5 11.5 6 6 11.5 .5 6Z" fill="none" stroke="#000" stroke-width="1"/><path d="M6 4 8 6 6 8 4 6Z"/></svg>`);
const tnLay=th=>th.c.lay||'mahkota';
const tnDark=c=>parseInt(c.ground.slice(1,3),16)<128;
const tnV=c=>`--pbl:${tnDark(c)?'multiply':'soft-light'};--tart:${c.art};--tcl:${c.cl};--tbk:${c.bk};--tnk:${c.nm};--tnl:${c.lab};--tnln:${c.ln};--tglyph:${TN_GLYPH};--tloz:${TN_LOZ}`;
const tnWhen=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';
  return `<div class="tnj-when"><span>${esc(DAYS[o.lang][d.getDay()])}</span><i></i><b>${d.getDate()} ${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}</b></div>`};
const tnArt=lay=>lay==='kain'?`<div class="tnj-kain">${tnCloth()}</div>`:`<i class="tnj-fr"></i><div class="tnj-crest">${tnHat()}</div>`;
// long names step the size down so they stay within two lines each
const tnLen=(a,b)=>{const m=Math.max(String(a||'').length,String(b||'').length);return m>18?' tnj-xlong':m>11?' tnj-long':''};
const tnNames=(n1,n2,tagN,cls='')=>`<${tagN} class="tnj-names${cls}${tnLen(n1,n2)}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tagN}>`;

FAMILY({key:'tanjak',name:'Tanjak',meaning:'Songket headcloth',
  blurb:'The groom\'s songket tanjak in fine line, tied as a crest or laid open as a folded square.',
  fonts:{d:"'Marcellus', serif",s:"'Marcellus', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=tnLay(th);
    return `<section class="page pg-tanjak tnj-lay-${lay}" style="${tnV(th.c)}">
      <div class="tnj-fold">${tnArt(lay)}
        <div class="tnj-front">
          <p class="tnj-k kicker reveal">${ev(o,L)}</p>
          ${tnNames(n1,n2,'h1',' reveal d1')}
          <div class="reveal d2">${tnWhen(o)}</div>
          ${o.venue?`<p class="tnj-ven reveal d2">${esc(o.venue)}</p>`:''}
        </div></div>
      <div class="tnj-more">
        ${o.bismillah?'<p class="tnj-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="tnj-glyph"></i>
        ${o.hijri?`<p class="tnj-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="tnj-tm">${tm}</p>`:''}
        <a class="tnj-btn" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=tnLay(th);
    return `<div class="cover cv-tanjak tnj-lay-${lay}" style="${tnV(th.c)}">${tnArt(lay)}
      <div class="tnj-txt"><p class="tnj-k">${ev(o,L)}</p>${tnNames(n1,n2,'p')}${tnWhen(o)}</div>
      <div class="tnj-foot">${guest?`<p class="tnj-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="tnj-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+tnV(th.c);const sc=$('.scroller',el),pg=$('.pg-tanjak',el);
    const ph=$('.couple-ph.front',el),more=$('.tnj-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = mahkota (tied crest) or kain (the cloth laid open)
  themes:[
    {k:'krim',n:'Krim',desc:'Ivory paper, the tied tanjak in maroon line.',c:{show:1,lay:'mahkota',ground:'#f8f2e6',sheet:'#fffcf4',ink:'#3a2a1c',accent:'#6e1622',gold:'#b08a40',pagefg:'#3a2a1c',art:'#7a2430',cl:'#f6ece0',bk:'#ead8c6',nm:'#6a1622',lab:'#7a5320',ln:'#b08a40'}},
    {k:'kuning',n:'Kuning Diraja',desc:'Champagne paper, the tied tanjak in old gold.',c:{lay:'mahkota',ground:'#f6eed8',sheet:'#fffbef',ink:'#33291a',accent:'#7a5408',gold:'#b08a40',pagefg:'#33291a',art:'#8a6414',cl:'#f6e9c6',bk:'#ead6a4',nm:'#6e4606',lab:'#6e5420',ln:'#b08a40'}},
    {k:'teal',n:'Teal',desc:'Sea-mist paper, the songket square in teal.',c:{show:1,lay:'kain',ground:'#ecf2ef',sheet:'#fbfdfc',ink:'#1d2e2e',accent:'#155e63',gold:'#a88a45',pagefg:'#1d2e2e',art:'#1a5a5c',cl:'#f8fbf9',bk:'#d3e3df',nm:'#10494d',lab:'#3a5c59',ln:'#a88a45'}},
    {k:'ungu',n:'Ungu',desc:'Lilac paper, the songket square in purple.',c:{lay:'kain',ground:'#f3edf2',sheet:'#fdfafc',ink:'#2c1f33',accent:'#4d1f64',gold:'#a8884a',pagefg:'#2c1f33',art:'#552a68',cl:'#fcf8fb',bk:'#e4d6e4',nm:'#481c5e',lab:'#664670',ln:'#a8884a'}},
    {k:'marun',n:'Marun Emas',desc:'Deep maroon, the tied tanjak in gold.',c:{show:1,lay:'mahkota',ground:'#3b1219',sheet:'#fbf4e4',ink:'#33201c',accent:'#6e1420',gold:'#c69c4c',pagefg:'#f2e6cf',art:'#d8b46a',cl:'#4a1820',bk:'#5e2029',nm:'#f1d9a2',lab:'#dcbb72',ln:'#c69c4c'}},
    {k:'zamrud',n:'Zamrud',desc:'Dark jade, the songket square in gold.',c:{show:1,lay:'kain',ground:'#0f2a20',sheet:'#f8f4e4',ink:'#1c2a22',accent:'#12553c',gold:'#bd9a4c',pagefg:'#e9e5d2',art:'#d6b462',cl:'#143528',bk:'#1d4534',nm:'#efdcaa',lab:'#d6b462',ln:'#bd9a4c'}},
    {k:'nila',n:'Nila',desc:'Midnight navy, the songket square in gold.',c:{show:1,lay:'kain',ground:'#121b36',sheet:'#f8f3e6',ink:'#1d2336',accent:'#23356a',gold:'#c09c50',pagefg:'#ece6d6',art:'#d8b866',cl:'#182344',bk:'#222e56',nm:'#efdcae',lab:'#d8b866',ln:'#c09c50'}},
    {k:'hitam',n:'Hitam',desc:'Charcoal, the tied tanjak in gold.',c:{lay:'mahkota',ground:'#1c1b1a',sheet:'#f6f0e2',ink:'#1f1b17',accent:'#3a2c16',gold:'#bc9a52',pagefg:'#eee6d4',art:'#d4b468',cl:'#252321',bk:'#302d29',nm:'#ecd7a4',lab:'#d4b468',ln:'#bc9a52'}},
  ]});
