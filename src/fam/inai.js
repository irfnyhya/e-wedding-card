/* inai (batch 2, redrawn): Malam Berinai, the henna night, drawn the Malay way: not a mehndi medallion but the plain
   inai of a Malay bride, leafy vines, dots, the small four-petal inai flower and fingertips dyed solid.
   The henna is the whole composition, in one ink straight on the paper. No props, no pasted panel.
   Two layouts (th.c.lay), each in light and dark colourways (the fingertip layout 'jari' was dropped; its ids map to sulur or daun):
     sulur  one long inai vine climbs the right edge and arches over the head of the card to a curl,
            with leaves, flowers and tendrils; wording set flush left in the space it leaves.
     daun   a henna net (jaring) of flowers and leaf pairs covers the head of the card down to a scalloped, dotted hem that dips
            in the middle like the edge of henna on a wrist; wording centred below.
   Hierarchy (the family's own): the names lead, then the event title in italic after a small leaf,
   then the date and the venue. Cover: tap; the henna deepens as inai does overnight, and the card fades away.
   Skin: paper cards, each heading in italic under a pair of inai leaves, a dotted vine rule at the foot. */
const iF=v=>(+v).toFixed(1);
let iU=0;
// a run of cubic segments, sampled so things can be placed along it by distance
function iTrack(segs){const pts=[];
  segs.forEach((p,j)=>{for(let i=j?1:0;i<=60;i++){const t=i/60,u=1-t,b=[u*u*u,3*u*u*t,3*u*t*t,t*t*t];pts.push([0,1].map(k=>b[0]*p[0][k]+b[1]*p[1][k]+b[2]*p[2][k]+b[3]*p[3][k]))}});
  const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  const L=cum[cum.length-1];
  const at=s=>{s=Math.max(0,Math.min(L,s));let i=1;while(i<cum.length-1&&cum[i]<s)i++;const a=pts[i-1],b=pts[i],k=(s-cum[i-1])/((cum[i]-cum[i-1])||1);
    return {x:a[0]+(b[0]-a[0])*k,y:a[1]+(b[1]-a[1])*k,a:Math.atan2(b[1]-a[1],b[0]-a[0])}};
  const d=segs.map((p,j)=>(j?'':`M${p[0].join(' ')}`)+`C${p[1].join(' ')} ${p[2].join(' ')} ${p[3].join(' ')}`).join('');
  return {L,at,d}}
// an inai leaf, pointing along +x from its base; filled leaves keep a fine open vein, as henna is drawn
const iLeaf=(x,y,ang,len,fill)=>`<g transform="translate(${iF(x)} ${iF(y)}) rotate(${iF(ang)}) scale(${(len/16).toFixed(3)})">${fill
  ?'<path d="M0 0C4-5.6 11-6.2 16 0C11 6.2 4 5.6 0 0Z" class="ih-fl"/><path d="M2.5 0H12" class="ih-vn"/>'
  :'<path d="M0 0C4-5.6 11-6.2 16 0C11 6.2 4 5.6 0 0Z" class="ih-ln"/><path d="M2 0H12.5" class="ih-ln"/>'}</g>`;
