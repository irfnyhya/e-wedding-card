/* herb (batch 2): the card is a museum herbarium sheet, filling the screen. A pressed specimen drawn in fine line
   (melati, bunga raya, teratai, pandan or kenanga), held down with gummed linen strips, with the collector's label
   typed in: the couple's names as the specimen, the date it was gathered, the dewan as the locality.
   Two layouts, each light and dark:
     helai   the specimen fills the sheet; the guest's name is typed on a slip at the top, a fragment packet beside it;
             the collector's label sits at the foot, with a ruler, an accession stamp and the open slip.
     kepala  the herbarium's printed head across the top (the event), the names set beneath it flush left like a
             species name, the specimen rising from the foot; a small label and the stamp at its side.
   Cover: tap the slip and the sheet is lifted away. Page: the same sheet, with the time and the hijri date.
   Skin: mounted labels held by two linen strips, typed headings on a printed rule. */
needFont('Special+Elite');
const hxF=v=>(+v).toFixed(1);
/* ---------- drawing kit: everything a specimen is made of ---------- */
// a closed or open smooth path through points (Catmull-Rom as cubic Béziers)
function hxSmooth(p,closed){const n=p.length;if(n<2)return '';const g=i=>closed?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];
  let d=`M${hxF(p[0][0])} ${hxF(p[0][1])}`;const m=closed?n:n-1;
  for(let i=0;i<m;i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);
    d+=`C${hxF(b[0]+(c[0]-a[0])/6)} ${hxF(b[1]+(c[1]-a[1])/6)} ${hxF(c[0]-(e[0]-b[0])/6)} ${hxF(c[1]-(e[1]-b[1])/6)} ${hxF(c[0])} ${hxF(c[1])}`}
  return d+(closed?'Z':'')}
// points on a quadratic curve
const hxQ=(x0,y0,cx,cy,x1,y1,n=24)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[u*u*x0+2*u*t*cx+t*t*x1,u*u*y0+2*u*t*cy+t*t*y1]});
// the normal at point i of a polyline
const hxN=(c,i)=>{const n=c.length-1,a=c[Math.max(0,i-1)],b=c[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;return[-dy/d,dx/d]};
// a strap of width wf(t) along a centreline: leaves, petals, pandan blades. teeth: a serrated or prickly edge
function hxStrap(c,wf,teeth=0){const n=c.length-1,L=[],R=[];
  for(let i=0;i<=n;i++){const t=i/n,[nx,ny]=hxN(c,i);let w=wf(t);const tw=teeth&&i>1&&i<n-1&&i%2?teeth:0;
    L.push([c[i][0]+nx*(w+tw),c[i][1]+ny*(w+tw)]);R.push([c[i][0]-nx*(w+tw*.6),c[i][1]-ny*(w+tw*.6)])}
  const pts=[...L,...R.reverse()];
  return teeth?'M'+pts.map(p=>hxF(p[0])+' '+hxF(p[1])).join('L')+'Z':hxSmooth(pts,true)}
// side veins of a leaf: pairs from the midrib, curving toward the tip
function hxVeins(c,wf,k,reach=.13,skip=.1){const n=c.length-1;let d='';
  for(let j=1;j<=k;j++){const t=skip+(.86-skip)*j/(k+1),i=Math.round(t*n),i2=Math.min(n,Math.round((t+reach)*n)),im=Math.min(n,Math.round((t+reach*.35)*n));
    const [nx,ny]=hxN(c,i2),[mx,my]=hxN(c,im),w=wf(i2/n)*.86,wm=wf(im/n)*.4;
    [1,-1].forEach(s=>{d+=`M${hxF(c[i][0])} ${hxF(c[i][1])}Q${hxF(c[im][0]+mx*wm*s)} ${hxF(c[im][1]+my*wm*s)} ${hxF(c[i2][0]+nx*w*s)} ${hxF(c[i2][1]+ny*w*s)}`})}
  return d}
const hxDeg=Math.PI/180;
// one leaf: base x,y, angle a (degrees), length, half-width, bend (sideways curve), teeth
function hxLeaf(x,y,a,len,wid,{bend=.12,teeth=0,veins=6,pet=8,shape='ovate'}={}){
  const ca=Math.cos(a*hxDeg),sa=Math.sin(a*hxDeg),bx=x+ca*pet,by=y+sa*pet,tx=bx+ca*len,ty=by+sa*len,mx=(bx+tx)/2-sa*len*bend,my=(by+ty)/2+ca*len*bend;
  const c=hxQ(bx,by,mx,my,tx,ty,teeth?36:26);
  const wf=shape==='lance'?t=>wid*Math.pow(Math.sin(Math.PI*Math.pow(t,.7)),1.1):shape==='round'?t=>wid*Math.pow(Math.sin(Math.PI*Math.pow(t,.9)),.6):t=>wid*Math.pow(Math.sin(Math.PI*Math.pow(t,.78)),.9);
  return `${pet?`<path class="s2" d="M${hxF(x)} ${hxF(y)}L${hxF(bx)} ${hxF(by)}"/>`:''}<path class="lf" d="${hxStrap(c,wf,teeth)}"/><path class="v" d="${hxSmooth(c.filter((_,i)=>i%3===0||i===c.length-1).slice(0,-1))}${hxVeins(c,wf,veins)}"/>`}
// a stem through points, as one line
const hxStem=(p,cls='s')=>`<path class="${cls}" d="${hxSmooth(p)}"/>`;
// a point and direction along a polyline, at fraction t
function hxAt(p,t){const segs=[];let tot=0;for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);segs.push(l);tot+=l}
  let s=t*tot;for(let i=0;i<segs.length;i++){if(s<=segs[i]||i===segs.length-1){const f=Math.min(1,s/segs[i]),a=p[i],b=p[i+1];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(b[1]-a[1],b[0]-a[0])/hxDeg]}s-=segs[i]}}
