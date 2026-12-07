/* rampai (redrawn): Bunga Rampai, the favour given to guests: pandan leaf shredded into hair-thin strips, with rose petals,
   slender cempaka petals and the long twisted petals of kenanga. The loose rampai is drawn flat, seen from above, as the
   whole composition: each strip a fine stroke in one of three greens, each petal a flat colour with its veins in a finer
   line, all lying on the paper with a faint shadow.
   Three ways of laying it out:
     tabur  strewn thickly round the edges of the card, thinning to a clearing where the names sit, centred;
     kon    a paper cone with a punched scalloped rim lies in the lower corner and the rampai spills from it up across
            the card; the wording set flush right above the spill, the guest's line flush left below;
     jalur  a drift of rampai crosses the card like a path; the names on one line above it, the date below it.
   Cover: tap "Buka Jemputan"; the rampai drifts outward and fades. Page: the same layout with the full wording.
   Skin: paper cards with a few strips and petals tucked in a corner; italic headings over two crossed cempaka petals. */
const rF=n=>(+n).toFixed(1);
const rD=Math.PI/180;
// one strip of shredded pandan: a hair-thin curl, sometimes a pair cut side by side
function rShred(R,x,y,a,c){const len=26+R()*58,curl=(R()-.5)*len*.7,c2=(R()-.5)*len*.5,dx=Math.cos(a),dy=Math.sin(a),nx=-dy,ny=dx;
  const p=(t,o)=>[x+dx*len*t+nx*o,y+dy*len*t+ny*o];const [x1,y1]=p(.33,curl),[x2,y2]=p(.66,c2),[x3,y3]=p(1,(R()-.5)*6);
  const col=[c.pan,c.pand,c.panl,c.pand][(R()*4)|0],w=(1+R()*1).toFixed(2),d=`M${rF(x)} ${rF(y)}C${rF(x1)} ${rF(y1)} ${rF(x2)} ${rF(y2)} ${rF(x3)} ${rF(y3)}`;
  let s=`<path d="${d}" stroke="${col}" stroke-width="${w}"/>`;
  if(R()<.28)s+=`<path d="${d}" transform="translate(${rF(nx*1.7)} ${rF(ny*1.7)})" stroke="${col}" stroke-width="${(w*.8).toFixed(2)}"/>`;
  return s}
// a rose petal, seen flat: a broad spoon with a soft notch, tinted at the base, its veins fanning in a finer line
function rRose(R,x,y,a,c){const s=13+R()*10,back=R()<.3,f=back?c.petl:c.pet;
  const d=`M0 0C${rF(s*.55)} ${rF(-s*.1)} ${rF(s*.78)} ${rF(-s*.72)} ${rF(s*.4)} ${rF(-s*.98)}C${rF(s*.22)} ${rF(-s*1.1)} ${rF(s*.07)} ${rF(-s*1.02)} 0 ${rF(-s*.93)}C${rF(-s*.07)} ${rF(-s*1.02)} ${rF(-s*.22)} ${rF(-s*1.1)} ${rF(-s*.4)} ${rF(-s*.98)}C${rF(-s*.78)} ${rF(-s*.72)} ${rF(-s*.55)} ${rF(-s*.1)} 0 0Z`;
  let v='';for(let k=-2;k<=2;k++){const g=k*14*rD;v+=`M0 ${rF(-s*.06)}Q${rF(Math.sin(g)*s*.3)} ${rF(-s*.45)} ${rF(Math.sin(g)*s*.62)} ${rF(-Math.cos(g)*s*.8)}`}
  const side=R()<.5?1:-1;
  return `<g transform="translate(${rF(x)} ${rF(y)}) rotate(${rF(a/rD)})"><path d="${d}" fill="${f}"/><path d="M0 0C${rF(s*.3)} ${rF(-s*.08)} ${rF(s*.3)} ${rF(-s*.32)} 0 ${rF(-s*.38)}C${rF(-s*.3)} ${rF(-s*.32)} ${rF(-s*.3)} ${rF(-s*.08)} 0 0Z" fill="${c.petd}" opacity=".32"/>
    <path d="${v}" fill="none" stroke="${c.petd}" stroke-width=".45" opacity=".55"/><path d="M${rF(side*s*.52)} ${rF(-s*.3)}C${rF(side*s*.74)} ${rF(-s*.62)} ${rF(side*s*.6)} ${rF(-s*.9)} ${rF(side*s*.38)} ${rF(-s*.98)}" fill="none" stroke="${back?c.pet:c.petl}" stroke-width="1" opacity=".8"/></g>`}
