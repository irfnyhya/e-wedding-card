/* kompang (round 12, redrawn): the wedding drum drawn the way a stationer engraves it, in one ink on plain paper.
   A real kompang: a shallow ring of nangka wood with goatskin stretched over one face, the skin pulled down over the rim
   and nailed along its side, puckering a little between the nails; below the nails the bare wood shows.
   Every drawing here keeps those parts (skin, nailed hem, bare wood), in fine line and hatching instead of shaded blobs.
   Three ways of laying out the card, spread over light and dark colourways so the family is not one card eight times:
     sepasang  a pair of drums raised as a crest above the names, the paper framed with a hairline broken by a
               pucuk rebung band at head and foot;
     muka      one drum seen face-on, the names written on its skin; the drum is the frame;
     barisan   a row of five drums, held at different heights as a kompang troupe plays, under the date; a songket
               pucuk rebung hem runs across the head of the card; the wording is set flush left.
   The date: day | the day of the month inside a small drum | month and year.
   Cover: tap "Buka Jemputan"; the drums give two beats and the card fades into the opened page.
   Skin: paper cards with a pucuk rebung hem, each heading under a small drum. */
needFont('Parisienne');
needFont('EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500');
const kF=v=>(+v).toFixed(2);
const kD2R=Math.PI/180;

/* one drum in three-quarter view, centred on its skin. R = radius, t = how far we look down on it (ry = R*t).
   Light from the upper left: the wood is hatched more densely to the right, the skin carries a few shade arcs. */
function kSide(R,t){
  const ry=R*t,h=R*.3,hem=h*.36,n=14,sw=R/62;
  const ell=(y,rx,ryy)=>`M${kF(-rx)} ${kF(y)}A${kF(rx)} ${kF(ryy)} 0 1 0 ${kF(rx)} ${kF(y)}A${kF(rx)} ${kF(ryy)} 0 1 0 ${kF(-rx)} ${kF(y)}Z`;
  const front=y=>`M${kF(-R)} ${kF(y)}A${kF(R)} ${kF(ry)} 0 0 0 ${kF(R)} ${kF(y)}`;
  // the skin's hem along the side: dips between the nails
  let hp='';for(let i=0;i<=120;i++){const a=Math.PI*i/120,pk=Math.abs(Math.sin(a*n));hp+=(i?'L':'M')+kF(R*Math.cos(a))+' '+kF(hem+ry*Math.sin(a)+R*.035+R*.03*pk)}
  // bare wood below: vertical grain, denser toward the shaded right
  let wd='';for(let i=1;i<34;i++){const a=Math.PI*i/34;if(Math.cos(a)<-.55&&i%2)continue;
    const x=R*Math.cos(a),y0=hem+ry*Math.sin(a)+R*.085,y1=h+ry*Math.sin(a)-R*.015;if(y1-y0>1)wd+=`M${kF(x)} ${kF(y0)}V${kF(y1)}`}
  // nails along the hem
  let nl='';for(let i=0;i<n;i++){const a=Math.PI*(i+.5)/n,s=.35+.65*Math.sin(a),x=R*Math.cos(a),y=hem+ry*Math.sin(a);
    nl+=`<ellipse cx="${kF(x)}" cy="${kF(y)}" rx="${kF(R*.03*s)}" ry="${kF(R*.03)}" class="kn"/>`}
  // shade on the skin, lower right, and a little on the rim inside
  let sh='';[.9,.8,.7].forEach((k,j)=>{const a0=(18+j*8)*kD2R,a1=(78-j*10)*kD2R;
    sh+=`M${kF(R*k*Math.cos(a0))} ${kF(ry*k*Math.sin(a0))}A${kF(R*k)} ${kF(ry*k)} 0 0 1 ${kF(R*k*Math.cos(a1))} ${kF(ry*k*Math.sin(a1))}`});
  return `<path class="kb" d="M${kF(-R)} 0V${kF(h)}A${kF(R)} ${kF(ry)} 0 0 0 ${kF(R)} ${kF(h)}V0Z"/>
    <path class="kw" d="${wd}" stroke-width="${kF(sw*.55)}"/>
    <path class="kl" d="M${kF(-R)} 0V${kF(h)}M${kF(R)} 0V${kF(h)}${front(h)}" stroke-width="${kF(sw*1.1)}"/>
    <path class="kl" d="${hp}" stroke-width="${kF(sw*.7)}"/>${nl}
    <path class="ks" d="${ell(0,R,ry)}" stroke-width="${kF(sw*1.2)}"/>
    <path class="kl" d="${ell(0,R*.955,ry*.955)}" stroke-width="${kF(sw*.45)}" opacity=".7"/>
    <path class="kl" d="${sh}" stroke-width="${kF(sw*.5)}" opacity=".75"/>`;
}
/* one drum face-on, viewBox -200..200, as a mask (black lines): the skin, the nailed hem puckering between 36 nails,
   the wood rim with its grain, and shade arcs across the lower right of the skin. */
