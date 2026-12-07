/* kaligrafi (round 12, redrawn): the wedding du'a written out and illuminated the way a khat panel or a mushaf page is,
   instead of a gold arch with a star sticker.
   The text is the du'a said to a newly married couple:  بَارَكَ اللّٰهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
   set in Amiri (naskh) with its harakat. The illumination is drawn in SVG as two layers, as an illuminator lays it:
   a ground colour (lapis, green, rose...) and gold over it (foil texture through a mask): fine rules, a rumi vine band,
   cartouches with pointed ends, the corner spaces round them (koltuk) filled with gold scrollwork on colour.
   Three layouts, each in light paper and dark grounds:
     lauh    a calligraphy panel: the first phrase large in a cartouche, the rest of the du'a in a small one under it,
             inside a ruled border with a vine band; the names under the panel like a caption.
     shamsa  a roundel: the first phrase in the middle, the rest of the du'a written round the ring on its colour band,
             fine rays outside, a pendant above and below; the names under it.
     jalur   a band across the page like a surah heading: the whole du'a in a long cartouche, a small marginal roundel
             at its end; the names above, flush left, the date and venue below.
   Cover: tap "Buka jemputan"; the wording fades and the illumination eases forward as the card opens.
   Skin: paper cards ruled in gold, a strip of the vine band at the head of each, a small roundel over each heading. */
const gF=v=>(+v).toFixed(2);
const gP1='بَارَكَ اللّٰهُ لَكُمَا',gP2='وَبَارَكَ عَلَيْكُمَا',gP3='وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ';
const gTR={ms:'Semoga Allah memberkati kamu berdua, melimpahkan keberkatan ke atas kamu berdua, dan menghimpunkan kamu berdua dalam kebaikan.',
  en:'May Allah bless you both, send His blessings upon you, and bring you together in goodness.'};

/* a three-lobed palmette, tip at -3.6 (pointing up), drawn filled */
const gPalm=(x,y,s,rot)=>`<path transform="translate(${gF(x)} ${gF(y)}) rotate(${rot}) scale(${s})" d="M0 0C-1.3-1.2-.9-2.8 0-3.7C.9-2.8 1.3-1.2 0 0ZM0-.4C-1.7-.3-3-1.2-3.2-2.6-1.9-2.6-.8-1.7 0-.4ZM0-.4C1.7-.3 3-1.2 3.2-2.6 1.9-2.6.8-1.7 0-.4Z"/>`;
/* a rumi vine from 0 to len along y=0: a wave with a palmette at each crest pointing outward and a dot in each hollow */
function gVine(len,a,sw){const n=Math.max(2,Math.round(len/15)),p=len/n;let d='M0 0',ex='';
  for(let i=0;i<n;i++){const x0=i*p,s=i%2?1:-1;d+=`C${gF(x0+p*.3)} ${gF(s*a*1.3)} ${gF(x0+p*.7)} ${gF(s*a*1.3)} ${gF(x0+p)} 0`;
    ex+=gPalm(x0+p/2,s*a*.98,a*.2,s<0?0:180)+`<circle cx="${gF(x0+p/2)}" cy="${gF(-s*a*.55)}" r="${gF(a*.16)}"/>`;
    ex+=`<path d="M${gF(x0+p*.72)} ${gF(s*a*.62)}q${gF(p*.05)} ${gF(-s*a*.5)} ${gF(p*.2)} ${gF(-s*a*.45)}" fill="none" stroke="#000" stroke-width="${gF(sw*.7)}"/>`}
  return `<path d="${d}" fill="none" stroke="#000" stroke-width="${sw}"/>${ex}`}
