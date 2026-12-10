/* pentas (2026-12-10): Tirai Pentas, a stage curtain that parts on a pelamin.
   Idea from the reveal openings Malaysian e-card sellers favour (curtains and doors), drawn our own way in code:
   - the curtain is velvet (or sheer) made of soft vertical folds, with a braided hem and a bullion fringe;
   - a swagged pelmet runs across the top with tasselled drops between the swags;
   - closed, a gilt cartouche hangs on two cords over the seam with the names; the guest taps the button on the stage apron;
   - the curtain halves gather to the sides, the pelmet lifts, and the page is the stage itself: the drapes tied back
     with rope and tassel, a spotlight, and a pelamin drawn in fine gold line (a multifoil arch on two pillars over a
     stepped dais, with a bunga manggar spray on each side), the names lit inside the arch.
   Two layouts:  tengah  the pelamin centred, names in the arch;
                 sisi    a lower, wider dais, the names set large above it in the light.
   Skin: the velvet stays behind as the ground; each section is an ivory programme card under a small swag, with a gold braid foot. */
needFont('Pinyon+Script');
needFont('Cinzel:wght@400;500;600');
needFont('Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600');
const pC={};
const pLay=th=>th.c.lay||'tengah';
const pF=v=>(+v).toFixed(1);

/* the pelmet: n swags across the width, each with a few fold lines, a braid along its lower edge, tassel drops between them */
const pPelmet=(c,n=4)=>{const k='v'+n+c.sat+c.hi+c.lo+c.gold+c.fd;if(pC[k])return pC[k];
  const W=400,w=W/n,H=118;let sw='',fold='',braid='',tas='';
  for(let i=0;i<n;i++){const x0=i*w,x1=x0+w,m=x0+w/2;
    // a swag hangs from both top corners down to a low curve
    sw+=`<path d="M${pF(x0-6)} 0H${pF(x1+6)}V22C${pF(x1-8)} 48 ${pF(m+w*.36)} 92 ${pF(m)} 92S${pF(x0+8)} 48 ${pF(x0-6)} 22Z" fill="url(#pv)"/>`;
    for(let f=1;f<=4;f++){const y=18+f*15,d=f*5;fold+=`<path d="M${pF(x0+4+d*.4)} ${pF(14+f*5)}C${pF(x0+w*.22)} ${pF(y+12)} ${pF(x1-w*.22)} ${pF(y+12)} ${pF(x1-4-d*.4)} ${pF(14+f*5)}" stroke="${f%2?c.hi:c.lo}" stroke-width="${f%2?2.2:3}" fill="none" opacity="${f%2?.55:.5}"/>`}
    braid+=`<path d="M${pF(x0-4)} 24C${pF(x1-8)} 50 ${pF(m+w*.36)} 94 ${pF(m)} 94S${pF(x0+8)} 50 ${pF(x0-4)} 24" fill="none" stroke="url(#pg)" stroke-width="3.2"/>
      <path d="M${pF(x0-4)} 24C${pF(x1-8)} 50 ${pF(m+w*.36)} 94 ${pF(m)} 94S${pF(x0+8)} 50 ${pF(x0-4)} 24" fill="none" stroke="${c.fd}" stroke-width=".7" stroke-dasharray="1.6 2.2" opacity=".8"/>`;
    // the bullion fringe under the swag: short hanging threads
    let fr='';for(let t=.12;t<=.88;t+=.035){const u=1-t,x=u*u*u*(x0-4)+3*u*u*t*(x0+8)+3*u*t*t*(m-w*.36)+t*t*t*m,y=u*u*u*24+3*u*u*t*50+3*u*t*t*94+t*t*t*94;
      if(t<=.5)fr+=`M${pF(x)} ${pF(y+1)}v${pF(7+t*6)}`}
    for(let t=.12;t<.5;t+=.035){const s=1-t,x=s*s*s*(x1+4)+3*s*s*t*(x1-8)+3*s*t*t*(m+w*.36)+t*t*t*m,y=s*s*s*24+3*s*s*t*50+3*s*t*t*94+t*t*t*94;fr+=`M${pF(x)} ${pF(y+1)}v${pF(7+t*6)}`}
    braid+=`<path d="${fr}" stroke="${c.fo}" stroke-width="1.1" opacity=".85"/>`;
    // a tasselled drop between two swags
    if(i<n-1){const tx=x1;tas+=`<g transform="translate(${pF(tx)} 22)"><path d="M0 0V26" stroke="url(#pg)" stroke-width="2"/><circle cy="28" r="4.6" fill="url(#pg)"/>
      <path d="M-4 31C-5 40-6 50-7 58H7C6 50 5 40 4 31Z" fill="url(#pg)"/><path d="M-5.4 46H5.4M-6.6 56H6.6" stroke="${c.fd}" stroke-width=".7"/>
      <path d="M-6 58${Array.from({length:7},(_,j)=>`M${pF(-6+j*2)} 58v${pF(9+(j%2)*2)}`).join('')}" stroke="${c.fo}" stroke-width="1"/></g>`}}
  const svg=`<svg ${NS} viewBox="0 0 400 ${H}" preserveAspectRatio="none"><defs>
    <linearGradient id="pv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.lo}"/><stop offset=".45" stop-color="${c.sat}"/><stop offset=".8" stop-color="${c.hi}"/><stop offset="1" stop-color="${c.sat}"/></linearGradient>
    <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.fd}"/><stop offset=".3" stop-color="${c.fo}"/><stop offset=".55" stop-color="${c.gold}"/><stop offset=".8" stop-color="${c.fo}"/><stop offset="1" stop-color="${c.fd}"/></linearGradient></defs>
    <rect width="400" height="16" fill="${c.lo}"/>${sw}<g>${fold}</g>${braid}<path d="M0 15H400" stroke="url(#pg)" stroke-width="3"/>${tas}</svg>`;
  return pC[k]=K.uri(svg)};

