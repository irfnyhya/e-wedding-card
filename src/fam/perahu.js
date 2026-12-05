/* perahu: a three-colour relief print (block print) of the bow of a perahu besar Terengganu, pulled on soft cream paper.
   Red, blue and ochre are printed from separate blocks and overprint where they meet, slightly out of register, with the
   speckle of a hand-inked block and the gouge marks left in. The bangau rises from the bow, a tall board that ends in a
   heron's head; its red face is carved with awan larat (a running stem with spirals and leaves) inside an ochre edge. The
   hull is banded as the boatmen paint it: a blue rail, a red strake with a twisted-rope (pintalan tali) border cut in, an
   ochre line, a white strake with red lozenges, then blue to the waterline. The sea is one blue block cut in waved lines;
   an ochre sun is cut in rings behind the bangau. The okok (a carved ogre's head) is left out: no faces.
   Under the print, as printmakers title a proof in pencil, the guest's name.
   Cover: tap "Buka Jemputan" and the boat sails out of the print to the right. Page: the printed sheet with the wording
   between a rope band and a strip of sea. Skin: paper cards with a printed rope band and a cut-wave foot. */
needFont('Young+Serif');needFont('Alegreya+Sans+SC:wght@500;700');needFont('Alegreya+Sans:ital,wght@0,400;0,500;1,400');
const pF=n=>(+n).toFixed(1);
// the sheer of the hull, stern (off the left edge) rising to the stem
const pSh=[[-24,394],[150,414],[316,362]];
const pAt=(t,dy=0)=>{const u=1-t;return[u*u*pSh[0][0]+2*u*t*pSh[1][0]+t*t*pSh[2][0],u*u*pSh[0][1]+2*u*t*pSh[1][1]+t*t*pSh[2][1]+dy]};
const pTan=t=>{const u=1-t;return Math.atan2(2*u*(pSh[1][1]-pSh[0][1])+2*t*(pSh[2][1]-pSh[1][1]),2*u*(pSh[1][0]-pSh[0][0])+2*t*(pSh[2][0]-pSh[1][0]))*180/Math.PI};
const pBand=(d0,d1)=>`<path d="M${pSh[0][0]} ${pSh[0][1]+d0}Q${pSh[1][0]} ${pSh[1][1]+d0} ${pSh[2][0]} ${pSh[2][1]+d0}L${pSh[2][0]} ${pSh[2][1]+d1}Q${pSh[1][0]} ${pSh[1][1]+d1} ${pSh[0][0]} ${pSh[0][1]+d1}Z"/>`;
const HULL='M-24 392Q150 412 316 360C330 356 338 362 336 372C330 412 312 452 282 482L-24 486Z';
// the bangau: a tall board from the bow, sweeping up into a heron's neck and head with the beak forward
const BANGAU='M250 380C244 300 262 220 286 160C300 124 312 96 322 74C330 56 350 50 362 58L392 66L364 70C354 72 346 80 342 92C334 130 332 180 330 240C328 300 324 350 322 380Z';
// a gouge cut: a tapered stroke drawn as a thin filled shape (paper colour)
const pCut=(d,w=1.8)=>`<path d="${d}" fill="none" style="stroke:var(--paper)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// awan larat on the bangau: a running stem with alternating spirals and leaves, all cut out of the red
function pAwan(u){let s=`<g clip-path="url(#pb${u})"><path d="${BANGAU}" fill="none" style="stroke:var(--paper)" stroke-width="8"/><path d="${BANGAU}" fill="none" style="stroke:var(--p1)" stroke-width="4.6"/></g>`;
  s+=pCut('M290 374C282 336 296 304 290 270C286 238 300 214 302 184C304 152 312 124 322 100',2);
  const sp=[[289,350,-1,1.25],[293,316,1,1.15],[289,282,-1,1.1],[295,248,1,1],[298,214,-1,.9],[304,182,1,.8],[307,152,-1,.7],[316,122,1,.6]];
  sp.forEach(([x,y,d,k])=>{const r=8*k;s+=pCut(`M${x} ${y}C${pF(x+d*r*1.6)} ${pF(y-r*.4)} ${pF(x+d*r*1.9)} ${pF(y+r*1.3)} ${pF(x+d*r*1)} ${pF(y+r*1.4)}C${pF(x+d*r*.4)} ${pF(y+r*1.4)} ${pF(x+d*r*.4)} ${pF(y+r*.7)} ${pF(x+d*r*.9)} ${pF(y+r*.7)}`,1.5*k+.4);
    s+=`<path d="M0 0C${pF(3.4*k)} ${pF(-3.4*k)} ${pF(9*k)} ${pF(-3.4*k)} ${pF(13*k)} 0C${pF(9*k)} ${pF(2.8*k)} ${pF(3.4*k)} ${pF(2.8*k)} 0 0Z" transform="translate(${x} ${pF(y-7*k)}) rotate(${d>0?200:-20})" style="fill:var(--paper)"/>`;
    s+=`<circle cx="${pF(x-d*r*1.1)}" cy="${pF(y+r*.9)}" r="${pF(1.6*k)}" style="fill:var(--paper)"/>`});
  // the head: a carved spiral for the eye, a cut line along the beak, a crest notch
  s+=pCut('M352 62C347 60 344 65 347 68C350 70 353 67 351 65',1.2)+pCut('M362 64L382 66',1.1)+pCut('M322 82C326 72 332 64 340 60',1.1);
  return s}
// carved lobes: awan larat spilling out of the board's aft edge as curled leaves, each with a cut vein
function pLobes(){return [[252,352,1.35],[254,302,1.25],[262,254,1.1],[276,206,.95],[292,166,.8],[306,130,.65]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M2 8C-10 6 -20 -4 -18 -16C-16 -24 -6 -26 -4 -18C-2 -12 -8 -10 -10 -13C-6 -4 0 -2 4 -4Z" style="fill:var(--p1)"/>${pCut('M0 2C-8 0 -14 -6 -14 -14',1)}</g>`).join('')}
// pintalan tali: a twisted rope cut along a strake
function pRope(dy){let s='';for(let t=0;t<=1.001;t+=.019){const[x,y]=pAt(t,dy),a=pTan(t);s+=`<path d="M-3 3C-1 -1 1 -1 3 -3" transform="translate(${pF(x)} ${pF(y)}) rotate(${pF(a)})" fill="none" style="stroke:var(--paper)" stroke-width="1.5" stroke-linecap="round"/>`}return s}
function pLoz(dy){let s='';for(let t=.01;t<=1;t+=.042){const[x,y]=pAt(t,dy);s+=`<path d="M${pF(x)} ${pF(y-5)}l3.6 5-3.6 5-3.6-5z"/>`}return s}
// the sea: one blue block with rows of waved cuts of uneven length
function pSea(y0,y1,w,seed){const R=rng(seed);let s=`<path d="M-10 ${y0}${Array.from({length:Math.ceil((w+20)/24)+1},(_,i)=>`Q${-10+i*24+12} ${y0-5-R()*3} ${-10+i*24+24} ${y0}`).join('')}V${y1}H-10Z" style="fill:var(--p2)"/>`;
  for(let y=y0+9,r=0;y<y1;y+=10+r%3,r++){let x=-10+R()*30;while(x<w+10){const L=40+R()*90,amp=2.2+R()*1.4;let d=`M${pF(x)} ${pF(y)}`;for(let k=0;k<L;k+=12)d+=`q3 ${pF(-amp)} 6 0t6 0`;s+=pCut(d,1.1+R()*.7);x+=L+10+R()*26}}
  return s}
