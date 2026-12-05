/* kelip: kelip-kelip, the fireflies of the Selangor river mangroves. A night card printed in inks on dark paper: berembang
   trees with drooping crowns and spiky breathing roots lean over a still river, their reflections broken by fine ripple
   lines, and the fireflies gather in the crowns and on the water. The names are set in fine gold in the open sky above.
   Cover: tap "Buka Jemputan"; the fireflies drift up and the river scene lifts away like a scrim.
   Page: the sky with the names and details, the river along the foot. Skin: night cards with a gold hairline, a row of
   breathing roots along the foot and a three-firefly divider under each heading. */
needFont('Italianno');
let klN=0;
const klF=v=>(+v).toFixed(1);
// a berembang tree: a leaning trunk, a few limbs, a drooping crown of small leaf clumps, hanging strands
const klTree=(x,base,h,w,lean,seed)=>{const r=rng(seed),top=base-h,tx=x+lean;let s='';
  s+=`<path d="M${klF(x-4)} ${base}C${klF(x-2)} ${klF(base-h*.3)} ${klF(tx-3)} ${klF(base-h*.55)} ${klF(tx-1)} ${klF(top+h*.25)}L${klF(tx+2)} ${klF(top+h*.25)}C${klF(tx+1)} ${klF(base-h*.5)} ${klF(x+3)} ${klF(base-h*.3)} ${klF(x+5)} ${base}Z"/>`;
  for(let i=0;i<5;i++){const by=base-h*(.45+i*.08),ex=tx+(r()-.5)*w*.9,ey=top+h*(.12+r()*.15);
    s+=`<path d="M${klF(tx+(x-tx)*(1-(base-by)/h))} ${klF(by)}Q${klF((tx+ex)/2)} ${klF(by-h*.12)} ${klF(ex)} ${klF(ey)}" fill="none" stroke-width="${klF(1.6-i*.2)}" style="stroke:var(--tree)"/>`}
  for(let i=0;i<Math.round(w*2.6);i++){const u=(r()-.5)*2,cx=tx+u*w/2,dome=top+Math.pow(Math.abs(u),1.7)*h*.3,cy=dome+Math.pow(r(),1.4)*h*.26*(1-Math.abs(u)*.45),rx=2.6+r()*4.2;
    s+=`<ellipse cx="${klF(cx)}" cy="${klF(cy)}" rx="${klF(rx)}" ry="${klF(rx*.55)}" transform="rotate(${klF((r()-.5)*70)} ${klF(cx)} ${klF(cy)})"/>`}
  for(let i=0;i<16;i++){const u=(r()-.5)*1.8,sx=tx+u*w/2,sy=top+Math.pow(Math.abs(u),1.7)*h*.32+h*.22,L=8+r()*22;
    s+=`<path d="M${klF(sx)} ${klF(sy)}q${klF((r()-.5)*4)} ${klF(L/2)} ${klF((r()-.5)*3)} ${klF(L)}" fill="none" stroke-width=".7" style="stroke:var(--tree)"/>`;
    for(let k=0;k<4;k++)s+=`<ellipse cx="${klF(sx+(r()-.5)*4)}" cy="${klF(sy+L*k/4+3)}" rx="1.6" ry="1"/>`}
  return s};
