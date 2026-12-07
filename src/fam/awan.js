/* awan (round 13, redrawn): Awan Larat, the continuous scrolling cloud-vine of Malay woodcarving and songket.
   One stem runs in a slow wave and never breaks; in every bay of the wave a branch springs from it and winds into a
   spiral, and from each spiral a smaller counter-curl springs the other way, with a pointed leaf at the fork.
   Each stem is drawn as a carved ribbon: a body of lacquer, a fine gilt edge and an incised groove down its middle
   (two masks: the body in --abody, the lines in --aline). Two layouts, each light and dark:
     jalur    the scroll runs straight across the card in two bands, a deep one at the head and a narrow one under the
              names, bleeding off both edges as if the carving went on;
     bingkai  the scroll runs right round the card as its frame, one closed line turning the four corners, the wording
              inside it.
   Type: the names in Parisienne, the rest in Cormorant Garamond; the event title in italic.
   Opening: the carving draws back as the wording fades (the scroll scales up a little and fades, 1.2 s).
   Skin: sheet cards edged with a fine gilt rule, each heading over a short length of the scroll. */
needFont('Parisienne');
needFont('Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600');
const aF=n=>(+n).toFixed(1);
/* a log spiral in (u,v) from P round centre C; dir +1 clockwise; `turns` turns, the radius shrinking to q of the start */
const awSpir=(pu,pv,cu,cv,dir,turns,q)=>{const a0=Math.atan2(pv-cv,pu-cu),r0=Math.hypot(pu-cu,pv-cv),T=turns*2*Math.PI,k=-Math.log(q)/T,n=Math.ceil(T*r0/5+30),pts=[];
  for(let i=0;i<=n;i++){const t=T*i/n,r=r0*Math.exp(-k*t),a=a0+dir*t;pts.push([cu+Math.cos(a)*r,cv+Math.sin(a)*r])}return pts};
/* a curl from (u,v) heading th: curvature grows from k0 to k1 over length L */
const awCurl=(u,v,th,L,k0,k1,dir)=>{const pts=[[u,v]],n=Math.ceil(L/1.2),ds=L/n,r=Math.log(k1/k0);
  for(let i=0;i<n;i++){th+=dir*k0*Math.exp(r*(i+.5)/n)*ds;u+=Math.cos(th)*ds;v+=Math.sin(th)*ds;pts.push([u,v])}return pts};
const awAng=(p,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)];return Math.atan2(b[1]-a[1],b[0]-a[0])};
/* a carved ribbon along xy points, half-width h0 tapering to h1: outline, groove, and the knob at its end */
const awRib=(p,h0,h1,knob=1)=>{const L=[],R=[],n=p.length-1;p.forEach(([x,y],i)=>{const th=awAng(p,i),h=h0+(h1-h0)*i/n,nx=-Math.sin(th),ny=Math.cos(th);L.push([x+nx*h,y+ny*h]);R.push([x-nx*h,y-ny*h])});
  const pt=q=>aF(q[0])+' '+aF(q[1]),e=p[n];
  return {d:'M'+L.map(pt).join('L')+'L'+R.reverse().map(pt).join('L')+'Z',g:n>8?'M'+p.slice(3,n-3).map(pt).join('L'):'',k:knob?`<circle cx="${aF(e[0])}" cy="${aF(e[1])}" r="${aF(Math.max(h1*1.5,1.1))}"/>`:''}};
/* a pointed leaf at (x,y) along angle a */
const awLeaf=(x,y,a,L,W)=>{const c=Math.cos(a),s=Math.sin(a),px=-s,py=c,mx=x+c*L*.42,my=y+s*L*.42,tx=x+c*L,ty=y+s*L;
  return `M${aF(x)} ${aF(y)}Q${aF(mx+px*W)} ${aF(my+py*W)} ${aF(tx)} ${aF(ty)}Q${aF(mx-px*W*.3)} ${aF(my-py*W*.3)} ${aF(x)} ${aF(y)}Z`};
