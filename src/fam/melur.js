/* melur: rantai melur, the strands of jasmine buds that dress a pelamin. Closed buds are threaded at the calyx
   on one cotton thread, so their tips turn outward and down in a spiral and the strand reads as a soft rope; an
   open flower sits in it now and then, and each strand ends in a small gold cap, one open flower and a short
   tassel of buds. Here one swag hangs across the top of a pale silk card from two gold knots, gathered in the
   middle, and two strands drop down each side to different lengths, as on the edge of a pelamin.
   Cover: tap "Buka Jemputan" and the side strands swing apart, the swag lifts, the card stays (1.4 s).
   Page: the same card with shorter strands. Skin: silk cards with a short strand laid under each heading.
   Type: Libre Caslon Display for the names, Libre Caslon Text small caps and italic for everything else. */
needFont('Libre+Caslon+Display');
needFont('Libre+Caslon+Text:ital,wght@0,400;0,700;1,400');
const mF=v=>(+v).toFixed(1);
const mCub=(p,t)=>{const u=1-t,a=u*u*u,b=3*u*u*t,c=3*u*t*t,d=t*t*t;
  const x=a*p[0][0]+b*p[1][0]+c*p[2][0]+d*p[3][0],y=a*p[0][1]+b*p[1][1]+c*p[2][1]+d*p[3][1];
  const dx=3*u*u*(p[1][0]-p[0][0])+6*u*t*(p[2][0]-p[1][0])+3*t*t*(p[3][0]-p[2][0]),dy=3*u*u*(p[1][1]-p[0][1])+6*u*t*(p[2][1]-p[1][1])+3*t*t*(p[3][1]-p[2][1]);
  return [x,y,Math.atan2(dy,dx)]};
// one strand along a chain of cubics. The buds turn round the thread in a spiral (golden angle): a bud on the
// near side is drawn after the thread, one on the far side before it and a shade darker; a bud pointing at the
// viewer is seen end-on. '§' is replaced by the svg's own id suffix.
function mStrand(segs,seed,o={}){const r=rng(seed),step=o.step||3.1,sz=o.sz||1,fe=o.fe||37;let back='',front='',d='',acc=0,k=Math.floor(r()*9),last=null;
  segs.forEach((p,si)=>{d+=(si?'':`M${mF(p[0][0])} ${mF(p[0][1])}`)+`C${mF(p[1][0])} ${mF(p[1][1])} ${mF(p[2][0])} ${mF(p[2][1])} ${mF(p[3][0])} ${mF(p[3][1])}`;
    let prev=mCub(p,0);for(let i=1;i<=200;i++){const q=mCub(p,i/200);acc+=Math.hypot(q[0]-prev[0],q[1]-prev[1]);prev=q;last=q;
      if(acc<step)continue;acc=0;k++;
      const phi=k*2.39996+seed,px=Math.cos(phi),dep=Math.sin(phi),ang=q[2]*180/Math.PI,s=sz*(.9+r()*.2);
      let u;
      if(fe&&k%fe===0)u=`<use href="#mlO§" transform="translate(${mF(q[0]+px*4*sz)} ${mF(q[1])}) rotate(${mF(r()*72)}) scale(${mF(s*(.92+r()*.14))})"/>`;
      else if(Math.abs(px)<.3)u=`<use href="#mlE§" transform="translate(${mF(q[0]+px*3)} ${mF(q[1])}) rotate(${mF(r()*360)}) scale(${mF(s)})"/>`;
      else{const side=px<0?-1:1,dir=ang-side*(54+r()*18),sl=.42+.58*Math.abs(px);
        u=`<use href="#${dep>0?'mlB':'mlD'}§" transform="translate(${mF(q[0]+side*1.2)} ${mF(q[1])}) rotate(${mF(dir+90)}) scale(${mF(s)} ${mF(s*sl)})"/>`}
      if(dep>0||fe&&k%fe===0)front+=u;else back+=u}});
  return {s:back+`<path class="mlr-th" d="${d}"/>`+front,end:last}}
