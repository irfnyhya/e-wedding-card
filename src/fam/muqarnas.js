/* muqarnas (round 12, redrawn): the honeycomb vault drawn the way an architect draws it, in one ink on plain paper.
   A muqarnas is built of small niches (cells) in tiers; each tier steps out over the one below, every cell's apex
   sitting under the joint between two cells above. Two drawings of it, each in light and dark colourways:
     juntai  the elevation: tiers of pointed cells hang from the head of the card and step in, row by row, to a
             single pendant cell; each cell has its deeper niche inside it, hatched on the shaded side, and the
             exposed undersides hang as small facets. The wording sits under the pendant.
     pelan   the plan, looking up into the vault: rings of kite-shaped cells round a plain keystone, each kite with
             the curve of its niche; the names are written on the keystone.
   The date sits in three cells: day | the day of the month | month and year.
   Cover: tap "Buka Jemputan"; the tiers lift away (juntai) or the vault turns a little and opens (pelan).
   Skin: paper cards hung from a row of small cells, headings in italic under one cell. */
needFont('EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500');
const mF=v=>(+v).toFixed(1);
let mU=0;
/* a pointed arch: y of the arch at |x|/a = t (0 apex .. 1 shoulder); sharp at the apex, upright at the shoulder */
const mArch=(t,H)=>H*(1-Math.sqrt(Math.max(0,1-t)));
/* one cell in elevation: apex (x,y), width w, height h. Returns [outline, inner niche, hatching] path data */
function mCell(x,y,w,h){const a=w/2,H=h*.5;
  const side=(cx,cy,aa,HH,hh)=>{let d=`M${mF(cx-aa)} ${mF(cy+hh)}V${mF(cy+HH)}`;
    for(let i=1;i<=10;i++){const t=1-i/10;d+=`L${mF(cx-aa*t)} ${mF(cy+mArch(t,HH))}`}
    for(let i=1;i<=10;i++){const t=i/10;d+=`L${mF(cx+aa*t)} ${mF(cy+mArch(t,HH))}`}
    return d+`V${mF(cy+hh)}`};
  // the deeper niche: a pointed hood with no upright sides, sitting on the ledge
  const ia=a*.7,iy=y+h*.24,ih=h*.76,iH=ih;
  let hat='';[.22,.42,.6,.76,.9].forEach(t=>{hat+=`M${mF(x+ia*t)} ${mF(iy+mArch(t,iH)+.9)}V${mF(y+h)}`});
  return [side(x,y,a,H,h),side(x,iy,ia,iH,ih),hat]}
/* the elevation: rows of cells stepping in to one pendant. n = cells per row (parity alternates) */
const M_ROWS=[17,16,13,10,7,6,3,2,1];
function mHang(cls,w=24,h=25){const u=++mU;let cells='',lines='',fac='',hat='',ledge='',bands='';
  M_ROWS.forEach((n,i)=>{const y=i*h,x0=-(n-1)/2*w,next=M_ROWS[i+1]||0,nx0=-(next-1)/2*w;
    ledge+=`M${mF(x0-w/2)} ${mF(y)}H${mF(-x0+w/2)}`;
    for(let j=0;j<n;j++){const x=x0+j*w,[o,inn,ht]=mCell(x,y,w,h);
      cells+=`<path d="${o}Z" class="mq-c"/><path d="${inn}Z" class="mq-i"/>`;lines+=o+inn;hat+=ht;
      // the underside facet where no cell hangs below
      const covered=next&&Math.abs(x)<=(-nx0)+w/2;
      if(!covered){const yb=y+h,d=`M${mF(x-w/2)} ${mF(yb)}Q${mF(x-w*.2)} ${mF(yb+h*.18)} ${mF(x)} ${mF(yb+h*.42)}Q${mF(x+w*.2)} ${mF(yb+h*.18)} ${mF(x+w/2)} ${mF(yb)}`;
        fac+=`<path d="${d}Z" class="mq-f"/>`;lines+=d+`M${mF(x)} ${mF(yb)}V${mF(yb+h*.42)}`}}
    ledge+=`M${mF(x0-w/2)} ${mF(y+h)}H${mF(-x0+w/2)}`;
    // the ledge each tier stands on: a thin moulding, two lines
    bands+=`M${mF(x0-w/2)} ${mF(y+h)}h${mF(n*w)}v2.6h${mF(-n*w)}Z`});
  const H=M_ROWS.length*h+h*.5;
  return `<svg class="mqr-hang ${cls}" viewBox="-195 -10 390 ${mF(H+12)}" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
    <path d="M-220 -10H220V0H-220Z" class="mq-band"/><path d="M-220 -6.5H220M-220 -1.5H220" class="mq-l thin"/>
    <g class="mq-rows">${fac}${cells}<path d="${hat}" class="mq-h"/><path d="${lines}" class="mq-l"/><path d="${bands}" class="mq-band mq-l thin"/><path d="${ledge}" class="mq-l ledge"/></g></svg>`}
