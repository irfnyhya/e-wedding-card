/* bungaemas: Bunga Emas. The royal tribute tree: a tiered tree of beaten-gold leaves and flowers on a central stem,
   standing in a footed pot on a stepped plinth, lit from above on dark velvet inside a fine gilt-ruled frame.
   Opening: the leaves catch the light and the tree parts down the stem into two halves (1.4 s).
   Page: the tree in its spotlight over a gilt-ruled tribute plate holding the names and details.
   Skin: velvet cards with a double gold rule, a small gold blossom over each spaced-caps heading. */
const bgeP=(x,y,a,L,W)=>{const c=Math.cos(a),s=Math.sin(a),px=-s,py=c,f=n=>n.toFixed(1);
  const tx=x+c*L,ty=y+s*L,mx=x+c*L*.5,my=y+s*L*.5;
  return [`M${f(x)} ${f(y)}Q${f(mx+px*W)} ${f(my+py*W)} ${f(tx)} ${f(ty)}Q${f(mx-px*W)} ${f(my-py*W)} ${f(x)} ${f(y)}Z`,`M${f(x)} ${f(y)}L${f(x+c*L*.86)} ${f(y+s*L*.86)}`]};
// a rosette of n round petals
const bgeFl=(x,y,r,n,rot=0)=>{let p='';for(let i=0;i<n;i++){const a=rot+i/n*Math.PI*2,cx=x+Math.cos(a)*r*.58,cy=y+Math.sin(a)*r*.58;
  p+=`<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${(r*.5).toFixed(1)}" ry="${(r*.3).toFixed(1)}" transform="rotate(${(a*180/Math.PI).toFixed(0)} ${cx.toFixed(1)} ${cy.toFixed(1)})"/>`}
  return {p,c:`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r*.3).toFixed(1)}"/>`}};
// the tree as shapes: leaves (back and front), flowers and the stem, then the pot
const bgeShapes=()=>{const R=rng(19);let back='',leaf='',ribs='',fl='',flc='',br='';
  for(let i=0;i<9;i++){const y=56+i*25,s=16+i*11.4;
    for(const d of[-1,1]){const x0=120,x3=120+d*s,y3=y-9-i*.6,c1x=120+d*s*.35,c1y=y+5,c2x=120+d*s*.78,c2y=y-1;
      br+=`<path d="M${x0} ${y}C${c1x.toFixed(1)} ${c1y} ${c2x.toFixed(1)} ${c2y} ${x3.toFixed(1)} ${y3.toFixed(1)}"/>`;
      const pt=t=>{const u=1-t;return[u*u*u*x0+3*u*u*t*c1x+3*u*t*t*c2x+t*t*t*x3,u*u*u*y+3*u*u*t*c1y+3*u*t*t*c2y+t*t*t*y3]};
      [.16,.3,.44,.58,.72,.86].forEach((t,j)=>{const [lx,ly]=pt(t),L=10+i*.9-t*2,up=j%2===0;
        const a=d>0?(up?-1.05:.55):(up?Math.PI+1.05:Math.PI-.55),[pp,rb]=bgeP(lx,ly,a+(R()-.5)*.25,L,L*.36);
        if(j%3===1){back+=`<path d="${pp}"/>`}else{leaf+=`<path d="${pp}"/>`;ribs+=`<path d="${rb}"/>`}});
      // a hanging leaf under the tip and the flower on the tip
      const [hp,hr]=bgeP(x3-d*2,y3+2,d>0?1.25:Math.PI-1.25,9+i*.7,3.6+i*.2);leaf+=`<path d="${hp}"/>`;ribs+=`<path d="${hr}"/>`;const [h2,r2]=bgeP(x3-d*5,y3+3,d>0?1.75:Math.PI-1.75,8+i*.5,3.2);back+=`<path d="${h2}"/>`;
      const F=bgeFl(x3,y3,6.4+i*.45,i%2?6:8,R()*1.5);fl+=F.p;flc+=F.c;
      if(i>1){const [mx,my]=pt(.52),G=bgeFl(mx,my-7,4+i*.22,6,R());fl+=G.p;flc+=G.c}if(i>4){const [mx,my]=pt(.3),G=bgeFl(mx,my+6,3.4+i*.15,5,R());fl+=G.p;flc+=G.c}}}
  // the crown: a large flower and a bud
  const T=bgeFl(120,32,13,10,.2);fl+=T.p;flc+=T.c;
  const bud=`<path d="M120 4C126 12 127 18 120 24C113 18 114 12 120 4Z"/>`;
  const stem=`<path d="M118.2 298L119.1 40H120.9L121.8 298Z"/>`;
  const pot=`<path d="M80 290H160L157 296H83Z"/><path d="M85 296H155C153 312 146 322 132 326H108C94 322 87 312 85 296Z"/><path d="M106 326H134L137 332H103Z"/><path d="M94 332H146V336H94Z"/><path d="M84 336H156V341H84Z"/>`;
  return {back,leaf,ribs,fl,flc,br,bud,stem,pot}};
