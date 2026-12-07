/* kantan (round 13, redrawn): bunga kantan (torch ginger, Etlingera elatior) drawn as a botanical plate.
   The flower head is built in 3D and projected: a skirt of long waxy outer bracts that spread and droop at the tips,
   a shorter ring rising inside it, and the cone of small imbricate bracts with pale margins, ringed at its foot by
   the true florets (dark tubes with a yellow-edged lip). Every bract is a flat colour with a pale rim and fine veins,
   painted far to near. Leaves are long lanceolate blades with parallel side veins.
   Two layouts, each in light and dark colourways:
     potret  one open head seen from a little above, very large, bleeding off both sides of the card; the wording
             centred under it, with a plate caption.
     taman   the plant growing up from the foot of the card: an open head and a bud on their stalks, two leaves;
             the wording set flush left above it.
   Opening: the flower lifts and fades (1.2 s).
   Skin: paper cards; each heading over a small row of florets. */
needFont('Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300;1,9..144,400');
const tF=v=>(+v).toFixed(1);
const tR=Math.PI/180;
/* the flower head, base of the cone at (0,0), viewed from tilt phi (radians) above.
   o: outer bracts {n,r,L,w,e0,e1}; m: inner ring; c: cone {R,H,rows,n0,l0}; f: florets; seed. Returns svg markup. */