const kFace=(()=>{const n=36;let hem='';for(let i=0;i<=360;i++){const a=i*kD2R,r=177-3.2*Math.abs(Math.sin(a*n/2));hem+=(i?'L':'M')+kF(r*Math.cos(a))+' '+kF(r*Math.sin(a))}
  let grain='';for(let i=0;i<180;i++){const a=i*2*kD2R,l=i%3?0:1.6;grain+=`M${kF((191-l)*Math.cos(a))} ${kF((191-l)*Math.sin(a))}L${kF(197*Math.cos(a))} ${kF(197*Math.sin(a))}`}
  let nails='';K.ring(n,184,0,0,-Math.PI/2+Math.PI/n).forEach(([x,y])=>nails+=`<circle cx="${kF(x)}" cy="${kF(y)}" r="3.3" fill="none" stroke="#000" stroke-width="1"/><circle cx="${kF(x)}" cy="${kF(y)}" r="1.1"/>`);
  let sh='';[166,158,150,142].forEach((r,j)=>{const a0=(8+j*7)*kD2R,a1=(82-j*9)*kD2R;sh+=`M${kF(r*Math.cos(a0))} ${kF(r*Math.sin(a0))}A${r} ${r} 0 0 1 ${kF(r*Math.cos(a1))} ${kF(r*Math.sin(a1))}`});
  return K.uri(`<svg ${NS} viewBox="-200 -200 400 400"><g fill="none" stroke="#000" stroke-linecap="round"><circle r="198" stroke-width="1.8"/><circle r="190.5" stroke-width=".7"/>
    <path d="${grain}" stroke-width=".55"/><path d="${hem}" stroke-width="1"/></g>${nails}</svg>`)})();
/* the small drum the day of the month sits in */
const kDay=d=>{let nl='';K.ring(20,27,0,0).forEach(([x,y])=>nl+=`<circle cx="${kF(x)}" cy="${kF(y)}" r="1.15"/>`);
  return `<span class="kmp-day"><svg viewBox="-32 -32 64 64" aria-hidden="true"><circle r="30.5" fill="none" stroke="currentColor" stroke-width="1.1"/><circle r="24" fill="none" stroke="currentColor" stroke-width=".5"/><g fill="currentColor">${nl}</g></svg><b>${d}</b></span>`};
/* pucuk rebung (bamboo shoot), the songket border triangle, as a repeating mask strip */
const kRebung=K.uri(`<svg ${NS} viewBox="0 0 18 16"><g fill="none" stroke="#000" stroke-width="1" stroke-linejoin="round"><path d="M1 15.5 9 1.5 17 15.5"/><path d="M5 15.5 9 8 13 15.5"/></g><circle cx="9" cy="12.6" r="1"/><path d="M0 15.5H18" stroke="#000" stroke-width="1.2"/></svg>`);
/* the small drum over each heading of the skin */
const kRing=K.uri(`<svg ${NS} viewBox="-20 -20 40 40"><circle r="18" fill="none" stroke="#000" stroke-width="1.6"/><circle r="13.5" fill="none" stroke="#000" stroke-width=".7"/>${K.ring(14,15.8,0,0).map(([x,y])=>`<circle cx="${kF(x)}" cy="${kF(y)}" r=".95"/>`).join('')}</svg>`);