const BGE=bgeShapes();
const bgeTree=(c,cls)=>{const u=c.ground.slice(1),S=BGE;
  const solid=`<g>${S.back}${S.leaf}${S.fl}${S.flc}${S.bud}${S.pot}</g><g fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round">${S.br}</g>${S.stem}`;
  return `<svg class="bge-svg ${cls||''}" ${NS} viewBox="0 0 240 344" aria-hidden="true"><defs>
    <linearGradient id="bgeG${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.gd}"/><stop offset=".22" stop-color="${c.gl}"/><stop offset=".4" stop-color="${c.gm}"/><stop offset=".58" stop-color="${c.gl}"/><stop offset=".8" stop-color="${c.gm}"/><stop offset="1" stop-color="${c.gd}"/></linearGradient>
    <pattern id="bgeF${u}" patternUnits="userSpaceOnUse" width="240" height="344"><rect width="240" height="344" fill="url(#bgeG${u})"/><image href="assets/foil.jpg" width="200" height="200" opacity=".5" style="mix-blend-mode:overlay"/><image href="assets/foil.jpg" y="200" width="200" height="200" opacity=".5" style="mix-blend-mode:overlay"/><image href="assets/foil.jpg" x="200" width="200" height="200" opacity=".5" style="mix-blend-mode:overlay"/><image href="assets/foil.jpg" x="200" y="200" width="200" height="200" opacity=".5" style="mix-blend-mode:overlay"/></pattern>
    <linearGradient id="bgeSh${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="bgeM${u}" maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="344"><g fill="#fff">${solid}</g></mask>
    <filter id="bgeDs${u}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity=".45"/></filter></defs>
    <g filter="url(#bgeDs${u})">
      <g fill="url(#bgeF${u})" stroke="${c.gd}" stroke-width=".5">
        <g opacity=".78">${S.back}</g>
        <g fill="none" stroke="url(#bgeF${u})" stroke-width="2.2" stroke-linecap="round">${S.br}</g>
        <g fill="none" stroke="${c.gd}" stroke-width=".4" stroke-opacity=".7" transform="translate(0 1.1)">${S.br}</g>
        ${S.stem}${S.leaf}${S.fl}${S.bud}${S.pot}
      </g>
      <g fill="none" stroke="${c.gd}" stroke-width=".45" stroke-opacity=".9">${S.ribs}</g>
      <g fill="${c.gd}">${S.flc}</g><g fill="${c.gl}" transform="translate(-.5 -.6)" opacity=".9">${S.flc.replace(/r="([\d.]+)"/g,(m,r)=>`r="${(r*.4).toFixed(1)}"`)}</g>
      <g fill="none" stroke="${c.gd}" stroke-width=".5" stroke-opacity=".8"><path d="M88 300H152M90 306H150M94 313H146"/><path d="M98 300V306M104 300V306M110 300V306M116 300V306M122 300V306M128 300V306M134 300V306M140 300V306" stroke-width=".35"/></g>
      <g fill="none" stroke="${c.gl}" stroke-width=".4" stroke-opacity=".7"><path d="M86 290.6H158M85 336.6H155"/></g>
    </g>
    <g mask="url(#bgeM${u})"><rect class="bge-sheen" x="-120" y="0" width="90" height="344" fill="url(#bgeSh${u})" style="mix-blend-mode:overlay"/></g>
  </svg>`};
