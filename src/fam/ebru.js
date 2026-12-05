/* ebru (round 11c): a pale wedding card edged in Ottoman marbled paper. The marbling is only the frame: a narrow
   margin of floated, combed colour round a cream deckled card, and two small sprays of marbled tulips and a carnation
   in opposite corners. The middle is plain paper holding the names in a flowing copperplate script.
   Cover: tap "Buka Jemputan" and the card peels off the marbled sheet from its corner.
   Page: the first screen is the card (kicker, names, date row, venue); the photo, Hijri date, time and the details
   button sit below it on the same paper. Skin: cream cards with a marbled fore-edge on the left. */
needFont('Mrs+Saint+Delafield');needFont('Great+Vibes');   // the names-font option most couples pick; loaded here too so it renders in a build of only these cards
const ebF=n=>(+n).toFixed(1);
// a marbled tulip: four nested pulled drops in turn, a stem and two leaves (local units, tip up)
const ebDrop=(s)=>`M0 ${ebF(-30*s)}C${ebF(8*s)} ${ebF(-16*s)} ${ebF(16*s)} ${ebF(-2*s)} ${ebF(16*s)} ${ebF(10*s)}C${ebF(16*s)} ${ebF(22*s)} ${ebF(8*s)} ${ebF(28*s)} 0 ${ebF(28*s)}C${ebF(-8*s)} ${ebF(28*s)} ${ebF(-16*s)} ${ebF(22*s)} ${ebF(-16*s)} ${ebF(10*s)}C${ebF(-16*s)} ${ebF(-2*s)} ${ebF(-8*s)} ${ebF(-16*s)} 0 ${ebF(-30*s)}Z`;
const ebTulip=(x,y,k,a,c)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">
  <path d="M0 26C-2 50 4 74 -4 104" fill="none" stroke="${c.m4}" stroke-width="2.4"/>
  <path d="M-2 70C-24 58 -38 36 -34 16C-20 32 -10 50 -2 70Z" fill="${c.leaf}"/><path d="M0 84C20 74 34 54 32 36C18 50 8 66 0 84Z" fill="${c.leaf}"/>
  <path d="M-2 70C-18 58 -28 42 -32 22M0 84C14 72 24 58 30 40" fill="none" stroke="${c.m4}" stroke-width=".8" opacity=".6"/>
  <path d="${ebDrop(1.1)}" fill="${c.f1}"/><path d="${ebDrop(.8)}" fill="${c.f2}" transform="translate(0 3)"/><path d="${ebDrop(.52)}" fill="${c.f1}" transform="translate(0 6)"/><path d="${ebDrop(.26)}" fill="${c.f3}" transform="translate(0 9)"/>
  <path d="M0 -30C-3 -10 -2 10 0 30M-9 -8C-7 4 -4 14 0 30M9 -8C7 4 4 14 0 30" fill="none" stroke="${c.f3}" stroke-width=".7" opacity=".7"/></g>`;
// a carnation: a fan of pulled drops round a centre
const ebCarn=(x,y,k,a,c)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">
  <path d="M0 10C2 40 -6 64 2 96" fill="none" stroke="${c.m4}" stroke-width="2.2"/><path d="M0 56C18 46 30 30 30 14C16 26 6 40 0 56Z" fill="${c.leaf}"/>
  ${[-60,-30,0,30,60].map(r=>`<path d="${ebDrop(.62)}" fill="${c.f1}" transform="rotate(${r}) translate(0 -14)"/><path d="${ebDrop(.36)}" fill="${c.f2}" transform="rotate(${r}) translate(0 -12)"/>`).join('')}
  <circle r="9" fill="${c.f3}"/><circle r="4.5" fill="${c.f1}"/></g>`;
// the marbled sheet: bands of floated colour swept by a slow wave and rippled by a fine comb, veined at every edge,
// given an organic wobble by one soft noise; small stones of colour dropped on top
function ebSheet(c,seed,w,h){const R=rng(seed),cols=[c.m0,c.m1,c.m0,c.m2,c.m3,c.m0,c.m1,c.m4,c.m0,c.m2],p1=R()*6,p2=R()*6,p3=R()*6;let st='',y=-160,i=0;
  const off=(x,y)=>34*Math.sin(x*.0105+y*.009+p1)+16*Math.sin(x*.031-y*.017+p2)+42*Math.sin(y*.0042+x*.0047+p3)+2.4*Math.sin(x*.42);
  while(y<h+60){const hh=5+R()*22;let d='';for(let x=-30;x<=w+30;x+=5)d+=(x===-30?'M':'L')+ebF(x)+' '+ebF(y+off(x,y));
    st+=`<path d="${d}L${w+30} ${h+220}L-30 ${h+220}Z" fill="${cols[i%cols.length]}"/><path d="${d}" fill="none" stroke="${c.m4}" stroke-opacity=".35" stroke-width=".6"/>`;y+=hh;i++}
  let stones='';for(let j=0;j<40;j++){const r=1.2+R()*4.5;stones+=`<circle cx="${ebF(R()*w)}" cy="${ebF(R()*h)}" r="${ebF(r)}" fill="${[c.m3,c.m2,c.m4][j%3]}" opacity=".8"/>`}
  return `<svg ${NS} viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice"><defs>
    <filter id="a" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="2" seed="${seed}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="34" xChannelSelector="R" yChannelSelector="G"/></filter>
    <filter id="b" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="1" seed="${seed+7}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="5"/></filter></defs>
    <rect width="${w}" height="${h}" fill="${c.m0}"/><g filter="url(#a)">${st}</g><g filter="url(#b)">${stones}</g></svg>`}