/* a tied-back drape for the page: from the top corner, pinched at the rope, flaring to the floor; folds as a stripe pattern */
const pDrape=(c,side)=>{const k='d'+side+c.sat+c.hi+c.lo+c.gold;if(pC[k])return pC[k];
  const m=side==='r'?-1:1,X=v=>side==='r'?200-v:v;
  const out=`M${X(0)} 0H${X(150)}C${X(120)} 140 ${X(52)} 300 ${X(44)} 430C${X(70)} 520 ${X(118)} 640 ${X(132)} 800H${X(0)}Z`;
  let folds='';for(let i=0;i<7;i++){const t=i/6,a=12+t*120,b=8+t*30,d=10+t*110;
    folds+=`<path d="M${pF(X(a))} 0C${pF(X(a*.82))} 160 ${pF(X(b+4))} 320 ${pF(X(b+8))} 430C${pF(X(b+16))} 560 ${pF(X(d*.9))} 700 ${pF(X(d))} 800" fill="none" stroke="${i%2?c.hi:c.lo}" stroke-width="${i%2?9:13}" opacity="${i%2?.42:.5}"/>`}
  const rope=`<path d="M${X(0)} 418C${X(30)} 412 ${X(52)} 418 ${X(62)} 432" fill="none" stroke="url(#dg)" stroke-width="6"/>
    <path d="M${X(0)} 418C${X(30)} 412 ${X(52)} 418 ${X(62)} 432" fill="none" stroke="${c.fd}" stroke-width="1" stroke-dasharray="2 3"/>
    <g transform="translate(${X(60)} 436)"><circle r="8" fill="url(#dg)"/><path d="M-6 6C-8 20-9 36-11 50H11C9 36 8 20 6 6Z" fill="url(#dg)"/>
    <path d="M-8 24H8M-10 46H10" stroke="${c.fd}" stroke-width="1"/>${Array.from({length:9},(_,j)=>`<path d="M${pF(-10+j*2.5)} 50v${14+(j%3)*3}" stroke="${c.fo}" stroke-width="1.2"/>`).join('')}</g>`;
  const svg=`<svg ${NS} viewBox="0 0 200 800" preserveAspectRatio="none"><defs>
    <linearGradient id="dv" x1="${side==='r'?1:0}" y1="0" x2="${side==='r'?0:1}" y2="0"><stop offset="0" stop-color="${c.lo}"/><stop offset=".5" stop-color="${c.sat}"/><stop offset="1" stop-color="${c.lo}"/></linearGradient>
    <linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.fd}"/><stop offset=".35" stop-color="${c.fo}"/><stop offset=".6" stop-color="${c.gold}"/><stop offset="1" stop-color="${c.fd}"/></linearGradient>
    <clipPath id="dc"><path d="${out}"/></clipPath><filter id="db" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation="4"/></filter></defs>
    <path d="${out}" fill="url(#dv)" opacity="${c.sheer?.86:1}"/><g clip-path="url(#dc)" filter="url(#db)">${folds}</g>
    <path d="M${X(150)} 0C${X(120)} 140 ${X(52)} 300 ${X(44)} 430C${X(70)} 520 ${X(118)} 640 ${X(132)} 800" fill="none" stroke="url(#dg)" stroke-width="2.2" opacity=".9"/>${rope}</svg>`;
  return pC[k]=K.uri(svg)};