// a cempaka petal: long and slender, cream or yellow, a fine midline
function rCempaka(R,x,y,a,c){const L=24+R()*14,w=3.4+R()*1.8;
  return `<g transform="translate(${rF(x)} ${rF(y)}) rotate(${rF(a/rD)})"><path d="M0 0C${rF(w)} ${rF(-L*.22)} ${rF(w*.85)} ${rF(-L*.78)} 0 ${rF(-L)}C${rF(-w*.85)} ${rF(-L*.78)} ${rF(-w)} ${rF(-L*.22)} 0 0Z" fill="${c.cem}"/><path d="M0 ${rF(-L*.08)}Q${rF(w*.15)} ${rF(-L*.5)} 0 ${rF(-L*.88)}" fill="none" stroke="${c.cemd}" stroke-width=".45"/></g>`}
// a kenanga petal: long, narrow and twisted; and the whole flower, six of them drooping from a small green heart
function rKenPetal(R,L,w,amp){const N=12,A=[],B=[];for(let i=0;i<=N;i++){const t=i/N,cx=Math.sin(t*Math.PI*1.6)*amp,cy=-t*L,ww=w*Math.pow(Math.sin(Math.PI*Math.min(t*1.08,1)),.7)*(1-.35*Math.abs(Math.sin(t*Math.PI*1.6)));
    A.push(`${rF(cx+ww)} ${rF(cy)}`);B.unshift(`${rF(cx-ww)} ${rF(cy)}`)}
  let mid='';for(let i=1;i<N;i++){const t=i/N;mid+=`${i>1?'L':'M'}${rF(Math.sin(t*Math.PI*1.6)*amp)} ${rF(-t*L)}`}
  return [`M${A.join('L')}L${B.join('L')}Z`,mid]}
function rKenanga(R,x,y,a,c,whole){const L=whole?30+R()*8:26+R()*14,w=2+R()*.9;let s='';
  const n=whole?6:1;for(let i=0;i<n;i++){const g=whole?i*60+(R()-.5)*16:0,[d,m]=rKenPetal(R,L*(whole?.85+R()*.3:1),w,(R()-.5)*5);
    s+=`<g transform="rotate(${rF(g)})"><path d="${d}" fill="${c.ken}"/><path d="${m}" fill="none" stroke="${c.kend}" stroke-width=".4"/></g>`}
  if(whole)s+=`<circle r="3.2" fill="${c.pand}"/><circle r="1.4" fill="${c.kend}"/>`;
  return `<g transform="translate(${rF(x)} ${rF(y)}) rotate(${rF(a/rD)})">${s}</g>`}
// strew rampai over a 390x760 field. dens(x,y) is 0..1; flow(x,y) gives a lie direction for the strips (or null)
function rStrew(c,seed,n,dens,flow,box=[-20,-20,430,800]){const R=rng(seed);const sh=[],pe=[],top=[];let tries=0;
  while(sh.length+pe.length+top.length<n&&tries<n*40){tries++;const x=box[0]+R()*(box[2]-box[0]),y=box[1]+R()*(box[3]-box[1]);if(R()>dens(x,y))continue;
    const f=flow&&flow(x,y),a=f!=null?f+(R()-.5)*1.1:R()*Math.PI*2,k=R();
    if(k<.6)(R()<.8?sh:top).push(rShred(R,x,y,a,c));
    else if(k<.8)pe.push(rRose(R,x,y,R()*Math.PI*2,c));
    else if(k<.9)pe.push(rCempaka(R,x,y,R()*Math.PI*2,c));
    else pe.push(rKenanga(R,x,y,R()*Math.PI*2,c,R()<.22))}
  return `<g fill="none" stroke-linecap="round">${sh.join('')}</g>${pe.join('')}<g fill="none" stroke-linecap="round">${top.join('')}</g>`}
