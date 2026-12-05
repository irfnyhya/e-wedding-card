/* muqarnas: looking straight up into a honeycomb vault. Six tiers of carved plaster niches step up towards a smooth keystone
   medallion; every niche is a pointed arch with a deeper niche cut inside it, its rims picked out in gold leaf, the tiers
   offset so each apex sits between the two cells below. The names are painted on the keystone. At the foot of the view a
   plaster cornice with a gilt border carries the guest's name and the button.
   Cover: tap "Buka Jemputan" and the tiers lift away one after another, outermost first, and the keystone last.
   Page: a muqarnas canopy across the top of the screen over a plaster panel with the names.
   Skin: plaster cards hung from a small row of niches, headings in spaced capitals under an eight-point star. */
const qF=v=>(+v).toFixed(1);
let qN=0;
const Q_R=[142,170,202,240,284,336,398,470,560],Q_N=[16,16,24,24,32,32,40,40];
// one tier: a cell drawn pointing up (axis on -y), rotated round the vault centre
function qTier(i,u){const r0=Q_R[i],r1=Q_R[i+1],n=Q_N[i],da=Math.PI*2/n,bx=r1*Math.sin(da/2),by=r1*Math.cos(da/2),off=i%2?.5:0;
  const cell=`M${qF(-bx)} ${qF(-by)}Q${qF(-bx*.92)} ${qF(-(r0+(by-r0)*.42))} 0 ${-r0}Q${qF(bx*.92)} ${qF(-(r0+(by-r0)*.42))} ${qF(bx)} ${qF(-by)}Q0 ${qF(-r1-(r1-by)*.6)} ${qF(-bx)} ${qF(-by)}Z`;
  const cy=-(r0+r1)/2,k=.7;
  const inner=`transform="translate(0 ${qF(cy*(1-k)+(r1-r0)*.06)}) scale(${k})"`;
  let s=`<defs><path id="qc${u}-${i}" d="${cell}"/>
    <linearGradient id="qg${u}-${i}" gradientUnits="userSpaceOnUse" x1="0" y1="${-r0}" x2="0" y2="${qF(-r1)}"><stop offset="0" class="mq-s0"/><stop offset=".55" class="mq-s1"/><stop offset="1" class="mq-s2"/></linearGradient>
    <clipPath id="qh${u}-${i}"><rect x="0" y="${-r1-40}" width="${qF(bx+10)}" height="${r1+40}"/></clipPath><linearGradient id="qd${u}-${i}" gradientUnits="userSpaceOnUse" x1="0" y1="${-r0}" x2="0" y2="${qF(-r1)}"><stop offset="0" class="mq-d0"/><stop offset="1" class="mq-d1"/></linearGradient></defs><g class="mqr-t t${i}">`;
  for(let j=0;j<n;j++){const a=qF((j+off)*360/n);
    s+=`<g transform="rotate(${a})"><use href="#qc${u}-${i}" fill="url(#qg${u}-${i})" class="mq-rim"/><use href="#qc${u}-${i}" ${inner} fill="url(#qd${u}-${i})" class="mq-in"/><use href="#qc${u}-${i}" ${inner} clip-path="url(#qh${u}-${i})" class="mq-side"/><path d="M${qF(-bx)} ${qF(-by)}L${qF(bx)} ${qF(-by)}" class="mq-step"/><circle cy="${-r0-1.6}" r="${i<2?1.3:1.8}" class="mq-dot"/></g>`}
  return s+'</g>'}
function qVault(cls){const u=++qN;let tiers='';for(let i=0;i<Q_N.length;i++)tiers+=qTier(i,u);
  const star=K.star(16,138,124,0,0),ros=K.ring(16,131,0,0).map(([x,y])=>`<circle cx="${qF(x)}" cy="${qF(y)}" r="1.4"/>`).join('');
  return `<svg class="mqr-vault ${cls}" viewBox="-195 -290 390 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><radialGradient id="qm${u}" cx=".42" cy=".38" r=".7"><stop offset="0" class="mq-m0"/><stop offset=".8" class="mq-m1"/><stop offset="1" class="mq-m2"/></radialGradient>
      <pattern id="qp${u}" patternUnits="userSpaceOnUse" width="300" height="300"><image href="${A}paper.jpg" width="300" height="300"/></pattern><radialGradient id="qv${u}" cx=".5" cy=".38" r=".75"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient>
      <linearGradient id="ql${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs>
    <rect x="-400" y="-400" width="800" height="1000" class="mq-bg"/>
    ${tiers}
    <g class="mqr-t tk"><circle r="${Q_R[0]+1}" class="mq-keyrim"/><circle r="${Q_R[0]-3}" fill="url(#qm${u})"/><circle r="${Q_R[0]-3}" fill="url(#qp${u})" class="mq-tex"/>
      <path d="${star}" class="mq-star"/><g class="mq-ros">${ros}</g><circle r="118" class="mq-ring"/><circle r="114" class="mq-ring thin"/></g>
    <rect x="-400" y="-400" width="800" height="1000" fill="url(#qv${u})" pointer-events="none"/><rect x="-400" y="-400" width="800" height="1000" fill="url(#ql${u})" pointer-events="none"/></svg>`}
