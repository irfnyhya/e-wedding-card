/* kenangan (2026-12-08): maroon satin, a collage of framed photos, and one big monogram initial as the hero.
   The satin is drawn in SVG: soft folds of highlight and shadow, blurred, with a few crisp crest lines, so it reads
   as fabric without any bitmap. The frames are gilt metal with a narrow mat, in three shapes (rectangle, arch, oval),
   tilted and overlapping. They hold the couple's photo and gallery photos; an empty frame shows a soft tone with
   a small line drawing (rings, a sprig, hills, a crescent, a flower), never a stock face.
   Two layouts, each in dark and light satin:
     kolaj  the frames fanned across the head of the card, the initial in front of them, the wording centred below;
     susun  the frames cascading down the right, a very large initial on the left in front of them, the wording flush left.
   Cover: tap "Buka Jemputan"; the frames drift apart and fade, the initial grows a little and fades, then the card goes.
   Skin: satin ground that stays put while ivory cards scroll over it, each card held by four gilt photo corners;
   the venue becomes a drawn map plate with a gilt pin. */
needFont('Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900');
const kLay=th=>th.c.lay||'kolaj';
const kC={};
/* a band around a cubic curve [x0,y0,c1x,c1y,c2x,c2y,x1,y1], w wide, for the satin folds */
const kBand=(p,w,dx=0)=>{const [a,b,c,d,e,f,g,h]=p.map((v,i)=>i%2?v:v+dx);
  return `M${a-w} ${b}C${c-w} ${d} ${e-w} ${f} ${g-w} ${h}L${g+w} ${h}C${e+w} ${f} ${c+w} ${d} ${a+w} ${b}Z`};
const kFolds=[[-110,-20,40,170,70,390,270,820],[60,-20,210,140,170,420,440,770],[230,-20,340,110,300,300,470,520],[-150,300,-40,480,20,630,130,820]];
const kSatin=c=>{const k='s'+c.sat+c.hi+c.lo+c.vg;if(kC[k])return kC[k];
  const hi=kFolds.map((p,i)=>`<path d="${kBand(p,[40,52,40,34][i])}" fill="${c.hi}" opacity="${[.75,.95,.8,.7][i]}"/>`).join('');
  const lo=kFolds.map((p,i)=>`<path d="${kBand(p,[34,30,32,30][i],92)}" fill="${c.lo}" opacity=".85"/>`).join('');
  const crest=kFolds.map((p,i)=>`<path d="${kBand(p,4.5,-6)}" fill="${c.hi}" opacity="${i%2?.75:.55}"/>`).join('');
  const line=kFolds.map((p,i)=>`<path d="M${p[0]-9} ${p[1]}C${p[2]-9} ${p[3]} ${p[4]-9} ${p[5]} ${p[6]-9} ${p[7]}" stroke="${c.hi}" stroke-width="1.2" fill="none" opacity="${i%2?.6:.4}"/>`).join('');
  const svg=`<svg ${NS} viewBox="0 0 400 800" preserveAspectRatio="none"><defs>
    <filter id="a" x="-40%" y="-10%" width="180%" height="120%"><feGaussianBlur stdDeviation="24"/></filter>
    <filter id="b" x="-40%" y="-10%" width="180%" height="120%"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="d" x="-40%" y="-10%" width="180%" height="120%"><feGaussianBlur stdDeviation="1.6"/></filter>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.lo}"/><stop offset=".42" stop-color="${c.sat}"/><stop offset=".7" stop-color="${c.sat}"/><stop offset="1" stop-color="${c.lo}"/></linearGradient>
    <radialGradient id="v" cx=".5" cy=".4" r=".8"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${c.vg}"/></radialGradient></defs>
    <rect width="400" height="800" fill="url(#g)"/><g filter="url(#a)">${lo}${hi}</g><g filter="url(#b)">${crest}</g><g filter="url(#d)">${line}</g><rect width="400" height="800" fill="url(#v)"/></svg>`;
  return kC[k]=K.uri(svg)};
