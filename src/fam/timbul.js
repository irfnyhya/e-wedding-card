/* timbul (redone): raised relief, the opposite of Debos. Everything here stands up off the paper and is lit from the top:
   its upper slopes catch the light, its lower slopes turn away and it throws a small soft shadow down onto the sheet.
   The names are always in raised ink (thermography): a glossy ink that swells as it is heated, with a bright edge on top.
   Three layouts:
     bintang  a blind-embossed eight-point star rosette, white on white, above the names;
     cap      no blind relief: the names in large raised script, a raised-ink double rule round the edge and a small
              bunga tanjung printed in raised ink above them;
     bunga    one large bunga tanjung blind-embossed off the upper right corner, the wording flush left below it.
   Cover: tap, the sheet lifts toward the light and fades (1.1 s).
   Skin: raised cards casting a soft shadow, headings in raised ink over a small raised flower. */
let tbN=0;
const tbF=n=>(+n).toFixed(1);
const tbLay=th=>th.c.lay||'bintang';
const tbRGB=h=>h.replace('#','').match(/../g).map(x=>(parseInt(x,16)/255).toFixed(3));
/* the relief filter: the drawn shape's alpha is the height. b rounds it (small = crisp, large = domed), s = how high.
   Diffuse light from the top at 30 degrees: flat paper reads 0.5, so shade = slopes darker than that, light = brighter.
   ink=1 keeps the drawn colour (raised ink) and puts the gloss on it; ink=0 is blind (paper only). */
function tbFx(id,c,b,s,ink){const [hr,hg,hb]=tbRGB(c.hl),[sr,sg,sb]=tbRGB(c.sh),k=c.dk?1.25:1;
  return `<filter id="${id}" x="-15%" y="-15%" width="130%" height="140%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="${b}" result="h"/>
    <feDiffuseLighting in="h" surfaceScale="${s}" diffuseConstant="1" lighting-color="#fff" result="d"><feDistantLight azimuth="270" elevation="30"/></feDiffuseLighting>
    <feColorMatrix in="d" result="sh" values="0 0 0 0 ${sr}  0 0 0 0 ${sg}  0 0 0 0 ${sb}  ${tbF(-1.5*k)} 0 0 0 ${tbF(.72*k)}"/>
    <feColorMatrix in="d" result="hi" values="0 0 0 0 ${hr}  0 0 0 0 ${hg}  0 0 0 0 ${hb}  ${ink?2.6:2.1} 0 0 0 ${ink?-1.36:-1.1}"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="${tbF(b*1.4+.6)}"/><feOffset dy="${tbF(s*.45+.6)}"/>
    <feComponentTransfer result="cast"><feFuncA type="linear" slope="${c.dk?.55:.22}"/></feComponentTransfer>
    ${ink?`<feComposite in="sh" in2="SourceAlpha" operator="in" result="sh"/><feComposite in="hi" in2="SourceAlpha" operator="in" result="hi"/>`:''}
    <feMerge><feMergeNode in="cast"/>${ink?'<feMergeNode in="SourceGraphic"/>':''}<feMergeNode in="sh"/><feMergeNode in="hi"/></feMerge></filter>`}
/* bunga tanjung: a star of narrow pointed petals in two whorls, each petal split down the middle by a groove */
function tbTanjung(cx,cy,R,n=12,rot=0){let s='';const half=(a,len,w,side)=>{const ca=Math.cos(a),sa=Math.sin(a),px=-sa,py=ca,g=Math.max(.7,w*.06)*side,
    P=(t,o)=>[cx+ca*len*t+px*(o+g),cy+sa*len*t+py*(o+g)].map(tbF).join(' ');
    return `<path d="M${P(.16,0)}C${P(.4,w*.62*side)} ${P(.72,w*.5*side)} ${P(1,0)}Z"/>`};
  for(let i=0;i<n;i++){const a=rot+i/n*Math.PI*2;s+=half(a,R,R*.22,1)+half(a,R,R*.22,-1)}
  for(let i=0;i<n;i++){const a=rot+(i+.5)/n*Math.PI*2;s+=half(a,R*.62,R*.16,1)+half(a,R*.62,R*.16,-1)}
  return s}
