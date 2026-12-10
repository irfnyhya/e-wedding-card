/* mekar (2026-12-10): Sampul Mekar, Malaysian flowers bursting out of an open sampul, in bold flat gouache.
   Answers the trend for saturated, hand-painted folk florals; the flowers, pattern and layout are our own:
   - only local blooms: bunga raya (with its long staminal column), bunga kantan (a rosette of waxy bracts round a scaled cone),
     orkid, bunga kertas (papery triple bracts) and melur clusters, with long leaves; every shape is a flat fill with a lighter
     brush stroke and a darker vein, like gouache on paper;
   - the sampul is a flat envelope with a pucuk rebung band and a running stitch; the date is written on it;
   - the ground is a tone-on-tone repeat of bunga cengkih (the four-petal clove flower) and dots.
   Saturated grounds (plum, midnight, cocoa, pandan, raspberry) plus pale ones (cream, peach, turmeric).
   Cover: tap "Buka Sampul"; the flowers spread outward and fade, the sampul drops, and on the page the bouquet grows back
   out of it stem by stem.
   Skin: rounded paper cards with a pucuk rebung band, a small bunga raya over each heading, on the cengkih ground. */
needFont('Fraunces:ital,opsz,wght@0,9..144,400..800;1,9..144,400..800');
needFont('Jost:wght@400;500;600');
const mC={};
const mF=v=>(+v).toFixed(1);
const mRot=(d,x,y,a)=>`<g transform="translate(${mF(x)} ${mF(y)}) rotate(${mF(a)})">${d}</g>`;

/* ---- the flowers, each drawn pointing up at the origin, then placed ---- */
const mPetal=(r,w=.62)=>`M0 0C${mF(-.35*r)} ${mF(-.25*r)} ${mF(-w*r)} ${mF(-.72*r)} ${mF(-.3*r)} ${mF(-.96*r)}Q0 ${mF(-1.1*r)} ${mF(.3*r)} ${mF(-.96*r)}C${mF(w*r)} ${mF(-.72*r)} ${mF(.35*r)} ${mF(-.25*r)} 0 0Z`;
const mRaya=(x,y,r,a,c)=>{let p='',v='',h='';
  for(let i=0;i<5;i++){const t=a+i*72;
    p+=mRot(`<path d="${mPetal(r)}" fill="${c.f1}"/>`,x,y,t);
    v+=mRot(`<path d="M0 ${mF(-.18*r)}V${mF(-.84*r)}M0 ${mF(-.3*r)}L${mF(-.24*r)} ${mF(-.78*r)}M0 ${mF(-.3*r)}L${mF(.24*r)} ${mF(-.78*r)}"/>`,x,y,t);
    h+=mRot(`<path d="M${mF(-.16*r)} ${mF(-.4*r)}C${mF(-.3*r)} ${mF(-.6*r)} ${mF(-.26*r)} ${mF(-.8*r)} ${mF(-.08*r)} ${mF(-.92*r)}"/>`,x,y,t)}
  const ca=(a+36)*Math.PI/180,ex=x+Math.sin(ca)*r*1.2,ey=y-Math.cos(ca)*r*1.2;
  let tip='';for(let k=0;k<6;k++){const q=k/6*Math.PI*2;tip+=`<circle cx="${mF(ex-Math.sin(ca)*r*.18+Math.cos(q)*4.2)}" cy="${mF(ey+Math.cos(ca)*r*.18+Math.sin(q)*4.2)}" r="1.9"/>`}
  let pis='';for(let k=0;k<5;k++){const q=k/5*Math.PI*2;pis+=`<circle cx="${mF(ex+Math.cos(q)*3)}" cy="${mF(ey+Math.sin(q)*3)}" r="1.8"/>`}
  return `<g class="mkr-f" style="--x:${mF(x-200)}px;--y:${mF(y-260)}px">${p}<g stroke="${c.f1d}" stroke-width="1" fill="none" opacity=".55">${v}</g>
    <g stroke="${c.hl}" stroke-width="2.4" fill="none" opacity=".42" stroke-linecap="round">${h}</g><circle cx="${x}" cy="${y}" r="${mF(r*.2)}" fill="${c.f1d}"/>
    <path d="M${x} ${y}Q${mF(x+Math.sin(ca)*r*.6+6)} ${mF(y-Math.cos(ca)*r*.6)} ${mF(ex)} ${mF(ey)}" stroke="${c.st}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <g fill="${c.st}">${tip}</g><g fill="${c.f1d}">${pis}</g></g>`};
