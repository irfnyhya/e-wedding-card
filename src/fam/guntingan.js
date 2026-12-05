/* guntingan: a modern collage card. Three tiles of gouache-painted paper are laid on cotton paper in an
   asymmetric grid (one tall tile, two stacked), each with one hand-cut form glued on it: a seaweed frond that
   breaks out of the top of its tile, a sirih leaf with its curved veins cut out as slits, and three cut wave strips
   trimmed at the tile edge. The paint shows its brush, the scissor edges facet and waver, each layer lifts a
   little off the one below. The wording is set flush left underneath in a condensed grotesk.
   Opening: the three tiles slide off the nearest edges and the wording fades (1.2 s).
   Page: the same three tiles as a band across the top, the wording flush left below.
   Skin: cotton paper cards, one small painted tile with its form pinned in a corner, condensed grotesk headings. */
needFont('Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,300..700');
needFont('Instrument+Serif:ital@0;1');
const g1=n=>n.toFixed(1);
let gtN=0;
// painted paper: a scissor edge that wavers and facets a little, brush streaks in the gouache, and a soft lift
// off the layer below. dir 'h' or 'v' sets the way the brush went.
const gtFilt=(id,dir,seed)=>{const bf=dir==='v'?'.07 .006':'.006 .07';
  return `<filter id="${id}" x="-10%" y="-10%" width="125%" height="125%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="${seed}" result="w"/>
  <feDisplacementMap in="SourceGraphic" in2="w" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="cut"/>
  <feTurbulence type="fractalNoise" baseFrequency="${bf}" numOctaves="2" seed="${seed+5}" result="br"/>
  <feColorMatrix in="br" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .62 0 0 0 -.25" result="dk"/>
  <feColorMatrix in="br" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -.55 0 0 0 .32" result="lt"/>
  <feComposite in="dk" in2="cut" operator="in" result="dk2"/><feComposite in="lt" in2="cut" operator="in" result="lt2"/>
  <feGaussianBlur in="cut" stdDeviation="1.6" result="bl"/><feOffset in="bl" dx="1.1" dy="2.4" result="of"/>
  <feColorMatrix in="of" type="matrix" values="0 0 0 0 .08  0 0 0 0 .06  0 0 0 0 .04  0 0 0 .34 0" result="sh"/>
  <feMerge><feMergeNode in="sh"/><feMergeNode in="cut"/><feMergeNode in="dk2"/><feMergeNode in="lt2"/></feMerge></filter>`};
// a tile cut with scissors: each side in three strokes, each corner a little off square
const gtTile=(x0,y0,x1,y1,seed)=>{const R=rng(seed),j=a=>(R()-.5)*a;const P=[];
  const side=(ax,ay,bx,by)=>{for(let i=0;i<3;i++){const t=i/3;P.push([ax+(bx-ax)*t+(i?j(1.6):j(3)),ay+(by-ay)*t+(i?j(1.6):j(3))])}};
  side(x0,y0,x1,y0);side(x1,y0,x1,y1);side(x1,y1,x0,y1);side(x0,y1,x0,y0);
  return 'M'+P.map(p=>g1(p[0])+' '+g1(p[1])).join('L')+'Z'};
// a seaweed frond: a tapering stem, paddle-shaped lobes alternating up it, a rounded lobe at the top.
// local coords: base at 0,0, growing up to -H
const gtPaddle=(L,W)=>`M${g1(-W*.22)} 0C${g1(-W*.62)} ${g1(-L*.32)} ${g1(-W*.78)} ${g1(-L*.74)} ${g1(-W*.36)} ${g1(-L*.97)}C${g1(-W*.14)} ${g1(-L*1.05)} ${g1(W*.16)} ${g1(-L*1.05)} ${g1(W*.38)} ${g1(-L*.96)}C${g1(W*.8)} ${g1(-L*.72)} ${g1(W*.6)} ${g1(-L*.3)} ${g1(W*.22)} 0Z`;
const gtFrond=(H,seed)=>{const R=rng(seed),bend=t=>Math.sin(t*2.6)*H*.035;let s='',le='',ri='';
  for(let i=0;i<=12;i++){const t=i/12,y=-t*H*.9,w=H*(.016-.009*t);le+=(i?'L':'M')+g1(bend(t)-w)+' '+g1(y);ri='L'+g1(bend(t)+w)+' '+g1(y)+ri}
  s+=`<path d="${le}${ri}Z"/>`;
  const n=11;for(let i=0;i<n;i++){const t=.1+i/n*.78,side=i%2?1:-1,x=bend(t),y=-t*H*.9,L=H*(.25-.13*t)*(.75+R()*.45),W=H*(.1-.035*t)*(.8+R()*.4),a=side*(62-30*t+(R()-.5)*22);
    s+=`<path d="${gtPaddle(L,W)}" transform="translate(${g1(x)} ${g1(y)}) rotate(${g1(a)})"/>`}
  s+=`<path d="${gtPaddle(H*.14,H*.075)}" transform="translate(${g1(bend(.88))} ${g1(-H*.86)}) rotate(4)"/>`;
  return s};
