/* fasad: an art deco shophouse front (Kuala Lumpur, 1930s) in limewashed plaster: a stepped parapet with a sunburst
   crest, streamline speed lines, fluted pilasters, two tall louvred windows flanking a moulded name plaque, and a
   five-foot way below with a shop signboard and a floor of encaustic tiles.
   Opening: the louvres tilt open and the whole front lifts away (1.4 s).
   Page: the parapet and sunburst over a plaster panel between fluted pilasters, tiles at its foot.
   Skin: plaster panels with a stepped top, deco caps headings over three speed lines. */
const fF=n=>n.toFixed(1);
// a louvred window: deco stepped head, a sunburst fanlight, two shutter leaves of slats
const fsdWin=(x,y,w,h,c)=>{const fh=46,cx=x+w/2;let rays='';for(let i=1;i<8;i++){const a=Math.PI+i/8*Math.PI;rays+=`M${fF(cx)} ${y+fh}L${fF(cx+Math.cos(a)*w*.46)} ${fF(y+fh+Math.sin(a)*w*.46)}`}
  let sl='';const sy=y+fh+8,sh=h-fh-12,lw=(w-10)/2;for(let k=0;k<2;k++){const lx=x+5+k*lw;let s='';for(let j=0;j*7<sh-4;j++){const yy=sy+4+j*7;s+=`<rect x="${fF(lx+3)}" y="${yy}" width="${fF(lw-6)}" height="5.2" fill="url(#fsdSl${c.u})"/><path d="M${fF(lx+3)} ${yy+5.4}H${fF(lx+lw-3)}" stroke="#000" stroke-opacity=".25" stroke-width=".8"/>`}
    sl+=`<rect x="${fF(lx)}" y="${sy}" width="${fF(lw)}" height="${sh}" fill="none" stroke="${c.shutd}" stroke-width="2"/><g class="fsd-slats">${s}</g>`}
  return `<path d="M${x-6} ${y+h+6}V${y+10}H${x+4}V${y}H${x+w-4}V${y+10}H${x+w+6}V${y+h+6}Z" fill="${c.trim}" stroke="${c.walld}" stroke-width=".8"/>
    <rect x="${x}" y="${y+12}" width="${w}" height="${h-12}" fill="#1c1712"/>
    <path d="M${x+2} ${y+fh}A${w/2-2} ${w/2-2} 0 0 1 ${x+w-2} ${y+fh}Z" fill="url(#fsdGl${c.u})"/><path d="${rays}" stroke="${c.trim}" stroke-width="1.4"/><path d="M${x+2} ${y+fh}A${w/2-2} ${w/2-2} 0 0 1 ${x+w-2} ${y+fh}" fill="none" stroke="${c.trim}" stroke-width="2"/>
    <path d="M${x} ${y+fh+3}H${x+w}" stroke="${c.trim}" stroke-width="3"/>
    <g class="fsd-shut">${sl}</g>
    <path d="M${x-8} ${y+h+6}H${x+w+8}V${y+h+12}H${x-8}Z" fill="${c.trim}" stroke="${c.walld}" stroke-width=".8"/>`};
