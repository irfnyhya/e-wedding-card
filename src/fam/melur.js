/* melur: a bridal curtain of rantai melur. Strings of jasmine buds, each bud with its green calyx and an open flower
   every few buds, hang from one gold thread over a pale silk card; they are drawn back to both sides and tied with gold,
   with a short scalloped fringe across the top, the way a pelamin is dressed for the bersanding.
   Cover: tap "Buka Jemputan" and the strands part to the left and right like a beaded curtain, and the card comes forward.
   Page: the silk card with the curtain still tied back at its sides.
   Skin: silk cards with a strand of jasmine laid across the top edge and script headings. */
needFont('Mrs+Saint+Delafield');
const mF=v=>(+v).toFixed(1);
// a point on a cubic bezier, and its tangent angle
const mCub=(p,t)=>{const u=1-t,a=u*u*u,b=3*u*u*t,c=3*u*t*t,d=t*t*t;
  const x=a*p[0][0]+b*p[1][0]+c*p[2][0]+d*p[3][0],y=a*p[0][1]+b*p[1][1]+c*p[2][1]+d*p[3][1];
  const dx=3*u*u*(p[1][0]-p[0][0])+6*u*t*(p[2][0]-p[1][0])+3*t*t*(p[3][0]-p[2][0]),dy=3*u*u*(p[1][1]-p[0][1])+6*u*t*(p[2][1]-p[1][1])+3*t*t*(p[3][1]-p[2][1]);
  return [x,y,Math.atan2(dy,dx)]};
// sample a chain of cubic segments at an even step: thread path + one item (bud or flower) per step
function mStrand(segs,step,seed,flowerEvery){const r=rng(seed);let d='',items='',acc=0,k=Math.floor(r()*4);
  segs.forEach((p,si)=>{d+=(si?'':`M${mF(p[0][0])} ${mF(p[0][1])}`)+`C${mF(p[1][0])} ${mF(p[1][1])} ${mF(p[2][0])} ${mF(p[2][1])} ${mF(p[3][0])} ${mF(p[3][1])}`;
    let prev=mCub(p,0);for(let i=1;i<=160;i++){const q=mCub(p,i/160);acc+=Math.hypot(q[0]-prev[0],q[1]-prev[1]);prev=q;
      if(acc>=step){acc=0;k++;const deg=q[2]*180/Math.PI-90,side=k%2?1:-1,off=side*1.6;
        const x=q[0]+Math.cos(q[2]+Math.PI/2)*off,y=q[1]+Math.sin(q[2]+Math.PI/2)*off;
        if(flowerEvery&&k%flowerEvery===0)items+=`<use href="#mlrF" transform="translate(${mF(x)} ${mF(y)}) rotate(${mF(r()*70)}) scale(${mF(.9+r()*.25)})"/>`;
        else items+=`<use href="#mlrB" transform="translate(${mF(x)} ${mF(y)}) rotate(${mF(deg+180+side*(48+r()*16))}) scale(${mF(.95+r()*.18)})"/>`}}});
  return `<path class="mlr-th" d="${d}"/>${items}`}
// the curtain for one side (L), mirrored for the right in CSS; plus the scalloped fringe across the top
function mSide(n,tie,seed){let s='';
  for(let i=0;i<n;i++){const tx=2+i*27,bx=tie[0]+i*2.2,by=tie[1]+i*2.5,ex=2+i*9;
    s+=mStrand([[[tx,-6],[tx,110],[bx+(tx-bx)*.3,tie[1]-150],[bx,by]],[[bx,by],[bx+2,by+90],[ex,660],[ex-2,800]]],6.2,seed+i*7,9)}
  return s}
function mFringe(seed){let s='';const r=rng(seed);
  for(let i=0;i<9;i++){const x=136+i*14.75,u=(i-4)/4,len=54+44*(1-u*u)+r()*6;
    s+=mStrand([[[x,-6],[x+.6,len*.3],[x-.6,len*.7],[x+(r()-.5)*2,len]]],6.2,seed+i*3,0)+`<use href="#mlrF" transform="translate(${mF(x)} ${mF(len+5)}) rotate(${mF(r()*70)}) scale(1.15)"/>`}
  return s}