/* the pelamin in fine gold line: a multifoil arch on two pillars, a stepped dais, bunga manggar sprays at the sides */
const pManggar=(x,y,m)=>{let d='';for(let i=0;i<9;i++){const a=(-80+i*12)*Math.PI/180,L=30+Math.sin(i/8*Math.PI)*22;
    const ex=x+m*Math.cos(a)*L*.55,ey=y+Math.sin(a)*L;d+=`M${pF(x)} ${pF(y)}Q${pF(x+m*Math.cos(a)*L*.2)} ${pF(y+Math.sin(a)*L*.6)} ${pF(ex)} ${pF(ey)}`;
    for(let j=1;j<4;j++){const t=j/4,px=x+(ex-x)*t,py=y+(ey-y)*t;d+=`M${pF(px)} ${pF(py)}l${pF(m*3)} -2.2M${pF(px)} ${pF(py)}l${pF(-m*2.2)} -2.8`}}
  return `<path d="${d}"/><path d="M${pF(x-6)} ${pF(y+2)}H${pF(x+6)}L${pF(x+4)} ${pF(y+22)}H${pF(x-4)}Z"/>`};
const pPelamin=(lay)=>{const wide=lay==='sisi';
  const foil=(cx,top,R)=>{let d=`M${cx-R} ${top+R*1.25}`;const n=7;for(let i=0;i<n;i++){const a0=Math.PI+i/n*Math.PI,a1=Math.PI+(i+1)/n*Math.PI,am=(a0+a1)/2;
      const x1=cx+Math.cos(a1)*R,y1=top+R+Math.sin(a1)*R,qx=cx+Math.cos(am)*R*1.12,qy=top+R+Math.sin(am)*R*1.12;d+=`${i?'':`L${pF(cx-R)} ${pF(top+R)}`}Q${pF(qx)} ${pF(qy)} ${pF(x1)} ${pF(y1)}`}
    return d+`L${cx+R} ${top+R*1.25}`};
  const R=wide?140:118,top=40,base=300,ext=wide?14:50;
  const arch=foil(200,top,R),inner=foil(200,top+12,R-12);
  return `<svg class="pts-pel" viewBox="0 0 400 ${base+70}" aria-hidden="true">
    <g class="ln">
      <path d="${arch}"/><path class="th" d="${inner}"/>
      <path d="M${200-R} ${pF(top+R*1.25)}V${base}M${200+R} ${pF(top+R*1.25)}V${base}M${200-R+12} ${pF(top+R*1.25)}V${base}M${200+R-12} ${pF(top+R*1.25)}V${base}"/>
      ${[0,1,2,3,4].map(i=>`<path class="th" d="M${200-R} ${pF(top+R*1.25+18+i*((base-top-R*1.25-18)/5))}h12M${200+R-12} ${pF(top+R*1.25+18+i*((base-top-R*1.25-18)/5))}h12"/>`).join('')}
      <path d="M${200-R-14} ${pF(top+R*1.25)}h${R*2+28}M${200-R-8} ${pF(top+R*1.25-6)}h${R*2+16}"/>
      <path d="M${200-R-ext*.4} ${base}h${R*2+ext*.8}v10h-${R*2+ext*.8}zM${200-R-ext*.7} ${base+10}h${R*2+ext*1.4}v12h-${R*2+ext*1.4}zM${200-R-ext} ${base+22}h${R*2+ext*2}v14h-${R*2+ext*2}z"/>
      ${Array.from({length:9},(_,i)=>`<path class="th" d="M${pF(200-R-ext+(i+.5)*(R*2+ext*2)/9)} ${base+26}l4 3-4 3-4-3z"/>`).join('')}
      <path d="M200 ${top-14}l6 8-6 8-6-8zM200 ${top-26}v-10"/><circle cx="200" cy="${top-40}" r="3"/>
      ${pManggar(200-R-26,base-4,-1)}${pManggar(200+R+26,base-4,1)}
    </g></svg>`};

