/* bugenvil (batch 3, redrawn): bunga kertas drawn as the composition, the way it grows over Malay houses: woody stems
   with small thorns, ovate leaves, and sprays of papery bracts in threes, each bract veined, a slim cream floret
   fused to its midrib. Flat gouache colour with fine darker linework; the spray casts a soft shadow on the limewash.
   Two layouts, each in light and dark walls:
     gerbang  a limewashed arched doorway; the bougainvillea climbs the right jamb, crowns the arch and spills down
              the left; the wording stands in the arch, centred, the guest and the open button on its threshold.
     juntai   the top of a garden wall, its coping drawn across the head of the card; the bougainvillea sits on the wall
              and hangs over in long sprays, longest on the right; the wording is set flush left below.
   Cover: tap "Buka Jemputan"; through the arch the card draws you in (gerbang), or the hanging sprays lift (juntai).
   Page: the same first screen with the venue; the photo, Hijri date and time below it.
   Skin: limewash cards, a small triad of bracts at a corner, italic Playfair headings over a bract divider. */
needFont("Playfair+Display:ital,wght@0,400;0,500;1,400;1,500");
const bgF=v=>(+v).toFixed(1);
const bgR=Math.PI/180;
/* one bract, base at the origin, pointing up (-y): ovate with a drawn point, a midrib and three pairs of veins */
const bgBr=L=>{const w=L*.5;return `M0 0C${bgF(w*.95)} ${bgF(-L*.1)} ${bgF(w*1.05)} ${bgF(-L*.58)} 0 ${bgF(-L)}C${bgF(-w*1.05)} ${bgF(-L*.58)} ${bgF(-w*.95)} ${bgF(-L*.1)} 0 0Z`};
const bgVein=L=>{const w=L*.5;let d=`M0 ${bgF(-L*.05)}Q${bgF(L*.03)} ${bgF(-L*.5)} 0 ${bgF(-L*.92)}`;
  [[.22,.8],[.42,.78],[.62,.55]].forEach(([t,f])=>[1,-1].forEach(s=>{d+=`M0 ${bgF(-L*t)}Q${bgF(s*w*.45)} ${bgF(-L*(t+.06))} ${bgF(s*w*f)} ${bgF(-L*(t+.2))}`}));return d};
/* a triad: three bracts round a point, tilted (fy) so some are seen from the side; the back bract darker; two florets */
const bgTriad=(x,y,rot,fy,L,r)=>{let back='',front='',fl='';const a0=r()*120,tone=r()<.3?'b3':'b2';
  for(let i=0;i<3;i++){const a=a0+i*120+(r()-.5)*16,Li=L*(.9+r()*.2),cls=Math.cos((a+rot)*bgR)>.2?'b1':tone;
    const g=`<g transform="rotate(${bgF(a)})"><path class="${cls}" d="${bgBr(Li)}"/><path class="bv" d="${bgVein(Li)}"/></g>`;
    if(cls==='b1')back+=g;else front+=g;
    if(i<2)fl+=`<g transform="rotate(${bgF(a)})"><path class="ft" d="M0 -1V${bgF(-Li*.52)}"/><path class="fs" d="${K.star(5,L*.12,L*.05,0,-Li*.55)}"/></g>`}
  return `<g transform="translate(${bgF(x)} ${bgF(y)}) rotate(${bgF(rot)}) scale(1 ${bgF(fy)})">${back}${front}${fl}</g>`};
/* a leaf: ovate, pointed, the shaded half darker, a pale midrib */
const bgLeaf=(x,y,a,L)=>{const w=L*.42;return `<g transform="translate(${bgF(x)} ${bgF(y)}) rotate(${bgF(a)})"><path class="lf" d="M0 0C${bgF(w)} ${bgF(-L*.15)} ${bgF(w*1.05)} ${bgF(-L*.62)} 0 ${bgF(-L)}C${bgF(-w*1.05)} ${bgF(-L*.62)} ${bgF(-w)} ${bgF(-L*.15)} 0 0Z"/>
  <path class="ld" d="M0 0C${bgF(w)} ${bgF(-L*.15)} ${bgF(w*1.05)} ${bgF(-L*.62)} 0 ${bgF(-L)}Q${bgF(L*.03)} ${bgF(-L*.5)} 0 0Z"/><path class="lv" d="M0 -1Q${bgF(L*.03)} ${bgF(-L*.5)} 0 ${bgF(-L*.94)}"/></g>`};