const fsdFront=c=>{const u=c.u;
  const body='M12 760V156H38V124H76V98H126V74H160V44H230V74H264V98H314V124H352V156H378V760Z';
  let sun='';for(let i=0;i<=16;i++){const a=Math.PI+i/16*Math.PI;sun+=`M195 74L${fF(195+Math.cos(a)*44)} ${fF(74+Math.sin(a)*44)}`}
  let flutes='';[[38,76,124],[314,352,124],[76,126,98],[264,314,98]].forEach(([a,b,y])=>{for(let x=a+6;x<b-3;x+=6)flutes+=`M${x} ${y+6}V156`});
  let pil='';[[12,38],[352,378]].forEach(([a,b])=>{pil+=`<rect x="${a}" y="156" width="${b-a}" height="434" fill="url(#fsdPl${u})"/>`;for(let x=a+6;x<b-3;x+=6.5)pil+=`<path d="M${fF(x)} 196V560" stroke="${c.walld}" stroke-width="1.6" stroke-opacity=".5"/><path d="M${fF(x+1.2)} 196V560" stroke="#fff" stroke-opacity=".35" stroke-width=".7"/>`;
    pil+=`<path d="M${a-4} 186H${b+4}V194H${a-4}Z M${a-2} 178H${b+2}V186H${a-2}Z" fill="${c.trim}" stroke="${c.walld}" stroke-width=".6"/>`});
  let tiles='';for(let i=0;i<14;i++)for(let j=0;j<2;j++){const x=i*28,y=724+j*28;tiles+=`<rect x="${x}" y="${y}" width="28" height="28" fill="${(i+j)%2?c.tile1:c.tile2}"/><path d="M${x+14} ${y+3}L${x+25} ${y+14}L${x+14} ${y+25}L${x+3} ${y+14}Z" fill="${(i+j)%2?c.tile2:c.tile1}" fill-opacity=".85"/><circle cx="${x+14}" cy="${y+14}" r="3.2" fill="${c.trim}"/>`}
  return `<svg class="fsd-svg" ${NS} viewBox="0 0 390 760" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>
    <linearGradient id="fsdW${u}" x1="0" y1="0" x2="1" y2=".2"><stop offset="0" stop-color="${c.walll}"/><stop offset=".55" stop-color="${c.wall}"/><stop offset="1" stop-color="${c.walld}"/></linearGradient>
    <linearGradient id="fsdPl${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c.walld}"/><stop offset=".4" stop-color="${c.walll}"/><stop offset="1" stop-color="${c.wall}"/></linearGradient>
    <linearGradient id="fsdSl${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.shutl}"/><stop offset=".7" stop-color="${c.shut}"/><stop offset="1" stop-color="${c.shutd}"/></linearGradient>
    <radialGradient id="fsdGl${u}" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#fff4d6"/><stop offset=".6" stop-color="${c.glass}"/><stop offset="1" stop-color="${c.walld}"/></radialGradient>
    <linearGradient id="fsdIn${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0a08"/><stop offset="1" stop-color="#3a2e24"/></linearGradient>
    <pattern id="fsdTx${u}" width="300" height="300" patternUnits="userSpaceOnUse"><image href="assets/paper.jpg" width="300" height="300"/></pattern>
    <pattern id="fsdCr${u}" width="260" height="260" patternUnits="userSpaceOnUse"><image href="assets/crackle.png" width="260" height="260"/></pattern>
    <clipPath id="fsdC${u}"><path d="${body}"/></clipPath>
    <filter id="fsdDs${u}" x="-5%" y="-5%" width="110%" height="110%"><feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#000" flood-opacity=".25"/></filter></defs>
    <path d="${body}" fill="url(#fsdW${u})"/>
    <g clip-path="url(#fsdC${u})"><path d="${body}" fill="url(#fsdW${u})"/><rect width="390" height="760" fill="url(#fsdTx${u})" style="mix-blend-mode:multiply" opacity=".55"/><rect width="390" height="760" fill="url(#fsdCr${u})" style="mix-blend-mode:multiply" opacity=".045"/></g>
    <path d="${body}" fill="none" stroke="${c.walld}" stroke-width="1.2"/>
    <!-- parapet: crest, flutes, speed lines -->
    <path d="M151 74A44 44 0 0 1 239 74Z" fill="${c.trim}"/><path d="${sun}" stroke="${c.walld}" stroke-width="1.1"/><path d="M161 74A34 34 0 0 1 229 74" fill="none" stroke="${c.walld}" stroke-width=".8"/><circle cx="195" cy="74" r="9" fill="${c.accent2}"/><circle cx="195" cy="74" r="9" fill="none" stroke="${c.walld}" stroke-width=".8"/>
    <path d="M160 44H230M160 48H230" stroke="${c.trim}" stroke-width="2"/>
    <path d="${flutes}" stroke="${c.walld}" stroke-width="1.3" stroke-opacity=".55"/>
    <path d="M38 124H76V98H126V74H160V44M230 44V74H264V98H314V124H352" fill="none" stroke="${c.trim}" stroke-width="3" stroke-linejoin="miter"/>
    <g filter="url(#fsdDs${u})"><path d="M8 156H382V170H8Z" fill="${c.trim}"/></g>
    <path d="M16 176H374M16 181H374M16 186H374" stroke="${c.accent2}" stroke-width="1.6"/>
    ${pil}
    <!-- upper floor windows -->
    <g filter="url(#fsdDs${u})">${fsdWin(46,206,52,350,c)}${fsdWin(292,206,52,350,c)}</g>
    <!-- the cornice over the five-foot way -->
    <g filter="url(#fsdDs${u})"><path d="M6 586H384V600H6Z" fill="${c.trim}"/></g><path d="M6 604H384" stroke="${c.accent2}" stroke-width="2"/>
    <!-- the five-foot way: dark openings between square piers, tiles underfoot -->
    <rect x="12" y="606" width="366" height="118" fill="url(#fsdIn${u})"/>
    <path d="M12 606H40V724H12ZM350 606H378V724H350Z" fill="url(#fsdPl${u})"/><path d="M122 606H140V724H122ZM250 606H268V724H250Z" fill="url(#fsdPl${u})"/>
    <path d="M40 606V618H52V606M122 606V618H110V606M140 606V618H152V606M250 606V618H238V606M268 606V618H280V606M350 606V618H338V606" fill="${c.trim}" stroke="${c.trim}" stroke-width="2"/>
    ${tiles}<rect x="0" y="724" width="390" height="5" fill="#000" fill-opacity=".25"/>
  </svg>`};