const pWhen=o=>o.date?esc(fmtDate(o.date,o.lang)):'';
const pNames=(n1,n2,tag,cls='')=>`<${tag} class="pts-names${cls}" style="--pl:${Math.max(6,String(n1).length,String(n2).length)}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`;
const pV=c=>`--pmel:${pPelmet(c)};--pdl:${pDrape(c,'l')};--pdr:${pDrape(c,'r')};--psat:${c.sat};--phi:${c.hi};--plo:${c.lo};--pfo:${c.fo};--pfd:${c.fd};--pst:${c.stage};--plite:${c.lite};--pnm:${c.nm};--plab:${c.lab};--pveil:${c.sheer?.84:1}`;

FAMILY({key:'pentas',name:'Tirai Pentas',meaning:'Stage curtain reveal',
  blurb:'Velvet stage curtains part on a pelamin drawn in gold, with the names in the light.',
  fonts:{d:"'Cinzel', serif",s:"'Pinyon Script', cursive",b:"'Cormorant Garamond', serif"},ms:1350,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=pLay(th),tm=typeof timeRange==='function'?timeRange(o.start,o.end,o.lang):'';
    return `<section class="page pg-pentas pts-${lay}" style="${pV(th.c)}">
      <div class="pts-stage"><div class="pts-light"></div><div class="pts-apron"></div>
        <div class="pts-col"><i class="pts-sp"></i>
          <div class="pts-pelw">${pPelamin(lay)}<div class="pts-arch reveal"><span class="pts-ini">${esc(K.initials(o).join(''))}</span></div></div>
          <div class="pts-txt"><p class="pts-ev reveal">${ev(o,L)}</p><div class="reveal d1">${pNames(n1,n2,'h1')}</div></div>
          <div class="pts-sub"><p class="pts-date reveal d2">${pWhen(o)}</p>${o.venue?`<p class="pts-ven reveal d2">${esc(o.venue)}</p>`:''}</div></div>
        <div class="pts-drape l"></div><div class="pts-drape r"></div><div class="pts-pelmet"></div></div>
      <div class="pts-more">${o.bismillah?'<p class="pts-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}${o.hijri?`<p class="pts-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="pts-tm">${tm}</p>`:''}
        <a class="pts-btn" data-go="when" href="#">${en?'Date & venue':'Tarikh & tempat'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=pLay(th);
    return `<div class="cover cv-pentas pts-${lay}" style="${pV(th.c)}">
      <div class="pts-half l"><i></i></div><div class="pts-half r"><i></i></div><div class="pts-pelmet"></div>
      <div class="pts-cart"><span class="pts-cord l"></span><span class="pts-cord r"></span><div class="pts-cin">
        <p class="pts-ev">${ev(o,L)}</p>${pNames(n1,n2,'p')}<p class="pts-date">${pWhen(o)}</p></div></div>
      <div class="pts-foot">${guest?`<p class="pts-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="pts-open" ${attr}>${en?'Raise the curtain':'Buka Tirai'}</${tag}></div>
      <div class="pts-floor"></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+pV(th.c);const sc=$('.scroller',el),pg=$('.pg-pentas',el);
    // the couple's photo stands on the pelamin, inside the arch, in place of the initials
    const ph=$('.couple-ph.front',el),arch=pg&&$('.pts-arch',pg);if(ph&&arch){arch.textContent='';arch.append(ph);arch.classList.add('has')}
    const fit=()=>{if(sc&&pg&&sc.clientHeight>300)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // sat/hi/lo = the curtain's colour, its sheen and its fold shadow; sheer = a see-through curtain; stage = the backdrop behind it;
  // lite = the spotlight; fo/fd = light and dark of the gold; nm = names on the stage; lab = the quieter words on the stage
  themes:[
    {k:'baldu',n:'Baldu Merah',desc:'Red velvet curtain on a dark stage',c:{show:1,lay:'tengah',ground:'#3b0a12',sheet:'#fbf5ec',ink:'#36191b',accent:'#7d1626',gold:'#c9a35c',pagefg:'#f7e9d8',
      sat:'#7a1020',hi:'#b23a48',lo:'#2c040b',stage:'#1d0a0d',lite:'#f6dcb0',fo:'#f4e0ac',fd:'#80602c',nm:'#fbeedb',lab:'#e5c79c'}},
    {k:'marun',n:'Marun Emas',desc:'Maroon velvet, wide dais, names above',c:{show:1,lay:'sisi',ground:'#330a16',sheet:'#fbf4ea',ink:'#381b20',accent:'#6a1428',gold:'#d2b06e',pagefg:'#f5e6d2',
      sat:'#5c0f22',hi:'#94364a',lo:'#22040c',stage:'#170609',lite:'#f2d7aa',fo:'#f7e6b8',fd:'#86683a',nm:'#f9ead2',lab:'#dfc08e'}},
    {k:'zamrud',n:'Zamrud',desc:'Emerald velvet curtain with gold',c:{show:1,lay:'tengah',ground:'#06261d',sheet:'#f8f6ee',ink:'#16261f',accent:'#0f4a37',gold:'#cfae68',pagefg:'#eef0e2',
      sat:'#0c4a36',hi:'#2f7a5d',lo:'#021a12',stage:'#04140e',lite:'#efe3bd',fo:'#f2e2b0',fd:'#7d6533',nm:'#f6f0dc',lab:'#d8c99a'}},
    {k:'nila',n:'Nila',desc:'Midnight blue velvet, wide dais',c:{show:1,lay:'sisi',ground:'#0d1430',sheet:'#f7f5f0',ink:'#1b1f33',accent:'#1f2d63',gold:'#c8ab72',pagefg:'#eceaf2',
      sat:'#1b2558',hi:'#46558f',lo:'#070b22',stage:'#080b1c',lite:'#e9e2cc',fo:'#f0e2b8',fd:'#7a6438',nm:'#f3efe4',lab:'#d4c7a2'}},
    {k:'gading',n:'Gading Nipis',desc:'Sheer ivory curtain on a cream stage',c:{show:1,lay:'tengah',ground:'#efe6d8',sheet:'#fffcf6',ink:'#3a2c22',accent:'#7a5a2e',gold:'#b8955a',pagefg:'#3f2d1d',sheer:1,
      sat:'#efe3cf',hi:'#fffaf1',lo:'#cdb999',stage:'#f6eee2',lite:'#fffaf0',fo:'#e8d29e',fd:'#8a6a35',nm:'#5a3d1c',lab:'#7d6143'}},
    {k:'jambu',n:'Jambu Nipis',desc:'Sheer blush curtain, wide dais',c:{show:1,lay:'sisi',ground:'#f3e2df',sheet:'#fffaf8',ink:'#3d2226',accent:'#8a3a4a',gold:'#bf9460',pagefg:'#4a2229',sheer:1,
      sat:'#efd2cf',hi:'#fff4f2',lo:'#cfa3a2',stage:'#f9ecea',lite:'#fffaf6',fo:'#ecd3a6',fd:'#8c663a',nm:'#6e2434',lab:'#87515c'}},
    {k:'sage',n:'Sage',desc:'Sage velvet on a soft stage',c:{show:1,lay:'tengah',ground:'#dfe3d6',sheet:'#fcfcf7',ink:'#26302a',accent:'#3f5a48',gold:'#ad8f56',pagefg:'#26332b',sheer:1,
      sat:'#9fb29c',hi:'#d3dfcd',lo:'#5c735f',stage:'#eef1e8',lite:'#fbfbf3',fo:'#e2cd9c',fd:'#7b6232',nm:'#2f4a3a',lab:'#5d6e60'}},
    {k:'ungu',n:'Ungu Diraja',desc:'Royal purple velvet',c:{lay:'sisi',ground:'#21102e',sheet:'#faf6f9',ink:'#2c1f33',accent:'#4d2464',gold:'#cdaa6c',pagefg:'#f0e8f2',
      sat:'#45205c',hi:'#7a4c92',lo:'#160723',stage:'#100717',lite:'#efe0c8',fo:'#f2dfb2',fd:'#7c6236',nm:'#f6ecf3',lab:'#d6c2a0'}},
  ]});