/* stems along quadratic curves. At each node: a short twig ending in a cluster of 2-4 triads, or a pair of leaves */
const bgGrow=(stems,seed,dens=1)=>{const r=rng(seed);let st='',lv='',br='';
  stems.forEach(([x0,y0,cx,cy,x1,y1,n,sc])=>{st+=`M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`;
    for(let i=0;i<n;i++){const t=(i+.6)/(n+.2),u=1-t,px=u*u*x0+2*u*t*cx+t*t*x1,py=u*u*y0+2*u*t*cy+t*t*y1;
      const tx=2*u*(cx-x0)+2*t*(x1-cx),ty=2*u*(cy-y0)+2*t*(y1-cy),ta=Math.atan2(ty,tx),side=i%2?1:-1,s=sc*(1-t*.28);
      // a thorn on the stem
      if(r()<.5){const ta2=ta+side*1.2;st+=`M${bgF(px)} ${bgF(py)}l${bgF(Math.cos(ta2)*5*s)} ${bgF(Math.sin(ta2)*5*s)}`}
      const ba=ta+side*(.7+r()*.5),bl=(12+r()*12)*s,ex=px+Math.cos(ba)*bl,ey=py+Math.sin(ba)*bl+4*s;
      st+=`M${bgF(px)} ${bgF(py)}Q${bgF((px+ex)/2)} ${bgF((py+ey)/2-4*s)} ${bgF(ex)} ${bgF(ey)}`;
      lv+=bgLeaf(px+Math.cos(ba+side*.9)*6*s,py+Math.sin(ba+side*.9)*6*s,ba/bgR+90+side*50+(r()-.5)*30,(20+r()*9)*s);
      lv+=bgLeaf(px,py,ta/bgR+90-side*70,(16+r()*8)*s);if(r()<.5)lv+=bgLeaf(ex,ey,ba/bgR+90+(r()-.5)*90,(17+r()*7)*s);
      const k=Math.round((3+(r()*4|0))*dens);
      for(let j=0;j<k;j++){const ja=r()*Math.PI*2,jd=(j?10+r()*13:0)*s;
        br+=bgTriad(ex+Math.cos(ja)*jd,ey+Math.sin(ja)*jd*.8,r()*360,.55+r()*.45,(15+r()*6)*s,r)}}});
  return `<g filter="url(#bgvds)"><path class="st" d="${st}"/>${lv}${br}</g>`};
const BG_DS=`<defs><filter id="bgvds" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="2" dy="5" stdDeviation="2.6" flood-color="#000" flood-opacity=".22"/></filter></defs>`;
const bgArt=(inner,cls,par='xMidYMid slice')=>`<svg class="bgv-art ${cls}" viewBox="0 0 390 760" preserveAspectRatio="${par}" aria-hidden="true">${BG_DS}${inner}</svg>`;
let bgG=null,bgJ=null;
// gerbang: up the right jamb, over the crown of the arch, down the left side; a short tendril inside the arch
const bgGerbang=()=>bgG||(bgG=bgGrow([[374,780,398,440,340,180,11,1.05],[340,186,262,58,146,106,9,1.1],[386,300,330,140,236,96,6,1],[150,104,58,112,26,340,7,.9],[404,70,350,30,280,-6,4,1],[226,118,252,160,240,206,2,.75],[110,100,180,70,250,86,4,.95]],17));
// juntai: a mass along the wall's coping, and sprays hanging over it, longest on the right
const bgJuntai=()=>bgJ||(bgJ=bgGrow([[-12,90,200,64,404,84,13,1.05],[-10,60,150,40,300,70,8,1],[394,60,364,250,342,560,11,1.05],[300,78,250,160,262,296,7,.95],[40,80,10,160,40,236,5,.9],[170,92,150,160,176,226,4,.85],[380,120,320,200,318,330,4,.9]],29));
// the arch: its shaded recess, the reveal of the wall's thickness on the left, two moulded lines round it, a step
const BG_ARCH=`<path class="ar-in" d="M62 770V270A133 133 0 0 1 328 270V770Z"/><path class="ar-rv" d="M62 770V270A133 133 0 0 1 195 137V151A119 119 0 0 0 76 270V770Z"/>
  <path class="ar-ln" d="M50 770V270A145 145 0 0 1 340 270V770"/><path class="ar-ln2" d="M44 770V270A151 151 0 0 1 346 270V770"/>`;