/* the plan: rings of kites round the keystone. viewBox is 900 units; the keystone (radius 128) fills the middle third */
const M_R=[128,146,168,194,224,258,296,338,384],M_N=[24,24,48,48,48,72,72,96];
function mPlan(cls){const u=++mU;let kites='',seats='',lines='',tri='';
  for(let k=0;k<M_N.length;k++){const r0=M_R[k],r1=M_R[k+1],n=M_N[k],off=k%2?.5:0,d=Math.PI/n,rm=r0+(r1-r0)*.42,rc=r0+(r1-r0)*.16;
    const P=(r,a)=>`${mF(r*Math.sin(a))} ${mF(-r*Math.cos(a))}`;let kd='',sd='';
    for(let j=0;j<n;j++){const a=(j+off)*2*d;
      kd+=`M${P(r0,a)}L${P(rm,a-d)}L${P(r1,a)}L${P(rm,a+d)}Z`;
      sd+=`M${P(rm,a-d)}Q${P(rc,a)} ${P(rm,a+d)}L${P(r0,a)}Z`;
      lines+=`M${P(rm,a-d)}Q${P(rc,a)} ${P(rm,a+d)}M${P(r0,a)}L${P(r0+(r1-r0)*.3,a)}`}
    kites+=`<path d="${kd}" class="mq-c b${k}"/>`;seats+=`<path d="${sd}" class="mq-i b${k}"/>`;lines+=kd;
    tri+=`<circle r="${r1}" class="mq-l thin"/>`}
  const dots=K.ring(48,120,0,0).map(([x,y])=>`<circle cx="${mF(x)}" cy="${mF(y)}" r="1.2"/>`).join('');
  return `<svg class="mqr-plansvg ${cls}" viewBox="-450 -450 900 900" aria-hidden="true">
    <defs><radialGradient id="mqf${u}" r=".5"><stop offset=".66" stop-color="#fff"/><stop offset=".9" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <mask id="mqm${u}" maskUnits="userSpaceOnUse" x="-450" y="-450" width="900" height="900"><rect x="-450" y="-450" width="900" height="900" fill="url(#mqf${u})"/></mask></defs>
    <g class="mq-turn"><g mask="url(#mqm${u})">${kites}${seats}<path d="${lines}" class="mq-l"/>${tri}</g>
    <circle r="${M_R[0]}" class="mq-l key"/><circle r="${M_R[0]-4.5}" class="mq-l thin"/><g class="mq-dots">${dots}</g><circle r="112" class="mq-l thin"/></g></svg>`}
/* three cells holding the date */
const mCellBox=(w,h,cls,inner)=>{const a=w/2-1,H=h*.36;let d=`M1 ${h-.5}V${mF(H)}`;
  for(let i=1;i<=10;i++){const t=1-i/10;d+=`L${mF(w/2-a*t)} ${mF(mArch(t,H-1)+1)}`}for(let i=1;i<=10;i++){const t=i/10;d+=`L${mF(w/2+a*t)} ${mF(mArch(t,H-1)+1)}`}
  d+=`V${h-.5}`;return `<span class="mqr-dc ${cls}" style="width:${w}px;height:${h}px"><svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d}" class="o"/><path d="M1 ${h-.5}H${w-1}" class="o"/><path d="${d}" class="i" transform="translate(${mF(w*.06)} ${mF(h*.1)}) scale(${mF(1-.12)} ${mF(1-.1)})"/></svg>${inner}</span>`};