/* the crest: a pair of drums leaning in, the right one in front */
const kPair=(()=>{const R=62;return `<svg class="kmp-art kmp-pair" viewBox="-130 -70 260 150" aria-hidden="true">
  <g class="kd" transform="translate(-46 -4) rotate(-16)">${kSide(R,.74)}</g>
  <g class="kd" transform="translate(48 6) rotate(13)">${kSide(R,.74)}</g></svg>`})();
/* the troupe: five drums held at different heights, drawn back to front */
const kRow=(()=>{const R=30,d=[[-124,8,-12],[-62,-8,9],[0,4,-5],[62,-10,12],[124,6,-9]];
  return `<svg class="kmp-art kmp-row" viewBox="-160 -46 320 100" aria-hidden="true">${[...d].sort((a,b)=>a[1]-b[1]).map(([x,y,r])=>`<g class="kd" style="--i:${d.findIndex(e=>e[0]===x)}" transform="translate(${x} ${y}) rotate(${r})">${kSide(R,.72)}</g>`).join('')}</svg>`})();

const kLay=th=>th.c.lay||'sepasang';
const kDark=c=>parseInt(c.ground.slice(1,3),16)<128;
const kV=c=>`--pbl:${kDark(c)?'multiply':'soft-light'};--kskin:${kDark(c)?`color-mix(in srgb,${c.art} 10%,${c.ground})`:`color-mix(in srgb,${c.sheet} 55%,${c.ground})`};--kwood:color-mix(in srgb,${c.art} ${kDark(c)?20:13}%,${c.ground});--kart:${c.art};--kmk:${c.nm};--kml:${c.lab};--kmln:${c.ln};--kface:${kFace};--krebung:${kRebung};--kring:${kRing}`;
const kFrame=lay=>lay==='sepasang'?'<i class="kmp-fr"></i><i class="kmp-rb t"></i><i class="kmp-rb b"></i>':lay==='barisan'?'<i class="kmp-hem"></i>':'<i class="kmp-fr thin"></i>';
const kWhen=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';
  return `<div class="kmp-when"><span>${esc(DAYS[o.lang][d.getDay()])}</span>${kDay(d.getDate())}<span>${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}</span></div>`};
const kHead=(o,L,n1,n2,lay,tagN,cls='')=>`${lay==='sepasang'?kPair:''}<p class="kmp-k${cls?' kicker '+cls:''}">${ev(o,L)}</p>
  <div class="kmp-head${cls?' '+cls+' d1':''}"><${tagN} class="kmp-names">${esc(n1)}<i>&amp;</i>${esc(n2)}</${tagN}></div>`;