/* the running scroll over u in [u0,u1], wavelength lam, amplitude A, mapped to xy by map(u,v).
   Returns the two masks' contents: body (fills) and line (edges, grooves, knobs, leaves). */
function awScroll(u0,u1,lam,A,h,map,o={}){const S1=o.s1??.3,C1=o.c1??.1,TU=o.tu??1.55,Q=o.q??.13,sub=o.sub??1;
  const stemAt=u=>A*Math.cos(2*Math.PI*u/lam),rib=[],lv=[];
  const toXY=p=>p.map(([u,v])=>map(u,v));
  {const p=[];for(let u=u0;u<=u1+.01;u+=1.5)p.push([u,stemAt(u)]);rib.push(awRib(toXY(p),h,h,0))}
  for(let i=Math.floor(u0/lam)-1;i*lam<=u1+lam;i++){const b=i*lam;
    for(const [sx,cu,cv,d] of [[S1,.5,C1,1],[S1+.5,1,-C1,-1]]){const su=b+sx*lam,sp=awSpir(su,stemAt(su),b+cu*lam,A*cv,d,TU,Q);
      if(Math.max(...sp.map(q=>q[0]))<u0-lam*.1||Math.min(...sp.map(q=>q[0]))>u1+lam*.1)continue;
      rib.push(awRib(toXY(sp),h*.86,h*.24));
      if(sub){const j=Math.round(sp.length*(o.sj??.2)),[bu,bv]=sp[j],c=awCurl(bu,bv,awAng(sp,j),lam*(o.sl??.32),.02,.5,-d);rib.push(awRib(toXY(c),h*.58,h*.2))}
      // the pointed leaf at the fork, pointing on along the stem on the outer side
      {const [x0,y0]=map(su,stemAt(su)),[x1,y1]=map(su+3,stemAt(su+3)),a=Math.atan2(y1-y0,x1-x0)-d*.55;if(o.leaf!==0)lv.push(awLeaf(x0,y0,a,h*4,h*.9))}}}
  const D=rib.map(r=>r.d).join('');
  return {body:`<path d="${D}${lv.join('')}"/>`,
    line:`<g fill="none" stroke="#000" stroke-linejoin="round" stroke-linecap="round"><path d="${D}" stroke-width="${aF(Math.max(.6,h*.2))}"/>${h>=3?`<path d="${rib.map(r=>r.g).join('')}" stroke-width="${aF(h*.1)}"/>`:''}</g><path d="${lv.join('')}"/>${rib.map(r=>r.k).join('')}`}}
const awMasks=(vb,s)=>({b:K.uri(`<svg ${NS} viewBox="${vb}"><g fill="#000">${s.body}</g></svg>`),l:K.uri(`<svg ${NS} viewBox="${vb}">${s.line}</svg>`)});
/* jalur: a straight band, one wavelength per tile (the tile repeats across, the joins fall on the crests) */
const awBand=(lam,A,h,H,o)=>({...awMasks(`0 ${-H/2} ${lam} ${H}`,awScroll(0,lam,lam,A,h,(u,v)=>[u,v],o)),w:lam,h:H});
const awTop=awBand(230,30,3.4,150,{c1:.12,tu:1.6}),awMid=awBand(150,14,2,74,{c1:.1,tu:1.5,sl:.3,leaf:0}),awSmall=awBand(100,9,1.6,52,{tu:1.45,sl:.3,leaf:0,sub:0});
/* bingkai: the scroll round a rounded rectangle 390 x 760, inset m, corner radius R; u runs clockwise from the top-left
   straight, v is measured inward */