// a strip of small niches for the skin cards
const qStrip=K.uri(`<svg ${NS} viewBox="0 0 28 18"><path d="M0 0H28V4Q21 4 18.5 9Q16 14 14 18Q12 14 9.5 9Q7 4 0 4Z" fill="#000"/><path d="M14 18Q12 13 10 9Q8 5 3 4.6M14 18Q16 13 18 9Q20 5 25 4.6" fill="none" stroke="#000" stroke-width=".6"/></svg>`);
const qStar=K.uri(`<svg ${NS} viewBox="-20 -20 40 40"><path d="${K.star(8,18,9.5,0,0)}"/></svg>`);
const qV=c=>`--pl:${c.pl};--cell:${c.cell};--psh:${c.psh}`;
FAMILY({key:'muqarnas',name:'Muqarnas',meaning:'Honeycomb vault',
  blurb:'Looking up into a honeycomb vault of carved plaster niches edged in gold leaf, the names painted on the keystone medallion. The tiers lift away one after another to open it.',
  fonts:{d:"'Cinzel', serif",s:"'Cormorant Garamond', serif",b:"'Cormorant Garamond', serif"},ms:1500,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-muqarnas" style="${qV(th.c)}"><div class="mqr-canopy">${qVault('pg')}</div>
      <div class="mqr-panel reveal"><i class="mqr-star"></i>
        ${o.bismillah?'<p class="mqr-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <p class="mqr-k kicker">${ev(o,L)}</p>
        <h1 class="mqr-names">${esc(n1)}<i>&amp;</i>${esc(n2)}</h1>
        <p class="mqr-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="mqr-hj">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="mqr-ven">${esc(o.venue)}</p>`:''}
        <a class="mqr-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-muqarnas" style="${qV(th.c)}">${qVault('cv')}
      <div class="mqr-txt"><p class="mqr-k">${ev(o,L)}</p><p class="mqr-names">${esc(n1)}<i>&amp;</i>${esc(n2)}</p><p class="mqr-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div>
      <div class="mqr-cornice"><i class="mqr-frieze"></i>${guest?`<p class="mqr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="mqr-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);const c=th.c;['pl','cell','psh'].forEach(k=>el.style.setProperty('--'+k,c[k]));el.style.setProperty('--qstrip',qStrip);el.style.setProperty('--qstar',qStar);
    const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'putih',n:'Putih Emas',desc:'White plaster and gold leaf',c:{ground:'#e7dfcd',sheet:'#fbf8f1',ink:'#33291e',accent:'#7a5622',gold:'#c09a4a',pagefg:'#33291e',pl:'#f6f1e6',cell:'#f3ecdd',psh:'#8a7552'}},
    {k:'firus',n:'Firus',desc:'Turquoise faience niches with white plaster',c:{ground:'#d5e4e0',sheet:'#f7fbf9',ink:'#1f3434',accent:'#1b5c60',gold:'#b8975a',pagefg:'#1f3434',pl:'#f5f3ea',cell:'#4aa3a0',psh:'#1f5455'}},
    {k:'terakota',n:'Terakota',desc:'Terracotta niches on pale plaster',c:{ground:'#ead8c6',sheet:'#fcf7f1',ink:'#3a261c',accent:'#8a3a20',gold:'#b98d4c',pagefg:'#3a261c',pl:'#f6ede2',cell:'#c87a52',psh:'#6e3420'}},
    {k:'lazuardi',n:'Lazuardi',desc:'Lapis niches with bright gold',c:{ground:'#121a3a',sheet:'#f8f5ec',ink:'#1f2340',accent:'#24367a',gold:'#d2ac5a',pagefg:'#eee8d8',pl:'#f3eee2',cell:'#2a3f88',psh:'#0b1230'}},
    {k:'mawar',n:'Mawar',desc:'Rose stucco and gold',c:{ground:'#eedad3',sheet:'#fdf8f6',ink:'#43292b',accent:'#8c4550',gold:'#bf956a',pagefg:'#43292b',pl:'#faf0ec',cell:'#e3b8ad',psh:'#8a5250'}},
    {k:'pasir',n:'Pasir',desc:'Sand plaster, warm shadows',c:{ground:'#e3d5b8',sheet:'#fcf8ee',ink:'#3a2e1c',accent:'#6e5228',gold:'#b4914c',pagefg:'#3a2e1c',pl:'#f7f0e0',cell:'#e2d0a6',psh:'#86683a'}},
    {k:'malam',n:'Biru Malam',desc:'Night blue vault, gilt rims',c:{ground:'#0d1426',sheet:'#f7f4ec',ink:'#1c2236',accent:'#1f2d55',gold:'#cfa95a',pagefg:'#ebe5d6',pl:'#f1ece0',cell:'#1f2d52',psh:'#070b18'}},
    {k:'zamrud',n:'Zamrud',desc:'Emerald niches and gold leaf',c:{ground:'#0e2a22',sheet:'#f8f6ee',ink:'#1b2c26',accent:'#1c5444',gold:'#cfa85a',pagefg:'#eaeadc',pl:'#f2eee2',cell:'#1f5c4a',psh:'#06190f'}},
  ]});
