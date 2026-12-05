/* khatam (round 11c): a pale card bordered by a band of khatam-kari, the Persian and Malay-courts micro-mosaic of
   bone, brass and dyed wood cut into rods, bundled and sliced into eight-point stars. The inlay is only the border:
   a narrow strip of tiny stars between two brass strings, a star medallion at each corner and one larger khatam star
   as a crest at the top. The middle is plain bone-coloured paper with the names in a round formal script.
   Cover: the same bordered panel is the lid of a pencil box; tap "Buka Jemputan" and it slides off sideways.
   Page: the first screen is the bordered card (kicker, names, date row, venue); photo, Hijri date, time and the
   details button follow below on the same paper. Skin: cards edged along the top with a strip of star inlay. */
needFont('Parisienne');
needFont('EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500');
const ktF=v=>(+v).toFixed(2);
// one eight-point star of khatam: points in alternating bone and brass, dyed lozenges round an inner star, a brass core
const ktStar=(cx,cy,R,c)=>{const r=R*.54;let s='';
  for(let i=0;i<8;i++){const a0=-Math.PI/2+i*Math.PI/4,a1=a0+Math.PI/8,am=a0-Math.PI/8;
    const P=(a,rr)=>`${ktF(cx+Math.cos(a)*rr)} ${ktF(cy+Math.sin(a)*rr)}`;
    s+=`<path d="M${P(am,r)}L${P(a0,R)}L${P(a1,r)}L${cx} ${cy}Z" fill="${i%2?c.gold:c.bone}"/>`;
    s+=`<path d="M${P(a0,r*.98)}L${P(a1,r*.62)}L${P(a0+Math.PI/4,r*.98)}L${P(a1,r*1.02)}Z" fill="${c.dye}"/>`}
  s+=`<path d="${K.star(8,r*.62,r*.36,cx,cy)}" fill="${c.bone}"/><circle cx="${cx}" cy="${cy}" r="${ktF(r*.2)}" fill="${c.gold}"/>`;
  return s+`<path d="${K.star(8,R,r,cx,cy)}" fill="none" stroke="${c.dark}" stroke-width=".35"/>`};
// one tile of the band: stars at the corners and the centre, small bone stars and brass triangles between, on dark wood
const ktTile=(c)=>{const S=30,R=S*.34,h=S/2,m=S*.06;
  const mini=(x,y)=>`<path d="${K.star(8,S*.085,S*.04,x,y)}" fill="${c.bone}"/>`;
  const tri=(x,y,a)=>`<path d="M${ktF(x)} ${ktF(y)}m${ktF(Math.cos(a)*m)} ${ktF(Math.sin(a)*m)}l${ktF(Math.cos(a+2.4)*m*1.4)} ${ktF(Math.sin(a+2.4)*m*1.4)}l${ktF(Math.cos(a-1.57)*m*1.7)} ${ktF(Math.sin(a-1.57)*m*1.7)}z" fill="${c.gold}"/>`;
  return `<svg ${NS} width="${S}" height="${S}" viewBox="0 0 ${S} ${S}"><rect width="${S}" height="${S}" fill="${c.dark}"/>
    <path d="M0 0L${S} ${S}M${S} 0L0 ${S}" stroke="${c.gold}" stroke-width=".35" opacity=".6"/>
    ${[[0,0],[S,0],[0,S],[S,S],[h,h]].map(([x,y])=>ktStar(x,y,R,c)).join('')}
    ${[[h,0],[0,h],[S,h],[h,S]].map(([x,y])=>mini(x,y)+[0,1.57,3.14,4.71].map(a=>tri(x,y,a+.785)).join('')).join('')}</svg>`};
// a corner medallion: a square of dark wood in a brass string, one star in it
const ktCorner=(c)=>`<svg ${NS} viewBox="0 0 40 40"><rect x=".8" y=".8" width="38.4" height="38.4" fill="${c.dark}" stroke="${c.gold}" stroke-width="1.6"/><rect x="3.6" y="3.6" width="32.8" height="32.8" fill="none" stroke="${c.bone}" stroke-width=".6"/>${ktStar(20,20,14.5,c)}</svg>`;
// the crest: one large khatam star in a brass ring, edged by a ring of tiny bone stars
const ktCrest=(c)=>`<svg ${NS} viewBox="-50 -50 100 100"><circle r="47" fill="${c.dark}" stroke="${c.gold}" stroke-width="2"/><circle r="42.5" fill="none" stroke="${c.bone}" stroke-width=".7"/>
  ${K.ring(16,38.5,0,0).map(([x,y])=>`<path d="${K.star(8,2.6,1.3,x,y)}" fill="${c.bone}"/>`).join('')}<circle r="34" fill="none" stroke="${c.gold}" stroke-width=".9"/>${ktStar(0,0,31,c)}</svg>`;