// a sirih leaf: heart-shaped with a drawn-out tip; the midrib and the veins that curve from the base to the tip
// are cut through as slits (drawn in the tile colour). local coords: centre 0,0, height about 135
const gtSirih=slit=>`<path d="M0 38C-18 52-60 42-57 2C-54-34-24-54 0-74C24-54 54-34 57 2C60 42 18 52 0 38Z"/><path d="M-2 38h4l1 24h-5z"/>
  <g fill="none" stroke="${slit}" stroke-width="2.9" stroke-linecap="round"><path d="M0 34V-60"/><path d="M-3 30C-30 18-36-20-8-52"/><path d="M3 30C30 18 36-20 8-52"/><path d="M-5 34C-46 28-50-6-32-30"/><path d="M5 34C46 28 50-6 32-30"/></g>`;
// three cut wave strips, stacked; each strip has a scalloped top and is trimmed flat at the tile edge
const gtWaves=(x,y,w,h,seed)=>{const R=rng(seed);let s='';
  for(let k=0;k<3;k++){const top=y+amp0(h)+k*h*.27,amp=h*.1,n=4,ph=k%2?w/(n*2):w/(n*5);let d=`M${g1(x-8-ph)} ${g1(y+h+8)}V${g1(top+amp)}`;
    for(let i=0;i<n+1;i++){const x0=x-8-ph+i*w/n,x1=x0+w/n;d+=`C${g1(x0+w/n*.28)} ${g1(top-amp*(.9+R()*.5))} ${g1(x0+w/n*.66)} ${g1(top-amp*(.9+R()*.5))} ${g1(x1)} ${g1(top+amp)}`}
    s+=`<path d="${d}V${g1(y+h+8)}Z" style="fill:var(--${k%2?'fa':'fc'})"/>`}return s};
const amp0=h=>h*.1;
// the three tiles; L is the layout: [tileA, tileB, tileC] rects plus the forms' placement
const gtSet=(vb,L,c,seed)=>{const u='gt'+(++gtN);const [A,B,C]=L;
  return `<svg class="gtg-art" viewBox="${vb}" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs>${gtFilt(u+'h','h',seed)}${gtFilt(u+'v','v',seed+2)}
    <clipPath id="${u}c"><path d="${gtTile(C[0],C[1],C[2],C[3],seed+3)}"/></clipPath></defs>
    <g class="gtg-t a"><g filter="url(#${u}v)" style="fill:var(--c1)"><path d="${gtTile(A[0],A[1],A[2],A[3],seed+1)}"/></g>
      <g filter="url(#${u}h)" style="fill:var(--fa)"><g transform="translate(${A[4]} ${A[5]})${A[6]?` rotate(${A[6]})`:''}">${gtFrond(A[7],seed+11)}</g></g></g>
    <g class="gtg-t b"><g filter="url(#${u}h)" style="fill:var(--c2)"><path d="${gtTile(B[0],B[1],B[2],B[3],seed+2)}"/></g>
      <g filter="url(#${u}v)" style="fill:var(--fb)"><g transform="translate(${B[4]} ${B[5]}) rotate(${B[6]}) scale(${B[7]})">${gtSirih('var(--c2)')}</g></g></g>
    <g class="gtg-t c"><g filter="url(#${u}v)" style="fill:var(--c3)"><path d="${gtTile(C[0],C[1],C[2],C[3],seed+3)}"/></g>
      <g clip-path="url(#${u}c)"><g filter="url(#${u}h)" style="fill:var(--fc)">${gtWaves(C[0],C[4],C[2]-C[0],C[3]-C[4],seed+7)}</g></g></g>
  </svg>`};
