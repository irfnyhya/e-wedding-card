/* ufuk: a modern print of the horizon. A grainy two-tone sky over the Straits, a sun disc sitting low on a hairline horizon,
   its light broken into a column of glints on the water. The names are set top left like a gallery caption in a fine
   serif, the date runs down the right edge in spaced capitals, the guest's name and the button sit on the dark water.
   Cover: tap "Buka Jemputan" and the sun sets below the horizon, then the sky lifts away.
   Page: the same sea after sunset, the caption in full with the venue and a link to the details.
   Skin: pale cards with a horizon rule and a half-sun over each heading. */
needFont('Instrument+Serif:ital@0;1');
needFont('Jost:wght@300;400;500');
const U_GRAIN=K.uri(`<svg ${NS} width="180" height="180"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="180" height="180" filter="url(#n)"/></svg>`);
// the glints: short horizontal strokes, wider near the horizon, thinning out towards the viewer
const uGlints=()=>{const r=rng(19);let s='';for(let i=0;i<46;i++){const t=i/45,y=4+t*t*300+i*1.2,w=(34-t*22)*(.4+r()*.9),x=(r()-.5)*(26+t*60);
  s+=`<rect x="${(x-w/2).toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${(1+t*2.2).toFixed(1)}" rx="1" opacity="${(.9-t*.55).toFixed(2)}"/>`}
  return `<svg class="ufk-glint" viewBox="-80 0 160 360" preserveAspectRatio="xMidYMin meet" aria-hidden="true"><g>${s}</g></svg>`};
const uWaves=()=>{const r=rng(7);let s='';for(let i=0;i<22;i++){const y=(i*i*.55+i*3).toFixed(1),x=(r()*300).toFixed(0),w=(40+r()*140).toFixed(0);s+=`<rect x="${x}" y="${y}" width="${w}" height=".8" opacity="${(.12+r()*.18).toFixed(2)}"/>`}
  return `<svg class="ufk-waves" viewBox="0 0 390 320" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`};