// the small four-petal inai flower
const iFlower=(x,y,s,r=0)=>`<g transform="translate(${iF(x)} ${iF(y)}) rotate(${iF(r)}) scale(${s})">${[0,90,180,270].map(a=>`<path d="M0-1.8C-2.8-4-2.6-7.8 0-9.4C2.6-7.8 2.8-4 0-1.8Z" transform="rotate(${a})" class="ih-ln"/>`).join('')}${[45,135,225,315].map(a=>`<circle cx="${iF(7.4*Math.sin(a*Math.PI/180))}" cy="${iF(-7.4*Math.cos(a*Math.PI/180))}" r=".9" class="ih-dt"/>`).join('')}<circle r="1.4" class="ih-dt"/></g>`;
const iDot=(x,y,r=1)=>`<circle cx="${iF(x)}" cy="${iF(y)}" r="${r}" class="ih-dt"/>`;
// a tendril that tightens into a curl
function iCurl(x,y,h,dir,n=28,st=3,k=.1){let d=`M${iF(x)} ${iF(y)}`;for(let i=0;i<n;i++){x+=Math.cos(h)*st;y+=Math.sin(h)*st;h+=dir*k;k*=1.085;st*=.955;d+=`L${iF(x)} ${iF(y)}`}return `<path d="${d}" class="ih-ln"/>`}
// a vine: stem, alternate leaves tapering to the tip (every third one filled), dots at the leaf bases
function iVine(segs,{gap=17,big=15,small=8,from=8,skip=()=>false,fillEvery=3}={}){const T=iTrack(segs);let s=`<path d="${T.d}" class="ih-st"/>`,side=1,i=0;
  for(let p=from;p<T.L-12;p+=gap){const q=T.at(p),len=big+(small-big)*p/T.L;side=-side;i++;if(skip(q,side,i))continue;
    s+=iLeaf(q.x,q.y,q.a*180/Math.PI+side*54,len,i%fillEvery===0);
    if(i%2){const n=q.a-side*Math.PI/2;s+=iDot(q.x+Math.cos(n)*4.2+Math.cos(q.a)*3,q.y+Math.sin(n)*4.2+Math.sin(q.a)*3,.95)}}
  return {s,T}}
// a short sprig off a vine: a curved stem, a pair of leaves and a flower (or a curl) at its end
function iSprig(T,at,side,len,end='flower'){const q=T.at(at),h=q.a+side*.95,h2=h-side*.55;
  const p1=[q.x+Math.cos(h)*len*.55,q.y+Math.sin(h)*len*.55],p2=[p1[0]+Math.cos(h2)*len*.5,p1[1]+Math.sin(h2)*len*.5];
  let s=`<path d="M${iF(q.x)} ${iF(q.y)}Q${iF(p1[0])} ${iF(p1[1])} ${iF(p2[0])} ${iF(p2[1])}" class="ih-st thin"/>`;
  const m=[(q.x+2*p1[0]+p2[0])/4,(q.y+2*p1[1]+p2[1])/4],ma=Math.atan2(p2[1]-q.y,p2[0]-q.x)*180/Math.PI;
  s+=iLeaf(m[0],m[1],ma+50,10,0)+iLeaf(m[0],m[1],ma-50,10,1);
  s+=end==='flower'?iFlower(p2[0]+Math.cos(h2)*7,p2[1]+Math.sin(h2)*7,.82,ma):iCurl(p2[0],p2[1],h2,side>0?1:-1,18,2.4,.16);
  return s}

/* sulur: the vine up the right edge and over the head of the card, viewBox 0 0 400 820 (sliced to fill) */
const iSulur=(()=>{const segs=[[[374,840],[346,716],[394,612],[366,505]],[[366,505],[340,410],[392,330],[358,238]],[[358,238],[334,166],[290,108],[218,94]],[[218,94],[150,80],[90,100],[76,156]]];
  const {s,T}=iVine(segs,{gap:15,big:20,small:11});let o=s;
  const e=T.at(T.L);o+=iCurl(e.x,e.y,e.a,1,30,3.1,.09);
  // sprigs reach outward, toward the edge of the card
  [[.1,1,30,'flower'],[.2,1,22,'curl'],[.33,1,34,'flower'],[.46,1,24,'curl'],[.6,-1,30,'flower'],[.72,-1,24,'curl'],[.8,-1,32,'flower']].forEach(([f,sd,l,en])=>o+=iSprig(T,f*T.L,sd,l,en));
  // a cluster at the crown of the arch, and a trail of dots off the curl
  o+=iFlower(214,70,1.15)+iFlower(240,64,.75,20)+iFlower(192,62,.7,-15)+[[226,52,1.1],[204,48,.9],[214,40,.8],[214,30,.6]].map(([x,y,r])=>iDot(x,y,r)).join('');
  return `<svg class="ih-art ih-a-sulur" viewBox="0 0 400 820" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${o}</svg>`})();

