/* ufuk (round 11b rework): the horizon over the Straits as a screen-printed travel poster. Four flat, opaque inks on
   cream poster stock: a sky ink, a sun ink (also pulled as a halftone dot screen that thickens towards the horizon and
   as the broken bars of the sun's path on the water), a deep sea ink (also the kelong on the horizon and the type) and
   a mid ink for the low islands. The inks butt with a hair of paper showing at the horizon where the screens did not
   quite trap, the paper's grain breaks through every ink, and the sea is cut with paper-coloured lines like a stencil.
   The names are set huge in a condensed grotesk, the details in a sturdy serif; the guest's name and the button sit
   on the poster's paper foot like its caption. Cover: tap "Buka Jemputan"; the sun sets and the poster lifts away.
   Page: the same view after sunset, the caption in full. Skin: poster-paper cards with grain, condensed caps headings
   under a small printed sun-on-the-sea mark, and a three-bar sea rule. */
needFont('Archivo:wdth,wght@62..125,400..900');
needFont('Young+Serif');
let uN=0;
const uf=v=>(+v).toFixed(1);
// paper speckle that breaks through the inks (used as a mask, so it takes the paper colour)
const U_SPECK=K.uri(`<svg ${NS} width="220" height="220"><filter id="s" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="2" seed="7" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1.6 0 -.62"/><feComponentTransfer><feFuncA type="discrete" tableValues="0 0 0 0 0 .7 1 1"/></feComponentTransfer></filter><rect width="220" height="220" filter="url(#s)"/></svg>`);
const U_MARK=K.uri(`<svg ${NS} viewBox="0 0 64 30"><path d="M14 20a18 18 0 0 1 36 0Z"/></svg>`);
const U_BARS=K.uri(`<svg ${NS} viewBox="0 0 64 30"><rect x="0" y="21" width="64" height="2.4"/><rect x="8" y="25.2" width="21" height="2"/><rect x="33" y="25.2" width="23" height="2"/><rect x="16" y="28.6" width="11" height="1.4"/><rect x="36" y="28.6" width="13" height="1.4"/></svg>`);
const U_RULE=K.uri(`<svg ${NS} viewBox="0 0 120 10" preserveAspectRatio="none"><rect y="0" width="120" height="2.6"/><rect x="6" y="4.6" width="50" height="1.8"/><rect x="62" y="4.6" width="52" height="1.8"/><rect x="18" y="8.2" width="30" height="1.2"/><rect x="70" y="8.2" width="34" height="1.2"/></svg>`);
/* the print, drawn at 390 wide. hz = horizon, sx/sr = sun, foot = where the paper foot starts (the image stops there) */
const uScene=(cls,H,hz,sx,sr)=>{const id='uf'+(++uN),r=rng(23);let dots='',bars='',cuts='';
  // halftone: rows of dots in the sun ink, largest at the horizon, a 45-degree screen (alternate rows offset)
  for(let j=0;j<16;j++){const rad=3.1*(1-j/16)**1.25,y=hz-4-j*7;if(rad<.35)break;
    dots+=`<pattern id="${id}d${j}" patternUnits="userSpaceOnUse" x="${j%2?3.5:0}" y="${uf(y-3.5)}" width="7" height="7"><circle cx="3.5" cy="3.5" r="${uf(rad)}" style="fill:var(--dt)"/></pattern><rect x="0" y="${uf(y-3.5)}" width="390" height="7" fill="url(#${id}d${j})"/>`}
  // the sun's path: broken bars, wide near the horizon, thinning towards the viewer
  for(let i=0;i<18;i++){const y=hz+5+i*4.2+i*i*.42,t=i/17,w=(sr*1.3-t*sr*.7)*(.55+r()*.6),h=2+t*3.2;let x=sx-w/2+(r()-.5)*t*30;
    const n=1+Math.floor(r()*2.6);const seg=w/n;for(let k=0;k<n;k++){const sw=seg*(.6+r()*.35);bars+=`<rect x="${uf(x+k*seg)}" y="${uf(y)}" width="${uf(sw)}" height="${uf(h)}"/>`}}
  // stencil cuts in the sea, paper showing through
  for(let i=0;i<16;i++){const y=hz+12+i*8+i*i*.35,x=r()*330-20,w=22+r()*110;if(Math.abs(x+w/2-sx)<sr*.8)continue;cuts+=`<rect x="${uf(x)}" y="${uf(y)}" width="${uf(w)}" height="${uf(.9+i*.08)}"/>`}
  // a kelong on the horizon: stilts, a walkway, the platform, a hut with a pitched roof and its lift-net frame
  const kx=64,ky=hz;let stilts='';for(let i=0;i<9;i++)stilts+=`<rect x="${uf(kx-30+i*7.5)}" y="${uf(ky-9)}" width="1.4" height="${uf(16+(i%3))}"/>`;
  const kelong=`<g style="fill:var(--kel,var(--sea))">${stilts}<rect x="${kx-34}" y="${ky-10}" width="64" height="2.2"/><rect x="${kx-100}" y="${ky-4.6}" width="68" height="1.2"/>
    ${Array.from({length:8},(_,i)=>`<rect x="${uf(kx-98+i*8.5)}" y="${uf(ky-4.6)}" width="1" height="7"/>`).join('')}
    <path d="M${kx-14} ${ky-10}V${ky-22}H${kx+10}V${ky-10}Z M${kx-19} ${ky-21}L${kx-2} ${ky-33}L${kx+15} ${ky-21}Z"/>
    <path d="M${kx+16} ${ky-10}L${kx+29} ${ky-38}L${kx+30.4} ${ky-37.4}L${kx+18} ${ky-10}Z M${kx+29} ${ky-38}L${kx+44} ${ky-14}L${kx+43} ${ky-13.4}L${kx+28.6} ${ky-36}Z"/></g>`;
  return `<svg class="ufk-print ${cls}" viewBox="0 0 390 ${H}" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>${''}</defs>
    <rect class="ufk-sky" width="390" height="${hz}"/>
    <g class="ufk-dots">${dots}</g>
    <g class="ufk-sunm"><circle class="ufk-sun" cx="${sx}" cy="${hz}" r="${sr}"/></g>
    <path class="ufk-isl" d="M150 ${hz}c14-9 30-12 46-9s22 6 34 9Z M316 ${hz}c10-5 24-8 40-6s26 4 34 6Z"/>
    ${kelong}
    <rect class="ufk-seab" y="${hz+1.4}" width="390" height="${H-hz}"/>
    <g class="ufk-bars">${bars}</g><g class="ufk-cuts">${cuts}</g></svg>`};