const mKantan=(x,y,s,c)=>{const br=(l,w)=>`M0 0C${mF(-w*l)} ${mF(-.3*l)} ${mF(-w*.7*l)} ${mF(-.78*l)} 0 ${mF(-l)}C${mF(w*.7*l)} ${mF(-.78*l)} ${mF(w*l)} ${mF(-.3*l)} 0 0Z`;
  let o='',hl='',inn='';
  for(let i=0;i<11;i++){const t=-150+i*30;o+=mRot(`<path d="${br(s,.2)}" fill="${c.f2}"/>`,x,y,t);hl+=mRot(`<path d="M${mF(-.05*s)} ${mF(-.22*s)}Q${mF(-.08*s)} ${mF(-.6*s)} 0 ${mF(-.9*s)}"/>`,x,y,t)}
  for(let i=0;i<9;i++){const t=-120+i*30;inn+=mRot(`<path d="${br(s*.62,.24)}" fill="${c.f2l}"/>`,x,y,t)}
  let cone='';for(let row=0;row<5;row++){const ry=y-s*.06-row*s*.085,rw=s*(.3-row*.05);for(let k=-2;k<=2;k++){const cx=x+k*rw*.42+(row%2)*rw*.2;if(Math.abs(cx-x)>rw)continue;
      cone+=`<path d="M${mF(cx-5)} ${mF(ry)}q5 -9 10 0" fill="${row%2?c.f2d:c.f2}" stroke="${c.hl}" stroke-width=".9"/>`}}
  return `<g class="mkr-f" style="--x:${mF(x-200)}px;--y:${mF(y-260)}px">${o}<g stroke="${c.hl}" stroke-width="1.4" fill="none" opacity=".55" stroke-linecap="round">${hl}</g>${inn}
    <ellipse cx="${x}" cy="${mF(y-s*.18)}" rx="${mF(s*.3)}" ry="${mF(s*.34)}" fill="${c.f2d}"/>${cone}</g>`};
const mOrkid=(x,y,r,a,c)=>{const sep=l=>`M0 0C${mF(-.18*l)} ${mF(-.3*l)} ${mF(-.16*l)} ${mF(-.8*l)} 0 ${mF(-l)}C${mF(.16*l)} ${mF(-.8*l)} ${mF(.18*l)} ${mF(-.3*l)} 0 0Z`;
  const pet=l=>`M0 0C${mF(-.5*l)} ${mF(-.15*l)} ${mF(-.55*l)} ${mF(-.85*l)} 0 ${mF(-l)}C${mF(.55*l)} ${mF(-.85*l)} ${mF(.5*l)} ${mF(-.15*l)} 0 0Z`;
  let g=mRot(`<path d="${sep(r)}" fill="${c.f4l}"/>`,x,y,a)+mRot(`<path d="${sep(r*.9)}" fill="${c.f4l}"/>`,x,y,a+140)+mRot(`<path d="${sep(r*.9)}" fill="${c.f4l}"/>`,x,y,a-140);
  g+=mRot(`<path d="${pet(r*.92)}" fill="${c.f4}"/><path d="M0 -6V${mF(-r*.7)}M-4 -10L${mF(-r*.2)} ${mF(-r*.6)}M4 -10L${mF(r*.2)} ${mF(-r*.6)}" stroke="${c.f4d}" stroke-width="1" opacity=".6" fill="none"/>`,x,y,a-62);
  g+=mRot(`<path d="${pet(r*.92)}" fill="${c.f4}"/><path d="M0 -6V${mF(-r*.7)}M-4 -10L${mF(-r*.2)} ${mF(-r*.6)}M4 -10L${mF(r*.2)} ${mF(-r*.6)}" stroke="${c.f4d}" stroke-width="1" opacity=".6" fill="none"/>`,x,y,a+62);
  g+=mRot(`<path d="M0 2C${mF(-.34*r)} ${mF(.12*r)} ${mF(-.4*r)} ${mF(.5*r)} ${mF(-.2*r)} ${mF(.62*r)}Q0 ${mF(.5*r)} ${mF(.2*r)} ${mF(.62*r)}C${mF(.4*r)} ${mF(.5*r)} ${mF(.34*r)} ${mF(.12*r)} 0 2Z" fill="${c.f4d}"/><circle cy="3" r="4" fill="${c.st}"/>`,x,y,a);
  return `<g class="mkr-f" style="--x:${mF(x-200)}px;--y:${mF(y-260)}px">${g}</g>`};