/* daun: a field of inai sprigs down to a scalloped, dotted hem. viewBox 0 0 400 300 */
function iDaun(){const id='ihd'+(++iU);
  // the henna net (jaring): ogee cells, a flower in one set, a pair of leaves in the other, dots where the lines meet
  const W=42,Hh=56,lp=(x,y)=>iLeaf(x,y+3,-90-38,8,1)+iLeaf(x,y+3,-90+38,8,0)+iDot(x,y+5.5,.9);
  const tile=`<path d="M${W/2} 0C${W/2-12} 9 0 17 0 ${Hh/2}S${W/2-12} ${Hh-9} ${W/2} ${Hh}M${W/2} 0C${W/2+12} 9 ${W} 17 ${W} ${Hh/2}S${W/2+12} ${Hh-9} ${W/2} ${Hh}" class="ih-ln"/>`
    +iFlower(W/2,Hh/2,.58)+[[0,0],[W,0],[0,Hh],[W,Hh]].map(([x,y])=>lp(x,y)).join('')
    +[[W/2,2.6],[W/2,Hh-2.6],[2.4,Hh/2],[W-2.4,Hh/2]].map(([x,y])=>iDot(x,y,1)).join('');
  // the hem follows a shallow curve, lowest in the middle
  const T=iTrack([[[-10,226],[120,300],[280,300],[410,226]]]);let hem='',top='',dots='',k=0;
  const nrm=q=>[-Math.sin(q.a),Math.cos(q.a)];
  for(let s=0;s+14<=T.L;s+=14,k++){const a=T.at(s),b=T.at(s+14),m=T.at(s+7),[nx,ny]=nrm(m);
    hem+=(s?'':`M${iF(a.x)} ${iF(a.y)}`)+`Q${iF(m.x+nx*11)} ${iF(m.y+ny*11)} ${iF(b.x)} ${iF(b.y)}`;
    dots+=iDot(m.x+nx*12,m.y+ny*12,k%2?.8:1.25);if(k%2===0)dots+=iDot(m.x+nx*17.5,m.y+ny*17.5,.7);
    const t=T.at(s),[tx,ty]=nrm(t);top+=(s?'L':'M')+iF(t.x-tx*7)+' '+iF(t.y-ty*7)}
  const e=T.at(T.L),[ex,ey]=nrm(e);top+=`L${iF(e.x-ex*7)} ${iF(e.y-ey*7)}`;
  // the centre of the hem carries a small drop: three flowers and a fall of dots
  const c=T.at(T.L/2);
  const drop=iFlower(c.x,c.y+28,.95)+iFlower(c.x-20,c.y+20,.6,30)+iFlower(c.x+20,c.y+20,.6,-30)+[[0,44,1.3],[0,51,.9],[-10,40,.8],[10,40,.8]].map(([x,y,r])=>iDot(c.x+x,c.y+y,r)).join('');
  return `<svg class="ih-art ih-a-daun" viewBox="0 0 400 300" preserveAspectRatio="xMidYMin meet" aria-hidden="true"><defs>
    <pattern id="${id}p" width="42" height="56" patternUnits="userSpaceOnUse" x="-1" y="-10">${tile}</pattern>
    <clipPath id="${id}c"><path d="${top}V-10H-10Z"/></clipPath></defs>
    <rect x="-10" y="-10" width="420" height="320" fill="url(#${id}p)" clip-path="url(#${id}c)" class="ih-field"/>
    <path d="${top}" class="ih-hl"/><path d="${hem}" class="ih-st"/>${dots}${drop}</svg>`}