const fsdNames=o=>{const [n1,n2]=coverNames(o);return `<h1 class="fsd-names"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></h1>`};
const fsdLines=`<i class="fsd-lines" aria-hidden="true"><b></b><b></b><b></b></i>`;
const fsdV=['wall','walll','walld','trim','accent2','tile1','tile2'];
const fsdVars=c=>fsdV.map(k=>`--${k}:${c[k]}`).join(';');
const fsdDay=o=>{if(!o.date)return'';const d=new Date(o.date+'T00:00:00');return isNaN(d)?'':DAYS[o.lang][d.getDay()]};
const fsdCrest=c=>{let r='';for(let i=0;i<=16;i++){const a=Math.PI+i/16*Math.PI;r+=`M60 50L${fF(60+Math.cos(a)*44)} ${fF(50+Math.sin(a)*44)}`}
  return `<svg class="fsd-crest" viewBox="0 0 120 56" aria-hidden="true"><path d="M16 50A44 44 0 0 1 104 50Z" fill="${c.trim}"/><path d="${r}" stroke="${c.walld}" stroke-width="1.1"/><circle cx="60" cy="50" r="9" fill="${c.accent2}"/><path d="M0 52H120M0 55H120" stroke="${c.trim}" stroke-width="1.6"/></svg>`};