/* the gilt divider under each heading: two hairlines and a lozenge */
const kDiv=c=>{const k='d'+c.gold;return kC[k]||(kC[k]=K.uri(`<svg ${NS} width="120" height="12" viewBox="0 0 120 12"><g fill="none" stroke="${c.gold}" stroke-width="1"><path d="M4 6H48M72 6H116"/><path d="M60 1.5L64.5 6L60 10.5L55.5 6Z"/><path d="M52 6H54M66 6H68"/></g><circle cx="60" cy="6" r="1.2" fill="${c.gold}"/></svg>`))};
const kV=c=>`--ksat:${kSatin(c)};--kdiv:${kDiv(c)};--kfo:${c.fo};--kfd:${c.fd};--knm:${c.nm};--klab:${c.lab};--kmt:${c.mt};--kph:${c.ph};--kpi:${c.pi};--kmg1:${c.mg1||c.fo};--kmg2:${c.mg2||c.fd};--kmg3:${c.mg3||c.gold}`;
/* small line drawings for an empty frame */
const kIco={
  cincin:'<circle cx="9.5" cy="14.5" r="5.2"/><circle cx="14.8" cy="14.5" r="5.2"/><path d="M9.5 9.3L8 7.2L9.5 5.4L11 7.2Z"/>',
  ranting:'<path d="M12 21.5C12 15.5 11.2 10 13 3.5"/><path d="M11.9 15.6C8.8 15 7.6 12.6 7.8 10.4C10.3 10.6 11.9 12.4 11.9 15.6Z"/><path d="M12.3 11.2C15.3 10.4 16.4 8 16.1 5.8C13.6 6.1 12.2 8 12.3 11.2Z"/><path d="M12 19C14.6 18.6 16 16.9 16.2 14.9"/>',
  bukit:'<path d="M2.5 19L8.5 11.5L12.5 15.5L15.5 12.5L21.5 19Z"/><circle cx="16.5" cy="6.8" r="2.3"/><path d="M2.5 21H21.5"/>',
  sabit:'<path d="M14.2 4.2A8 8 0 1 0 19.6 17.4A6.4 6.4 0 1 1 14.2 4.2Z"/><path d="M17.6 7.2L18.2 8.8L19.9 8.9L18.6 10L19 11.6L17.6 10.7L16.2 11.6L16.6 10L15.3 8.9L17 8.8Z"/>',
  bunga:'<circle cx="12" cy="12" r="2"/>'+[0,72,144,216,288].map(a=>`<ellipse cx="12" cy="7" rx="2.6" ry="4" transform="rotate(${a} 12 12)"/>`).join('')};
/* every usable photo: the couple photo first, then the gallery */
const kPhotos=o=>{const ok=p=>typeof couplePhotoOf==='function'?couplePhotoOf({couplePhoto:p}):'';const out=[];
  [o.couplePhoto,...(Array.isArray(o.photos)?o.photos:[])].forEach(p=>{const u=ok(p);if(u&&!out.includes(u))out.push(u)});return out};
/* frames: [shape, left %, top %, width %, turn, layer, icon, main] in % of the collage box; main takes the first photo */
const kF={
  kolaj:{cv:[['arch',5,11,32,-8,1,'ranting'],['oval',64,6,31,7,1,'cincin'],['rect',31,0,37,-2,2,'bukit',1]],
    pg:[['arch',3,15,30,-9,1,'ranting'],['oval',67,11,29,8,1,'cincin'],['rect',31,1,37,-2.5,3,'bukit',1],['rect',8,55,22,6,2,'bunga'],['oval',72,58,21,-6,2,'sabit']]},
  susun:{cv:[['rect',52,1,42,4.5,1,'bukit',1],['arch',37,40,27,-6,2,'ranting'],['oval',67,47,28,8,3,'cincin']],
    pg:[['rect',51,1,43,4.5,1,'bukit',1],['arch',35,38,28,-6,2,'ranting'],['oval',67,45,28,8,3,'cincin'],['rect',7,64,22,-5,2,'sabit']]}};
