/* ebru: a sheet of Ottoman marbled paper, floated colour combed into a running wave, with marbled tulips and a carnation
   dropped and pulled with the stylus, as a bookbinder would lay it. On it lies a cut card of heavy cream laid paper with
   torn deckle edges, its bottom corner already lifting off the sheet; a fine tulip rule, script names and the guest's name
   in letterpress. Cover: tap "Buka Jemputan" and the card peels off the marbled sheet from that corner.
   Page: the marbled sheet as an endpaper round a cream bookplate. Skin: cream cards with a marbled fore-edge on the left. */
const ebF=n=>(+n).toFixed(1);
// a marbled tulip: four nested pulled drops in turn, a stem and two leaves (local units, tip up)
const ebDrop=(s)=>`M0 ${ebF(-30*s)}C${ebF(8*s)} ${ebF(-16*s)} ${ebF(16*s)} ${ebF(-2*s)} ${ebF(16*s)} ${ebF(10*s)}C${ebF(16*s)} ${ebF(22*s)} ${ebF(8*s)} ${ebF(28*s)} 0 ${ebF(28*s)}C${ebF(-8*s)} ${ebF(28*s)} ${ebF(-16*s)} ${ebF(22*s)} ${ebF(-16*s)} ${ebF(10*s)}C${ebF(-16*s)} ${ebF(-2*s)} ${ebF(-8*s)} ${ebF(-16*s)} 0 ${ebF(-30*s)}Z`;
const ebTulip=(x,y,k,a,c)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">
  <path d="M0 26C-2 50 4 74 -4 104" fill="none" stroke="${c.m4}" stroke-width="2.4"/>
  <path d="M-2 70C-24 58 -38 36 -34 16C-20 32 -10 50 -2 70Z" fill="${c.leaf}"/><path d="M0 84C20 74 34 54 32 36C18 50 8 66 0 84Z" fill="${c.leaf}"/>
  <path d="M-2 70C-18 58 -28 42 -32 22M0 84C14 72 24 58 30 40" fill="none" stroke="${c.m4}" stroke-width=".8" opacity=".6"/>
  <path d="${ebDrop(1.1)}" fill="${c.f1}"/><path d="${ebDrop(.8)}" fill="${c.f2}" transform="translate(0 3)"/><path d="${ebDrop(.52)}" fill="${c.f1}" transform="translate(0 6)"/><path d="${ebDrop(.26)}" fill="${c.f3}" transform="translate(0 9)"/>
  <path d="M0 -30C-3 -10 -2 10 0 30M-9 -8C-7 4 -4 14 0 30M9 -8C7 4 4 14 0 30" fill="none" stroke="${c.f3}" stroke-width=".7" opacity=".7"/></g>`;
// a carnation: a fan of pulled drops round a centre
const ebCarn=(x,y,k,a,c)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">
  <path d="M0 10C2 40 -6 64 2 96" fill="none" stroke="${c.m4}" stroke-width="2.2"/><path d="M0 56C18 46 30 30 30 14C16 26 6 40 0 56Z" fill="${c.leaf}"/>
  ${[-60,-30,0,30,60].map(r=>`<path d="${ebDrop(.62)}" fill="${c.f1}" transform="rotate(${r}) translate(0 -14)"/><path d="${ebDrop(.36)}" fill="${c.f2}" transform="rotate(${r}) translate(0 -12)"/>`).join('')}
  <circle r="9" fill="${c.f3}"/><circle r="4.5" fill="${c.f1}"/></g>`;
