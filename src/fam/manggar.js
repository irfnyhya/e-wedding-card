/* manggar (round 11c): pale card stock with two bunga manggar standing at its sides, as they flank a bridal path.
   Each is a stationer's drawing of the real thing: a ribbon-wrapped bamboo pole, a paper ruff where the lidi stems are
   pushed into the head, and the stems rising then weeping down like a coconut blossom (mayang), dressed with small
   paper buds that end in a hanging drop. Gold and silver stems alternate, as the paper ones do.
   The poles are the card's side borders and the heads weep over its top corners; a foil ground rule joins their feet.
   The middle is plain paper: the kicker, the names in Alex Brush, a day | date | month row and the venue, all else in
   Cormorant Garamond. Opening: the two manggar are carried away to either side (1.25 s).
   Skin: paper cards with a foil double rule, each heading under a small weeping sprig. */
needFont('Alex+Brush');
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
  // a corner head: a short reach to the card edge, a longer one over the top band, a long weeping fall down the side
  const c=mHead(23,30,112,150,21),cVB='-48 -72 196 232';
  // skin: a small sprig for each heading
  const k=mHead(5,58,58,40,13),kVB='-66 -46 132 96';
  return {cA:mMask(cVB,c.A),cB:mMask(cVB,c.B),cR:mMask(cVB,mRuff(1.6)),kA:mMask(kVB,k.A+mRuff(.8)),kB:mMask(kVB,k.B)}})());
