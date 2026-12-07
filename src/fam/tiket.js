/* tiket (batch 2): the ticket itself is the card, filling the screen. Two real ticket layouts, each light and dark:
     pas     an airline boarding pass: the carrier is the event, the couple are the two ends of the route
             (Dari Aisyah, Ke Aiman, with their three-letter codes), the guest is the passenger, the dewan is the gate,
             the seat is the day of the month; a perforation with two notches, and a stub with a barcode.
     kereta  an old railway card ticket on tinted stock: a guilloche border, a serial number, the route drawn as a
             length of track from one name to the other, stopping at the dewan; a conductor's punch hole.
   Cover: tap the stub and the ticket is torn along its perforation; the stub drops away and the card fades into the page.
   Page: the same ticket, with the times, the hijri date and the address, and the stub's buttons.
   Skin: ticket-shaped cards with notched corners, each heading numbered like a gate, and a perforated rule. */
needFont('Old+Standard+TT:ital,wght@0,400;0,700;1,400');
needFont('Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400;1,6..96,500');
const tkF=v=>(+v).toFixed(1);
// guilloche rosette: overlapping hypotrochoids, drawn once per stroke width
const tkRoseCache={};
function tkRose(sw=.32){if(tkRoseCache[sw])return tkRoseCache[sw];
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const curve=(R,r,d,ph,N=720)=>{let s='';const k=(R-r)/r,T=Math.PI*2*r/gcd(R,r);for(let i=0;i<=N;i++){const t=i/N*T;
    const x=100+(R-r)*Math.cos(t+ph)+d*Math.cos(k*t+ph),y=100+(R-r)*Math.sin(t+ph)-d*Math.sin(k*t+ph);s+=(i?'L':'M')+tkF(x)+' '+tkF(y)}return s};
  const p=`<path d="${curve(60,9,34,0)}"/><path d="${curve(60,9,34,Math.PI/24)}"/><path d="${curve(40,8,18,0,560)}" opacity=".8"/>`;
  return tkRoseCache[sw]=`<svg ${NS} viewBox="0 0 200 200"><g fill="none" stroke="#000" stroke-width="${sw}">${p}<circle cx="100" cy="100" r="96" stroke-width="${sw*1.6}"/><circle cx="100" cy="100" r="93.5"/><circle cx="100" cy="100" r="14"/></g></svg>`}
// guilloche band: interlaced sine waves, the security print behind the route and around the rail ticket
const tkBand=K.uri(`<svg ${NS} width="240" height="44" viewBox="0 0 240 44"><g fill="none" stroke="#000" stroke-width=".5">${
  Array.from({length:9},(_,j)=>{let s='';for(let x=0;x<=240;x+=3){const y=22+Math.sin(x/240*Math.PI*4+j*.7)*14*Math.cos(j*.35);s+=(x?'L':'M')+x+' '+y.toFixed(2)}return `<path d="${s}"/>`}).join('')}</g></svg>`);
// the rail ticket's border: a fine lattice of crossing waves, as on old card tickets
const tkLat=K.uri(`<svg ${NS} width="24" height="12" viewBox="0 0 24 12"><g fill="none" stroke="#000" stroke-width=".55"><path d="M0 6Q6 0 12 6T24 6"/><path d="M0 6Q6 12 12 6T24 6"/><path d="M0 2.5Q6 -1.5 12 2.5T24 2.5" opacity=".6"/><path d="M0 9.5Q6 13.5 12 9.5T24 9.5" opacity=".6"/></g></svg>`);
const tkRoseU=K.uri(tkRose(.5));
// a barcode from the names, so it never changes for one couple
const tkBars=o=>{const r=rng([...coverNames(o).join('')].reduce((a,c)=>a+c.charCodeAt(0),7));let x=0,s='';while(x<236){const w=1+Math.floor(r()*3.2);if(r()>.38)s+=`<rect x="${x}" y="0" width="${w}" height="40"/>`;x+=w+1}
  return `<svg class="tq-bars" viewBox="0 0 240 40" preserveAspectRatio="none" aria-hidden="true"><g fill="currentColor">${s}</g></svg>`};