// the marbled sheet: bands of floated colour, swept by a slow wave, rippled by a fine comb and veined at every edge, then
// given an organic wobble by one soft noise; small stones of colour dropped on top
function ebSheet(c,seed,w,h,flowers){const R=rng(seed),cols=[c.m0,c.m1,c.m0,c.m2,c.m3,c.m0,c.m1,c.m4,c.m0,c.m2],p1=R()*6,p2=R()*6,p3=R()*6;let st='',y=-160,i=0;
  const off=(x,y)=>34*Math.sin(x*.0105+y*.009+p1)+16*Math.sin(x*.031-y*.017+p2)+42*Math.sin(y*.0042+x*.0047+p3)+2.4*Math.sin(x*.42);
  while(y<h+60){const hh=5+R()*22;let d='';for(let x=-30;x<=w+30;x+=5)d+=(x===-30?'M':'L')+ebF(x)+' '+ebF(y+off(x,y));
    st+=`<path d="${d}L${w+30} ${h+220}L-30 ${h+220}Z" fill="${cols[i%cols.length]}"/><path d="${d}" fill="none" stroke="#000" stroke-opacity=".22" stroke-width=".6"/>`;y+=hh;i++}
  let stones='';for(let j=0;j<40;j++){const r=1.2+R()*4.5;stones+=`<circle cx="${ebF(R()*w)}" cy="${ebF(R()*h)}" r="${ebF(r)}" fill="${[c.m3,c.m2,c.m4][j%3]}" opacity=".8"/>`}
  const fl=flowers?ebTulip(w*.16,h*.1,.9,-18,c)+ebTulip(w*.88,h*.06,.62,22,c)+ebCarn(w*.82,h*.9,.95,-30,c)+ebTulip(w*.1,h*.86,.7,12,c):'';
  return `<svg ${NS} viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice"><defs>
    <filter id="a" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="2" seed="${seed}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="34" xChannelSelector="R" yChannelSelector="G"/></filter>
    <filter id="b" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="1" seed="${seed+7}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="5"/></filter></defs>
    <rect width="${w}" height="${h}" fill="${c.m0}"/><g filter="url(#a)">${st}</g><g filter="url(#b)">${stones}${fl}</g></svg>`}
// a fine tulip rule for the card
const ebRule=`<svg class="ebr-rule" viewBox="0 0 160 22" ${NS} aria-hidden="true"><path d="M4 12H62M98 12H156" stroke="currentColor" stroke-width=".7"/><circle cx="66" cy="12" r="1.3" fill="currentColor"/><circle cx="94" cy="12" r="1.3" fill="currentColor"/>
  <path d="M80 2C84 7 87 11 87 14C87 18 84 20 80 20C76 20 73 18 73 14C73 11 76 7 80 2Z" fill="none" stroke="currentColor" stroke-width=".8"/><path d="M80 7C82 10 83 12 83 14.5C83 16.5 82 17.5 80 17.5C78 17.5 77 16.5 77 14.5C77 12 78 10 80 7Z" fill="currentColor" opacity=".55"/></svg>`;