const mWhen=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';const l=o.lang==='en'?'en':'ms';
  return `<div class="mqr-when">${mCellBox(104,60,'s',`<i>${esc(DAYS[l][d.getDay()])}</i>`)}${mCellBox(66,80,'m',`<b>${d.getDate()}</b>`)}${mCellBox(104,60,'s',`<i>${esc(MONTHS[l][d.getMonth()])}<br>${d.getFullYear()}</i>`)}</div>`};
/* a long pair of names gets a smaller size */
const mNz=o=>{const m=Math.max(...coverNames(o).map(s=>String(s||'').length));return m>9?Math.max(.62,9/m).toFixed(2):1};
/* a row of small cells for the skin, and one cell for headings (masks) */
const mStrip=K.uri(`<svg ${NS} viewBox="0 0 24 24"><g fill="none" stroke="#000" stroke-width="1"><path d="M0 .6H24M0 23.4H24"/><path d="${mCell(12,1.2,24,22)[0]}"/><path d="${mCell(12,1.2,24,22)[1]}" stroke-width=".6"/></g></svg>`);
const mOne=K.uri(`<svg ${NS} viewBox="-16 -2 32 36"><g fill="none" stroke="#000"><path d="${mCell(0,0,30,32)[0]}Z" stroke-width="1.3"/><path d="${mCell(0,0,30,32)[1]}" stroke-width=".8"/><path d="${mCell(0,0,30,32)[2]}" stroke-width=".6"/></g></svg>`);
const mLay=th=>th.c.lay||'juntai';
const mDark=c=>parseInt(c.ground.slice(1,3),16)<100;
const mV=(c,o)=>`--mart:${c.art};--mnm:${c.nm};--mlab:${c.lab};--mln:${c.ln};--mw1:color-mix(in srgb,${c.art} ${mDark(c)?9:6}%,${c.ground});--mw2:color-mix(in srgb,${c.art} ${mDark(c)?20:15}%,${c.ground});--mpbl:${mDark(c)?'multiply':'soft-light'};--mstrip:${mStrip};--mone:${mOne};--nz:${o?mNz(o):1}`;
const mArt=(lay,cls)=>lay==='pelan'?'':mHang(cls);
const mNames=(o,n1,n2,tagN,cls='')=>`<${tagN} class="mqr-names${cls}">${esc(n1)}<i>&amp;</i>${esc(n2)}</${tagN}>`;

