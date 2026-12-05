/* kelip (round 11b rework): kelip-kelip, the fireflies of the Selangor river mangroves, as a foil-on-midnight print.
   A heavy midnight card, the river scene screen-printed in one deep ink and gone over in engraved gold linework:
   berembang crowns built from rows of scalloped leaf masses with short hatching under them, hanging strands, a hatched
   trunk, the spiky breathing roots in the mud, and the water as an engraver's ruling, closer at the horizon and wider
   towards the foot. The fireflies are tiny pale-gold foil dots, gathered on two or three trees the way they really
   display, with a broken reflection on the ruled water. Names in a Didone italic stamped in foil, lapidary caps beside.
   Cover: the guest's name and the button sit on a foil-ruled cartouche on the water; tap "Buka Jemputan" and the
   printed scene lifts away. Ambient: the fireflies pulse together, slowly, as Pteroptyx tener does.
   Page: the sky with the names and details, the river along the foot. Skin: midnight cards with a double foil rule,
   lapidary heading caps over an engraved leaf-mass ornament, and a short water ruling along each foot. */
needFont('Marcellus+SC');
let klN=0;
const kf=v=>(+v).toFixed(1);
/* one leaf mass: a scalloped top edge over a soft underside, an inner row of scallops and a few hatch strokes */
const klClump=(r,cx,cy,cw,ch,fly,flies)=>{const m=Math.max(3,Math.round(cw/7.5));let top='',inner='';
  const pt=(t,w,h,y)=>[cx+Math.cos(Math.PI-t*Math.PI)*w/2,y-Math.sin(t*Math.PI)*h];
  for(let j=0;j<m;j++){const a=pt(j/m,cw,ch,cy),b=pt((j+1)/m,cw,ch,cy),tm=(j+.5)/m,c=pt(tm,cw*(1.04+r()*.12),ch*(1.05+r()*.35)+1.6+r()*2.4,cy);
    top+=(j?'':`M${kf(a[0])} ${kf(a[1])}`)+`Q${kf(c[0])} ${kf(c[1])} ${kf(b[0])} ${kf(b[1])}`}
  const fill=top+`Q${kf(cx)} ${kf(cy+ch*.42)} ${kf(cx-cw/2)} ${kf(cy)}Z`;
  const iw=cw*.62,ih=ch*.5,iy=cy+ch*.1,mi=Math.max(2,Math.round(iw/7));
  for(let j=0;j<mi;j++){const a=pt(j/mi,iw,ih,iy),b=pt((j+1)/mi,iw,ih,iy),c=pt((j+.5)/mi,iw*1.08,ih*1.2+2,iy);
    inner+=(j?'':`M${kf(a[0])} ${kf(a[1])}`)+`Q${kf(c[0])} ${kf(c[1])} ${kf(b[0])} ${kf(b[1])}`}
  let hatch='';for(let k=0;k<Math.round(cw/6);k++){const x=cx+(r()-.5)*cw*.7,y=cy-ch*.05+r()*ch*.3;hatch+=`M${kf(x)} ${kf(y)}l${kf(3+r()*2.5)} ${kf(-2-r()*1.5)}`}
  if(fly){for(let k=0;k<fly;k++){const t=r(),p=pt(t,cw*(.4+r()*.6),ch*(.3+r()*.8),cy+ch*.15);flies.push([p[0],p[1],1+r()*1.1])}}
  return `<path class="t" d="${fill}"/><path class="f" d="${top}"/><path class="f h" d="${inner}${hatch}"/>`};
/* one ragged leaf cluster: an irregular scalloped blob, its upper edge engraved, two or three hatch strokes underneath */
const klLeaf=(r,cx,cy,rw,rh,fly,flies)=>{const m=7+Math.floor(r()*3);let d='',up='';const pts=[];
  for(let j=0;j<=m;j++){const a=Math.PI*2*j/m+Math.PI*.5,k=.8+r()*.35;pts.push([cx+Math.cos(a)*rw*k,cy+Math.sin(a)*rh*k,a])}
  for(let j=0;j<m;j++){const p0=pts[j],p1=pts[j+1],am=(p0[2]+p1[2])/2,o=1.25+r()*.3,c=[cx+Math.cos(am)*rw*o,cy+Math.sin(am)*rh*o];
    const seg=`Q${kf(c[0])} ${kf(c[1])} ${kf(p1[0])} ${kf(p1[1])}`;d+=(j?'':`M${kf(p0[0])} ${kf(p0[1])}`)+seg;
    const s1=Math.sin(am);if(s1<.25)up+=`M${kf(p0[0])} ${kf(p0[1])}`+seg}
  let hatch='';for(let k=0;k<2+Math.floor(r()*2);k++){const x=cx+(r()-.5)*rw*.9,y=cy+rh*(.1+r()*.45);hatch+=`M${kf(x)} ${kf(y)}l${kf(2.6+r()*2)} ${kf(-1.6-r()*1.2)}`}
  for(let k=0;k<fly;k++){const a=Math.PI*(1.05+r()*.9),q=.4+r()*.75;flies.push([cx+Math.cos(a)*rw*q,cy+Math.sin(a)*rh*q,1+r()*1.1])}
  return `<path class="t" d="${d}Z"/><path class="f" d="${up}"/><path class="f h" d="${hatch}"/>`};