const kFrames=(o,lay,at)=>{const ph=kPhotos(o),spec=kF[lay][at];let n=1;
  return spec.map(([s,x,y,w,r,z,ic,m])=>{const src=m?ph[0]:ph[n++];
    const inner=src?`<img src="${esc(src)}" alt="" decoding="async">`:`<svg viewBox="0 0 24 24" aria-hidden="true">${kIco[ic]}</svg>`;
    return `<span class="kng-fr kng-${s}${src?' has':''}" style="left:${x}%;top:${y}%;width:${w}%;--r:${r}deg;z-index:${z}"><span class="kng-mt"><span class="kng-ph">${inner}</span></span></span>`}).join('')};
/* the hero: the first initial very large, the second small beside it; or the couple's own monogram */
const kMono=(o,n1,n2)=>{const j=monoJ(o);
  if(j||monoImgOk(o.monoImg))return `<span class="kng-mono own" aria-hidden="true">${monoJH(o,j)}</span>`;
  const a=esc((String(n1||'A').trim()[0]||'A').toUpperCase()),b=esc((String(n2||'A').trim()[0]||'A').toUpperCase());
  return `<span class="kng-mono" aria-hidden="true"><b><span class="e">${a}</span><span class="f">${a}</span></b><small><i>&amp;</i>${b}</small></span>`};
const kWhen=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';const l=o.lang==='en'?'en':'ms';
  return `${esc(DAYS[l][d.getDay()])}, ${d.getDate()} ${esc(MONTHS[l][d.getMonth()])} ${d.getFullYear()}`};
const kNames=(n1,n2,tag)=>`<${tag} class="kng-names" style="--kl:${Math.max(7,String(n1).length,String(n2).length)}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`;
const kInfo=(o,L,cls='')=>`<p class="kng-ev${cls}"><i>${ev(o,L)}</i><span>${kWhen(o)}</span>${o.venue?`<em>${esc(o.venue)}</em>`:''}</p>`;
/* the venue plate: a street map drawn in fine line round a gilt pin */
const kMap=en=>`<svg class="kng-streets" viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <path class="rv" d="M-10 150C40 132 70 160 120 150S210 104 250 118S310 150 330 140L330 168C300 178 270 150 248 146S170 178 122 178S40 160 -10 176Z"/>
  <path class="wv" d="M20 160C40 154 52 160 64 158M150 160C170 152 186 150 200 144M262 154C280 158 296 156 306 152"/>
  <path class="pk" d="M196 22H262V70H196Z"/>
  <g class="r2"><path d="M-10 64L330 40M-10 112L330 92M58 -10L86 200M150 -10L170 200M236 -10L248 200"/></g>
  <g class="r1"><path d="M-10 64L330 40M-10 112L330 92M58 -10L86 200M150 -10L170 200M236 -10L248 200"/></g>
  <g class="r0"><path d="M-10 20C60 30 110 10 170 22M100 64L112 112M196 22L190 0M200 86L206 134M290 40L300 120M18 90L28 160M110 140L300 124M-10 140L60 132"/></g>
  <g class="bl"><path d="M70 72H96V104H72ZM118 68H142V84H120ZM120 92H144V108H122ZM172 50H226V60H174ZM176 100H198V118H178ZM214 98H236V116H214ZM258 52H282V86H262ZM4 72H50V104H6Z"/></g>
  <g class="cp" transform="translate(292 28)"><circle r="12"/><path d="M0 -10L3 0L0 10L-3 0Z"/><path class="cpf" d="M0 -10L3 0L-3 0Z"/><text y="-15" text-anchor="middle">${en?'N':'U'}</text></g>
  <g class="sb" transform="translate(16 18)"><path d="M0 0H40M0 -3V3M20 -2V2M40 -3V3"/><text x="44" y="3">200 m</text></g></svg>
  <span class="kng-pin" aria-hidden="true"><i></i></span>`;