/* a small rosette: n lens-shaped petals round a dot, filled */
const gRos=(x,y,r,n=8)=>K.ring(n,1,0,0).map(([,,a])=>{const d=a*180/Math.PI;return `<path transform="translate(${gF(x)} ${gF(y)}) rotate(${gF(d)})" d="M${gF(r*.22)} 0Q${gF(r*.6)} ${gF(r*.3)} ${gF(r)} 0Q${gF(r*.6)} ${gF(-r*.3)} ${gF(r*.22)} 0Z"/>`}).join('')+`<circle cx="${gF(x)}" cy="${gF(y)}" r="${gF(r*.14)}"/>`;
/* a cartouche with pointed (ogee) ends */
const gCart=(x0,y0,x1,y1,e)=>{const ym=(y0+y1)/2;return `M${x0+e} ${y0}H${x1-e}C${x1-e*.42} ${y0} ${x1-e*.52} ${ym} ${x1} ${ym}C${x1-e*.52} ${ym} ${x1-e*.42} ${y1} ${x1-e} ${y1}H${x0+e}C${x0+e*.42} ${y1} ${x0+e*.52} ${ym} ${x0} ${ym}C${x0+e*.52} ${ym} ${x0+e*.42} ${y0} ${x0+e} ${y0}Z`};
/* the gold scrollwork tooled into the koltuk: curls and small flowers, as a pattern (lines only) */
const gScrollPat=`<pattern id="sp" width="20" height="20" patternUnits="userSpaceOnUse"><g fill="none" stroke="#000" stroke-width=".6" stroke-linecap="round">
  <path d="M0 10C3 10 4.5 5 9 5C12.5 5 13 9 10.5 9.6C8.6 10 8 8 9.4 7.4"/><path d="M20 10C17 10 15.5 15 11 15C7.5 15 7 11 9.5 10.4C11.4 10 12 12 10.6 12.6"/>
  <path d="M9 5C10.5 3.2 12.6 2.6 14.6 3.2M11 15C9.5 16.8 7.4 17.4 5.4 16.8"/></g>
  ${gRos(16.2,3.6,2.3,5)}${gRos(3.8,16.4,2.3,5)}<circle cx="2.4" cy="4" r=".6"/><circle cx="17.6" cy="16" r=".6"/></pattern>`;
const gSvg=(vb,body)=>K.uri(`<svg ${NS} viewBox="${vb}">${body}</svg>`);

/* ---------- lauh: the calligraphy panel (300 x 214) ---------- */
const gLauh=(()=>{const c1=gCart(30,30,270,128,30),c2=gCart(54,138,246,184,20);
  const field='M21.5 21.5H278.5V192.5H21.5Z';
  const band='M5 5H295V209H5ZM17 17V197H283V17Z';
  const vineH=gVine(258,3.1,.75),vineV=gVine(162,3.1,.75);
  const vines=`<g transform="translate(21 11)">${vineH}</g><g transform="translate(21 203)">${vineH}</g><g transform="translate(11 26) rotate(90)">${vineV}</g><g transform="translate(289 26) rotate(90)">${vineV}</g>`;
  const corners=[[11,11],[289,11],[11,203],[289,203]].map(([x,y])=>gRos(x,y,5.2)).join('');
  const koltuk=`<mask id="k"><path d="${field}" fill="#fff"/><path d="${c1}" fill="#000" stroke="#000" stroke-width="7"/><path d="${c2}" fill="#000" stroke="#000" stroke-width="7"/></mask>`;
  const lap=gSvg('0 0 300 214',`<defs>${koltuk}</defs><path d="${band}" fill-rule="evenodd"/><path d="${field}" mask="url(#k)"/>`);
  const foil=gSvg('0 0 300 214',`<defs>${koltuk}${gScrollPat}</defs>
    <g fill="none" stroke="#000"><rect x="1" y="1" width="298" height="212" stroke-width="1.4"/><rect x="4.6" y="4.6" width="290.8" height="204.8" stroke-width=".5"/>
    <rect x="17.4" y="17.4" width="265.2" height="179.2" stroke-width=".5"/><rect x="20.2" y="20.2" width="259.6" height="173.6" stroke-width="1.1"/>
    <path d="${c1}" stroke-width="1"/><path d="${gCart(35,34.5,265,123.5,27)}" stroke-width=".45"/><path d="${c2}" stroke-width="1"/><path d="${gCart(58.5,141.8,241.5,180.2,18)}" stroke-width=".45"/></g>
    ${vines}${corners}<rect x="21.5" y="21.5" width="257" height="171" fill="url(#sp)" mask="url(#k)"/>
    ${gRos(150,133.2,3.2,6)}${gRos(28.5,79,2.6,6)}${gRos(271.5,79,2.6,6)}`);
  return {lap,foil}})();