/* a berembang: a leaning trunk; 3-5 limbs leave it at different heights, each rising, forking once and drooping at the
   tip; the crown is many small, ragged leaf clusters strung along the outer half of every limb, hanging lower at the tips,
   so the outline is broken and lopsided, never a dome. Fireflies sit in the outer clusters. */
const klBez=(p,t)=>{const u=1-t;return[0,1].map(i=>u*u*u*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t*t*t*p[3][i])};
const klTree=(x,base,h,spread,lean,seed,flyOn,flies)=>{const r=rng(seed),dirL=Math.sign(lean)||1,tx=x+lean,ty=base-h*.56;let limbT='',limbF='',strands='';const cl=[];
  const tp=k=>[x+(tx-x)*k+Math.sin(k*Math.PI)*dirL*4,base-(base-ty)*k];
  const trunk=`M${kf(x-8)} ${base}C${kf(x-5)} ${kf(base-h*.22)} ${kf(tx-5+dirL*4)} ${kf(base-h*.4)} ${kf(tx-2.5)} ${kf(ty)}L${kf(tx+2.5)} ${kf(ty)}C${kf(tx+5+dirL*4)} ${kf(base-h*.38)} ${kf(x+5)} ${kf(base-h*.2)} ${kf(x+9)} ${base}Z`;
  let bark='';for(let k=.03;k<.97;k+=.035+r()*.02){const [cx,y]=tp(k),hw=8.5-6*k;bark+=`M${kf(cx-hw+.8)} ${kf(y)}q${kf(hw*.55)} ${kf(-1.3)} ${kf(hw*.95)} ${kf(.5)}`}
  const n=4+(r()<.5?1:0);
  // heights up the trunk and sides: most limbs reach towards the open water (the lean), one or two back over the bank
  const specs=Array.from({length:n},(_,i)=>{const k=i===n-1?1:.36+i*(.5/(n-1))+(r()-.5)*.08,side=i===n-1?dirL:(i%2?-dirL:dirL)*(r()<.2?-1:1);
    return {k,side,reach:spread*(i===n-1?.26+r()*.12:.36+r()*.24)*(side===dirL?1.15:.85),rise:h*(i===n-1?.24:.08+r()*.12),w:4.2-i*.5}});
  specs.forEach(({k,side,reach,rise,w},i)=>{const [sx,sy]=tp(Math.min(k,1)),ex=sx+side*reach,ey=sy-rise;
    const P=[[sx,sy],[sx+side*reach*.18,sy-rise*.75],[ex-side*reach*.32,ey-8],[ex,ey]];
    const tipx=ex+side*(10+r()*12),tipy=ey+10+r()*10;
    const d=`M${kf(sx)} ${kf(sy)}C${kf(P[1][0])} ${kf(P[1][1])} ${kf(P[2][0])} ${kf(P[2][1])} ${kf(ex)} ${kf(ey)}Q${kf(ex+side*8)} ${kf(ey-2)} ${kf(tipx)} ${kf(tipy)}`;
    // one fork from the middle of the limb, climbing
    const [fx,fy]=klBez(P,.55),fex=fx+side*reach*(.2+r()*.2),fey=fy-rise*(.45+r()*.3);
    const fd=`M${kf(fx)} ${kf(fy)}Q${kf(fx+side*reach*.05)} ${kf(fey+4)} ${kf(fex)} ${kf(fey)}q${kf(side*6)} ${kf(1)} ${kf(side*9)} ${kf(8+r()*6)}`;
    limbT+=`<path class="t l" d="${d}" style="stroke-width:${kf(w)}"/><path class="t l" d="${fd}" style="stroke-width:${kf(w*.6)}"/>`;limbF+=d+fd;
    // leaf clusters along the outer part of the limb and the fork, a drooping bunch at the tip
    for(let t=.3;t<=1.001;t+=.06+r()*.05){const [px,py]=klBez(P,t),o=t>.72;cl.push([px+(r()-.5)*10,py-5-r()*9,7+r()*6,5+r()*3,o]);if(r()<.7)cl.push([px+(r()-.5)*14,py+2+r()*6,6+r()*5,4.5+r()*2.5,o])}
    for(let t=.15;t<=1.001;t+=.2){cl.push([fx+(fex-fx)*t+(r()-.5)*10,fy+(fey-fy)*t-3-r()*7,6+r()*6,4.5+r()*3,t>.5])}
    for(let q=0;q<4;q++)cl.push([tipx-side*(6-q*2)+(r()-.5)*8,tipy-6+q*6+r()*3,6.5+r()*4-q*.6,4.5+r()*2,true]);
    cl.push([ex,ey-9-r()*5,9+r()*5,6+r()*3,true]);
    for(let q=0;q<2;q++){const sxx=tipx+(r()-.5)*10,syy=tipy+6,L=10+r()*14;strands+=`M${kf(sxx)} ${kf(syy)}q${kf((r()-.5)*3)} ${kf(L/2)} ${kf((r()-.5)*2)} ${kf(L)}M${kf(sxx-2)} ${kf(syy+L+1.4)}a2 1.4 0 1 0 4 0a2 1.4 0 1 0 -4 0`}});
  cl.sort((a,b)=>a[1]-b[1]);
  const crown=cl.map(([cx,cy,cw,ch,outer])=>klLeaf(r,cx,cy,cw,ch,flyOn&&outer?3:0,flies)).join('');
  return `<path class="t" d="${trunk}"/><path class="f h" d="${bark}"/><path class="f" d="${trunk}"/>${limbT}<path class="f s" d="${limbF}${strands}"/>${crown}`};