// a small airliner seen from above, nose down the route
const tkPlane=`<svg class="tq-plane" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 22.5c.9 0 1.4-1 1.4-2.2v-5.6l8.1-4.6v-2l-8.1 2.4V5.9l2.3-1.7V2.6L12 3.4 8.3 2.6v1.6l2.3 1.7v4.6L2.5 8.1v2l8.1 4.6v5.6c0 1.2.5 2.2 1.4 2.2z"/></svg>`;
// three-letter code from a name: its first three letters
const tkCode=s=>esc(String(s||'').normalize('NFD').replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase()||'---');
const tkDay=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;return d&&!isNaN(d)?d:null};
const tkSerial=o=>{const m=String(o.date||'').match(/(\d{4})-(\d\d)-(\d\d)/);return m?`${m[3]}${m[2]}${m[1].slice(2)}`:'191226'};
const tkFlight=o=>{const [a,b]=K.initials(o);return `${esc(a)}${esc(b)}`.toUpperCase()+' '+tkSerial(o).slice(0,4)};
const tkSeat=o=>{const d=tkDay(o);return (d?d.getDate():19)+'A'};
const tkLay=th=>th.c.lay||'pas';
const tkV=c=>`--tkp:${c.sheet};--tki:${c.ink};--tka:${c.accent};--tkr:${c.red||c.accent};--tkband:${tkBand};--tklat:${tkLat};--tkrose:${tkRoseU}`;
const tkF2=(k,v,cls='')=>`<div class="tq-f ${cls}"><span>${k}</span><b>${v}</b></div>`;