/* ---------- shamsa: the roundel (viewBox -150 -178 300 356) ---------- */
const gSham=(()=>{let rays='';for(let i=0;i<144;i++){const a=i/144*Math.PI*2,r1=124,r2=i%2?139:148;rays+=`M${gF(Math.cos(a)*r1)} ${gF(Math.sin(a)*r1)}L${gF(Math.cos(a)*r2)} ${gF(Math.sin(a)*r2)}`}
  const sc=K.scallop(24,113,6);
  const ring=`<mask id="r"><path d="${sc}" fill="#fff"/><circle r="107.5" fill="#000"/>${K.ring(24,114.2,0,0,-Math.PI/2+Math.PI/24).map(([x,y])=>`<circle cx="${gF(x)}" cy="${gF(y)}" r="1.5" fill="#000"/>`).join('')}${K.ring(24,110,0,0,-Math.PI/2).map(([x,y])=>`<circle cx="${gF(x)}" cy="${gF(y)}" r=".7" fill="#000"/>`).join('')}</mask>`;
  // the pendant (salbek) on the axis: a palmette-shaped drop
  const drop=s=>`<g transform="scale(1 ${s})"><path d="M0-119C-9-124-14-132-11-141-8-149 0-152 0-166 0-152 8-149 11-141 14-132 9-124 0-119Z" fill="none" stroke="#000" stroke-width=".9"/>
    <path d="M0-125C-5-128-7-133-5.5-138-4-142 0-144 0-152 0-144 4-142 5.5-138 7-133 5-128 0-125Z"/><circle cy="-170" r="2.4"/><path d="M0-172.5V-177" stroke="#000" stroke-width=".8"/></g>`;
  const dropL=s=>`<g transform="scale(1 ${s})"><path d="M0-119C-9-124-14-132-11-141-8-149 0-152 0-166 0-152 8-149 11-141 14-132 9-124 0-119Z"/></g>`;
  const lap=gSvg('-150 -178 300 356',`<path d="${rays}" stroke="#000" stroke-width=".55" fill="none"/><path d="M0 0m-104 0a104 104 0 1 0 208 0a104 104 0 1 0-208 0ZM0 0m-67 0a67 67 0 1 1 134 0a67 67 0 1 1-134 0Z" fill-rule="evenodd"/>${dropL(1)}${dropL(-1)}`);
  const foil=gSvg('-150 -178 300 356',`<defs>${ring}</defs><path d="${sc}" mask="url(#r)"/>
    <g fill="none" stroke="#000"><path d="${sc}" stroke-width=".6"/><circle r="104.6" stroke-width=".9"/><circle r="67.4" stroke-width=".9"/><circle r="63.8" stroke-width=".45"/></g>
    ${K.ring(32,59.8,0,0).map(([x,y])=>`<circle cx="${gF(x)}" cy="${gF(y)}" r=".9"/>`).join('')}
    ${gRos(-86,0,8,8)}${gRos(86,0,8,8)}${drop(1)}${drop(-1)}`);
  return {lap,foil}})();
let gUid=0;
const gRing=()=>{const u='kgr'+(++gUid);return `<svg class="kg-rt" viewBox="-150 -178 300 356" aria-hidden="true"><defs><path id="${u}a" d="M-77.5 0A77.5 77.5 0 0 1 77.5 0"/><path id="${u}b" d="M-92 0A92 92 0 0 0 92 0"/></defs>
  <text><textPath href="#${u}a" startOffset="50%" text-anchor="middle">${gP2}</textPath></text><text><textPath href="#${u}b" startOffset="50%" text-anchor="middle">${gP3}</textPath></text></svg>`};