function tHead(spec){const r=rng(spec.seed),ph=spec.phi,cp=Math.cos(ph),sp=Math.sin(ph);
  const P=([X,Y,Z])=>[X,-Y*cp+Z*sp,Z*cp+Y*sp];          // screen x, screen y, depth
  const V=([X,Y,Z])=>[X,-Y*cp+Z*sp];   // a direction, projected
  const items=[];
  // one bract: base b3, azimuth a, elevation at base e0 and tip e1, length L, half-width w
  const bract=(b3,a,e0,e1,L,w,cls,veins)=>{const dir=e=>[Math.cos(e)*Math.cos(a),Math.sin(e),Math.cos(e)*Math.sin(a)];
    const d0=dir(e0),d1=dir(e1),p1=b3.map((v,i)=>v+d0[i]*L*.55),p2=p1.map((v,i)=>v+d1[i]*L*.5);
    const s0=P(b3),s1=P(p1),s2=P(p2),q=t=>{const u=1-t;return [u*u*s0[0]+2*t*u*s1[0]+t*t*s2[0],u*u*s0[1]+2*t*u*s1[1]+t*t*s2[1]]};
    // the width runs across the drawn spine; a bract seen edge-on keeps some of its width (they are cupped)
    const hv=V([-Math.sin(a),0,Math.cos(a)]),mg=Math.max(.5,Math.hypot(hv[0],hv[1]));
    const nr=t=>{const [x0,y0]=q(Math.max(0,t-.02)),[x1,y1]=q(Math.min(1,t+.02)),l=Math.hypot(x1-x0,y1-y0)||1;return [-(y1-y0)/l,(x1-x0)/l]};
    const prof=t=>Math.pow(Math.sin(Math.PI*Math.min(1,t)),.62)*(1.12-.42*t);
    const N=22;let L1='',L2='';for(let i=0;i<=N;i++){const t=i/N,[x,y]=q(t),[nx,ny]=nr(t),k=w*mg*prof(t);
      L1+=(i?'L':'M')+tF(x+nx*k)+' '+tF(y+ny*k);L2=`L${tF(x-nx*k)} ${tF(y-ny*k)}`+L2}
    let vn='';(veins||[-.55,-.2,.2,.55]).forEach(f=>{for(let i=1;i<=9;i++){const t=.06+.8*i/9,[x,y]=q(t),[nx,ny]=nr(t),k=w*mg*prof(t)*f*(1-.15*t);vn+=(i>1?'L':'M')+tF(x+nx*k)+' '+tF(y+ny*k)}});
    const m=P(p1);items.push({z:m[2],h:`<path class="br ${cls}${Math.floor(r()*3)}" d="${L1}${L2}Z"/><path class="vn" d="${vn}"/>`})};
  const o=spec.o,m=spec.m,c=spec.c;
  if(o)for(let i=0;i<o.n;i++){const a=(i+r()*.3)/o.n*Math.PI*2,L=o.L*(.86+r()*.26);bract([Math.cos(a)*o.r,0,Math.sin(a)*o.r],a,(o.e0+(r()-.5)*8)*tR,(o.e1+(r()-.5)*14)*tR,L,L*o.w,'o')}
  if(m)for(let i=0;i<m.n;i++){const a=(i+.5+r()*.3)/m.n*Math.PI*2,L=m.L*(.85+r()*.25);if(Math.sin(a)>.8)continue;   // none pointing straight at us: they would curl over the cone
   bract([Math.cos(a)*m.r,m.y||3,Math.sin(a)*m.r],a,(m.e0+(r()-.5)*8)*tR,(m.e1+(r()-.5)*8)*tR,L,L*m.w,'m')}
  // the cone: rows of small bracts on a dome, each pointing up its surface
  const body=[];if(c){for(let j=0;j<c.rows;j++){const th=j/c.rows*(Math.PI/2)*.92,rr=c.R*Math.cos(th),Y=c.H*Math.sin(th)*(c.k||1),n=Math.max(5,Math.round(c.n0*Math.cos(th)));
      const l=c.l0*(1-.5*j/c.rows);
      for(let i=0;i<n;i++){const a=(i+(j%2)*.5)/n*Math.PI*2;bract([Math.cos(a)*rr,Y,Math.sin(a)*rr],a,Math.min(84,th/tR+(c.e||58))*tR,Math.min(88,th/tR+(c.e||58)+14)*tR,l,l*.5,'c',[0])}}
    // the dome under the scales, so no gap shows between them
    const top=P([0,c.H*(c.k||1),0]),rim=P([0,0,c.R]);body.push(`<ellipse class="cb" cx="0" cy="${tF((top[1]+rim[1])/2+2)}" rx="${tF(c.R*.98)}" ry="${tF(Math.abs(rim[1]-top[1])/2+2)}"/>`);
    // the closed tip
    const tp=P([0,c.H*(c.k||1)+c.l0*.35,0]);items.push({z:-1e3,top:1,h:`<ellipse class="br c1" cx="0" cy="${tF(tp[1]+2)}" rx="${tF(c.l0*.32)}" ry="${tF(c.l0*.45)}"/>`})}
  // the florets ringing the foot of the cone: a dark tube and a small lip edged in yellow
  const f=spec.f;if(f)for(let i=0;i<f.n;i++){if(r()<.25)continue;const a=(i+r()*.4)/f.n*Math.PI*2,b=[Math.cos(a)*f.r,f.y||2,Math.sin(a)*f.r],e=34*tR;
    const t=[b[0]+Math.cos(e)*Math.cos(a)*f.l,b[1]+Math.sin(e)*f.l,b[2]+Math.cos(e)*Math.sin(a)*f.l],s0=P(b),s1=P(t);
    items.push({z:s1[2]+2,h:`<path class="ft" d="M${tF(s0[0])} ${tF(s0[1])}L${tF(s1[0])} ${tF(s1[1])}"/><ellipse class="fl" cx="${tF(s1[0])}" cy="${tF(s1[1])}" rx="${tF(f.l*.34)}" ry="${tF(f.l*.24)}" transform="rotate(${tF(Math.atan2(s1[1]-s0[1],s1[0]-s0[0])/tR)} ${tF(s1[0])} ${tF(s1[1])})"/>`})}
  const tip=items.filter(x=>x.top);let rest=items.filter(x=>!x.top).sort((p,q)=>p.z-q.z);
  // far bracts, then the dome, then everything nearer
  const cut=c?-c.R*.35:-1e9,far=rest.filter(x=>x.z<cut),near=rest.filter(x=>x.z>=cut);
  return far.map(x=>x.h).join('')+body.join('')+tip.map(x=>x.h).join('')+near.map(x=>x.h).join('')}
