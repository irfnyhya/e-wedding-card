/* kantan: a gouache study of bunga kantan (torch ginger) on heavy cotton paper, laid out like a botanical plate:
   the waxy flower head at the top, painted bract by bract with pale edges, two long leaves rising from the bottom
   corners, a hand-painted border band and a pencil rule, and the painter's pencil notes beside the flower.
   Cover: tap "Buka Jemputan"; the two leaves slide apart and the flower head lifts away.
   Page: the same sheet, the flower smaller above the names and a painted swatch leading to the details.
   Skin: cotton-paper cards with a painted band round the edge, headings in italic with a pencil underline. */
needFont('Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300;1,9..144,400');
const nF=v=>(+v).toFixed(1);
// one bract: base B, direction a (radians), length L, half-width w; returns body, highlight and rib paths
function nBract(bx,by,tx,ty,w){const dx=tx-bx,dy=ty-by,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,nx=-uy,ny=ux,P=(t,s)=>`${nF(bx+ux*L*t+nx*w*s)} ${nF(by+uy*L*t+ny*w*s)}`;
  const body=`M${P(0,0)}C${P(.22,1.05)} ${P(.78,1)} ${P(1,0)}C${P(.78,-1)} ${P(.22,-1.05)} ${P(0,0)}Z`;
  const hi=`M${P(.3,.05)}C${P(.45,.6)} ${P(.82,.55)} ${P(.96,0)}C${P(.8,-.25)} ${P(.5,-.2)} ${P(.3,.05)}Z`;
  const rib=`M${P(.12,0)}Q${P(.55,.12)} ${P(.9,0)}`;return {body,hi,rib}}
// the flower head: a skirt of long waxy bracts, then a dome of short bracts rising to a tight cone, painted back to front
function nBloom(){const r=rng(17),back=[],front=[];
  // [count, base radius, length, half-width, perspective, base y, lift of the tip, class]
  const rings=[[15,10,112,15,.34,12,6,'o'],[13,8,86,13,.4,2,-4,'o'],[12,20,30,10,.5,-8,-14,'m'],[11,17,26,9,.55,-18,-15,'m'],[10,14,22,8,.6,-28,-15,'i'],[9,11,19,7,.65,-37,-14,'i'],[7,8,15,6,.7,-45,-13,'c'],[5,4,12,5,.8,-52,-12,'c']];
  rings.forEach(([n,r0,len,w,ry,y0,lift,cls],k)=>{for(let i=0;i<n;i++){const a=(i+(k%2)*.5)/n*Math.PI*2+(r()-.5)*.2,ca=Math.cos(a),sa=Math.sin(a),l=len*(.85+r()*.3);
    const bx=ca*r0,by=y0+sa*r0*ry,tx=bx+ca*l,ty=by+sa*l*ry+lift*(k<2?1:(.6+.4*Math.abs(ca)))+(k<2?Math.abs(ca)*l*.12:0);
    const b=nBract(bx,by,tx,ty,w*(.85+r()*.3)),tone=Math.round(r()*26)-8;(sa<0?back:front).push({z:k,s:sa,cls,b,tone})}});
  back.sort((p,q)=>p.z-q.z||p.s-q.s);front.sort((p,q)=>q.z-p.z||p.s-q.s);
  const fill=t=>t>=0?`color-mix(in srgb,var(--bl,var(--accent)) ${100-t}%,#fff)`:`color-mix(in srgb,var(--bl,var(--accent)) ${100+t*2}%,#2a0008)`;
  const draw=list=>list.map(({cls,b,tone})=>`<g class="ktn-br ${cls}"><path d="${b.body}" class="bd" style="fill:${fill(tone)}"/><path d="${b.hi}" class="hl"/><path d="${b.rib}" class="rb"/><path d="${b.body}" class="eg"/></g>`).join('');
  return `<ellipse cx="0" cy="30" rx="112" ry="16" class="ktn-shd"/>${draw(back)}<ellipse cx="0" cy="-58" rx="5" ry="8" class="ktn-tip"/>${draw(front)}`}