// the ink: a hand-inked block (speckle where the ink did not take) and a slightly rough edge
const pInk=u=>`<filter id="pk${u}" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${u%9+1}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="7" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -11 9.2" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>`;
function pPrint(u,w=360,h=580){
  const sun=`<g style="fill:var(--p3)"><circle cx="298" cy="128" r="54"/></g>`+[44,34,24,14].map((r,i)=>`<circle cx="298" cy="128" r="${r}" fill="none" style="stroke:var(--paper)" stroke-width="${1.6-i*.15}" stroke-dasharray="${[70,9,40,6][i]} ${[7,5,9,4][i]}" stroke-linecap="round" transform="rotate(${i*47} 298 128)"/>`).join('');
  const mb='style="mix-blend-mode:multiply"';
  const boat=`<g ${mb}><g transform="translate(1.3 -.9)"><path d="${BANGAU}" fill="none" style="stroke:var(--p3)" stroke-width="9" stroke-linejoin="round"/><g clip-path="url(#ph${u})" style="fill:var(--p3)">${pBand(24,30)}</g></g></g>
    <g ${mb}><path d="${BANGAU}" style="fill:var(--p1)"/>${pLobes()}${pAwan(u)}</g>
    <g clip-path="url(#ph${u})"><g ${mb}><g style="fill:var(--p1)">${pBand(8,24)}${pLoz(41)}</g>${pRope(16)}</g>
      <g ${mb}><g style="fill:var(--p2)">${pBand(-4,6)}${pBand(52,140)}<path d="M316 360C330 356 338 362 336 372C330 412 312 452 282 482L272 482C300 452 318 412 322 374Z"/></g>${pCut('M-24 418Q150 438 316 386',.9)}${pCut('M-24 432Q150 452 316 400',.7)}</g></g>`;
  return `<defs>${pInk(u)}<clipPath id="ph${u}"><path d="${HULL}"/></clipPath><clipPath id="pb${u}"><path d="${BANGAU}"/></clipPath></defs>
    <g filter="url(#pk${u})" ${mb}>${sun}</g>
    <g class="prh-boat"><g filter="url(#pk${u})" transform="translate(-38 4)">${boat}</g></g>
    <g filter="url(#pk${u})">${pSea(486,h+10,w,5)}</g>
`}
// small printed tiles for the page and the skin
const pRopeTile=K.uri(`<svg ${NS} viewBox="0 0 12 12"><path d="M-1 12C1 7 4 3 7 0H12C9 3 6 7 4 12Z" fill="#000"/><path d="M11 12C13 7 16 3 19 0H24C21 3 18 7 16 12Z" fill="#000"/></svg>`);
const pWaveTile=K.uri(`<svg ${NS} viewBox="0 0 48 20"><rect width="48" height="20" fill="#fff"/><path d="M0 2Q12 -2 24 2T48 2V0H0Z" fill="#000"/><path d="M3 8q3-2.4 6 0t6 0t6 0M27 8q3-2.4 6 0t6 0M13 15q3-2.4 6 0t6 0t6 0t6 0" stroke="#000" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>`);
const pLozTile=K.uri(`<svg ${NS} viewBox="0 0 14 10"><path d="M7 .5l4 4.5-4 4.5-4-4.5z" fill="#000"/></svg>`);
const pVars=c=>`--p1:${c.p1};--p2:${c.p2};--p3:${c.p3};--paper:${c.paper||c.sheet};--key:${c.key||c.p2};--pencil:${c.pencil||'#4a4640'};--prope:${pRopeTile};--pwave:${pWaveTile};--ploz:${pLozTile}`;
let pN=0;
FAMILY({key:'perahu',name:'Perahu',meaning:'Block-printed boat',
  blurb:'A three-colour block print of the bow of a Terengganu perahu: the bangau carved with awan larat, the hull banded red, ochre and blue with a twisted-rope border, a sea of cut waves. The boat sails out of the print.',
  fonts:{d:"'Alegreya Sans SC', sans-serif",s:"'Young Serif', serif",b:"'Alegreya Sans', sans-serif"},ms:1400,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',u=++pN;
    return `<section class="page pg-perahu" style="${pVars(th.c)}"><i class="prh-paper"></i>
      <div class="prh-pblock reveal"><i class="prh-band"></i></div>
      <div class="prh-pt"><p class="prh-k kicker reveal">${ev(o,L)}</p>
        <h1 class="prh-names reveal d1">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <i class="prh-loz reveal d2"></i>
        <p class="prh-date reveal d2">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="prh-hj reveal d2">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="prh-ven reveal d3">${esc(o.venue)}</p>`:''}
        <a class="prh-pill reveal d3" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div>
      <i class="prh-psea"></i></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',u=++pN;
    return `<div class="cover cv-perahu" style="${pVars(th.c)}"><i class="prh-paper"></i>
      <div class="prh-block"><svg class="prh-svg" viewBox="0 0 360 580" preserveAspectRatio="xMidYMax meet" ${NS} aria-hidden="true">${pPrint(u)}</svg></div>
      <div class="prh-head"><p class="prh-k">${ev(o,L)}</p><p class="prh-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>
        <p class="prh-d">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div>
      <div class="prh-foot">${guest?`<p class="prh-title"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="prh-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+pVars(th.c);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // p1 red block, p2 blue block (also the key line and the sea), p3 ochre block; paper is the printing paper
  themes:[
    {k:'merah',n:'Merah Hijau Laut',desc:'Red, sea-green and ochre inks on cream',c:{ground:'#efe6d3',sheet:'#fbf6ea',paper:'#f6efe0',ink:'#2a211c',accent:'#9c2a1f',gold:'#d19a2c',pagefg:'#2a211c',p1:'#b8322a',p2:'#1d5f5c',p3:'#e0a93a'}},
    {k:'biru',n:'Biru Kuning',desc:'Prussian blue and yellow inks on white',c:{ground:'#e3e8ec',sheet:'#fbfaf5',paper:'#f7f5ee',ink:'#1b2433',accent:'#1f4a8f',gold:'#d9a92a',pagefg:'#1b2433',p1:'#2050a0',p2:'#16304f',p3:'#e9b730'}},
    {k:'hijau',n:'Hijau Merah',desc:'Green and vermilion inks on straw paper',c:{ground:'#ebe3c8',sheet:'#fbf6e6',paper:'#f4ecd6',ink:'#1f2a20',accent:'#1c5f35',gold:'#d6a63a',pagefg:'#1f2a20',p1:'#c33e2c',p2:'#1d5a36',p3:'#e2b347'}},
    {k:'putih',n:'Putih Nila',desc:'Indigo and red on white paper, laid on navy',c:{ground:'#16264a',sheet:'#f8f4ea',paper:'#f5f0e4',ink:'#1b2233',accent:'#1f3a6e',gold:'#d8b25a',pagefg:'#f1ece0',p1:'#c03a30',p2:'#1d356a',p3:'#d9a845'}},
    {k:'jambu',n:'Jambu',desc:'Rose, teal and saffron inks on blush paper',c:{ground:'#f3e1df',sheet:'#fdf7f3',paper:'#faf0ea',ink:'#3a2830',accent:'#9e3a5e',gold:'#d5a63e',pagefg:'#3a2830',p1:'#cc5078',p2:'#265f6a',p3:'#eebf52'}},
    {k:'jingga',n:'Jingga',desc:'Orange and deep blue inks on warm paper',c:{ground:'#f1dfc4',sheet:'#fdf6ea',paper:'#f8eddb',ink:'#2c2118',accent:'#a3480f',gold:'#d99a2a',pagefg:'#2c2118',p1:'#d8621e',p2:'#1d4a66',p3:'#efc046'}},
    {k:'hitam',n:'Hitam',desc:'Red, black and gold inks, the sheet laid on black',c:{ground:'#151515',sheet:'#f5efe2',paper:'#f2ebdc',ink:'#1e1a16',accent:'#a3241f',gold:'#d6b04a',pagefg:'#f0e9da',p1:'#bf2f28',p2:'#1d1b19',p3:'#d9aa3e'}},
    {k:'firus',n:'Firus',desc:'Turquoise and red inks on pale aqua paper',c:{ground:'#d6ece8',sheet:'#fafbf5',paper:'#f3f6ee',ink:'#1b2b2b',accent:'#0b625d',gold:'#d6a83a',pagefg:'#1b2b2b',p1:'#c8392f',p2:'#0f7a74',p3:'#ecc24e'}},
  ]});