// bud: a closed jasmine bud, cream to white with a green calyx; flower: five waxy petals
const mDefs=u=>`<defs><linearGradient id="mlrGd${u}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#f6e6b2"/><stop offset=".45" stop-color="#c9a24e"/><stop offset="1" stop-color="#8a6626"/></linearGradient>
  <radialGradient id="mlrBg${u}" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#fbf8ef"/><stop offset="1" stop-color="#d9d2bd"/></radialGradient>
  <radialGradient id="mlrPg${u}" cx=".5" cy=".85" r=".9"><stop offset="0" stop-color="#ece5cf"/><stop offset=".45" stop-color="#fffefa"/><stop offset="1" stop-color="#f4efe2"/></radialGradient>
  <g id="mlrB"><path d="M0-9.5C3.6-7.6 4 .6 .3 4.6C-3.7 1-3.5-7.2 0-9.5Z" fill="url(#mlrBg${u})" stroke="#bdb39b" stroke-width=".35"/>
    <path d="M-.9-7.8C-2-4.6-1.8-1-.5 2.2" fill="none" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity=".9"/>
    <path class="mlr-cal" d="M-1.8 3.4L0 6.6 1.8 3.4C.9 4.4-.9 4.4-1.8 3.4Z"/></g>
  <g id="mlrF">${[0,72,144,216,288].map(a=>`<path d="M0 0C-2.6-2.4-2.4-7.4 0-8.6C2.4-7.4 2.6-2.4 0 0Z" transform="rotate(${a})" fill="url(#mlrPg${u})" stroke="#c4bba4" stroke-width=".3"/>`).join('')}
    <circle r="1.25" class="mlr-eye"/></g></defs>`;
let mCache=null;
const mArt=()=>mCache||(mCache={side:mSide(6,[24,430],11),fringe:mFringe(5)});
let mN=0;
// the curtain: a left half and its mirror, a gold thread across the top, gold ties at the gathers
const mCurtain=(cls)=>{const u=++mN,a=mArt();
  const tie=(x,y)=>`<g class="mlr-tie" transform="translate(${x} ${y})"><path d="M-21-8Q0-12 21-8M-22-3Q0-7 22-3M-22 2Q0-2 22 2M-21 7Q0 3 21 7" fill="none" stroke="#6d5221" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" transform="translate(0 .8)"/><path d="M-21-8Q0-12 21-8M-22-3Q0-7 22-3M-22 2Q0-2 22 2M-21 7Q0 3 21 7" fill="none" stroke="url(#mlrGd${u})" stroke-width="2.4" stroke-linecap="round"/><path d="M19 7C22 14 21 22 23 28" fill="none" stroke="url(#mlrGd${u})" stroke-width="1.4"/><path d="M19.5 28.5h7l-1 5h-5z" fill="url(#mlrGd${u})"/><path d="M20.5 33.5l-1.5 17M22 33.5l-.6 18M23.5 33.5v18M25 33.5l.8 17.5M26.2 33.5l1.8 16" stroke="url(#mlrGd${u})" stroke-width=".8" fill="none"/></g>`;
  return `<div class="mlr-curtain ${cls}" aria-hidden="true">
    <svg class="mlr-h l" viewBox="0 0 390 760" preserveAspectRatio="xMinYMin slice">${mDefs(u)}<g class="mlr-sh">${a.side}</g>${tie(36,434)}</svg>
    <svg class="mlr-h r" viewBox="0 0 390 760" preserveAspectRatio="xMinYMin slice"><g class="mlr-sh">${a.side}</g>${tie(36,434)}</svg>
    <svg class="mlr-fr" viewBox="0 0 390 140" preserveAspectRatio="xMidYMin meet"><g class="mlr-sh">${a.fringe}</g><path class="mlr-gt" d="M-4 -3Q195 9 394 -3"/></svg></div>`};
const mGarland=()=>{const r=rng(3);let s='';for(let x=6;x<400;x+=8.4){const k=Math.round(x/8.4);
  s+=k%6===0?`<g transform="translate(${mF(x)} 11) rotate(${mF(r()*70)}) scale(.95)">${[0,72,144,216,288].map(a=>`<path d="M0 0C-2.6-2.4-2.4-7.4 0-8.6C2.4-7.4 2.6-2.4 0 0Z" transform="rotate(${a})" fill="#fffdf6" stroke="#b9b09a" stroke-width=".35"/>`).join('')}<circle r="1.2" fill="#c9b35a"/></g>`
    :`<g transform="translate(${mF(x)} ${k%2?10:12}) rotate(${k%2?100:80})"><path d="M0-7.6C2.9-5.6 3.1 1 .2 4.4C-2.9 1.2-2.8-5.4 0-7.6Z" fill="#fffdf6" stroke="#b9b09a" stroke-width=".35"/><path d="M-1.9 3.2L0 7.4 1.9 3.2Z" fill="#6f8f55"/></g>`}
  return K.uri(`<svg ${NS} viewBox="0 0 400 22"><path d="M0 11H400" stroke="#b59a5c" stroke-width=".6"/>${s}</svg>`)};