const mKertas=(x,y,r,a,c)=>{const b=`M0 0C${mF(-.5*r)} ${mF(-.15*r)} ${mF(-.62*r)} ${mF(-.85*r)} 0 ${mF(-r)}C${mF(.62*r)} ${mF(-.85*r)} ${mF(.5*r)} ${mF(-.15*r)} 0 0Z`;
  let g='';for(let i=0;i<3;i++){const t=a+i*120;g+=mRot(`<path d="${b}" fill="${c.f3}"/><path d="M0 -3V${mF(-.8*r)}M0 ${mF(-.3*r)}L${mF(-.3*r)} ${mF(-.62*r)}M0 ${mF(-.3*r)}L${mF(.3*r)} ${mF(-.62*r)}" stroke="${c.f3d}" stroke-width=".9" fill="none" opacity=".6"/>`,x,y,t)}
  return `<g class="mkr-f" style="--x:${mF(x-200)}px;--y:${mF(y-260)}px">${g}${[0,120,240].map(t=>{const q=(a+t+60)*Math.PI/180;return `<circle cx="${mF(x+Math.sin(q)*4)}" cy="${mF(y-Math.cos(q)*4)}" r="2.4" fill="${c.ml}"/>`}).join('')}</g>`};
const mMelur=(x,y,r,c)=>{let g='';for(let i=0;i<6;i++)g+=mRot(`<ellipse cy="${mF(-r*.55)}" rx="${mF(r*.26)}" ry="${mF(r*.55)}" fill="${c.ml}"/>`,x,y,i*60+15);
  return `<g class="mkr-f" style="--x:${mF(x-200)}px;--y:${mF(y-260)}px">${g}<circle cx="${x}" cy="${y}" r="${mF(r*.18)}" fill="${c.st}"/>
    ${mRot(`<path d="M0 0C-4 -6 -3 -14 0 -18C3 -14 4 -6 0 0Z" fill="${c.ml}" opacity=".9"/>`,x+r*1.3,y+r*.4,40)}</g>`};
const mLeaf=(x,y,l,a,w,col,hl)=>mRot(`<path d="M0 0C${mF(w)} ${mF(-.3*l)} ${mF(w*.8)} ${mF(-.8*l)} 0 ${mF(-l)}C${mF(-w*.8)} ${mF(-.8*l)} ${mF(-w)} ${mF(-.3*l)} 0 0Z" fill="${col}"/>
  <path d="M0 -4Q${mF(w*.12)} ${mF(-.5*l)} 0 ${mF(-.92*l)}" stroke="${hl}" stroke-width="1.6" fill="none" opacity=".5" stroke-linecap="round"/>`,x,y,a);

