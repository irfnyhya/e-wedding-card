/* kelip (round 11c): kelip-kelip, the fireflies of the Selangor river mangroves, as a conventional Malaysian card.
   Pale dawn or dusk paper in the middle, holding only the type; the mangrove is the border. A berembang bough reaches in
   over each top corner with a few fireflies in its leaves, and along the foot the river: the tree line, two trees leaning
   in from the banks, the water ruled like an engraving, all in soft tints of one colour with a fine engraved line. The
   fireflies are small gold dots with a soft glow. Names in Parisienne, everything else in Cormorant Garamond.
   Cover: kicker, names, date and the guest line on plain paper; "Buka Jemputan" lifts the printed card away.
   Ambient: the fireflies pulse together, slowly. Night colourways stay as alternates further down the list.
   Page: the same frame on one screen (kicker, names, date row, venue); the photo, Hijri date, time and button below.
   Skin: paper cards with a fine double rule, spaced capitals over a small leaf-mass ornament, a water ruling at the foot. */
needFont('Parisienne');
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
/* a bough reaching in from off the card: a limb that sags and forks, ragged leaf clusters hanging along its outer half,
   a few hanging strands with a fruit, fireflies in the outer leaves */
const klBough=(seed,x0,y0,dir,reach,drop,flyOn,flies)=>{const r=rng(seed),ex=x0+dir*reach,ey=y0+drop,cl=[];let strands='';
  const P=[[x0,y0],[x0+dir*reach*.34,y0-8],[x0+dir*reach*.72,y0+drop*.2],[ex,ey]];
  const d=`M${kf(x0)} ${kf(y0)}C${kf(P[1][0])} ${kf(P[1][1])} ${kf(P[2][0])} ${kf(P[2][1])} ${kf(ex)} ${kf(ey)}q${kf(dir*8)} ${kf(4)} ${kf(dir*10)} ${kf(14)}`;
  const [fx,fy]=klBez(P,.42),fex=fx+dir*reach*.32,fey=fy+drop*.9+26;
  const fd=`M${kf(fx)} ${kf(fy)}Q${kf(fx+dir*reach*.2)} ${kf(fy+4)} ${kf(fex)} ${kf(fey)}`;
  for(let t=.22;t<=1.001;t+=.055+r()*.04){const [px,py]=klBez(P,t),o=t>.55;cl.push([px+(r()-.5)*10,py-3-r()*6,6+r()*5,4.2+r()*2.4,o]);if(r()<.8)cl.push([px+(r()-.5)*12,py+4+r()*7,5.5+r()*4.5,4+r()*2.2,o])}
  for(let t=.2;t<=1.001;t+=.16){cl.push([fx+(fex-fx)*t+(r()-.5)*9,fy+(fey-fy)*t+(r()-.5)*8,5.5+r()*4.5,4+r()*2.2,t>.45])}
  for(let q=0;q<4;q++)cl.push([ex+dir*(8-q*1.5)+(r()-.5)*6,ey+2+q*6.5,6-q*.6+r()*2,4+r()*1.6,true]);
  for(let q=0;q<3;q++){const [px,py]=klBez(P,.45+q*.22),L=9+r()*13;strands+=`M${kf(px)} ${kf(py+5)}q${kf((r()-.5)*3)} ${kf(L/2)} ${kf((r()-.5)*2)} ${kf(L)}M${kf(px-1.8)} ${kf(py+L+6.2)}a1.8 1.3 0 1 0 3.6 0a1.8 1.3 0 1 0 -3.6 0`}
  cl.sort((a,b)=>a[1]-b[1]);
  return `<path class="t l" d="${d}" style="stroke-width:3"/><path class="t l" d="${fd}" style="stroke-width:1.8"/><path class="f s" d="${d}${fd}${strands}"/>`+cl.map(([cx,cy,cw,ch,o])=>klLeaf(r,cx,cy,cw,ch,flyOn&&o&&r()<.35?1:0,flies)).join('')};
const klFlies=(id,flies,extra='')=>{let fd='',fg='';flies.forEach(([x,y,R])=>{R=Math.min(R,1.6);fd+=`M${kf(x-R)} ${kf(y)}a${kf(R)} ${kf(R)} 0 1 0 ${kf(2*R)} 0a${kf(R)} ${kf(R)} 0 1 0 ${kf(-2*R)} 0`;
    const G=R*2.6;fg+=`M${kf(x-G)} ${kf(y)}a${kf(G)} ${kf(G)} 0 1 0 ${kf(2*G)} 0a${kf(G)} ${kf(G)} 0 1 0 ${kf(-2*G)} 0`});
  return `<g class="klp-flies"><path class="g" d="${fg}" filter="url(#${id}b)"/><path class="d" d="${fd}"/>${extra}</g>`};
