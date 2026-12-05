/* bugenvil: bunga kertas over a lime-washed wall, the kind that spills over every kampung gate and terrace in the late
   afternoon. Papery bracts in threes round tiny cream florets, small green leaves and thin woody stems cascade from the top
   corner and down the side, casting soft shadows on the mottled limewash. Screwed to the wall is a glazed house plaque,
   hand-painted with a border and corner sprays, carrying the names; a small brass number plate under it shows the day, and a
   painted letter tile by the door has the guest's name. Cover: tap "Buka Jemputan"; the branch sways aside and the plaque
   comes forward. Page: the wall with a smaller spray and the plaque with the details. Skin: limewash cards with a small
   bract cluster at a corner and a painted border. */
needFont("Playfair+Display:ital,wght@0,400;1,400");
const bgF=v=>(+v).toFixed(1);
const bgBract=(L,k)=>{const w=L*.56;return `M0 0C${bgF(w)} ${bgF(-L*.28)} ${bgF(w*.92)} ${bgF(-L*.86)} 0 ${bgF(-L)}C${bgF(-w*.92)} ${bgF(-L*.86)} ${bgF(-w)} ${bgF(-L*.28)} 0 0Z`};
// one flower: three bracts round a cream floret, each bract shaded and veined
const bgFlower=(x,y,s,a,dk)=>{let g='';
  for(let i=0;i<3;i++){const r=a+i*120,L=13*s*(i===1?1.08:1);
    g+=`<g transform="rotate(${bgF(r)})"><path d="${bgBract(L)}" style="fill:var(--accent)"/>
      <path d="${bgBract(L*.62)}" transform="translate(${bgF(-L*.08)} ${bgF(-L*.18)})" fill="#fff" opacity=".16"/>
      <path d="M0 0V${bgF(-L*.9)}M0 ${bgF(-L*.35)}q${bgF(L*.22)} ${bgF(-L*.12)} ${bgF(L*.32)} ${bgF(-L*.4)}M0 ${bgF(-L*.35)}q${bgF(-L*.22)} ${bgF(-L*.12)} ${bgF(-L*.32)} ${bgF(-L*.4)}" fill="none" stroke="#000" stroke-width=".45" opacity=".22"/>
      <path d="${bgBract(L)}" fill="none" stroke="#000" stroke-width=".4" opacity=".18"/></g>`}
  if(dk)g+=`<circle r="${bgF(11*s)}" fill="#000" opacity="${dk}"/>`;
  g+=`<path d="${K.star(5,2.6*s,1.1*s)}" style="fill:var(--floret)"/><circle r="${bgF(.7*s)}" fill="#e7d27a"/>`;
  return `<g transform="translate(${bgF(x)} ${bgF(y)})">${g}</g>`};
const bgLeaf=(x,y,s,a)=>`<g transform="translate(${bgF(x)} ${bgF(y)}) rotate(${bgF(a)})"><path d="M0 0C${bgF(6*s)} ${bgF(-4*s)} ${bgF(6*s)} ${bgF(-14*s)} 0 ${bgF(-19*s)}C${bgF(-6*s)} ${bgF(-14*s)} ${bgF(-6*s)} ${bgF(-4*s)} 0 0Z" style="fill:var(--leaf)"/><path d="M0 0V${bgF(-17*s)}" fill="none" stroke="#fff" stroke-width=".5" opacity=".35"/></g>`;
// a cascade: stems along quadratic curves, flowers and leaves set along them
const bgSpray=(stems,seed,dens=1)=>{const r=rng(seed);let st='',lv='',fl='';
  stems.forEach(([x0,y0,cx,cy,x1,y1,n,sc])=>{st+=`<path d="M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}" fill="none" style="stroke:var(--stem)" stroke-width="${bgF(1.6*sc)}" stroke-linecap="round"/>`;
    const N=Math.round(n*dens);
    for(let i=0;i<N;i++){const t=(i+.5)/N,u=1-t,px=u*u*x0+2*u*t*cx+t*t*x1,py=u*u*y0+2*u*t*cy+t*t*y1,j=()=>(r()-.5)*26*sc;
      const s=sc*(.75+r()*.45)*(1-t*.3);
      if(r()<.55)lv+=bgLeaf(px+j(),py+j(),s*.95,r()*360);
      fl+=bgFlower(px+j(),py+j(),s,r()*120,r()<.3?.14:0);
      if(r()<.45)fl+=bgFlower(px+j()*1.3,py+j()*1.3,s*.8,r()*120,r()<.5?.2:0)}});
  return `<g class="bgv-stems">${st}</g><g>${lv}</g><g>${fl}</g>`};
