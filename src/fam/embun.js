/* embun: morning dew, as a botanical plate. One keladi (caladium) leaf engraved in fine line on heavy cotton: the
   outline, the midrib and the arching side veins, a collecting vein inside the margin, the shaded half built from
   hatching, and dew drops drawn the way an engraver draws water: a hatched crescent where the drop is dark, a white
   window where it catches the light and a hatched shadow on the blade. Printed in two or three colours (the key line,
   a flat leaf tint a hair out of register, the coloured heart of the leaf), with the plate mark pressed into the
   sheet. The names are the caption under the plate; the guest's name is pencilled in the margin.
   Opening: the sheet turns like a leaf of a portfolio (1.3 s). Page: the plate with a legend of the details.
   Skin: cotton sheets with a plate mark, headings in Caslon under a small engraved sprig. */
needFont('Libre+Caslon+Display');needFont('Libre+Caslon+Text:ital,wght@0,400;0,700;1,400');
const e1=n=>(+n).toFixed(1);
// the leaf: tip down, lobes up, the stalk leaving through the sinus. u keeps ids unique per colourway and use
const embLeaf=(c,u)=>{
  const out='M150 84C141 58 120 22 92 14C70 8 44 22 34 52C22 92 30 150 58 204C84 254 124 300 152 346C170 300 214 252 238 200C266 140 274 92 262 56C250 22 222 10 202 16C176 24 158 56 150 84Z';
  const J=[150,112],mid='M150 112C151 182 152 262 150 334';
  // primary veins arching down to the margin, mirrored; basal veins up into the lobes
  const P=[[122,44,150],[140,58,198],[164,84,243],[194,114,282]];let pv='',sv='';
  P.forEach(([ys,xe,ye])=>{[[1,xe],[-1,300-xe]].forEach(([s,x])=>{
    pv+=`M150 ${ys}C${e1(150-(150-x)*.42)} ${e1(ys+6)} ${e1(x+(150-x)*.12)} ${e1(ye-(ye-ys)*.42)} ${e1(x)} ${e1(ye)}`;
    // a short secondary between this primary and the next
    const xm=150-(150-x)*.6,ym=ys+(ye-ys)*.55;sv+=`M${e1(xm)} ${e1(ym)}C${e1(xm-(150-x)*.14*s)} ${e1(ym+12)} ${e1(xm-(150-x)*.26*s)} ${e1(ym+30)} ${e1(xm-(150-x)*.3*s)} ${e1(ym+46)}`})});
  pv+='M150 112C128 98 106 64 90 24M150 112C116 108 66 92 40 62M150 112C172 98 194 64 208 26M150 112C184 108 232 92 258 62';
  // dew: [x,y,r]
  const D=[[110,178,15.5],[198,148,9.5],[178,240,7.5],[88,110,6],[218,206,4.5],[132,268,5],[62,150,4],[160,306,3.5],[236,112,3]];
  const drops=D.map(([x,y,r],i)=>`<g><ellipse cx="${e1(x+r*.38)}" cy="${e1(y+r*.55)}" rx="${e1(r*1.02)}" ry="${e1(r*.8)}" fill="url(#emH2${u})"/>
    <clipPath id="emQ${u}${i}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath>
    <circle cx="${x}" cy="${y}" r="${r}" fill="${c.dw||c.pp}"/>
    <g clip-path="url(#emQ${u}${i})"><rect x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}" fill="url(#emH${u})"/><circle cx="${e1(x+r*.3)}" cy="${e1(y+r*.34)}" r="${e1(r*.9)}" fill="${c.dw||c.pp}"/><circle cx="${e1(x+r*.3)}" cy="${e1(y+r*.34)}" r="${e1(r*.9)}" fill="${c.t}" fill-opacity=".35"/></g>
    <circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c.k}" stroke-width="${r>7?.9:.7}"/>
    <ellipse cx="${e1(x-r*.38)}" cy="${e1(y-r*.4)}" rx="${e1(r*.24)}" ry="${e1(r*.15)}" transform="rotate(-38 ${e1(x-r*.38)} ${e1(y-r*.4)})" fill="${c.hl||c.pp}"/>
    ${r>7?`<path d="M${e1(x+r*.2)} ${e1(y+r*.78)}A${r*.82} ${r*.82} 0 0 0 ${e1(x+r*.78)} ${e1(y+r*.2)}" fill="none" stroke="${c.k}" stroke-width=".5" stroke-opacity=".6"/>`:''}</g>`).join('');
  return `<svg class="emb-plate" ${NS} viewBox="0 0 300 360" aria-hidden="true"><defs>
    <pattern id="emH${u}" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 1.3H2.6" stroke="${c.k}" stroke-width=".55"/></pattern>
    <pattern id="emH2${u}" width="2.2" height="2.2" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><path d="M0 1.1H2.2" stroke="${c.k}" stroke-width=".5"/></pattern>
    <linearGradient id="emG${u}" x1="0" x2="1"><stop offset=".48" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff"/></linearGradient>
    <radialGradient id="emR${u}" cx=".5" cy=".12" r=".5"><stop offset=".3" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <mask id="emM${u}"><rect width="300" height="360" fill="url(#emG${u})"/><rect width="300" height="160" fill="url(#emR${u})" opacity=".6"/></mask>
    <clipPath id="emC${u}"><path d="${out}"/></clipPath></defs>
    <g transform="rotate(-11 150 180)">
      <path d="M150 112C152 82 158 44 176 4" fill="none" stroke="${c.k}" stroke-width="7.6" stroke-linecap="round"/>
      <path d="M150 112C152 82 158 44 176 4" fill="none" stroke="${c.t}" stroke-width="5.4" stroke-linecap="round"/>
      <path d="M152.6 104C154 80 159 46 175 8" fill="none" stroke="${c.k}" stroke-width=".5"/>
      <path d="${out}" fill="${c.t}" transform="translate(1.8 1.4)"/>
      <g clip-path="url(#emC${u})">
        <path d="${out}" fill="${c.c2}" transform="translate(150 150) scale(.5) translate(-150 -138)" opacity=".9"/>
        <path d="${pv}${mid}" fill="none" stroke="${c.c2}" stroke-width="7" stroke-linecap="round" opacity=".85"/>
        <rect width="300" height="360" fill="url(#emH${u})" mask="url(#emM${u})"/>
        <path d="${out}" fill="none" stroke="${c.k}" stroke-width=".6" stroke-dasharray="1.6 1.4" transform="translate(150 178) scale(.93) translate(-150 -178)"/>
        <path d="${sv}" fill="none" stroke="${c.k}" stroke-width=".55"/>
        <path d="${pv}" fill="none" stroke="${c.k}" stroke-width=".9"/>
        <path d="${mid}" fill="none" stroke="${c.k}" stroke-width="1.5"/><path d="${mid}" fill="none" stroke="${c.k}" stroke-width=".5" transform="translate(2.2 0)"/>
      </g>
      <path d="${out}" fill="none" stroke="${c.k}" stroke-width="1.15"/>
      ${drops}
    </g></svg>`};