// the end of a strand: gold cap, one open flower, three short threads of buds
function mTassel(x,y,seed,sz=1){const r=rng(seed);let s='';
  [-16,0,16].forEach((a,i)=>{const L=(i===1?30:22)*sz,ex=x+Math.sin(a*Math.PI/180)*L,ey=y+6*sz+Math.cos(a*Math.PI/180)*L;
    s+=`<path class="mlr-th" d="M${mF(x)} ${mF(y+4*sz)}L${mF(ex)} ${mF(ey)}"/>`;
    for(let j=0;j<3;j++){const t=.38+j*.3,bx=x+(ex-x)*t,by=y+4*sz+(ey-y-4*sz)*t;
      s+=`<use href="#mlB§" transform="translate(${mF(bx)} ${mF(by)}) rotate(${mF(180+a+(j%2?24:-24))}) scale(${mF(sz*.8)})"/>`}
    s+=`<use href="#mlB§" transform="translate(${mF(ex)} ${mF(ey)}) rotate(${mF(180+a)}) scale(${mF(sz*.85)})"/>`});
  return s+`<use href="#mlO§" transform="translate(${mF(x)} ${mF(y+5*sz)}) rotate(${mF(r()*72)}) scale(${mF(sz*1.1)})"/><path class="mlr-cap" d="M${mF(x-3.2*sz)} ${mF(y-3*sz)}h${mF(6.4*sz)}l-${mF(1.4*sz)} ${mF(5.5*sz)}h-${mF(3.6*sz)}z"/>`}
// the gold knot a strand hangs from
const mKnot=(x,y)=>`<g class="mlr-knot" transform="translate(${mF(x)} ${mF(y)})"><path d="M-6-2C-9-8-2-10 0-3C2-10 9-8 6-2" fill="none"/><circle r="4.2"/><circle r="1.4" cx="-1.3" cy="-1.4" class="hl"/></g>`;
// a hanging drop from (x,y) of length len, with a slight curve
const mDrop=(x,y,len,bow,seed,sz)=>{const st=mStrand([[[x,y],[x+bow,y+len*.35],[x+bow*.6,y+len*.7],[x+bow*.15,y+len]]],seed,{sz});
  return st.s+mTassel(st.end[0],st.end[1]+2,seed+1,sz)};
// a swag between two points sagging by 'sag'
const mSwag=(a,b,sag,seed,sz)=>mStrand([[[a[0],a[1]],[a[0]+(b[0]-a[0])*.3,a[1]+sag*1.3],[a[0]+(b[0]-a[0])*.7,b[1]+sag*1.3],[b[0],b[1]]]],seed,{sz,fe:29}).s;
const mDefs=u=>`<defs>
  <radialGradient id="mlg1${u}" cx=".35" cy=".25" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#fbf9f1"/><stop offset=".85" stop-color="#e6decb"/><stop offset="1" stop-color="#cfc5ad"/></radialGradient>
  <radialGradient id="mlg2${u}" cx=".35" cy=".25" r=".85"><stop offset="0" stop-color="#efeadc"/><stop offset=".6" stop-color="#ddd5c0"/><stop offset="1" stop-color="#b9ae94"/></radialGradient>
  <radialGradient id="mlg3${u}" cx=".5" cy=".9" r="1"><stop offset="0" stop-color="#e9e3cf"/><stop offset=".35" stop-color="#fffefa"/><stop offset="1" stop-color="#f3eee0"/></radialGradient>
  <linearGradient id="mlgg${u}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#f6e6b2"/><stop offset=".5" stop-color="#c9a24e"/><stop offset="1" stop-color="#7f5d22"/></linearGradient>
  <g id="mlB${u}"><path d="M-1.5-1.3C-4.3-4.4-4-10.2 0-13.6C4-10.2 4.3-4.4 1.5-1.3Z" fill="url(#mlg1${u})" stroke="#cfc6ae" stroke-width=".28"/>
    <path d="M.1-13C-1.4-9.4 1.3-5.8-.4-2.4" fill="none" stroke="#d6cdb6" stroke-width=".45"/>
    <path d="M-1.5-1.2Q0 .9 1.5-1.2L1 .7Q0 1.4-1 .7Z" style="fill:var(--cal,#7f9c63)"/></g>
  <g id="mlD${u}"><path d="M-1.5-1.3C-4.3-4.4-4-10.2 0-13.6C4-10.2 4.3-4.4 1.5-1.3Z" fill="url(#mlg2${u})" stroke="#bfb59c" stroke-width=".28"/></g>
  <g id="mlE${u}"><circle r="3.6" fill="url(#mlg1${u})" stroke="#b8ad93" stroke-width=".3"/><path d="M-2.2-1.6C-.6-3.2 1.8-2.4 1.6-.2C1.4 1.6-.8 2-1.4.6" fill="none" stroke="#c9c0a8" stroke-width=".45"/></g>
  <g id="mlO${u}">${[0,51.4,102.8,154.2,205.6,257,308.4].map((a,i)=>`<path d="M0-1C-3.4-2.6-3.6-8.6 0-9.8C3.6-8.6 3.4-2.6 0-1Z" transform="rotate(${mF(a+(i%2?3:-3))})" fill="url(#mlg3${u})" stroke="#bdb39b" stroke-width=".32"/>`).join('')}
    <circle r="1.4" style="fill:var(--eye,#d9c47a)"/></g></defs>`;