// a single small tile for the skin
const gtMini=(k,seed)=>{const u='gt'+(++gtN),col=['c1','c2','c3'][k],fc=['fa','fb','fc'][k];
  const f=k===0?`<g transform="translate(31 62)">${gtFrond(60,seed)}</g>`:k===1?`<g transform="translate(30 31) rotate(-24) scale(.33)">${gtSirih('var(--c2)')}</g>`:`<g clip-path="url(#${u}c)">${gtWaves(4,26,52,30,seed)}</g>`;
  return `<svg class="gtg-mini" viewBox="0 0 60 60" aria-hidden="true"><defs>${gtFilt(u,'h',seed)}<clipPath id="${u}c"><path d="${gtTile(4,4,56,56,seed)}"/></clipPath></defs>
    <g filter="url(#${u})" style="fill:var(--${col})"><path d="${gtTile(4,4,56,56,seed)}"/></g><g filter="url(#${u})" style="fill:var(--${fc})">${f}</g></svg>`};
const gtV=['c1','c2','c3','fa','fb','fc'];
const gtVars=c=>gtV.map(k=>`--${k}:${c[k]}`).join(';');
const gtDay=o=>{if(!o.date)return'';const d=new Date(o.date+'T00:00:00');return isNaN(d)?'':DAYS[o.lang][d.getDay()]};
const gtNames=(o,tag)=>{const [n1,n2]=coverNames(o);return `<${tag} class="gtg-names"><span>${esc(n1)}</span><span><i>&amp;</i> ${esc(n2)}</span></${tag}>`};
// cover: one tall tile on the left, two stacked on the right
const GT_CV=[[20,26,226,350,124,350,0,340],[236,26,370,178,303,104,-18,.86],[236,188,370,350,228]];
// page: the same three as a band
const GT_PG=[[20,18,190,196,104,196,0,200],[200,18,370,104,284,64,-74,.58],[200,114,370,196,126]];