/* ---------- jalur: the band, like a surah heading (viewBox 0 0 334 124) ---------- */
const gJal=(()=>{const c=gCart(20,18,290,106,34),field='M8.5 10.5H301.5V113.5H8.5Z';
  const kol=`<mask id="k"><path d="${field}" fill="#fff"/><path d="${c}" fill="#000" stroke="#000" stroke-width="7"/><circle cx="310" cy="62" r="19" fill="#000"/></mask>`;
  let rays='';for(let i=0;i<48;i++){const a=i/48*Math.PI*2,r1=17.5,r2=i%2?22:25;rays+=`M${gF(310+Math.cos(a)*r1)} ${gF(62+Math.sin(a)*r1)}L${gF(310+Math.cos(a)*r2)} ${gF(62+Math.sin(a)*r2)}`}
  const lap=gSvg('0 0 334 124',`<defs>${kol}</defs><path d="${field}" mask="url(#k)"/><circle cx="310" cy="62" r="11"/><path d="${rays}" stroke="#000" stroke-width=".5" fill="none"/>`);
  const foil=gSvg('0 0 334 124',`<defs>${kol}${gScrollPat}</defs>
    <g fill="none" stroke="#000"><path d="M1 3H303M1 121H303" stroke-width="1.4"/><path d="M1 6.4H303M1 117.6H303" stroke-width=".5"/><path d="M8 10.4H302M8 113.6H302" stroke-width="1"/>
    <path d="M8 10.4V113.6M302 10.4V113.6" stroke-width="1"/>
    <path d="${c}" stroke-width="1"/><path d="${gCart(25,22.5,285,101.5,31)}" stroke-width=".45"/></g>
    <rect x="8.5" y="10.5" width="293" height="103" fill="url(#sp)" mask="url(#k)"/>
    <path d="${K.scallop(16,15.5,3.2,310,62)}M321.4 62A11.4 11.4 0 1 0 298.6 62A11.4 11.4 0 1 0 321.4 62Z" fill-rule="evenodd"/>
    ${gRos(310,62,6.2,8)}<path d="M310 38.5V43M310 81V85.5" stroke="#000" stroke-width=".8"/><circle cx="310" cy="36.4" r="1.6"/><circle cx="310" cy="87.6" r="1.6"/>`);
  return {lap,foil}})();
const gArt={lauh:gLauh,shamsa:gSham,jalur:gJal};

/* the small roundel over each heading of the skin, and the vine strip at the head of each card */
const gHeadRos=gSvg('-20 -20 40 40',`<path d="${K.scallop(16,15.5,2.6)}" fill="none" stroke="#000" stroke-width=".8"/><circle r="12.6" fill="none" stroke="#000" stroke-width=".5"/>${gRos(0,0,10.6,8)}`);
const gStrip=gSvg('0 0 150 12',`<path d="M0 .6H150M0 11.4H150" stroke="#000" stroke-width=".6"/><g transform="translate(0 6)">${gVine(150,2.6,.6)}</g>`);

const gLay=th=>th.c.lay||'lauh';
const gDark=c=>parseInt(c.ground.slice(1,3),16)<128;
const gV=c=>`--pbl:${gDark(c)?'multiply':'soft-light'};--kgold:${c.gold};--klap:${c.lap};--kar:${c.ar||c.gold};--knm:${c.nm};--klab:${c.lab};--kros:${gHeadRos};--kstrip:${gStrip}`;
const gArtHTML=(lay,inner)=>{const a=gArt[lay];return `<div class="kg-art kg-art-${lay}"><i class="kg-lap" style="--m:${a.lap}"></i><i class="kg-foil" style="--m:${a.foil}"></i>${inner}</div>`};
const gAr=(cls,t)=>`<p class="kg-ar ${cls}" lang="ar" dir="rtl">${t}</p>`;
const gWhen=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';
  return `<p class="kg-date"><span>${esc(DAYS[o.lang][d.getDay()])}</span><b>${d.getDate()} ${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}</b></p>`};
/* the names; long ones go on two lines and shrink to fit the measure (width in cqi of the card) */
const gNames=(n1,n2,tagN,br)=>{const a=String(n1||''),b=String(n2||''),long=a.length+b.length>15,w=Math.max(a.length,b.length+2);
  const st=long?` style="--kfs:${gF(Math.min(br?12.4:10.6,76/(.45*w)))}cqi"`:'';
  return `<${tagN} class="kg-names${long?' kg-long':''}"${st}>${esc(a)}${br||long?'<br>':''}<i> &amp; </i>${esc(b)}</${tagN}>`};