// a gummed linen strip laid across a stem
const hxTape=(x,y,a,w=34,h=7)=>`<rect class="tp" x="${hxF(x-w/2)}" y="${hxF(y-h/2)}" width="${w}" height="${h}" transform="rotate(${hxF(a)} ${hxF(x)} ${hxF(y)})"/>`;
// a petal from a centre, pointing at angle a
const hxPetal=(x,y,a,r0,len,wid,shape=t=>Math.pow(Math.sin(Math.PI*t),.6),bend=0,cls='fl')=>{const ca=Math.cos(a*hxDeg),sa=Math.sin(a*hxDeg),bx=x+ca*r0,by=y+sa*r0,tx=bx+ca*len,ty=by+sa*len;
  const c=hxQ(bx,by,(bx+tx)/2-sa*len*bend,(by+ty)/2+ca*len*bend,tx,ty,18);return `<path class="${cls}" d="${hxStrap(c,t=>wid*shape(t))}"/>`};

/* ---------- the five specimens, viewBox 0 0 300 420, the cut stem at the foot ---------- */
// melati (Jasminum sambac): a woody stem, paired leaves, clusters of double white flowers and buds
function hxJasmine(x,y,s,rot,r){let d='';const n=9;for(let i=0;i<n;i++)d+=hxPetal(x,y,rot+i*360/n+r()*8,s*.12,s*.88,s*.2);
  for(let i=0;i<6;i++)d+=hxPetal(x,y,rot+20+i*60,s*.06,s*.5,s*.17);
  return d+`<circle class="fc" cx="${hxF(x)}" cy="${hxF(y)}" r="${hxF(s*.13)}"/>`}
function hxBud(x,y,a,len,wid){const ca=Math.cos(a*hxDeg),sa=Math.sin(a*hxDeg);let d=hxPetal(x,y,a,0,len,wid,t=>Math.pow(Math.sin(Math.PI*Math.pow(t,.62)),.85));
  for(let i=-2;i<=2;i++){const b=(a+180+i*24)*hxDeg;d+=`<path class="v" d="M${hxF(x+ca*1.5)} ${hxF(y+sa*1.5)}l${hxF(Math.cos(b)*-5)} ${hxF(Math.sin(b)*-5)}"/>`}return d}