let uG=null,uW=null;
const uV=c=>`--s1:${c.s1};--s2:${c.s2};--sun:${c.sun};--w1:${c.w1};--w2:${c.w2};--hi:${c.hi};--lo:${c.lo};--grain:${U_GRAIN}`;
const uRoman=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
const uDate=o=>{if(!o.date)return'';const d=new Date(o.date+'T00:00:00');return isNaN(d)?'':`${d.getDate()} · ${uRoman[d.getMonth()]} · ${d.getFullYear()}`};
const uScene=(cls)=>`<div class="ufk-scene ${cls}"><i class="ufk-sky"></i><div class="ufk-sunclip"><i class="ufk-sun"></i></div><i class="ufk-sea"></i>${uW||(uW=uWaves())}${uG||(uG=uGlints())}<i class="ufk-hz"></i><i class="ufk-grain"></i></div>`;
FAMILY({key:'ufuk',name:'Ufuk',meaning:'The horizon',
  blurb:'A modern print of a low sun over the sea on a grainy two-tone sky, a hairline horizon and the names set like a gallery caption. The sun sets and the sky lifts away to open.',
  fonts:{d:"'Jost', sans-serif",s:"'Instrument Serif', serif",b:"'Jost', sans-serif"},ms:1450,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-ufuk" style="${uV(th.c)}">${uScene('pg')}
      <div class="ufk-cap reveal">
        ${o.bismillah?'<p class="ufk-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <p class="ufk-k kicker">${ev(o,L)}</p>
        <h1 class="ufk-names"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></h1>
        <i class="ufk-rule"></i>
        <p class="ufk-date">${esc(fmtDate(o.date,o.lang))}</p>${t?`<p class="ufk-meta">${esc(t)}</p>`:''}${o.hijri?`<p class="ufk-meta">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="ufk-ven">${esc(o.venue)}</p>`:''}</div>
      <a class="ufk-link reveal d2" data-go="when" href="#">${en?'Event details':'Maklumat majlis'}<i></i></a></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-ufuk" style="${uV(th.c)}">${uScene('cv')}
      <p class="ufk-side">${esc(uDate(o))}</p>
      <div class="ufk-txt"><p class="ufk-k">${ev(o,L)}</p><p class="ufk-names"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></p>
        <p class="ufk-date">${esc(fmtShort(o.date))}${o.venue?` <b>—</b> ${esc(o.venue)}`:''}</p></div>
      <div class="ufk-foot">${guest?`<p class="ufk-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="ufk-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);const c=th.c;['s1','s2','sun','w1','w2','hi','lo'].forEach(k=>el.style.setProperty('--'+k,c[k]));el.style.setProperty('--grain',U_GRAIN);
    const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'karang',n:'Karang Senja',desc:'Coral dusk over a plum sea',c:{ground:'#5a3448',sheet:'#fcf6f1',ink:'#3b2230',accent:'#a5473f',gold:'#d98d6e',pagefg:'#fbebe2',s1:'#f6d2bd',s2:'#ea8a70',sun:'#fff3e2',w1:'#c96f68',w2:'#4f2f44',hi:'#3b1f2d',lo:'#fbebe2'}},
    {k:'pic',n:'Pic Subuh',desc:'Peach dawn over a lilac sea',c:{ground:'#5f5278',sheet:'#fdf8f4',ink:'#43302b',accent:'#94503b',gold:'#e0a487',pagefg:'#fff4ec',s1:'#fdebdc',s2:'#f5bc9c',sun:'#fffaf2',w1:'#8e6a74',w2:'#4c4066',hi:'#4a2c24',lo:'#fff4ec'}},
    {k:'ungu',n:'Ungu Malam',desc:'Violet night, a pale sun',c:{ground:'#17122c',sheet:'#f7f3f8',ink:'#2c2340',accent:'#6a4a8c',gold:'#d6a7a0',pagefg:'#f3e9f2',s1:'#231d48',s2:'#6e4676',sun:'#f8d8c2',w1:'#4d3669',w2:'#120e24',hi:'#f6ecf3',lo:'#f3e9f2'}},
    {k:'oker',n:'Oker',desc:'Ochre afternoon, umber water',c:{ground:'#4e3219',sheet:'#fdf7ec',ink:'#3a2a18',accent:'#9a5a1c',gold:'#d9a14f',pagefg:'#fbf0de',s1:'#f6e2b8',s2:'#e3a453',sun:'#fff6e0',w1:'#c3853f',w2:'#4a2f17',hi:'#3a2410',lo:'#fbf0de'}},
    {k:'kaca',n:'Kaca Laut',desc:'Sea glass, a white sun',c:{ground:'#2a5658',sheet:'#f6faf8',ink:'#203433',accent:'#2f6a68',gold:'#8fbcb4',pagefg:'#effaf6',s1:'#eaf2ec',s2:'#b2d3ca',sun:'#fffdf5',w1:'#88b8af',w2:'#24504f',hi:'#1d3634',lo:'#effaf6'}},
    {k:'mawar',n:'Emas Mawar',desc:'Rose gold dusk',c:{ground:'#523334',sheet:'#fdf7f4',ink:'#43292a',accent:'#9a5a52',gold:'#d4a091',pagefg:'#fcefe9',s1:'#f8e6de',s2:'#e2ab9a',sun:'#fff5ec',w1:'#c48f82',w2:'#4f3132',hi:'#432325',lo:'#fcefe9'}},
    {k:'ribut',n:'Kelabu Ribut',desc:'Storm grey, a silver sun',c:{ground:'#2b3236',sheet:'#f7f8f8',ink:'#262c30',accent:'#4a5660',gold:'#a3adb4',pagefg:'#f1f3f4',s1:'#dde1e3',s2:'#98a2aa',sun:'#f7f5ef',w1:'#76828b',w2:'#262d31',hi:'#1f262a',lo:'#f1f3f4'}},
    {k:'tengah',n:'Tengah Malam',desc:'Midnight blue, a gold sun',c:{ground:'#05070f',sheet:'#f6f4ee',ink:'#1b2134',accent:'#2b3d66',gold:'#e0b46c',pagefg:'#ece6d6',s1:'#0a0f22',s2:'#2e4268',sun:'#f2c987',w1:'#1f2c4c',w2:'#04060d',hi:'#efe7d3',lo:'#ece6d6'}},
  ]});