// breathing roots: thin spikes standing out of the mud along the bank
const klRoots=(x0,x1,y,seed,dens=1)=>{const r=rng(seed);let s='';for(let x=x0;x<x1;x+=2.2/dens+r()*3){const h=3+r()*9;s+=`<path d="M${klF(x-.9)} ${y}L${klF(x+(r()-.5)*1.5)} ${klF(y-h)}L${klF(x+.9)} ${y}Z"/>`}return s};
// the scene: far bank, trees each side, mud, then the river with the reflection of it all
const klScene=(W=390,H=760,wy=520)=>{const id='klp'+(++klN),klR=rng(90);
  const land=`<g style="fill:var(--far)"><path d="M0 ${wy}V${wy-34}C40 ${wy-44} 70 ${wy-30} 110 ${wy-38}S180 ${wy-30} 220 ${wy-36}S300 ${wy-46} 340 ${wy-34}S380 ${wy-40} ${W} ${wy-36}V${wy}Z"/>${klTree(150,wy-20,60,70,4,31)}${klTree(262,wy-22,52,60,-3,37)}</g>
    <g style="fill:var(--tree)">${klTree(56,wy+6,215,190,16,3)}${klTree(-10,wy+8,175,120,10,17)}${klTree(346,wy+6,200,170,-18,5)}${klTree(404,wy+4,160,110,-8,11)}
    <path d="M0 ${wy+8}C40 ${wy-6} 100 ${wy-4} 150 ${wy+6}L150 ${wy+12}H0Z M${W} ${wy+8}C${W-40} ${wy-8} ${W-100} ${wy-4} ${W-140} ${wy+6}L${W-140} ${wy+12}H${W}Z"/>
    ${klRoots(0,150,wy+6,2)}${klRoots(W-140,W,wy+6,6)}</g>`;
  return `<svg class="klp-scene" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
    <clipPath id="${id}c"><rect x="0" y="${wy+8}" width="${W}" height="${H-wy}"/></clipPath>
    <filter id="${id}f" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation=".3 1.6"/></filter></defs>
    <rect x="0" y="${wy+6}" width="${W}" height="${H-wy}" style="fill:var(--water)"/>
    <g clip-path="url(#${id}c)"><g transform="translate(0 ${2*wy+16}) scale(1 -1)" opacity=".5" filter="url(#${id}f)">${land}</g>
      <g style="stroke:var(--mist)" stroke-width=".6" opacity=".55">${Array.from({length:34},(_,i)=>{const r=klR,y=wy+14+i*i*.22+i*2+r()*3,x=r()*W*.8-20;return `<path d="M${klF(x)} ${klF(y)}h${klF(24+r()*120)}"/>`}).join('')}</g></g>
    ${land}</svg>`};
// fireflies: in the crowns, a few over the water, their reflections faint below the bank line
const klFlies=(W=390,H=760,wy=520,n=110)=>{const r=rng(77);let s='',q='';
  const crowns=[[72,wy-185,170,120],[330,wy-180,150,120],[10,wy-150,90,100],[160,wy-70,60,40],[262,wy-66,50,36]];
  for(let i=0;i<n;i++){const c=crowns[i%crowns.length],x=c[0]+(r()-.5)*c[2],y=c[1]+r()*c[3],R=.8+r()*1.2;
    s+=`<circle cx="${klF(x)}" cy="${klF(y)}" r="${klF(R)}" opacity="${klF(.55+r()*.45)}"/>`;
    if(y>wy-120&&r()<.6)q+=`<ellipse cx="${klF(x+(r()-.5)*3)}" cy="${klF(2*wy+16-y)}" rx="${klF(R*1.4)}" ry="${klF(R*.6)}" opacity=".45"/>`}
  for(let i=0;i<14;i++){const x=40+r()*310,y=wy-30-r()*240;s+=`<circle cx="${klF(x)}" cy="${klF(y)}" r="${klF(.7+r()*.8)}" opacity=".7"/>`}
  return `<svg class="klp-flies" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g style="fill:var(--fly)">${s}${q}</g></svg>`};
// a few faint stars and a thin crescent in the sky
const klSky=()=>{const r=rng(5);let s='';for(let i=0;i<46;i++)s+=`<circle cx="${klF(r()*390)}" cy="${klF(r()*330)}" r="${klF(.35+r()*.6)}" opacity="${klF(.25+r()*.5)}"/>`;
  return `<svg class="klp-stars" viewBox="0 0 390 760" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><g style="fill:var(--mist)">${s}</g>
    <path d="M334 40a17 17 0 1 0 14 27 14 14 0 1 1-14-27z" style="fill:var(--gold)" opacity=".85"/></svg>`};