const tbDisc=(cx,cy,R,n=14)=>`<circle cx="${tbF(cx)}" cy="${tbF(cy)}" r="${tbF(R*.14)}"/>`+K.ring(n,R*.21,cx,cy).map(([x,y])=>`<circle cx="${tbF(x)}" cy="${tbF(y)}" r="${tbF(R*.028)}"/>`).join('');
/* a long leaf in two halves either side of a groove, from (x,y) at angle a */
const tbLeaf=(x,y,a,l,w)=>{const ca=Math.cos(a),sa=Math.sin(a),px=-sa,py=ca,P=(t,o)=>[x+ca*l*t+px*o,y+sa*l*t+py*o].map(tbF).join(' ');
  return [1,-1].map(sd=>`<path d="M${P(0,sd*1.2)}C${P(.3,sd*w*.62)} ${P(.7,sd*w*.48)} ${P(1,0)}L${P(.98,sd*1)}C${P(.7,sd*1.2)} ${P(.3,sd*1.2)} ${P(.02,sd*1.2)}Z"/>`).join('')};

/* bintang: the rosette, viewBox -110..110 */
function tbRosette(c,u){const fa='tbA'+u,fb='tbB'+u;
  const beads=K.ring(72,100.5,0,0).map(([x,y])=>`<circle cx="${tbF(x)}" cy="${tbF(y)}" r="1.5"/>`).join('');
  const tips=K.ring(8,90,0,0,-Math.PI/2).map(([x,y])=>`<circle cx="${tbF(x)}" cy="${tbF(y)}" r="2.6"/>`).join('');
  let petals='';for(let i=0;i<8;i++){const a=i*45;petals+=`<ellipse cx="0" cy="-28" rx="8.5" ry="18" transform="rotate(${a})"/><ellipse cx="0" cy="-49" rx="4" ry="7" transform="rotate(${a+22.5})"/><path d="M0 -66C6 -72 6 -80 0 -84C-6 -80 -6 -72 0 -66Z" transform="rotate(${a+22.5})"/>`}
  return `<svg class="tb-art tb-a-bintang" ${NS} viewBox="-112 -112 224 224" aria-hidden="true"><defs>${tbFx(fa,c,.8,2.6,0)}${tbFx(fb,c,2.4,5,0)}</defs>
    <g filter="url(#${fa})" fill="#000"><g fill="none" stroke="#000"><circle r="105" stroke-width="2.6"/><circle r="96" stroke-width="1.1"/>
      <path d="${K.star(8,86,66,0,0)}" stroke-width="2.4" stroke-linejoin="round"/><path d="${K.star(8,60,46,0,0)}" stroke-width="1.1" stroke-linejoin="round"/><circle r="40" stroke-width=".9"/></g>${beads}${tips}</g>
    <g filter="url(#${fb})" fill="#000">${petals}<circle r="9.5"/></g></svg>`}
/* bunga: one large tanjung off the upper right, two leaves and a stem; viewBox 390 x 760 */
function tbBunga(c,u){const fa='tbA'+u,fb='tbB'+u,cx=322,cy=150;
  return `<svg class="tb-art tb-a-bunga" ${NS} viewBox="0 0 390 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${tbFx(fa,c,.8,2.6,0)}${tbFx(fb,c,2.2,5.5,0)}</defs>
    <g filter="url(#${fb})" fill="#000">${tbLeaf(cx-40,cy+44,2.55,168,42)}${tbLeaf(cx-16,cy+66,2.08,150,36)}${tbTanjung(cx,cy,150,12,-.12)}<circle cx="${cx}" cy="${cy}" r="26"/></g>
    <g filter="url(#${fa})" fill="#000">${K.ring(18,36,cx,cy).map(([x,y])=>`<circle cx="${tbF(x)}" cy="${tbF(y)}" r="2.6"/>`).join('')}
      <path d="M${cx-30} ${cy+56}C${cx-60} ${cy+120} ${cx-70} ${cy+170} ${cx-60} ${cy+232}" fill="none" stroke="#000" stroke-width="2.2"/>
      ${tbTanjung(cx-60,cy+232,20,8,.3)}<circle cx="${cx-60}" cy="${cy+232}" r="3.6"/></g></svg>`}
