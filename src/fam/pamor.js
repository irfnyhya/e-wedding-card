/* pamor (round 11b): a keris laid across a card, drawn from museum pieces rather than invented. The sheath is the
   Peninsular/Patani kind: a kemuning-wood sampir (crosspiece) that is crescent below and squared above, its tips
   turned up, the front tip longer; a slim gandar sheathed in a silver pendok engraved with a running sulur vine; a
   black-wood buntut in the bujur sirih (betel-leaf) form. The hilt is a plain bent hulu over a beaded silver mendak.
   The grain of the sampir follows its curve, as the wood is cut. The card stock is printed with pamor beras wutah:
   fine grains of nickel lying along the steel like scattered rice. The guest's name is on a paper tag tied to the
   gandar with a cotton cord (the Bugis toli-toli loop). Type: Marcellus capitals (a flared, chiselled roman) for names
   and small capitals, Cormorant Garamond italic for the lines between.
   Cover: tap the engraved silver strip and the keris is drawn away to the left along its own line.
   Page: the keris across the head, then the date set on a panel edged with pamor udan mas (rows of ringed drops).
   Skin: steel cards with a silver rule; headings in spaced capitals between two udan mas rings. */
const pmF=n=>(+n).toFixed(1);
let pmN=0;
// a hex colour mixed towards white by f (0..1)
const pmLite=(h,f)=>{const n=parseInt(h.slice(1),16),m=v=>Math.round(v+(255-v)*f);return '#'+[(n>>16)&255,(n>>8)&255,n&255].map(m).map(v=>v.toString(16).padStart(2,'0')).join('')};
// the keris, point down, in a 120 x 440 box: hulu 0-54, mendak 54-62, sampir 40-100, gandar 100-404, buntut 404-436
function pmKeris(c){const u='pk'+(++pmN)+'-';
  const SAMPIR='M2 34C6 45 18 54 40 56L82 56C96 55 106 52 116 45L118 51C118.5 61 115 71 105 75.5C93 80 83 80 76 82L72 90L48 90L44 82C34 80 21 80 12 75.5C4 69 0 52 2 34Z';
  // grain: lines that follow the sampir's top curve, stepping down through the wood, with one or two flame figures
  let grain='';for(let k=1;k<9;k++){const dy=k*3.6,dx=k;grain+=`<path d="M${pmF(1+dx*.4)} ${pmF(34+dy)}C${pmF(6+dx*.4)} ${pmF(45+dy)} 18 ${pmF(54+dy)} 40 ${pmF(56+dy)}L82 ${pmF(56+dy)}C96 ${pmF(55+dy)} 106 ${pmF(52+dy)} 119 ${pmF(44+dy)}" stroke-width="${k%3?.45:.8}" stroke-opacity="${k%3?.35:.5}"/>`}
  grain+=`<path d="M28 68c8 3 14 3 20 1M26 72c9 4 17 4 24 0M72 68c6 2 12 1 17-2M70 72c7 3 14 2 20-3" stroke-width=".5" stroke-opacity=".45"/>`;
  // the pendok's engraving: a running sulur, a wave with a curl at each crest, between beaded collars
  let vine='M60 126';for(let y=126;y<376;y+=12){const s=((y-126)/12)%2?1:-1;vine+=`Q${60+s*7} ${y+6} 60 ${y+12}`}
  let curls='';for(let y=126,i=0;y<376;y+=12,i++){const s=i%2?1:-1;curls+=`<path d="M${60+s*3.5} ${y+6}c${s*2.4} -1.6 ${s*4} .6 ${s*2.6} 2.4s${-s*2.6} .4 ${-s*1.6} -1" />`}
  let beads='';for(let x=51.5;x<69;x+=2.4)beads+=`<circle cx="${pmF(x)}" cy="114" r=".75"/><circle cx="${pmF(x+.2)}" cy="392" r=".75"/>`;
  let mb='';for(let x=50.5;x<70;x+=2.2)mb+=`<circle cx="${pmF(x)}" cy="52.2" r=".85"/>`;
  return `<svg ${NS} viewBox="0 0 120 440" aria-hidden="true"><defs>
    <linearGradient id="${u}w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.w1}"/><stop offset=".45" stop-color="${pmLite(c.w1,.3)}"/><stop offset="1" stop-color="${c.w2}"/></linearGradient>
    <linearGradient id="${u}g" x1="0" x2="1"><stop offset="0" stop-color="${c.w2}"/><stop offset=".4" stop-color="${c.w1}"/><stop offset="1" stop-color="${c.w2}"/></linearGradient>
    <linearGradient id="${u}s" x1="0" x2="1"><stop offset="0" stop-color="#6e7076"/><stop offset=".28" stop-color="#e9eaec"/><stop offset=".45" stop-color="#ffffff"/><stop offset=".7" stop-color="#a9acb3"/><stop offset="1" stop-color="#5d5f65"/></linearGradient>
    <linearGradient id="${u}b" x1="0" x2="1"><stop offset="0" stop-color="#0e0b0a"/><stop offset=".45" stop-color="#3a302b"/><stop offset="1" stop-color="#0e0b0a"/></linearGradient>
    <clipPath id="${u}c"><path d="${SAMPIR}"/></clipPath></defs>
    <path d="M52 50C50 40 46 30 45.5 21C45 10 52 2.5 60.5 2.5C70 2.5 76 8.5 75 16.5C74 24 70 31 69 39C68.4 42 68 46 68 50Z" fill="url(#${u}g)"/>
    <path d="M47 22C52 20 58 21 62 26M48.5 30C54 28 60 29 64 34" fill="none" stroke="#000" stroke-opacity=".35" stroke-width=".7"/>
    <path d="M52.4 42H67.8M52.6 45H67.8" stroke="#000" stroke-opacity=".4" stroke-width=".6"/>
    <path d="${SAMPIR}" fill="url(#${u}w)"/>
    <g clip-path="url(#${u}c)" fill="none" stroke="${c.w2}">${grain}</g>
    <path d="${SAMPIR}" fill="none" stroke="#000" stroke-opacity=".45" stroke-width=".8"/>
    <path d="M4.5 39C9 48 21 54.4 40 55.2L82 55.2C95 54.2 105 51.4 114 46" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".6"/>
    <rect x="49" y="48" width="22" height="8.5" rx="1.6" fill="url(#${u}s)"/><g fill="#3a3c40" fill-opacity=".55">${mb}</g>
    <path d="M49 89H71L68.2 404H51.8Z" fill="url(#${u}g)"/>
    <path d="M49.4 108H70.6L68.4 398H51.6Z" fill="url(#${u}s)"/>
    <g fill="#2d2f33" fill-opacity=".6">${beads}</g>
    <path d="M50 118H70M50 120.4H70M51.8 386.6H68.4M51.8 389H68.4" stroke="#2d2f33" stroke-opacity=".5" stroke-width=".5"/>
    <g fill="none" stroke="#2d2f33" stroke-opacity=".55" stroke-width=".55" stroke-linecap="round"><path d="${vine}"/>${curls}</g>
    <path d="M52 404H68C70 414 66 425 60 437C54 425 50 414 52 404Z" fill="url(#${u}b)"/>
    <path d="M54.5 406C55 416 57 425 60 433" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width=".6"/>
  </svg>`}