// the wall's coping: a lit top face, the front face, its shadow
const BG_WALL=`<path class="wl-sky" d="M-10 -10H400V98H-10Z"/><path class="wl-top" d="M-10 92H400V100H-10Z"/><path class="wl-face" d="M-10 100H400V118H-10Z"/><path class="wl-ln" d="M-10 100.5H400M-10 118H400"/>`;
/* the divider and corner mark of the skin: one triad (mask) */
const BG_MARK=K.uri(`<svg ${NS} viewBox="-20 -20 40 40">${[0,120,240].map(a=>`<path transform="rotate(${a})" d="${bgBr(17)}" fill="#000"/>`).join('')}</svg>`);

const bgLay=th=>th.c.lay||'gerbang';
const bgDark=c=>parseInt(c.ground.slice(1,3),16)*.3+parseInt(c.ground.slice(3,5),16)*.59+parseInt(c.ground.slice(5,7),16)*.11<110;
const bgV=c=>{const dk=bgDark(c),b=c.accent;
  return `--b2:${b};--b1:color-mix(in srgb,${b} ${c.lightbract?86:72}%,${c.lightbract?'#7a6a48':'#000'});--b3:color-mix(in srgb,${b} 80%,#fff);--bv:color-mix(in srgb,${b} ${c.lightbract?60:58}%,${c.lightbract?'#6a5a3a':'#000'});--leaf:${c.leaf};--leaf2:color-mix(in srgb,${c.leaf} 70%,#000);--stem:${c.stem||'#5e4130'};--floret:${c.floret||'#f6f0d0'};`+
    `--nm:${c.nm};--lab:${c.lab};--tx:${c.pagefg};--recess:color-mix(in srgb,${c.ground} ${dk?80:96}%,#000);--reveal:color-mix(in srgb,${c.ground} ${dk?66:90}%,#000);--sky:${c.sky||`color-mix(in srgb,${c.ground} 55%,#fff)`};--btx:${c.btx||c.ground};--bgmark:${BG_MARK};--pbl:${dk?'multiply':'soft-light'}`};
const bgWhen=(o,lay)=>{const d=new Date((o.date||'')+'T00:00:00'),l=o.lang==='en'?'en':'ms';if(isNaN(d))return '';
  return lay==='juntai'?`<div class="bgv-d"><b>${d.getDate()}</b><span><i>${DAYS[l][d.getDay()]}</i>${MONTHS[l][d.getMonth()]} ${d.getFullYear()}</span></div>`
    :`<div class="bgv-d"><i>${DAYS[l][d.getDay()]}</i><span>${d.getDate()} ${MONTHS[l][d.getMonth()]} ${d.getFullYear()}</span></div>`};
const bgScene=lay=>lay==='juntai'?bgArt(BG_WALL,'bgv-wallart','none')+`<div class="bgv-grow">${bgArt(bgJuntai(),'bgv-spray','none')}</div>`
  :bgArt(BG_ARCH,'bgv-arch','none')+`<div class="bgv-grow">${bgArt(bgGerbang(),'bgv-spray','none')}</div>`;
const bgNames=(n1,n2,tagN,cls='')=>`<${tagN} class="bgv-n${cls}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tagN}>`;

FAMILY({key:'bugenvil',name:'Bunga Kertas',meaning:'Bougainvillea',
  blurb:'Bunga kertas drawn in fine gouache, climbing over a limewashed arch or spilling over a garden wall.',
  fonts:{d:"'Playfair Display', serif",s:"'Playfair Display', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),lay=bgLay(th);
    return `<section class="page pg-bugenvil bgv-${lay}" style="${bgV(th.c)}">
      <div class="bgv-first"><i class="bgv-wall"></i>${bgScene(lay)}
        <div class="bgv-top">
          <p class="bgv-k kicker reveal">${ev(o,L)}</p>
          ${bgNames(n1,n2,'h1',' reveal d1')}
          <div class="reveal d2">${bgWhen(o,lay)}</div>
          ${o.venue?`<p class="bgv-ven reveal d2">${esc(o.venue)}</p>`:''}
        </div></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=bgLay(th);
    return `<div class="cover cv-bugenvil bgv-${lay}" style="${bgV(th.c)}"><i class="bgv-wall"></i>${bgScene(lay)}
      <div class="bgv-txt"><p class="bgv-k">${ev(o,L)}</p>${bgNames(n1,n2,'p')}${bgWhen(o,lay)}</div>
      <div class="bgv-foot">${guest?`<p class="bgv-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="bgv-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+bgV(th.c);el.classList.add('bgv-'+bgLay(th));
    const sc=$('.scroller',el),pg=$('.pg-bugenvil',el),sh=$('.sheet',el);
    const fit=()=>{if(sc&&pg&&sc.clientHeight>240)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();setTimeout(fit,900);if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    // below the first screen, as the first card: the couple's photo, the Hijri date, the time and the button
    if(pg&&sh){const en=o.lang==='en',t=timeRange(o.start,o.end,o.lang);
      sh.insertAdjacentHTML('afterbegin',`<section class="sec bgv-lead" data-s="photo">
        ${o.bismillah?'<p class="bgv-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}<i class="bgv-mk"></i>${o.hijri?`<p class="bgv-hj">${esc(o.hijri)}</p>`:''}${t?`<p class="bgv-time"><small>${en?'Time':'Masa'}</small>${t}</p>`:''}
        <a class="bgv-btn" href="#" data-go="${o.x_rsvp?'rsvp':'when'}">${o.x_rsvp?(en?'Kindly reply':'Sahkan Kehadiran'):(en?'Event details':'Maklumat Majlis')}</a></section>`);
      const ph=$('.couple-ph.front',pg),ld=$('.bgv-lead',sh);if(ph&&ld){ph.classList.add('bgv-ph');ld.prepend(ph)}}
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the two layouts
  themes:[
    {k:'magenta',n:'Magenta',desc:'Magenta bracts over a white limewashed arch',c:{show:1,lay:'gerbang',ground:'#f1ede5',sheet:'#fbf8f1',ink:'#2f2a2c',accent:'#c42a7c',gold:'#b8955a',pagefg:'#2f2a2c',nm:'#8e1d59',lab:'#6b5a5e',leaf:'#4f6b33'}},
    {k:'karang',n:'Karang',desc:'Coral bracts over a sand garden wall',c:{show:1,lay:'juntai',ground:'#ead9c0',sheet:'#fcf6ea',ink:'#3a2a22',accent:'#e5675a',gold:'#b38a50',pagefg:'#3a2a22',nm:'#a8392f',lab:'#75594a',leaf:'#56703a',sky:'#f6eee1'}},
    {k:'ungu',n:'Ungu',desc:'Purple bracts over a cream arch',c:{lay:'gerbang',ground:'#efe7d5',sheet:'#fffaf0',ink:'#2f2636',accent:'#8a3fae',gold:'#b8955a',pagefg:'#2f2636',nm:'#5d2a7a',lab:'#66586c',leaf:'#4a6a36'}},
    {k:'jingga',n:'Jingga',desc:'Orange bracts over an ochre wall',c:{lay:'juntai',ground:'#e2b874',sheet:'#fff6e4',ink:'#3a2414',accent:'#e0572a',gold:'#8c6326',pagefg:'#33200f',nm:'#8a2f12',lab:'#5e4020',leaf:'#3f5a26',sky:'#f7e8cc'}},
    {k:'putih',n:'Putih',desc:'White bracts over a sage-green wall',c:{show:1,lay:'juntai',ground:'#b4c1a5',sheet:'#fbfaf4',ink:'#24301f',accent:'#f8f4ea',gold:'#a8935c',pagefg:'#1f2a1b',nm:'#25371f',lab:'#3c4b35',leaf:'#3d5a2a',floret:'#efdc84',lightbract:1,sky:'#e9eee2'}},
    {k:'jambu',n:'Jambu',desc:'Pink bracts over a powder-blue arch',c:{show:1,lay:'gerbang',ground:'#c8d8e4',sheet:'#fbfbf7',ink:'#262f3a',accent:'#e0679a',gold:'#a8956e',pagefg:'#1e2833',nm:'#a12f62',lab:'#4a5a6a',leaf:'#4a6a36'}},
    {k:'merah',n:'Merah Bata',desc:'Red bracts over a terracotta wall at dusk',c:{show:1,lay:'juntai',ground:'#93492f',sheet:'#fcf4e8',ink:'#3a1d14',accent:'#d8243a',gold:'#e0b878',pagefg:'#fff3e6',nm:'#fff1e2',lab:'#f3cfb2',leaf:'#4c6a2e',stem:'#3e2618',sky:'#c98a62',btx:'#6e2c18'}},
    {k:'malam',n:'Malam',desc:'Magenta bracts over a night-blue arch',c:{show:1,lay:'gerbang',ground:'#222a3e',sheet:'#f6f0e2',ink:'#22202a',accent:'#d2408e',gold:'#c9a35a',pagefg:'#f1ebdd',nm:'#f7d9e7',lab:'#c9c3d6',leaf:'#4d6e45',stem:'#6a4c3a',btx:'#222a3e'}},
  ]});