/* the three compositions; pg adds the reveal classes for the page */
function gBody(o,L,lay,tagN,pg){const [n1,n2]=coverNames(o),r=k=>pg?` reveal${k?' d'+k:''}`:'';
  const ven=o.venue?`<p class="kg-ven">${esc(o.venue)}</p>`:'',hj=o.hijri?`<p class="kg-hjc">${esc(o.hijri)}</p>`:'';
  if(lay==='shamsa')return `<div class="kg-hd${r(0)}">${gArtHTML('shamsa',gRing()+gAr('kg-ar1',`بَارَكَ اللّٰهُ<br>لَكُمَا`))}</div>
    <div class="kg-cap${r(1)}"><p class="kg-ev">${ev(o,L)}</p>${gNames(n1,n2,tagN)}<i class="kg-rule"></i>${gWhen(o)}${ven}</div>`;
  if(lay==='jalur')return `<div class="kg-top${r(0)}"><p class="kg-ev">${ev(o,L)}</p>${gNames(n1,n2,tagN,1)}</div>
    <div class="kg-hd${r(1)}">${gArtHTML('jalur',gAr('kg-ar1',gP1+' '+gP2)+gAr('kg-ar2',gP3))}</div>
    <div class="kg-cap${r(2)}">${gWhen(o)}${hj}${ven}</div>`;
  return `<div class="kg-hd${r(0)}">${gArtHTML('lauh',gAr('kg-ar1',gP1)+gAr('kg-ar2',gP2+' '+gP3))}</div>
    <div class="kg-cap${r(1)}">${gNames(n1,n2,tagN)}<p class="kg-ev">${ev(o,L)}</p>${gWhen(o)}${hj}${ven}</div>`}