/* the boarding pass */
function tkPas(o,th,L,pg,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',d=tkDay(o),R=pg?' reveal':'';
  const pax=guest||(pg?(en?'Our honoured guest':'Tetamu kehormat'):'');
  const date=d?`${esc(DAYS[o.lang][d.getDay()])}, ${d.getDate()} ${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}`:'';
  return `<div class="tq-tix tq-pas">
    <div class="tq-main">
      <header class="tq-hd"><i class="tq-em"></i><span class="tq-car">${ev(o,L)}</span><span class="tq-bp">${en?'Boarding<br>pass':'Pas<br>menaiki'}</span></header>
      <div class="tq-body">
        ${pax?`<div class="tq-pax${R}"><span>${en?'Passenger':'Penumpang'}</span><b>${esc(pax)}</b></div>`:''}
        <div class="tq-route${pg?' reveal d1':''}">
          <svg class="tq-arc" viewBox="0 0 20 100" preserveAspectRatio="none" aria-hidden="true"><path d="M10 0V100" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 3" vector-effect="non-scaling-stroke"/></svg>${tkPlane}
          <${pg?'h1':'div'} class="tq-names${tqLen(o)}"><span class="tq-n" data-l="${en?'From':'Dari'}" data-c="${tkCode(n1)}">${esc(n1)}</span><span class="tq-n" data-l="${en?'To':'Ke'}" data-c="${tkCode(n2)}">${esc(n2)}</span></${pg?'h1':'div'}>
        </div>
        <div class="tq-grid${pg?' reveal d2':''}">
          ${tkF2(en?'Date':'Tarikh',date,'w')}
          ${tkF2(en?'Boarding':'Menaiki',esc(fmtTime(o.start,o.lang)))}
          ${tkF2(en?'Seat':'Kerusi',tkSeat(o))}
          ${o.venue?tkF2(en?'Gate':'Pintu',esc(o.venue),'w'):''}
          ${pg&&o.hijri?tkF2(en?'Hijri':'Hijrah',esc(o.hijri)):tkF2(en?'Flight':'Penerbangan',tkFlight(o))}
          ${tkF2(en?'Class':'Kelas',en?'First':'Pertama')}
        </div>
      </div>
    </div>
    <div class="tq-stub">
      ${tkBars(o)}
      <div class="tq-sr"><p class="tq-mini"><b>${tkCode(n1)} <i>&#8594;</i> ${tkCode(n2)}</b><span>${tkFlight(o)} &middot; ${en?'Seat':'Kerusi'} ${tkSeat(o)}</span></p>
      ${pg?`<a class="tq-go" data-go="when" href="#">${en?'Event details':'Butiran Majlis'}</a>`:`<${tag} class="tq-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}>`}</div>
    </div></div>`}

/* the railway card ticket */
function tkRail(o,th,L,pg,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',d=tkDay(o),R=pg?' reveal':'';
  const date=d?`${d.getDate()} ${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}`:'';
  return `<div class="tq-tix tq-rail"><i class="tq-punch"></i>
    <div class="tq-in">
      <header class="tq-rh"><span class="tq-car">${ev(o,L)}</span><span class="tq-no">N<sup>o</sup> ${tkSerial(o)}</span></header>
      <div class="tq-cls"><b>1</b><span>${en?'First<br>class':'Kelas<br>pertama'}</span></div>
      ${guest?`<p class="tq-rpax${R}"><span>${L.dear}</span><b>${esc(guest)}</b></p>`:''}
      <div class="tq-line${pg?' reveal d1':''}">
        <svg class="tq-track" viewBox="0 0 22 100" preserveAspectRatio="none" aria-hidden="true"><g stroke="currentColor" fill="none" vector-effect="non-scaling-stroke"><path d="M7 0V100M15 0V100" stroke-width="1.1" vector-effect="non-scaling-stroke"/></g></svg>
        <i class="tq-sl"></i>
        <${pg?'h1':'div'} class="tq-names${tqLen(o)}"><span class="tq-n" data-l="${en?'From':'Dari'}">${esc(n1)}</span><i class="tq-gap"></i><span class="tq-n" data-l="${en?'To':'Ke'}">${esc(n2)}</span></${pg?'h1':'div'}>
        ${o.venue?`<p class="tq-via"><span>${en?'via':'melalui'}</span><b>${esc(o.venue)}</b></p>`:''}
        <i class="tq-stn a"></i><i class="tq-stn m"></i><i class="tq-stn b"></i>
      </div>
      <div class="tq-tab${pg?' reveal d2':''}">
        ${tkF2(en?'Date':'Tarikh',date)}${tkF2(en?'Departs':'Bertolak',esc(fmtTime(o.start,o.lang)))}
        ${tkF2(en?'Carriage':'Gerabak',en?'Bridal':'Pengantin')}${tkF2(en?'Seat':'Tempat duduk',tkSeat(o))}
        ${pg&&o.hijri?tkF2(en?'Hijri':'Hijrah',esc(o.hijri),'w'):''}
      </div>
      <div class="tq-rf"><p class="tq-valid">${en?'Valid for one journey, there and home again':'Sah untuk satu perjalanan, pergi dan balik'}</p>
        ${pg?`<a class="tq-go" data-go="when" href="#">${en?'Event details':'Butiran Majlis'}</a>`:`<${tag} class="tq-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}>`}</div>
    </div></div>`}

const tqLen=o=>{const n=Math.max(...coverNames(o).map(x=>String(x||'').length));return n>15?' l2':n>9?' l1':''};
const tkTix=(o,th,L,pg,guest,tag,attr)=>(tkLay(th)==='kereta'?tkRail:tkPas)(o,th,L,pg,guest,tag,attr);

FAMILY({key:'tiket',name:'Tiket',meaning:'Boarding pass',
  blurb:'The card is a ticket: a boarding pass or an old railway ticket from one name to the other.',
  fonts:{d:"'IBM Plex Mono', monospace",s:"'Bodoni Moda', serif",b:"'Old Standard TT', serif"},ms:1300,
  page(o,th,L){const lay=tkLay(th);
    return `<section class="page pg-tiket tq-${lay}${th.c.dark?' tq-dk':''}" style="${tkV(th.c)}">
      <div class="tq-fold">${tkTix(o,th,L,true,'')}</div></section>`},
  cover(o,th,L,guest,tag,attr){const lay=tkLay(th);
    return `<div class="cover cv-tiket tq-${lay}${th.c.dark?' tq-dk':''}" style="${tkV(th.c)}">${tkTix(o,th,L,false,guest,tag,attr)}</div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+tkV(th.c);el.classList.toggle('tq-dk',!!th.c.dark);el.classList.toggle('tq-en',o.lang==='en');
    const sc=$('.scroller',el),pg=$('.pg-tiket',el);
    K.secs(el).forEach(s=>s.removeAttribute('data-gate'));
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which ticket
  themes:[
    // [key, name, desc, lay, ground, paper, ink, accent, red, dark, show]
    ['laut','Laut','A white boarding pass with a navy band.','pas','#d5dbe3','#fbfaf7','#1c2433','#1d2b4a','#a3343a',0,1],
    ['merah','Merah','A buff railway ticket printed in burgundy.','kereta','#d8ccb8','#f1e4c8','#3a2118','#7a1b29','#7a1b29',0,1],
    ['hutan','Hutan','A pale green railway ticket in forest ink.','kereta','#cfd8c8','#e3ead6','#1f3328','#2c5a43','#8a2f2a'],
    ['malam','Malam','A black boarding pass printed in gold.','pas','#0e0e10','#1e1e22','#ece5d6','#c9a75e','#d98a7a',1,1],
    ['jambu','Jambu','A white boarding pass with a rose band.','pas','#ead9d6','#fdf9f7','#3a2228','#9b4a5e','#9b4a5e'],
    ['langit','Langit','A white boarding pass with a sky-blue band.','pas','#d9e3ec','#fbfcfd','#1c2a3a','#2f5a85','#a3343a',0,1],
    ['terakota','Terakota','A sand railway ticket in clay ink.','kereta','#dccbb8','#f3e5d0','#3b2218','#a24f33','#a24f33'],
    ['sage','Sage','A white boarding pass with a sage band.','pas','#dcdfd3','#fbfbf7','#262c22','#4f5d47','#8a3a2a'],
    ['champagne','Champagne','An ivory boarding pass with a bronze band.','pas','#e4dccd','#fcf9f2','#2e2618','#6e542b','#8a3a2a'],
    ['ungu','Ungu','A plum boarding pass printed in pale gold.','pas','#1b1219','#2e1b2a','#f0e4ea','#d6b77a','#e0a0a8',1],
    ['zamrud','Zamrud','A deep green railway ticket printed in gold.','kereta','#0a1712','#133a2b','#f0e7cf','#d2b06a','#e3c27a',1,1],
    ['mauve','Mauve','A pink railway ticket in wine ink.','kereta','#dccbcb','#f2e1df','#3a1f28','#6e2a3e','#6e2a3e'],
    ['pic','Pic','A peach railway ticket in olive ink.','kereta','#e6d3c4','#f8e6d6','#2f2a1e','#4f5d47','#a55a3b'],
    ['kunyit','Kunyit','A turmeric railway ticket in navy ink.','kereta','#dcc58f','#f3dfa6','#1d2433','#1d2b4a','#a24a22'],
    ['lavender','Lavender','A white boarding pass with a violet band.','pas','#dedbea','#fcfbfe','#26223a','#5f53a0','#a3343a'],
    ['karang','Karang','A white boarding pass with a teal band.','pas','#ebd8cd','#fdfaf7','#16302f','#0f6b6b','#c4553e'],
    ['pandan','Pandan','A cream railway ticket in pandan ink.','kereta','#d9d4bd','#f3eed8','#16301f','#0d4a32','#8a2f2a'],
    ['kopi','Kopi','A coffee railway ticket printed in cream.','kereta','#16100c','#3b2a20','#f1e6d4','#e0c79c','#e8b48a',1],
    ['hujan','Hujan','A slate boarding pass printed in silver.','pas','#10161d','#25313e','#e6ecf2','#b9c7d6','#e8a0a0',1],
    ['fajar','Fajar','A white boarding pass with a dawn-pink band.','pas','#efd9d0','#fdf9f6','#3a1f2a','#a3465f','#a3465f'],
  ].map(([k,n,desc,lay,ground,sheet,ink,accent,red,dark,show])=>({k,n,desc,c:{lay,...(show?{show:1}:{}),dark:dark?1:0,ground,sheet,ink,accent,red,gold:accent,cover:accent,pagefg:dark?'#ece6da':'#26262a'}}))});