/* breathing roots: thin spikes out of the mud */
const klRoots=(x0,x1,y,seed)=>{const r=rng(seed);let s='';for(let x=x0;x<x1;x+=2.4+r()*3.2){const h=3+r()*9;s+=`M${kf(x)} ${y}l${kf((r()-.5)*1.4)} ${kf(-h)}`}return s};
const KLW=390;
/* the whole print. vb crops it for the page; the reflection, the ruling and the fireflies' reflections are in the water */
const klScene=(cls='',KLH=760,wy=548,sc=1)=>{const id='klp'+(++klN),r=rng(41),flies=[],vb=`0 0 ${KLW} ${KLH}`;
  const far=`<path class="t2" d="M0 ${wy}V${wy-22}C40 ${wy-30} 66 ${wy-18} 104 ${wy-24}S170 ${wy-16} 214 ${wy-22}S300 ${wy-32} 342 ${wy-20}S384 ${wy-26} 390 ${wy-24}V${wy}Z"/>
    <path class="f h" d="M0 ${wy-22}C40 ${wy-30} 66 ${wy-18} 104 ${wy-24}S170 ${wy-16} 214 ${wy-22}S300 ${wy-32} 342 ${wy-20}S384 ${wy-26} 390 ${wy-24}"/>
    ${klClump(rng(3),170,wy-20,46,14,0,flies)}${klClump(rng(4),206,wy-22,34,11,0,flies)}${klClump(rng(5),252,wy-24,40,13,0,flies)}`;
  const trees=klTree(52,wy+6,206*sc,200*sc,14*sc,3,true,flies)+klTree(-24,wy+10,160*sc,120*sc,8*sc,17,false,flies)+klTree(350,wy+6,196*sc,186*sc,-16*sc,5,true,flies)+klTree(418,wy+8,150*sc,110*sc,-8*sc,11,false,flies);
  const banks=`<path class="t" d="M0 ${wy+9}C40 ${wy-4} 104 ${wy-2} 150 ${wy+7}L150 ${wy+13}H0Z M${KLW} ${wy+9}C${KLW-40} ${wy-6} ${KLW-100} ${wy-3} ${KLW-138} ${wy+7}L${KLW-138} ${wy+13}H${KLW}Z"/>
    <path class="f h" d="${klRoots(2,146,wy+7,2)}${klRoots(KLW-136,KLW,wy+7,6)}M0 ${wy+9}C40 ${wy-4} 104 ${wy-2} 150 ${wy+7}M${KLW} ${wy+9}C${KLW-40} ${wy-6} ${KLW-100} ${wy-3} ${KLW-138} ${wy+7}"/>`;
  // ruling: broken horizontal strokes, closer at the horizon
  let rule='';for(let i=0;i<46;i++){const y=wy+12+i*3.1*Math.max(sc,.8)+i*i*.08*sc;if(y>KLH)break;let x=-4;while(x<KLW){const L=18+r()*90;rule+=`M${kf(x)} ${kf(y)}h${kf(L)}`;x+=L+2+r()*(4+i*.25)}}
  let fd='',fr='';flies.forEach(([x,y,R])=>{fd+=`M${kf(x-R)} ${kf(y)}a${kf(R)} ${kf(R)} 0 1 0 ${kf(2*R)} 0a${kf(R)} ${kf(R)} 0 1 0 ${kf(-2*R)} 0`;
    if(y>wy-150&&r()<.5){const ry=2*wy+10-y;fr+=`M${kf(x-R*1.6)} ${kf(ry)}h${kf(R*3.2)}`}});
  // a few fireflies out over the water, low, near the far bank
  for(let i=0;i<9;i++){const x=150+r()*110,y=wy-8-r()*40*sc,R=.7+r()*.6;fd+=`M${kf(x-R)} ${kf(y)}a${kf(R)} ${kf(R)} 0 1 0 ${kf(2*R)} 0a${kf(R)} ${kf(R)} 0 1 0 ${kf(-2*R)} 0`}
  return `<svg class="klp-scene ${cls}" viewBox="${vb}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
    <pattern id="${id}p" patternUnits="userSpaceOnUse" width="260" height="260"><rect width="260" height="260" style="fill:var(--gold)"/><image href="assets/foil.jpg" width="260" height="260" preserveAspectRatio="none" opacity=".55" style="mix-blend-mode:overlay"/></pattern>
    <clipPath id="${id}w"><rect x="0" y="${wy+8}" width="${KLW}" height="${KLH-wy}"/></clipPath></defs>
    <g style="--fo:url(#${id}p)">
    <rect class="klp-water" x="0" y="${wy+6}" width="${KLW}" height="${KLH-wy}"/>
    <g clip-path="url(#${id}w)"><g class="klp-refl" transform="translate(0 ${2*wy+12}) scale(1 -1)">${far}${trees}</g><path class="f r" d="${rule}"/></g>
    ${far}${trees}${banks}
    <g class="klp-flies"><path d="${fd}"/><path class="rf" d="${fr}"/></g></g></svg>`};