function spMelati(){const r=rng(11);let L='',S='',F='',T='';
  const main=[[156,418],[150,350],[141,282],[147,214],[139,148],[146,84],[142,52]];
  const b1=[[141,282],[176,246],[208,206],[226,166],[232,132]],b2=[[147,214],[118,186],[92,152],[76,118]];
  S+=hxStem(main)+hxStem(b1)+hxStem(b2,'s2');
  [[.12,72,30],[.3,66,27],[.5,58,24],[.7,46,19]].forEach(([t,len,w],i)=>{const [x,y,a]=hxAt(main,t);const sp=62+r()*12;
    L+=hxLeaf(x,y,a-sp+(i%2?6:-4),len,w,{bend:.1+r()*.08})+hxLeaf(x,y,a+sp,len*.94,w*.96,{bend:-.1-r()*.08})});
  [[.3,50,21],[.65,40,17]].forEach(([t,len,w])=>{const [x,y,a]=hxAt(b1,t);L+=hxLeaf(x,y,a-66,len,w,{bend:.14})+hxLeaf(x,y,a+70,len*.9,w,{bend:-.12})});
  {const [x,y,a]=hxAt(b2,.45);L+=hxLeaf(x,y,a-64,42,18,{bend:.12})+hxLeaf(x,y,a+66,38,16,{bend:-.1})}
  // flower clusters on short stalks
  const cl=(cx,cy,list)=>list.forEach(([dx,dy,k,s])=>{const x=cx+dx,y=cy+dy;S+=`<path class="s2" d="M${hxF(cx)} ${hxF(cy)}Q${hxF(cx+dx*.3)} ${hxF(cy+dy*.7)} ${hxF(x)} ${hxF(y)}"/>`;
    F+=k==='f'?hxJasmine(x,y,s,r()*40,r):hxBud(x,y,Math.atan2(dy,dx)/hxDeg,s,s*.24)});
  cl(142,52,[[-22,-14,'f',19],[16,-24,'f',17],[3,-38,'b',15],[-36,4,'b',13]]);
  cl(232,132,[[18,-18,'f',18],[-6,-30,'b',14],[26,8,'b',12]]);
  cl(76,118,[[-18,-20,'f',17],[8,-26,'b',13]]);
  T+=hxTape(152,370,-12)+hxTape(144,250,8,30)+hxTape(196,224,-40,28)+hxTape(110,176,36,28)+hxTape(146,118,-6,26);
  return {art:L+S+F,tape:T}}
// bunga raya (Hibiscus rosa-sinensis): serrated leaves, one open flower with its long staminal column, one bud
function spRaya(){const r=rng(23);let L='',S='',F='',T='';
  const main=[[150,418],[156,346],[148,276],[158,212],[150,170]];
  S+=hxStem(main);
  [[.14,70,30,-1],[.32,66,29,1],[.5,62,27,-1],[.7,52,23,1]].forEach(([t,len,w,s])=>{const [x,y,a]=hxAt(main,t);L+=hxLeaf(x,y,a+s*(58+r()*10),len,w,{bend:-s*.12,teeth:.9,veins:7,pet:16})});
  const bud=[[154,262],[198,232],[226,214]];S+=hxStem(bud,'s2');
  F+=hxBud(226,214,-38,30,8);
  // the open flower, face on, five overlapping petals with fan veins
  const cx=150,cy=118,R=74,a0=-100;
  for(let k=0;k<5;k++){const a=a0+k*72+r()*6,ca=Math.cos(a*hxDeg),sa=Math.sin(a*hxDeg),tx=cx+ca*R,ty=cy+sa*R;
    const c=hxQ(cx+ca*4,cy+sa*4,(cx+tx)/2-sa*6,(cy+ty)/2+ca*6,tx,ty,30),W=44;
    const wf=t=>W*Math.pow(Math.sin(Math.PI*Math.pow(t,1.45)),.5)*(t>.72?1+.025*Math.sin(t*26):1);
    let v='';for(let j=-4;j<=4;j++){const e=c[Math.round(26-Math.abs(j)*1.6)],[nx,ny]=hxN(c,Math.round(26-Math.abs(j)*1.6)),w=wf((26-Math.abs(j)*1.6)/30)*.86*j/4.4,m=c[12];
      v+=`M${hxF(c[1][0])} ${hxF(c[1][1])}Q${hxF(m[0]+nx*w*.4)} ${hxF(m[1]+ny*w*.4)} ${hxF(e[0]+nx*w)} ${hxF(e[1]+ny*w)}`}
    F+=`<path class="fl" d="${hxStrap(c,wf)}"/><path class="v" d="${v}"/>`}
  // the eye of the flower, then the staminal column with anthers and five stigma pads
  F+=`<circle class="fe" cx="${cx}" cy="${cy}" r="13"/>`;
  const col=hxQ(cx,cy,cx+40,cy-14,cx+78,cy-58,20);F+=`<path class="s" d="${hxSmooth(col)}"/>`;
  col.slice(9,17).forEach((p,i)=>{const [nx,ny]=hxN(col,9+i),s=i%2?1:-1;F+=`<path class="v" d="M${hxF(p[0])} ${hxF(p[1])}l${hxF(nx*5*s)} ${hxF(ny*5*s)}"/><circle class="fc" cx="${hxF(p[0]+nx*6.6*s)}" cy="${hxF(p[1]+ny*6.6*s)}" r="1.9"/>`});
  for(let k=0;k<5;k++){const a=(-90+k*72)*hxDeg;F+=`<circle class="fc" cx="${hxF(cx+78+Math.cos(a)*5)}" cy="${hxF(cy-58+Math.sin(a)*5)}" r="2.4"/>`}
  T+=hxTape(153,382,-8)+hxTape(152,300,10,30)+hxTape(196,233,-30,26);
  return {art:L+S+F,tape:T}}