/* the bouquet over the open sampul; viewBox 400 x 440, the mouth at y 300 */
const M_LEAVES=[[150,304,200,-46,28,1],[250,304,200,46,28,0],[176,304,250,-22,24,0],[224,304,250,22,24,1],[124,312,170,-78,22,0],[276,312,170,78,22,1],[200,304,240,0,22,1],[160,304,150,-62,20,1],[240,304,150,62,20,0],[110,316,130,-96,18,1],[290,316,130,96,18,0]];
const M_STEMS=[[198,112],[100,178],[304,168],[140,86],[268,72],[52,250],[350,236],[250,214],[150,228],[210,232],[120,262],[290,262]];
const mBouquet=(c,cls='')=>{const k='b'+cls+Object.values(c).join('');if(mC[k])return mC[k];
  const leaves=M_LEAVES.map(([x,y,l,a,w,t])=>mLeaf(x,y,l,a,w,t?c.lf1:c.lf2,c.hl)).join('');
  const stems=M_STEMS.map(([x,y],i)=>`<path d="M${200+(i%5-2)*7} 312Q${mF((x+200)/2+(x<200?-12:12))} ${mF((y+312)/2)} ${x} ${y}"/>`).join('');
  const fl=mKertas(52,250,32,-20,c)+mKertas(350,236,30,25,c)+mKertas(250,214,24,10,c)+mKertas(150,228,22,-30,c)+mKertas(30,168,20,5,c)+mKertas(372,150,19,-15,c)
    +mRaya(100,178,66,-18,c)+mRaya(304,168,60,20,{...c,f1:c.f1b||c.f1})
    +mOrkid(140,86,40,-14,c)+mOrkid(268,72,38,14,c)+mKantan(198,114,86,c)
    +mMelur(210,234,15,c)+mMelur(120,264,13,c)+mMelur(290,264,13,c)+mMelur(72,100,12,c)+mMelur(334,92,12,c)+mMelur(36,214,11,c)+mMelur(364,198,11,c);
  // the sampul: the open flap behind, the front with a pucuk rebung band and a running stitch
  let reb='';for(let i=0;i<16;i++){const x0=40+i*20;reb+=`M${x0} 316L${x0+10} 302L${x0+20} 316Z`}
  const env=`<g class="mkr-env"><path d="M40 300H360V436H40Z" fill="${c.env}"/><path d="M40 436L200 360L360 436" fill="none" stroke="${c.envd}" stroke-width="2"/>
    <path d="M40 300L170 372M360 300L230 372" stroke="${c.envd}" stroke-width="1.4" opacity=".6"/>
    <path d="${reb}" fill="${c.band}"/><path d="M40 318H360" stroke="${c.band}" stroke-width="1.5"/>
    <path d="M50 326V428H350V326" fill="none" stroke="${c.stitch}" stroke-width="1.3" stroke-dasharray="5 4"/></g>`;
  const svg=`<svg class="mkr-bq${cls}" viewBox="0 0 400 440" aria-hidden="true"><path d="M40 300L200 224L360 300Z" fill="${c.envd}"/>
    <g class="mkr-lv">${leaves}</g><g fill="none" stroke="${c.lf2}" stroke-width="3" stroke-linecap="round">${stems}</g>${fl}${env}</svg>`;
  return mC[k]=svg};

/* the ground: bunga cengkih and dots, tone on tone */
const mGround=c=>{const k='g'+c.pat+c.pat2;if(mC[k])return mC[k];
  const cl=(x,y,s)=>`<g transform="translate(${x} ${y})">${[0,90,180,270].map(t=>`<path d="M0 0C${-s*.5} ${-s*.4} ${-s*.4} ${-s} 0 ${-s*1.1}C${s*.4} ${-s} ${s*.5} ${-s*.4} 0 0Z" transform="rotate(${t+45})"/>`).join('')}<circle r="${s*.2}" fill="${c.pat2}"/></g>`;
  const svg=`<svg ${NS} width="72" height="72" viewBox="0 0 72 72"><g fill="${c.pat}">${cl(18,18,7)}${cl(54,54,7)}</g><g fill="${c.pat2}"><circle cx="54" cy="18" r="1.8"/><circle cx="18" cy="54" r="1.8"/><circle cx="36" cy="36" r="1.3"/><circle cx="0" cy="36" r="1.3"/><circle cx="36" cy="0" r="1.3"/><circle cx="72" cy="36" r="1.3"/><circle cx="36" cy="72" r="1.3"/></g></svg>`;
  return mC[k]=K.uri(svg)};
