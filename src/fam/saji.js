/* saji: a Terengganu tudung saji seen from above, resting on a spun-brass dulang on a cloth-covered table. The cover is
   plaited mengkuang dyed in three colours: a sixteen-point star of lozenges at the crown, a ring of pucuk rebung teeth, a
   diamond border and a rattan-bound rim, every strand drawn as a radial over-under weave. An oval paper card is tied on
   the crown with the couple's names; the guest's name is on a folded place card on the cloth.
   Cover: tap "Buka Jemputan" and the tudung lifts straight up and away. Page: the dulang with the card laid on it.
   Skin: paper cards edged with a woven band of pucuk rebung, headings under a small plaited lozenge. */
needFont('Playfair+Display:ital,wght@0,400;0,500;1,400;1,500');
const sjF=n=>(+n).toFixed(2);
const sjP=(r,a)=>[sjF(Math.cos(a)*r),sjF(Math.sin(a)*r)];
// a lozenge laid radially from r0 to r1, half-width w (in radians at its widest point, at rm)
const sjLoz=(r0,r1,rm,a,w,fill)=>{const [x0,y0]=sjP(r0,a),[x1,y1]=sjP(r1,a),[xa,ya]=sjP(rm,a-w),[xb,yb]=sjP(rm,a+w);
  return `<path d="M${x0} ${y0}L${xa} ${ya}L${x1} ${y1}L${xb} ${yb}Z" style="fill:var(${fill})"/>`};
// a tooth (triangle) with its base on r0 and tip on r1
const sjTooth=(r0,r1,a,w,fill)=>{const [x0,y0]=sjP(r0,a-w),[x1,y1]=sjP(r0,a+w),[xt,yt]=sjP(r1,a);return `<path d="M${x0} ${y0}L${xt} ${yt}L${x1} ${y1}Z" style="fill:var(${fill})"/>`};
// the plaited cover, top view, in a -100..100 box
function sjLid(uid){const T=Math.PI*2;let s='';
  s+=`<defs><radialGradient id="sjd${uid}" cx="42%" cy="38%" r="64%"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></radialGradient>
    <clipPath id="sjc${uid}"><circle r="96.4"/></clipPath></defs>`;
  s+=`<circle r="97" style="fill:var(--nat)"/><g clip-path="url(#sjc${uid})">`;
  // a plain plaited crown (the card sits on it), ringed by a fine dyed line
  s+=`<circle r="55.5" fill="none" style="stroke:var(--d3)" stroke-width="1.6"/><circle r="57.6" fill="none" style="stroke:var(--d1)" stroke-width="1"/>`;
  // the star: twenty-four long lozenges in two dyes radiating from the crown, short gold ones between
  for(let i=0;i<24;i++){const a=i/24*T-Math.PI/2;s+=sjLoz(59,80,67,a,.1,i%2?'--d2':'--d1');s+=sjLoz(66,80,74,a+T/48,.045,'--d3')}
  s+=`<circle r="81.2" fill="none" style="stroke:var(--d3)" stroke-width="1.8"/>`;
  // pucuk rebung: teeth pointing to the crown, small inverted ones between
  for(let i=0;i<44;i++){const a=i/44*T;s+=sjTooth(90,82.4,a,.064,i%2?'--d2':'--d1');s+=sjTooth(82.4,86.6,a+T/88,.034,'--d3')}
  s+=`<circle r="90.6" fill="none" style="stroke:var(--d1)" stroke-width="1.3"/>`;
  // diamond border
  for(let i=0;i<64;i++){const a=i/64*T;s+=sjLoz(91.6,95.6,93.6,a,.04,i%2?'--d2':'--d3')}
  // the plait: every ring of strands goes over and under the spokes, so the cells alternate dark and light
  for(let r=3;r<97;r+=2.1){const n=Math.max(8,Math.round(T*r/2.3/2)*2),c=T*r/n;
    s+=`<circle r="${sjF(r)}" fill="none" stroke="#000" stroke-opacity=".13" stroke-width="2.1" stroke-dasharray="${sjF(c)} ${sjF(c)}" stroke-dashoffset="${(Math.round(r/2.1)%2)?sjF(c):0}"/>`;
    s+=`<circle r="${sjF(r+1.05)}" fill="none" stroke="#fff" stroke-opacity=".09" stroke-width=".35"/>`}
  // strand edges
  let sp='';for(let i=0;i<120;i++){const a=i/120*T,[x0,y0]=sjP(8,a),[x1,y1]=sjP(96,a);sp+=`M${x0} ${y0}L${x1} ${y1}`}
  s+=`<path d="${sp}" stroke="#000" stroke-opacity=".12" stroke-width=".22"/></g>`;
  // rattan binding round the rim, with a fine inner rule
  s+=`<circle r="96.6" fill="none" style="stroke:var(--natd)" stroke-width="3.6"/><circle r="96.6" fill="none" style="stroke:var(--nat)" stroke-width="3.6" stroke-dasharray="1.3 1.1"/>
    <circle r="94.6" fill="none" stroke="#000" stroke-opacity=".28" stroke-width=".4"/><circle r="98.5" fill="none" stroke="#000" stroke-opacity=".3" stroke-width=".5"/>`;
  // the dome: lit from the upper left
  s+=`<circle r="98.4" fill="url(#sjd${uid})"/>`;
  return `<svg class="sji-lidsvg" viewBox="-100 -100 200 200" ${NS} aria-hidden="true">${s}</svg>`}