/* a long leaf from (0,0) toward angle ang (deg, 0 = up), length L, half-width W, bending by bend */
function tLeaf(ang,L,W,bend){const a=ang*tR,ux=Math.sin(a),uy=-Math.cos(a),nx=-uy,ny=ux;
  const q=t=>{const b=bend*t*t*L;return [ux*L*t+nx*b,uy*L*t+ny*b]},tn=t=>{const d=.01,[x0,y0]=q(Math.max(0,t-d)),[x1,y1]=q(Math.min(1,t+d)),l=Math.hypot(x1-x0,y1-y0)||1;return [-(y1-y0)/l,(x1-x0)/l]};
  const prof=t=>Math.pow(Math.sin(Math.PI*t),.85)*(t<.5?1:1-.25*(t-.5));
  const side=s=>{let d='';for(let i=0;i<=26;i++){const t=i/26,[x,y]=q(t),[mx,my]=tn(t),k=W*prof(t)*s;d+=(i?'L':'M')+tF(x+mx*k)+' '+tF(y+my*k)}return d};
  const back=s=>{let d='';for(let i=26;i>=0;i--){const t=i/26,[x,y]=q(t);d+='L'+tF(x)+' '+tF(y)}return d};
  let vn='';for(let t=.06;t<.94;t+=.034){const [x,y]=q(t),[mx,my]=tn(t),t2=Math.min(1,t+.09),[x2,y2]=q(t2),[mx2,my2]=tn(t2);
    [-1,1].forEach(s=>{const k=W*prof(t2)*s*.9;vn+=`M${tF(x)} ${tF(y)}L${tF(x2+mx2*k)} ${tF(y2+my2*k)}`})}
  let mid='';for(let i=0;i<=20;i++){const [x,y]=q(i/20);mid+=(i?'L':'M')+tF(x)+' '+tF(y)}
  return `<path class="l1" d="${side(1)}${back()}Z"/><path class="l2" d="${side(-1)}${back()}Z"/><path class="lv" d="${vn}"/><path class="lm" d="${mid}"/>`}
const tStalk=(x0,y0,y1,w)=>`<path class="sk" d="M${tF(x0-w)} ${tF(y0)}L${tF(x0-w*1.5)} ${tF(y1)}L${tF(x0+w*1.5)} ${tF(y1)}L${tF(x0+w)} ${tF(y0)}Z"/><path class="sl" d="M${tF(x0+w*.3)} ${tF(y0+6)}L${tF(x0+w*.45)} ${tF(y1)}"/>`;
// a stalk's sheath bract, under the head
const tSheath=(x,y,s,flip)=>`<path class="sh" d="M${tF(x)} ${tF(y)}C${tF(x+flip*10*s)} ${tF(y-6*s)} ${tF(x+flip*18*s)} ${tF(y-22*s)} ${tF(x+flip*13*s)} ${tF(y-34*s)}C${tF(x+flip*6*s)} ${tF(y-22*s)} ${tF(x+flip*2*s)} ${tF(y-10*s)} ${tF(x)} ${tF(y)}Z"/>`;

/* the two compositions, in px on a 390 x 760 card */
let tC={};
const tArt=lay=>tC[lay]||(tC[lay]=lay==='taman'?(()=>{
  // the plant: an open head on a tall stalk, a bud lower down at the right, two leaves; anchored to the foot of the card
  const open=tHead({seed:7,phi:24*tR,o:{n:13,r:22,L:100,w:.29,e0:14,e1:-26},m:{n:10,r:20,L:54,w:.3,e0:46,e1:22,y:4},c:{R:26,H:42,rows:8,n0:15,l0:14},f:{n:16,r:28,l:10}});
  const bud=tHead({seed:3,phi:16*tR,o:{n:7,r:10,L:58,w:.26,e0:78,e1:86},c:{R:13,H:50,rows:9,n0:9,l0:11,e:66},f:null});
  const half=tHead({seed:11,phi:20*tR,o:{n:10,r:13,L:52,w:.3,e0:52,e1:24},c:{R:16,H:30,rows:7,n0:11,l0:10},f:{n:12,r:17,l:7}});
  return `<svg class="ktn-art ktn-taman" viewBox="0 300 390 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <g transform="translate(372 790)">${tLeaf(-28,420,26,.1)}</g>
    <g transform="translate(236 790)">${tLeaf(30,280,22,-.12)}</g>
    ${tStalk(352,602,800,3)}${tSheath(352,604,1,-1)}${tSheath(352,606,.9,1)}<g transform="translate(352 596)">${bud}</g>
    ${tStalk(300,700,800,2.6)}${tSheath(300,700,.8,1)}<g transform="translate(300 692)">${half}</g>
    ${tStalk(268,478,800,3.6)}${tSheath(268,482,1.2,-1)}${tSheath(268,486,1.1,1)}<g transform="translate(268 470)">${open}</g></svg>`})()
  :(()=>{
  // one head, very large, seen from a little above, bleeding off both sides
  const h=tHead({seed:19,phi:26*tR,o:{n:14,r:46,L:204,w:.29,e0:12,e1:-26},m:{n:11,r:42,L:100,w:.3,e0:44,e1:20,y:8},c:{R:54,H:84,rows:10,n0:20,l0:27},f:{n:24,r:60,l:22,y:12}});
  return `<svg class="ktn-art ktn-potret" viewBox="0 0 390 420" aria-hidden="true"><g transform="translate(195 198)">${h}</g></svg>`})());
