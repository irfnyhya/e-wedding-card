/* sapuan (2026-12-10): Sapuan, an impressionist painting made of thousands of brush dabs, painted for each couple.
   Answers the ask for a painterly, "Monet" look; the scenes and the painter are our own code:
   - three scenes from home: a teratai pond (water, floating leaves, pink and white blooms, trees on the far bank),
     padi fields at dawn (sky, sun, blue hills, rows of padi with water between) and a kampung garden
     (foliage, bunga raya and kertas, a sandy path);
   - the picture is laid down as an underpainting of broad strokes, then thousands of short dabs that follow the
     direction of the water, the sky and the leaves, then small bright touches;
   - every dab's place, size, angle and colour comes from a random seeded by the couple's names and date, so each
     card's painting is one of a kind;
   - the foot of the painting is left ragged, as if the brush stopped on the paper.
   Cover: tap "Lihat Lukisan"; the painting comes forward and fades. On the page it paints itself in, dab by dab.
   Skin: paper cards with a brushed band of the painting's colours across the top. */
needFont('Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..600');
needFont('Figtree:wght@400;500;600');
const spC={};
const spRand=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);
  return ()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}};
const spMix=(a,b,t)=>a.map((v,i)=>{let d=b[i]-v;if(i===0){d=((d%360)+540)%360-180}return v+d*t});
/* a scene answers, for a point (u, v) in 0..1: [h, s, l] and the stroke angle in degrees */
const SP_SCENE={
  teratai(p,R){const pads=[];for(let i=0;i<16;i++){const v=.3+R()*.66,sz=.04+v*.09;pads.push([R(),v,sz*1.3,sz*.42,R()<.45?(R()<.6?p.b1:p.b2):null])}
    return (u,v)=>{if(v<.17+Math.sin(u*9)*.02){return [spMix(p.tree,p.tree2,(Math.sin(u*23)+1)/2),95]}
      for(const [x,y,rx,ry,b] of pads){const dx=(u-x)/rx,dy=(v-y)/ry,d=dx*dx+dy*dy;if(d<1){if(b&&d<.2)return [b,R()*180];return [spMix(p.pad,p.pad2,R()),R()*40-20]}}
      const w=spMix(p.w1,p.w2,(v-.17)/.83);if(Math.sin(v*48+Math.sin(u*7)*3+R()*2.4)>.9)return [spMix(w,p.sky,.4),0];if(R()<.12)return [spMix(w,p.sky,.2),R()*20-10];return [w,R()*16-8]}},
  padi(p,R){const sx=.66+R()*.12,sy=.24+R()*.05;
    return (u,v)=>{const hz=.4+Math.sin(u*5+1)*.012;
      if(v<hz){const d=Math.hypot(u-sx,(v-sy)*1.3);if(d<.055)return [p.sun,R()*180];const g=Math.max(0,1-d*3.2);
        if(v>hz-.075+Math.sin(u*11)*.025)return [spMix(p.hill,p.s2,(v-(hz-.075))*4),8];const t=v/hz,sk=t<.55?spMix(p.s1,p.sm,t/.55):spMix(p.sm,p.s2,(t-.55)/.45);return [spMix(sk,p.sun,g*.55),R()*20-10]}
      const row=Math.sin((v-hz)*(70+v*30)+Math.sin(u*6)*.8);if(row>.9&&R()<.7)return [spMix(p.s2,p.sun,.3),0];
      return [spMix(row>0?p.f1:p.f2,p.f3,(v-hz)/(1-hz)*.6),90+R()*30-15]}},
  taman(p,R){const fl=[];for(let i=0;i<34;i++)fl.push([R(),.12+R()*.84,.025+R()*.035,[p.b1,p.b2,p.b3][i%3]]);
    return (u,v)=>{const path=Math.abs(u-.5-(v-1)*.18)<.02+v*v*.16&&v>.5;if(path)return [spMix(p.path,p.sky,R()*.3),90];
      if(v<.2&&Math.sin(u*13+v*20)>.55)return [p.sky,R()*180];
      for(const [x,y,r,b] of fl){if(Math.hypot(u-x,(v-y)*.8)<r)return [b,R()*180]}
      return [spMix(p.pad,p.pad2,(Math.sin(u*17+v*9)+1)/2*.7+R()*.3),40+R()*100]}}};
