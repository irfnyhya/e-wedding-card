/* sayong: a labu sayong, the black burnished clay water gourd of Kuala Kangsar, standing on a woven mengkuang coaster
   in front of a cream card that leans against the wall. Fine lines are incised into the black clay and filled white:
   rings round the neck, a band of pucuk rebung (bamboo shoot) triangles on the shoulder, small flowers round the
   belly and a row of upturned triangles near the foot.
   Cover: tap "Buka Jemputan"; the gourd slides aside and the card comes forward.
   Page: the card front-on with the gourd standing at its lower corner.
   Skin: cream cards headed by a black clay band incised with pucuk rebung. */
needFont('Great+Vibes');
const sF=v=>(+v).toFixed(1);
// the gourd's half-width at each height (viewBox 0 0 200 400, axis x=100), smoothed with Catmull-Rom
const S_PROF=[[0,25],[8,22],[16,14],[26,12],[70,11.5],[120,13],[150,19],[178,36],[205,62],[235,84],[268,95],[300,96],[330,90],[356,74],[376,52],[390,30],[395,0]];
const sHW=y=>{const P=S_PROF;if(y<=0)return P[0][1];for(let i=0;i<P.length-1;i++){if(y<=P[i+1][0]){const t=(y-P[i][0])/(P[i+1][0]-P[i][0]),p0=P[Math.max(0,i-1)][1],p1=P[i][1],p2=P[i+1][1],p3=P[Math.min(P.length-1,i+2)][1];
  return .5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t*t*t)}}return 0};
const S_OUT=(()=>{let r='',l='';for(let y=0;y<=395;y+=2.5){const w=sHW(y);r+=(y?'L':'M')+sF(100+w)+' '+sF(y);l=`L${sF(100-w)} ${sF(y)}`+l}return r+l+'Z'})();
// a ring round the vessel at height y: the front half of an ellipse
const sRing=(y,k=.16)=>{const w=sHW(y);return `M${sF(100-w)} ${sF(y)}A${sF(w)} ${sF(w*k)} 0 0 0 ${sF(100+w)} ${sF(y)}`};
// a point on the vessel's surface: angle th (0 = facing us) at height y
const sAt=(th,y,k=.16)=>{const w=sHW(y);return [100+Math.sin(th)*w,y+Math.cos(th)*w*k]};
function sLines(){let d='',f='';
  [30,35,104,110,168,174,212,218,252,306,312,340,346].forEach(y=>d+=sRing(y));
  // a zigzag between the neck rings
  {let z='';for(let i=0;i<=18;i++){const th=-1.45+i*2.9/18,[x,y]=sAt(th,i%2?62:44);z+=(i?'L':'M')+sF(x)+' '+sF(y)}d+=z}
  // pucuk rebung on the shoulder: tall triangles hanging from the upper ring, each with an inner triangle and a centre stroke
  for(let i=0;i<13;i++){const t0=-1.5+i*3/13,t1=t0+3/13,tm=(t0+t1)/2;const a=sAt(t0,175),b=sAt(t1,175),c=sAt(tm,210);
    d+=`M${sF(a[0])} ${sF(a[1])}L${sF(c[0])} ${sF(c[1])}L${sF(b[0])} ${sF(b[1])}`;
    const a2=sAt(t0+.06,178),b2=sAt(t1-.06,178),c2=sAt(tm,203);d+=`M${sF(a2[0])} ${sF(a2[1])}L${sF(c2[0])} ${sF(c2[1])}L${sF(b2[0])} ${sF(b2[1])}`;
    const m1=sAt(tm,179),m2=sAt(tm,198);d+=`M${sF(m1[0])} ${sF(m1[1])}L${sF(m2[0])} ${sF(m2[1])}`}
  // small four-petal flowers round the belly, and dots between
  for(let i=0;i<11;i++){const th=-1.42+i*2.84/10,[x,y]=sAt(th,280),sx=Math.cos(th);
    f+=`<ellipse cx="${sF(x)}" cy="${sF(y-6)}" rx="${sF(2*sx+.4)}" ry="4"/><ellipse cx="${sF(x)}" cy="${sF(y+6)}" rx="${sF(2*sx+.4)}" ry="4"/><ellipse cx="${sF(x-6*sx)}" cy="${sF(y)}" rx="${sF(4*sx+.3)}" ry="2"/><ellipse cx="${sF(x+6*sx)}" cy="${sF(y)}" rx="${sF(4*sx+.3)}" ry="2"/>`;
    if(i<10){const [dx,dy]=sAt(th+1.42/10,280);f+=`<circle cx="${sF(dx)}" cy="${sF(dy)}" r="${sF(1.3*Math.cos(th+.14)+.2)}"/>`}}
  // upturned triangles near the foot
  for(let i=0;i<15;i++){const t0=-1.45+i*2.9/15,t1=t0+2.9/15,a=sAt(t0,340),b=sAt(t1,340),c=sAt((t0+t1)/2,318);d+=`M${sF(a[0])} ${sF(a[1])}L${sF(c[0])} ${sF(c[1])}L${sF(b[0])} ${sF(b[1])}`}
  return {d,f}}