// teratai (Nelumbo nucifera): a pressed leaf with radiating veins, the flower on its long stalk, a bud
function spTeratai(){const r=rng(5);let L='',S='',F='',T='';
  // the leaf, round and peltate, pressed flat, its margin a little wavy
  const lx=196,ly=286,lr=78;let lp=[];for(let i=0;i<72;i++){const a=i*5*hxDeg,rr=lr*(1+.035*Math.sin(i*1.3)+.02*Math.sin(i*.4));lp.push([lx+Math.cos(a)*rr,ly+Math.sin(a)*rr*.94])}
  let v='';for(let k=0;k<19;k++){const a=(k*360/19+8)*hxDeg,ex=lx+Math.cos(a)*lr*.96,ey=ly+Math.sin(a)*lr*.9;v+=`M${lx} ${ly}Q${hxF(lx+Math.cos(a+.08)*lr*.5)} ${hxF(ly+Math.sin(a+.08)*lr*.47)} ${hxF(ex)} ${hxF(ey)}`;
    const fa=a+.16,fr=lr*.7;v+=`M${hxF(lx+Math.cos(a)*lr*.55)} ${hxF(ly+Math.sin(a)*lr*.52)}L${hxF(lx+Math.cos(fa)*fr*1.25)} ${hxF(ly+Math.sin(fa)*fr*1.17)}`}
  L+=`<path class="lf" d="${hxSmooth(lp,true)}"/><path class="v" d="${v}"/><circle class="fc" cx="${lx}" cy="${ly}" r="3.4"/>`;
  L+=`<path class="s" d="M${lx} ${ly}Q${lx-10} ${ly+70} ${lx-26} ${418}"/>`;
  // the flower's stalk and flower
  const st=[[118,418],[124,340],[118,250],[128,180],[134,142]];S+=hxStem(st);
  const cx=134,cy=126;[[-66,62,20],[66,62,20],[-42,80,24],[42,80,24],[-17,94,25],[17,94,25],[0,98,24]].forEach(([a,len,w])=>{
    const aa=-90+a,ca=Math.cos(aa*hxDeg),sa=Math.sin(aa*hxDeg),bx=cx+ca*4,by=cy+12+sa*4,tx=bx+ca*len,ty=by+sa*len,c=hxQ(bx,by,(bx+tx)/2-sa*len*(a/400),(by+ty)/2+ca*len*(a/400),tx,ty,22);
    const wf=t=>w*Math.pow(Math.sin(Math.PI*Math.pow(t,.72)),.8);let vv='';for(let j=-2;j<=2;j++){vv+=hxSmooth(c.map((p,i)=>{const [nx,ny]=hxN(c,i);return[p[0]+nx*wf(i/22)*j*.32,p[1]+ny*wf(i/22)*j*.32]}).slice(2,-2))}
    F+=`<path class="fl" d="${hxStrap(c,wf)}"/><path class="v" d="${vv}"/>`});
  F+=`<path class="fe" d="M${cx-14} ${cy+17}Q${cx} ${cy+27} ${cx+14} ${cy+17}L${cx+10} ${cy+5}Q${cx} ${cy} ${cx-10} ${cy+5}Z"/>`;
  // a bud on a second stalk
  S+=hxStem([[86,418],[80,330],[66,262],[58,214]],'s2');F+=hxBud(58,214,-98,34,11);
  T+=hxTape(120,376,-6)+hxTape(122,232,8,28)+hxTape(78,320,-14,26)+hxTape(180,372,30,28);
  return {art:L+S+F,tape:T}}
