/* ebru (round 12, redrawn): Turkish marbled paper, made the way it is made on the bath. Colours are dropped on the size
   one after another, each drop pushing the earlier ones aside into veined stones (battal); then a comb or a stylus is drawn
   through. The maths is the real thing: every drop and every stroke of the comb is applied to every earlier edge, so the
   curves stay crisp vector lines at any size. No noise, no blur.
   Three ways of laying out the card, each in light and dark:
     tarak   gelgit (combed back and forth into chevrons) across the head of the card, cut clean; the wording centred below
             on plain paper, a thin strip of the same sheet at the foot;
     sisi    a tall strip of fine-combed (tarakli) marbling pulled into chevrons down the left; the wording flush left beside it;
     akkase  stone marbling over the whole card with a lobed medallion left clean in the middle, as the masked (akkase)
             ebru is made; the wording inside the medallion, the button on the stone.
   Cover: tap "Buka Jemputan"; the wording fades and the sheet lifts off the bath (1.2 s).
   Skin: paper cards with a marbled fore-edge, italic headings over a hairline. */
const ebF=n=>(+n).toFixed(1);
/* ---------- the bath ---------- */
// a shape is a closed outline in the bath; T applies one deformation to every outline, adding points where an edge stretches
let ebU=0,ebV=0;
const ebT=(S,f,cull,tol=3.2)=>{const B=S.box,keep=[];for(const s of S){
  if(cull&&cull(s)){keep.push(s);continue}
  const p=s.p,n=p.length/2,o=[];let ax=p[0],ay=p[1];f(ax,ay);let fx=ebU,fy=ebV;
  const sub=(x0,y0,u0,v0,x1,y1,u1,v1,dp)=>{const du=u1-u0,dv=v1-v0;if(dp<7&&du*du+dv*dv>tol*tol){const mx=(x0+x1)/2,my=(y0+y1)/2;f(mx,my);const mu=ebU,mv=ebV;sub(x0,y0,u0,v0,mx,my,mu,mv,dp+1);o.push(mu,mv);sub(mx,my,mu,mv,x1,y1,u1,v1,dp+1)}};
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  for(let i=1;i<=n;i++){const j=(i%n)*2,bx=p[j],by=p[j+1];f(bx,by);const gx=ebU,gy=ebV;
    o.push(fx,fy);if(fx<x0)x0=fx;if(fx>x1)x1=fx;if(fy<y0)y0=fy;if(fy>y1)y1=fy;sub(ax,ay,fx,fy,bx,by,gx,gy,0);ax=bx;ay=by;fx=gx;fy=gy}
  s.p=o;s.b=[x0,y0,x1,y1];
  // a stone pushed well off the sheet never comes back
  if(!B||!(x1<B[0]-70||x0>B[2]+70||y1<B[1]-70||y0>B[3]+70))keep.push(s)}
  S.length=0;S.push(...keep)};
// a drop of colour at (cx,cy): everything already on the bath is pushed out radially so the areas are kept
// (stones more than 9 radii away move less than a twentieth of a radius, and are left where they are)
const ebDrop=(S,cx,cy,r,c)=>{const r2=r*r,far=r*9;ebT(S,(x,y)=>{const dx=x-cx,dy=y-cy,d2=dx*dx+dy*dy||1e-6,k=Math.sqrt(1+r2/d2);ebU=cx+dx*k;ebV=cy+dy*k},
    s=>s.b[0]>cx+far||s.b[2]<cx-far||s.b[1]>cy+far||s.b[3]<cy-far);
  const n=Math.max(18,Math.round(r*1.3)),p=[];for(let i=0;i<n;i++){const a=i/n*6.2832;p.push(cx+r*Math.cos(a),cy+r*Math.sin(a))}S.push({p,c,b:[cx-r,cy-r,cx+r,cy+r]})};