/* cap: a small tanjung printed in raised ink */
const tbMark=(u)=>`<svg class="tb-mark" ${NS} viewBox="-40 -40 80 80" aria-hidden="true"><g fill="currentColor" filter="url(#tbI${u})">${tbTanjung(0,0,36,10,-Math.PI/2)}<circle r="5.5"/></g></svg>`;

const tbNames=(o,tag,u,cls='')=>{const [n1,n2]=coverNames(o);return `<${tag} class="tb-n${cls}" style="filter:url(#tbI${u})"><span>${esc(n1)}</span> <i>&amp;</i> <span>${esc(n2)}</span></${tag}>`};
const tbV=c=>`--tbink:${c.nm};--tblab:${c.lab}`;
function tbBody(o,th,L,u,pg){const c=th.c,lay=tbLay(th),en=o.lang==='en',rv=s=>pg?` reveal${s?' '+s:''}`:'';
  const defs=`<svg class="tb-defs" width="0" height="0" aria-hidden="true"><defs>${tbFx('tbI'+u,c,.7,1.7,1)}</defs></svg>`;
  const N=tbNames(o,pg?'h1':'p',u,pg?' reveal':'');
  const when=`<p class="tb-dt">${esc(fmtDate(o.date,o.lang))}</p>${o.venue?`<p class="tb-ven">${esc(o.venue)}</p>`:''}`;
  const art=lay==='bintang'?tbRosette(c,u):lay==='bunga'?tbBunga(c,u):`<i class="tb-frame" style="filter:url(#tbI${u})"></i>`;
  const txt=lay==='cap'?`<div class="tb-txt">${tbMark(u)}<p class="tb-ev${rv()}">${ev(o,L)}</p>${N}<div class="tb-when${rv('d2')}">${when}</div></div>`
    :lay==='bunga'?`<div class="tb-txt"><p class="tb-ev${rv()}">${ev(o,L)}</p>${N}<div class="tb-when${rv('d2')}">${when}</div></div>`
    :`<div class="tb-txt">${N}<p class="tb-ev${rv('d1')}">${ev(o,L)}</p><div class="tb-when${rv('d2')}">${when}</div></div>`;
  return defs+art+txt}