// pandan (Pandanus amaryllifolius): a cut shoot of long blades with prickly edges, arching apart
function spPandan(){const r=rng(41);let L='',T='';
  const bl=[[-27,330,.32],[-17,360,.2],[-7,392,.08],[4,384,-.06],[14,356,-.18],[24,326,-.3],[-36,250,.42],[34,246,-.46]];
  bl.forEach(([a,len,bend],i)=>{const x0=150+(i-3)*2.2,y0=410,aa=(-90+a)*hxDeg,tx=x0+Math.cos(aa)*len,ty=y0+Math.sin(aa)*len,
    c=hxQ(x0,y0,(x0+tx)/2-Math.sin(aa)*len*bend*.5,(y0+ty)/2+Math.cos(aa)*len*bend*.5,tx,ty,40),wf=t=>9.5*Math.pow(1-t,.55)*Math.min(1,t*7+.5);
    let pk='';for(let k=6;k<39;k+=3){const p=c[k],[nx,ny]=hxN(c,k),w=wf(k/40),s=k%2?1:-1;pk+=`M${hxF(p[0]+nx*w*s)} ${hxF(p[1]+ny*w*s)}l${hxF(nx*2.2*s+(c[k+1][0]-p[0])*.5)} ${hxF(ny*2.2*s+(c[k+1][1]-p[1])*.5)}`}
    let ln='';[-.5,.5].forEach(f=>{ln+=hxSmooth(c.slice(1,-3).map((p,i)=>{const [nx,ny]=hxN(c,i+1);return[p[0]+nx*wf((i+1)/40)*f,p[1]+ny*wf((i+1)/40)*f]}))});
    L+=`<path class="lf" d="${hxStrap(c,wf)}"/><path class="v" d="${hxSmooth(c.slice(0,-2))}${ln}${pk}"/>`});
  L+=`<path class="s" d="M140 412Q150 404 160 412"/><path class="v" d="M141 414L159 414M143 417L157 417"/>`;
  T+=hxTape(150,388,-4,40)+hxTape(92,214,30,30)+hxTape(214,214,-32,30)+hxTape(152,150,4,28);
  return {art:L,tape:T}}
// kenanga (Cananga odorata): an arching twig, alternate leaves, drooping flowers of six long twisted petals
function spKenanga(){const r=rng(17);let L='',S='',F='',T='';
  const tw=[[92,420],[104,330],[128,236],[164,150],[208,86],[244,40]];S+=hxStem(tw);
  [[.1,72,24,-1],[.22,70,23,1],[.36,66,22,-1],[.5,62,21,1],[.64,56,19,-1],[.78,48,17,1],[.9,38,14,-1]].forEach(([t,len,w,s])=>{const [x,y,a]=hxAt(tw,t);L+=hxLeaf(x,y,a+s*(52+r()*10),len,w,{bend:-s*.1,veins:9,shape:'lance'})});
  const fl=(px,py)=>{const hx=px+r()*10-5,hy=py+30;S+=`<path class="s2" d="M${hxF(px)} ${hxF(py)}Q${hxF(px+6)} ${hxF(py+16)} ${hxF(hx)} ${hxF(hy)}"/>`;
    for(let k=0;k<6;k++){const a=90+(k-2.5)*16+r()*6;F+=hxPetal(hx,hy,a,2,46+r()*10,3.6,t=>Math.pow(Math.sin(Math.PI*Math.pow(t,.5)),.7),(k%2?.12:-.12),'fl')}
    F+=`<circle class="fc" cx="${hxF(hx)}" cy="${hxF(hy)}" r="3.2"/>`};
  [[.3],[.44],[.58],[.72]].forEach(([t])=>{const [x,y]=hxAt(tw,t);fl(x,y)});
  T+=hxTape(100,366,-14)+hxTape(140,206,-28,30)+hxTape(214,80,-36,26);
  return {art:L+S+F,tape:T}}
const HX_SP={melati:spMelati,raya:spRaya,teratai:spTeratai,pandan:spPandan,kenanga:spKenanga};
const HX_NAME={melati:['Melati','Jasminum sambac'],raya:['Bunga raya','Hibiscus rosa-sinensis'],teratai:['Teratai','Nelumbo nucifera'],pandan:['Pandan','Pandanus amaryllifolius'],kenanga:['Kenanga','Cananga odorata']};
const hxCache={};
const hxSpec=(sp,cls)=>{const s=hxCache[sp]||(hxCache[sp]=(HX_SP[sp]||spMelati)());
  return `<svg class="hx-sp ${cls||''}" viewBox="0 0 300 424" aria-hidden="true"><g class="hx-art">${s.art}</g><g class="hx-tp">${s.tape}</g></svg>`};