// the small row of florets under each heading of the skin
const tFloret=K.uri(`<svg ${NS} viewBox="0 0 120 16">${[...Array(7)].map((_,i)=>{const x=12+i*16,a=(i-3)*9;return `<g transform="translate(${x} 14) rotate(${a})"><path d="M0 0V-8" stroke="#000" stroke-width="2.2"/><ellipse cy="-10" rx="3" ry="2.2"/></g>`}).join('')}</svg>`);

const tLay=th=>th.c.lay||'potret';
const tV=c=>`--bl:${c.bl};--bk:${c.bk};--rim:${c.rim};--fy:${c.fy};--lf:${c.lf};--lf2:${c.lf2};--nm:${c.nm};--fo:${c.fo};--tflo:${tFloret}`;
const tNames=(o,tag,cls='')=>{const [n1,n2]=coverNames(o),m=Math.max(String(n1||'').length,String(n2||'').length);
  return `<${tag} class="ktn-names${cls}" style="--nl:${m}"><span>${esc(n1)}</span><em>&amp;</em><span>${esc(n2)}</span></${tag}>`};
const tWhen=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return o.date?`<p class="ktn-when">${esc(fmtDate(o.date,o.lang))}</p>`:'';
  return `<p class="ktn-when"><em>${esc(DAYS[o.lang][d.getDay()])}</em> ${d.getDate()} ${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}</p>`};
const tWords=(o,L,tagN,rv)=>{const r=c=>rv?` class="${c} reveal"`:` class="${c}"`;
  return `<p${r('ktn-ev')}>${ev(o,L)}</p>${tNames(o,tagN,rv?' reveal':'')}${tWhen(o)}${o.venue?`<p${r('ktn-ven')}>${esc(o.venue)}</p>`:''}`};
const tCap=o=>`<p class="ktn-cap" aria-hidden="true"><i>Etlingera elatior</i> · ${o.lang==='en'?'torch ginger':'bunga kantan'}</p>`;