// a corner spray of marbled flowers, growing out of the top-left corner (turned for the bottom-right)
const ebSpray=(c,seed)=>`<svg ${NS} viewBox="0 0 200 200"><defs><filter id="b" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="1" seed="${seed}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="4"/></filter></defs>
  <g filter="url(#b)">${ebTulip(170,30,.42,100,c)}${ebTulip(28,170,.42,170,c)}${ebTulip(124,64,.7,115,c)}${ebTulip(60,128,.7,155,c)}${ebCarn(82,82,.62,135,c)}</g></svg>`;
// a fine tulip rule
const ebRule=`<svg class="ebr-rule" viewBox="0 0 160 22" ${NS} aria-hidden="true"><path d="M4 12H62M98 12H156" stroke="currentColor" stroke-width=".7"/><circle cx="66" cy="12" r="1.3" fill="currentColor"/><circle cx="94" cy="12" r="1.3" fill="currentColor"/>
  <path d="M80 2C84 7 87 11 87 14C87 18 84 20 80 20C76 20 73 18 73 14C73 11 76 7 80 2Z" fill="none" stroke="currentColor" stroke-width=".8"/><path d="M80 7C82 10 83 12 83 14.5C83 16.5 82 17.5 80 17.5C78 17.5 77 16.5 77 14.5C77 12 78 10 80 7Z" fill="currentColor" opacity=".55"/></svg>`;
const ebCache={};
const ebUri=(k,f)=>ebCache[k]||(ebCache[k]=K.uri(f()));
const ebRuleUri=K.uri(ebRule.replace(/currentColor/g,'#000').replace(' class="ebr-rule"','').replace(' aria-hidden="true"',''));
const ebVars=(th)=>{const c=th.c,k=th.id||'x',s=[...k].reduce((a,ch)=>a+ch.charCodeAt(0),0)%89+3;
  return `--ebm:${ebUri(k+'m',()=>ebSheet(c,s,400,760))};--ebs:${ebUri(k+'s',()=>ebSheet(c,s+11,120,600))};--ebsp:${ebUri(k+'p',()=>ebSpray(c,s+3))};--ebrule:${ebRuleUri};--lab:${c.lab};--edge:${c.edge}`};
// the date as a row: day | big number | month and year
const ebWhen=(o)=>{const d=new Date((o.date||'')+'T00:00:00');if(isNaN(d))return '';const l=o.lang==='en'?'en':'ms';
  return `<div class="ebr-when"><span>${DAYS[l][d.getDay()]}</span><b>${d.getDate()}</b><span>${MONTHS[l][d.getMonth()]} ${d.getFullYear()}</span></div>`};
