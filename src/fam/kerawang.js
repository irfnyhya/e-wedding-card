/* kerawang: a panel of Kelantan cutwork (kerawang) in cotton voile, the kind sewn into the yoke of a baju kurung.
   Clove flowers, leaf sprays and eyelets are cut through the voile and edged in raised satin stitch, so the coloured
   silk lining shows in every hole. The hem is a deep scallop with a flower cut in each scallop and a gold thread binding.
   Cover: tap "Buka Jemputan" and the cutwork panel is lifted away upward like a yoke being lifted; the silk stays.
   Page: the silk lining full bleed with a smaller cutwork yoke card holding the names.
   Skin: voile cards with a scalloped, eyeleted hem over the silk; headings under a cut clove flower. */
const kF=v=>(+v).toFixed(1);
// a teardrop petal from (cx,cy) pointing at angle a (radians), starting r0 out, length len, half-width w
const kTear=(cx,cy,a,r0,len,w)=>{const c=Math.cos(a),s=Math.sin(a),P=(u,v)=>`${kF(cx+c*u-s*v)} ${kF(cy+s*u+c*v)}`;
  return `M${P(r0,0)}C${P(r0+len*.3,w)} ${P(r0+len*.8,w*.8)} ${P(r0+len,0)}C${P(r0+len*.8,-w*.8)} ${P(r0+len*.3,-w)} ${P(r0,0)}Z`};
// an almond leaf with its base at (x,y)
const kLeaf=(x,y,a,len,w)=>{const c=Math.cos(a),s=Math.sin(a),P=(u,v)=>`${kF(x+c*u-s*v)} ${kF(y+s*u+c*v)}`;
  return `M${P(0,0)}Q${P(len*.5,w)} ${P(len,0)}Q${P(len*.5,-w)} ${P(0,0)}Z`};