let sG=null;
const sGeo=()=>sG||(sG=(()=>{const L=sLines();return {mask:K.uri(`<svg ${NS} viewBox="0 0 200 400"><path fill="#fff" d="${S_OUT}"/></svg>`),
  lines:`<svg class="syg-inc" viewBox="0 0 200 400" aria-hidden="true"><path d="${L.d}" class="l"/><g class="f">${L.f}</g></svg>`}})());
// the woven coaster: concentric plaited rings and a dyed band, seen in perspective
const S_MAT=(()=>{let r='';for(let i=0;i<9;i++){const rx=108-i*11,ry=rx*.26;r+=`<ellipse cx="0" cy="0" rx="${rx}" ry="${sF(ry)}" class="${i===2||i===6?'mb':'mr'}"/>`}
  let w='';for(let i=0;i<64;i++){const a=i/64*Math.PI*2;for(let j=0;j<8;j++){const r0=104-j*11,c=Math.cos(a+(j%2)*.05),s=Math.sin(a+(j%2)*.05);w+=`M${sF(c*r0)} ${sF(s*r0*.26)}L${sF(c*(r0-7))} ${sF(s*(r0-7)*.26)}`}}
  return `<svg class="syg-mat" viewBox="-115 -34 230 70" aria-hidden="true"><ellipse cx="0" cy="5" rx="113" ry="30" class="ms"/><ellipse cx="0" cy="0" rx="110" ry="28.6" class="mf"/>${r}<path d="${w}" class="mw"/></svg>`})();