const ebTime=(o)=>o.start?fmtTime(o.start,o.lang)+(o.end?' – '+fmtTime(o.end,o.lang):''):'';
FAMILY({key:'ebru',name:'Ebru',meaning:'Marbled paper',
  blurb:'A pale card edged in Ottoman marbled paper, with small sprays of marbled tulips in two corners and the names in copperplate script. The card peels off the marbled sheet to open.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Mrs Saint Delafield', cursive",b:"'Cormorant Garamond', serif"},ms:1350,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=ebTime(o);
    return `<section class="page pg-ebru" style="${ebVars(th)}">
      <div class="ebr-hero"><i class="ebr-frame"></i><i class="ebr-hair"></i><i class="ebr-spray tl"></i><i class="ebr-spray br"></i>
        <p class="ebr-k kicker reveal">${ev(o,L)}</p>
        <h1 class="ebr-names reveal">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <div class="reveal d2">${ebWhen(o)}</div>
        ${o.venue?`<p class="ebr-ven reveal d2">${esc(o.venue)}</p>`:''}</div>
      <div class="ebr-more">${ebRule}
        ${o.hijri?`<p class="ebr-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="ebr-tm">${esc(tm)}</p>`:''}
        <a class="ebr-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-ebru" style="${ebVars(th)}"><i class="ebr-sheet"></i>
      <div class="ebr-card"><i class="ebr-paper"></i><i class="ebr-line"></i><i class="ebr-spray tl"></i><i class="ebr-spray br"></i>
        <div class="ebr-txt"><p class="ebr-k">${ev(o,L)}</p>${ebRule}
          <p class="ebr-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>
          <p class="ebr-d">${esc(fmtDate(o.date,o.lang))}</p></div>
        <div class="ebr-guest">${guest?`<p class="ebr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}
          <${tag} class="ebr-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+ebVars(th);const sc=$('.scroller',el);
    // the first screen is exactly one phone screen tall, its frame ending above the dock; the photo goes below it
    const fit=()=>{const h=sc?sc.clientHeight:0,d=$('.dock',el)?.offsetHeight||0;if(h>300){el.style.setProperty('--ebfold',h+'px');el.style.setProperty('--ebdock',d+'px')}};
    fit();requestAnimationFrame(fit);if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    const ph=$('.pg-ebru .couple-ph.front',el),more=$('.pg-ebru .ebr-more',el);if(ph&&more)more.prepend(ph);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'mawar',n:'Mawar',desc:'Blush paper edged in rose marbling with olive leaves',c:{ground:'#f2e3dd',sheet:'#fdf8f4',ink:'#3b2a2c',accent:'#8a2e48',lab:'#7b3346',gold:'#b38a5a',edge:'#c9a07a',pagefg:'#3b2a2c',m0:'#f2dcd6',m1:'#dca2ad',m2:'#fbf0e9',m3:'#c98093',m4:'#9a4d60',f1:'#b5485f',f2:'#f9e7df',f3:'#7a2c40',leaf:'#7f8c5c'}},
    {k:'biru',n:'Biru Emas',desc:'Powder-blue paper edged in lapis marbling with gold',c:{ground:'#e2e9f2',sheet:'#f8fafc',ink:'#1f2a3d',accent:'#22427a',lab:'#2e4876',gold:'#b08a42',edge:'#c4a463',pagefg:'#1f2a3d',m0:'#dbe5f1',m1:'#97b2d6',m2:'#f6f0e0',m3:'#d0b06a',m4:'#3c5f96',f1:'#b9574a',f2:'#f5e6cf',f3:'#7a3326',leaf:'#6f8f6a'}},
    {k:'teal',n:'Hijau Laut',desc:'Sea-green tinted paper edged in teal marbling with coral',c:{ground:'#dfeae5',sheet:'#f8fbf8',ink:'#1d2c2a',accent:'#1d5a53',lab:'#245650',gold:'#a98c4c',edge:'#bba06a',pagefg:'#1d2c2a',m0:'#d6e8e3',m1:'#8cc0b7',m2:'#f4efe3',m3:'#44938a',m4:'#1f5f58',f1:'#cf735d',f2:'#f8e8dc',f3:'#8a3a2a',leaf:'#5d806a'}},
    {k:'oker',n:'Oker',desc:'Champagne paper edged in ochre and sienna marbling',c:{ground:'#f0e5cf',sheet:'#fdf9f0',ink:'#3a2a18',accent:'#7a4813',lab:'#74481c',gold:'#b08a3e',edge:'#c8a466',pagefg:'#3a2a18',m0:'#efdcb2',m1:'#d6ab62',m2:'#faf1dc',m3:'#aa6c2e',m4:'#6a4018',f1:'#a8452a',f2:'#f7e7c6',f3:'#5a2c12',leaf:'#6a7a3e'}},
    {k:'hijau',n:'Hijau',desc:'Deep green card edged in green and ochre marbling',c:{ground:'#15261d',sheet:'#1e3629',ink:'#f1ecdc',accent:'#e6cd8c',lab:'#dcc993',gold:'#c9a75a',edge:'#c9a75a',pagefg:'#eef0e4',m0:'#25543a',m1:'#4f8a5f',m2:'#d4b25a',m3:'#ede6cf',m4:'#12271b',f1:'#c4572e',f2:'#f1e2c0',f3:'#6a2a17',leaf:'#a7b86a'}},
    {k:'ungu',n:'Ungu',desc:'Plum card edged in violet and lilac marbling',c:{ground:'#201830',sheet:'#2c2240',ink:'#f2ebf4',accent:'#ead3a0',lab:'#dccbe8',gold:'#c4a45a',edge:'#c4a45a',pagefg:'#efe8f3',m0:'#46336a',m1:'#7d62a8',m2:'#d8c7e6',m3:'#c9a54e',m4:'#1d1530',f1:'#c46a8a',f2:'#f3e6ee',f3:'#5a1f3a',leaf:'#6f8a5a'}},
    {k:'merah',n:'Merah',desc:'Turkey-red card edged in red, indigo and cream marbling',c:{ground:'#45121a',sheet:'#5a1a22',ink:'#f7ede3',accent:'#f0d69c',lab:'#f0d9c2',gold:'#c8a256',edge:'#c8a256',pagefg:'#f4e9df',m0:'#8e2327',m1:'#c04a3c',m2:'#efe2c8',m3:'#223a66',m4:'#3a0e10',f1:'#efe2c8',f2:'#c9a24a',f3:'#223a66',leaf:'#3f6a4a'}},
    {k:'hitam',n:'Hitam',desc:'Black card edged in black marbling veined in gold',c:{ground:'#121212',sheet:'#1c1b1a',ink:'#efe9dc',accent:'#ddbd70',lab:'#d4cab6',gold:'#c3a25a',edge:'#c3a25a',pagefg:'#efe9dc',m0:'#1a1a1a',m1:'#4a4a4a',m2:'#c9a85a',m3:'#d9d4c8',m4:'#000000',f1:'#c9a85a',f2:'#efe6d0',f3:'#6a5320',leaf:'#5c6a50'}},
  ]});