const kDot=(x,y,r)=>`M${kF(x-r)} ${kF(y)}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
// a clove flower (bunga cengkih): n teardrop petals round an eyelet
const kFlower=(x,y,n,len,w,r0,rot=-Math.PI/2)=>{let d=kDot(x,y,Math.max(1,r0*.55));for(let i=0;i<n;i++)d+=kTear(x,y,rot+i/n*Math.PI*2,r0,len,w);return d};
/* the cutwork: returns the cut holes (d), the embroidered (not cut) lines, and the outline of the voile.
   W x H box; hemY = where the scallops start (null = no hem, the panel fills the box); band = inset of the side borders */
function kCut(W,H,o){const {hemY,n=6,depth=30,band=24,rosY,rosR=1,top=true}=o;let holes='',lines='',outline;
  // side and top borders: clove flowers alternating with eyelet pairs, between two rows of running stitch
  const step=34,yEnd=(hemY||H)-(hemY?28:band);
  for(let y=(top?band:20);y<=yEnd;y+=step){holes+=kFlower(band,y,4,6.5,2.8,2.2,-Math.PI/4)+kFlower(W-band,y,4,6.5,2.8,2.2,-Math.PI/4);
    if(y+step/2<=yEnd)holes+=kDot(band,y+step/2-4,1.1)+kDot(band,y+step/2+4,1.1)+kDot(W-band,y+step/2-4,1.1)+kDot(W-band,y+step/2+4,1.1)}
  if(top)for(let x=band+step;x<=W-band-step*.6;x+=step){holes+=kFlower(x,band,4,6.5,2.8,2.2,-Math.PI/4);if(x+step/2<W-band-6)holes+=kDot(x+step/2-4,band,1.1)+kDot(x+step/2+4,band,1.1)}
  const i1=band-12,i2=band+12;
  lines+=`<path d="M${i1} ${hemY?hemY-8:H-i1}V${top?i1:0}${top?`H${W-i1}`:`M${W-i1} 0`}V${hemY?hemY-8:H-i1}" class="krw-run"/>`;
  lines+=`<path d="M${i2} ${hemY?hemY-26:H-i2}V${top?i2:0}${top?`H${W-i2}`:`M${W-i2} 0`}V${hemY?hemY-26:H-i2}" class="krw-run"/>`;
  if(hemY){// the hem: scallops, each with a six-petal flower and an arc of eyelets, and a vine of cut leaves above it
    const sw=W/n;let edge=`M${W} 0V${hemY}`;
    for(let i=n-1;i>=0;i--){const x0=(i+1)*sw,x1=i*sw,xm=(x0+x1)/2;edge+=`Q${kF(xm)} ${kF(hemY+depth*2)} ${kF(x1)} ${hemY}`;
      holes+=kFlower(xm,hemY+depth*.42,6,8.5,3.3,3);
      for(let k=1;k<6;k++){const t=k/6,bx=(1-t)*(1-t)*x0+2*t*(1-t)*xm+t*t*x1,by=(1-t)*(1-t)*hemY+2*t*(1-t)*(hemY+depth*2)+t*t*hemY;holes+=kDot(bx,by-7,1.15)}}
    outline=edge+`L0 0Z`;
    // the vine: an embroidered wavy stem with cut leaves either side
    let vine='',vy=hemY-16;for(let x=6;x<=W-6;x+=3){const y=vy+Math.sin(x/sw*Math.PI*2)*4;vine+=(x===6?'M':'L')+kF(x)+' '+kF(y)}
    lines+=`<path d="${vine}" class="krw-emb"/>`;
    for(let x=sw/4;x<W;x+=sw/2){const y=vy+Math.sin(x/sw*Math.PI*2)*4,up=Math.round(x/(sw/2)-.5)%2===0;holes+=kLeaf(x,y,up?-Math.PI/2+.55:Math.PI/2-.55,10,3.4)+kLeaf(x,y,up?-Math.PI/2-.55:Math.PI/2+.55,10,3.4)}
    lines+=`<path d="${edge.replace(/^M[^V]*V[^Q]*/,'M'+W+' '+hemY)}" class="krw-bind"/>`;
  }else outline=`M0 0H${W}V${H}H0Z`;
  if(o.vine){// an inner band: a wavy embroidered stem down each side and across the top, cut leaves and small flowers on it
    const vi=band+o.vine,per=44,amp=4.2,y1=(hemY||H)-50;
    const run=(len,pt)=>{let st='';for(let t=0;t<=len;t+=3){const [x,y]=pt(t,Math.sin(t/per*Math.PI*2)*amp);st+=(t?'L':'M')+kF(x)+' '+kF(y)}lines+=`<path d="${st}" class="krw-emb"/>`;
      for(let t=per/4;t<len-6;t+=per/2){const k=Math.round((t-per/4)/(per/2)),side=k%2?1:-1,[x,y]=pt(t,side*amp),[x2,y2]=pt(t+1,side*amp),a=Math.atan2(y2-y,x2-x);
        holes+=kLeaf(x,y,a+side*.9,11,3.6)+kLeaf(x,y,a+side*2.1,9,3)}
      for(let t=per*.75;t<len-10;t+=per){const [x,y]=pt(t,0);holes+=kDot(x,y,1.4)}};
    run(y1-vi,(t,w)=>[vi+w,vi+t]);run(y1-vi,(t,w)=>[W-vi-w,vi+t]);if(top)run(W-2*vi-40,(t,w)=>[vi+20+t,vi+w]);
    [[vi,vi],[W-vi,vi]].forEach(([x,y])=>holes+=kFlower(x,y,6,7.5,3,2.6))}
  if(o.sprays)o.sprays.forEach(([x,y])=>[1,-1].forEach(s=>{// a corner spray: a curved stem with leaves and a flower at its tip
    const xx=s>0?x:W-x;lines+=`<path d="M${kF(xx)} ${kF(y)}c${kF(s*8)} -10 ${kF(s*20)} -14 ${kF(s*34)} -12" class="krw-emb"/>`;
    holes+=kLeaf(xx+s*10,y-6,s>0?-1.9:-1.24,12,3.6)+kLeaf(xx+s*18,y-10,s>0?-.35:Math.PI+.35,12,3.6)+kLeaf(xx+s*24,y-12,s>0?-1.7:-1.44,10,3.2)+kFlower(xx+s*38,y-12,5,7,3,2.6)}));
  let rh='',rl='';if(rosY!=null){// a rosette: eight large petals, eight small ones between, a ring of eyelets, and a leaf spray each side
    const cx=W/2,R=rosR;rh+=kDot(cx,rosY,4.5*R);
    for(let i=0;i<8;i++){const a=-Math.PI/2+i/8*Math.PI*2;rh+=kTear(cx,rosY,a,9*R,24*R,8.5*R)+kTear(cx,rosY,a+Math.PI/8,10*R,13*R,4*R)}
    K.ring(16,43*R,cx,rosY).forEach(([x,y])=>rh+=kDot(x,y,1.3*R));
    rl+=`<circle cx="${cx}" cy="${rosY}" r="${kF(38*R)}" class="krw-emb"/><circle cx="${cx}" cy="${rosY}" r="${kF(48*R)}" class="krw-run"/>`;
    const Q=Math.min(R,1)*.86;[-1,1].forEach(s=>{let st=`M${kF(cx+s*52*R)} ${rosY}`;st+=`C${kF(cx+s*(52*R+28*Q))} ${kF(rosY-14*R)} ${kF(cx+s*(52*R+52*Q))} ${kF(rosY+12*R)} ${kF(cx+s*(52*R+80*Q))} ${kF(rosY-4*R)}`;rl+=`<path d="${st}" class="krw-emb"/>`;
      [[14,-6,-1],[30,-4,1],[46,2,-1],[62,4,1],[76,-3,-1]].forEach(([dx,dy,u])=>{rh+=kLeaf(cx+s*(52*R+dx*Q),rosY+dy*R,s>0?(u<0?-1.05:1.05)-.15:Math.PI+(u<0?1.05:-1.05)+.15,12*R,3.6*R)});
      rh+=kFlower(cx+s*(52*R+88*Q),rosY-5*R,5,6*R,2.6*R,2.2*R)})}
  return {holes,lines,outline,rh,rl}}
const kSvgMask=(W,H,c)=>K.uri(`<svg ${NS} viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path fill="#fff" fill-rule="evenodd" d="${c.outline}${c.holes}"/></svg>`);
const kRosMask=(W,H,c)=>K.uri(`<svg ${NS} viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path fill="#fff" d="${c.rh}"/></svg>`);
const kStitch=(W,H,c,cls)=>`<svg class="krw-st ${cls||''}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
  <path d="${c.holes}" class="krw-edge-s"/><path d="${c.holes}" class="krw-edge"/>${c.lines}
  <g class="krw-ros"><path d="${c.rh}" class="krw-edge-s"/><path d="${c.rh}" class="krw-edge"/>${c.rl}</g></svg>`;
let kCov=null,kPg=null;
const kCover=()=>kCov||(kCov=(()=>{const c=kCut(390,760,{hemY:566,n:6,depth:30,band:24,rosY:124,rosR:1.18,vine:30,sprays:[[74,522]]});return {m:kSvgMask(390,760,c),r:kRosMask(390,760,c),s:kStitch(390,760,c)}})());
const kPage=()=>kPg||(kPg=(()=>{const c=kCut(330,640,{hemY:546,n:5,depth:26,band:20,rosY:86,rosR:.84,vine:24});return {m:kSvgMask(330,640,c),r:kRosMask(330,640,c),s:kStitch(330,640,c)}})());
// a single cut clove flower and a scalloped eyelet hem, for the skin
const K_CLOVE=K.uri(`<svg ${NS} viewBox="-20 -20 40 40"><path fill-rule="evenodd" d="${kFlower(0,0,4,14,6,3.4,-Math.PI/4)}${kDot(-17,0,1.6)}${kDot(17,0,1.6)}"/></svg>`);
const kRun=(o)=>o.lang==='en';
FAMILY({key:'kerawang',name:'Kerawang',meaning:'Kelantan cutwork',
  blurb:'A panel of cotton voile cut with clove flowers, leaves and eyelets in raised satin stitch, the silk lining glowing through every hole. The cutwork lifts away to open.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Pinyon Script', cursive",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=kRun(o),p=kPage();
    return `<section class="page pg-kerawang" style="--nm:${th.c.nm};--lt:${th.c.lt};--ln:${th.c.ln||th.c.accent}"><i class="krw-silk"></i>
      <div class="krw-yoke reveal"><i class="krw-voile" style="--km:${p.m};--kr:${p.r}"></i>${p.s}
        <div class="krw-ytxt">
          <p class="krw-k kicker">${ev(o,L)}</p>
          <h1 class="krw-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
          <p class="krw-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="krw-hj">${esc(o.hijri)}</p>`:''}
          ${o.venue?`<p class="krw-ven">${esc(o.venue)}</p>`:''}
        </div>
        <a class="krw-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=kRun(o),c=kCover();
    return `<div class="cover cv-kerawang" style="--nm:${th.c.nm};--lt:${th.c.lt};--ln:${th.c.ln||th.c.accent}"><i class="krw-silk"></i>
      <div class="krw-panel"><i class="krw-voile" style="--km:${c.m};--kr:${c.r}"></i>${c.s}
        <div class="krw-txt">
          <p class="krw-k">${ev(o,L)}</p>
          <p class="krw-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>
          <p class="krw-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p>
          ${o.venue?`<p class="krw-ven">${esc(o.venue)}</p>`:''}
        </div></div>
      <div class="krw-foot">${guest?`<p class="krw-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="krw-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.setProperty('--krwclove',K_CLOVE);el.style.setProperty('--nm',th.c.nm);el.style.setProperty('--lt',th.c.lt);el.style.setProperty('--ln',th.c.ln||th.c.accent);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'jambu',n:'Jambu',desc:'White voile on a rose silk lining',c:{ground:'#9e4c60',sheet:'#fcf9f4',ink:'#3d2a30',accent:'#c26c7e',gold:'#c4a26a',pagefg:'#fff7f4',nm:'#8e3a4f',lt:'#fff8f5'}},
    {k:'laut',n:'Laut',desc:'Ivory voile on a deep teal lining',c:{ground:'#164c4c',sheet:'#f9f4e8',ink:'#1f2e2e',accent:'#1f6b6b',gold:'#c2a15e',pagefg:'#f4efe2',nm:'#1b5f5f',lt:'#f6f1e4'}},
    {k:'marun',n:'Marun',desc:'Cream voile on a maroon lining',c:{ground:'#4c141e',sheet:'#f7f0e0',ink:'#3a2124',accent:'#6e1f2b',gold:'#c9a35a',pagefg:'#f6eadb',nm:'#6e1f2b',lt:'#f7ecdc'}},
    {k:'nila',n:'Nila',desc:'White voile on a navy lining',c:{ground:'#172443',sheet:'#fbfbf8',ink:'#1e2638',accent:'#24385f',gold:'#c5a868',pagefg:'#eef0f5',nm:'#24385f',lt:'#eff1f6'}},
    {k:'sage',n:'Sage',desc:'Pearl voile on a sage lining',c:{ground:'#5c6b55',sheet:'#f8f7f1',ink:'#2c3328',accent:'#4d5e45',ln:'#3e4c38',gold:'#a89259',pagefg:'#fafaf3',nm:'#4b5a44',lt:'#fbfbf5'}},
    {k:'ungu',n:'Ungu',desc:'Blush voile on a plum lining',c:{ground:'#3f1d35',sheet:'#f9eeeb',ink:'#36222f',accent:'#5d2d4f',gold:'#c19c6a',pagefg:'#f7e9ea',nm:'#5d2d4f',lt:'#f9ecec'}},
    {k:'kunyit',n:'Kunyit',desc:'Ecru voile on a turmeric lining',c:{ground:'#7a5913',sheet:'#f6f0e1',ink:'#3a2e18',accent:'#866214',ln:'#c99a2e',gold:'#9c762a',pagefg:'#fff8e8',nm:'#7d5c14',lt:'#2e2410'}},
    {k:'hitam',n:'Hitam',desc:'White voile on a black lining',c:{ground:'#0f0f11',sheet:'#faf9f6',ink:'#1d1d1f',accent:'#1c1c1f',gold:'#c6a76a',pagefg:'#f1efe9',nm:'#1d1d1f',lt:'#f1efe9'}},
  ]});