// wood grain: stretched fractal noise, grey, laid over the wood colour
const KT_GRAIN=K.uri(`<svg ${NS} width="300" height="300"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".2 .007" numOctaves="3" seed="4"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter><rect width="300" height="300" filter="url(#g)"/></svg>`);
// a small star (mask) and a strip of star inlay (mask) for the date row and the skin
const KT_STAR=K.uri(`<svg ${NS} viewBox="-20 -20 40 40"><path d="${K.star(8,19,10.5)}"/></svg>`);
const KT_STRIP=K.uri(`<svg ${NS} viewBox="0 0 20 12"><path d="${K.star(8,5.4,3)}" transform="translate(10 6)"/><path d="M0 6l2-2 2 2-2 2z M16 6l2-2 2 2-2 2z"/><path d="M0 .6H20M0 11.4H20" stroke="#000" stroke-width=".8"/></svg>`);
const ktC={};
const ktVars=(th)=>{const c=th.c,k=th.id||'x';const u=ktC[k]||(ktC[k]={t:K.uri(ktTile(c)),n:K.uri(ktCorner(c)),r:K.uri(ktCrest(c))});
  return `--dark:${c.dark};--wood:${c.wood};--lab:${c.lab};--bone:${c.bone};--grain:${KT_GRAIN};--kstar:${KT_STAR};--kstrip:${KT_STRIP};--kttile:${u.t};--ktcorner:${u.n};--ktcrest:${u.r}`};
const ktWhen=(o)=>{const d=new Date((o.date||'')+'T00:00:00');if(isNaN(d))return '';const l=o.lang==='en'?'en':'ms';
  return `<div class="ktm-when"><span>${DAYS[l][d.getDay()]}</span><i></i><b>${d.getDate()}</b><i></i><span>${MONTHS[l][d.getMonth()]} ${d.getFullYear()}</span></div>`};