// one tine of the comb drawn along a line: points near the line move with it, falling off with distance
const ebTine=(S,ax,ay,mx,my,z,l)=>ebT(S,(x,y)=>{const d=Math.abs((x-ax)*my-(y-ay)*mx),k=z*l/(d+l);ebU=x+mx*k;ebV=y+my*k});
const ebWave=(S,mx,my,A,wl,ph)=>ebT(S,(x,y)=>{const k=A*Math.sin((x*my-y*mx)*6.2832/wl+ph);ebU=x+mx*k;ebV=y+my*k});
// thin points out (keep a point every ~1.6 units) and write the path
const ebPath=p=>{let d='M'+ebF(p[0])+' '+ebF(p[1]),lx=p[0],ly=p[1];for(let i=2;i<p.length;i+=2){if(Math.hypot(p[i]-lx,p[i+1]-ly)<1.6)continue;lx=p[i];ly=p[i+1];d+='L'+ebF(lx)+' '+ebF(ly)}return d+'Z'};
const ebRender=(S,c,w,h)=>{let o='';for(const s of S){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<s.p.length;i+=2){const x=s.p[i],y=s.p[i+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<-4||x0>w+4||y1<-4||y0>h+4)continue;o+=`<path d="${ebPath(s.p)}" fill="${s.c}"/>`}
  return `<rect width="${w}" height="${h}" fill="${c.m0}"/><g stroke="${c.vein}" stroke-width=".55" stroke-opacity=".55" stroke-linejoin="round">${o}</g>`};
// sprinkle the colours in turn over a field (x0..x1, y0..y1); later colours are dropped smaller, as the bath fills
const ebSprinkle=(S,R,c,x0,y0,x1,y1,n,r0,r1)=>{const cols=c.drops;cols.forEach((col,k)=>{const sh=1-k*.1;for(let i=0;i<n;i++)ebDrop(S,x0+R()*(x1-x0),y0+R()*(y1-y0),(r0+R()*(r1-r0))*sh,col)})};
/* the three sheets */
function ebGelgit(c,seed){const R=rng(seed),S=[],w=400,h=340;S.box=[0,0,w,h];ebSprinkle(S,R,c,-40,-40,w+40,h+40,60,9,18);
  // the comb back and forth: tines down, then tines between them up, then a gentle wave across
  for(let x=-22;x<=w+22;x+=22)ebTine(S,x,0,0,1,22,8);for(let x=-11;x<=w+22;x+=22)ebTine(S,x,0,0,-1,22,8);
  ebWave(S,1,0,4,110,R()*6);return {w,h,svg:ebRender(S,c,w,h)}}
/* battal: stones packed edge to edge. Sites are scattered with a spacing that drifts slowly over the sheet (small stones
   in one place, larger in another, as the colour spreads on the size); each stone is the area nearer its own site than
   any other, so neighbours push each other into irregular polygons; the corners are rounded off, which leaves the
   ground showing only as hairline veins and tiny pockets where three stones meet; a pale vein rims every stone. */
function ebStones(c,seed,w,h){const R=rng(seed),p1=R()*6,p2=R()*6,p3=R()*6,G=8,gw=Math.ceil((w+80)/G),gh=Math.ceil((h+80)/G),grid=new Map(),P=[];
  const sp=(x,y)=>{const n=.5+.25*Math.sin(x*.013+y*.006+p1)+.17*Math.sin(x*.004-y*.011+p2)+.08*Math.sin(y*.031+p3);return 11+n*24};
  const key=(i,j)=>i*10000+j;
  for(let t=0;t<26000;t++){const x=-40+R()*(w+80),y=-40+R()*(h+80),r=sp(x,y),gi=Math.floor((x+40)/G),gj=Math.floor((y+40)/G),k=Math.ceil(38/G);let ok=true;
    for(let i=gi-k;i<=gi+k&&ok;i++)for(let j=gj-k;j<=gj+k&&ok;j++){const L=grid.get(key(i,j));if(L)for(const q of L){if(Math.hypot(q[0]-x,q[1]-y)<(r+q[2])/2){ok=false;break}}}
    if(ok){const q=[x,y,r];P.push(q);const kk=key(gi,gj);(grid.get(kk)||grid.set(kk,[]).get(kk)).push(q)}}
  const col=c.stones,by={};
  for(const s of P){const [x,y]=s;if(x<-30||x>w+30||y<-30||y>h+30)continue;
    let poly=[[x-60,y-60],[x+60,y-60],[x+60,y+60],[x-60,y+60]];
    const gi=Math.floor((x+40)/G),gj=Math.floor((y+40)/G),k=Math.ceil(60/G);
    for(let i=gi-k;i<=gi+k;i++)for(let j=gj-k;j<=gj+k;j++){const L=grid.get(key(i,j));if(!L)continue;for(const q of L){if(q===s)continue;
      const nx=q[0]-x,ny=q[1]-y,mx=(x+q[0])/2,my=(y+q[1])/2,o=[];
      for(let a=0;a<poly.length;a++){const A=poly[a],B=poly[(a+1)%poly.length],da=(A[0]-mx)*nx+(A[1]-my)*ny,db=(B[0]-mx)*nx+(B[1]-my)*ny;
        if(da<=0)o.push(A);if((da<0)!==(db<0)){const t=da/(da-db);o.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t])}}
      poly=o;if(poly.length<3)break}}
    if(poly.length<3)continue;
    // pull in a hair, then round the corners through the edge midpoints
    poly=poly.map(([px,py])=>{const dx=px-x,dy=py-y,d=Math.hypot(dx,dy)||1,k=Math.max(0,1-.7/d);return [x+dx*k,y+dy*k]});
    const n=poly.length,lp=(A,B,t)=>ebF(A[0]+(B[0]-A[0])*t)+' '+ebF(A[1]+(B[1]-A[1])*t);let d='';
    for(let i=0;i<n;i++){const v=poly[i],pv=poly[(i+n-1)%n],nx=poly[(i+1)%n];d+=(i?'L':'M')+lp(v,pv,.44)+'Q'+ebF(v[0])+' '+ebF(v[1])+' '+lp(v,nx,.44)}
    const cc=col[Math.floor(R()*col.length)];(by[cc]=by[cc]||[]).push(d+'Z')}
  return `<rect width="${w}" height="${h}" fill="${c.m0}"/><g stroke="${c.vein}" stroke-width=".8" stroke-linejoin="round">${Object.keys(by).map(k=>`<path fill="${k}" d="${by[k].join('')}"/>`).join('')}</g>`}