// a long leaf, base at (0,0), tip straight up at (0,-L): a dark half and a light half, a midrib and fine side veins
function nLeaf(L,W,bend=0){const bx=y=>-bend*Math.pow(-y/L,2)*L;   // the spine curves sideways toward the tip
  const pt=(x,y)=>`${nF(x+bx(y))} ${nF(y)}`;
  const half=s=>`M${pt(0,0)}C${pt(s*W*1.05,-L*.18)} ${pt(s*W*.95,-L*.7)} ${pt(0,-L)}C${pt(s*W*.12,-L*.7)} ${pt(s*W*.08,-L*.2)} ${pt(0,0)}Z`;
  let v='';for(let t=.08;t<.92;t+=.045){const y=-L*t,wl=W*Math.sin(Math.PI*Math.min(1,t*1.15))*.92;[-1,1].forEach(s=>v+=`M${pt(0,y)}Q${pt(s*wl*.5,y-L*.03)} ${pt(s*wl*.95,y-L*.075)}`)}
  return `<path d="${half(-1)}" class="lf1"/><path d="${half(1)}" class="lf2"/><path d="${v}" class="lv"/><path d="M${pt(0,4)}Q${pt(W*.06,-L*.5)} ${pt(0,-L+6)}" class="lm"/>
    <path d="${half(-1)}${half(1)}" class="le"/>`}
let nC=null;const nArt=()=>nC||(nC={bloom:`<svg class="ktn-bloom" viewBox="-130 -75 260 125" aria-hidden="true">${nBloom()}</svg>`,
  leaf:`<svg class="ktn-leafsvg" viewBox="-50 -420 100 430" aria-hidden="true">${nLeaf(410,40,.16)}</svg>`});