const klDefs=id=>`<filter id="${id}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
  <pattern id="${id}p" patternUnits="userSpaceOnUse" width="260" height="260"><rect width="260" height="260" style="fill:var(--line)"/><image href="assets/foil.jpg" width="260" height="260" preserveAspectRatio="none" style="opacity:var(--foilo);mix-blend-mode:overlay"/></pattern>`;
/* the top border: two boughs over the corners */
const klCrest=(cls='')=>{const id='klp'+(++klN),flies=[];
  const g=klBough(7,-14,34,1,150,30,true,flies)+klBough(9,KLW+14,22,-1,112,24,true,flies);
  return `<svg class="klp-crest ${cls}" viewBox="0 0 ${KLW} 150" preserveAspectRatio="xMidYMin meet" aria-hidden="true"><defs>${klDefs(id)}</defs><g style="--fo:url(#${id}p)">${g}${klFlies(id,flies)}</g></svg>`};
/* the river along the foot: a dusk wash, the far tree line, two trees leaning in from the banks, the ruled water */
const klBand=(cls='',H=250,wy=178,sc=1)=>{const id='klp'+(++klN),r=rng(41),tf=[];
  const far=`<path class="t2" d="M96 ${wy}V${wy-10}C130 ${wy-16} 156 ${wy-8} 186 ${wy-13}S236 ${wy-8} 262 ${wy-14}S290 ${wy-12} 300 ${wy-10}V${wy}Z"/>
    <path class="f h" d="M96 ${wy-10}C130 ${wy-16} 156 ${wy-8} 186 ${wy-13}S236 ${wy-8} 262 ${wy-14}S290 ${wy-12} 300 ${wy-10}"/>
    ${klClump(rng(3),150,wy-10,34,9,0,tf)}${klClump(rng(4),196,wy-12,26,8,0,tf)}${klClump(rng(5),238,wy-13,30,9,0,tf)}`;
  const trees=klTree(16,wy+6,150*sc,108*sc,16*sc,3,true,tf)+klTree(-34,wy+10,118*sc,80*sc,6*sc,17,false,tf)+klTree(376,wy+6,140*sc,100*sc,-16*sc,5,true,tf)+klTree(428,wy+8,112*sc,80*sc,-6*sc,11,false,tf);
  // the trees light a firefly in every outer leaf cluster; a few are enough on a pale card
  const flies=tf.filter((f,i)=>i%4===0);
  const banks=`<path class="t" d="M0 ${wy+9}C30 ${wy-3} 76 ${wy-1} 112 ${wy+7}L112 ${wy+13}H0Z M${KLW} ${wy+9}C${KLW-30} ${wy-4} ${KLW-74} ${wy-2} ${KLW-104} ${wy+7}L${KLW-104} ${wy+13}H${KLW}Z"/>
    <path class="f h" d="${klRoots(2,108,wy+7,2)}${klRoots(KLW-100,KLW,wy+7,6)}M0 ${wy+9}C30 ${wy-3} 76 ${wy-1} 112 ${wy+7}M${KLW} ${wy+9}C${KLW-30} ${wy-4} ${KLW-74} ${wy-2} ${KLW-104} ${wy+7}"/>`;
  let rule='';for(let i=0;i<40;i++){const y=wy+12+i*2.8+i*i*.07;if(y>H)break;let x=-4;while(x<KLW){const L=18+r()*90;rule+=`M${kf(x)} ${kf(y)}h${kf(L)}`;x+=L+2+r()*(4+i*.3)}}
  let fr='';flies.forEach(([x,y,R])=>{if(y>wy-120&&r()<.5){const ry=2*wy+10-y;fr+=`M${kf(x-R*1.6)} ${kf(ry)}h${kf(R*3.2)}`}});
  for(let i=0;i<7;i++)flies.push([120+r()*150,wy-6-r()*34,.8+r()*.5]);
  return `<svg class="klp-band ${cls}" viewBox="0 0 ${KLW} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${klDefs(id)}
    <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--wash);stop-opacity:0"/><stop offset=".55" style="stop-color:var(--wash);stop-opacity:.75"/><stop offset="1" style="stop-color:var(--wash);stop-opacity:1"/></linearGradient>
    <clipPath id="${id}w"><rect x="0" y="${wy+8}" width="${KLW}" height="${H-wy}"/></clipPath></defs>
    <g style="--fo:url(#${id}p)">
    <rect x="0" y="${wy-110}" width="${KLW}" height="118" fill="url(#${id}g)"/>
    <rect class="klp-water" x="0" y="${wy+6}" width="${KLW}" height="${H-wy}"/>
    <g clip-path="url(#${id}w)"><g class="klp-refl" transform="translate(0 ${2*wy+12}) scale(1 -1)">${far}${trees}</g><path class="f r" d="${rule}"/></g>
    ${far}${trees}${banks}
    ${klFlies(id,flies,`<path class="rf" d="${fr}"/>`)}</g></svg>`};