const mRaya1=c=>{const k='r1'+c.f1+c.f1d+c.st;return mC[k]||(mC[k]=K.uri(`<svg ${NS} width="40" height="40" viewBox="0 0 40 40">${[0,72,144,216,288].map(t=>`<path d="${mPetal(15)}" fill="${c.f1}" transform="translate(20 21) rotate(${t})"/>`).join('')}<circle cx="20" cy="21" r="3.2" fill="${c.f1d}"/><path d="M20 21L29 6" stroke="${c.st}" stroke-width="1.6"/><circle cx="29" cy="6" r="2" fill="${c.st}"/></svg>`))};
const mBand=c=>{const k='bd'+c.band+c.sheet;return mC[k]||(mC[k]=K.uri(`<svg ${NS} width="24" height="14" viewBox="0 0 24 14"><path d="M0 14L6 2L12 14ZM12 14L18 2L24 14Z" fill="${c.band}"/><path d="M6 8L8 12H4ZM18 8L20 12H16Z" fill="${c.sheet}" opacity=".7"/></svg>`))};
const mV=c=>`--mgr:${mGround(c)};--mraya:${mRaya1(c)};--mband:${mBand(c)};--mnm:${c.nm};--mlab:${c.lab};--menv:${c.env};--mwr:${c.wr}`;
const mWhen=o=>o.date?esc(fmtDate(o.date,o.lang)):'';
const mNames=(n1,n2,tag)=>`<${tag} class="mkr-names" style="--ml:${Math.max(6,String(n1).length,String(n2).length)}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`;