const spPlan=(o,th,W,H)=>{const [n1,n2]=coverNames(o),c=th.c,R=spRand(n1+'|'+n2+'|'+(o.date||'')+'|'+th.k),at=SP_SCENE[c.scene](c,R),d=[];
  const edge=u=>.85+Math.sin(u*17)*.02+Math.sin(u*41)*.012;
  const pass=(n,l0,l1,j)=>{for(let i=0;i<n;i++){const u=R(),v=R();if(v>edge(u)+(R()-.5)*.03)continue;const [hsl,a]=at(u,v),s=1+v*.3;
    d.push([u*W,v*H,(l0+R()*(l1-l0))*s,(a+(R()-.5)*30)*Math.PI/180,hsl[0]+(R()-.5)*j,hsl[1]+(R()-.5)*j,hsl[2]+(R()-.5)*j])}};
  pass(520,22,34,8);pass(3000,7,13,12);pass(1300,3.5,6.5,16);return d};
const spDab=(x,[px,py,len,a,h,s,l],k=1)=>{x.save();x.translate(px*k,py*k);x.rotate(a);x.fillStyle=`hsl(${h} ${Math.max(0,Math.min(100,s))}% ${Math.max(0,Math.min(100,l))}%)`;
  x.beginPath();x.ellipse(0,0,len*k,len*.42*k,0,0,Math.PI*2);x.fill();x.restore()};
const SP_W=480,SP_H=620;
/* the finished painting as an image, painted once per couple and colourway */
const spArt=(o,th)=>{const [n1,n2]=coverNames(o),key=th.k+'|'+n1+'|'+n2+'|'+(o.date||'');if(spC[key])return spC[key];
  if(typeof document==='undefined')return '';
  const cv=document.createElement('canvas');cv.width=SP_W;cv.height=SP_H;const x=cv.getContext('2d');if(!x)return '';
  x.fillStyle=th.c.ground;x.fillRect(0,0,SP_W,SP_H);x.globalAlpha=.88;spPlan(o,th,SP_W,SP_H).forEach(d=>spDab(x,d));
  return spC[key]=cv.toDataURL('image/jpeg',.86)};
const spHSL=a=>`hsl(${a[0]} ${a[1]}% ${a[2]}%)`;
const spBand=c=>{const k='b'+c.scene+JSON.stringify([c.w1||c.s1||c.sky,c.pad,c.b1,c.b2]);if(spC[k])return spC[k];const cols=[c.w1||c.s1||c.sky,c.pad,c.b1,c.pad2,c.w2||c.f1||c.b2,c.b2||c.b1];let p='';
  for(let i=0;i<46;i++){const col=cols[i%cols.length];p+=`<ellipse cx="${(i*6.6+(i%3)*2).toFixed(1)}" cy="${(7+Math.sin(i*1.7)*2.6).toFixed(1)}" rx="5.4" ry="2.4" transform="rotate(${(i*37)%40-20} ${(i*6.6).toFixed(1)} 7)" fill="${spHSL(col)}" opacity=".9"/>`}
  return spC[k]=K.uri(`<svg ${NS} width="300" height="14" viewBox="0 0 300 14" preserveAspectRatio="none">${p}</svg>`)};
const spV=c=>`--spband:${spBand(c)};--spnm:${c.nm};--splab:${c.lab}`;
const spWhen=o=>o.date?esc(fmtDate(o.date,o.lang)):'';
const spNames=(n1,n2,tag)=>`<${tag} class="spn-names" style="--sl:${Math.max(6,String(n1).length,String(n2).length)}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`;
const spImg=(o,th,cls='')=>{const src=spArt(o,th);return `<div class="spn-art${cls}">${src?`<img src="${src}" alt="" width="${SP_W}" height="${SP_H}">`:''}</div>`};

