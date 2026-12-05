/* rampai: Bunga Rampai. A sheer organza favour pouch, drawn tight at the neck with a satin drawstring bow, holding
   shredded pandan, rose petals and a small printed card that shows through the gauze. It lies on a silk tablecloth
   with a few petals and pandan strips spilled around it; the guest's name is on a little tag beside it.
   Opening: the bow unties and the organza slips down off the card (1.3 s).
   Page: the card out of the pouch, the empty pouch and the loose ribbon around it.
   Skin: cream cards with a strip of organza across the top and a small bow under each heading. */
// one rose petal: a soft heart shape, shaded from the base, with a faint crease
const rmPetal=(x,y,s,r,c,id)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C7-3 15 2 15 11C15 20 7 25 0 21C-7 25-15 20-15 11C-15 2-7-3 0 0Z" fill="url(#${id}${c.ground.slice(1)})"/><path d="M0 3C-.6 9-.4 15 0 20" stroke="${c.petd}" stroke-opacity=".35" stroke-width=".6" fill="none"/><path d="M-9 7C-11 11-11 15-8 18" stroke="#fff" stroke-opacity=".35" stroke-width=".7" fill="none"/></g>`;
// one strip of shredded pandan: a thin curved leaf ribbon with a pale midrib
const rmPandan=(x,y,len,r,bend,w,c)=>{const h=len/2;return `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M${-h} 0Q0 ${bend} ${h} 0L${h} ${w}Q0 ${bend+w} ${-h} ${w}Z" fill="url(#rmPg${c.ground.slice(1)})"/><path d="M${-h} ${w/2}Q0 ${bend+w/2} ${h} ${w/2}" stroke="#fff" stroke-opacity=".3" stroke-width=".45" fill="none"/></g>`};
const rmDefs=c=>`<defs>
  <radialGradient id="rmP1${c.ground.slice(1)}" cx=".5" cy=".95" r="1"><stop offset="0" stop-color="${c.petd}"/><stop offset=".55" stop-color="${c.pet}"/><stop offset="1" stop-color="${c.petl}"/></radialGradient>
  <radialGradient id="rmP2${c.ground.slice(1)}" cx=".5" cy=".9" r="1"><stop offset="0" stop-color="${c.petd}"/><stop offset=".7" stop-color="${c.pet}"/><stop offset="1" stop-color="${c.pet}"/></radialGradient>
  <linearGradient id="rmPg${c.ground.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.pan}"/><stop offset="1" stop-color="${c.pand}"/></linearGradient>
  <filter id="rmSh${c.ground.slice(1)}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1.4" stdDeviation="1.2" flood-color="#2a1a10" flood-opacity=".3"/></filter></defs>`;
// petals and pandan spilled on the cloth, in two groups (around the foot of the pouch)
const rmSpill=(c,seed,n,box)=>{const R=rng(seed);let s='';for(let i=0;i<n;i++){const x=box[0]+R()*box[2],y=box[1]+R()*box[3];
    s+=R()<.62?rmPetal(x,y,.55+R()*.5,R()*360,c,R()<.5?'rmP1':'rmP2'):rmPandan(x,y,30+R()*34,R()*180,(R()-.5)*16,3.2,c)}return s};
// the organza pouch: ruffled heading above a gathered neck, a rounded sack, gathers running down from the neck
const rmPouch=c=>{const R=rng(7),u=c.ground.slice(1);let folds='',ruff='';
  // gathers: soft light and dark pleats fanning down from the drawstring, fading out lower down
  for(let i=0;i<22;i++){const t=i/21,xb=30+t*240+(R()-.5)*10,xn=116+t*68,w=1.4+R()*4.5,lt=R()<.5;
    folds+=`<path d="M${xn.toFixed(1)} 96C${(xn+(xb-xn)*.5).toFixed(1)} 130 ${xb.toFixed(1)} 170 ${(xb+(R()-.5)*8).toFixed(1)} 330" stroke="${lt?'#fff':c.orgd}" stroke-opacity="${lt?.5:.32}" stroke-width="${w.toFixed(1)}" fill="none"/>`}
  for(let i=0;i<17;i++){const t=i/16,x=64+t*172,xn=118+t*64;ruff+=`<path d="M${xn.toFixed(1)} 90Q${(x+(xn-x)*.5).toFixed(1)} 50 ${(x+(R()-.5)*6).toFixed(1)} 18" stroke="${i%2?'#fff':c.orgd}" stroke-opacity="${i%2?.55:.3}" stroke-width="${(1.5+R()*3.5).toFixed(1)}" fill="none"/>`}
  let edge='M60 22';for(let i=0;i<18;i++){const x0=60+i*10,x1=x0+10;edge+=`Q${(x0+5).toFixed(1)} ${i%2?8+R()*4:26+R()*5} ${x1.toFixed(1)} ${(18+R()*6).toFixed(1)}`}
  const body='M114 92C92 102 40 112 30 148C24 196 24 330 28 384C30 402 42 410 62 410L238 410C258 410 270 402 272 384C276 330 276 196 270 148C260 112 208 102 186 92Z';
  return `<svg class="rmp-pouch" ${NS} viewBox="0 0 300 420" preserveAspectRatio="none" aria-hidden="true"><defs>
    <pattern id="rmW${u}" width="2.4" height="2.4" patternUnits="userSpaceOnUse"><path d="M0 .4H2.4M.4 0V2.4" stroke="${c.orgd}" stroke-opacity=".16" stroke-width=".35"/></pattern>
    <linearGradient id="rmSheen${u}" x1="0" y1="0" x2="1" y2=".7"><stop offset=".08" stop-color="#fff" stop-opacity="0"/><stop offset=".22" stop-color="#fff" stop-opacity=".3"/><stop offset=".3" stop-color="#fff" stop-opacity=".02"/><stop offset=".78" stop-color="#fff" stop-opacity=".0"/><stop offset=".9" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="rmBody${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c.orgd}" stop-opacity=".46"/><stop offset=".09" stop-color="${c.org}" stop-opacity=".3"/><stop offset=".22" stop-color="${c.org}" stop-opacity=".1"/><stop offset=".78" stop-color="${c.org}" stop-opacity=".1"/><stop offset=".91" stop-color="${c.org}" stop-opacity=".3"/><stop offset="1" stop-color="${c.orgd}" stop-opacity=".46"/></linearGradient>
    <linearGradient id="rmFm${u}" x1="0" y1="0" x2="0" y2="1"><stop offset=".2" stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity=".25"/><stop offset=".72" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="rmM${u}"><rect width="300" height="420" fill="url(#rmFm${u})"/></mask>
    <filter id="rmBl${u}" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.3"/></filter>
    <clipPath id="rmCb${u}"><path d="${body}"/></clipPath><clipPath id="rmCr${u}"><path d="${edge}L180 96L120 96Z"/></clipPath></defs>
    <g clip-path="url(#rmCr${u})"><path d="${edge}L180 96L120 96Z" fill="${c.org}" fill-opacity=".42"/><rect width="300" height="100" fill="url(#rmW${u})"/><g filter="url(#rmBl${u})">${ruff}</g></g>
    <path d="${edge}" stroke="${c.ribd}" stroke-opacity=".5" stroke-width="3.2" fill="none" transform="translate(0 .8)"/><path d="${edge}" stroke="${c.rib}" stroke-width="2.2" fill="none"/><path d="${edge}" stroke="#fff" stroke-opacity=".45" stroke-width=".6" fill="none" transform="translate(0 -.5)"/>
    <g clip-path="url(#rmCb${u})"><path d="${body}" fill="url(#rmBody${u})"/><path d="${body}" fill="${c.org}" fill-opacity=".1"/><rect width="300" height="420" fill="url(#rmW${u})"/>
      <g mask="url(#rmM${u})" filter="url(#rmBl${u})">${folds}</g><rect width="300" height="420" fill="url(#rmSheen${u})"/>
      <path d="M30 396C60 404 240 404 270 396" stroke="${c.orgd}" stroke-opacity=".35" stroke-width="6" fill="none" filter="url(#rmBl${u})"/></g>
    <path d="${body}" stroke="${c.orgd}" stroke-opacity=".55" stroke-width=".9" fill="none"/>
    <path d="M36 150C30 200 30 330 34 380C36 396 46 402 62 402L238 402C254 402 264 396 266 380C270 330 270 200 264 150" stroke="${c.orgd}" stroke-opacity=".4" stroke-width=".6" stroke-dasharray="2.2 1.8" fill="none"/>
  </svg>`};
// the satin drawstring and bow at the neck
const rmBow=c=>`<svg class="rmp-bow" ${NS} viewBox="0 0 200 120" aria-hidden="true"><defs>
  <linearGradient id="rmRb${c.ground.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.ribl}"/><stop offset=".45" stop-color="${c.rib}"/><stop offset="1" stop-color="${c.ribd}"/></linearGradient>
  <linearGradient id="rmRl${c.ground.slice(1)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.ribd}"/><stop offset=".4" stop-color="${c.ribl}"/><stop offset=".6" stop-color="${c.rib}"/><stop offset="1" stop-color="${c.ribd}"/></linearGradient>
  <filter id="rmBs${c.ground.slice(1)}" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.4" flood-color="#1d120b" flood-opacity=".35"/></filter></defs>
  <g filter="url(#rmBs${c.ground.slice(1)})">
   <path class="rmp-tl" d="M92 52C78 70 62 92 40 114L50 118L56 108L62 116C80 92 94 72 100 56Z" fill="url(#rmRl${c.ground.slice(1)})"/>
   <path class="rmp-tr" d="M108 52C122 70 136 90 152 112L144 117L140 106L132 114C118 92 106 72 100 56Z" fill="url(#rmRl${c.ground.slice(1)})"/>
   <path d="M60 50C72 46 128 46 140 50L140 58C128 54 72 54 60 58Z" fill="url(#rmRb${c.ground.slice(1)})"/>
   <path class="rmp-ll" d="M98 50C82 30 52 20 40 30C30 40 42 62 64 62C78 62 92 56 98 54Z" fill="url(#rmRl${c.ground.slice(1)})"/>
   <path d="M96 51C80 36 58 30 48 36" stroke="#fff" stroke-opacity=".35" stroke-width="1" fill="none"/>
   <path d="M98 53C84 58 66 58 56 52" stroke="${c.ribd}" stroke-opacity=".6" stroke-width=".8" fill="none"/>
   <path class="rmp-lr" d="M102 50C118 30 148 20 160 30C170 40 158 62 136 62C122 62 108 56 102 54Z" fill="url(#rmRl${c.ground.slice(1)})"/>
   <path d="M104 51C120 36 142 30 152 36" stroke="#fff" stroke-opacity=".35" stroke-width="1" fill="none"/>
   <path d="M102 53C116 58 134 58 144 52" stroke="${c.ribd}" stroke-opacity=".6" stroke-width=".8" fill="none"/>
   <rect x="92" y="44" width="16" height="16" rx="5" fill="url(#rmRb${c.ground.slice(1)})"/><path d="M95 47C99 45 103 45 106 47" stroke="#fff" stroke-opacity=".45" stroke-width=".9" fill="none"/>
  </g></svg>`;
// the printed card's hairline frame with tiny sprig corners
const rmFrame=c=>{const corner=`<path d="M6 22V6H22" fill="none" stroke-width=".8"/><path d="M10 26C10 16 16 10 26 10" fill="none" stroke-width=".6"/><circle cx="12" cy="12" r="1.6"/>`;
  const sv=`<svg ${NS} viewBox="0 0 32 32" stroke="${c.gold}" fill="${c.gold}">${corner}</svg>`;
  return `<i class="rmp-rule"></i>${['tl','tr','bl','br'].map(k=>`<i class="rmp-cn ${k}">${sv}</i>`).join('')}`};
const rmNames=o=>{const [n1,n2]=coverNames(o);return `<h1 class="rmp-names"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></h1>`};
const rmV=['org','orgd','rib','ribl','ribd'];
const rmVars=c=>rmV.map(k=>`--${k}:${c[k]}`).join(';');
const rmDay=o=>{if(!o.date)return'';const d=new Date(o.date+'T00:00:00');return isNaN(d)?'':DAYS[o.lang][d.getDay()]};
const rmKnot=`<svg class="rmp-knot" viewBox="0 0 60 16" aria-hidden="true"><path d="M2 8H22M38 8H58" stroke-width=".7"/><path d="M30 8C24 2 19 3 19 8C19 13 24 14 30 8C36 2 41 3 41 8C41 13 36 14 30 8Z" stroke-width=".8"/><circle cx="30" cy="8" r="1.6" stroke="none"/></svg>`;

FAMILY({key:'rampai',name:'Bunga Rampai',meaning:'Organza favour pouch',
  blurb:'A sheer organza pouch of bunga rampai, shredded pandan and rose petals around a small printed card, tied with a satin bow. The bow unties and the organza slips down to give the card.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Pinyon Script', cursive",b:"'Cormorant Garamond', serif"},ms:1400,
  page(o,th,L){const c=th.c,en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-rampai" style="${rmVars(c)}">
      <svg class="rmp-scatter" ${NS} viewBox="0 0 390 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${rmDefs(c)}<g filter="url(#rmSh${c.ground.slice(1)})">${rmSpill(c,31,14,[250,20,130,150])}${rmSpill(c,44,12,[10,600,150,150])}${rmSpill(c,57,6,[300,640,80,100])}</g></svg>
      <div class="rmp-empty">${rmPouch(c)}</div>
      <div class="rmp-loose">${rmBow(c)}</div>
      <div class="rmp-card rmp-pcard reveal">${rmFrame(c)}
        <div class="rmp-body">
          ${o.bismillah?`<p class="rmp-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>`:''}
          <p class="rmp-k kicker">${ev(o,L)}</p>
          ${rmNames(o)}
          ${rmKnot}
          <p class="rmp-date">${esc(fmtDate(o.date,o.lang,false))}</p>${o.hijri?`<p class="rmp-hj">${esc(o.hijri)}</p>`:''}
          <div class="rmp-row">
            <a href="#" data-go="when"><small>${esc(rmDay(o))}</small><b>${esc(fmtShort(o.date))}</b></a>
            <a href="#" data-go="when"><small>${en?'Time':'Masa'}</small><b>${esc(t)}</b></a>
            <a href="#" data-go="loc"><small>${en?'Venue':'Tempat'}</small><b>${esc(o.venue)}</b></a>
          </div>
          ${o.x_rsvp?`<a class="rmp-pill" data-go="rsvp" href="#">${en?'Kindly reply':'Sahkan Kehadiran'}</a>`:`<a class="rmp-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a>`}
        </div></div>
    </section>`},
  cover(o,th,L,guest,tag,attr){const c=th.c,en=o.lang==='en';
    return `<div class="cover cv-rampai" style="${rmVars(c)}">
      <svg class="rmp-scatter" ${NS} viewBox="0 0 390 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${rmDefs(c)}<g filter="url(#rmSh${c.ground.slice(1)})">${rmSpill(c,3,10,[16,560,120,90])}${rmSpill(c,9,9,[270,520,110,90])}${rmSpill(c,13,5,[300,40,70,90])}</g></svg>
      <div class="rmp-bag">
        <div class="rmp-card">${rmFrame(c)}
          <svg class="rmp-inside" ${NS} viewBox="0 0 250 380" preserveAspectRatio="none" aria-hidden="true">${rmDefs(c)}${rmSpill(c,21,11,[-10,335,270,55])}${rmSpill(c,22,3,[-10,120,30,200])}${rmSpill(c,23,3,[228,80,30,240])}</svg>
          <div class="rmp-text"><p class="rmp-k">${ev(o,L)}</p>${rmNames(o)}${rmKnot}<p class="rmp-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div>
        </div>
        ${rmPouch(c)}
        <div class="rmp-tie">${rmBow(c)}</div>
      </div>
      <div class="rmp-foot">
        ${guest?`<div class="rmp-tag"><i class="rmp-eye"></i><small>${L.dear}</small><b>${esc(guest)}</b></div>`:''}
        <${tag} class="rmp-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}>
      </div>
    </div>`},
  skin(el,o,th,L){K.cards(el);rmV.forEach(k=>el.style.setProperty('--'+k,th.c[k]));
    const pg=$('.pg-rampai',el),ph=pg&&$('.couple-ph.front',pg);if(ph)ph.classList.add('rmp-ph');
    $$('.sheet > .sec h2',el).forEach(h=>{if(!h.querySelector('.rmp-knot'))h.insertAdjacentHTML('beforeend',rmKnot)});
    const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const k=a.dataset.go;
      if(k==='loc'){$('[data-dock="loc"]',el)?.click();return}
      const s=$(`[data-s="${k}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'jambu',n:'Jambu',desc:'Blush organza, rose ribbon, pink petals',c:{ground:'#ead7d2',sheet:'#fdf8f4',ink:'#4a3034',accent:'#9a4c5c',gold:'#b89580',pagefg:'#4a3034',org:'#f2d3d6',orgd:'#a5707a',rib:'#c07a89',ribl:'#f1c9d0',ribd:'#7e3c4c',pet:'#e59aa8',petl:'#f9d7dc',petd:'#b4566c',pan:'#7fa266',pand:'#4d6d3c'}},
    {k:'pandan',n:'Pandan',desc:'Pale green organza, pandan ribbon, white petals',c:{ground:'#dfe4d3',sheet:'#fbfbf4',ink:'#2f3a2b',accent:'#4d6b3f',gold:'#a89c72',pagefg:'#2f3a2b',org:'#dbe9cf',orgd:'#6f8a5c',rib:'#6c8f4f',ribl:'#c8deb0',ribd:'#3f5a2e',pet:'#f2e6e0',petl:'#ffffff',petd:'#c8a7a0',pan:'#86ad62',pand:'#4f7438'}},
    {k:'gading',n:'Gading',desc:'Ivory organza, champagne ribbon, blush petals',c:{ground:'#ebe3d3',sheet:'#fffcf6',ink:'#3e352a',accent:'#7a6343',gold:'#b8a072',pagefg:'#3e352a',org:'#f4ead6',orgd:'#9c8a66',rib:'#cbb287',ribl:'#f6ead2',ribd:'#76603e',pet:'#efc3bf',petl:'#fbe4df',petd:'#c08782',pan:'#8aa868',pand:'#55703f'}},
    {k:'ungu',n:'Ungu',desc:'Lilac organza, violet ribbon, mauve petals',c:{ground:'#e1dae6',sheet:'#fcf9fd',ink:'#3a3148',accent:'#6d568a',gold:'#a8979c',pagefg:'#3a3148',org:'#e6dcef',orgd:'#8a76a0',rib:'#8b72a8',ribl:'#d9cbe8',ribd:'#544070',pet:'#c9a3c6',petl:'#ecdcec',petd:'#8e5f8c',pan:'#86a26a',pand:'#506b3d'}},
    {k:'pic',n:'Pic',desc:'Peach organza, apricot ribbon, coral petals',c:{ground:'#f1dfd1',sheet:'#fffaf4',ink:'#4a3227',accent:'#94502f',gold:'#c39d7a',pagefg:'#4a3227',org:'#f8e0cf',orgd:'#b88468',rib:'#d98c66',ribl:'#f8d4bf',ribd:'#8e4a30',pet:'#f0a58c',petl:'#fbd8c9',petd:'#c8664c',pan:'#86a865',pand:'#526e3c'}},
    {k:'emas',n:'Emas',desc:'Gold organza, gold satin, crimson petals',c:{ground:'#e6dcc4',sheet:'#fffbf0',ink:'#3d3220',accent:'#735620',gold:'#b8954a',pagefg:'#3d3220',org:'#efd9a0',orgd:'#a8862f',rib:'#c69a3c',ribl:'#f6e2a8',ribd:'#7a5c1e',pet:'#c4404d',petl:'#e98a8f',petd:'#86202d',pan:'#7c9c58',pand:'#4a6534'}},
    {k:'merah',n:'Merah',desc:'Crimson tablecloth, white organza, red petals',c:{ground:'#6e1d26',sheet:'#fff8f2',ink:'#45262a',accent:'#8e2433',gold:'#c4a073',pagefg:'#f6e6de',org:'#fbeee8',orgd:'#c49a98',rib:'#b32f3f',ribl:'#ee9aa2',ribd:'#6a1420',pet:'#c63345',petl:'#ec8792',petd:'#7d1626',pan:'#8db06a',pand:'#56763f'}},
    {k:'nila',n:'Nila',desc:'Navy tablecloth, pearl organza, blush petals',c:{ground:'#1f2a44',sheet:'#fbf8f3',ink:'#28304a',accent:'#2f3f6b',gold:'#b39d74',pagefg:'#ece6da',org:'#eef0f6',orgd:'#9aa3bd',rib:'#c8a66a',ribl:'#f3e3bb',ribd:'#76582a',pet:'#eab3ba',petl:'#fae0e3',petd:'#b8707c',pan:'#8db06a',pand:'#56763f'}},
  ]});