FAMILY({key:'mekar',name:'Sampul Mekar',meaning:'Flowers from a sampul',
  blurb:'Bunga raya, kantan, orkid and melur burst out of an open sampul in bold painted colour.',
  fonts:{d:"'Jost', sans-serif",s:"'Fraunces', serif",b:"'Fraunces', serif"},ms:1250,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=typeof timeRange==='function'?timeRange(o.start,o.end,o.lang):'';
    return `<section class="page pg-mekar" style="${mV(th.c)}"><div class="mkr-fold">
      <div class="mkr-head"><p class="mkr-ev reveal">${ev(o,L)}</p><div class="reveal d1">${mNames(n1,n2,'h1')}</div></div>
      <div class="mkr-bqw">${mBouquet(th.c,' grow')}<div class="mkr-on"><p class="mkr-date">${mWhen(o)}</p>${o.venue?`<p class="mkr-ven">${esc(o.venue)}</p>`:''}</div></div></div>
      <div class="mkr-more">${o.bismillah?'<p class="mkr-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}${o.hijri?`<p class="mkr-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="mkr-tm">${tm}</p>`:''}
        <a class="mkr-btn" data-go="when" href="#">${en?'Date & venue':'Tarikh & tempat'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-mekar" style="${mV(th.c)}">
      <div class="mkr-head"><p class="mkr-ev">${ev(o,L)}</p>${mNames(n1,n2,'p')}</div>
      <div class="mkr-bqw">${mBouquet(th.c)}<div class="mkr-on"><p class="mkr-date">${mWhen(o)}</p></div></div>
      <div class="mkr-foot">${guest?`<p class="mkr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="mkr-open" ${attr}>${en?'Open the sampul':'Buka Sampul'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+mV(th.c);const sc=$('.scroller',el),pg=$('.pg-mekar',el);
    const fit=()=>{if(sc&&pg&&sc.clientHeight>300)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    // the couple's photo becomes a round keepsake tucked into the sampul's mouth
    const ph=$('.couple-ph.front',el),w=pg&&$('.mkr-bqw',pg);if(ph&&w){w.append(ph);ph.classList.add('mkr-ph')}
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // f1/f1b bunga raya, f2/f2l/f2d kantan, f3 bunga kertas, f4/f4l/f4d orkid, ml melur, st stamens, hl the light brush stroke;
  // lf1/lf2 leaves; env/envd the sampul and its inside, band the pucuk rebung band, stitch its running stitch, wr the date on it;
  // pat/pat2 the cengkih repeat on the ground; nm names, lab the quieter words on the ground
  themes:[
    {k:'plum',n:'Plum',desc:'Painted flowers on deep plum',c:{show:1,ground:'#4a1538',sheet:'#fdf6ee',ink:'#3a1a2c',accent:'#8c1f4a',gold:'#e0a43a',pagefg:'#fbeede',
      f1:'#e5322f',f1b:'#f06a2a',f1d:'#7d0c1c',f2:'#f0608a',f2l:'#ff9ab4',f2d:'#b3234e',f3:'#d4247a',f3d:'#7c0f45',f4:'#9b5fd0',f4l:'#e6d4f6',f4d:'#5a2a86',ml:'#fffaf0',st:'#ffd04a',hl:'#fff3e4',
      lf1:'#2f8a4e',lf2:'#1d5e37',env:'#f7e6cf',envd:'#c9a57e',band:'#d7462e',stitch:'#8c1f4a',wr:'#5a1830',pat:'#541a41',pat2:'#6a2552',nm:'#fff1de',lab:'#f3c9a0'}},
    {k:'malam',n:'Biru Malam',desc:'Painted flowers on midnight blue',c:{show:1,ground:'#141a3d',sheet:'#fbf7ef',ink:'#1f2340',accent:'#2b3a8c',gold:'#e6b347',pagefg:'#f1eee4',
      f1:'#ef3b36',f1b:'#ff8a3d',f1d:'#7d0f1a',f2:'#ff6f91',f2l:'#ffadc0',f2d:'#c22a55',f3:'#e0338c',f3d:'#82114c',f4:'#a774e0',f4l:'#ece0fa',f4d:'#5b308f',ml:'#fffdf6',st:'#ffd659',hl:'#fff6ea',
      lf1:'#3a9a5c',lf2:'#24683f',env:'#f4ead6',envd:'#b89d78',band:'#2b3a8c',stitch:'#d84b39',wr:'#1f2a62',pat:'#1b2350',pat2:'#283166',nm:'#fbf4e6',lab:'#f2cf8e'}},
    {k:'krim',n:'Krim',desc:'Painted flowers on pale cream',c:{show:1,ground:'#f6eedf',sheet:'#fffcf6',ink:'#3a2a22',accent:'#b0283a',gold:'#c98a2c',pagefg:'#4a2a22',
      f1:'#e2302d',f1b:'#ef6a2c',f1d:'#7d0c1c',f2:'#ee5b86',f2l:'#ff9bb4',f2d:'#b1234d',f3:'#cf2378',f3d:'#7a0f44',f4:'#9058c8',f4l:'#e9dcf6',f4d:'#542a80',ml:'#ffffff',st:'#f4b62c',hl:'#fff7ec',
      lf1:'#3b8f52',lf2:'#22603a',env:'#fffaf2',envd:'#d9bf9a',band:'#e0402f',stitch:'#b0283a',wr:'#6a2030',pat:'#efe3cc',pat2:'#e6d4b6',nm:'#a8202f',lab:'#6e4a3a'}},
    {k:'pandan',n:'Pandan',desc:'Painted flowers on deep pandan green',c:{show:1,ground:'#123d2e',sheet:'#fbf8ef',ink:'#1d2e26',accent:'#1c6a47',gold:'#e8b13e',pagefg:'#f2efdf',
      f1:'#ec3a30',f1b:'#ff8f36',f1d:'#7a1016',f2:'#ff6a8e',f2l:'#ffadc1',f2d:'#c02955',f3:'#e3398e',f3d:'#84114d',f4:'#b07ee6',f4l:'#efe4fb',f4d:'#5f3194',ml:'#fffdf5',st:'#ffd24e',hl:'#fff6e8',
      lf1:'#5cb36e',lf2:'#2f8048',env:'#f6ecd6',envd:'#bfa279',band:'#ec5a30',stitch:'#1c6a47',wr:'#174b35',pat:'#164634',pat2:'#1f5440',nm:'#fdf4df',lab:'#f0cd86'}},
    {k:'kunyit',n:'Kunyit',desc:'Painted flowers on turmeric yellow',c:{show:1,ground:'#f0b73e',sheet:'#fffaf0',ink:'#3c2614',accent:'#8e2a18',gold:'#8e2a18',pagefg:'#3c1f12',
      f1:'#d8262a',f1b:'#e4542a',f1d:'#6c0b16',f2:'#e74f7c',f2l:'#ff9bb5',f2d:'#a51c45',f3:'#c81e74',f3d:'#730d42',f4:'#7e46ba',f4l:'#efe2fb',f4d:'#4a2378',ml:'#fffef8',st:'#fff0b0',hl:'#fff8ea',
      lf1:'#2f7d45',lf2:'#1c5631',env:'#fff6e4',envd:'#c99a5a',band:'#2a5a8a',stitch:'#8e2a18',wr:'#5a2412',pat:'#eba92f',pat2:'#e39e22',nm:'#4a1a0c',lab:'#6e3416'}},
    {k:'delima',n:'Delima',desc:'Painted flowers on raspberry red',c:{show:1,ground:'#8c1a42',sheet:'#fff7f2',ink:'#3e1726',accent:'#a3204e',gold:'#f2b84a',pagefg:'#fff1e6',
      f1:'#ff5b3a',f1b:'#ffa040',f1d:'#7a0f1e',f2:'#ff86a6',f2l:'#ffc2d1',f2d:'#d13a64',f3:'#f7e0ea',f3d:'#b3557d',f4:'#b58ae8',f4l:'#f1e8fc',f4d:'#62358f',ml:'#ffffff',st:'#ffd85a',hl:'#fff6ec',
      lf1:'#4aa264',lf2:'#2a7144',env:'#fbeedd',envd:'#d4a98a',band:'#3b2a7a',stitch:'#a3204e',wr:'#6a1430',pat:'#97204a',pat2:'#a42b56',nm:'#fff4e4',lab:'#ffd2a6'}},
    {k:'pic',n:'Pic',desc:'Painted flowers on soft peach',c:{show:1,ground:'#f8dccb',sheet:'#fffaf6',ink:'#3e2420',accent:'#c0393b',gold:'#c4842e',pagefg:'#4a221e',
      f1:'#e0302e',f1b:'#f2783a',f1d:'#7c0d1a',f2:'#ea5383',f2l:'#ff9fb8',f2d:'#ad2049',f3:'#c92277',f3d:'#760e43',f4:'#8a52c2',f4l:'#ece0f8',f4d:'#4f277c',ml:'#ffffff',st:'#f2b02a',hl:'#fff6ee',
      lf1:'#3e9156',lf2:'#24623b',env:'#fffaf4',envd:'#deb59c',band:'#2f6d8c',stitch:'#c0393b',wr:'#6c2a28',pat:'#f3d0bc',pat2:'#eec4ad',nm:'#a8232f',lab:'#6e3a30'}},
    {k:'koko',n:'Koko',desc:'Painted flowers on cocoa brown',c:{ground:'#3b2219',sheet:'#fdf6ec',ink:'#38231b',accent:'#8a3a22',gold:'#e8b04a',pagefg:'#f8ecdc',
      f1:'#ee3d2f',f1b:'#ff9038',f1d:'#7c1316',f2:'#ff7096',f2l:'#ffb2c4',f2d:'#c62d59',f3:'#e43c8f',f3d:'#85134f',f4:'#ad7ae3',f4l:'#efe4fb',f4d:'#5e3192',ml:'#fffcf4',st:'#ffd24a',hl:'#fff5e6',
      lf1:'#58a96a',lf2:'#327b48',env:'#f5e6cf',envd:'#c19c74',band:'#e8b04a',stitch:'#8a3a22',wr:'#4a2618',pat:'#442820',pat2:'#52322a',nm:'#fff0dc',lab:'#f0c690'}},
  ]});