// the composition, cached as markup with '§' for the id suffix
const ML_ART={};
function mArt(kind){if(ML_ART[kind])return ML_ART[kind];const P=kind==='cv';
  const kl=[30,24],kr=[360,24],mid=[195,P?62:56],sz=P?.95:.85;let L='',R='',T='';
  T+=mSwag(kl,mid,26,3,sz*.9)+mSwag(mid,kr,26,7,sz*.9);
  T+=mDrop(mid[0],mid[1]+4,P?44:34,2,13,sz*.85)+`<use href="#mlO§" transform="translate(${mid[0]} ${mid[1]}) scale(1.35)"/>`+[[-9,3],[9,3],[0,-6]].map(([dx,dy],i)=>`<use href="#mlO§" transform="translate(${mid[0]+dx} ${mid[1]+dy}) rotate(${i*20}) scale(1.05)"/>`).join('');
  L+=mDrop(kl[0],kl[1]+4,P?540:330,8,21,sz)+mDrop(kl[0]+18,kl[1]+6,P?420:250,10,27,sz*.92);
  R+=mDrop(kr[0],kr[1]+4,P?488:300,-8,33,sz)+mDrop(kr[0]-18,kr[1]+6,P?372:220,-10,39,sz*.92);
  T+=mKnot(kl[0],kl[1])+mKnot(kr[0],kr[1]);
  return ML_ART[kind]={L,R,T}}
let mN=0;
const mStrands=kind=>{const u=++mN,a=mArt(kind),f=s=>s.replace(/§/g,u);
  return `<svg class="mlr-art ${kind}" viewBox="0 0 390 760" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${mDefs(u)}
    <g class="mlr-g l">${f(a.L)}</g><g class="mlr-g r">${f(a.R)}</g><g class="mlr-g t">${f(a.T)}</g></svg>`};
// a short strand for the section headings (fixed colours so it reads on any sheet)
let mSp=null;
const mSprig=()=>mSp||(mSp=K.uri(`<svg ${NS} viewBox="0 0 140 24"><style>.mlr-th{fill:none;stroke:#b59a5c;stroke-width:.5}</style>${mDefs('s')}${mStrand([[[8,10],[40,13],[100,7],[132,10]]],5,{sz:.82,step:3.4,fe:0}).s.replace(/§/g,'s')}<use href="#mlOs" transform="translate(70 12) scale(.95)"/></svg>`));
const mNames=(o,tag)=>{const [n1,n2]=coverNames(o);return `<${tag} class="mlr-names"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`};
const mVars=c=>`--leaf:${c.leaf};--cal:color-mix(in srgb,${c.leaf} 70%,#f4f1e4);--eye:color-mix(in srgb,${c.leaf} 30%,#e9d27c);--nm:${c.nm||c.accent};--tx:${c.tx||c.ink};--bt:${c.bt||c.accent};--btx:${c.btx||c.sheet};--cg:${c.cg||c.ground}`;