let bgC=null;
const bgCascade=()=>bgC||(bgC=bgSpray([[400,-10,300,40,170,-6,12,1],[405,20,330,90,250,96,10,1],[402,40,360,200,350,420,16,1.05],[396,180,330,300,372,560,11,.95],[380,60,300,170,232,206,8,.9],[-10,-6,40,40,92,20,6,.85]],11));
let bgP=null;
const bgPageSpray=()=>bgP||(bgP=bgSpray([[400,-10,320,40,210,0,10,1],[404,30,350,120,330,250,10,1],[390,40,300,110,260,140,6,.9]],23));
// limewash: soft blotches of fractal noise, grey, to lay over the wall colour
const BG_LIME=K.uri(`<svg ${NS} width="400" height="400"><filter id="l"><feTurbulence type="fractalNoise" baseFrequency=".008" numOctaves="4" seed="3"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter><rect width="400" height="400" filter="url(#l)"/></svg>`);
// a painted corner spray for the plaque (mask)
const BG_CORNER=K.uri(`<svg ${NS} viewBox="0 0 40 40"><path d="M3 37C6 24 14 13 30 6" fill="none" stroke="#000" stroke-width="1.2"/><path d="M12 22c-6-1-9 2-10 6 4 0 8-2 10-6zM19 14c-1-6 2-9 6-10 0 4-2 8-6 10zM16 18c5-3 9-2 12 1-4 2-8 2-12-1z"/><circle cx="31" cy="6" r="2.4"/><circle cx="6" cy="35" r="1.6"/></svg>`);
const bgVars=c=>`--leaf:${c.leaf};--stem:${c.stem||'#6b4a33'};--floret:${c.floret||'#f5efd2'};--paint:${c.paint};--lime:${BG_LIME};--bgcorner:${BG_CORNER}`;
const bgDay=o=>{const d=new Date((o.date||'')+'T00:00:00');return isNaN(d)?'':String(d.getDate())};
const bgSvg=(inner,cls)=>`<svg class="${cls}" viewBox="0 0 390 760" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">${inner}</svg>`;
const bgScrews='<i class="bgv-sc a"></i><i class="bgv-sc b"></i><i class="bgv-sc c"></i><i class="bgv-sc d"></i>';
FAMILY({key:'bugenvil',name:'Bunga Kertas',meaning:'Bougainvillea wall',
  blurb:'Bougainvillea spilling over a lime-washed wall and a hand-painted house plaque with the names on it. The branch sways aside and the plaque comes forward to open.',
  fonts:{d:"'Jost', sans-serif",s:"'Playfair Display', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-bugenvil" style="${bgVars(th.c)}"><i class="bgv-wall"></i>${bgSvg(bgPageSpray(),'bgv-spray')}
      <div class="bgv-pplaque reveal">${bgScrews}<i class="bgv-border"></i>
        <p class="bgv-k kicker">${ev(o,L)}</p>
        <h1 class="bgv-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <p class="bgv-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="bgv-hj">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="bgv-ven">${esc(o.venue)}</p>`:''}
      </div>
      <div class="bgv-links reveal d2"><a href="#" data-go="when">${en?'Event details':'Maklumat Majlis'}</a>${o.x_rsvp?`<a href="#" data-go="rsvp">${en?'Kindly reply':'Sahkan Kehadiran'}</a>`:''}</div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-bugenvil" style="${bgVars(th.c)}"><i class="bgv-wall"></i>
            <div class="bgv-no"><small>No.</small>${esc(bgDay(o))}</div>
      <div class="bgv-tile">${guest?`<p class="bgv-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="bgv-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>
      <div class="bgv-branch">${bgSvg(bgCascade(),'bgv-spray')}</div>
      <div class="bgv-txt bgv-plaque">${bgScrews}<i class="bgv-border"></i><p class="bgv-k">${ev(o,L)}</p><p class="bgv-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p><p class="bgv-d">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+bgVars(th.c);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'magenta',n:'Magenta',desc:'Magenta bracts on a white limewash wall',c:{ground:'#efebe4',sheet:'#fbf8f1',ink:'#2f2a2c',accent:'#c42a7c',gold:'#b8955a',pagefg:'#2f2a2c',paint:'#1f4f8a',leaf:'#4f6b33'}},
    {k:'karang',n:'Karang',desc:'Coral bracts on a sand wall',c:{ground:'#e4d2b8',sheet:'#fcf6ea',ink:'#3a2a22',accent:'#e8665a',gold:'#b38a50',pagefg:'#3a2a22',paint:'#2f6a63',leaf:'#56703a'}},
    {k:'ungu',n:'Ungu',desc:'Purple bracts on a cream wall',c:{ground:'#efe6d2',sheet:'#fffaf0',ink:'#2f2636',accent:'#7a3b9c',gold:'#b8955a',pagefg:'#2f2636',paint:'#7a3b9c',leaf:'#4a6a36'}},
    {k:'jingga',n:'Jingga',desc:'Orange bracts on an ochre wall',c:{ground:'#d9a85a',sheet:'#fff6e4',ink:'#3a2414',accent:'#e0572a',gold:'#8c6326',pagefg:'#2e1c0e',paint:'#1e5a5e',leaf:'#3f5a26'}},
    {k:'putih',n:'Putih',desc:'White bracts on a sage wall',c:{ground:'#a9b79a',sheet:'#fbfaf4',ink:'#24301f',accent:'#f7f3ea',gold:'#a8935c',pagefg:'#1d2718',paint:'#3d5a35',leaf:'#3d5a2a',floret:'#f1df8e'}},
    {k:'jambu',n:'Jambu',desc:'Pink bracts on a powder-blue wall',c:{ground:'#bccfdd',sheet:'#fbfbf7',ink:'#262f3a',accent:'#e0679a',gold:'#a8956e',pagefg:'#1d2630',paint:'#2c5f8f',leaf:'#4a6a36'}},
    {k:'merah',n:'Merah Bata',desc:'Red bracts on a terracotta wall',c:{ground:'#b9684a',sheet:'#fcf4e8',ink:'#3a1d14',accent:'#c4182c',gold:'#9a6b32',pagefg:'#fff4ea',paint:'#7a2a1c',leaf:'#3f5a26',stem:'#4a2e1e'}},
    {k:'malam',n:'Malam',desc:'Magenta bracts on a night-blue wall under a lamp',c:{ground:'#1f2638',sheet:'#f6f0e2',ink:'#22202a',accent:'#d2408e',gold:'#c9a35a',pagefg:'#f1ebdd',paint:'#22325a',leaf:'#3c5a3a',stem:'#3a2d26'}},
  ]});