const awFrame=(()=>{const W=390,H=760,m=34,R=58,sx=W-2*m-2*R,sy=H-2*m-2*R,q=Math.PI*R/2,P=2*sx+2*sy+4*q;
  const seg=[['l',m+R,m,1,0,sx],['a',W-m-R,m+R,-Math.PI/2,q],['l',W-m,m+R,0,1,sy],['a',W-m-R,H-m-R,0,q],['l',W-m-R,H-m,-1,0,sx],['a',m+R,H-m-R,Math.PI/2,q],['l',m,H-m-R,0,-1,sy],['a',m+R,m+R,Math.PI,q]];
  const map=(u,v)=>{u=((u%P)+P)%P;for(const s of seg){const len=s[0]==='l'?s[5]:s[4];if(u<=len+1e-6){
      if(s[0]==='l'){const [,x,y,dx,dy]=s;return [x+dx*u-dy*v,y+dy*u+dx*v]}
      const [,cx,cy,a0]=s,a=a0+u/R;return [cx+Math.cos(a)*(R-v),cy+Math.sin(a)*(R-v)]}
    u-=len}return [m,m]};
  const lam=P/Math.round(P/150);
  return awMasks(`0 0 ${W} ${H}`,awScroll(0,P,lam,10,2.2,map,{c1:.1,tu:1.5,q:.14,sl:.3,leaf:0}))})();
const awLay=th=>th.c.lay||'jalur';
const awDark=c=>parseInt(c.ground.slice(1,3),16)<110;
const awV=c=>`--pbl:${awDark(c)?'multiply':'soft-light'};--abody:${c.body};--aline:${c.line};--anm:${c.nm};--alab:${c.lab};--aln:${c.line};
  --atb:${awTop.b};--atl:${awTop.l};--atw:${awTop.w}px;--amb:${awMid.b};--aml:${awMid.l};--amw:${awMid.w}px;--asb:${awSmall.b};--asl:${awSmall.l};--asw:${awSmall.w}px`.replace(/\n\s*/g,'');
const awFr=`<i class="awn-fr" style="--fb:${awFrame.b};--fl:${awFrame.l}"></i>`;
const awNames=(o,tagN,cls='')=>{const [n1,n2]=coverNames(o),nl=Math.max(String(n1||'').length,String(n2||'').length,5);
  return `<${tagN} class="awn-names${cls}" style="--nl:${nl}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tagN}>`};
const awWhen=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';
  return `<p class="awn-when"><span>${esc(DAYS[o.lang][d.getDay()])}</span><b>${d.getDate()} ${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}</b></p>`};
const awBody=(o,L,lay,tagN,page)=>{const r=page?' reveal d2':'';
  return `<p class="awn-k${page?' kicker reveal':''}">${ev(o,L)}</p>${awNames(o,tagN,page?' reveal d1':'')}
    <div class="awn-rest${r}">${lay==='jalur'?'<i class="awn-band mid"></i>':'<i class="awn-band small"></i>'}${awWhen(o)}${page&&o.venue?`<p class="awn-ven">${esc(o.venue)}</p>`:''}</div>`};