function ebBattal(c,seed){return {w:400,h:760,svg:ebStones(c,seed,400,760)}}
/* tarakli: the stones drawn out by a fine comb into long streaks with pointed ends, row on row, then a gentle chevron
   (gelgit) pulled across them; the ground shows only where one streak gives way to the next */
function ebSal(c,seed){const R=rng(seed),w=150,h=760,col=c.stones,by={};
  const zig=t=>.6366*Math.asin(.94*Math.sin(t*6.2832)),f=(x,y)=>[x,y+8*zig(x/36+.25)+2.5*Math.sin(y*.045)];
  for(let y=-20;y<h+20;){const rh=1.6+R()*3.4;let x=-20-R()*30;
    while(x<w+20){const L=14+R()*70,cc=col[Math.floor(R()*col.length)],N=Math.max(8,Math.round(L/3)),top=[],bot=[];
      for(let i=0;i<=N;i++){const s=i/N,xx=x+L*s,hh=rh*.5*Math.pow(Math.sin(Math.PI*s),.55);const a=f(xx,y+rh/2-hh),b=f(xx,y+rh/2+hh);top.push(ebF(a[0])+' '+ebF(a[1]));bot.unshift(ebF(b[0])+' '+ebF(b[1]))}
      (by[cc]=by[cc]||[]).push('M'+top.join('L')+'L'+bot.join('L')+'Z');x+=L+.6}
    y+=rh+.35}
  return {w,h,svg:`<rect width="${w}" height="${h}" fill="${c.m0}"/>${Object.keys(by).map(k=>`<path fill="${k}" d="${by[k].join('')}"/>`).join('')}`}}
// the medallion left clean in the akkase sheet: an ogival oval with a lobed edge and pointed finials top and bottom
const ebMedal=(cx,cy,a,b,lob)=>{let d='';const n=360;for(let i=0;i<n;i++){const t=i/n*6.2832,s=Math.sin(t),co=Math.cos(t);
  const tip=Math.pow(Math.abs(co),40)*.09,lb=lob*Math.abs(Math.sin(t*20));const rx=a*(1+lb),ry=b*(1+tip+lb*.6);
  d+=(i?'L':'M')+ebF(cx+rx*s)+' '+ebF(cy-ry*co)}return d+'Z'};
/* small sheet for the button, the foot strip and the skin's fore-edge */
function ebStrip(c,seed){const R=rng(seed),S=[],w=200,h=80;S.box=[0,0,w,h];ebSprinkle(S,R,c,-20,-20,w+20,h+20,6,7,14);
  for(let x=-14;x<=w+14;x+=14)ebTine(S,x,0,0,1,16,4);for(let x=-7;x<=w+14;x+=14)ebTine(S,x,0,0,-1,16,4);
  return `<svg ${NS} viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${ebRender(S,c,w,h)}</svg>`}

