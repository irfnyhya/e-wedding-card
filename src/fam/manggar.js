/* manggar (round 11b): a full-bleed card in coloured stock, foil-stamped with one bunga manggar as a stationer would draw
   it from the real thing: a ribbon-wrapped bamboo pole, a paper ruff where the lidi stems are pushed into the head, and the
   stems themselves rising and then weeping down like a coconut blossom (mayang), each one dressed with small paper buds
   that alternate along it and end in a hanging drop. Gold and silver stems alternate, as the paper ones do.
   Type: Bodoni Moda (a Didone, upright) for the names and the date numerals, Jost in spaced capitals for everything small.
   Cover: the manggar stands at the left, the wording sits flush-left in the column beside the pole, and the guest's name
   is set at the foot like an addressed card, above a foil-stamped label that opens it. Opening: the manggar is carried on
   out of the frame, as it walks ahead of the couple. Page: two manggar flank the names, the procession arrived.
   Skin: paper cards with a foil double rule, each heading under a small weeping sprig. */
const mF=v=>(+v).toFixed(1);
// a point and its tangent on a cubic
const mCub=(p,u)=>{const v=1-u,a=v*v*v,b=3*v*v*u,c=3*v*u*u,d=u*u*u;
  return [a*p[0]+b*p[2]+c*p[4]+d*p[6],a*p[1]+b*p[3]+c*p[5]+d*p[7],
    3*v*v*(p[2]-p[0])+6*v*u*(p[4]-p[2])+3*u*u*(p[6]-p[4]),3*v*v*(p[3]-p[1])+6*v*u*(p[5]-p[3])+3*u*u*(p[7]-p[5])]};
/* one manggar head. Stems leave the ruff at (0,0), rise, arc over and fall almost straight down (the weeping habit of a
   coconut blossom). reachL / reachR: how far the outermost stems travel left / right; fall: how far the longest drop.
   Returns two mask layers, A (gold stems) and B (silver stems), plus the ruff, all in black for use as masks. */
function mHead(seed,reachL,reachR,fall,n,sc){const r=rng(seed);let A='',B='',bA='',bB='';
  for(let i=0;i<n;i++){const t=-1+2*i/(n-1),side=t<0?reachL:reachR,a=Math.abs(t),j=(r()-.5)*.08;
    const ex=Math.sign(t)*side*Math.pow(a,.8)*(.9+r()*.1)+j*30,top=-(26+34*(1-a*.55))*(.85+r()*.3);
    // outer stems fall furthest; the centre ones are short and hang in front
    const ey=fall*(.32+.62*Math.pow(a,.9))*(.85+r()*.2);
    const P=[0,0, ex*.22,top*1.15, ex*(.9+r()*.12),top*.7, ex*(.97+r()*.1),ey];
    const d=`M0 0C${mF(P[2])} ${mF(P[3])} ${mF(P[4])} ${mF(P[5])} ${mF(P[6])} ${mF(P[7])}`;
    // buds: small pointed ovals, alternate sides, at an angle to the stem, smaller towards the tip
    let bud='';const steps=11;
    for(let k=0;k<steps;k++){const u=.3+.66*k/(steps-1),[x,y,tx,ty]=mCub(P,u),ang=Math.atan2(ty,tx)*180/Math.PI,s=(1.7-.75*u)*(sc||1),sd=k%2?1:-1;
      if(k%4===3){ // every fourth node a cut-paper rosette of five petals
        let ro='';for(let q=0;q<5;q++)ro+=`<ellipse cx="0" cy="-2.3" rx="1.3" ry="2.5" transform="rotate(${q*72})"/>`;
        bud+=`<g transform="translate(${mF(x)} ${mF(y)}) scale(${mF(s*1.25)})">${ro}</g>`}
      else bud+=`<path d="M0 0Q2.4-1.9 6.6 0Q2.4 1.9 0 0Z" transform="translate(${mF(x)} ${mF(y)}) rotate(${mF(ang+sd*52)}) scale(${mF(s)})"/>`}
    // the hanging drop at the end of each stem
    bud+=`<path d="M0 0C1.8 2.2 2.4 4.4 0 7C-2.4 4.4-1.8 2.2 0 0Z" transform="translate(${mF(P[6])} ${mF(P[7])})"/>`;
    const st=`<path d="${d}" fill="none" stroke="#000" stroke-width="${i%3?.9:1.15}" stroke-linecap="round"/>`;
    if(i%2){B+=st;bB+=bud}else{A+=st;bA+=bud}}
  // a front layer: short stems that hang straight from the ruff, the fringe that hides the head
  const m=Math.round(n*.3);for(let i=0;i<m;i++){const t=-1+2*i/(m-1),ex=t*Math.min(reachL,reachR)*.42,ey=fall*(.26+.12*(1-Math.abs(t)))*(.9+r()*.2);
    const P=[0,0, ex*.5,-8, ex,ey*.3, ex*1.05,ey],d=`M0 0C${mF(P[2])} ${mF(P[3])} ${mF(P[4])} ${mF(P[5])} ${mF(P[6])} ${mF(P[7])}`;let bud='';
    for(let k=0;k<6;k++){const u=.3+.65*k/5,[x,y,tx,ty]=mCub(P,u),ang=Math.atan2(ty,tx)*180/Math.PI;bud+=`<path d="M0 0Q2.4-1.9 6.6 0Q2.4 1.9 0 0Z" transform="translate(${mF(x)} ${mF(y)}) rotate(${mF(ang+(k%2?52:-52))}) scale(${mF(1.3*(sc||1))})"/>`}
    bud+=`<path d="M0 0C1.8 2.2 2.4 4.4 0 7C-2.4 4.4-1.8 2.2 0 0Z" transform="translate(${mF(P[6])} ${mF(P[7])})"/>`;
    const st=`<path d="${d}" fill="none" stroke="#000" stroke-width=".9"/>`;if(i%2){A+=st;bA+=bud}else{B+=st;bB+=bud}}
  return {A:A+bA,B:B+bB}}