/* skin ornaments, as masks */
const KL_ORN=K.uri(`<svg ${NS} viewBox="0 0 120 28"><g fill="none" stroke="#000" stroke-width="1"><path d="M2 20H44M76 20H118"/><path d="M46 20Q49 13 53 15Q56 8 60 9Q64 8 67 15Q71 13 74 20Q60 25 46 20Z"/><path d="M52 19Q55 15 58 16Q60 13 62 16Q65 15 68 19"/></g><circle cx="38" cy="14" r="1.3"/><circle cx="84" cy="12" r="1.6"/><circle cx="90" cy="16" r="1"/></svg>`);
const KL_RULE=K.uri(`<svg ${NS} viewBox="0 0 120 16" preserveAspectRatio="none"><g stroke="#000" stroke-width=".8"><path d="M0 2h54M58 2h62M0 5.5h30M33 5.5h87M0 9.6h70M74 9.6h46M0 14.4h120"/></g></svg>`);
const klVars=c=>`--tree:${c.tree};--far:${c.far};--water:${c.water};--wash:${c.wash};--line:${c.line};--foilo:${c.foilo};--fly:${c.fly};--glow:${c.glow};--lab:${c.lab};--glo:${c.glo||.4};--papo:${c.papo||.4};--klorn:${KL_ORN};--klrule:${KL_RULE}`;
/* the date row: day | big date | month year */
const klRow=o=>{const d=new Date((o.date||'')+'T00:00:00'),l=o.lang==='en'?'en':'ms';if(isNaN(d))return '';
  return `<div class="klp-row"><span>${DAYS[l][d.getDay()]}</span><b>${d.getDate()}</b><span>${MONTHS[l][d.getMonth()]} ${d.getFullYear()}</span></div>`};