FAMILY({key:'melur',name:'Melur',meaning:'Jasmine strands',
  blurb:'Strands of jasmine buds, threaded at the calyx with an open flower now and then, hang from gold knots over a pale silk card, as on a pelamin. The side strands swing apart to open it.',
  fonts:{d:"'Libre Caslon Text', serif",s:"'Libre Caslon Display', serif",b:"'Libre Caslon Text', serif"},ms:1400,
  page(o,th,L){const en=o.lang==='en';
    return `<section class="page pg-melur" style="${mVars(th.c)}">${mStrands('pg')}
      <div class="mlr-card reveal">
        ${o.bismillah?'<p class="mlr-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <p class="mlr-k kicker">${ev(o,L)}</p>
        ${mNames(o,'h1')}
        <i class="mlr-rule"></i>
        <p class="mlr-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="mlr-hj">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="mlr-ven">${esc(o.venue)}</p>`:''}
        <a class="mlr-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const en=o.lang==='en';
    return `<div class="cover cv-melur" style="${mVars(th.c)}"><i class="mlr-ground"></i><i class="mlr-edge"></i>
      ${mStrands('cv')}
      <div class="mlr-txt"><p class="mlr-k">${ev(o,L)}</p>${mNames(o,'p')}<i class="mlr-rule"></i>
        <p class="mlr-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p>${o.venue?`<p class="mlr-ven">${esc(o.venue)}</p>`:''}</div>
      <div class="mlr-foot">${guest?`<p class="mlr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="mlr-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>
    </div>`},
  skin(el,o,th,L){K.cards(el);el.style.setProperty('--mlrs',mSprig());Object.entries({leaf:th.c.leaf}).forEach(([k,v])=>el.style.setProperty('--'+k,v));const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'gading',n:'Gading',desc:'Ivory silk, leaf-green ink, white jasmine',c:{ground:'#ece5d3',sheet:'#fffcf3',ink:'#2d3729',accent:'#3d6638',gold:'#a8894e',pagefg:'#2d3729',leaf:'#5d8748'}},
    {k:'malam',n:'Melur Malam',desc:'Night jasmine on deep indigo',c:{ground:'#1b2242',sheet:'#fbf8ef',ink:'#23283a',accent:'#2e3c72',gold:'#c8a95f',pagefg:'#f2ecdc',leaf:'#7aa46e',cover:'#2e3c72',nm:'#f5efdf',tx:'#e6dfcc',bt:'#f5efdf',btx:'#1b2242'}},
    {k:'jambu',n:'Jambu',desc:'Blush silk with rose ink',c:{ground:'#f0dcd5',sheet:'#fff9f6',ink:'#43302f',accent:'#864552',gold:'#b08a68',pagefg:'#43302f',leaf:'#6f8f55'}},
    {k:'sage',n:'Sage',desc:'Sage silk with moss ink',c:{ground:'#d9e0ce',sheet:'#fbfcf5',ink:'#2c362b',accent:'#425d3c',gold:'#97834f',pagefg:'#2c362b',leaf:'#5b7d49'}},
    {k:'emas',n:'Sampanye',desc:'Champagne silk with gilt',c:{ground:'#e8dcc2',sheet:'#fffaef',ink:'#3a3024',accent:'#6f522a',gold:'#a8853f',pagefg:'#3a3024',leaf:'#6a8a4c'}},
    {k:'nila',n:'Teal',desc:'Jasmine on deep teal',c:{ground:'#163a3a',sheet:'#fbf9f1',ink:'#1f3232',accent:'#1d5653',gold:'#c9a95e',pagefg:'#eef0e6',leaf:'#7aa36a',nm:'#f3f1e6',tx:'#e0e4d8',bt:'#f3f1e6',btx:'#163a3a'}},
    {k:'ungu',n:'Ungu Senja',desc:'Dusk lilac silk with plum ink',c:{ground:'#e0d6e5',sheet:'#fdfaff',ink:'#352c40',accent:'#5f4479',gold:'#9a8466',pagefg:'#352c40',leaf:'#6a8a58'}},
    {k:'hitam',n:'Hitam Mutiara',desc:'Black and pearl',c:{ground:'#151517',sheet:'#f7f4ee',ink:'#1d1c1f',accent:'#3b3530',gold:'#c4b28a',pagefg:'#ece8df',leaf:'#7d9a6a',cover:'#151517',nm:'#f1ede4',tx:'#dcd6ca',bt:'#f1ede4',btx:'#151517'}},
  ]});