const rCl=v=>Math.max(0,Math.min(1,v));
// the three fields
const rField={
  tabur:(x,y)=>{const ex=(x-195)/168,ey=(y-300)/240,e=Math.sqrt(ex*ex+ey*ey),fe=Math.hypot((x-195)/178,(y-672)/104);return rCl((e-.86)*3)*rCl((fe-1)*4)},
  kon:(x,y)=>{// a stream from the cone's mouth (250,560) up and left, widening and thinning
    const ax=250,ay=575,bx=10,by=420,vx=bx-ax,vy=by-ay,l2=vx*vx+vy*vy,t=((x-ax)*vx+(y-ay)*vy)/l2,px=ax+vx*t,py=ay+vy*t,dd=Math.hypot(x-px,y-py),w=34+t*80;
    if(t<-.12)return 0;const core=rCl(1-dd/w);return rCl(core*(1.15-t*.75))*(y>612&&x<235?.05:1)},
  jalur:(x,y)=>{const cy=392-(x-195)*.12,d=Math.abs(y-cy)/(66+Math.sin(x/37)*14);return rCl(1.2-d*d)}};
const rFlow={kon:(x,y)=>Math.atan2(420-575,10-250)};
// the paper cone: a rolled sheet with its seam, a scalloped rim with punched holes, lying with its mouth up and left
const rCone=c=>{const tip=[382,768],m=[248,566],ax=m[0]-tip[0],ay=m[1]-tip[1],L=Math.hypot(ax,ay),ux=ax/L,uy=ay/L,nx=-uy,ny=ux,r=66,ry=22;
  const P=(t,o)=>[tip[0]+ux*L*t+nx*o,tip[1]+uy*L*t+ny*o];const ang=Math.atan2(ny,nx)/rD;
  const [l0x,l0y]=P(1,r),[r0x,r0y]=P(1,-r);
  // the scalloped rim: an ellipse of little arcs, each with a punched hole
  let sc='',holes='';const N=26;for(let i=0;i<N;i++){const a0=i/N*2*Math.PI,a1=(i+1)/N*2*Math.PI,am=(a0+a1)/2;
    const e=(a,k)=>{const ex=Math.cos(a)*r*k,ey=Math.sin(a)*ry*k;return[m[0]+nx*ex+ux*ey,m[1]+ny*ex+uy*ey]};
    const [x0,y0]=e(a0,1),[x1,y1]=e(a1,1),[xm,ym]=e(am,1.16),[hx,hy]=e(am,1.06);
    sc+=`${i?'':'M'+rF(x0)+' '+rF(y0)}Q${rF(xm)} ${rF(ym)} ${rF(x1)} ${rF(y1)}`;holes+=`<circle cx="${rF(hx)}" cy="${rF(hy)}" r=".9"/>`}
  let band='',dots='';[.86,.8].forEach(t=>{const [a0,b0]=P(t,r*t),[a1,b1]=P(t,-r*t);band+=`M${rF(a0)} ${rF(b0)}Q${rF((a0+a1)/2+ux*8)} ${rF((b0+b1)/2+uy*8)} ${rF(a1)} ${rF(b1)}`});
  for(let k=0;k<=14;k++){const o=(k/14*2-1)*r*.83,[dx,dy]=P(.83,o);dots+=`<circle cx="${rF(dx+ux*8*(1-Math.pow(k/7-1,2)))}" cy="${rF(dy+uy*8*(1-Math.pow(k/7-1,2)))}" r="1"/>`}
  const [s0x,s0y]=P(.1,-6),[s1x,s1y]=P(.55,r*.5),[s2x,s2y]=P(.98,r*.2);
  let hatch='';for(let k=1;k<9;k++){const t=k/9,[hx0,hy0]=P(t,-r*t*.98),[hx1,hy1]=P(t,-r*t*.6);hatch+=`M${rF(hx0)} ${rF(hy0)}L${rF(hx1)} ${rF(hy1)}`}
  return `<g class="rmp-cone"><path d="M${tip[0]} ${tip[1]}L${rF(l0x)} ${rF(l0y)}L${rF(r0x)} ${rF(r0y)}Z" fill="${c.sheet}"/>
    <path d="M${tip[0]} ${tip[1]}L${rF(l0x)} ${rF(l0y)}M${tip[0]} ${tip[1]}L${rF(r0x)} ${rF(r0y)}" fill="none" stroke="${c.ln}" stroke-width="1"/>
    <path d="${hatch}" fill="none" stroke="${c.ln}" stroke-width=".45" opacity=".7"/>
    <path d="M${rF(s0x)} ${rF(s0y)}Q${rF(s1x)} ${rF(s1y)} ${rF(s2x)} ${rF(s2y)}" fill="none" stroke="${c.ln}" stroke-width=".7"/>
    <path d="${band}" fill="none" stroke="${c.ln}" stroke-width=".6"/><g fill="${c.ln}">${dots}</g>
    <path d="${sc}Z" fill="${c.sheet}" stroke="${c.ln}" stroke-width=".8"/><g fill="${c.ln}">${holes}</g>
    <ellipse cx="${m[0]}" cy="${m[1]}" rx="${r*.9}" ry="${ry*.82}" transform="rotate(${rF(ang)} ${m[0]} ${m[1]})" fill="${c.pand}" opacity=".9"/></g>`};