const sGourd=(cls='')=>{const g=sGeo();return `<div class="syg-pot ${cls}">${S_MAT}<div class="syg-g"><i class="syg-clay" style="-webkit-mask-image:${g.mask};mask-image:${g.mask}"></i>${g.lines}</div></div>`};
const S_REB=K.uri(`<svg ${NS} viewBox="0 0 24 28"><path d="M0 2H24M0 26H24" stroke="#000" stroke-width="1.2"/><path d="M1 4L12 22L23 4M5 5L12 17L19 5M12 6V15" fill="none" stroke="#000" stroke-width="1"/></svg>`);
const sVars=c=>`--gc:${c.gc};--gl:${c.gl};--tb:${c.tb};--sreb:${S_REB}`;
FAMILY({key:'sayong',name:'Labu Sayong',meaning:'Black clay gourd',
  blurb:'A labu sayong of black burnished clay, incised with white pucuk rebung, stands on a woven coaster in front of a cream card. The gourd slides aside and the card comes forward.',
  fonts:{d:"'Marcellus', serif",s:"'Great Vibes', cursive",b:"'Cormorant Garamond', serif"},ms:1200,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-sayong" style="${sVars(th.c)}"><i class="syg-wall"></i><i class="syg-table"></i>
      <div class="syg-pcard reveal"><i class="syg-band"></i>
        <p class="syg-k kicker">${ev(o,L)}</p>
        <h1 class="syg-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <i class="syg-rule"></i>
        <p class="syg-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="syg-ven">${esc(o.hijri)}</p>`:''}${o.venue?`<p class="syg-ven">${esc(o.venue)}</p>`:''}
        <a class="syg-go" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a><i class="syg-band b"></i></div>
      ${sGourd('syg-ppot reveal d1')}</section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-sayong" style="${sVars(th.c)}"><i class="syg-wall"></i><i class="syg-table"></i>
      <div class="syg-card"><i class="syg-band"></i><i class="syg-band b"></i></div>
      <div class="syg-txt">
        <p class="syg-k">${ev(o,L)}</p>
        <p class="syg-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>
        <i class="syg-rule"></i>
        <p class="syg-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p>
        ${o.venue?`<p class="syg-ven">${esc(o.venue)}</p>`:''}
      </div>
      ${sGourd('syg-cpot')}
      <div class="syg-foot">${guest?`<p class="syg-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="syg-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+sVars(th.c);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'pasir',n:'Pasir',desc:'Black and white gourd on sand',c:{ground:'#d8c6a5',tb:'#c4ad86',sheet:'#fbf6ec',ink:'#2b2520',accent:'#5b3a22',gold:'#b08a52',gc:'#1b1715',gl:'#efe6d4',pagefg:'#2b2520'}},
    {k:'terakota',n:'Terakota',desc:'Terracotta clay gourd on warm clay',c:{ground:'#c88663',tb:'#c4825f',sheet:'#fbf3ea',ink:'#2e1d15',accent:'#8a3b22',gold:'#b7814e',gc:'#3a140b',gl:'#f6e4cf',pagefg:'#2e1d15'}},
    {k:'krim',n:'Krim',desc:'Black gourd on cream',c:{ground:'#eee6d6',tb:'#ddd0b8',sheet:'#fffdf8',ink:'#2a2420',accent:'#2a2420',gold:'#b3955f',gc:'#161412',gl:'#f3ede2',pagefg:'#2a2420'}},
    {k:'kunyit',n:'Kunyit',desc:'Black gourd on ochre',c:{ground:'#c99f58',tb:'#b28741',sheet:'#fbf4e4',ink:'#2c2214',accent:'#6a4614',gold:'#9c7838',gc:'#1d1916',gl:'#f0e3c8',pagefg:'#2c2214'}},
    {k:'sage',n:'Sage',desc:'Black gourd on sage',c:{ground:'#b4bea4',tb:'#9eaa8c',sheet:'#fafaf2',ink:'#262b22',accent:'#3e5236',gold:'#9f9467',gc:'#1c1d1a',gl:'#eef0e4',pagefg:'#262b22'}},
    {k:'batu',n:'Batu',desc:'Black gourd on slate',c:{ground:'#66717b',tb:'#56616b',sheet:'#f6f7f6',ink:'#22282e',accent:'#2f3d4a',gold:'#a9a08a',gc:'#17191b',gl:'#e9ecef',pagefg:'#f2f4f6'}},
    {k:'arang',n:'Arang',desc:'Ivory lines on a gourd against charcoal',c:{ground:'#2a2826',tb:'#1f1e1c',sheet:'#f2ede2',ink:'#262320',accent:'#2a2622',gold:'#b49a6a',gc:'#121110',gl:'#efe8da',pagefg:'#efe8da'}},
    {k:'karat',n:'Karat',desc:'Black gourd on rust',c:{ground:'#8b4a2c',tb:'#743b21',sheet:'#faf2e6',ink:'#2e1d14',accent:'#7a3a1f',gold:'#c39466',gc:'#1a1614',gl:'#f1e2cf',pagefg:'#fbefe2'}},
  ]});