FAMILY({key:'timbul',name:'Timbul',meaning:'Raised relief',
  blurb:'Raised relief lit from the top: a blind-embossed rosette or flower, and the names in glossy raised ink.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Pinyon Script', cursive",b:"'Cormorant Garamond', serif"},ms:1150,
  page(o,th,L){const c=th.c,lay=tbLay(th),en=o.lang==='en',u=++tbN,tm=timeRange(o.start,o.end,o.lang);
    return `<section class="page pg-timbul tb-${lay}${c.dk?' tb-dk':''}" style="${tbV(c)}">
      <div class="tb-fold">${tbBody(o,th,L,u,1)}</div>
      <div class="tb-more">
        ${o.bismillah?'<p class="tb-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <dl class="tb-leg">
          <div><dt>${en?'Date':'Tarikh'}</dt><dd>${esc(fmtDate(o.date,o.lang))}${o.hijri?`<small>${esc(o.hijri)}</small>`:''}</dd></div>
          ${tm?`<div><dt>${en?'Time':'Masa'}</dt><dd>${tm}</dd></div>`:''}
          ${o.venue?`<div><dt>${en?'Venue':'Tempat'}</dt><dd>${esc(o.venue)}${o.address?`<small>${esc(o.address)}</small>`:''}</dd></div>`:''}
        </dl>
        <a class="tb-go" data-go="when" href="#">${en?'Event details':'Maklumat majlis'}</a></div></section>`},
  // wording in the middle is laid out here per layout (the rosette shrinks, the flower stays in its corner)
  custom:{mid:1},
  cover(o,th,L,guest,tag,attr){const c=th.c,lay=tbLay(th),en=o.lang==='en',u=++tbN;
    return `<div class="cover cv-timbul tb-${lay}${c.dk?' tb-dk':''}${o.coverPos==='mid'?' tb-mid':''}" style="${tbV(c)}"><div class="tb-lift">
      ${tbBody(o,th,L,u,0)}
      <div class="tb-foot">${guest?`<p class="tb-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="tb-open" ${attr}>${en?'Open invitation':'Buka jemputan'}</${tag}></div></div></div>`},
  skin(el,o,th,L){K.cards(el);const c=th.c;el.classList.toggle('tb-dark',!!c.dk);el.style.cssText+=';'+tbV(c);
    const sc=$('.scroller',el),pg=$('.pg-timbul',el);
    const ph=pg&&$('.couple-ph.front',pg),more=pg&&$('.tb-more',pg);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg&&sc.clientHeight>240)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();setTimeout(fit,900);if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before; lay = which layout. nm = raised ink of the names, lab = small wording, hl/sh = the light and shade of the relief
  themes:[
    {k:'putih',n:'Putih',desc:'White cotton, an embossed star rosette, black raised ink',c:{lay:'bintang',show:1,ground:'#f2f0eb',sheet:'#f8f7f3',ink:'#2e2d2c',accent:'#2b2b2f',gold:'#8f8a80',pagefg:'#2e2d2c',nm:'#26262a',lab:'#5d5a55',hl:'#ffffff',sh:'#5f5a50'}},
    {k:'sage',n:'Sage',desc:'Sage cotton, an embossed tanjung flower, forest raised ink',c:{lay:'bunga',show:1,ground:'#e3e8da',sheet:'#eef1e8',ink:'#2c3628',accent:'#2f4329',gold:'#7d8a6c',pagefg:'#2c3628',nm:'#2c4226',lab:'#56634c',hl:'#ffffff',sh:'#56614b'}},
    {k:'marun',n:'Marun',desc:'Oxblood stock, the names in raised gold script',c:{lay:'cap',show:1,dk:1,ground:'#4a1820',sheet:'#55212a',ink:'#f5e6dc',accent:'#ecd29a',gold:'#d8b46e',pagefg:'#f5e6dc',nm:'#e6c27c',lab:'#e3c9b6',hl:'#fff1cc',sh:'#1a0508'}},
    {k:'nila',n:'Nila',desc:'Navy stock, an embossed star rosette, champagne raised ink',c:{lay:'bintang',show:1,dk:1,ground:'#1e2a44',sheet:'#253250',ink:'#e8e8ee',accent:'#ead9b4',gold:'#b9a57c',pagefg:'#e8e8ee',nm:'#ecd9ae',lab:'#c3c8d8',hl:'#7f8fb8',sh:'#060a14'}},
    {k:'jambu',n:'Jambu',desc:'Blush stock, the names in raised berry script',c:{lay:'cap',show:1,ground:'#f4e4de',sheet:'#f9eeea',ink:'#4a2a30',accent:'#8a3346',gold:'#b87a86',pagefg:'#4a2a30',nm:'#8c2f45',lab:'#7a5058',hl:'#ffffff',sh:'#7c5552'}},
    {k:'zaitun',n:'Zaitun',desc:'Stone stock, the names in raised olive script',c:{lay:'cap',ground:'#ebe7d9',sheet:'#f3f0e5',ink:'#3b3a2a',accent:'#4f5226',gold:'#9a9566',pagefg:'#3b3a2a',nm:'#4c4f20',lab:'#686545',hl:'#ffffff',sh:'#6a6450'}},
    {k:'biru',n:'Biru',desc:'Dusty blue stock, an embossed star rosette, navy raised ink',c:{lay:'bintang',ground:'#dde5ec',sheet:'#e8eef3',ink:'#1f2c3d',accent:'#1d2f4c',gold:'#7f93a8',pagefg:'#1f2c3d',nm:'#1b2d4c',lab:'#4a5b70',hl:'#ffffff',sh:'#4b5c72'}},
    {k:'lumut',n:'Lumut',desc:'Moss stock, an embossed tanjung flower, cream raised ink',c:{lay:'bunga',show:1,dk:1,ground:'#28321f',sheet:'#303b26',ink:'#ece6c8',accent:'#efe5bd',gold:'#b8ad7c',pagefg:'#ece6c8',nm:'#efe3b4',lab:'#c9c4a2',hl:'#76866a',sh:'#0b0f07'}},
  ]});