// the rampai heaped in the cone's mouth
const rHeap=c=>rStrew(c,91,60,(x,y)=>{const d=Math.hypot((x-246)/62,(y-560)/40);return d<1?1:0},null,[180,510,320,610]);
const rArt=(c,lay,seed,page)=>{const u=c.ground.slice(1);
  const n=lay==='tabur'?(page?330:360):lay==='kon'?210:220;
  const body=rStrew(c,seed,n,rField[lay],rFlow[lay]);
  return `<svg class="rmp-art" ${NS} viewBox="0 0 390 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><filter id="rmS${u}${lay}" x="-5%" y="-5%" width="110%" height="110%"><feDropShadow dx=".4" dy="1.1" stdDeviation=".7" flood-color="#000" flood-opacity="${c.dk?.45:.22}"/></filter></defs>
    <g filter="url(#rmS${u}${lay})">${lay==='kon'?rCone(c)+rHeap(c):''}<g class="rmp-drift">${body}</g></g></svg>`};
const rLay=th=>th.c.lay||'tabur';
const rVars=c=>`--rnm:${c.nm};--rlab:${c.lab};--rln:${c.ln};--rtx:${c.pagefg}`;
const rNl=(a,b)=>Math.max(6,String(a).length,String(b).length);
const rSprig=`<svg class="rmp-sprig" viewBox="-30 -12 60 16" aria-hidden="true"><path d="M-2 2C-8 -1 -18 -1 -27 -6C-18 -6 -8 -4 -2 2ZM2 2C8 -1 18 -1 27 -6C18 -6 8 -4 2 2Z"/><circle cx="0" cy="2" r="1.6"/></svg>`;
const rWords=(o,L,n1,n2,lay,tagN,rv)=>{const d=o.date?new Date(o.date+'T00:00:00'):null,ok=d&&!isNaN(d);
  const day=ok?esc(DAYS[o.lang][d.getDay()]):'',dm=ok?`${d.getDate()} ${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}`:'',r=c=>rv?` reveal ${c}`:'';
  const names=`<${tagN} class="rmp-n${r('d1')}" style="--nl:${rNl(n1,n2)}"><span>${esc(n1)}</span> <i>&amp;</i> <span>${esc(n2)}</span></${tagN}>`;
  const evl=`<p class="rmp-k${rv?' kicker reveal':''}">${ev(o,L)}</p>`;
  const date=`<p class="rmp-d${r('d2')}">${day?`<i>${day}</i>`:''}<span>${dm}</span></p>`,ven=o.venue?`<p class="rmp-v${r('d2')}">${esc(o.venue)}</p>`:'';
  if(lay==='jalur')return {top:`${evl}${names}`,low:`${date}${ven}`};
  if(lay==='kon')return {top:`${evl}${names}${date}${ven}`,low:''};
  return {top:`${evl}${names}${rSprig}${date}${ven}`,low:''}};