FAMILY({key:'kantan',name:'Bunga Kantan',meaning:'Torch ginger plate',
  blurb:'Torch ginger drawn as a botanical plate, bract by bract, around your names.',
  fonts:{d:"'Fraunces', serif",s:"'Fraunces', serif",b:"'Fraunces', serif"},ms:1300,
  page(o,th,L){const en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=tLay(th);
    return `<section class="page pg-kantan ktn-${lay}" style="${tV(th.c)}">
      <div class="ktn-fold">${tArt(lay)}${lay==='potret'?tCap(o):''}
        <div class="ktn-front">${tWords(o,L,'h1',1)}</div></div>
      <div class="ktn-more"><i class="ktn-flo"></i>
        ${o.bismillah?'<p class="ktn-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        ${o.hijri?`<p class="ktn-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="ktn-tm">${tm}</p>`:''}
        <a class="ktn-btn" data-go="when" href="#">${en?'Event details':'Maklumat majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const en=o.lang==='en',lay=tLay(th);
    return `<div class="cover cv-kantan ktn-${lay}" style="${tV(th.c)}"><i class="ktn-paper"></i><div class="ktn-artw">${tArt(lay)}</div>${lay==='potret'?tCap(o):''}
      <div class="ktn-txt">${tWords(o,L,'p',0)}</div>
      <div class="ktn-foot">${guest?`<p class="ktn-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="ktn-open" ${attr}>${en?'Open the invitation':'Buka jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+tV(th.c);const sc=$('.scroller',el),pg=$('.pg-kantan',el);
    const ph=$('.couple-ph.front',el),more=$('.ktn-more',el);if(ph&&more)more.insertBefore(ph,more.children[1]||null);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  /* lay: potret (one large head) or taman (the plant growing from the foot).
     bl: bract colour; bk: the deep cone and veins; rim: the pale bract margins; fy: floret lip edge; lf / lf2: leaf;
     nm: names; fo: wording on the ground */
  themes:[
    {k:'jambu',n:'Jambu',desc:'One pink torch ginger, large, on cream paper',c:{show:1,lay:'potret',ground:'#f2ead9',sheet:'#fbf6ec',ink:'#3b3430',accent:'#a3304f',gold:'#b8955a',pagefg:'#3b3430',bl:'#df5f86',bk:'#8e1f3e',rim:'#fbd3dd',fy:'#e8b93a',lf:'#3d6744',lf2:'#5d8a5c',nm:'#8e2443',fo:'#4a3a36'}},
    {k:'merah',n:'Merah',desc:'Red torch ginger growing up an ivory page',c:{show:1,lay:'taman',ground:'#f3ecdf',sheet:'#fcf7ee',ink:'#33292a',accent:'#a3222f',gold:'#b99559',pagefg:'#33292a',bl:'#cc2e3f',bk:'#7a1220',rim:'#f6c3c0',fy:'#eab73c',lf:'#2f5a3d',lf2:'#4f7c55',nm:'#8c1a27',fo:'#3d302c'}},
    {k:'sage',n:'Sage',desc:'Coral torch ginger growing up a sage page',c:{show:1,lay:'taman',ground:'#dfe5d5',sheet:'#eef1e6',ink:'#2b3326',accent:'#a3402c',gold:'#a8935e',pagefg:'#2b3326',bl:'#e06a52',bk:'#94301f',rim:'#fbd2c2',fy:'#e9b640',lf:'#335a3d',lf2:'#55805a',nm:'#8e3322',fo:'#2f3a2c'}},
    {k:'malam',n:'Malam',desc:'One magenta torch ginger, large, on night green',c:{show:1,lay:'potret',ground:'#13201a',sheet:'#1d2e26',ink:'#ebe5d6',accent:'#e276aa',gold:'#c4a45c',pagefg:'#ebe5d6',bl:'#d2457f',bk:'#6e1440',rim:'#f6b9d3',fy:'#f0c24a',lf:'#4f8a5c',lf2:'#73a678',nm:'#f5bfd6',fo:'#e6e0cf'}},
    {k:'putih',n:'Putih',desc:'One blush torch ginger, large, on white',c:{lay:'potret',ground:'#f7f4ef',sheet:'#fdfcf9',ink:'#3e3a38',accent:'#9c4058',gold:'#c2a477',pagefg:'#3e3a38',bl:'#e793a6',bk:'#a8475f',rim:'#fde4ea',fy:'#e7bd52',lf:'#5f8660',lf2:'#7fa47c',nm:'#953c54',fo:'#45403d'}},
    {k:'pasir',n:'Pasir',desc:'Crimson torch ginger growing up a sand page',c:{lay:'taman',ground:'#e5d6ba',sheet:'#efe4cf',ink:'#3a2c20',accent:'#8e1a2e',gold:'#a8814f',pagefg:'#3a2c20',bl:'#b3203a',bk:'#650c1c',rim:'#eeb0b4',fy:'#e2b23e',lf:'#445f37',lf2:'#647e4c',nm:'#7f1528',fo:'#3d2f23'}},
    {k:'nila',n:'Nila',desc:'Pink torch ginger growing up a navy page',c:{show:1,lay:'taman',ground:'#121b31',sheet:'#1c2742',ink:'#ebe7de',accent:'#e9799d',gold:'#c9a96a',pagefg:'#ebe7de',bl:'#e0638e',bk:'#7d1d42',rim:'#f8bfd2',fy:'#f0c24a',lf:'#3f7a64',lf2:'#5f9a80',nm:'#f6bccf',fo:'#e6e2d8'}},
    {k:'arang',n:'Arang',desc:'One rose torch ginger, large, on charcoal',c:{lay:'potret',ground:'#1c1b1a',sheet:'#2b2a29',ink:'#eee8de',accent:'#e48aa0',gold:'#b99b6a',pagefg:'#eee8de',bl:'#d46a85',bk:'#7a2a3e',rim:'#f6c2cf',fy:'#e9bf55',lf:'#5f8463',lf2:'#86a986',nm:'#f3bccb',fo:'#e9e3d8'}},
  ]});