const KL_ROOTS=K.uri(`<svg ${NS} viewBox="0 0 120 14" preserveAspectRatio="none">${klRoots(0,120,14,9,.8)}<rect y="13" width="120" height="1"/></svg>`);
const KL_DOTS=K.uri(`<svg ${NS} viewBox="0 0 60 12"><circle cx="18" cy="7" r="1.6"/><circle cx="30" cy="5" r="2.2"/><circle cx="42" cy="7.5" r="1.4"/></svg>`);
const klVars=c=>`--tree:${c.tree};--far:${c.far};--water:${c.water};--mist:${c.mist};--fly:${c.fly||'#eaf59a'};--klroots:${KL_ROOTS};--kldots:${KL_DOTS}`;
FAMILY({key:'kelip',name:'Kelip-kelip',meaning:'Mangrove fireflies',
  blurb:'A night card of a mangrove river: inked berembang trees, their reflections in still water and fireflies gathered in the crowns, the names in fine gold. The fireflies drift up and the scene lifts away to open.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Italianno', cursive",b:"'Cormorant Garamond', serif"},ms:1500,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-kelip" style="${klVars(th.c)}"><i class="klp-sky"></i>${klSky()}<div class="klp-river">${klScene(390,420,170)}${klFlies(390,420,170,60)}</div><i class="klp-frame"></i>
      <div class="klp-top">
        <p class="klp-k kicker reveal">${ev(o,L)}</p>
        <h1 class="klp-names reveal d1">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <i class="klp-dots reveal d1"></i>
        <p class="klp-date reveal d2">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="klp-hj reveal d2">${esc(o.hijri)}</p>`:''}
        <p class="klp-ven reveal d2">${[t,o.venue].filter(Boolean).map(esc).join(' · ')}</p>
        <a class="klp-pill reveal d3" href="#" data-go="${o.x_rsvp?'rsvp':'when'}">${o.x_rsvp?(en?'Kindly reply':'Sahkan Kehadiran'):(en?'Event details':'Maklumat Majlis')}</a>
      </div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-kelip" style="${klVars(th.c)}"><div class="klp-scrim"><i class="klp-sky"></i>${klSky()}${klScene()}<i class="klp-frame"></i>
      <div class="klp-foot">${guest?`<p class="klp-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="klp-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>
      <div class="klp-fly">${klFlies()}</div>
      <div class="klp-txt"><p class="klp-k">${ev(o,L)}</p><p class="klp-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p><p class="klp-d">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+klVars(th.c);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'hijau',n:'Hijau Malam',desc:'Night-green river, gold names, yellow-green fireflies',c:{ground:'#0d1a16',sheet:'#13241e',ink:'#ece6cf',accent:'#e0c47c',gold:'#d4b46a',pagefg:'#ece6cf',tree:'#050b09',far:'#1b2f28',water:'#0a1512',mist:'#a9bfae'}},
    {k:'nila',n:'Nila',desc:'Indigo night, silver-gold names',c:{ground:'#10142e',sheet:'#171c3c',ink:'#e9e6f2',accent:'#dcc488',gold:'#d2b878',pagefg:'#e9e6f2',tree:'#06081a',far:'#222a4e',water:'#0b0f24',mist:'#aab2d6'}},
    {k:'dakwat',n:'Dakwat',desc:'Ink-black river under a warm crescent',c:{ground:'#0e0e10',sheet:'#18181b',ink:'#ede8dc',accent:'#e2c27a',gold:'#d6b46a',pagefg:'#ede8dc',tree:'#000',far:'#26252a',water:'#09090b',mist:'#a8a49a',fly:'#f3e79a'}},
    {k:'ungu',n:'Ungu Malam',desc:'Plum night with pale gold fireflies',c:{ground:'#1f1225',sheet:'#2a1a31',ink:'#f1e6ee',accent:'#e5c88e',gold:'#d8b878',pagefg:'#f1e6ee',tree:'#0c0510',far:'#3a2442',water:'#170c1b',mist:'#c7adc8',fly:'#f6eaa0'}},
    {k:'teal',n:'Teal Dalam',desc:'Deep teal water, gold names',c:{ground:'#0b1f22',sheet:'#11292d',ink:'#e6eee8',accent:'#e0c47c',gold:'#d4b46a',pagefg:'#e6eee8',tree:'#031011',far:'#173a3d',water:'#08181a',mist:'#9fc3c0'}},
    {k:'arang',n:'Arang',desc:'Charcoal night, soft gold',c:{ground:'#1a1a1a',sheet:'#232323',ink:'#eeeae2',accent:'#dfc283',gold:'#cdb070',pagefg:'#eeeae2',tree:'#070707',far:'#333230',water:'#121212',mist:'#b4b0a6'}},
    {k:'biru',n:'Biru Malam',desc:'Navy river, warm fireflies',c:{ground:'#0c1730',sheet:'#13203f',ink:'#e8ebf2',accent:'#e4c680',gold:'#d6b670',pagefg:'#e8ebf2',tree:'#040a1a',far:'#1d2c52',water:'#091226',mist:'#a3b3d4',fly:'#f2ec9c'}},
    {k:'zaitun',n:'Zaitun Malam',desc:'Olive night, green-gold fireflies',c:{ground:'#18190e',sheet:'#222415',ink:'#eeebd6',accent:'#e1c97e',gold:'#d2b66c',pagefg:'#eeebd6',tree:'#080904',far:'#2f3220',water:'#11120a',mist:'#bdbf9c',fly:'#e5f58c'}},
  ]});