FAMILY({key:'fasad',name:'Fasad',meaning:'Art deco shophouse',
  blurb:'A 1930s art deco shophouse front in limewashed plaster: stepped parapet and sunburst, fluted pilasters, louvred windows either side of a name plaque, a signboard over the five-foot way. The louvres tilt open and the front lifts away.',
  fonts:{d:"'Jost', sans-serif",s:"'Poiret One', sans-serif",b:"'Jost', sans-serif"},ms:1500,
  page(o,th,L){const c={...th.c,u:th.c.ground.slice(1)+'p'},en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-fasad" style="${fsdVars(c)}">
      <div class="fsd-top">${fsdCrest(c)}</div>
      <div class="fsd-panel reveal">
        ${o.bismillah?`<p class="fsd-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>`:''}
        <p class="fsd-k kicker">${ev(o,L)}</p>
        ${fsdNames(o)}
        ${fsdLines}
        <p class="fsd-date">${esc(fmtDate(o.date,o.lang,false))}</p>${o.hijri?`<p class="fsd-hj">${esc(o.hijri)}</p>`:''}
        <div class="fsd-row">
          <a href="#" data-go="when"><small>${esc(fsdDay(o))}</small><b>${esc(fmtShort(o.date))}</b></a>
          <a href="#" data-go="when"><small>${en?'Time':'Masa'}</small><b>${esc(t)}</b></a>
          <a href="#" data-go="loc"><small>${en?'Venue':'Tempat'}</small><b>${esc(o.venue)}</b></a>
        </div>
        ${o.x_rsvp?`<a class="fsd-pill" data-go="rsvp" href="#">${en?'Kindly reply':'Sahkan Kehadiran'}</a>`:`<a class="fsd-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a>`}
      </div>
      <i class="fsd-floor"></i>
    </section>`},
  cover(o,th,L,guest,tag,attr){const c={...th.c,u:th.c.ground.slice(1)},en=o.lang==='en';
    return `<div class="cover cv-fasad" style="${fsdVars(c)}">
      <div class="fsd-front">${fsdFront(c)}
        <div class="fsd-plaque"><p class="fsd-k">${ev(o,L)}</p>${fsdNames(o)}${fsdLines}<p class="fsd-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div>
        <div class="fsd-sign">${guest?`<small>${L.dear}</small><b>${esc(guest)}</b>`:`<b>${esc(o.venue||'')}</b>`}</div>
        <${tag} class="fsd-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}>
      </div>
    </div>`},
  skin(el,o,th,L){K.cards(el);fsdV.forEach(k=>el.style.setProperty('--'+k,th.c[k]));
    const pg=$('.pg-fasad',el),ph=pg&&$('.couple-ph.front',pg);if(ph)ph.classList.add('fsd-ph');
    $$('.sheet > .sec h2',el).forEach(h=>{if(!h.querySelector('.fsd-lines'))h.insertAdjacentHTML('beforeend',fsdLines)});
    const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const k=a.dataset.go;
      if(k==='loc'){$('[data-dock="loc"]',el)?.click();return}
      const s=$(`[data-s="${k}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'pudina',n:'Pudina',desc:'Mint plaster, cream mouldings',c:{ground:'#e8efe9',sheet:'#fbf8ee',ink:'#253a33',accent:'#2d5a4c',gold:'#8fae9f',pagefg:'#253a33',wall:'#b9d8c9',walll:'#d8ece2',walld:'#6f9a88',trim:'#f4efdf',accent2:'#d98c6a',shut:'#5f9682',shutl:'#86b8a4',shutd:'#3c6656',glass:'#e9c98a',tile1:'#2d5a4c',tile2:'#efe6d0'}},
    {k:'jambu',n:'Jambu',desc:'Pink plaster, white mouldings',c:{ground:'#f3e6e4',sheet:'#fffaf6',ink:'#4a2c30',accent:'#93404f',gold:'#cf9aa1',pagefg:'#4a2c30',wall:'#eab9bd',walll:'#f6d6d7',walld:'#b77a82',trim:'#fdf6f0',accent2:'#5d9b8e',shut:'#6e9e93',shutl:'#94c2b6',shutd:'#456e65',glass:'#f1d08e',tile1:'#93404f',tile2:'#f6ece4'}},
    {k:'mentega',n:'Mentega',desc:'Butter plaster, green shutters',c:{ground:'#f4efdc',sheet:'#fffcf0',ink:'#3d3520',accent:'#6a5520',gold:'#c8b16a',pagefg:'#3d3520',wall:'#f0dc96',walll:'#f8ecbf',walld:'#bea35a',trim:'#fffaf0',accent2:'#3f7a5e',shut:'#4f8a6c',shutl:'#78b092',shutd:'#2f5a44',glass:'#f6d790',tile1:'#3f7a5e',tile2:'#f6eed4'}},
    {k:'langit',n:'Langit',desc:'Sky-blue plaster, white mouldings',c:{ground:'#e6eef4',sheet:'#fbfcfd',ink:'#233448',accent:'#2c4f78',gold:'#94b0c8',pagefg:'#233448',wall:'#b4cfe3',walll:'#d6e6f1',walld:'#7495b0',trim:'#fbf9f2',accent2:'#d9a24a',shut:'#e2ecf2',shutl:'#ffffff',shutd:'#8aa6bc',glass:'#f2d28e',tile1:'#2c4f78',tile2:'#eef0ec'}},
    {k:'pic',n:'Pic',desc:'Peach plaster, teal shutters',c:{ground:'#f6eadf',sheet:'#fffaf3',ink:'#4a3024',accent:'#a0502e',gold:'#d6a27e',pagefg:'#4a3024',wall:'#f1c6a6',walll:'#f9e0cc',walld:'#c08868',trim:'#fff8ef',accent2:'#3d8a88',shut:'#3d8a88',shutl:'#6cb3b0',shutd:'#245a58',glass:'#f6d692',tile1:'#a0502e',tile2:'#f7ebdc'}},
    {k:'sage',n:'Sage',desc:'Sage plaster, terracotta trim',c:{ground:'#e9ebe1',sheet:'#fbfaf3',ink:'#2f3628',accent:'#4d5f3a',gold:'#a9b293',pagefg:'#2f3628',wall:'#c3cdb0',walll:'#dee5cf',walld:'#8a9772',trim:'#f6f1e2',accent2:'#b8603e',shut:'#7b8a62',shutl:'#a3b088',shutd:'#525e40',glass:'#ecca88',tile1:'#b8603e',tile2:'#eee8d6'}},
    {k:'nila',n:'Nila',desc:'Navy plaster, gold mouldings',c:{ground:'#141c30',sheet:'#f3ead6',ink:'#1e2740',accent:'#22305a',gold:'#c8a86a',pagefg:'#eee7d6',wall:'#2a3a60',walll:'#3e5282',walld:'#151e36',trim:'#d9bf84',accent2:'#e8d9b0',shut:'#c9b37e',shutl:'#e9d6a6',shutd:'#8a7445',glass:'#f6d68e',tile1:'#d9bf84',tile2:'#1e2a48'}},
    {k:'hitam',n:'Hitam',desc:'Black lacquer front, gold mouldings',c:{ground:'#0f0f10',sheet:'#1d1c1b',ink:'#efe6d2',accent:'#e4c37e',gold:'#c4a060',pagefg:'#efe6d2',wall:'#2a2826',walll:'#3e3b38',walld:'#121110',trim:'#d4b276',accent2:'#b44a3a',shut:'#c4a46a',shutl:'#e6cf9c',shutd:'#7a6034',glass:'#f6d68e',tile1:'#d4b276',tile2:'#1a1918',dk:1}},
  ]});