/* small pieces for the text and the skin */
const iSep=`<svg class="ih-sep" viewBox="-14 -8 28 16" aria-hidden="true">${iLeaf(-1,0,180,12,1)}${iLeaf(1,0,0,12,0)}</svg>`;
const iPair=K.uri(`<svg ${NS} viewBox="-30 -14 60 20"><g fill="none" stroke="#000" stroke-width="1" stroke-linecap="round"><path d="M-26 4C-14 4-8 0 0 0S14 4 26 4"/><path d="M0 0C-4-5.6-11-6.2-16-1C-11 3-4 3 0 0Z" transform="rotate(30)"/></g><path d="M0 0C4-5.6 11-6.2 16-1C11 3 4 3 0 0Z" transform="rotate(-30)"/><circle cx="0" cy="3.5" r="1.4"/><circle cx="-26" cy="4" r="1.1"/><circle cx="26" cy="4" r="1.1"/></svg>`);
const iRule=K.uri(`<svg ${NS} viewBox="0 0 200 16"><g fill="none" stroke="#000" stroke-width=".9" stroke-linecap="round"><path d="M6 8H78M122 8H194"/><path d="M84 8q4-6 8 0M116 8q-4-6-8 0"/></g>${[20,32,44,56,68,132,144,156,168,180].map((x,i)=>`<circle cx="${x}" cy="${i%2?5:11}" r=".9"/>`).join('')}<g transform="translate(100 8)">${[0,90,180,270].map(a=>`<path d="M0-1.6C-2.4-3.6-2.2-6.8 0-8C2.2-6.8 2.4-3.6 0-1.6Z" transform="rotate(${a})"/>`).join('')}</g><circle cx="6" cy="8" r="1.4"/><circle cx="194" cy="8" r="1.4"/></svg>`);
const iBtnLeaf=`<svg class="ih-bl" viewBox="0 -7 16 14" aria-hidden="true"><path d="M0 0C4-5.6 11-6.2 16 0C11 6.2 4 5.6 0 0Z"/></svg>`;