/* skin ornaments, as masks */
const KL_ORN=K.uri(`<svg ${NS} viewBox="0 0 120 28"><g fill="none" stroke="#000" stroke-width="1"><path d="M2 20H44M76 20H118"/><path d="M46 20Q49 13 53 15Q56 8 60 9Q64 8 67 15Q71 13 74 20Q60 25 46 20Z"/><path d="M52 19Q55 15 58 16Q60 13 62 16Q65 15 68 19"/></g><circle cx="38" cy="14" r="1.3"/><circle cx="84" cy="12" r="1.6"/><circle cx="90" cy="16" r="1"/></svg>`);
const KL_RULE=K.uri(`<svg ${NS} viewBox="0 0 120 16" preserveAspectRatio="none"><g stroke="#000" stroke-width=".8"><path d="M0 2h54M58 2h62M0 5.5h30M33 5.5h87M0 9.6h70M74 9.6h46M0 14.4h120"/></g></svg>`);
const klVars=c=>`--tree:${c.tree};--far:${c.far};--water:${c.water};--mist:${c.mist};--fly:${c.fly||'#efe3a0'};--klorn:${KL_ORN};--klrule:${KL_RULE}`;
FAMILY({key:'kelip',name:'Kelip-kelip',meaning:'Mangrove fireflies',
  blurb:'A foil-on-midnight print of a mangrove river: berembang trees engraved in gold line over a deep ink, the water ruled like an engraving and the fireflies as tiny foil dots. The printed scene lifts away to open.',
  fonts:{d:"'Marcellus SC', serif",s:"'Bodoni Moda', serif",b:"'Bodoni Moda', serif"},ms:1500,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-kelip" style="${klVars(th.c)}"><i class="klp-sky"></i><i class="klp-frame"></i>
      <div class="klp-top">
        <p class="klp-k kicker reveal">${ev(o,L)}</p>
        <h1 class="klp-names reveal d1"><span class="klp-nm">${esc(n1)}</span><span class="klp-amp">&amp;</span><span class="klp-nm">${esc(n2)}</span></h1>
        <i class="klp-orn reveal d1"></i>
        <p class="klp-date reveal d2">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="klp-hj reveal d2">${esc(o.hijri)}</p>`:''}
        <p class="klp-ven reveal d2">${[t,o.venue].filter(Boolean).map(esc).join(' · ')}</p>
        <a class="klp-pill reveal d3" href="#" data-go="${o.x_rsvp?'rsvp':'when'}">${o.x_rsvp?(en?'Kindly reply':'Sahkan Kehadiran'):(en?'Event details':'Maklumat Majlis')}</a>
      </div><div class="klp-river">${klScene('pg',170,112,.4)}</div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-kelip" style="${klVars(th.c)}"><div class="klp-scrim"><i class="klp-sky"></i>${klScene()}<i class="klp-frame"></i>
      <div class="klp-foot">${guest?`<p class="klp-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="klp-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>
      <div class="klp-txt"><p class="klp-k">${ev(o,L)}</p><p class="klp-n"><span class="klp-nm">${esc(n1)}</span><span class="klp-amp">&amp;</span><span class="klp-nm">${esc(n2)}</span></p><p class="klp-d">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+klVars(th.c);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'hijau',n:'Hijau Malam',desc:'Night-green card, gold foil, pale-gold fireflies',c:{ground:'#0f1d18',sheet:'#13241e',ink:'#ece6cf',accent:'#e0c47c',gold:'#cfae62',pagefg:'#ece6cf',tree:'#08120e',far:'#172a23',water:'#0b1713',mist:'#a9bfae'}},
    {k:'nila',n:'Nila',desc:'Indigo card, gold foil',c:{ground:'#121633',sheet:'#171c3c',ink:'#e9e6f2',accent:'#dcc488',gold:'#cdb274',pagefg:'#e9e6f2',tree:'#0a0d22',far:'#1d2347',water:'#0d1128',mist:'#aab2d6'}},
    {k:'dakwat',n:'Dakwat',desc:'Ink-black card, warm gold foil',c:{ground:'#111113',sheet:'#18181b',ink:'#ede8dc',accent:'#e2c27a',gold:'#d2ae62',pagefg:'#ede8dc',tree:'#060607',far:'#1e1e22',water:'#0b0b0d',mist:'#a8a49a',fly:'#f3e7a6'}},
    {k:'ungu',n:'Ungu Malam',desc:'Plum card, pale gold foil',c:{ground:'#21132a',sheet:'#2a1a31',ink:'#f1e6ee',accent:'#e5c88e',gold:'#d4b174',pagefg:'#f1e6ee',tree:'#12081a',far:'#2f1c38',water:'#190d20',mist:'#c7adc8',fly:'#f6eaa8'}},
    {k:'teal',n:'Teal Dalam',desc:'Deep teal card, gold foil',c:{ground:'#0d2226',sheet:'#11292d',ink:'#e6eee8',accent:'#e0c47c',gold:'#cdae66',pagefg:'#e6eee8',tree:'#061416',far:'#133034',water:'#091a1d',mist:'#9fc3c0'}},
    {k:'arang',n:'Arang',desc:'Charcoal card, soft gold foil',c:{ground:'#1b1b1b',sheet:'#232323',ink:'#eeeae2',accent:'#dfc283',gold:'#c9aa6a',pagefg:'#eeeae2',tree:'#0e0e0e',far:'#272725',water:'#141414',mist:'#b4b0a6'}},
    {k:'biru',n:'Biru Malam',desc:'Navy card, warm gold foil',c:{ground:'#0e1a35',sheet:'#13203f',ink:'#e8ebf2',accent:'#e4c680',gold:'#d0b06a',pagefg:'#e8ebf2',tree:'#070f22',far:'#182749',water:'#0a142b',mist:'#a3b3d4',fly:'#f2eaa6'}},
    {k:'zaitun',n:'Zaitun Malam',desc:'Olive card, green-gold foil',c:{ground:'#1a1b10',sheet:'#222415',ink:'#eeebd6',accent:'#e1c97e',gold:'#ccb068',pagefg:'#eeebd6',tree:'#0d0e07',far:'#26281a',water:'#13140b',mist:'#bdbf9c',fly:'#ecf0a0'}},
  ]});