// the fine gilt frame ruled round the cover and the plate
const bgeRose=c=>`<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="${c.gold}">${bgeFl(12,12,9,8).p}</g><circle cx="12" cy="12" r="2.4" fill="${c.ground}"/><circle cx="12" cy="12" r="1.3" fill="${c.gold}"/></svg>`;
const bgeFrame=c=>`<i class="bge-rule"></i>${['tl','tr','bl','br'].map(k=>`<i class="bge-cn ${k}">${bgeRose(c)}</i>`).join('')}`;
const bgeNames=o=>{const [n1,n2]=coverNames(o);return `<h1 class="bge-names"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></h1>`};
const bgeV=['gl','gm','gd'];
const bgeVars=c=>bgeV.map(k=>`--${k}:${c[k]}`).join(';');
const bgeDay=o=>{if(!o.date)return'';const d=new Date(o.date+'T00:00:00');return isNaN(d)?'':DAYS[o.lang][d.getDay()]};
const bgeSprig=c=>`<svg class="bge-sprig" viewBox="0 0 120 16" aria-hidden="true"><path d="M4 8H46M74 8H116" stroke="${c.gold}" stroke-width=".7"/><g fill="${c.gold}"><path d="${bgeP(50,8,Math.PI-.45,10,3.4)[0]}"/><path d="${bgeP(70,8,.45-Math.PI*0,10,3.4)[0]}"/><path d="${bgeP(50,8,Math.PI+.45,10,3.4)[0]}"/><path d="${bgeP(70,8,-.45,10,3.4)[0]}"/>${bgeFl(60,8,6,8).p}</g><circle cx="60" cy="8" r="1.7" fill="${c.ground}"/></svg>`;