FAMILY({key:'sapuan',name:'Sapuan',meaning:'An impressionist painting, yours alone',
  blurb:'A teratai pond, padi at dawn or a kampung garden in thousands of brush dabs, painted for your names alone.',
  fonts:{d:"'Figtree', sans-serif",s:"'Newsreader', serif",b:"'Newsreader', serif"},ms:1200,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=typeof timeRange==='function'?timeRange(o.start,o.end,o.lang):'';
    return `<section class="page pg-sapuan" style="${spV(th.c)}"><div class="spn-fold">${spImg(o,th,' paint')}
      <div class="spn-txt"><p class="spn-ev reveal">${ev(o,L)}</p><div class="reveal d1">${spNames(n1,n2,'h1')}</div>
        <p class="spn-date reveal d2">${spWhen(o)}</p>${o.venue?`<p class="spn-ven reveal d2">${esc(o.venue)}</p>`:''}</div></div>
      <div class="spn-more">${o.bismillah?'<p class="spn-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}${o.hijri?`<p class="spn-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="spn-tm">${tm}</p>`:''}
        <a class="spn-btn" data-go="when" href="#">${en?'Date & venue':'Tarikh & tempat'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-sapuan" style="${spV(th.c)}">${spImg(o,th)}
      <div class="spn-txt"><p class="spn-ev">${ev(o,L)}</p>${spNames(n1,n2,'p')}<p class="spn-date">${spWhen(o)}</p></div>
      <div class="spn-foot">${guest?`<p class="spn-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="spn-open" ${attr}>${en?'See the painting':'Lihat Lukisan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+spV(th.c);const sc=$('.scroller',el),pg=$('.pg-sapuan',el);
    const fit=()=>{if(sc&&pg&&sc.clientHeight>300)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    const ph=$('.couple-ph.front',el),more=pg&&$('.spn-more',pg);if(ph&&more){more.prepend(ph);ph.classList.add('spn-ph')}
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}));
    // on the page the painting paints itself in, dab by dab, then the finished image takes over
    const art=pg&&$('.spn-art.paint',pg),img=art&&$('img',art);
    if(!img||el.classList.contains('thumb')||(typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
    const cv=document.createElement('canvas'),k=2;cv.width=SP_W*k;cv.height=SP_H*k;cv.className='spn-cv';art.append(cv);img.style.opacity=0;
    const x=cv.getContext('2d'),plan=spPlan(o,th,SP_W,SP_H);let i=0,started=false;
    const step=()=>{x.globalAlpha=.88;const n=Math.min(plan.length,i+150);for(;i<n;i++)spDab(x,plan[i],k);
      if(i<plan.length)setTimeout(step,16);else{img.style.transition='opacity .6s';img.style.opacity=1;setTimeout(()=>cv.remove(),700)}};
    const go=()=>{if(started)return;started=true;setTimeout(step,350)};
    if(el.classList.contains('opening')||el.classList.contains('opened')||!$('.cover',el))go();
    else{const mo=new MutationObserver(()=>{if(el.classList.contains('opening')){mo.disconnect();go()}});mo.observe(el,{attributes:true,attributeFilter:['class']})}},
  // scene teratai | padi | taman; colours as [h, s, l]: w1/w2 water, sky, tree/tree2 the far bank, pad/pad2 leaves, b1-b3 blooms,
  // s1/s2 sky top and horizon, sun, hill, f1-f3 the padi, path the garden path; nm the names, lab the quieter words
  themes:[
    {k:'teratai',n:'Teratai',desc:'A teratai pond in blue and green',c:{show:1,scene:'teratai',ground:'#f6f2ea',sheet:'#fffdf8',ink:'#26302c',accent:'#2f5e66',gold:'#b07a8a',pagefg:'#26302c',
      w1:[200,38,52],w2:[185,40,40],sky:[200,50,84],tree:[150,30,26],tree2:[190,30,34],pad:[110,38,38],pad2:[90,42,48],b1:[340,62,80],b2:[45,30,94],nm:'#2f4e56',lab:'#7a8078'}},
    {k:'padi',n:'Padi Pagi',desc:'Padi fields at dawn',c:{show:1,scene:'padi',ground:'#f7f1e6',sheet:'#fffcf5',ink:'#2e3026',accent:'#5a6a2a',gold:'#d09a4a',pagefg:'#2e3026',
      s1:[215,50,74],sm:[330,40,84],s2:[30,80,84],sun:[44,95,88],hill:[250,22,62],f1:[78,52,42],f2:[64,58,54],f3:[48,62,60],pad:[78,52,42],b1:[44,95,88],pad2:[64,58,54],nm:'#4a5a24',lab:'#8a8064'}},
    {k:'taman',n:'Taman',desc:'A kampung garden of bunga raya',c:{show:1,scene:'taman',ground:'#f5f2e8',sheet:'#fffdf7',ink:'#2a3024',accent:'#a2283a',gold:'#a2283a',pagefg:'#2a3024',
      sky:[48,60,88],pad:[120,34,30],pad2:[88,40,46],b1:[355,78,52],b2:[325,62,72],b3:[48,40,94],path:[38,46,74],nm:'#8a2232',lab:'#7a7a62'}},
    {k:'senja',n:'Senja',desc:'Padi fields at sunset',c:{show:1,scene:'padi',ground:'#f7ede4',sheet:'#fffaf4',ink:'#36261f',accent:'#a4482a',gold:'#d77a3a',pagefg:'#36261f',
      s1:[255,30,52],sm:[335,45,66],s2:[22,88,70],sun:[38,100,80],hill:[290,20,40],f1:[60,40,30],f2:[40,52,44],f3:[22,60,46],pad:[60,40,30],b1:[38,100,80],pad2:[22,60,46],nm:'#8a3a22',lab:'#8a6c5c'}},
    {k:'kabus',n:'Kabus',desc:'A misty teratai pond in lilac',c:{show:1,scene:'teratai',ground:'#f3f0f3',sheet:'#fdfcfd',ink:'#2e2a34',accent:'#6a5a8a',gold:'#c08aa0',pagefg:'#2e2a34',
      w1:[255,22,74],w2:[220,20,62],sky:[40,40,90],tree:[180,14,52],tree2:[260,16,60],pad:[150,20,52],pad2:[110,22,62],b1:[330,52,84],b2:[50,30,95],nm:'#5a4a7a',lab:'#7e7888'}},
    {k:'bunga',n:'Bunga Kertas',desc:'A garden of pink bunga kertas',c:{show:1,scene:'taman',ground:'#f8f1f2',sheet:'#fffafb',ink:'#36262c',accent:'#a3306a',gold:'#a3306a',pagefg:'#36262c',
      sky:[200,50,88],pad:[140,30,34],pad2:[100,36,50],b1:[322,70,58],b2:[300,46,72],b3:[340,50,88],path:[30,30,80],nm:'#8a2a5a',lab:'#8a7078'}},
    {k:'malam',n:'Malam',desc:'A teratai pond by moonlight',c:{show:1,scene:'teratai',ground:'#141a2a',sheet:'#fbf8f2',ink:'#22283a',accent:'#2e3e6a',gold:'#d6c08a',pagefg:'#ece6d8',
      w1:[225,42,24],w2:[218,48,14],sky:[215,30,46],tree:[230,30,10],tree2:[210,26,18],pad:[160,24,20],pad2:[140,24,28],b1:[330,40,76],b2:[50,40,90],nm:'#f1e4c4',lab:'#b8b09a'}},
    {k:'kunyit',n:'Kunyit',desc:'A garden of yellow allamanda',c:{scene:'taman',ground:'#f7f3e6',sheet:'#fffcf2',ink:'#2e2c1e',accent:'#8a6a12',gold:'#c08a12',pagefg:'#2e2c1e',
      sky:[190,40,86],pad:[110,36,30],pad2:[80,40,44],b1:[48,92,58],b2:[40,90,66],b3:[0,0,98],path:[36,40,76],nm:'#6a5210',lab:'#7c7660'}},
  ]});