const ebCache={};
const ebLay=th=>th.c.lay||'tarak';
const ebSeed=th=>[...(th.id||th.k||'x')].reduce((a,ch)=>a+ch.charCodeAt(0),0)%97+5;
const ebSheet=(th)=>{const k=(th.id||th.k)+'s';if(ebCache[k])return ebCache[k];const c=th.c,lay=ebLay(th),sd=ebSeed(th);let out;
  if(lay==='sisi'){const m=ebSal(c,sd);out=`<svg class="ebr-bath" ${NS} viewBox="0 0 ${m.w} ${m.h}" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${m.svg}</svg>`}
  else if(lay==='akkase'){const m=ebBattal(c,sd),md=ebMedal(200,368,152,246,.016);
    out=`<svg class="ebr-bath" ${NS} viewBox="0 0 ${m.w} ${m.h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${m.svg}
      <path d="${md}" fill="${c.sheet}"/><path d="${md}" fill="none" stroke="${c.edge}" stroke-width="1.1"/>
      <path d="${ebMedal(200,368,141,234,0)}" fill="none" stroke="${c.edge}" stroke-width=".5" opacity=".75"/></svg>`}
  else{const m=ebGelgit(c,sd);out=`<svg class="ebr-bath" ${NS} viewBox="0 0 ${m.w} ${m.h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${m.svg}</svg>`}
  return ebCache[k]=out};
const ebVars=(th)=>{const c=th.c,k=(th.id||th.k)+'t';const strip=ebCache[k]||(ebCache[k]=K.uri(ebStrip(c,ebSeed(th)+9)));
  return `--ebs:${strip};--lab:${c.lab};--edge:${c.edge};--ebnm:${c.accent}`};
const ebTime=(o)=>o.start?timeRange(o.start,o.end,o.lang):'';
const ebNames=(o,tagN,cls='')=>{const [n1,n2]=coverNames(o),lg=Math.max(n1.length,n2.length)>9?' ebr-long':'';
  return `<${tagN} class="ebr-n${cls}${lg}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tagN}>`};
const ebWhen=o=>o.date?`<p class="ebr-d">${esc(fmtDate(o.date,o.lang))}</p>`:'';