FAMILY({key:'kaligrafi',name:'Kaligrafi',meaning:'Illuminated calligraphy',
  custom:{mid:1},   // 'wording in the middle' centres the whole composition in the space above the guest line (CSS .cv-mid)
  blurb:'The wedding du\'a written in naskh and illuminated in gold, as a panel, a roundel or a band.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Cormorant Garamond', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=gLay(th);
    return `<section class="page pg-kaligrafi kg-${lay}${gDark(th.c)?' kg-dk':''}" style="${gV(th.c)}">
      <div class="kg-fold"><i class="kg-fr"></i><div class="kg-front">${gBody(o,L,lay,'h1',true)}</div></div>
      <div class="kg-more">
        ${o.bismillah?'<p class="kg-bis" lang="ar" dir="rtl">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="kg-mark"></i>
        <p class="kg-tr">${en?gTR.en:gTR.ms}</p>
        ${o.hijri?`<p class="kg-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="kg-tm">${tm}</p>`:''}
        <a class="kg-btn" data-go="when" href="#">${en?'Event details':'Maklumat majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const en=o.lang==='en',lay=gLay(th);
    return `<div class="cover cv-kaligrafi kg-${lay}${gDark(th.c)?' kg-dk':''}" style="${gV(th.c)}"><i class="kg-fr"></i>
      <div class="kg-txt">${gBody(o,L,lay,'p',false)}</div>
      <div class="kg-foot">${guest?`<p class="kg-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="kg-open" ${attr}>${en?'Open invitation':'Buka jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+gV(th.c);if(gDark(th.c))el.classList.add('kg-dk');const sc=$('.scroller',el),pg=$('.pg-kaligrafi',el);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // the fifteen ids the old family had, so published cards keep working; lay = which of the three layouts
  themes:[
    {k:'krim',n:'Krim Hijau',desc:'Cream paper, a calligraphy panel in green and gold',c:{lay:'lauh',show:1,ground:'#f2ebdc',sheet:'#fdfaf2',ink:'#25332b',accent:'#1f4a39',gold:'#a8823e',pagefg:'#25332b',lap:'#2c5a47',ar:'#163829',nm:'#1c3f31',lab:'#6b5730'}},
    {k:'hijau',n:'Hijau Emas',desc:'Deep green, a calligraphy panel in gold',c:{lay:'lauh',show:1,ground:'#10352a',sheet:'#fbf8f0',ink:'#24302a',accent:'#174a3a',gold:'#d4b166',pagefg:'#eef0e4',lap:'#1f5c48',nm:'#f0dfb2',lab:'#d0b46e'}},
    {k:'hitam',n:'Hitam Emas',desc:'Black, a gold roundel with the du\'a round its ring',c:{lay:'shamsa',show:1,ground:'#151413',sheet:'#faf6ec',ink:'#26221d',accent:'#4a3a1c',gold:'#d1b066',pagefg:'#efe7d6',lap:'#33405a',nm:'#eedaa8',lab:'#cdb27a'}},
    {k:'mauve',n:'Mauve',desc:'Rose paper, a roundel in plum and gold',c:{lay:'shamsa',show:1,ground:'#f4ece8',sheet:'#fffbf8',ink:'#3a2229',accent:'#5e2337',gold:'#a8854a',pagefg:'#3a2229',lap:'#5e2a3c',ar:'#4a1626',nm:'#4f1a2c',lab:'#7a5a44'}},
    {k:'dakwat',n:'Dakwat',desc:'Ivory paper, a band of black ink, gold and lapis',c:{lay:'jalur',show:1,ground:'#f5efe3',sheet:'#fffcf5',ink:'#211e1a',accent:'#211e1a',gold:'#a9853f',pagefg:'#211e1a',lap:'#2b4170',ar:'#14120f',nm:'#1c1916',lab:'#6b5531'}},
    {k:'biru',n:'Biru Emas',desc:'Navy, a gold band across the page',c:{lay:'jalur',show:1,ground:'#16223e',sheet:'#fbf8f0',ink:'#232838',accent:'#1f3160',gold:'#d4b166',pagefg:'#eef0f5',lap:'#2c4680',nm:'#f1dfb2',lab:'#d2b670'}},
    {k:'merah',n:'Merah Emas',desc:'Maroon, a gold roundel',c:{lay:'shamsa',ground:'#4c111b',sheet:'#fcf6ee',ink:'#33201f',accent:'#6a1a28',gold:'#d8b66c',pagefg:'#f5e8d4',lap:'#7a2836',nm:'#f3dfb0',lab:'#d9b87a'}},
    {k:'pic',n:'Pic',desc:'Peach paper, a panel in terracotta and gold',c:{lay:'lauh',ground:'#f8eee4',sheet:'#fffbf6',ink:'#3c2a22',accent:'#8a3f26',gold:'#b08a4e',pagefg:'#3c2a22',lap:'#9a4b30',ar:'#4a2416',nm:'#6e2f1c',lab:'#7d6040'}},
    {k:'kunyit',n:'Kunyit Nila',desc:'Indigo, a saffron-gold roundel',c:{lay:'shamsa',ground:'#1c2a49',sheet:'#fbf7ee',ink:'#262a36',accent:'#24365e',gold:'#e0b456',pagefg:'#f1eee6',lap:'#8e4426',nm:'#f2dca6',lab:'#dcb768'}},
    {k:'lavender',n:'Arang',desc:'Charcoal, a pale gold band with violet',c:{lay:'jalur',ground:'#2b2a30',sheet:'#faf8fb',ink:'#2a2930',accent:'#433c63',gold:'#d3c6a2',pagefg:'#efedf2',lap:'#544a86',nm:'#ece3c8',lab:'#cfc3a2'}},
    {k:'karang',n:'Teal',desc:'Deep teal, a calligraphy panel in gold',c:{lay:'lauh',ground:'#0c3c3d',sheet:'#fbf8f1',ink:'#223032',accent:'#0f5556',gold:'#dab679',pagefg:'#ecf1ee',lap:'#16625f',nm:'#f2dfb8',lab:'#d6b97c'}},
    {k:'pandan',n:'Pandan',desc:'Pandan green, a calligraphy panel in gold',c:{lay:'lauh',ground:'#0d4a32',sheet:'#fbf8ef',ink:'#22302a',accent:'#0d4a32',gold:'#d6b45a',pagefg:'#eef1e6',lap:'#1c6446',nm:'#f1dea8',lab:'#d4b866'}},
    {k:'fajar',n:'Fajar',desc:'Dawn plum, a calligraphy panel in rose gold',c:{lay:'lauh',ground:'#4a2238',sheet:'#fdf6f0',ink:'#35222b',accent:'#7a2f4c',gold:'#e0b27a',pagefg:'#f7e9e6',lap:'#6e3450',nm:'#f5dcc0',lab:'#e2b98a'}},
    {k:'hujan',n:'Biru Hujan',desc:'Rain blue, a pale gold roundel',c:{lay:'shamsa',ground:'#26394d',sheet:'#f8f9fb',ink:'#25303c',accent:'#3a5570',gold:'#d2cab4',pagefg:'#eef2f6',lap:'#4a6680',nm:'#ece6d4',lab:'#cfc7b0'}},
    {k:'kopi',n:'Kopi Susu',desc:'Coffee brown, a gold band across the page',c:{lay:'jalur',ground:'#3b2a22',sheet:'#fbf6ee',ink:'#33251e',accent:'#6b4a3a',gold:'#c9a26a',pagefg:'#f3ebe0',lap:'#6b4a3a',nm:'#f0dcb6',lab:'#cfae7c'}},
  ]});