FAMILY({key:'kompang',name:'Kompang',meaning:'Wedding drum',
  blurb:'The wedding drum drawn in fine engraved line on plain paper: a pair raised over the names, one drum with the names on its skin, or a troupe of five under the date. The drums beat twice to open.',
  fonts:{d:"'EB Garamond', serif",s:"'Parisienne', cursive",b:"'EB Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=kLay(th);
    return `<section class="page pg-kompang kmp-${lay}" style="${kV(th.c)}">
      <div class="kmp-fold">${kFrame(lay)}
        <div class="kmp-front">
          ${kHead(o,L,n1,n2,lay,'h1','reveal')}
          <div class="reveal d2">${kWhen(o)}</div>
          ${o.venue?`<p class="kmp-ven reveal d2">${esc(o.venue)}</p>`:''}
          ${lay==='barisan'?`<div class="reveal d2">${kRow}</div>`:''}
        </div></div>
      <div class="kmp-more">
        ${o.bismillah?'<p class="kmp-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="kmp-ring"></i>
        ${o.hijri?`<p class="kmp-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="kmp-tm">${tm}</p>`:''}
        <a class="kmp-btn" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=kLay(th);
    return `<div class="cover cv-kompang kmp-${lay}" style="${kV(th.c)}">${kFrame(lay)}
      <div class="kmp-txt">${kHead(o,L,n1,n2,lay,'p')}${kWhen(o)}${lay==='barisan'?kRow:''}</div>
      <div class="kmp-foot">${guest?`<p class="kmp-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="kmp-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+kV(th.c);const sc=$('.scroller',el),pg=$('.pg-kompang',el);
    const ph=$('.couple-ph.front',el),more=$('.kmp-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the three layouts
  themes:[
    {k:'nangka',n:'Nangka',desc:'Cream paper, a pair of drums in brown ink',c:{lay:'sepasang',ground:'#f7f0e1',sheet:'#fffcf4',ink:'#3a2a1c',accent:'#7c2a1f',gold:'#a67c3a',pagefg:'#3a2a1c',art:'#6b4524',nm:'#7a281d',lab:'#6e4f27',ln:'#a67c3a'}},
    {k:'sage',n:'Sage',desc:'Sage paper, a troupe of five drums',c:{lay:'barisan',ground:'#e9eee1',sheet:'#fbfcf6',ink:'#2b3329',accent:'#334c2d',gold:'#8f7c46',pagefg:'#2b3329',art:'#3c5236',nm:'#2e4a2a',lab:'#4c5c3e',ln:'#8f7c46'}},
    {k:'merbau',n:'Merbau',desc:'Mengkuang paper, one drum in merbau ink',c:{lay:'muka',ground:'#f1e7d6',sheet:'#fdf8ec',ink:'#33261b',accent:'#6a2c1c',gold:'#a07a38',pagefg:'#33261b',art:'#5a2e1a',nm:'#5e2a1a',lab:'#6c5032',ln:'#a07a38'}},
    {k:'zamrud',n:'Zamrud',desc:'Ivory paper, a pair of drums in emerald ink',c:{lay:'sepasang',ground:'#f3f1e6',sheet:'#fdfcf4',ink:'#26302a',accent:'#1f5a44',gold:'#9c7f42',pagefg:'#26302a',art:'#1f4c3b',nm:'#1b4e3c',lab:'#465a45',ln:'#9c7f42'}},
    {k:'marun',n:'Marun',desc:'Maroon, one drum in gold line',c:{lay:'muka',ground:'#4a1820',sheet:'#fbf3e6',ink:'#35221e',accent:'#7a1f2a',gold:'#c6a157',pagefg:'#f6e8dc',art:'#d4b06a',nm:'#f2d9a8',lab:'#dcb877',ln:'#c6a157'}},
    {k:'lakar',n:'Merah Lakar',desc:'Deep green, a troupe of drums in gold',c:{lay:'barisan',ground:'#18302a',sheet:'#fbf5e8',ink:'#2d2420',accent:'#9a2620',gold:'#c4a055',pagefg:'#eef0e4',art:'#d2b064',nm:'#f0dcae',lab:'#d0b46a',ln:'#c4a055'}},
    {k:'nila',n:'Nila',desc:'Indigo, a pair of drums in gold',c:{lay:'sepasang',ground:'#1c2846',sheet:'#fbf6ea',ink:'#252a38',accent:'#2b3f78',gold:'#c4a259',pagefg:'#eef0f5',art:'#d0b067',nm:'#efdcae',lab:'#d4b869',ln:'#c4a259'}},
    {k:'eboni',n:'Eboni',desc:'Black, one drum in gold line',c:{lay:'muka',ground:'#161514',sheet:'#f8f2e4',ink:'#24201b',accent:'#563a12',gold:'#c9a65a',pagefg:'#eee6d4',art:'#cfae66',nm:'#ecd6a2',lab:'#d0b068',ln:'#c9a65a'}},
  ]});