const mMon={ms:['Jan','Feb','Mac','Apr','Mei','Jun','Julai','Ogos','Sep','Okt','Nov','Dis'],en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']};
// one date row: day | the date, large | month and year
const mDate=o=>{const d=new Date(o.date+'T00:00:00');if(isNaN(d))return `<p class="mgr-dl">${esc(fmtDate(o.date,o.lang))}</p>`;
  return `<div class="mgr-date"><span>${DAYS[o.lang][d.getDay()]}</span><b>${d.getDate()}</b><span>${mMon[o.lang][d.getMonth()]} ${d.getFullYear()}</span></div>`};
const mVars=th=>{const a=mArt(),c=th.c;return `--fo:${c.fo};--nm:${c.nm};--m2:${c.m2};--mgA:${a.cA};--mgB:${a.cB};--mgR:${a.cR};--mkA:${a.kA};--mkB:${a.kB}`};
// one manggar: pole (ribbon wrap) + silver stems + gold stems + ruff, each a foil layer through its own mask
const mTree=cls=>`<div class="mgr-tree ${cls}" aria-hidden="true"><i class="mgr-pole"></i><i class="mgr-f mgr-fb" style="--m:var(--mgB)"></i><i class="mgr-f mgr-fa" style="--m:var(--mgA)"></i><i class="mgr-f mgr-fa" style="--m:var(--mgR)"></i></div>`;
const mNames=(o,tag)=>{const [n1,n2]=coverNames(o);return `<${tag} class="mgr-names"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`};
const mSprig='<i class="mgr-sprig" aria-hidden="true"><i class="mgr-f mgr-fb" style="--m:var(--mkB)"></i><i class="mgr-f mgr-fa" style="--m:var(--mkA)"></i></i>';
FAMILY({key:'manggar',name:'Bunga Manggar',meaning:'Palm-blossom procession',
  blurb:'Pale card stock flanked by two foil bunga manggar on their ribboned poles, the gold and silver stems weeping over the corners; they are carried away to either side to open the card.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Alex Brush', cursive",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-manggar" style="${mVars(th)}"><i class="mgr-stock"></i>
      <div class="mgr-hero">${mTree('l')}${mTree('r')}<i class="mgr-base"></i>
        <div class="mgr-pbody reveal">
          <p class="mgr-k kicker">${ev(o,L)}</p>
          ${mNames(o,'h1')}
          ${mDate(o)}
          ${o.venue?`<p class="mgr-ven">${esc(o.venue)}</p>`:''}
        </div></div>
      <div class="mgr-more">${mSprig}
        ${o.hijri?`<p class="mgr-hj">${esc(o.hijri)}</p>`:''}${t?`<p class="mgr-tm"><small>${en?'Time':'Masa'}</small>${esc(t)}</p>`:''}
        <a class="mgr-tab" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const en=o.lang==='en';
    return `<div class="cover cv-manggar" style="${mVars(th)}"><i class="mgr-stock"></i>
      ${mTree('l')}${mTree('r')}<i class="mgr-base"></i>
      <div class="mgr-txt">
        <p class="mgr-k">${ev(o,L)}</p>
        ${mNames(o,'p')}
        ${mDate(o)}
      </div>
      <div class="mgr-foot">${guest?`<p class="mgr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}
        <${tag} class="mgr-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+mVars(th);const sc=$('.scroller',el),pg=$('.pg-manggar',el);
    // the couple photo goes below the first screen, above the Hijri date and the time
    const ph=pg&&$('.couple-ph.front',pg),more=pg&&$('.mgr-more',pg);if(ph&&more)more.insertBefore(ph,more.children[1]||null);
    // and it sits after the front page, so it stays clear when the front page fades while scrolling
    if(more)pg.after(more);
    // the first screen is the visible card above the dock
    const hero=pg&&$('.mgr-hero',pg),dock=$('.dock',el);
    const fit=()=>{if(hero&&sc&&sc.clientHeight>300)hero.style.minHeight=(sc.clientHeight-(dock?dock.offsetHeight:0))+'px'};fit();requestAnimationFrame(fit);
    if(typeof ResizeObserver!=='undefined'&&sc)new ResizeObserver(fit).observe(sc);
    $$('.sec h2',el).forEach(h=>{if(!h.previousElementSibling?.classList.contains('mgr-sprig'))h.insertAdjacentHTML('beforebegin',mSprig)});
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  /* fo: the wording on the ground; nm: the names on the ground; gold / m2: the two metals of the stems */
  themes:[
    {k:'krim',n:'Krim',desc:'Gold and silver foil on warm cream stock',c:{ground:'#f4ecdb',sheet:'#fffdf7',ink:'#3a2e1e',accent:'#6a4a1a',gold:'#b38c3c',pagefg:'#3a2e1e',fo:'#4f3c1e',nm:'#6a4a1a',m2:'#a39c90'}},
    {k:'jambu',n:'Jambu',desc:'Rose-gold foil on blush stock',c:{ground:'#f6e4df',sheet:'#fffaf7',ink:'#3e2a2a',accent:'#7e3a42',gold:'#bf8a72',pagefg:'#4a2c2e',fo:'#5a3236',nm:'#7e3a42',m2:'#ab9f9b'}},
    {k:'nila',n:'Nila',desc:'Silver and gold foil on powder-blue stock',c:{ground:'#e6edf3',sheet:'#fbfcfd',ink:'#1d2433',accent:'#2c3e66',gold:'#a3acba',pagefg:'#1d2433',fo:'#2a3550',nm:'#2c3e66',m2:'#c0a061'}},
    {k:'zamrud',n:'Zamrud',desc:'Gold foil and emerald ink on sage-tint stock',c:{ground:'#e7ede2',sheet:'#fbfcf8',ink:'#1d2a22',accent:'#1f5040',gold:'#b2944e',pagefg:'#1d2a22',fo:'#2a3d31',nm:'#1f5040',m2:'#a2a99c'}},
    {k:'marun',n:'Marun',desc:'Gold and silver foil on maroon stock',c:{ground:'#5a1420',sheet:'#fbf5e6',ink:'#2e1d18',accent:'#6d1a26',gold:'#d6ae58',pagefg:'#f7ead0',fo:'#f3e2c0',nm:'#f0d89a',m2:'#e4e0d6'}},
    {k:'ungu',n:'Ungu',desc:'Silver and gold foil on plum stock',c:{ground:'#3a1b3a',sheet:'#f9f4f5',ink:'#2f2130',accent:'#57284f',gold:'#d2d2d9',pagefg:'#f3e8ef',fo:'#f0e6ee',nm:'#ead7e6',m2:'#d6b468'}},
    {k:'hitam',n:'Hitam',desc:'Gold and silver foil on black stock',c:{ground:'#141311',sheet:'#f8f2e4',ink:'#221d16',accent:'#2a231a',gold:'#d4ae5a',pagefg:'#efe3c8',fo:'#efe3c8',nm:'#e8c987',m2:'#dcd9d2'}},
    {k:'laut',n:'Laut',desc:'Copper and silver foil on deep teal stock',c:{ground:'#11454c',sheet:'#f8f3ea',ink:'#1c2c2e',accent:'#135257',gold:'#d08a58',pagefg:'#f1ebe0',fo:'#f1ebe0',nm:'#f0c39c',m2:'#dfe2df'}},
  ]});