FAMILY({key:'bungaemas',name:'Bunga Emas',meaning:'Gold tribute tree',
  blurb:'The royal bunga emas: a tiered tree of beaten-gold leaves and blossoms in a footed pot, spot-lit on dark velvet inside a fine gilt frame. The leaves catch the light and the tree parts in two.',
  fonts:{d:"'Cinzel', serif",s:"'Cinzel', serif",b:"'Cormorant Garamond', serif"},ms:1500,
  page(o,th,L){const c=th.c,en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-bungaemas${c.lt?' bge-lt':''}" style="${bgeVars(c)}">
      <div class="bge-spot"></div>
      <div class="bge-ptree reveal">${bgeTree(c)}</div>
      <div class="bge-plate reveal d1">${bgeFrame(c)}
        ${o.bismillah?`<p class="bge-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>`:''}
        <p class="bge-k kicker">${ev(o,L)}</p>
        ${bgeNames(o)}
        ${bgeSprig(c)}
        <p class="bge-date">${esc(fmtDate(o.date,o.lang,false))}</p>${o.hijri?`<p class="bge-hj">${esc(o.hijri)}</p>`:''}
        <div class="bge-row">
          <a href="#" data-go="when"><small>${esc(bgeDay(o))}</small><b>${esc(fmtShort(o.date))}</b></a>
          <a href="#" data-go="when"><small>${en?'Time':'Masa'}</small><b>${esc(t)}</b></a>
          <a href="#" data-go="loc"><small>${en?'Venue':'Tempat'}</small><b>${esc(o.venue)}</b></a>
        </div>
        ${o.x_rsvp?`<a class="bge-pill" data-go="rsvp" href="#">${en?'Kindly reply':'Sahkan Kehadiran'}</a>`:`<a class="bge-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a>`}
      </div>
    </section>`},
  cover(o,th,L,guest,tag,attr){const c=th.c,en=o.lang==='en';
    return `<div class="cover cv-bungaemas${c.lt?' bge-lt':''}" style="${bgeVars(c)}">
      <div class="bge-spot"></div>
      <div class="bge-frame">${bgeFrame(c)}</div>
      <div class="bge-stage"><div class="bge-half l">${bgeTree(c)}</div><div class="bge-half r">${bgeTree(c)}</div></div>
      <div class="bge-text"><p class="bge-k">${ev(o,L)}</p>${bgeNames(o)}${bgeSprig(c)}<p class="bge-date">${esc(fmtDate(o.date,o.lang,false))}</p></div>
      <div class="bge-foot">${guest?`<p class="bge-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="bge-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>
    </div>`},
  skin(el,o,th,L){K.cards(el);if(th.c.lt)el.classList.add('bge-light');bgeV.forEach(k=>el.style.setProperty('--'+k,th.c[k]));
    const pg=$('.pg-bungaemas',el),ph=pg&&$('.couple-ph.front',pg);if(ph)ph.classList.add('bge-ph');
    $$('.sheet > .sec h2',el).forEach(h=>{if(!h.querySelector('.bge-hfl'))h.insertAdjacentHTML('afterbegin',`<i class="bge-hfl">${bgeRose(th.c)}</i>`)});
    const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const k=a.dataset.go;
      if(k==='loc'){$('[data-dock="loc"]',el)?.click();return}
      const s=$(`[data-s="${k}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'marun',n:'Marun',desc:'Gold tree on maroon velvet',c:{ground:'#3a0e16',sheet:'#481420',ink:'#f2e4cf',accent:'#ecc97f',gold:'#c9a050',pagefg:'#f2e4cf',gl:'#fbe7a8',gm:'#cfa553',gd:'#6b4512'}},
    {k:'nila',n:'Nila',desc:'Silver tree on navy velvet',c:{ground:'#101a33',sheet:'#17223f',ink:'#e8ecf3',accent:'#dfe5ee',gold:'#aeb7c6',pagefg:'#e8ecf3',gl:'#ffffff',gm:'#b8c1ce',gd:'#46505f'}},
    {k:'hitam',n:'Hitam',desc:'Gold tree on black velvet',c:{ground:'#121110',sheet:'#1d1b18',ink:'#efe6d3',accent:'#e6c475',gold:'#c49a48',pagefg:'#efe6d3',gl:'#fbe6a6',gm:'#c99f4c',gd:'#5e3f10'}},
    {k:'zamrud',n:'Zamrud',desc:'Gold tree on emerald velvet',c:{ground:'#0e2d23',sheet:'#13392d',ink:'#efe8d4',accent:'#e8c87c',gold:'#c9a050',pagefg:'#efe8d4',gl:'#fbe7a8',gm:'#cfa553',gd:'#614211'}},
    {k:'jambu',n:'Emas Jambu',desc:'Rose-gold tree on blush silk',c:{ground:'#ead5ce',sheet:'#f6e9e4',ink:'#4a2e2c',accent:'#6a3329',gold:'#b97c69',pagefg:'#4a2e2c',lt:1,gl:'#fbe0d4',gm:'#cd917d',gd:'#6e3a2e'}},
    {k:'krim',n:'Krim',desc:'Gold tree on cream silk',c:{ground:'#ebe2cd',sheet:'#f8f2e3',ink:'#3b3020',accent:'#5a4314',gold:'#b08a3c',pagefg:'#3b3020',lt:1,gl:'#fbe8ae',gm:'#c99f4c',gd:'#6b4a14'}},
    {k:'ungu',n:'Ungu',desc:'Silver tree on plum velvet',c:{ground:'#2c1832',sheet:'#38203f',ink:'#f0e8f1',accent:'#e3dbe8',gold:'#b8aec0',pagefg:'#f0e8f1',gl:'#ffffff',gm:'#c0b8c6',gd:'#4c4252'}},
    {k:'laut',n:'Laut',desc:'Gold tree on deep teal velvet',c:{ground:'#0d3034',sheet:'#123e43',ink:'#eef0e6',accent:'#e6c67c',gold:'#c9a050',pagefg:'#eef0e6',gl:'#fbe7a8',gm:'#cfa553',gd:'#5a4012'}},
  ]});