// pamor beras wutah: rice-grain flecks of nickel, laid roughly along the steel, in clusters; printed on the card stock
function pmWutah(col,seed){const R=rng(seed);let g='';
  for(let i=0;i<70;i++){const cx=R()*220,cy=R()*220,n=2+Math.floor(R()*5);
    for(let j=0;j<n;j++){const x=cx+(R()-.5)*16,y=cy+(R()-.5)*10,rx=.9+R()*1.7,ry=.35+R()*.45,a=-12+(R()-.5)*40;
      g+=`<ellipse cx="${pmF(x)}" cy="${pmF(y)}" rx="${pmF(rx)}" ry="${pmF(ry)}" transform="rotate(${pmF(a)} ${pmF(x)} ${pmF(y)})" fill-opacity="${(.08+R()*.16).toFixed(2)}"/>`}}
  return K.uri(`<svg ${NS} viewBox="0 0 220 220"><g fill="${col}">${g}</g></svg>`)}
// pamor udan mas: rows of small ringed drops, staggered, used as an edge
const pmUdan=col=>K.uri(`<svg ${NS} viewBox="0 0 24 14"><g fill="none" stroke="${col}" stroke-width=".7"><circle cx="6" cy="4" r="2.8"/><circle cx="18" cy="10" r="2.8"/></g><g fill="${col}"><circle cx="6" cy="4" r="1"/><circle cx="18" cy="10" r="1"/></g></svg>`);
const pmRing=col=>K.uri(`<svg ${NS} viewBox="0 0 20 20"><g fill="none" stroke="${col}"><circle cx="10" cy="10" r="8.6" stroke-width=".8"/><circle cx="10" cy="10" r="5.4" stroke-width=".8"/></g><circle cx="10" cy="10" r="2.2" fill="${col}"/></svg>`);
const pmSeed=k=>[...String(k)].reduce((a,ch)=>a+ch.charCodeAt(0),0)%83+5;
const pmCache={};
const pmVars=th=>{const c=th.c,k=th.id||th.k||'x';const v=pmCache[k]||(pmCache[k]=`--wut:${pmWutah(c.pg,pmSeed(k))};--udan:${pmUdan(c.sil)};--ring:${pmRing(c.sil)};--nm:${c.nm};--sil:${c.sil}`);return v};
const pmDate=o=>{const d=new Date(o.date+'T00:00:00');return isNaN(d)?esc(fmtShort(o.date)):`${d.getDate()}<i></i>${d.getMonth()+1}<i></i>${d.getFullYear()}`};
FAMILY({key:'pamor',name:'Pamor',meaning:'The keris and its steel',
  blurb:'A keris in a kemuning-wood sheath with a silver pendok lies across a card printed with pamor beras wutah; the guest name is on a tag tied to the sheath, and the keris is drawn away to open it.',
  fonts:{d:"'Marcellus', serif",s:"'Marcellus', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-pamor" style="${pmVars(th)}"><i class="pmr-stock"></i>
      <div class="pmr-pk reveal"><div class="pmr-keris">${pmKeris(th.c)}</div></div>
      <p class="pmr-k kicker reveal">${ev(o,L)}</p>
      <h1 class="pmr-names reveal">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
      <div class="pmr-panel reveal d1"><p class="pmr-date">${pmDate(o)}</p><p class="pmr-day">${esc(fmtDate(o.date,o.lang))}</p>
        ${o.hijri?`<p class="pmr-ven">${esc(o.hijri)}</p>`:''}${o.venue?`<p class="pmr-ven">${esc(o.venue)}</p>`:''}</div>
      <a class="pmr-pill reveal d2" data-go="when" href="#">${en?'Event details':'Maklumat majlis'}</a></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-pamor" style="${pmVars(th)}"><i class="pmr-stock"></i>
      <div class="pmr-lay">${guest?`<div class="pmr-tag"><i class="pmr-cord"></i><p><small>${L.dear}</small><b>${esc(guest)}</b></p></div>`:''}
        <div class="pmr-keris">${pmKeris(th.c)}</div></div>
      <div class="pmr-txt"><p class="pmr-k">${ev(o,L)}</p>
        <p class="pmr-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>
        <p class="pmr-d">${pmDate(o)}</p>${o.venue?`<p class="pmr-v">${esc(o.venue)}</p>`:''}</div>
      <${tag} class="pmr-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+pmVars(th);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  /* nm: the colour the wording is printed in on the ground; pg: the beras wutah flecks; w1/w2: the sheath wood */
  themes:[
    {k:'emas',n:'Besi Emas',desc:'Kemuning wood and silver on gunmetal stock, wording in gold',c:{ground:'#17181b',sheet:'#25272c',ink:'#ece6da',accent:'#e3c886',gold:'#c9a55a',pagefg:'#ece6da',sil:'#e3c886',nm:'#e6cb8a',pg:'#e9e4d6',w1:'#d2a14a',w2:'#7a4f1c'}},
    {k:'kemuning',n:'Kemuning',desc:'Kemuning wood on warm cream stock',c:{ground:'#efe6d3',sheet:'#2b2a2a',ink:'#efe9df',accent:'#e6e2da',gold:'#a98a52',pagefg:'#3a2c1a',sil:'#e6e2da',nm:'#3d2c16',pg:'#8a5a1e',w1:'#dcae55',w2:'#8a5a1e'}},
    {k:'perak',n:'Hitam Perak',desc:'Ebony and silver on black stock',c:{ground:'#0f0f10',sheet:'#1d1d20',ink:'#e8e8ea',accent:'#e8e8ec',gold:'#a9abb2',pagefg:'#e8e8ea',sil:'#e8e8ec',nm:'#ececf0',pg:'#f2f2f4',w1:'#5a4436',w2:'#1a120d'}},
    {k:'gangsa',n:'Gangsa',desc:'Sena wood and silver on bronze-brown stock',c:{ground:'#25180f',sheet:'#2c2420',ink:'#efe3d2',accent:'#e2b884',gold:'#b8864a',pagefg:'#efe3d2',sil:'#e2b884',nm:'#e8c294',pg:'#ecd3ad',w1:'#b0683a',w2:'#4a2412'}},
    {k:'marun',n:'Marun',desc:'Kemuning wood and silver on oxblood stock',c:{ground:'#3b1115',sheet:'#2a2224',ink:'#f1e6e2',accent:'#ead9cf',gold:'#c4a070',pagefg:'#f1e6e2',sil:'#ead9cf',nm:'#efe0d6',pg:'#efe6e2',w1:'#c9973f',w2:'#6a3a14'}},
    {k:'hutan',n:'Hutan',desc:'Kemuning wood and silver on forest-green stock',c:{ground:'#13251d',sheet:'#222a26',ink:'#e8ece4',accent:'#dcc890',gold:'#b49a5a',pagefg:'#e8ece4',sil:'#dcc890',nm:'#e2cf98',pg:'#e4e9de',w1:'#c69a46',w2:'#5c3a14'}},
    {k:'nila',n:'Nila',desc:'Kemuning wood and silver on navy stock',c:{ground:'#121b2f',sheet:'#1f2533',ink:'#e6eaf2',accent:'#d9e0ee',gold:'#a8b2c6',pagefg:'#e6eaf2',sil:'#d9e0ee',nm:'#dfe5f1',pg:'#e6ecf6',w1:'#c08f4c',w2:'#4e2e12'}},
    {k:'gading',n:'Gading',desc:'Pale kemuning on ivory stock',c:{ground:'#f3ede1',sheet:'#2b2b2e',ink:'#f0ece4',accent:'#e9e4d8',gold:'#a59066',pagefg:'#2e2820',sil:'#ece8dc',nm:'#2e2820',pg:'#a88552',w1:'#e6c88e',w2:'#a07a42'}},
  ]});