const ebCache={};
const ebUri=(c,k,w,h,fl,seed)=>ebCache[k]||(ebCache[k]=K.uri(ebSheet(c,seed,w,h,fl)));
const ebRuleUri=K.uri(ebRule.replace(/currentColor/g,'#000').replace(' class="ebr-rule"','').replace(' aria-hidden="true"',''));
const ebVars=(th)=>{const c=th.c,k=th.id||'x',s=[...k].reduce((a,ch)=>a+ch.charCodeAt(0),0)%89+3;return `--ebm:${ebUri(c,k+'c',400,760,true,s)};--ebs:${ebUri(c,k+'s',120,600,false,s+11)};--ebrule:${ebRuleUri}`};
FAMILY({key:'ebru',name:'Ebru',meaning:'Marbled paper',
  blurb:'A sheet of Ottoman marbled paper with combed colour and marbled tulips, and a deckle-edged cream card laid on it. The card peels off the sheet from one corner.',
  fonts:{d:"'IM Fell English SC', serif",s:"'Pinyon Script', cursive",b:"'Cormorant Garamond', serif"},ms:1350,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-ebru" style="${ebVars(th)}"><i class="ebr-sheet"></i>
      <div class="ebr-plate reveal"><i class="ebr-paper"></i>
        <p class="ebr-k kicker">${ev(o,L)}</p>${ebRule}
        <h1 class="ebr-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <p class="ebr-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="ebr-hj">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="ebr-ven">${esc(o.venue)}</p>`:''}</div>
      <a class="ebr-pill reveal d2" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-ebru" style="${ebVars(th)}"><i class="ebr-sheet"></i>
      <div class="ebr-card"><i class="ebr-lift"></i><i class="ebr-paper"></i>
        <p class="ebr-k">${ev(o,L)}</p>${ebRule}
        <p class="ebr-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>
        <p class="ebr-d">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p>${o.venue?`<p class="ebr-v">${esc(o.venue)}</p>`:''}
        <div class="ebr-guest">${guest?`<p class="ebr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}
          <${tag} class="ebr-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>
        <i class="ebr-curl"></i></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+ebVars(th);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'biru',n:'Biru Emas',desc:'Lapis blue marbling with gold and cream',c:{ground:'#1c335e',sheet:'#fbf6ea',ink:'#22283a',accent:'#1d3b6e',gold:'#b38a3c',pagefg:'#f2ecdf',m0:'#1d3b6e',m1:'#3767ab',m2:'#c9a24a',m3:'#ece3cc',m4:'#0f1f3d',f1:'#b8402f',f2:'#ecd9b0',f3:'#6b1f1a',leaf:'#3b6b4a'}},
    {k:'mawar',n:'Mawar',desc:'Rose and blush marbling with olive leaves',c:{ground:'#e9cfcb',sheet:'#fffaf5',ink:'#3c2a2c',accent:'#9a3e55',gold:'#b38a5a',pagefg:'#3c2a2c',m0:'#e8c6c4',m1:'#c9788a',m2:'#f4e3d6',m3:'#9a3e55',m4:'#5e2c38',f1:'#a8324e',f2:'#f6e4dc',f3:'#5e1f30',leaf:'#6e7a4a'}},
    {k:'hijau',n:'Hijau',desc:'Deep green marbling with ochre and cream',c:{ground:'#203b2e',sheet:'#fbf7ec',ink:'#1f2a22',accent:'#285a3c',gold:'#b08f45',pagefg:'#eef0e4',m0:'#25543a',m1:'#4f8a5f',m2:'#d4b25a',m3:'#ede6cf',m4:'#12271b',f1:'#c4572e',f2:'#f1e2c0',f3:'#6a2a17',leaf:'#a7b86a'}},
    {k:'oker',n:'Oker',desc:'Ochre and sienna marbling on cream',c:{ground:'#efdcb4',sheet:'#fffaf0',ink:'#3a2a18',accent:'#8c5214',gold:'#b08a3e',pagefg:'#3a2a18',m0:'#e7c98a',m1:'#c18a36',m2:'#f6ecd4',m3:'#8c4a1c',m4:'#4a2a12',f1:'#9c3b1f',f2:'#f7e7c6',f3:'#3d2310',leaf:'#5f6e34'}},
    {k:'ungu',n:'Ungu',desc:'Violet and lilac marbling with gold',c:{ground:'#2c2140',sheet:'#fbf7f0',ink:'#2a2433',accent:'#5a3a7c',gold:'#b59650',pagefg:'#efe8f3',m0:'#46336a',m1:'#7d62a8',m2:'#d8c7e6',m3:'#c9a54e',m4:'#1d1530',f1:'#c46a8a',f2:'#f3e6ee',f3:'#5a1f3a',leaf:'#6f8a5a'}},
    {k:'teal',n:'Hijau Laut',desc:'Teal and turquoise marbling with coral',c:{ground:'#cfe4e1',sheet:'#fcfbf5',ink:'#1d2c2c',accent:'#14605c',gold:'#b0904c',pagefg:'#1d2c2c',m0:'#bfdcd8',m1:'#3f9a94',m2:'#f2ece0',m3:'#14605c',m4:'#0b3836',f1:'#d0614a',f2:'#f8e6da',f3:'#7a2c20',leaf:'#3c6d4c'}},
    {k:'merah',n:'Merah',desc:'Turkey red marbling with indigo and cream',c:{ground:'#5a1a1c',sheet:'#fbf6ea',ink:'#2d1f1d',accent:'#8e2327',gold:'#b8924a',pagefg:'#f4e9df',m0:'#8e2327',m1:'#c04a3c',m2:'#efe2c8',m3:'#223a66',m4:'#3a0e10',f1:'#efe2c8',f2:'#c9a24a',f3:'#223a66',leaf:'#3f6a4a'}},
    {k:'hitam',n:'Hitam',desc:'Black marbling veined in gold and grey',c:{ground:'#151515',sheet:'#f6f1e6',ink:'#1d1b19',accent:'#2b2723',gold:'#c3a25a',pagefg:'#efe9dc',m0:'#1a1a1a',m1:'#4a4a4a',m2:'#c9a85a',m3:'#d9d4c8',m4:'#000000',f1:'#c9a85a',f2:'#efe6d0',f3:'#6a5320',leaf:'#5c6a50'}},
  ]});