FAMILY({key:'kelip',name:'Kelip-kelip',meaning:'Mangrove fireflies',
  blurb:'Pale dawn paper framed by a mangrove river: berembang boughs over the top corners, the tree line and ruled water along the foot, fireflies as small gold dots; the names in a flowing script. The printed card lifts away to open.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Parisienne', cursive",b:"'Cormorant Garamond', serif"},ms:1500,
  page(o,th,L){const [n1,n2]=coverNames(o);
    return `<section class="page pg-kelip" style="${klVars(th.c)}"><i class="klp-sky"></i>
      <div class="klp-first">${klCrest('pg')}<i class="klp-frame"></i>
        <div class="klp-top">
          <p class="klp-k kicker reveal">${ev(o,L)}</p>
          <h1 class="klp-names reveal d1"><span class="klp-nm">${esc(n1)}</span><span class="klp-amp">&amp;</span><span class="klp-nm">${esc(n2)}</span></h1>
          <div class="reveal d2">${klRow(o)}</div>
          ${o.venue?`<p class="klp-ven reveal d2">${esc(o.venue)}</p>`:''}
        </div>
        <div class="klp-river">${klBand('pg',230,166,.86)}</div>
      </div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-kelip" style="${klVars(th.c)}"><div class="klp-scrim"><i class="klp-sky"></i>${klCrest()}<div class="klp-cband">${klBand()}</div><i class="klp-frame"></i>
      <div class="klp-foot">${guest?`<p class="klp-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="klp-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>
      <div class="klp-txt"><p class="klp-k">${ev(o,L)}</p><p class="klp-n"><span class="klp-nm">${esc(n1)}</span><span class="klp-amp">&amp;</span><span class="klp-nm">${esc(n2)}</span></p><p class="klp-d">${esc(fmtDate(o.date,o.lang))}</p></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+klVars(th.c);const sc=$('.scroller',el),pg=$('.pg-kelip',el),sh=$('.sheet',el);
    // below the first screen, as the first card: the couple's photo, the Hijri date, the time and the button
    if(pg&&sh){const en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
      sh.insertAdjacentHTML('afterbegin',`<section class="sec klp-lead" data-s="photo">
        <i class="klp-orn"></i>${o.hijri?`<p class="klp-hj">${esc(o.hijri)}</p>`:''}${t?`<p class="klp-time"><small>${en?'Time':'Masa'}</small>${esc(t)}</p>`:''}
        <a class="klp-pill" href="#" data-go="${o.x_rsvp?'rsvp':'when'}">${o.x_rsvp?(en?'Kindly reply':'Sahkan Kehadiran'):(en?'Event details':'Maklumat Majlis')}</a></section>`);
      const ph=$('.couple-ph.front',pg),ld=$('.klp-lead',sh);if(ph&&ld){ph.classList.add('klp-ph');ld.prepend(ph)}}
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'hijau',n:'Hijau Subuh',desc:'Ivory dawn paper, sage mangrove, gold fireflies',c:{ground:'#f3f0e6',sheet:'#faf8f1',ink:'#34402f',accent:'#3d5642',gold:'#a8894c',pagefg:'#34402f',lab:'#5b6a52',
      tree:'#d6dece',far:'#e2e7da',water:'#e9eee3',wash:'#f1e2cc',line:'#7e917a',foilo:.18,fly:'#c3922c',glow:'#f0cf72'}},
    {k:'ungu',n:'Ungu Senja',desc:'Lavender dusk paper, rose sky, gold fireflies',c:{ground:'#f4eef1',sheet:'#fbf7f9',ink:'#3f3343',accent:'#5a3d5e',gold:'#ad8b69',pagefg:'#3f3343',lab:'#6b5770',
      tree:'#e0d5e1',far:'#e9e1ea',water:'#ede6ef',wash:'#f2d9d4',line:'#8f7a96',foilo:.18,fly:'#c39032',glow:'#f0cf7a'}},
    {k:'biru',n:'Biru Subuh',desc:'Powder-blue dawn, peach sky, gold fireflies',c:{ground:'#edf1f4',sheet:'#f8fafb',ink:'#2c3946',accent:'#30506d',gold:'#a38b60',pagefg:'#2c3946',lab:'#55687a',
      tree:'#d3dde6',far:'#e0e7ed',water:'#e5ecf1',wash:'#f3e2d0',line:'#7891a6',foilo:.18,fly:'#c29234',glow:'#f0d07c'}},
    {k:'zaitun',n:'Zaitun Senja',desc:'Champagne paper, olive mangrove, amber dusk',c:{ground:'#f5efe1',sheet:'#fbf7ec',ink:'#3c3925',accent:'#565026',gold:'#a6873c',pagefg:'#3c3925',lab:'#6b6540',
      tree:'#e2ddc4',far:'#ebe6d2',water:'#eee9d8',wash:'#f2d9bb',line:'#978c5c',foilo:.18,fly:'#bb8a26',glow:'#efc96c'}},
    {k:'teal',n:'Teal Malam',desc:'Deep teal night, gold foil, pale-gold fireflies',c:{ground:'#0d2226',sheet:'#11292d',ink:'#e6eee8',accent:'#ecd59a',gold:'#cdae66',pagefg:'#e6eee8',lab:'#e3cf98',
      tree:'#0a1b1e',far:'#133034',water:'#091a1d',wash:'#163a3e',line:'#cdae66',foilo:.55,glo:.75,papo:.6,fly:'#f3e7a6',glow:'#f0dc8a'}},
    {k:'nila',n:'Nila Malam',desc:'Indigo night, gold foil',c:{ground:'#121633',sheet:'#171c3c',ink:'#e9e6f2',accent:'#e8d39c',gold:'#cdb274',pagefg:'#e9e6f2',lab:'#e2cf9e',
      tree:'#0c1027',far:'#1d2347',water:'#0d1128',wash:'#232a55',line:'#cdb274',foilo:.55,glo:.75,papo:.6,fly:'#f3e9b0',glow:'#efdc8e'}},
    {k:'dakwat',n:'Dakwat',desc:'Ink-black night, warm gold foil',c:{ground:'#111113',sheet:'#18181b',ink:'#ede8dc',accent:'#ead09a',gold:'#d2ae62',pagefg:'#ede8dc',lab:'#e2c88e',
      tree:'#0a0a0b',far:'#1e1e22',water:'#0b0b0d',wash:'#24242a',line:'#d2ae62',foilo:.55,glo:.75,papo:.6,fly:'#f3e7a6',glow:'#efd98a'}},
    {k:'arang',n:'Arang',desc:'Charcoal night, soft gold foil',c:{ground:'#1b1b1b',sheet:'#232323',ink:'#eeeae2',accent:'#e9d29e',gold:'#c9aa6a',pagefg:'#eeeae2',lab:'#e0c993',
      tree:'#121212',far:'#272725',water:'#141414',wash:'#2e2d2a',line:'#c9aa6a',foilo:.55,glo:.75,papo:.6,fly:'#f3e7a6',glow:'#eed88c'}},
  ]});