FAMILY({key:'awan',name:'Awan Larat',meaning:'Scrolling cloud-vine',
  blurb:'One unbroken awan larat scroll, carved and gilt, running across the card or right round it.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Parisienne', cursive",b:"'Cormorant Garamond', serif"},ms:1200,
  page(o,th,L){const en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=awLay(th);
    return `<section class="page pg-awan awn-${lay}" style="${awV(th.c)}">
      <div class="awn-fold">${lay==='bingkai'?awFr:'<i class="awn-band top"></i>'}<div class="awn-front">${awBody(o,L,lay,'h1',1)}</div></div>
      <div class="awn-more">
        ${o.bismillah?'<p class="awn-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="awn-band small"></i>
        ${o.hijri?`<p class="awn-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="awn-tm">${tm}</p>`:''}
        <a class="awn-btn" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const en=o.lang==='en',lay=awLay(th);
    return `<div class="cover cv-awan awn-${lay}" style="${awV(th.c)}">${lay==='bingkai'?awFr:'<i class="awn-band top"></i>'}
      <div class="awn-txt">${awBody(o,L,lay,'p',0)}</div>
      <div class="awn-foot">${guest?`<p class="awn-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="awn-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+awV(th.c);if(awDark(th.c))el.classList.add('awn-dk');
    const sc=$('.scroller',el),pg=$('.pg-awan',el);
    const ph=$('.couple-ph.front',el),more=$('.awn-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  /* lay: layout. body: the carving's lacquer; line: its gilt edge and groove; nm: names; lab: small type */
  themes:[
    {k:'krim',n:'Krim Emas',desc:'Red lacquer scroll with gilt edges across cream paper.',c:{show:1,lay:'jalur',ground:'#f5eddc',sheet:'#fcf7ec',ink:'#3a2c18',accent:'#7a2318',gold:'#a37c2c',pagefg:'#3a2c18',
      body:'#c9584a',line:'#7a2014',nm:'#7a2318',lab:'#8a5a30'}},
    {k:'merah',n:'Merah Sepuh',desc:'A red and gold scroll framing blush paper.',c:{show:1,lay:'bingkai',ground:'#f7e8e2',sheet:'#fdf6f3',ink:'#3e1f1a',accent:'#8a1f1c',gold:'#a8793a',pagefg:'#3e1f1a',
      body:'#e3a79b',line:'#8f2a1e',nm:'#86201c',lab:'#8a4a3a'}},
    {k:'hijau',n:'Hijau Pucuk',desc:'Green scroll with gilt edges across sage paper.',c:{lay:'jalur',ground:'#e9eee2',sheet:'#f7faf3',ink:'#22301f',accent:'#2c4a2a',gold:'#957330',pagefg:'#22301f',
      body:'#9dbb98',line:'#2f5530',nm:'#2a4a28',lab:'#5a6a40'}},
    {k:'nila',n:'Nila',desc:'An indigo scroll framing powder-blue paper.',c:{show:1,lay:'bingkai',ground:'#e8eef5',sheet:'#f6f8fc',ink:'#1d2638',accent:'#25366a',gold:'#977a3a',pagefg:'#1d2638',
      body:'#a7b8da',line:'#263f7e',nm:'#25366a',lab:'#4f5f80'}},
    {k:'hitam',n:'Hitam',desc:'A gold scroll framing black lacquer.',c:{show:1,lay:'bingkai',ground:'#141210',sheet:'#f8f2e4',ink:'#24201b',accent:'#6a4a14',gold:'#c9a050',pagefg:'#f1e7d4',
      body:'#5a4423',line:'#e0bc6c',nm:'#efd59c',lab:'#cfb27a'}},
    {k:'marun',n:'Marun',desc:'Gold scroll across maroon lacquer.',c:{show:1,lay:'jalur',ground:'#3a0d16',sheet:'#fbf2e6',ink:'#35221e',accent:'#7a1f2a',gold:'#d0a656',pagefg:'#f6e6d6',
      body:'#7a2a33',line:'#e6c378',nm:'#f2d7a2',lab:'#ddbb85'}},
    {k:'laut',n:'Laut',desc:'A gold scroll framing deep teal.',c:{lay:'bingkai',ground:'#0f2f33',sheet:'#f6f4ea',ink:'#1f2f2f',accent:'#1d5a5c',gold:'#cfa65a',pagefg:'#eef1e6',
      body:'#245a5c',line:'#e3c27a',nm:'#f2dcaa',lab:'#d3bd8a'}},
    {k:'perang',n:'Perang',desc:'Gold scroll across brown timber.',c:{lay:'jalur',ground:'#2a190e',sheet:'#fbf3e6',ink:'#33241a',accent:'#6a3a1c',gold:'#d2a85a',pagefg:'#f5e8d2',
      body:'#6e4527',line:'#e6c27c',nm:'#f0d3a0',lab:'#d6b886'}},
  ]});