let mG=null;
FAMILY({key:'melur',name:'Melur',meaning:'Jasmine strands',
  blurb:'Strings of jasmine buds hang like a bridal curtain over a pale silk card, tied back with gold thread. The strands part to both sides to open it.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Mrs Saint Delafield', cursive",b:"'Cormorant Garamond', serif"},ms:1400,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-melur" style="--leaf:${th.c.leaf}">${mCurtain('pg')}
      <div class="mlr-card reveal">
        ${o.bismillah?'<p class="mlr-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <p class="mlr-k kicker">${ev(o,L)}</p>
        <h1 class="mlr-names">${esc(n1)}<i>&amp;</i>${esc(n2)}</h1>
        <p class="mlr-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="mlr-hj">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="mlr-ven">${esc(o.venue)}</p>`:''}
        <a class="mlr-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-melur" style="--leaf:${th.c.leaf}"><i class="mlr-ground"></i>
      <div class="mlr-ccard"><i class="mlr-silk"></i></div>
      <div class="mlr-txt"><p class="mlr-k">${ev(o,L)}</p><p class="mlr-names">${esc(n1)}<i>&amp;</i>${esc(n2)}</p>
        <p class="mlr-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p>${o.venue?`<p class="mlr-ven">${esc(o.venue)}</p>`:''}</div>
      <div class="mlr-foot">${guest?`<p class="mlr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="mlr-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>
      ${mCurtain('cv')}</div>`},
  skin(el,o,th,L){K.cards(el);el.style.setProperty('--mlrg',mG||(mG=mGarland()));const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'gading',n:'Gading',desc:'Ivory silk, leaf-green ink, white jasmine',c:{ground:'#e9e1cd',sheet:'#fffcf3',ink:'#2d3729',accent:'#3d6638',gold:'#b0945a',pagefg:'#2d3729',leaf:'#5d8748'}},
    {k:'malam',n:'Melur Malam',desc:'Night jasmine on deep indigo',c:{ground:'#1b2242',sheet:'#fbf8ef',ink:'#23283a',accent:'#2e3c72',gold:'#c8a95f',pagefg:'#f2ecdc',leaf:'#7aa46e',cover:'#2e3c72'}},
    {k:'jambu',n:'Jambu',desc:'Blush silk with rose ink',c:{ground:'#efd9d2',sheet:'#fff9f6',ink:'#43302f',accent:'#864552',gold:'#bf9a78',pagefg:'#43302f',leaf:'#6f8f55'}},
    {k:'sage',n:'Sage',desc:'Sage silk with moss ink',c:{ground:'#d6ddca',sheet:'#fbfcf5',ink:'#2c362b',accent:'#4a6644',gold:'#a8935f',pagefg:'#2c362b',leaf:'#5b7d49'}},
    {k:'emas',n:'Sampanye',desc:'Champagne silk with gilt',c:{ground:'#e5d7bb',sheet:'#fffaef',ink:'#3a3024',accent:'#7a5c30',gold:'#b8944c',pagefg:'#3a3024',leaf:'#6a8a4c'}},
    {k:'nila',n:'Teal',desc:'Jasmine on deep teal',c:{ground:'#163a3a',sheet:'#fbf9f1',ink:'#1f3232',accent:'#1d5653',gold:'#c9a95e',pagefg:'#eef0e6',leaf:'#7aa36a'}},
    {k:'ungu',n:'Ungu Senja',desc:'Dusk lilac silk with plum ink',c:{ground:'#dcd1e2',sheet:'#fdfaff',ink:'#352c40',accent:'#674b82',gold:'#a99474',pagefg:'#352c40',leaf:'#6a8a58'}},
    {k:'hitam',n:'Hitam Mutiara',desc:'Black and pearl',c:{ground:'#151517',sheet:'#f7f4ee',ink:'#1d1c1f',accent:'#3b3530',gold:'#c4b28a',pagefg:'#ece8df',leaf:'#7d9a6a',cover:'#151517'}},
  ]});