// a few strips and petals for the corner of each card in the skin
const rCorner=c=>K.uri(`<svg ${NS} viewBox="0 0 120 90">${rStrew(c,7,26,(x,y)=>rCl(1.3-Math.hypot(x-120,y)/90),null,[20,-10,130,90])}</svg>`);
FAMILY({key:'rampai',name:'Bunga Rampai',meaning:'Scattered favour flowers',
  blurb:'Shredded pandan, rose, cempaka and kenanga petals strewn across the card, or spilling from a paper cone.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Cormorant Garamond', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=rLay(th),w=rWords(o,L,n1,n2,lay,'h1',1),tm=timeRange(o.start,o.end,o.lang);
    return `<section class="page pg-rampai rmp-${lay}${th.c.dk?' rmp-dk':''}" style="${rVars(th.c)}">
      <div class="rmp-fold">${rArt(th.c,lay,lay==='kon'?17:29,1)}<div class="rmp-txt">${w.top}</div>${w.low?`<div class="rmp-low">${w.low}</div>`:''}</div>
      <div class="rmp-more">${o.bismillah?'<p class="rmp-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}${rSprig}
        ${o.hijri?`<p class="rmp-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="rmp-tm">${tm}</p>`:''}
        <a class="rmp-btn" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=rLay(th),w=rWords(o,L,n1,n2,lay,'p',0);
    return `<div class="cover cv-rampai rmp-${lay}${th.c.dk?' rmp-dk':''}" style="${rVars(th.c)}">${rArt(th.c,lay,lay==='kon'?5:lay==='jalur'?11:3,0)}
      <div class="rmp-txt">${w.top}</div>${w.low?`<div class="rmp-low">${w.low}</div>`:''}
      <div class="rmp-foot">${guest?`<p class="rmp-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="rmp-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+rVars(th.c)+';--rcorner:'+rCorner(th.c);const sc=$('.scroller',el),pg=$('.pg-rampai',el);
    const ph=$('.couple-ph.front',el),more=$('.rmp-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the three layouts.
  // pan/pand/panl = the three pandan greens, pet/petl/petd = rose, cem/cemd = cempaka, ken/kend = kenanga, nm = names, lab = italic lines, ln = fine rules
  themes:[
    {k:'jambu',n:'Jambu',desc:'Rampai strewn round the edges of blush paper',c:{lay:'tabur',show:1,ground:'#f6e9e4',sheet:'#fffaf6',ink:'#45292f',accent:'#8e3b4f',gold:'#b8917c',pagefg:'#45292f',
      nm:'#7a2c40',lab:'#8e4a5a',ln:'#b48a86',pan:'#6f9658',pand:'#3f6331',panl:'#a3c288',pet:'#e0889a',petl:'#f6c9d1',petd:'#a8475f',cem:'#f3e3b6',cemd:'#c4a35f',ken:'#d8d27c',kend:'#8f8a36'}},
    {k:'pandan',n:'Pandan',desc:'A paper cone spilling rampai across pale green paper',c:{lay:'kon',show:1,ground:'#edf1e4',sheet:'#fcfcf5',ink:'#2c3826',accent:'#3f5f33',gold:'#a79b6c',pagefg:'#2c3826',
      nm:'#2f4a26',lab:'#4f6a40',ln:'#8c9a70',pan:'#6a9550',pand:'#3a5f2c',panl:'#9fc383',pet:'#e7b3b6',petl:'#f8dfe0',petd:'#b77479',cem:'#f5ebcd',cemd:'#c4ad6c',ken:'#d6d27e',kend:'#8c8838'}},
    {k:'gading',n:'Gading',desc:'Rampai strewn round the edges of ivory paper',c:{lay:'tabur',ground:'#f6f0e2',sheet:'#fffcf4',ink:'#3c3226',accent:'#7a5e38',gold:'#b49c6c',pagefg:'#3c3226',
      nm:'#5e4526',lab:'#7c6544',ln:'#b4a07a',pan:'#7a9c5c',pand:'#486634',panl:'#aac68e',pet:'#e6aaa6',petl:'#f6d9d5',petd:'#b26f6a',cem:'#f2dc9e',cemd:'#bf9a4a',ken:'#d9d27a',kend:'#8e8836'}},
    {k:'ungu',n:'Ungu',desc:'A path of rampai across deep aubergine',c:{lay:'jalur',show:1,dk:1,ground:'#2d1f33',sheet:'#fbf7fb',ink:'#36283e',accent:'#6a4c86',gold:'#c8ad7c',pagefg:'#f1e8f2',
      nm:'#f6ecf3',lab:'#d9c0dc',ln:'#a58aa8',pan:'#7fa463',pand:'#4f7a3c',panl:'#aed08f',pet:'#d78fb0',petl:'#f2c6da',petd:'#9b4a73',cem:'#f4e6c2',cemd:'#c9aa6a',ken:'#dcd683',kend:'#9a9440'}},
    {k:'pic',n:'Pic',desc:'A paper cone spilling rampai across peach paper',c:{lay:'kon',ground:'#f9ebe0',sheet:'#fffaf4',ink:'#45291e',accent:'#93492b',gold:'#c39a76',pagefg:'#45291e',
      nm:'#7d3a20',lab:'#93573a',ln:'#bf9478',pan:'#749a58',pand:'#43663a',panl:'#a6c58b',pet:'#ef9c82',petl:'#fbd5c6',petd:'#bb5c42',cem:'#f4e3b8',cemd:'#c6a260',ken:'#d9d37d',kend:'#8f8a38'}},
    {k:'emas',n:'Emas',desc:'A path of rampai across cream and gold paper',c:{lay:'jalur',show:1,ground:'#f5efdc',sheet:'#fffcf1',ink:'#3b3120',accent:'#6e521c',gold:'#b8954a',pagefg:'#3b3120',
      nm:'#5a4214',lab:'#7a6232',ln:'#b8a06a',pan:'#76985a',pand:'#456434',panl:'#a8c48c',pet:'#c9424f',petl:'#eea0a6',petd:'#8a2230',cem:'#f2d78f',cemd:'#b98f36',ken:'#d6cf78',kend:'#8a8534'}},
    {k:'merah',n:'Merah',desc:'Rampai strewn round the edges of deep crimson',c:{lay:'tabur',show:1,dk:1,ground:'#5e1820',sheet:'#fff8f2',ink:'#45262a',accent:'#8e2433',gold:'#d2b07c',pagefg:'#f7e9e1',
      nm:'#fbefe6',lab:'#efc9b9',ln:'#c99a86',pan:'#86ad68',pand:'#557c40',panl:'#b3d496',pet:'#e8a3a8',petl:'#f8d6d8',petd:'#b75562',cem:'#f6e7c3',cemd:'#cdab68',ken:'#ddd785',kend:'#9b9542'}},
    {k:'nila',n:'Nila',desc:'A paper cone spilling rampai across deep indigo',c:{lay:'kon',show:1,dk:1,ground:'#1d2640',sheet:'#f6f1e6',ink:'#28304a',accent:'#2f3f6b',gold:'#c9ae78',pagefg:'#ece6da',
      nm:'#f6f0e2',lab:'#d6c49a',ln:'#9a8a68',pan:'#7fa665',pand:'#4d7a3d',panl:'#aed292',pet:'#ecb2ba',petl:'#fae0e4',petd:'#b86d7b',cem:'#f5e8c6',cemd:'#c9a868',ken:'#dcd684',kend:'#9a9440'}},
  ]});