FAMILY({key:'guntingan',name:'Guntingan',meaning:'Paper cut-outs',
  blurb:'A modern collage: three tiles of gouache-painted paper, a cut seaweed frond, a sirih leaf with cut veins and three cut wave strips, laid in a grid above the names. The tiles slide off the edges to open it.',
  fonts:{d:"'Bricolage Grotesque', sans-serif",s:"'Bricolage Grotesque', sans-serif",b:"'Bricolage Grotesque', sans-serif"},ms:1300,
  page(o,th,L){const c=th.c,en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-guntingan" style="${gtVars(c)}">
      <div class="gtg-band">${gtSet('0 0 390 210',GT_PG,c,31)}</div>
      <div class="gtg-sheet reveal">
        ${o.bismillah?`<p class="gtg-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>`:''}
        <p class="gtg-k kicker">${ev(o,L)}</p>
        ${gtNames(o,'h1')}
        <p class="gtg-date"><b>${esc(fmtDate(o.date,o.lang,false))}</b>${o.hijri?`<span>${esc(o.hijri)}</span>`:''}</p>
        <div class="gtg-row">
          <a href="#" data-go="when"><small>${esc(gtDay(o))}</small><b>${esc(fmtShort(o.date))}</b></a>
          <a href="#" data-go="when"><small>${en?'Time':'Masa'}</small><b>${esc(t)}</b></a>
          <a href="#" data-go="loc"><small>${en?'Venue':'Tempat'}</small><b>${esc(o.venue)}</b></a>
        </div>
        ${o.x_rsvp?`<a class="gtg-pill" data-go="rsvp" href="#">${en?'Kindly reply':'Sahkan Kehadiran'}</a>`:`<a class="gtg-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a>`}
      </div>
    </section>`},
  cover(o,th,L,guest,tag,attr){const c=th.c,en=o.lang==='en';
    return `<div class="cover cv-guntingan" style="${gtVars(c)}">
      <div class="gtg-cuts">${gtSet('0 0 390 360',GT_CV,c,1)}</div>
      <div class="gtg-text"><p class="gtg-k">${ev(o,L)}</p>${gtNames(o,'p')}<p class="gtg-date"><b>${esc(fmtShort(o.date)).replace(/\./g,' · ')}</b><span>${esc(gtDay(o))}</span></p></div>
      <div class="gtg-foot">${guest?`<p class="gtg-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="gtg-open" ${attr}><span>${en?'Open invitation':'Buka Jemputan'}</span></${tag}></div>
    </div>`},
  skin(el,o,th,L){K.cards(el);gtV.forEach(k=>el.style.setProperty('--'+k,th.c[k]));
    const pg=$('.pg-guntingan',el),ph=pg&&$('.couple-ph.front',pg);if(ph){ph.classList.add('gtg-ph');const sh=$('.gtg-sheet',pg);if(sh)sh.prepend(ph)}
    $$('.sheet > .sec',el).forEach((s,i)=>{if(s.querySelector('.gtg-mini'))return;
      s.insertAdjacentHTML('afterbegin',gtMini(i%3,70+i).replace('class="gtg-mini"',`class="gtg-mini l"`));
      const h=$('h2',s);if(h&&!h.nextElementSibling?.classList?.contains('gtg-strip'))h.insertAdjacentHTML('afterend','<i class="gtg-strip"></i>')});
    const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const k=a.dataset.go;
      if(k==='loc'){$('[data-dock="loc"]',el)?.click();return}
      const s=$(`[data-s="${k}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'biru',n:'Biru Karang',desc:'Ultramarine, coral and saffron on cream',c:{ground:'#f2ede3',sheet:'#fbf8f2',ink:'#1e2236',accent:'#1f4a9a',gold:'#e36a4f',pagefg:'#1e2236',c1:'#1f4fa0',c2:'#ec6e52',c3:'#f0bf4c',fa:'#f6efe0',fb:'#1f4fa0',fc:'#e8604a'}},
    {k:'hijau',n:'Hijau Jambu',desc:'Leaf green and pink on ivory',c:{ground:'#f5efe6',sheet:'#fdfaf5',ink:'#1f2e25',accent:'#26683f',gold:'#e58aa1',pagefg:'#1f2e25',c1:'#2f7d4f',c2:'#ef9ab0',c3:'#1e3d2c',fa:'#f7eee4',fb:'#2f7d4f',fc:'#ef9ab0'}},
    {k:'merah',n:'Merah',desc:'Vermilion and ochre on cream',c:{ground:'#f3e9d6',sheet:'#fcf7ec',ink:'#2c1a14',accent:'#b2271f',gold:'#d99a2b',pagefg:'#2c1a14',c1:'#c8322b',c2:'#e5a43a',c3:'#2b1d18',fa:'#f6ead2',fb:'#c8322b',fc:'#e5a43a'}},
    {k:'kuning',n:'Hitam Kuning',desc:'Black and white on yellow',c:{ground:'#f2d24c',sheet:'#fbe993',ink:'#151515',accent:'#151515',gold:'#151515',pagefg:'#151515',c1:'#151515',c2:'#fff8e8',c3:'#e2552f',fa:'#f2d24c',fb:'#151515',fc:'#fff8e8'}},
    {k:'teal',n:'Teal',desc:'Cream and coral on deep teal',c:{ground:'#0f4a4d',sheet:'#135458',ink:'#f4ecdb',accent:'#f7e3c0',gold:'#ef8f6c',pagefg:'#f4ecdb',c1:'#f1e6d0',c2:'#ee8a6a',c3:'#7fc3b6',fa:'#0f4a4d',fb:'#f1e6d0',fc:'#ee8a6a'}},
    {k:'ungu',n:'Ungu',desc:'Violet and tangerine on lilac',c:{ground:'#e9e2f1',sheet:'#f8f5fb',ink:'#231a3a',accent:'#53389a',gold:'#e9824f',pagefg:'#231a3a',c1:'#5b3fa0',c2:'#f08a5d',c3:'#2c2050',fa:'#f3ecf7',fb:'#5b3fa0',fc:'#f08a5d'}},
    {k:'oren',n:'Oren',desc:'Orange and pink on midnight',c:{ground:'#1d2240',sheet:'#252b4e',ink:'#f6ede4',accent:'#f9b25a',gold:'#f2a5bd',pagefg:'#f6ede4',c1:'#f08a2c',c2:'#f2a9bf',c3:'#f6e6c8',fa:'#1d2240',fb:'#1d2240',fc:'#f08a2c'}},
    {k:'mono',n:'Monokrom',desc:'Black, grey and white on stone',c:{ground:'#eeebe5',sheet:'#faf8f4',ink:'#1a1a1a',accent:'#1a1a1a',gold:'#8a8780',pagefg:'#1a1a1a',c1:'#1a1a1a',c2:'#9a978f',c3:'#c9c5bc',fa:'#faf8f4',fb:'#1a1a1a',fc:'#1a1a1a'}},
  ]});