FAMILY({key:'ebru',name:'Ebru',meaning:'Marbled paper',
  blurb:'Marbled paper made the real way, combed into chevrons, waves or stones, with your names on a clean area.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Cormorant Garamond', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const en=o.lang==='en',tm=ebTime(o),lay=ebLay(th);
    return `<section class="page pg-ebru ebr-${lay}" style="${ebVars(th)}">
      <div class="ebr-fold">${ebSheet(th)}${lay==='tarak'?'<i class="ebr-foot-strip"></i>':''}
        <div class="ebr-txt"><p class="ebr-k kicker reveal">${ev(o,L)}</p>${ebNames(o,'h1',' reveal d1')}
          <div class="reveal d2">${ebWhen(o)}${o.venue?`<p class="ebr-ven">${esc(o.venue)}</p>`:''}</div></div></div>
      <div class="ebr-more">
        ${o.hijri?`<p class="ebr-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="ebr-tm">${tm}</p>`:''}
        <a class="ebr-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const en=o.lang==='en',lay=ebLay(th);
    return `<div class="cover cv-ebru ebr-${lay}" style="${ebVars(th)}"><div class="ebr-lift">${ebSheet(th)}${lay==='tarak'?'<i class="ebr-foot-strip"></i>':''}</div>
      <div class="ebr-txt"><p class="ebr-k">${ev(o,L)}</p>${ebNames(o,'p')}${ebWhen(o)}${lay!=='tarak'&&o.venue?`<p class="ebr-ven">${esc(o.venue)}</p>`:''}
        ${lay==='akkase'&&guest?`<p class="ebr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}</div>
      <div class="ebr-foot">${lay!=='akkase'&&guest?`<p class="ebr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}
        <${tag} class="ebr-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+ebVars(th);const sc=$('.scroller',el),pg=$('.pg-ebru',el);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px');const d=$('.dock',el)?.offsetHeight||0;if(pg)pg.style.setProperty('--ebdock',d+'px')};
    fit();requestAnimationFrame(fit);if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    const ph=$('.pg-ebru .couple-ph.front',el),more=$('.pg-ebru .ebr-more',el);if(ph&&more)more.prepend(ph);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the three sheets; drops = the colours in the order they go on the bath
  themes:[
    {k:'mawar',n:'Mawar',desc:'Blush paper, rose marbling combed into chevrons',c:{show:1,lay:'tarak',ground:'#f6ece7',sheet:'#fdf8f4',ink:'#3b2a2c',accent:'#7d2a42',lab:'#7b3346',gold:'#b38a5a',edge:'#b8906a',pagefg:'#3b2a2c',
      m0:'#f2dcd6',vein:'#6e3343',drops:['#c98093','#f8ece6','#9a4d60','#dca2ad','#7f8c5c','#f4e2da']}},
    {k:'biru',n:'Biru Emas',desc:'Lapis stone marbling round a clean medallion',c:{show:1,lay:'akkase',ground:'#e4ebf3',sheet:'#f8fafc',ink:'#1f2a3d',accent:'#22427a',lab:'#2e4876',gold:'#b08a42',edge:'#a88a4c',pagefg:'#1f2a3d',
      m0:'#d9cfb4',vein:'#f3eee0',stones:['#a9bcd8','#a9bcd8','#a9bcd8','#8fa8cc','#34507f','#34507f','#c6a25c'],drops:['#34507f','#f3eee0','#a9bcd8','#c6a25c']}},
    {k:'teal',n:'Hijau Laut',desc:'A strip of finely combed teal marbling down the left',c:{show:1,lay:'sisi',ground:'#eef4f1',sheet:'#f8fbf8',ink:'#1d2c2a',accent:'#1d5a53',lab:'#245650',gold:'#a98c4c',edge:'#a68b55',pagefg:'#1d2c2a',
      m0:'#efe6d6',vein:'#17423d',stones:['#2f7a72','#2f7a72','#9cc8c0','#9cc8c0','#cf8a6e'],drops:['#2f7a72','#f3ece0','#9cc8c0','#cf8a6e']}},
    {k:'oker',n:'Oker',desc:'Ochre and sienna marbling combed into chevrons',c:{lay:'tarak',ground:'#f4ebd9',sheet:'#fdf9f0',ink:'#3a2a18',accent:'#74420f',lab:'#74481c',gold:'#b08a3e',edge:'#b08f55',pagefg:'#3a2a18',
      m0:'#efdcb2',vein:'#4e2e10',drops:['#aa6c2e','#faf1dc','#d6ab62','#6a4018','#a8452a','#f3e4c4']}},
    {k:'hijau',n:'Hijau',desc:'Deep green, a strip of finely combed marbling',c:{show:1,lay:'sisi',ground:'#15261d',sheet:'#18291f',ink:'#f1ecdc',accent:'#e6cd8c',lab:'#d6c796',gold:'#c9a75a',edge:'#b39553',pagefg:'#eef0e4',
      m0:'#0f1d15',vein:'#0b170f',stones:['#3f7a52','#3f7a52','#a9c29a','#a9c29a','#c8a24e'],drops:['#3f7a52','#a9c29a','#c8a24e','#21412e']}},
    {k:'ungu',n:'Ungu',desc:'Plum and lilac stone marbling round a medallion',c:{lay:'akkase',ground:'#201830',sheet:'#271d39',ink:'#f2ebf4',accent:'#ead3a0',lab:'#dccbe8',gold:'#c4a45a',edge:'#b59a5c',pagefg:'#efe8f3',
      m0:'#17111f',vein:'#3c3054',stones:['#5a4585','#5a4585','#5a4585','#9a85c0','#9a85c0','#9a85c0','#b59a5c'],drops:['#5a4585','#9a85c0','#b59a5c','#2e2246']}},
    {k:'merah',n:'Merah',desc:'Turkey red, indigo and cream combed into chevrons',c:{show:1,lay:'tarak',ground:'#3e1017',sheet:'#43121a',ink:'#f7ede3',accent:'#f0d69c',lab:'#f0d9c2',gold:'#c8a256',edge:'#b8954f',pagefg:'#f4e9df',
      m0:'#7a1d22',vein:'#2a090c',drops:['#c04a3c','#efe2c8','#223a66','#8e2327','#c9a24a','#e7d6b6']}},
    {k:'hitam',n:'Hitam',desc:'Black and gold stone marbling round a medallion',c:{show:1,lay:'akkase',ground:'#121212',sheet:'#161515',ink:'#efe9dc',accent:'#ddbd70',lab:'#d4cab6',gold:'#c3a25a',edge:'#b0924f',pagefg:'#efe9dc',
      m0:'#060606',vein:'#3a3834',stones:['#2c2b29','#2c2b29','#2c2b29','#4d4a45','#4d4a45','#4d4a45','#a88a4e'],drops:['#2c2b29','#4d4a45','#a88a4e','#1a1a1a']}},
  ]});