// the paper ruff the stems are pushed into: two scalloped rings and a domed cap
const mRuff=s=>{let pet='';for(let q=0;q<12;q++)pet+=`<ellipse cx="0" cy="${mF(-6.6*s)}" rx="${mF(1.5*s)}" ry="${mF(2.6*s)}" transform="rotate(${q*30})"/>`;
  return `<path d="${K.scallop(16,9.6*s,2.6*s,0,0)}" fill="none" stroke="#000" stroke-width="${mF(.8*s)}"/>${pet}<circle r="${mF(3.4*s)}"/>`};
const mMask=(vb,body)=>K.uri(`<svg ${NS} viewBox="${vb}">${body}</svg>`);
let mC=null;
const mArt=()=>mC||(mC=(()=>{
  // cover: one head, short reach to the left (the card edge), long to the right over the wording column
  const c=mHead(11,62,182,122,31),cVB='-90 -82 300 250';
  // page: a smaller head on each side, the long reach towards the middle
  const p=mHead(23,40,128,116,23),pVB='-60 -70 210 200';
  // skin: a small sprig for each heading
  const k=mHead(5,58,58,40,13),kVB='-66 -46 132 96';
  // a ribbon-wrapped pole, as a repeating mask unit: a diagonal wrap with a bamboo node every few turns
  return {cA:mMask(cVB,c.A),cB:mMask(cVB,c.B),cR:mMask(cVB,mRuff(1.9)),
    pA:mMask(pVB,p.A),pB:mMask(pVB,p.B),pR:mMask(pVB,mRuff(1.5)),
    kA:mMask(kVB,k.A+mRuff(.8)),kB:mMask(kVB,k.B)}})());