// a round accession stamp
let hxUid=0;
const hxStamp=(o,L)=>{const t=String(ev(o,L)).replace(/&amp;/g,'&').toUpperCase(),u='hxs'+(++hxUid);
  return `<svg class="hx-stamp" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="${u}" d="M50 50m-35 0a35 35 0 1 1 70 0a35 35 0 1 1 -70 0"/></defs>
    <g fill="none" stroke="currentColor"><circle cx="50" cy="50" r="46.5" stroke-width="2"/><circle cx="50" cy="50" r="42.5" stroke-width=".7"/><circle cx="50" cy="50" r="26" stroke-width=".8"/></g>
    <text font-family="Special Elite, monospace" font-size="8" letter-spacing="1.6" fill="currentColor"><textPath href="#${u}">HERBARIUM · ${esc(t)} ·</textPath></text>
    <text x="50" y="47" text-anchor="middle" font-family="Special Elite, monospace" font-size="7" fill="currentColor">No.</text><text x="50" y="58" text-anchor="middle" font-family="Special Elite, monospace" font-size="9.5" fill="currentColor">${hxNo(o)}</text></svg>`};
const hxNo=o=>{const m=String(o.date||'').match(/(\d{4})-(\d\d)-(\d\d)/);return m?`${m[3]}${m[2]}${m[1].slice(2)}`:'191226'};
const HX_ROM=['i','ii','iii','iv','v','vi','vii','viii','ix','x','xi','xii'];
// the botanist's date: 19.xii.2026
const hxDate=o=>{const m=String(o.date||'').match(/(\d{4})-(\d\d)-(\d\d)/);return m?`${+m[3]}.${HX_ROM[+m[2]-1]}.${m[1]}`:''};
const hxDay=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;return d&&!isNaN(d)?esc(DAYS[o.lang][d.getDay()]):''};
// a printed ruler in centimetres, as photographed beside every specimen
const hxRuler=`<svg class="hx-ruler" viewBox="0 0 122 16" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".6"><path d="M1 1H121V15H1Z"/>${Array.from({length:61},(_,i)=>`<path d="M${1+i*2} 1v${i%10===0?7:i%5===0?5:3}"/>`).join('')}</g><g fill="currentColor"><rect x="1" y="11" width="20" height="4"/><rect x="41" y="11" width="20" height="4"/><rect x="81" y="11" width="20" height="4"/></g></svg>`;
const hxLay=th=>th.c.lay||'helai';
const hxV=c=>`--hxs:${c.sheet};--hxl:${c.ln};--hxw:${c.wash};--hxf:${c.flw};--hxa:${c.accent};--hxt:${c.tape};--hxi:${c.ink};--hxlab:${c.lab||'#fbf8ef'};--hxlbl:${c.dark?`color-mix(in srgb,${c.sheet} 78%,#000)`:c.accent}`;
const hxRow=(k,v)=>v?`<p><small>${k}</small><b>${v}</b></p>`:'';
const hxNames=(o,tagN,cls)=>{const [n1,n2]=coverNames(o),ln=Math.max(String(n1||'').length,String(n2||'').length);
  return `<${tagN} class="hx-names${ln>15?' l2':ln>9?' l1':''}${cls}"><span>${esc(n1)}</span> <i>&amp;</i> <span>${esc(n2)}</span></${tagN}>`};

function hxSheet(o,th,L,pg,guest,tag,attr){const en=o.lang==='en',c=th.c,lay=hxLay(th),sp=c.sp||'melati',[cn,ln]=HX_NAME[sp]||HX_NAME.melati,R=pg?' reveal':'';
  const act=pg?`<a class="hx-open" data-go="when" href="#">${en?'Event details':'Butiran Majlis'}</a>`:`<${tag} class="hx-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}>`;
  const when=`${hxDate(o)}${hxDay(o)?' &middot; '+hxDay(o):''}`;
  const to=guest?`<p class="hx-to${R}"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:'';
  if(lay==='kepala')return `<div class="hx-sheet hx-kepala">
    <div class="hx-top${R}"><header class="hx-hd"><span class="hx-ev">${ev(o,L)}</span><span class="hx-no">No. ${hxNo(o)}</span></header>
      ${hxNames(o,pg?'h1':'p','')}<p class="hx-auth">${esc(o.venue||'')}${o.venue?', ':''}${hxDate(o)}</p>${to}</div>
    ${hxSpec(sp,pg?'reveal d1':'')}
    ${hxStamp(o,L)}<div class="hx-bot"><div class="hx-label hx-sm${pg?' reveal d2':''}"><p class="hx-lh"><b>${cn}</b><i>${ln}</i></p>
      ${hxRow(en?'Gathered':'Dikutip',when)}${hxRow(en?'Time':'Masa',esc(fmtTime(o.start,o.lang)))}${pg&&o.hijri?hxRow(en?'Hijri':'Hijrah',esc(o.hijri)):''}</div>
    ${act}</div></div>`;
  return `<div class="hx-sheet hx-helai">
    ${to}<div class="hx-pk"><span>${en?'fragments':'fragmen'}</span></div>
    ${hxSpec(sp,pg?'reveal':'')}
    <div class="hx-label${pg?' reveal d1':''}"><p class="hx-lh"><b>${ev(o,L)}</b><span>No. ${hxNo(o)}</span></p>
      ${hxNames(o,pg?'h1':'p','')}
      ${hxRow(en?'Specimen':'Spesimen',`${cn}, <i>${ln}</i>`)}${hxRow(en?'Gathered':'Dikutip',when)}${hxRow(en?'Locality':'Lokaliti',esc(o.venue||''))}${pg?hxRow(en?'Time':'Masa',esc(fmtTime(o.start,o.lang))):''}${pg&&o.hijri?hxRow(en?'Hijri':'Hijrah',esc(o.hijri)):''}
      ${hxStamp(o,L)}</div>
    <div class="hx-foot">${hxRuler}${act}</div></div>`}

FAMILY({key:'herb',name:'Herbarium',meaning:'Pressed specimen',
  blurb:'A museum herbarium sheet: a pressed local flower drawn in fine line, with your names typed on its label.',
  fonts:{d:"'Special Elite', monospace",s:"'Cormorant Garamond', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){return `<section class="page pg-herb hx-${hxLay(th)}${th.c.dark?' hx-dk':''}" style="${hxV(th.c)}"><div class="hx-fold">${hxSheet(o,th,L,true,'')}</div></section>`},
  cover(o,th,L,guest,tag,attr){return `<div class="cover cv-herb hx-${hxLay(th)}${th.c.dark?' hx-dk':''}" style="${hxV(th.c)}">${hxSheet(o,th,L,false,guest,tag,attr)}</div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+hxV(th.c);
    // the sections are typed on white label stock in every colourway, so their text takes the label's ink
    const c=th.c;el.style.setProperty('--ink','#2b2820');el.style.setProperty('--sheet',c.lab||'#fdfbf5');el.style.setProperty('--line','rgba(43,40,32,.2)');el.style.setProperty('--accent',c.dark?`color-mix(in srgb,${c.sheet} 78%,#000)`:c.accent);el.classList.toggle('hx-dk',!!th.c.dark);
    const sc=$('.scroller',el),pg=$('.pg-herb',el);
    const ph=$('.couple-ph.front',el),fold=$('.hx-fold',el);if(ph&&fold)fold.append(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = layout, sp = the specimen drawn
  themes:[
    // [key, name, desc, lay, sp, ground, sheet, ink, accent, line, wash, flower, tape, dark, show]
    ['melati','Melati','Pressed melati on a cream herbarium sheet.','helai','melati','#d9d1c1','#f8f4ea','#2b2820','#7a3a4a','#3d4a33','#dfe3cf','#fbf9f2','#ece4cf',0,1],
    ['raya','Bunga Raya','Pressed bunga raya under a printed herbarium head.','kepala','raya','#d6cbbb','#f7f2e7','#2e2420','#9c2f3f','#4a2a24','#e3e0cd','#f1d3cf','#ece4cf',0,1],
    ['iris','Iris','Pressed teratai under a printed head, in slate ink.','kepala','teratai','#ccd1d4','#f4f4f0','#1f2a33','#2d4b78','#2a3a4a','#dde3df','#f2e5e7','#e6e4da'],
    ['lupa','Lupa Jangan','Pressed melati under a printed head, in blue ink.','kepala','melati','#d1d5cc','#f6f5ee','#22282e','#3c5f8a','#2f3f52','#dfe4d6','#fbfaf4','#e8e5d6'],
    ['anemone','Anemone','Pressed bunga raya on an ochre-stamped sheet.','helai','raya','#d8cbbd','#f8f3e8','#2e2420','#8a2a2a','#4a2e22','#e4e0c9','#f0d5c9','#ead9b4'],
    ['mawar','Mawar Liar','Pressed bunga raya under a printed head, in rose ink.','kepala','raya','#d9cfca','#f8f3ef','#33242a','#6e3a4a','#4a2e36','#e5e1d3','#f2d8d8','#ecdcd8'],
    ['teratai','Teratai','Pressed teratai on a pale grey herbarium sheet.','helai','teratai','#cfd5d6','#f5f5f1','#1f2a30','#2d4b78','#2a3d48','#dbe2dc','#f4e3e6','#e4e6df',0,1],
    ['mawar-putih','Mawar Putih','Pressed melati on a straw-coloured sheet.','helai','melati','#d6d2c4','#f7f4e9','#2b2a22','#4a5a3f','#3a4630','#e0e2cb','#fbfaf2','#e6dcbf'],
    ['jambu','Jambu','Pressed bunga raya under a printed head, in blush.','kepala','raya','#dfd2cc','#faf5f2','#3a2a2e','#9c4a5a','#4e2f36','#e7e3d5','#f5dada','#efdedb'],
    ['merah','Merah','Bunga raya in pale line on an oxblood sheet.','kepala','raya','#2a1416','#4a1c22','#f3e7dc','#e8c49a','#ecd6c2','#5a2a2e','#6a2c33','#d9c4a8',1,1],
    ['kubis','Mawar Kubis','Pressed kenanga on a kraft-coloured sheet.','helai','kenanga','#d3cdbd','#f6f1e4','#2f2a22','#6b4a3a','#4a3a26','#e3dfc6','#f1ead0','#dccfae'],
    ['mauve','Mauve Zaitun','Pressed kenanga under a printed head, in mauve.','kepala','kenanga','#d2c6c6','#f7f2f0','#33282c','#6e4a5a','#45363a','#e2dfd0','#f0e7cc','#e3d6d6'],
    ['pic','Pic Sage','Pressed bunga raya on a peach-taped sheet.','helai','raya','#e2d2c6','#faf4ec','#2f2622','#b4603f','#4a3428','#e3e2cd','#f6d6c6','#f0d2bf'],
    ['kunyit','Kunyit Nila','Pressed kenanga under a printed head, in turmeric.','kepala','kenanga','#dccfb2','#f8f2e2','#1f2433','#a24a22','#2f3448','#e4dfc2','#f3e3a8','#ecd9a4'],
    ['lavender','Lavender Arang','Pressed teratai on a lilac-grey sheet.','helai','teratai','#d4d1dc','#f6f5f7','#26232e','#5f53a0','#363244','#dfe1da','#ece3f0','#e2deea'],
    ['karang','Teal Karang','Pressed pandan under a printed head, in teal.','kepala','pandan','#d0d8d4','#f5f6f1','#16302f','#0f6b6b','#1f4440','#d9e4d6','#f5f4ec','#efd2c6'],
    ['pandan','Pandan','Pandan blades in pale line on a deep green sheet.','helai','pandan','#0e1f17','#173326','#eef0e2','#d9c27a','#dfe6cf','#21442f','#21442f','#cdd2b8',1,1],
    ['kopi','Kopi Susu','Kenanga in cream line on a walnut sheet.','kepala','kenanga','#1c140f','#33251c','#f1e6d4','#e0c79c','#eadcc4','#45342a','#4a3a2c','#d2c2a4',1],
    ['hujan','Biru Hujan','Teratai in pale line on a slate sheet.','helai','teratai','#121a22','#24313d','#e8edf2','#c9d6e4','#dfe7ee','#30404e','#334454','#c7cfd6',1],
    ['fajar','Fajar','Pressed melati on a dawn-pink sheet.','helai','melati','#e3d0c9','#fbf5f1','#33242a','#a3465f','#4a3a36','#e8e4d6','#fcf8f4','#f2d6c8'],
  ].map(([k,n,desc,lay,sp,ground,sheet,ink,accent,ln,wash,flw,tape,dark,show])=>({k,n,desc,c:{lay,sp,...(show?{show:1}:{}),dark:dark?1:0,ground,sheet,ink,accent,gold:accent,cover:accent,ln,wash,flw,tape,lab:dark?'#f6f1e4':'#fdfbf5',pagefg:dark?'#f1ece2':'#2b2820'}}))});