// an engraved band for the rim of the brass tray: a scroll of small leaves and dots
function sjTray(){const T=Math.PI*2;let s='';
  for(let i=0;i<72;i++){const a=i/72*T,[x,y]=sjP(95,a),d=sjF(a*180/Math.PI+90);s+=`<path d="M-2.2 0C-1 -1.8 1 -1.8 2.2 0C1 1.8 -1 1.8 -2.2 0Z" transform="translate(${x} ${y}) rotate(${d})"/>`}
  for(let i=0;i<72;i++){const a=(i+.5)/72*T,[x,y]=sjP(95,a);s+=`<circle cx="${x}" cy="${y}" r=".55"/>`}
  return `<svg class="sji-traysvg" viewBox="-100 -100 200 200" ${NS} aria-hidden="true"><circle r="99" fill="none" stroke="#000" stroke-opacity=".35" stroke-width=".5"/>
    <circle r="91.4" fill="none" stroke="#000" stroke-opacity=".3" stroke-width=".45"/><circle r="98" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".4"/>
    <g fill="#000" fill-opacity=".26">${s}</g><circle r="89" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".4"/></svg>`}
// a short pandan knot: two folded leaves, for the card corner
const sjKnot=`<svg class="sji-knot" viewBox="0 0 80 60" ${NS} aria-hidden="true">
  <path d="M6 44C22 30 40 22 74 8C56 26 38 38 10 50Z" style="fill:var(--leaf)"/><path d="M10 50C30 40 48 30 74 8" fill="none" stroke="#000" stroke-opacity=".25" stroke-width=".6"/>
  <path d="M4 26C22 30 44 40 66 56C42 52 22 44 4 34Z" style="fill:var(--leafd)"/><path d="M4 30C26 36 46 46 66 56" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width=".5"/>
  <path d="M30 30c6-6 14-6 16 1s-6 11-12 8-6-7-4-9" style="fill:var(--leaf);stroke:var(--leafd)" stroke-width="1.2"/></svg>`;