const mDate=(o)=>{const d=new Date(o.date+'T00:00:00');return isNaN(d)?`<b>${esc(fmtShort(o.date))}</b>`:`<b>${String(d.getDate()).padStart(2,'0')}</b><i></i><b>${String(d.getMonth()+1).padStart(2,'0')}</b><i></i><b>${d.getFullYear()}</b>`};
const mVars=th=>{const a=mArt();return `--fo:${th.c.fo};--m2:${th.c.m2};--mgA:${a.cA};--mgB:${a.cB};--mgR:${a.cR};--mpA:${a.pA};--mpB:${a.pB};--mpR:${a.pR};--mkA:${a.kA};--mkB:${a.kB}`};
// one manggar: pole (ribbon wrap) + ruff + gold stems + silver stems, each a foil layer through its own mask
const mTree=(cls,pfx)=>`<div class="mgr-tree ${cls}"><i class="mgr-pole"></i><i class="mgr-f mgr-fb" style="--m:var(--${pfx}B)"></i><i class="mgr-f mgr-fa" style="--m:var(--${pfx}A)"></i><i class="mgr-f mgr-fa" style="--m:var(--${pfx}R)"></i></div>`;
FAMILY({key:'manggar',name:'Bunga Manggar',meaning:'Palm-blossom procession',
  blurb:'A coloured card foil-stamped with a bunga manggar on its ribboned pole, the gold and silver stems weeping like a coconut blossom; it is carried on out of the frame to open the card.',
  fonts:{d:"'Jost', sans-serif",s:"'Bodoni Moda', serif",b:"'Bodoni Moda', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-manggar" style="${mVars(th)}"><i class="mgr-stock"></i><i class="mgr-frame"></i>
      ${mTree('l','mp')}${mTree('r','mp')}
      <div class="mgr-pbody reveal">
        <p class="mgr-k kicker">${ev(o,L)}</p>
        <h1 class="mgr-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <p class="mgr-date">${mDate(o)}</p><p class="mgr-day">${esc(fmtDate(o.date,o.lang))}</p>
        ${o.hijri?`<p class="mgr-ven">${esc(o.hijri)}</p>`:''}${o.venue?`<p class="mgr-ven">${esc(o.venue)}</p>`:''}
        <a class="mgr-tab" data-go="when" href="#">${en?'Event details':'Maklumat majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-manggar" style="${mVars(th)}"><i class="mgr-stock"></i><i class="mgr-frame"></i>
      ${mTree('c','mg')}
      <div class="mgr-txt">
        <p class="mgr-k">${ev(o,L)}</p>
        <p class="mgr-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>
        <p class="mgr-date">${mDate(o)}</p>
        ${o.venue?`<p class="mgr-ven">${esc(o.venue)}</p>`:''}
      </div>
      <div class="mgr-foot">${guest?`<p class="mgr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}
        <${tag} class="mgr-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+mVars(th);const sc=$('.scroller',el);
    $$('.sec h2',el).forEach(h=>{if(!h.querySelector('.mgr-sprig'))h.insertAdjacentHTML('beforebegin','<i class="mgr-sprig" aria-hidden="true"><i class="mgr-f mgr-fb" style="--m:var(--mkB)"></i><i class="mgr-f mgr-fa" style="--m:var(--mkA)"></i></i>')});
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  /* fo: the foil colour the wording is stamped in on the ground (must read on ground); m2: the second metal of the stems */
  themes:[
    {k:'marun',n:'Marun',desc:'Gold and silver foil on maroon stock',c:{ground:'#5a1420',sheet:'#fbf5e6',ink:'#2e1d18',accent:'#6d1a26',gold:'#d6ae58',pagefg:'#f7ead0',fo:'#e6c47a',m2:'#e4e0d6'}},
    {k:'nila',n:'Nila',desc:'Silver and gold foil on navy stock',c:{ground:'#15213d',sheet:'#f7f7f4',ink:'#1d2433',accent:'#22335c',gold:'#cfd3da',pagefg:'#eef0f6',fo:'#dfe3ea',m2:'#d8b665'}},
    {k:'zamrud',n:'Zamrud',desc:'Gold and silver foil on emerald stock',c:{ground:'#0f3b2f',sheet:'#faf6e9',ink:'#1d2a22',accent:'#145040',gold:'#d8b15a',pagefg:'#f2ecd6',fo:'#e5c77f',m2:'#e2e0d6'}},
    {k:'jambu',n:'Jambu',desc:'Rose-gold foil on blush stock',c:{ground:'#efd6cf',sheet:'#fffaf6',ink:'#3e2a2a',accent:'#7e3a42',gold:'#b27a62',pagefg:'#4a2c2e',fo:'#7e3a42',m2:'#9c8f8a'}},
    {k:'krim',n:'Krim',desc:'Gold foil on warm cream stock',c:{ground:'#f0e6d0',sheet:'#fffdf7',ink:'#3a2e1e',accent:'#5e4216',gold:'#b38c3c',pagefg:'#3a2e1e',fo:'#5e4216',m2:'#8f8a80'}},
    {k:'ungu',n:'Ungu',desc:'Silver and gold foil on plum stock',c:{ground:'#3a1b3a',sheet:'#f9f4f5',ink:'#2f2130',accent:'#57284f',gold:'#d2d2d9',pagefg:'#f3e8ef',fo:'#e2dbe3',m2:'#d6b468'}},
    {k:'hitam',n:'Hitam',desc:'Gold and silver foil on black stock',c:{ground:'#141311',sheet:'#f8f2e4',ink:'#221d16',accent:'#2a231a',gold:'#d4ae5a',pagefg:'#efe3c8',fo:'#e2c27c',m2:'#dcd9d2'}},
    {k:'laut',n:'Laut',desc:'Copper and silver foil on deep teal stock',c:{ground:'#11454c',sheet:'#f8f3ea',ink:'#1c2c2e',accent:'#135257',gold:'#d08a58',pagefg:'#f1ebe0',fo:'#eab48a',m2:'#dfe2df'}},
  ]});