FAMILY({key:'kenangan',name:'Kenangan',meaning:'Satin and keepsakes',
  blurb:'Maroon satin with a collage of framed photos and one big monogram initial.',
  fonts:{d:"'Bodoni Moda', serif",s:"'Cormorant Garamond', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=kLay(th);
    return `<section class="page pg-kenangan kng-${lay}" style="${kV(th.c)}">
      <div class="kng-fold"><div class="kng-col">${kFrames(o,lay,'pg')}</div>
        <div class="kng-hero reveal">${kMono(o,n1,n2)}</div>
        <div class="kng-txt"><div class="reveal d1">${kNames(n1,n2,'h1')}</div><div class="reveal d2">${kInfo(o,L)}</div></div></div>
      <div class="kng-more">
        ${o.bismillah?'<p class="kng-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        ${o.hijri?`<p class="kng-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="kng-tm">${tm}</p>`:''}
        <a class="kng-btn" data-go="when" href="#">${en?'Date & location':'Tarikh & lokasi'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=kLay(th);
    return `<div class="cover cv-kenangan kng-${lay}" style="${kV(th.c)}"><div class="kng-col">${kFrames(o,lay,'cv')}</div>
      <div class="kng-hero">${kMono(o,n1,n2)}</div>
      <div class="kng-txt">${kNames(n1,n2,'p')}${kInfo(o,L)}</div>
      <div class="kng-foot">${guest?`<p class="kng-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="kng-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+kV(th.c);const sc=$('.scroller',el),pg=$('.pg-kenangan',el),en=o.lang==='en';
    // the couple photo is already in the collage: no second copy above the names
    if(pg&&kPhotos(o).length)$$('.couple-ph.front',el).forEach(f=>f.remove());
    const fit=()=>{if(sc&&pg&&sc.clientHeight>300)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    // the venue as a featured map plate inside the date-and-place card; the Maps and Waze buttons move into it
    const wh=$('[data-s="when"]',el),info=wh&&$('.info',wh),ven=String(o.venue||'').trim();
    if(info&&(ven||o.address)){const vd=$$(':scope > div',info).find(d=>($('b',d)?.textContent||'').trim()===ven);
      const plate=document.createElement('div');plate.className='kng-plate';
      plate.innerHTML=`<p class="kng-plh">${en?'Where we gather':'Di sini kita bertemu'}</p><div class="kng-map">${kMap(en)}</div><div class="kng-cap"></div>`;
      const cap=$('.kng-cap',plate);
      if(vd){vd.classList.add('kng-vd');cap.append(vd)}else cap.innerHTML=`<div class="full kng-vd"><b>${esc(ven)}</b><p class="small">${esc(o.address||'')}</p></div>`;
      info.after(plate);const bt=$(':scope > .ibtns',wh);if(bt)cap.append(bt)}
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // lay = which layout; sat/hi/lo = the satin, its sheen and its folds; vg = the darkening at the edges;
  // fo/fd = the light and dark of the gilt; nm = the names, lab = the quieter wording on the satin;
  // mt = the frame mat, ph/pi = an empty frame's tone and its line drawing; mg1-3 = the monogram's fill
  themes:[
    {k:'marun',n:'Satin Marun',desc:'Maroon satin, gilt frames fanned above the initial',c:{show:1,lay:'kolaj',ground:'#5c1121',sheet:'#fbf4ee',ink:'#3a1a1f',accent:'#7a1b2c',gold:'#c9a464',pagefg:'#f8ece4',
      sat:'#5e1222',hi:'#a14457',lo:'#2a0610',vg:.45,fo:'#f3dfad',fd:'#8a6a33',nm:'#f8e9dc',lab:'#e6c7b8',mt:'#f6ede2',ph:'#ead8cd',pi:'#8c4a55'}},
    {k:'emas',n:'Emas Marun',desc:'Champagne gilt on deep maroon satin, frames down the side',c:{show:1,lay:'susun',ground:'#4f0d1a',sheet:'#fbf5ea',ink:'#3a1c1c',accent:'#6e1424',gold:'#e0c896',pagefg:'#f4e4c4',
      sat:'#520e1b',hi:'#8e3a48',lo:'#22040a',vg:.5,fo:'#fcf1d4',fd:'#a08656',nm:'#f5e2b9',lab:'#dec49c',mt:'#f6ecdb',ph:'#ecdec6',pi:'#8f6f4a'}},
    {k:'plum',n:'Plum',desc:'Plum satin, frames down the side',c:{show:1,lay:'susun',ground:'#3e1631',sheet:'#faf3f5',ink:'#33202c',accent:'#5e2350',gold:'#cfae78',pagefg:'#f6eaf1',
      sat:'#401733',hi:'#844672',lo:'#1a0614',vg:.45,fo:'#f3e1b8',fd:'#86683c',nm:'#f7e8f0',lab:'#dcc3d2',mt:'#f5ecef',ph:'#e7d5df',pi:'#7a4a69'}},
    {k:'mawar',n:'Mawar Tua',desc:'Deep rose satin, frames fanned above the initial',c:{show:1,lay:'kolaj',ground:'#7b2a3d',sheet:'#fdf5f1',ink:'#3e1d24',accent:'#8a2c42',gold:'#d4ae7a',pagefg:'#fdf0ea',
      sat:'#7c2b3e',hi:'#b25d6d',lo:'#3d0e1b',vg:.42,fo:'#f8e6c4',fd:'#94703f',nm:'#fff2ea',lab:'#f2d4cc',mt:'#f9efe9',ph:'#f0dad6',pi:'#9a4d5c'}},
    {k:'gading',n:'Gading',desc:'Ivory satin with maroon ink and gilt frames',c:{show:1,lay:'kolaj',ground:'#efe5d8',sheet:'#fffaf4',ink:'#3a1d22',accent:'#6e1526',gold:'#b08d55',pagefg:'#4a1520',
      sat:'#efe4d6',hi:'#fffcf6',lo:'#c9b39b',vg:.14,fo:'#ecd7a6',fd:'#7e5f2e',nm:'#6a1424',lab:'#7d4e52',mt:'#fffaf4',ph:'#ecdcd2',pi:'#8a4652',mg1:'#9a2a3e',mg2:'#4e0b18',mg3:'#6e1526'}},
    {k:'krim',n:'Krim Mawar',desc:'Blush cream satin with maroon ink, frames down the side',c:{show:1,lay:'susun',ground:'#f2e4de',sheet:'#fffaf7',ink:'#3c1c22',accent:'#721a2c',gold:'#b38a5c',pagefg:'#521824',
      sat:'#f1e2dc',hi:'#fffaf8',lo:'#cfb0a6',vg:.14,fo:'#eed6ae',fd:'#80603a',nm:'#6e1628',lab:'#80505a',mt:'#fffaf7',ph:'#efdcd6',pi:'#8e4a58',mg1:'#a0304a',mg2:'#50101e',mg3:'#721a2c'}},
    {k:'wain',n:'Merah Wain',desc:'Wine-red satin, frames fanned above the initial',c:{lay:'kolaj',ground:'#4a0f1c',sheet:'#fbf3ee',ink:'#391a1e',accent:'#6b1626',gold:'#c39a5e',pagefg:'#f6e8e0',
      sat:'#4b101d',hi:'#7f3040',lo:'#1f040a',vg:.5,fo:'#efd7a2',fd:'#846232',nm:'#f6e6d8',lab:'#dcbcae',mt:'#f5ebe2',ph:'#e6d3c9',pi:'#844652'}},
  ]});
