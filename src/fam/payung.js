/* payung (batch 2, redrawn): the ceremonial umbrella held over the bride and groom at the arak and the bersanding,
   drawn in one fine ink line on plain paper. A royal payung: a shallow dome of ribs, a finial bud at the crown, a deep
   valance hanging from the rim (a plain band, then a pleated skirt cut in scallops, a thread fringe and a tassel at every rib).
   The event title is written on the valance band, the way it would be embroidered.
   Two ways of laying out the card, each in light and dark colourways:
     naung  the payung in elevation across the head of the card, its pole coming down over the names; centred wording.
     bawah  the canopy seen from below, as the couple sees it: ribs, stretchers and the thread web round the hub,
            the hub off the top right so the canopy sweeps over the card; wording set flush left beneath it.
   Material: most colourways wash the canopy faintly in the ink; kuning and hitam fill it as a royal yellow or red payung.
   Cover: tap "Buka Jemputan"; the payung is raised a little (naung) or turns on its pole (bawah) as the card fades.
   Skin: paper cards hung with a scalloped valance and tassels; headings in Marcellus under a small canopy. */
needFont('Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600');
const pf=v=>(+v).toFixed(1);
const pPI=Math.PI;
let pyU=0;

/* ---- naung: the payung in elevation, seen a little from above. viewBox -200 -112 400 ~310, R = canopy radius ---- */
const pyNaung=(title)=>{const u=++pyU,R=176,H=70,k=.2,Db=32,Ds=22,sag=6,PB=196;
  const P=(t,f)=>[R*Math.sin(t*pPI/2)*Math.cos(f),-H*Math.cos(t*pPI/2)+k*R*Math.sin(t*pPI/2)*Math.sin(f)];
  const rimY=f=>k*R*Math.sin(f),rimX=f=>R*Math.cos(f);
  const NR=12,ribs=Array.from({length:NR},(_,i)=>(i+.5)*pPI/NR),A=[0,...ribs,pPI];
  const mer=(f,t0=0,t1=1,n=16)=>{let d='';for(let i=0;i<=n;i++){const [x,y]=P(t0+(t1-t0)*i/n,f);d+=(i?'L':'M')+pf(x)+' '+pf(y)}return d};
  // the back of the dome: upper envelope of the surface
  const bins=new Map();for(let ti=0;ti<=60;ti++)for(let fi=0;fi<=90;fi++){const [x,y]=P(ti/60,pPI+fi/90*pPI),b=Math.round(x/4);if(!bins.has(b)||bins.get(b)>y)bins.set(b,y)}
  const top=[...bins.keys()].sort((a,b)=>a-b).map(b=>[b*4,bins.get(b)]);top[0][0]=-R;top[0][1]=0;top[top.length-1][0]=R;top[top.length-1][1]=0;
  const arc=(off,f0=pPI,f1=0,n=60)=>{let d='';for(let i=0;i<=n;i++){const f=f0+(f1-f0)*i/n;d+=(i?'L':'M')+pf(rimX(f))+' '+pf(rimY(f)+off)}return d};
  const silo=`M${top.map(([x,y])=>pf(x)+' '+pf(y)).join('L')}`+arc(0,0,pPI).replace(/^M/,'L')+'Z';
  // gores: every other one a shade darker; hatching on the right (shade) side
  let gores='',hatch='';for(let j=0;j<A.length-1;j++){if(j%2)continue;const a=A[j],b=A[j+1];
    let d=mer(a);d+=mer(b).replace(/^M/,'L').split('L').slice(1).reverse().map(s=>'L'+s).join('');gores+=d+'Z'}
  ribs.forEach((f,i)=>{if(Math.cos(f)>.25){const g=pPI/NR;[.33,.66].forEach(q=>hatch+=mer(f+g*q,.3,1,10))}});
  const ribD=ribs.map(f=>mer(f)).join('');
  // latitude bands: an embroidered ring near the crown and the binding above the rim (front half only)
  const lat=t=>{let d='';for(let i=0;i<=48;i++){const [x,y]=P(t,pPI-pPI*i/48);d+=(i?'L':'M')+pf(x)+' '+pf(y)}return d};
  // valance: band (title), skirt with pleats and a scalloped hem, fringe, tassels
  const bandTop=0,bandBot=Db,skTop=Db,skBot=Db+Ds;
  const hemY=f=>{let j=0;while(j<A.length-2&&f>A[j+1])j++;const a=A[j],b=A[j+1],q=(f-a)/(b-a);const end=(j===0||j===A.length-2);return rimY(f)+skBot+sag*Math.sin(pPI*(end?(j===0?q*.5+.5:q*.5):q))};
  let hem='';for(let i=0;i<=240;i++){const f=pPI-pPI*i/240;hem+=(i?'L':'M')+pf(rimX(f))+' '+pf(hemY(f))}
  const valance=arc(0)+hem.replace(/^M/,'L').split('L').slice(1).reverse().map(s=>'L'+s).join('')+'Z';
  let pleat='';for(let i=1;i<96;i++){const f=pPI*i/96;pleat+=`M${pf(rimX(f))} ${pf(rimY(f)+skTop+1.2)}V${pf(hemY(f)-.6)}`}
  let fringe='';for(let i=1;i<200;i++){const f=pPI*i/200,x=rimX(f),y=hemY(f);if(Math.abs(Math.cos(f))>.985)continue;fringe+=`M${pf(x)} ${pf(y+.4)}v${pf(5.5+1.5*Math.sin(f))}`}
  let tass='';ribs.forEach(f=>{const x=rimX(f),y=hemY(f),s=.55+.45*Math.sin(f);
    tass+=`<path class="pl" d="M${pf(x)} ${pf(y)}v6.2" stroke-width=".55"/><circle class="pk" cx="${pf(x)}" cy="${pf(y+8.6)}" r="${pf(2.5*s+.4)}"/>
    <path class="pl" d="M${pf(x-1.4*s)} ${pf(y+11)}L${pf(x-3.4*s)} ${pf(y+25)}M${pf(x-.5*s)} ${pf(y+11)}L${pf(x-1.2*s)} ${pf(y+26)}M${pf(x+.5*s)} ${pf(y+11)}L${pf(x+1.2*s)} ${pf(y+26)}M${pf(x+1.4*s)} ${pf(y+11)}L${pf(x+3.4*s)} ${pf(y+25)}M${pf(x-2.6*s)} ${pf(y+14)}H${pf(x+2.6*s)}" stroke-width=".5"/>`});
  // title on the band
  const tl=String(title).replace(/&[a-z#0-9]+;/g,'x').length,fs=Math.min(19,300/(tl*.5+1));
  const tp=arc(Db/2+fs*.34,pPI*.98,pPI*.02,40);
  // the finial and the pole
  const ay=-H,fin=`<path class="pf" d="M-11 ${ay+1.5}Q0 ${ay+5} 11 ${ay+1.5}L8 ${ay-3.5}Q0 ${ay-1} -8 ${ay-3.5}Z"/>
    <path class="pf" d="M-6.5 ${ay-3.5}C-10 ${ay-12} -3 ${ay-17} 0 ${ay-27}C3 ${ay-17} 10 ${ay-12} 6.5 ${ay-3.5}Q0 ${ay-1.6} -6.5 ${ay-3.5}Z"/>
    <path class="pl" d="M-3.2 ${ay-8}C-4 ${ay-13} -1.4 ${ay-17} 0 ${ay-22}M3.2 ${ay-8}C4 ${ay-13} 1.4 ${ay-17} 0 ${ay-22}" stroke-width=".45"/>
    <path class="pl" d="M0 ${ay-27}V${ay-36}" stroke-width=".9"/><circle class="pf" cy="${ay-38}" r="2"/>`;
  const py0=hemY(pPI/2)+1,pole=`<path class="pf" d="M-2.3 ${pf(py0)}V${PB-10}H2.3V${pf(py0)}Z"/>
    ${[py0+16,py0+19.5,PB-34,PB-30.5].map(y=>`<path class="pl" d="M-3.4 ${pf(y)}H3.4" stroke-width=".8"/>`).join('')}
    <path class="pf" d="M-1.6 ${PB-10}H1.6L.9 ${PB-3}H-.9Z"/><circle class="pf" cy="${PB-1.4}" r="1.8"/>`;
  return `<svg class="py-art py-naung-art" viewBox="-200 -112 400 ${PB+116}" aria-hidden="true">
    <path class="pb" d="${silo}"/><path class="pg" d="${gores}"/>
    <path class="pl" d="${hatch}" stroke-width=".4" opacity=".55"/><path class="pl" d="${ribD}" stroke-width=".85"/>
    <path class="pl" d="${lat(.2)}${lat(.235)}" stroke-width=".5"/><path class="pl" d="${lat(.93)}" stroke-width=".45" opacity=".8"/>
    <path class="pl" d="${silo}" stroke-width="1.1"/>
    ${pole}
    <path class="pv" d="${valance}"/><path class="pl" d="${pleat}" stroke-width=".42" opacity=".7"/>
    <path class="pl" d="${arc(0)}" stroke-width="1"/><path class="pl" d="${arc(3)}${arc(Db-3)}" stroke-width=".4"/>
    <path class="pl" d="${arc(Db)}" stroke-width=".8"/><path class="pl" d="${hem}" stroke-width=".9"/>
    <path class="pl" d="M${pf(-R)} 0V${pf(hemY(pPI))}M${pf(R)} 0V${pf(hemY(0))}" stroke-width=".9"/>
    <path class="pl" d="${fringe}" stroke-width=".35"/>${tass}${fin}
    <path id="pyt${u}" d="${tp}" fill="none"/>
    <text class="py-ev" font-size="${pf(fs)}"><textPath href="#pyt${u}" startOffset="50%" text-anchor="middle">${title}</textPath></text></svg>`};

/* ---- bawah: the canopy from below, hub at 0 0. 24 ribs, stretchers to a joint, a thread web, the valance ring ---- */
const pyBawah=(title)=>{const u=++pyU,N=24,Rc=168,v0=171,v1=190,v2=205,F=t=>pf(t);
  const at=(r,a)=>[r*Math.cos(a),r*Math.sin(a)],ang=i=>(i+.5)*2*pPI/N;
  const edgeR=(a,r0,amp)=>{const s=2*pPI/N,q=(((a-ang(0))%s)+s)%s/s;return r0+amp*Math.sin(pPI*q)};
  const ring=(fn,n=480)=>{let d='';for(let i=0;i<=n;i++){const a=i/n*2*pPI,[x,y]=at(fn(a),a);d+=(i?'L':'M')+F(x)+' '+F(y)}return d+'Z'};
  const circ=r=>`M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`;
  const canEdge=ring(a=>edgeR(a,Rc,-4)),hemEdge=ring(a=>edgeR(a,v2,5));
  let gores='';for(let i=0;i<N;i+=2){const a=ang(i),b=ang(i+1);let d=`M0 0`;for(let j=0;j<=12;j++){const t=a+(b-a)*j/12,[x,y]=at(edgeR(t,Rc,-4),t);d+=`L${F(x)} ${F(y)}`}gores+=d+'Z'}
  let ribs='',str='',joints='',web1='',web2='',pleat='',fringe='',tass='';
  for(let i=0;i<N;i++){const a=ang(i),[x0,y0]=at(25,a),[x1,y1]=at(Rc,a);ribs+=`M${F(x0)} ${F(y0)}L${F(x1)} ${F(y1)}`;
    const [sx,sy]=at(25,a+.075),[jx,jy]=at(98,a);str+=`M${F(sx)} ${F(sy)}L${F(jx)} ${F(jy)}`;joints+=`<circle class="pk" cx="${F(jx)}" cy="${F(jy)}" r="1.7"/>`;
    const [w1x,w1y]=at(i%2?40:53,a),[w2x,w2y]=at(i%2?53:40,a);web1+=(i?'L':'M')+F(w1x)+' '+F(w1y);web2+=(i?'L':'M')+F(w2x)+' '+F(w2y);
    const [tx,ty]=at(v2+1.5,a),[kx,ky]=at(v2+8,a);tass+=`<path class="pl" d="M${F(tx)} ${F(ty)}L${F(kx)} ${F(ky)}" stroke-width=".55"/><circle class="pk" cx="${F(kx)}" cy="${F(ky)}" r="2.7"/><circle class="pl" cx="${F(kx)}" cy="${F(ky)}" r="4.6" stroke-width=".4"/>`}
  for(let i=0;i<192;i++){const a=i/192*2*pPI,[x0,y0]=at(v1+1,a),[x1,y1]=at(edgeR(a,v2,5)-.8,a);pleat+=`M${F(x0)} ${F(y0)}L${F(x1)} ${F(y1)}`}
  for(let i=0;i<360;i++){const a=i/360*2*pPI,r=edgeR(a,v2,5),[x0,y0]=at(r+.4,a),[x1,y1]=at(r+6,a);fringe+=`M${F(x0)} ${F(y0)}L${F(x1)} ${F(y1)}`}
  let riv='';for(let i=0;i<12;i++){const [x,y]=at(19.5,i*pPI/6);riv+=`<circle class="pk" cx="${F(x)}" cy="${F(y)}" r=".9"/>`}
  let dots='';for(let i=0;i<120;i++){const [x,y]=at(130.5,i/120*2*pPI);dots+=`<circle cx="${F(x)}" cy="${F(y)}" r=".7"/>`}
  const tl=String(title).replace(/&[a-z#0-9]+;/g,'x').length,fs=Math.min(14.5,250/(tl*.5+1)),rb=(v0+v1)/2+fs*.36;
  return `<svg class="py-art py-bawah-art" viewBox="-230 -230 460 460" aria-hidden="true">
    <path class="pv" d="${hemEdge}"/><path class="pl" d="${pleat}" stroke-width=".4" opacity=".7"/><path class="pl" d="${fringe}" stroke-width=".32"/>
    <path class="pb" d="${circ(v1)}"/><path class="pl" d="${circ(v1)}" stroke-width=".8"/><path class="pl" d="${circ(v0+2.5)}${circ(v1-2.5)}" stroke-width=".35"/>
    <path class="pl" d="${hemEdge}" stroke-width=".9"/>
    <path class="pb" d="${canEdge}"/><path class="pg" d="${gores}"/>
    <path class="pl" d="${circ(128)}${circ(133)}" stroke-width=".45"/><g class="pd">${dots}</g>
    <path class="pl" d="${str}" stroke-width=".5" opacity=".8"/><path class="pl" d="${ribs}" stroke-width=".9"/>${joints}
    <path class="pw1" d="${web1}Z"/><path class="pw2" d="${web2}Z"/>
    <path class="pl" d="${canEdge}" stroke-width="1.1"/>
    <circle class="pf" r="25"/><circle class="pl" r="16" stroke-width=".6"/>${riv}<circle class="pf" r="8.5"/><circle class="pk" r="3"/>
    ${tass}
    <path id="pyt${u}" d="M${-rb} 0A${rb} ${rb} 0 0 0 ${rb} 0" fill="none"/>
    <text class="py-ev" font-size="${F(fs)}"><textPath href="#pyt${u}" startOffset="31%" text-anchor="middle">${title}</textPath></text></svg>`};

/* the small canopy over each heading of the skin, and the valance hem along the top of each card (masks) */
const pyMini=K.uri(`<svg ${NS} viewBox="-30 -22 60 34"><g fill="none" stroke="#000" stroke-linecap="round"><path d="M-26 0C-22 -9 -12 -14 0 -14C12 -14 22 -9 26 0" stroke-width="1.3"/>
  <path d="M0 -14C-4 -10 -6 -5 -7 0M0 -14C4 -10 6 -5 7 0M0 -14C-10 -11 -16 -6 -18 0M0 -14C10 -11 16 -6 18 0" stroke-width=".7"/><path d="M0 -14V-20" stroke-width="1"/>
  <path d="M-26 0H26M-26 5H26" stroke-width=".9"/><path d="M-26 5Q-22.75 8.5 -19.5 5Q-16.25 8.5 -13 5Q-9.75 8.5 -6.5 5Q-3.25 8.5 0 5Q3.25 8.5 6.5 5Q9.75 8.5 13 5Q16.25 8.5 19.5 5Q22.75 8.5 26 5" stroke-width=".8"/></g><circle cy="-21" r="1.4"/></svg>`);
const pyHem=K.uri(`<svg ${NS} viewBox="0 0 24 22"><g fill="none" stroke="#000"><path d="M0 .6H24M0 3.4H24" stroke-width=".7"/><path d="M0 3.4Q6 9 12 3.4Q18 9 24 3.4" stroke-width=".8"/>
  <path d="M3 5.6v2.6M6 6.7v2.7M9 5.6v2.6M15 5.6v2.6M18 6.7v2.7M21 5.6v2.6" stroke-width=".4"/><path d="M12 3.4v3" stroke-width=".5"/></g><circle cx="12" cy="8" r="1.5"/>
  <path d="M11.2 9.6L10 18M11.7 9.6L11.4 18.6M12.3 9.6L12.6 18.6M12.8 9.6L14 18" fill="none" stroke="#000" stroke-width=".45"/></svg>`);
/* a small tassel used as a divider */
const pyTassel=`<svg class="py-tsl" viewBox="-8 0 16 30" aria-hidden="true"><path d="M0 0V6" stroke-width=".7"/><circle cx="0" cy="8.6" r="2.4" fill="currentColor"/><path d="M-1.4 11L-3.6 27M-.5 11L-1.2 28M.5 11L1.2 28M1.4 11L3.6 27M-2.8 14H2.8" stroke-width=".6"/></svg>`;

const pyLay=th=>th.c.lay||'naung';
const pyDark=c=>parseInt(c.ground.slice(1,3),16)<110;
const pyV=c=>{const d=pyDark(c);return `--pbl:${d?'multiply':'soft-light'};--pa:${c.art};--pt:${c.fill||`color-mix(in srgb,${c.art} ${d?7:9}%,${c.ground})`};--pt2:${c.fill2||`color-mix(in srgb,${c.art} ${d?13:17}%,${c.ground})`};--pv:${c.fillv||`color-mix(in srgb,${c.art} ${d?7:5}%,${c.ground})`};--pw:${c.web||c.accent};--pn:${c.nm};--pl:${c.lab};--pr:${c.ln};--py-hem:${pyHem};--py-mini:${pyMini}`};
const pyWhen=(o,cls='')=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';
  return `<p class="py-when${cls}"><i>${esc(DAYS[o.lang][d.getDay()])}</i><span>${d.getDate()} ${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}</span></p>`};
const pyNames=(n1,n2,tagN,cls='')=>`<${tagN} class="py-names${cls}" style="--pnk:${Math.min(1,11.5/Math.max(String(n1).length,String(n2).length,1)).toFixed(3)}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tagN}>`;

FAMILY({key:'payung',name:'Payung',meaning:'Ceremonial umbrella',
  blurb:'The ceremonial payung drawn in fine line, held over your names or seen from beneath.',
  fonts:{d:"'Marcellus', serif",s:"'Marcellus', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=pyLay(th),art=lay==='bawah'?pyBawah(ev(o,L)):pyNaung(ev(o,L));
    return `<section class="page pg-payung py-${lay}" style="${pyV(th.c)}">
      <div class="py-fold"><div class="py-artw">${art}</div>
        <div class="py-front">
          <p class="py-k kicker reveal">${ev(o,L)}</p>
          ${pyNames(n1,n2,'h1',' reveal d1')}
          <div class="py-mark reveal d2">${pyTassel}</div>
          ${pyWhen(o,' reveal d2')}
          ${o.venue?`<p class="py-ven reveal d2">${esc(o.venue)}</p>`:''}
        </div></div>
      <div class="py-more">
        ${o.bismillah?'<p class="py-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="py-mini"></i>
        ${o.hijri?`<p class="py-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="py-tm">${tm}</p>`:''}
        <a class="py-btn" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=pyLay(th),art=lay==='bawah'?pyBawah(ev(o,L)):pyNaung(ev(o,L));
    return `<div class="cover cv-payung py-${lay}" style="${pyV(th.c)}"><div class="py-artw">${art}</div>
      <div class="py-txt"><p class="py-k">${ev(o,L)}</p>${pyNames(n1,n2,'p')}<div class="py-mark">${pyTassel}</div>${pyWhen(o)}${o.venue?`<p class="py-ven">${esc(o.venue)}</p>`:''}</div>
      <div class="py-foot">${guest?`<p class="py-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="py-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+pyV(th.c);const sc=$('.scroller',el),pg=$('.pg-payung',el);
    const ph=$('.couple-ph.front',el),more=$('.py-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the two layouts
  themes:[
    {k:'merah',n:'Merah',desc:'Cream paper, the payung in red ink over your names',c:{show:1,lay:'naung',ground:'#f6efe2',sheet:'#fffbf3',ink:'#3a2420',accent:'#8e2329',gold:'#a8843f',pagefg:'#3a2420',art:'#8e2a2c',nm:'#7f1f25',lab:'#7a5a3a',ln:'#a8843f',web:'#a8843f'}},
    {k:'malam',n:'Malam',desc:'Night blue, the payung in gold over your names',c:{show:1,lay:'naung',ground:'#172036',sheet:'#fbf6ea',ink:'#262a38',accent:'#2c3f74',gold:'#c9a65c',pagefg:'#eeeadf',art:'#d2b06a',nm:'#f0dcab',lab:'#d3b873',ln:'#c9a65c',web:'#e9d4a0'}},
    {k:'jed',n:'Jed',desc:'Pale jade, the canopy seen from beneath',c:{show:1,lay:'bawah',ground:'#eaefe6',sheet:'#fbfcf7',ink:'#23302a',accent:'#245845',gold:'#9c8248',pagefg:'#23302a',art:'#2b5a48',nm:'#1f4d3c',lab:'#4f6450',ln:'#9c8248',web:'#a8433e'}},
    {k:'kuning',n:'Kuning',desc:'A royal yellow payung drawn in brown ink',c:{show:1,lay:'naung',fill:'#ecc65e',fill2:'#e0b443',fillv:'#f1d27a',ground:'#f7f0e0',sheet:'#fffaee',ink:'#3a2a16',accent:'#6e3a14',gold:'#a67a2c',pagefg:'#3a2a16',art:'#6b3d17',nm:'#5e3010',lab:'#7c5a2a',ln:'#b08532',web:'#a3302c'}},
    {k:'nila',n:'Nila',desc:'Indigo, the canopy from beneath in gold',c:{show:1,lay:'bawah',ground:'#1a2444',sheet:'#fbf6ea',ink:'#252a38',accent:'#2b3f78',gold:'#c4a259',pagefg:'#eef0f5',art:'#d0b067',nm:'#efdcae',lab:'#d4b869',ln:'#c4a259',web:'#efdcae'}},
    {k:'jambu',n:'Jambu',desc:'Blush paper, the canopy from beneath in rose ink',c:{lay:'bawah',ground:'#f6eae6',sheet:'#fffaf8',ink:'#3e2a2c',accent:'#8e3350',gold:'#b08a5a',pagefg:'#3e2a2c',art:'#8e3a52',nm:'#80283f',lab:'#7a5458',ln:'#b08a5a',web:'#b08a5a'}},
    {k:'hitam',n:'Hitam',desc:'Black, a red royal payung edged in gold',c:{show:1,lay:'naung',fill:'#7a2227',fill2:'#691b20',fillv:'#84282d',ground:'#171615',sheet:'#f8f2e4',ink:'#24201b',accent:'#7a2227',gold:'#c9a65a',pagefg:'#eee6d4',art:'#cfae66',nm:'#ecd6a2',lab:'#d0b068',ln:'#c9a65a',web:'#e8d29e'}},
    {k:'ungu',n:'Ungu',desc:'Lilac paper, the canopy from beneath in plum ink',c:{lay:'bawah',ground:'#efeaf2',sheet:'#fcfaff',ink:'#2e2836',accent:'#5e2f6e',gold:'#a08a6a',pagefg:'#2e2836',art:'#5e3470',nm:'#55286a',lab:'#6c5a72',ln:'#a08a6a',web:'#b08a4a'}},
  ]});