FAMILY({key:'muqarnas',name:'Muqarnas',meaning:'Honeycomb vault',
  blurb:'A muqarnas vault drawn in fine line, its tiers of cells hanging over the names or ringing them.',
  fonts:{d:"'EB Garamond', serif",s:"'Cormorant Garamond', serif",b:"'EB Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=mLay(th);
    const head=lay==='pelan'
      ?`<div class="mqr-plan reveal">${mPlan('pg')}<div class="mqr-key"><p class="mqr-k kicker">${ev(o,L)}</p>${mNames(o,n1,n2,'h1')}</div></div>`
      :`${mArt(lay,'pg')}<p class="mqr-k kicker reveal">${ev(o,L)}</p>${mNames(o,n1,n2,'h1',' reveal d1')}`;
    return `<section class="page pg-muqarnas mqr-${lay}" style="${mV(th.c,o)}">
      <div class="mqr-fold"><div class="mqr-front">${head}
        <div class="reveal d2">${mWhen(o)}</div>
        ${o.venue?`<p class="mqr-ven reveal d2">${esc(o.venue)}</p>`:''}</div></div>
      <div class="mqr-more">
        ${o.bismillah?'<p class="mqr-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="mqr-one"></i>
        ${o.hijri?`<p class="mqr-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="mqr-tm">${tm}</p>`:''}
        <a class="mqr-btn" data-go="when" href="#"><span>${en?'Event details':'Maklumat Majlis'}</span></a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=mLay(th);
    const txt=lay==='pelan'
      ?`<div class="mqr-txt"><div class="mqr-plan">${mPlan('cv')}<div class="mqr-key"><p class="mqr-k">${ev(o,L)}</p>${mNames(o,n1,n2,'p')}</div></div>${mWhen(o)}</div>`
      :`${mArt(lay,'cv')}<div class="mqr-txt"><p class="mqr-k">${ev(o,L)}</p>${mNames(o,n1,n2,'p')}${mWhen(o)}</div>`;
    return `<div class="cover cv-muqarnas mqr-${lay}" style="${mV(th.c,o)}">${txt}
      <div class="mqr-foot">${guest?`<p class="mqr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="mqr-open" ${attr}><span>${en?'Open invitation':'Buka Jemputan'}</span></${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+mV(th.c,o);const sc=$('.scroller',el),pg=$('.pg-muqarnas',el);
    const ph=$('.couple-ph.front',el),more=$('.mqr-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the two drawings
  themes:[
    {k:'putih',n:'Putih Emas',desc:'Ivory paper, the hanging tiers in gilt brown',c:{show:1,lay:'juntai',ground:'#f7f2e6',sheet:'#fffcf4',ink:'#33291e',accent:'#6e4c1c',gold:'#a8843f',pagefg:'#33291e',art:'#86642c',nm:'#5a3c14',lab:'#76582a',ln:'#a8843f'}},
    {k:'firus',n:'Firus',desc:'Pale paper, the vault plan in turquoise',c:{show:1,lay:'pelan',ground:'#eef4f0',sheet:'#fbfdfb',ink:'#1f3434',accent:'#165a58',gold:'#a08550',pagefg:'#1f3434',art:'#21706c',nm:'#124b49',lab:'#2c605d',ln:'#4f908a'}},
    {k:'terakota',n:'Terakota',desc:'Warm paper, the hanging tiers in terracotta',c:{show:1,lay:'juntai',ground:'#f6e9dc',sheet:'#fdf8f2',ink:'#3a261c',accent:'#843818',gold:'#b5844c',pagefg:'#3a261c',art:'#a2522c',nm:'#7a3014',lab:'#8a4a2c',ln:'#b5744c'}},
    {k:'lazuardi',n:'Lazuardi',desc:'Lapis blue, the vault plan in gold',c:{show:1,lay:'pelan',ground:'#16214a',sheet:'#f8f5ec',ink:'#1f2340',accent:'#24367a',gold:'#d2ac5a',pagefg:'#eee8d8',art:'#cda65a',nm:'#f2dfb0',lab:'#d9c08a',ln:'#c9a458'}},
    {k:'mawar',n:'Mawar',desc:'Blush paper, the vault plan in rose',c:{lay:'pelan',ground:'#f8ece8',sheet:'#fffaf8',ink:'#43292b',accent:'#843c48',gold:'#b58a64',pagefg:'#43292b',art:'#9c5562',nm:'#74303d',lab:'#87505a',ln:'#b57a82'}},
    {k:'pasir',n:'Pasir',desc:'Sand paper, the hanging tiers in umber',c:{lay:'juntai',ground:'#efe5cf',sheet:'#fcf8ee',ink:'#3a2e1c',accent:'#5e4420',gold:'#a8884a',pagefg:'#3a2e1c',art:'#74592c',nm:'#4e3816',lab:'#6a5330',ln:'#a8884a'}},
    {k:'malam',n:'Biru Malam',desc:'Night blue, the hanging tiers in gold',c:{show:1,lay:'juntai',ground:'#101830',sheet:'#f7f4ec',ink:'#1c2236',accent:'#1f2d55',gold:'#cfa95a',pagefg:'#ebe5d6',art:'#cba45a',nm:'#f0dcae',lab:'#d6bd84',ln:'#c9a458'}},
    {k:'zamrud',n:'Zamrud',desc:'Emerald, the vault plan in gold',c:{lay:'pelan',ground:'#0f2a22',sheet:'#f8f6ee',ink:'#1b2c26',accent:'#1c5444',gold:'#cfa85a',pagefg:'#eaeadc',art:'#c9a75e',nm:'#efdcae',lab:'#d2bc86',ln:'#c4a258'}},
  ]});
