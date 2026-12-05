/* bungaemas (round 11c): Bunga Emas. Pale silk inside a fine gilt double rule; the royal tribute tree, a tiered tree of
   beaten-gold leaves and flowers in a footed pot, stands small as the crest, and a spray cut from the same gold fills
   each corner. The middle is plain silk: the kicker, the names in Pinyon Script, a day | date | month row and the
   venue, all else in Cormorant Garamond. Dark velvet colourways stay as alternates.
   Opening: the leaves catch the light and the crest tree parts down the stem into two halves (1.4 s).
   Skin: silk or velvet cards with a double gold rule, a small gold blossom over each heading. */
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
/* a corner spray cut from the same beaten gold: two branches leave the corner, one up the side and one along the edge,
   leaves alternating along them and a blossom at each tip (in a 150 x 150 box, the corner at bottom left) */
const BGS=(()=>{const R=rng(7);let leaf='',ribs='',fl='',flc='',st='';
  const q=(p,t)=>{const u=1-t;return [u*u*p[0]+2*u*t*p[2]+t*t*p[4],u*u*p[1]+2*u*t*p[3]+t*t*p[5],2*u*(p[2]-p[0])+2*t*(p[4]-p[2]),2*u*(p[3]-p[1])+2*t*(p[5]-p[3])]};
  [[14,136,30,80,16,12,1],[14,136,80,120,142,134,1],[14,136,34,104,60,84,0]].forEach((p,b)=>{st+=`<path d="M${p[0]} ${p[1]}Q${p[2]} ${p[3]} ${p[4]} ${p[5]}"/>`;
    const n=p[6]?9:4;for(let k=0;k<n;k++){const t=.14+k*(.8/n),[x,y,tx,ty]=q(p,t),a=Math.atan2(ty,tx),sd=k%2?1:-1,L=(p[6]?18:14)-k*1.1;
      const [pp,rb]=bgeP(x,y,a+sd*(.7+(R()-.5)*.25),L,L*.38);leaf+=`<path d="${pp}"/>`;ribs+=`<path d="${rb}"/>`}
    const [x,y,tx,ty]=q(p,1),F=bgeFl(x,y,p[6]?8:9,8,R());fl+=F.p;flc+=F.c;
    if(p[6]){const [mx,my]=q(p,.55),G=bgeFl(mx+(b?3:9),my+(b?-9:3),5.4,6,R());fl+=G.p;flc+=G.c;
      const [hp,hr]=bgeP(x,y,Math.atan2(ty,tx)+.5,11,4);leaf+=`<path d="${hp}"/>`;ribs+=`<path d="${hr}"/>`}});
  const C=bgeFl(18,132,11,10,.3);fl+=C.p;flc+=C.c;
  return {leaf,ribs,fl,flc,st}})();
const bgeSpray=(c,k)=>{const u=c.ground.slice(1)+k,S=BGS;
  return `<svg class="bge-spray ${k}" ${NS} viewBox="0 0 150 150" aria-hidden="true"><defs><linearGradient id="bgeSG${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.gm}"/><stop offset=".3" stop-color="${c.gl}"/><stop offset=".55" stop-color="${c.gm}"/><stop offset="1" stop-color="${c.gd}"/></linearGradient></defs>
    <g fill="none" stroke="url(#bgeSG${u})" stroke-width="1.6" stroke-linecap="round">${S.st}</g>
    <g fill="url(#bgeSG${u})" stroke="${c.gd}" stroke-width=".4">${S.leaf}${S.fl}</g>
    <g fill="none" stroke="${c.gd}" stroke-width=".4" stroke-opacity=".8">${S.ribs}</g><g fill="${c.gd}">${S.flc}</g></svg>`};