// the painted band: a dry-brush stroke, horizontal and vertical strips used as masks
const N_BAND_H=K.uri(`<svg ${NS} viewBox="0 0 240 14" preserveAspectRatio="none"><path d="M0 7${Array.from({length:24},(_,i)=>`Q${i*10+5} ${nF(7+((i*7)%5-2)*.9)} ${i*10+10} ${nF(7+((i*3)%4-1.5)*.6)}`).join('')}" stroke="#fff" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M0 4.5H240" stroke="#fff" stroke-width="1.2" stroke-dasharray="14 6 30 4" opacity=".7"/></svg>`);
const N_BAND_V=K.uri(`<svg ${NS} viewBox="0 0 14 240" preserveAspectRatio="none"><path d="M7 0${Array.from({length:24},(_,i)=>`Q${nF(7+((i*5)%4-1.5)*.8)} ${i*10+5} ${nF(7+((i*7)%5-2)*.6)} ${i*10+10}`).join('')}" stroke="#fff" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M9.5 0V240" stroke="#fff" stroke-width="1.2" stroke-dasharray="22 5 12 7" opacity=".7"/></svg>`);
const N_BRACT=K.uri(`<svg ${NS} viewBox="-30 -12 60 24"><path d="${nBract(-26,0,26,0,10).body}"/></svg>`);
const nVars=c=>`--lf:${c.lf};--lf2:${c.lf2};--a2:${c.a2};--bd:${c.bd};--nm:${c.nm};--bl:${c.bl||c.accent};--nbh:${N_BAND_H};--nbv:${N_BAND_V};--nbr:${N_BRACT}`;
const nNotes=(o,cls)=>{const en=o.lang==='en';return `<p class="ktn-note n1 ${cls}">Etlingera elatior</p><p class="ktn-note n2 ${cls}">${en?'torch ginger, in bloom':'bunga kantan, mekar'}</p>`};
FAMILY({key:'kantan',name:'Bunga Kantan',meaning:'Torch ginger study',
  blurb:'A gouache study of torch ginger on heavy cotton paper: the waxy flower head painted bract by bract, two long leaves, a painted border and pencil notes. The leaves slide apart to open.',
  fonts:{d:"'Fraunces', serif",s:"'Fraunces', serif",b:"'Fraunces', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',A=nArt(),c=th.c;
    return `<section class="page pg-kantan${c.dk?' ktn-dk':''}" style="${nVars(c)}"><i class="ktn-paper"></i><i class="ktn-band"></i><i class="ktn-pencil"></i>
      <div class="ktn-pleaf l">${A.leaf}</div><div class="ktn-pleaf r">${A.leaf}</div>
      <div class="ktn-pbloom reveal">${A.bloom}</div><i class="ktn-grain"></i>
      <div class="ktn-ptxt reveal d1">
        <p class="ktn-k kicker">${ev(o,L)}</p>
        <h1 class="ktn-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <i class="ktn-rule"></i>
        <p class="ktn-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="ktn-ven">${esc(o.hijri)}</p>`:''}${o.venue?`<p class="ktn-ven">${esc(o.venue)}</p>`:''}
        <a class="ktn-swatch" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',A=nArt(),c=th.c;
    return `<div class="cover cv-kantan${c.dk?' ktn-dk':''}" style="${nVars(c)}"><i class="ktn-paper"></i><i class="ktn-band"></i><i class="ktn-pencil"></i>
      <div class="ktn-cbloom">${A.bloom}${nNotes(o,'')}</div>
      <div class="ktn-leaf l">${A.leaf}</div><div class="ktn-leaf r">${A.leaf}</div><i class="ktn-grain"></i>
      <div class="ktn-txt">
        <p class="ktn-k">${ev(o,L)}</p>
        <p class="ktn-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>
        <i class="ktn-rule"></i>
        <p class="ktn-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p>
        ${o.venue?`<p class="ktn-ven">${esc(o.venue)}</p>`:''}
      </div>
      <div class="ktn-foot">${guest?`<p class="ktn-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="ktn-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);const c=th.c;el.style.cssText+=';'+nVars(c);if(c.dk)el.classList.add('ktn-dk');const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'jambu',n:'Jambu',desc:'Pink torch ginger on cream cotton paper',c:{ground:'#e6d8c4',sheet:'#f8f1e4',ink:'#3b3430',accent:'#d9557a',a2:'#f5aabb',lf:'#3d6744',lf2:'#7fa271',bd:'#c9a46a',nm:'#9c2d4d',gold:'#c9a46a',pagefg:'#3b3430'}},
    {k:'merah',n:'Merah',desc:'Red torch ginger on ivory',c:{ground:'#ebe1d0',sheet:'#fcf7ee',ink:'#33292a',accent:'#c8283a',a2:'#ef8088',lf:'#2f5a3d',lf2:'#6f9a64',bd:'#2f5a3d',nm:'#951d2b',gold:'#b99559',pagefg:'#33292a'}},
    {k:'sage',n:'Sage',desc:'Coral torch ginger on sage paper',c:{ground:'#c6d0bb',sheet:'#e4e9da',ink:'#2b3326',accent:'#de6650',a2:'#f6ab93',lf:'#355a3e',lf2:'#7d9e6e',bd:'#de6650',nm:'#9c3a28',gold:'#b49a62',pagefg:'#2b3326'}},
    {k:'malam',n:'Malam',desc:'Magenta torch ginger on night-green paper',c:{dk:1,ground:'#121e18',sheet:'#1d2e26',ink:'#ebe5d6',accent:'#d63f86',a2:'#f290c0',lf:'#4f8a5c',lf2:'#95c488',bd:'#c4a45c',nm:'#f6bdd8',gold:'#c4a45c',pagefg:'#ebe5d6'}},
    {k:'putih',n:'Putih',desc:'Blush torch ginger on white',c:{ground:'#ede7df',sheet:'#fdfcf9',ink:'#3e3a38',accent:'#a8475f',bl:'#e48ea2',a2:'#f9d0da',lf:'#5f8660',lf2:'#a6c39b',bd:'#e48ea2',nm:'#a8475f',gold:'#c2a477',pagefg:'#3e3a38'}},
    {k:'pasir',n:'Pasir',desc:'Crimson torch ginger on sand',c:{ground:'#d6c3a2',sheet:'#ebdec5',ink:'#3a2c20',accent:'#8e1a2e',bl:'#b3203a',a2:'#e0707e',lf:'#445f37',lf2:'#869d63',bd:'#8a5a33',nm:'#8a182c',gold:'#a8814f',pagefg:'#3a2c20'}},
    {k:'nila',n:'Nila',desc:'Pink torch ginger on navy paper',c:{dk:1,ground:'#111a30',sheet:'#1c2742',ink:'#ebe7de',accent:'#e46b93',a2:'#f7abc4',lf:'#4b8770',lf2:'#8cc0a4',bd:'#c9a96a',nm:'#f7bcd0',gold:'#c9a96a',pagefg:'#ebe7de'}},
    {k:'arang',n:'Arang',desc:'Rose torch ginger on charcoal paper',c:{dk:1,ground:'#1b1a19',sheet:'#2b2a29',ink:'#eee8de',accent:'#d9718a',a2:'#f3b2c1',lf:'#66896a',lf2:'#a3bf99',bd:'#b99b6a',nm:'#f3bccb',gold:'#b99b6a',pagefg:'#eee8de'}},
  ]});