// small woven band (pucuk rebung) for the skin, as a repeating tile
const sjBand=K.uri(`<svg ${NS} viewBox="0 0 24 12"><path d="M0 12L6 1L12 12Z" fill="#000"/><path d="M12 12L18 1L24 12Z" fill="#000" fill-opacity=".55"/><path d="M6 12L9 6.5L12 12ZM18 12L21 6.5L24 12Z" fill="#000" fill-opacity=".25"/></svg>`);
const sjLozIcon=K.uri(`<svg ${NS} viewBox="0 0 40 24"><path d="M20 1L31 12L20 23L9 12Z" fill="#000"/><path d="M20 6L26 12L20 18L14 12Z" fill="#fff" fill-opacity=".6"/><path d="M2 12H8M32 12H38" stroke="#000" stroke-width="1.2"/></svg>`);
const sjVars=c=>`--d1:${c.d1};--d2:${c.d2};--d3:${c.d3};--nat:${c.nat};--natd:${c.natd};--leaf:${c.leaf||'#4f7a33'};--leafd:${c.leafd||'#365a22'};--sjband:${sjBand};--sjloz:${sjLozIcon}`;
let sjN=0;
FAMILY({key:'saji',name:'Tudung Saji',meaning:'Woven food cover',
  blurb:'A Terengganu tudung saji seen from above, plaited in three dyes on a brass dulang, with the names on an oval card tied to the crown. The cover lifts straight up and away.',
  fonts:{d:"'Jost', sans-serif",s:"'Playfair Display', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',u=++sjN;
    return `<section class="page pg-saji" style="${sjVars(th.c)}"><i class="sji-cloth"></i>
      <div class="sji-ptray reveal"><i class="sji-brass"></i>${sjTray()}</div>
      <div class="sji-pcard reveal d1">${sjKnot}
        <p class="sji-k kicker">${ev(o,L)}</p>
        <h1 class="sji-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <i class="sji-rule"><b></b></i>
        <p class="sji-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="sji-hj">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="sji-ven">${esc(o.venue)}</p>`:''}</div>
      <a class="sji-pill reveal d2" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',u=++sjN;
    return `<div class="cover cv-saji" style="${sjVars(th.c)}"><i class="sji-cloth"></i>
      <div class="sji-tray"><i class="sji-brass"></i>${sjTray()}</div>
      <div class="sji-lid"><i class="sji-shadow"></i>${sjLid(u)}</div>
      <div class="sji-tag"><p class="sji-k">${ev(o,L)}</p><p class="sji-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>
        <p class="sji-d">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div>
      <div class="sji-foot">${guest?`<p class="sji-place"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}
        <${tag} class="sji-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+sjVars(th.c);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'merah',n:'Merah Hijau Kuning',desc:'The classic red, green and yellow plait on a green cloth',c:{ground:'#22372b',sheet:'#fbf5e6',ink:'#2b2420',accent:'#9e2328',gold:'#c49a4a',pagefg:'#f3ecdc',d1:'#b3262b',d2:'#2f6b3a',d3:'#e2b333',nat:'#d9c08a',natd:'#8f7244'}},
    {k:'asli',n:'Asli',desc:'Undyed mengkuang in two natural browns on linen',c:{ground:'#e6dbc7',sheet:'#fffaf0',ink:'#3a2e22',accent:'#74502e',gold:'#b08a4a',pagefg:'#3a2e22',d1:'#8a5a32',d2:'#5a3f24',d3:'#c7a066',nat:'#ddc597',natd:'#8a6a3e'}},
    {k:'jambu',n:'Jambu',desc:'Pink and rose plait on a blush cloth',c:{ground:'#f0dcdb',sheet:'#fffaf6',ink:'#3f2a2e',accent:'#a33f62',gold:'#c09a62',pagefg:'#3f2a2e',d1:'#cf5d7e',d2:'#8a3b5a',d3:'#f2bfc6',nat:'#e3cfa8',natd:'#9a7a52'}},
    {k:'laut',n:'Hijau Laut',desc:'Teal, saffron and brick on a deep sea-green cloth',c:{ground:'#123a3c',sheet:'#f8f4ea',ink:'#1f2a2a',accent:'#17625f',gold:'#caa457',pagefg:'#ecf1ea',d1:'#1d7a74',d2:'#b5452f',d3:'#e3b53f',nat:'#d8c28e',natd:'#8a6f42'}},
    {k:'ungu',n:'Ungu',desc:'Purple and gold plait on an aubergine cloth',c:{ground:'#2d1f3b',sheet:'#fbf6ee',ink:'#2a2230',accent:'#673680',gold:'#c9a45a',pagefg:'#efe7f2',d1:'#7b3f93',d2:'#2e6f62',d3:'#d8a73a',nat:'#d8c290',natd:'#8a6e44'}},
    {k:'kunyit',n:'Kunyit',desc:'Turmeric, rust and leaf green on a pale ochre cloth',c:{ground:'#efe1bf',sheet:'#fffbef',ink:'#3b2c16',accent:'#8f5a10',gold:'#b48a3e',pagefg:'#3b2c16',d1:'#c98a1a',d2:'#7a3b1d',d3:'#2e5b3a',nat:'#e0c890',natd:'#8f7040'}},
    {k:'nila',n:'Nila',desc:'Indigo, red and yellow plait on a navy cloth',c:{ground:'#15213b',sheet:'#f8f4ea',ink:'#1d2433',accent:'#2b4a8a',gold:'#c9a457',pagefg:'#e9ecf3',d1:'#2d4f95',d2:'#b8383a',d3:'#e3c25a',nat:'#d4be8c',natd:'#866c40'}},
    {k:'hitam',n:'Hitam',desc:'Black and red plait with gold on a black cloth',c:{ground:'#151413',sheet:'#f6f1e6',ink:'#1c1a18',accent:'#8c1f24',gold:'#c6a258',pagefg:'#efe9dc',d1:'#222020',d2:'#a82828',d3:'#d6b04a',nat:'#cdb488',natd:'#7a6440'}},
  ]});