// the gilt double rule with a spray in each corner
const bgeFrame=c=>`<i class="bge-rule"></i>${['tl','tr','bl','br'].map(k=>bgeSpray(c,k)).join('')}`;
const bgeNames=(o,tag)=>{const [n1,n2]=coverNames(o);return `<${tag} class="bge-names"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`};
const bgeV=['gl','gm','gd'];
const bgeVars=c=>bgeV.map(k=>`--${k}:${c[k]}`).join(';');
const bgeMon={ms:['Jan','Feb','Mac','Apr','Mei','Jun','Julai','Ogos','Sep','Okt','Nov','Dis'],en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']};
// one date row: day | the date | month and year, divided by gilt hairlines
const bgeDate=o=>{const d=new Date(o.date+'T00:00:00');if(isNaN(d))return `<p class="bge-dl">${esc(fmtDate(o.date,o.lang))}</p>`;
  return `<div class="bge-date"><span>${DAYS[o.lang][d.getDay()]}</span><b>${d.getDate()}</b><span>${bgeMon[o.lang][d.getMonth()]} ${d.getFullYear()}</span></div>`};
const bgeSprig=c=>`<svg class="bge-sprig" viewBox="0 0 120 16" aria-hidden="true"><path d="M4 8H46M74 8H116" stroke="${c.gold}" stroke-width=".7"/><g fill="${c.gold}"><path d="${bgeP(50,8,Math.PI-.45,10,3.4)[0]}"/><path d="${bgeP(70,8,.45,10,3.4)[0]}"/><path d="${bgeP(50,8,Math.PI+.45,10,3.4)[0]}"/><path d="${bgeP(70,8,-.45,10,3.4)[0]}"/>${bgeFl(60,8,6,8).p}</g><circle cx="60" cy="8" r="1.7" fill="${c.ground}"/></svg>`;

FAMILY({key:'bungaemas',name:'Bunga Emas',meaning:'Gold tribute tree',
  blurb:'Pale silk inside a fine gilt frame, a small bunga emas of beaten gold standing as the crest and gold sprays in the corners; the tree catches the light and parts in two to open the card.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Pinyon Script', cursive",b:"'Cormorant Garamond', serif"},ms:1500,
  page(o,th,L){const c=th.c,en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-bungaemas${c.lt?' bge-lt':''}" style="${bgeVars(c)}">
      <div class="bge-hero"><div class="bge-frame">${bgeFrame(c)}</div><div class="bge-spot"></div>
        <div class="bge-ptree">${bgeTree(c)}</div>
        <div class="bge-pbody reveal">
          <p class="bge-k kicker">${ev(o,L)}</p>
          ${bgeNames(o,'h1')}
          ${bgeDate(o)}
          ${o.venue?`<p class="bge-ven">${esc(o.venue)}</p>`:''}
        </div></div>
      <div class="bge-more">${bgeSprig(c)}
        ${o.bismillah?`<p class="bge-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>`:''}
        ${o.hijri?`<p class="bge-hj">${esc(o.hijri)}</p>`:''}${t?`<p class="bge-tm"><small>${en?'Time':'Masa'}</small>${esc(t)}</p>`:''}
        ${o.x_rsvp?`<a class="bge-pill" data-go="rsvp" href="#">${en?'Kindly reply':'Sahkan Kehadiran'}</a>`:`<a class="bge-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a>`}
      </div>
    </section>`},
  cover(o,th,L,guest,tag,attr){const c=th.c,en=o.lang==='en';
    return `<div class="cover cv-bungaemas${c.lt?' bge-lt':''}" style="${bgeVars(c)}">
      <div class="bge-spot"></div>
      <div class="bge-frame">${bgeFrame(c)}</div>
      <div class="bge-stage"><div class="bge-half l">${bgeTree(c)}</div><div class="bge-half r">${bgeTree(c)}</div></div>
      <div class="bge-text"><p class="bge-k">${ev(o,L)}</p>${bgeNames(o,'p')}${bgeDate(o)}</div>
      <div class="bge-foot">${guest?`<p class="bge-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="bge-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>
    </div>`},
  skin(el,o,th,L){K.cards(el);if(th.c.lt)el.classList.add('bge-light');bgeV.forEach(k=>el.style.setProperty('--'+k,th.c[k]));
    const pg=$('.pg-bungaemas',el),sc=$('.scroller',el);
    // the couple photo goes below the first screen, above the Hijri date and the time
    const ph=pg&&$('.couple-ph.front',pg),more=pg&&$('.bge-more',pg);if(ph&&more){ph.classList.add('bge-ph');more.insertBefore(ph,more.children[1]||null)}
    // and it sits after the front page, so it stays clear when the front page fades while scrolling
    if(more)pg.after(more);
    // the first screen is the visible card above the dock
    const hero=pg&&$('.bge-hero',pg),dock=$('.dock',el);
    const fit=()=>{if(hero&&sc&&sc.clientHeight>300)hero.style.minHeight=(sc.clientHeight-(dock?dock.offsetHeight:0))+'px'};fit();requestAnimationFrame(fit);
    if(typeof ResizeObserver!=='undefined'&&sc)new ResizeObserver(fit).observe(sc);
    $$('.sheet > .sec h2',el).forEach(h=>{if(!h.querySelector('.bge-hfl'))h.insertAdjacentHTML('afterbegin',`<i class="bge-hfl">${bgeRose(th.c)}</i>`)});
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const k=a.dataset.go;
      if(k==='loc'){$('[data-dock="loc"]',el)?.click();return}
      const s=$(`[data-s="${k}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'krim',n:'Krim',desc:'Gold tree on cream silk',c:{ground:'#f3ead8',sheet:'#fbf6ea',ink:'#3b3020',accent:'#6b4c16',gold:'#a8823a',pagefg:'#3b3020',lt:1,gl:'#f8e3a2',gm:'#c49a48',gd:'#6b4a14'}},
    {k:'jambu',n:'Emas Jambu',desc:'Rose-gold tree on blush silk',c:{ground:'#f5e3dd',sheet:'#fbf1ee',ink:'#4a2e2c',accent:'#7a3a30',gold:'#b97c69',pagefg:'#4a2e2c',lt:1,gl:'#fbe0d4',gm:'#cd917d',gd:'#6e3a2e'}},
    {k:'nila',n:'Nila',desc:'Silver tree on powder-blue silk',c:{ground:'#e5ecf4',sheet:'#f4f7fb',ink:'#1f2a3d',accent:'#2f4370',gold:'#8592a8',pagefg:'#1f2a3d',lt:1,gl:'#ffffff',gm:'#a9b4c5',gd:'#4a5568'}},
    {k:'ungu',n:'Ungu',desc:'Silver tree on lilac silk',c:{ground:'#ede5f1',sheet:'#f8f3fa',ink:'#33253a',accent:'#5a3768',gold:'#9a8aab',pagefg:'#33253a',lt:1,gl:'#ffffff',gm:'#bcb0c8',gd:'#54465f'}},
    {k:'marun',n:'Marun',desc:'Gold tree on maroon velvet',c:{ground:'#3a0e16',sheet:'#481420',ink:'#f2e4cf',accent:'#ecc97f',gold:'#c9a050',pagefg:'#f2e4cf',gl:'#fbe7a8',gm:'#cfa553',gd:'#6b4512'}},
    {k:'hitam',n:'Hitam',desc:'Gold tree on black velvet',c:{ground:'#121110',sheet:'#1d1b18',ink:'#efe6d3',accent:'#e6c475',gold:'#c49a48',pagefg:'#efe6d3',gl:'#fbe6a6',gm:'#c99f4c',gd:'#5e3f10'}},
    {k:'zamrud',n:'Zamrud',desc:'Gold tree on emerald velvet',c:{ground:'#0e2d23',sheet:'#13392d',ink:'#efe8d4',accent:'#e8c87c',gold:'#c9a050',pagefg:'#efe8d4',gl:'#fbe7a8',gm:'#cfa553',gd:'#614211'}},
    {k:'laut',n:'Laut',desc:'Gold tree on deep teal velvet',c:{ground:'#0d3034',sheet:'#123e43',ink:'#eef0e6',accent:'#e6c67c',gold:'#c9a050',pagefg:'#eef0e6',gl:'#fbe7a8',gm:'#cfa553',gd:'#5a4012'}},
  ]});