const iLay=th=>th.c.lay==='jari'||!th.c.lay?'sulur':th.c.lay; /* the fingertip layout was dropped on the owner's call (2026-12-08) */
const iV=c=>`--pbl:${c.dk?'multiply':'soft-light'};--iart:${c.art};--inm:${c.nm};--ilab:${c.lab};--ideep:${c.dk?`color-mix(in srgb,${c.art} 60%,#fff4dc)`:`color-mix(in srgb,${c.art} 62%,#2a0802)`};--ipair:${iPair};--irule:${iRule}`;
const iArt=lay=>lay==='daun'?iDaun():iSulur;
const iNames=(n1,n2,tagN,cls='')=>`<${tagN} class="ih-names${cls}" style="--nl:${Math.max(8,String(n1||'').length,String(n2||'').length)}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tagN}>`;
const iEv=(o,L,cls='')=>`<p class="ih-ev${cls}">${iSep}<span>${ev(o,L)}</span></p>`;

FAMILY({key:'inai',name:'Malam Berinai',meaning:'Henna night',
  blurb:'Malay inai drawn in fine henna line: dyed fingertips, a climbing vine, or a henna net.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Pinyon Script', cursive",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=iLay(th);
    return `<section class="page pg-inai ih-${lay}${th.c.dk?' ih-dk':''}" style="${iV(th.c)}">
      <div class="ih-fold">${iArt(lay)}
        <div class="ih-front">
          ${iNames(n1,n2,'h1',' reveal')}
          ${iEv(o,L,' reveal d1')}
          <p class="ih-dt reveal d2">${esc(fmtDate(o.date,o.lang))}</p>
          ${o.venue?`<p class="ih-ven reveal d2">${esc(o.venue)}</p>`:''}
        </div></div>
      <div class="ih-more">
        ${o.bismillah?'<p class="ih-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="ih-pair"></i>
        ${o.hijri?`<p class="ih-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="ih-tm">${tm}</p>`:''}
        <a class="ih-btn" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=iLay(th);
    return `<div class="cover cv-inai ih-${lay}${th.c.dk?' ih-dk':''}" style="${iV(th.c)}">${iArt(lay)}
      <div class="ih-txt">${iNames(n1,n2,'p')}${iEv(o,L)}<p class="ih-dt">${esc(fmtDate(o.date,o.lang))}</p>${o.venue?`<p class="ih-ven">${esc(o.venue)}</p>`:''}</div>
      <div class="ih-foot">${guest?`<p class="ih-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="ih-open" ${attr}>${iBtnLeaf}<span>${en?'Open invitation':'Buka Jemputan'}</span>${iBtnLeaf}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+iV(th.c);if(th.c.dk)el.classList.add('ih-dk');
    const sc=$('.scroller',el),pg=$('.pg-inai',el),ph=$('.couple-ph.front',el),more=$('.ih-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // the same keys as before, so published cards keep working; lay = which of the three layouts
  themes:[
    {k:'inai',n:'Inai',desc:'Parchment, a henna net in henna brown',c:{show:1,lay:'daun',ground:'#f5e9d8',sheet:'#fffaf2',ink:'#3b2417',accent:'#8a3418',gold:'#b0793a',pagefg:'#3b2417',art:'#9a3f19',nm:'#7a2a12',lab:'#86552f'}},
    {k:'merah',n:'Merah',desc:'Crimson, a climbing inai vine in gold',c:{show:1,lay:'sulur',dk:1,ground:'#5c1520',sheet:'#fbf1e4',ink:'#3a1f1a',accent:'#8e2a24',gold:'#cfa064',pagefg:'#f7e6d6',art:'#dfa565',nm:'#f6dcb4',lab:'#e0b27e'}},
    {k:'hijau',n:'Hijau',desc:'Deep green, a henna net in gold above a scalloped hem',c:{show:1,lay:'daun',dk:1,ground:'#1c3428',sheet:'#f6f1e2',ink:'#2a2c22',accent:'#2c5a40',gold:'#c9a35c',pagefg:'#eef0e2',art:'#d3a45f',nm:'#f1dcae',lab:'#d2b276'}},
    {k:'biru',n:'Biru',desc:'Indigo, a climbing inai vine in gold',c:{show:1,lay:'sulur',dk:1,ground:'#1b2440',sheet:'#f7f1e6',ink:'#2a2622',accent:'#26365f',gold:'#c99a55',pagefg:'#eee8dc',art:'#d49b5c',nm:'#f0d6ae',lab:'#d4ab74'}},
    {k:'jambu',n:'Jambu',desc:'Blush paper, a henna net above a scalloped hem',c:{show:1,lay:'daun',ground:'#f7e5df',sheet:'#fff8f4',ink:'#3d2622',accent:'#9a3e33',gold:'#b98c50',pagefg:'#3d2622',art:'#a3442e',nm:'#86301f',lab:'#8f5c48'}},
    {k:'kunyit',n:'Kunyit',desc:'Turmeric paper, a climbing inai vine',c:{show:1,lay:'sulur',ground:'#f5e5bf',sheet:'#fffaec',ink:'#35230f',accent:'#8c3a16',gold:'#a87428',pagefg:'#35230f',art:'#94401a',nm:'#7a2c10',lab:'#84592a'}},
    {k:'malam',n:'Malam',desc:'Near black, a henna net in gold',c:{lay:'daun',dk:1,ground:'#17120f',sheet:'#f6efe2',ink:'#2a221c',accent:'#5a3a1a',gold:'#c79a4c',pagefg:'#f1e2c8',art:'#d0a05a',nm:'#f0d9ae',lab:'#cfae74'}},
    {k:'ungu',n:'Ungu',desc:'Lilac paper, a climbing inai vine',c:{lay:'sulur',ground:'#efe6ee',sheet:'#fcf8fb',ink:'#2f2226',accent:'#7a3040',gold:'#a8804e',pagefg:'#2f2226',art:'#8a3a2a',nm:'#6a2636',lab:'#7c5a64'}},
  ]});