const ktTime=(o)=>o.start?fmtTime(o.start,o.lang)+(o.end?' – '+fmtTime(o.end,o.lang):''):'';
const ktBorder=`<i class="ktm-band"></i><i class="ktm-str"></i><i class="ktm-c c1"></i><i class="ktm-c c2"></i><i class="ktm-c c3"></i><i class="ktm-c c4"></i><i class="ktm-crest"></i>`;
FAMILY({key:'khatam',name:'Khatam',meaning:'Marquetry border',
  blurb:'A pale card bordered by a fine band of khatam inlay, tiny eight-point stars of bone, brass and dyed wood, with a star medallion in each corner and the names in a formal script. The panel slides off sideways like a pencil-box lid.',
  fonts:{d:"'EB Garamond', serif",s:"'Parisienne', cursive",b:"'EB Garamond', serif"},ms:1200,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=ktTime(o);
    return `<section class="page pg-khatam" style="${ktVars(th)}">
      <div class="ktm-hero">${ktBorder}
        <p class="ktm-k kicker reveal">${ev(o,L)}</p>
        <h1 class="ktm-names reveal">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <div class="reveal d2">${ktWhen(o)}</div>
        ${o.venue?`<p class="ktm-ven reveal d2">${esc(o.venue)}</p>`:''}</div>
      <div class="ktm-more"><i class="ktm-strip"></i>
        ${o.hijri?`<p class="ktm-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="ktm-tm">${esc(tm)}</p>`:''}
        <a class="ktm-pill" href="#" data-go="${o.x_rsvp?'rsvp':'when'}">${o.x_rsvp?(en?'Kindly reply':'Sahkan Kehadiran'):(en?'Event details':'Maklumat Majlis')}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-khatam" style="${ktVars(th)}"><i class="ktm-inside"></i>
      <div class="ktm-lid"><i class="ktm-wood"></i><i class="ktm-panel"></i>${ktBorder}
        <div class="ktm-txt"><p class="ktm-k">${ev(o,L)}</p><p class="ktm-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p><p class="ktm-d">${esc(fmtDate(o.date,o.lang))}</p></div>
        <div class="ktm-guest">${guest?`<p class="ktm-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="ktm-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>
      </div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+ktVars(th);const sc=$('.scroller',el);
    // the first screen is one phone screen tall, its border ending above the dock; the photo goes below it
    const fit=()=>{const h=sc?sc.clientHeight:0,d=$('.dock',el)?.offsetHeight||0;if(h>300){el.style.setProperty('--ktfold',h+'px');el.style.setProperty('--ktdock',d+'px')}};
    fit();requestAnimationFrame(fit);if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    const ph=$('.pg-khatam .couple-ph.front',el),more=$('.pg-khatam .ktm-more',el);if(ph&&more)more.insertBefore(ph,more.children[1]||null);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'zaitun',n:'Zaitun',desc:'Ivory card, olive-wood border with bone, brass and sage stars',c:{ground:'#e7e9dd',sheet:'#fbfaf3',ink:'#2b2e22',accent:'#3d5634',lab:'#4f5a38',gold:'#b8954a',pagefg:'#2b2e22',wood:'#8a7a4c',dark:'#5e5634',bone:'#f6f0dc',dye:'#7d8a4a'}},
    {k:'kenari',n:'Kenari',desc:'Cream card, walnut border with bone, brass and green stars',c:{ground:'#efe6d6',sheet:'#fcf8ef',ink:'#2e2219',accent:'#5a3520',lab:'#64432a',gold:'#bf964a',pagefg:'#2e2219',wood:'#6a4a30',dark:'#4a3020',bone:'#f4ead2',dye:'#3f6b4a'}},
    {k:'sena',n:'Sena',desc:'Blush card, rosewood border with bone, brass and blue stars',c:{ground:'#f2e4df',sheet:'#fdf7f4',ink:'#341d1a',accent:'#7a2b2c',lab:'#743a36',gold:'#c39a4e',pagefg:'#341d1a',wood:'#7a3a32',dark:'#57221d',bone:'#f6e9dc',dye:'#2c4a78'}},
    {k:'madu',n:'Madu',desc:'Champagne card, honey-maple border with bone, brass and cherry',c:{ground:'#f3ead9',sheet:'#fdf8ee',ink:'#3a2a16',accent:'#7e3a22',lab:'#74461e',gold:'#b8862e',pagefg:'#3a2a16',wood:'#b88544',dark:'#8a5a2a',bone:'#fbf3df',dye:'#9a3d2a'}},
    {k:'merah',n:'Merah',desc:'Ivory card, red-lacquer border with bone, brass and green',c:{ground:'#f1e6dc',sheet:'#fdf8f2',ink:'#3a1716',accent:'#7c1f1c',lab:'#6e2a24',gold:'#c39646',pagefg:'#3a1716',wood:'#7c1f1c',dark:'#5e1614',bone:'#f6ead6',dye:'#2f6a4e'}},
    {k:'nila',n:'Nila',desc:'Indigo card, bone and brass star border',c:{ground:'#111a2d',sheet:'#18233b',ink:'#ece6d6',accent:'#e6c886',lab:'#d6cdb6',gold:'#d0a854',pagefg:'#ebe5d6',wood:'#1f2f50',dark:'#0d1526',bone:'#ede5d0',dye:'#3a6ea6'}},
    {k:'eboni',n:'Eboni',desc:'Ebony card, brass and bone stars with a red dyed piece',c:{ground:'#141110',sheet:'#1e1a17',ink:'#eee5d2',accent:'#e2c178',lab:'#d4c8ae',gold:'#d0a650',pagefg:'#ede4d2',wood:'#2a2420',dark:'#0e0c0b',bone:'#ece2c9',dye:'#9a302a'}},
    {k:'jati',n:'Jati',desc:'Dark teak card, bone, brass and green stars',c:{ground:'#241910',sheet:'#33251a',ink:'#f3e8cf',accent:'#ecc87c',lab:'#e0cfa8',gold:'#cfa24c',pagefg:'#f1e6d0',wood:'#9a6a37',dark:'#4e3218',bone:'#f3e8cf',dye:'#2f6a4e'}},
  ]});