const embRoman=m=>['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][(+m||1)-1];
const embDate=o=>{const d=String(o.date||'').split('-');return d.length===3?`${+d[2]} · ${embRoman(d[1])} · ${d[0]}`:''};
const embNames=(o,cls,tag='p')=>{const [n1,n2]=coverNames(o);return `<${tag} class="${cls}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`};
const embU=c=>c.pp.slice(1);
// a small engraved sprig for headings
const EMB_SPRIG=K.uri(`<svg ${NS} viewBox="0 0 60 24"><g fill="none" stroke="#000" stroke-width="1"><path d="M4 12H56"/><path d="M30 12C24 4 16 3 10 6C16 10 23 12 30 12ZM30 12C36 4 44 3 50 6C44 10 37 12 30 12Z"/><path d="M14 6.2C20 9 25 11 30 12M46 6.2C40 9 35 11 30 12" stroke-width=".6"/></g><circle cx="30" cy="12" r="2.4" fill="#000"/></svg>`);

FAMILY({key:'embun',name:'Embun',meaning:'Morning dew',
  blurb:'A botanical plate: one keladi leaf engraved in fine line with dew drops on the blade, printed in two inks on heavy cotton with the plate mark pressed in and the names as its caption. The sheet turns like a portfolio leaf.',
  fonts:{d:"'Libre Caslon Text', serif",s:"'Libre Caslon Display', serif",b:"'Libre Caslon Text', serif"},ms:1350,
  page(o,th,L){const c=th.c,en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-embun${c.dk?' emb-dk':''}" style="--embk:${c.k};--embt:${c.t};--embpc:${c.pc}">
      <div class="emb-sheet reveal">
        <div class="emb-pm">${embLeaf(c,embU(c)+'p')}</div>
        <p class="emb-k kicker">${ev(o,L)}</p>
        ${embNames(o,'emb-names','h1')}
        <p class="emb-date">${esc(embDate(o))}</p>
        <dl class="emb-leg">
          <div><dt>${en?'Date':'Tarikh'}</dt><dd>${esc(fmtDate(o.date,o.lang))}${o.hijri?`<small>${esc(o.hijri)}</small>`:''}</dd></div>
          ${t?`<div><dt>${en?'Time':'Masa'}</dt><dd>${esc(t)}</dd></div>`:''}
          ${o.venue?`<div><dt>${en?'Venue':'Tempat'}</dt><dd>${esc(o.venue)}</dd></div>`:''}
        </dl>
        <a class="emb-go" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a>
      </div></section>`},
  cover(o,th,L,guest,tag,attr){const c=th.c,en=o.lang==='en',d=String(o.date||'').split('-');
    return `<div class="cover cv-embun${c.dk?' emb-dk':''}" style="--embk:${c.k};--embt:${c.t};--embpc:${c.pc}">
      <div class="emb-turn"><div class="emb-sheet">
        <div class="emb-pm"><span class="emb-pl">${en?'Plate':'Plat'} ${d.length===3?embRoman(d[1]):'I'}</span>${embLeaf(c,embU(c)+'c')}<span class="emb-sp">Caladium · ${en?'with morning dew':'dengan embun pagi'}</span></div>
        <div class="emb-txt"><p class="emb-k">${ev(o,L)}</p>${embNames(o,'emb-n')}<p class="emb-date">${esc(embDate(o))}</p></div>
        <div class="emb-foot">${guest?`<p class="emb-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="emb-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>
      </div></div></div>`},
  skin(el,o,th,L){K.cards(el);if(th.c.dk)el.classList.add('emb-dark');el.style.setProperty('--embk',th.c.k);el.style.setProperty('--embsprig',EMB_SPRIG);
    const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // pp = paper, k = key line, t = leaf tint, c2 = the coloured heart of the leaf, pc = pencil
  themes:[
    {k:'hijau',n:'Hijau Daun',desc:'Green leaf on cream, on a forest board',c:{ground:'#24402b',sheet:'#f5f1e6',ink:'#1f2a1c',accent:'#1f3a24',gold:'#4d6b3a',pagefg:'#eef2e4',pp:'#f5f1e6',k:'#1f3a24',t:'#b4cd93',c2:'#e3ecc6',pc:'#4c4f48'}},
    {k:'teal',n:'Teal',desc:'Blue-green leaf on cotton, on a teal board',c:{ground:'#1b3638',sheet:'#f1f2ec',ink:'#16292b',accent:'#173c40',gold:'#3c6a68',pagefg:'#eaf3f0',pp:'#f1f2ec',k:'#173c40',t:'#9cc5bb',c2:'#d9ece3',pc:'#4a4f4f'}},
    {k:'pucuk',n:'Pucuk',desc:'Lime leaf with a yellow heart, light',c:{ground:'#d9e2bd',sheet:'#f7f4e5',ink:'#243318',accent:'#2f4a14',gold:'#5b7424',pagefg:'#24331a',pp:'#f7f4e5',k:'#2f4a14',t:'#c8de8d',c2:'#efe2a0',pc:'#55554a'}},
    {k:'biru',n:'Biru Kabus',desc:'Blue-grey leaf on white, misty',c:{ground:'#c5d3da',sheet:'#f3f5f4',ink:'#1c2b33',accent:'#1d3442',gold:'#4b6f7e',pagefg:'#1c2b33',pp:'#f3f5f4',k:'#1d3442',t:'#b0c8cf',c2:'#e4eef0',pc:'#4c5257'}},
    {k:'ungu',n:'Daun Ungu',desc:'Pale ink on plum stock',c:{ground:'#140b16',sheet:'#271829',ink:'#f3e8ef',accent:'#f6eaf2',gold:'#d9b3cb',pagefg:'#f5ecf3',dk:1,pp:'#271829',k:'#efdde8',t:'#5a3456',c2:'#874a71',pc:'#cdbcc6',dw:'#8a6283',hl:'#fff6fb'}},
    {k:'jambu',n:'Keladi Jambu',desc:'Pink-hearted leaf on blush cotton',c:{ground:'#e6d1d1',sheet:'#f8f2ee',ink:'#3a1e26',accent:'#4a1f2c',gold:'#8a3a52',pagefg:'#3a1e26',pp:'#f8f2ee',k:'#3e2228',t:'#afc68e',c2:'#e898ab',pc:'#57494c'}},
    {k:'zaitun',n:'Zaitun',desc:'Pale ink on olive stock',c:{ground:'#17160b',sheet:'#2b2915',ink:'#f2eed8',accent:'#f4efd4',gold:'#d6cf98',pagefg:'#f4f1e2',dk:1,pp:'#2b2915',k:'#ece5c4',t:'#575526',c2:'#7c7634',pc:'#c9c4a8',dw:'#8f8a52',hl:'#fffbe8'}},
    {k:'malam',n:'Malam',desc:'Moonlit ink on near-black stock',c:{ground:'#05090a',sheet:'#111a1c',ink:'#e6eeec',accent:'#eef4f2',gold:'#a9c4bd',pagefg:'#eef3f2',dk:1,pp:'#111a1c',k:'#dce8e4',t:'#22393a',c2:'#35564f',pc:'#b7c4c1',dw:'#56786f',hl:'#f2fbf8'}},
  ]});