const uV=c=>`--sk:${c.sk};--dt:${c.dt};--sn:${c.sn};--sea:${c.sea};--isl:${c.isl};--tx:${c.tx};--pp:${c.pp};${c.kel?`--kel:${c.kel};`:''}--speck:${U_SPECK};--umark:${U_MARK};--ubars:${U_BARS};--urule:${U_RULE}`;
const uRoman=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
const uDate=o=>{if(!o.date)return'';const d=new Date(o.date+'T00:00:00');return isNaN(d)?'':`${d.getDate()} ${uRoman[d.getMonth()]} ${d.getFullYear()}`};
FAMILY({key:'ufuk',name:'Ufuk',meaning:'The horizon',
  blurb:'A screen-printed travel poster of the Straits at sundown: a sun in flat ink half under the horizon, a halftone sky, a kelong on the skyline and the sun\'s path broken on the sea, the names in tall condensed capitals. The sun sets and the poster lifts away.',
  fonts:{d:"'Archivo', sans-serif",s:"'Archivo', sans-serif",b:"'Young Serif', serif"},ms:1450,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-ufuk" style="${uV(th.c)}"><div class="ufk-img">${uScene('pg',760,640,286,58)}<i class="ufk-grain"></i></div>
      <div class="ufk-cap reveal">
        ${o.bismillah?'<p class="ufk-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <p class="ufk-k kicker">${ev(o,L)}</p>
        <h1 class="ufk-names"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></h1>
        <p class="ufk-date">${esc(fmtDate(o.date,o.lang))}</p>${t?`<p class="ufk-meta">${esc(t)}</p>`:''}${o.hijri?`<p class="ufk-meta">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="ufk-ven">${esc(o.venue)}</p>`:''}
        <a class="ufk-link" data-go="when" href="#">${en?'Event details':'Maklumat majlis'}<i></i></a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-ufuk" style="${uV(th.c)}"><div class="ufk-img"><div class="ufk-low">${uScene('cv',760,452,272,64)}</div><i class="ufk-grain"></i></div>
      <div class="ufk-txt"><p class="ufk-k">${ev(o,L)}</p><p class="ufk-names"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></p>
        <p class="ufk-date">${esc(uDate(o))}${o.venue?`<b>${esc(o.venue)}</b>`:''}</p></div>
      <div class="ufk-foot">${guest?`<p class="ufk-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="ufk-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}<i></i></${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+uV(th.c);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'karang',n:'Karang Senja',desc:'Coral sun, plum sea, peach sky',c:{ground:'#4b2a45',sheet:'#f6ecdf',ink:'#3b2230',accent:'#9c3f37',gold:'#e2674b',pagefg:'#fbebe2',pp:'#f4ead9',sk:'#f3c9a8',dt:'#e2674b',sn:'#e2674b',sea:'#4b2a45',isl:'#a2505a',tx:'#3b1f2d'}},
    {k:'pic',n:'Pic Subuh',desc:'Orange sun, lilac sea, peach dawn',c:{ground:'#4f416c',sheet:'#fbf3ea',ink:'#43302b',accent:'#94503b',gold:'#ec8a55',pagefg:'#fff4ec',pp:'#f8efe4',sk:'#f8dcc2',dt:'#ec8a55',sn:'#ec8a55',sea:'#4f416c',isl:'#9a7184',tx:'#3a2a40'}},
    {k:'ungu',n:'Ungu Malam',desc:'Violet night, a pale sun',c:{ground:'#120e26',sheet:'#f4eef2',ink:'#2c2340',accent:'#6a4a8c',gold:'#f2c3a2',pagefg:'#f3e9f2',pp:'#f1e9ee',sk:'#251d4b',dt:'#7d4c80',sn:'#f2c3a2',sea:'#120e26',isl:'#4a3670',tx:'#f6ecf3',kel:'#5a4380'}},
    {k:'oker',n:'Oker',desc:'Ochre sun, umber sea',c:{ground:'#45301c',sheet:'#fbf3e4',ink:'#3a2a18',accent:'#8e5219',gold:'#d9822b',pagefg:'#fbf0de',pp:'#f6ecd8',sk:'#f2d8a2',dt:'#d9822b',sn:'#d9822b',sea:'#45301c',isl:'#a8682a',tx:'#33210e'}},
    {k:'kaca',n:'Kaca Laut',desc:'Sea glass, a pale sun',c:{ground:'#22504f',sheet:'#f4f6f0',ink:'#203433',accent:'#2c6462',gold:'#e8ae62',pagefg:'#effaf6',pp:'#f1f2ea',sk:'#b6d6cb',dt:'#6fa89b',sn:'#f6efd9',sea:'#22504f',isl:'#4a8a82',tx:'#183634'}},
    {k:'mawar',n:'Emas Mawar',desc:'Rose sun, cocoa sea',c:{ground:'#4f3132',sheet:'#faf1ec',ink:'#43292a',accent:'#854840',gold:'#c9745f',pagefg:'#fcefe9',pp:'#f6ece6',sk:'#f2d4c8',dt:'#c9745f',sn:'#c9745f',sea:'#4f3132',isl:'#a0665c',tx:'#3e2627'}},
    {k:'ribut',n:'Kelabu Ribut',desc:'Storm grey, a silver sun',c:{ground:'#262d31',sheet:'#f4f4f1',ink:'#262c30',accent:'#46525b',gold:'#a3adb4',pagefg:'#f1f3f4',pp:'#efefea',sk:'#bcc4c8',dt:'#8a959c',sn:'#f2efe6',sea:'#262d31',isl:'#5d6a72',tx:'#1d2428'}},
    {k:'tengah',n:'Tengah Malam',desc:'Midnight blue, a gold sun',c:{ground:'#05070f',sheet:'#f3efe4',ink:'#1b2134',accent:'#2b3d66',gold:'#e0b05e',pagefg:'#ece6d6',pp:'#efe8d8',sk:'#0e1532',dt:'#2f456e',sn:'#e3ae5c',sea:'#05070f',isl:'#22315a',tx:'#efe7d3',kel:'#34477a'}},
  ]});
