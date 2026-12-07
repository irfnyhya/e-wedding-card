/* telegram (batch 2 redesign): the telegram form itself is the card, filling the screen. Printed in one ink on buff paper,
   in a double-ruled border; the message typed by the office in Special Elite. Two layouts, each light and dark:
     pita    the classic form: masthead, the office boxes, "Kepada", then the message as teleprinter tape strips pasted
             on, each phrase ending in STOP, the couple on two larger strips; a rubber date stamp struck across.
     borang  the form filled in on the typewriter: a left-set masthead with its number box, then ruled bilingual fields
             (Kepada / To, Perkara / Subject, Pengantin, Tarikh, Masa, Tempat) typed straight onto the lines.
   Opening: the form is drawn down and away, like a sheet pulled from the machine.
   Skin: each section a small telegram form in a printed double rule, its heading a typed tape strip ending in STOP. */
let tlgN=0;
const tlgD=o=>{const d=new Date((o.date||'2026-12-19')+'T00:00:00');return isNaN(d)?new Date('2026-12-19T00:00:00'):d};
const tlgLay=th=>th.c.lay||'pita';
const tlgDark=c=>parseInt(c.ground.slice(1,3),16)<128;
const tlgV=c=>`--tpbl:${tlgDark(c)?'multiply':'soft-light'};--tprint:${c.print};--ttape:${c.tape};--ttyped:${c.typed};--ttype2:${c.type2||c.typed};--tstamp:${c.stamp};--tsblend:${tlgDark(c)?'normal':'multiply'}`;
// the office of origin: the town in the address, else the venue's town
const tlgOffice=o=>String(o.address||'').split(',').map(s=>s.replace(/\d{5}/,'').trim()).filter(Boolean).slice(-2,-1)[0]||'Kuala Lumpur';
const tlgNo=o=>fmtShort(o.date||'2026-12-19').split('.').slice(0,2).join('');
// a rubber date stamp: double ring, wording round the ring, the date across the middle; inked unevenly
function tlgStamp(o,L){const u=++tlgN,d=tlgD(o),[n1,n2]=coverNames(o),en=o.lang==='en';
  const dd=String(d.getDate()).padStart(2,'0'),mm=String(MONTHS[o.lang][d.getMonth()]||'').slice(0,3).toUpperCase(),yy=d.getFullYear();
  const ring=`${String(ev(o,L)).replace(/<[^>]*>/g,'')} · ${n1} ${en?'and':'dan'} ${n2} · `.toUpperCase();
  return `<svg class="tlg-stamp" viewBox="0 0 120 120" aria-hidden="true"><defs>
    <filter id="tlgs${u}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="${u*7}" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" result="d"/>
      <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="${u*3}" result="m"/>
      <feColorMatrix in="m" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 2.15" result="ma"/>
      <feComposite in="d" in2="ma" operator="in"/></filter>
    <path id="tlgr${u}" d="M60 60m-41 0a41 41 0 1 1 82 0a41 41 0 1 1 -82 0"/></defs>
    <g filter="url(#tlgs${u})" fill="currentColor" stroke="currentColor">
      <circle cx="60" cy="60" r="55" fill="none" stroke-width="2.2"/><circle cx="60" cy="60" r="50" fill="none" stroke-width=".9"/><circle cx="60" cy="60" r="32" fill="none" stroke-width=".9"/>
      <text font-family="'Old Standard TT',serif" font-size="9.4" letter-spacing="1.2" stroke="none"><textPath href="#tlgr${u}" textLength="252" lengthAdjust="spacingAndGlyphs">${esc(ring)}</textPath></text>
      <path d="M30 51h60M30 69h60" stroke-width=".9"/>
      <text x="60" y="47" text-anchor="middle" font-family="'Special Elite',monospace" font-size="8" stroke="none" letter-spacing="1.5">${yy}</text>
      <text x="60" y="65.5" text-anchor="middle" font-family="'Special Elite',monospace" font-size="15" stroke="none" letter-spacing=".5">${dd} ${esc(mm)}</text>
      <text x="60" y="81" text-anchor="middle" font-family="'Old Standard TT',serif" font-size="6.6" stroke="none" letter-spacing="1.6">${en?'RECEIVED':'DITERIMA'}</text>
    </g></svg>`}
const tlgStop='<em> stop</em>';
// long names: the typed names step down so each stays on its own line (cap = characters that fit at full size)
const tlgNs=(n1,n2,cap)=>{const L=Math.max(String(n1).length,String(n2).length+4);return Math.min(1,Math.max(.55,cap/L)).toFixed(2)};
const tlgNames=(o,n1,n2,tagN,cap=14)=>`<${tagN} class="tlg-names" style="--tns:${tlgNs(n1,n2,cap)}"><span class="tlg-nm">${esc(n1)}</span><span class="tlg-nm"><i>${o.lang==='en'?'and':'dan'}</i> ${esc(n2)}</span></${tagN}>`;
// the printed label of a field, Malay over English (or English over Malay)
const tlgLab=(o,ms,en)=>`<i class="tlg-lb">${o.lang==='en'?en:ms}<small>${o.lang==='en'?ms:en}</small></i>`;
const tlgMast=(o,lay)=>{const en=o.lang==='en',org=en?'Posts &amp; Telegraphs':'Pos dan Telegraf';
  return lay==='borang'
    ?`<div class="tlg-mast"><div class="tlg-mt"><small>${org}</small><b>Telegram</b></div><div class="tlg-nobox"><span><i>No.</i>${esc(tlgNo(o))}</span><span><i>${en?'Class':'Kelas'}</i>${en?'Urgent':'Segera'}</span></div></div>`
    :`<div class="tlg-mast"><div class="tlg-mr"><span>${org}</span><span>No. ${esc(tlgNo(o))}</span></div><b>Telegram</b></div>`};
const tlgBoxes=(o)=>{const en=o.lang==='en',d=tlgD(o),words=7+String(o.venue||'').split(/\s+/).length;
  return `<div class="tlg-boxes"><span><i>${en?'Office of origin':'Pejabat asal'}</i>${esc(tlgOffice(o))}</span><span><i>${en?'Words':'Perkataan'}</i>${words}</span><span><i>${en?'Handed in':'Diserah'}</i>${esc(fmtShort(o.date||'').replace(/\.(\d\d)(\d\d)$/,'.$2'))}</span></div>`};

/* pita: the message as tape strips */
function tlgPita(o,L,n1,n2,tagN,pg){const en=o.lang==='en',d=tlgD(o),tm=pg?timeRange(o.start,o.end,o.lang):(o.start?esc(fmtTime(o.start,o.lang)):''),r=[-.6,.45,-.3,.5,-.4];
  const strip=(t,i,cls='')=>`<span class="tlg-strip${cls}" style="--r:${r[i%5]}deg">${t}${tlgStop}</span>`;
  return `<div class="tlg-msg${pg?' reveal d1':''}">
    ${strip(ev(o,L),0,' ev')}
    <div class="tlg-big" style="--r:.35deg">${tlgNames(o,n1,n2,tagN)}<span class="tlg-strip nm-stop" style="--r:-.5deg">${en?'to wed':'bernikah'}${tlgStop}</span></div>
    ${strip(esc(fmtDate(o.date,o.lang)),1)}
    ${strip(`${tm?tm+' ':''}${en?'at ':'di '}${esc(o.venue||'')}`,2)}
    ${pg&&o.address?strip(esc(o.address),3,' ad'):''}
    ${pg&&o.hijri?strip(esc(o.hijri),4):''}</div>`}
/* borang: typed onto ruled fields */
function tlgBorang(o,L,n1,n2,tagN,pg,guest){const en=o.lang==='en',d=tlgD(o),tm=pg?timeRange(o.start,o.end,o.lang):(o.start?esc(fmtTime(o.start,o.lang)):'');
  const f=(ms,e,v,cls='')=>`<div class="tlg-f${cls}">${tlgLab(o,ms,e)}<span>${v}</span></div>`;
  return `<div class="tlg-msg${pg?' reveal d1':''}">
    ${pg?'':f('Kepada','To',esc(guest||(en?'Our honoured guest':'Tetamu yang dihormati')),' to')}
    ${f('Perkara','Subject',ev(o,L))}
    <div class="tlg-f nm">${tlgLab(o,'Pengantin','The couple')}${tlgNames(o,n1,n2,tagN,11)}</div>
    ${f('Tarikh','Date',esc(fmtDate(o.date,o.lang)))}
    ${tm?f('Masa','Time',tm):''}
    ${f('Tempat','Place',esc(o.venue||'')+(pg&&o.address?`<small>${esc(o.address)}</small>`:''))}
    ${f('Berita','Message',en?'Please come<em> stop</em> bring your prayers<em> stop</em>':'Sila hadir<em> stop</em> iringi dengan doa<em> stop</em>',' msg')}</div>`}
const tlgTo=(o,L,guest)=>`<div class="tlg-to"><i class="tlg-lb">${guest?L.dear:(o.lang==='en'?'To':'Kepada')}</i><span>${esc(guest||(o.lang==='en'?'Our honoured guest':'Tetamu yang dihormati'))}</span></div>`;

FAMILY({key:'telegram',name:'Telegram',meaning:'Telegram form',
  blurb:'The invitation as an old telegram form, the message typed on tape strips or onto its ruled lines and stamped.',
  fonts:{d:"'Old Standard TT', serif",s:"'Special Elite', monospace",b:"'Old Standard TT', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=tlgLay(th);
    return `<section class="page pg-telegram tlg-${lay}" style="${tlgV(th.c)}">
      <div class="tlg-fold"><div class="tlg-form">
        <div class="reveal">${tlgMast(o,lay)}${lay==='pita'?tlgBoxes(o):''}</div>
        ${lay==='pita'?tlgPita(o,L,n1,n2,'h1',1):tlgBorang(o,L,n1,n2,'h1',1,'')}
        ${tlgStamp(o,L)}
        <a class="tlg-btn reveal d2" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></div>
      <div class="tlg-more">${o.bismillah?'<p class="tlg-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}</div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=tlgLay(th);
    return `<div class="cover cv-telegram tlg-${lay}" style="${tlgV(th.c)}"><div class="tlg-form">
      <div class="tlg-head">${tlgMast(o,lay)}${lay==='pita'?tlgBoxes(o)+tlgTo(o,L,guest):''}</div>
      ${lay==='pita'?tlgPita(o,L,n1,n2,'p',0):tlgBorang(o,L,n1,n2,'p',0,guest)}
      ${tlgStamp(o,L)}
      <div class="tlg-foot"><${tag} class="tlg-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}><span class="tlg-fine">${en?'Form T.1':'Borang T.1'}</span></div></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+tlgV(th.c);const sc=$('.scroller',el),pg=$('.pg-telegram',el);
    const ph=$('.couple-ph.front',el),more=$('.tlg-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // the same ids as before so published cards keep working; lay = which of the two layouts.
  // print = the form's printed ink, tape = the paper strips, typed = the typewriter ink, stamp = the rubber stamp
  themes:[
    {k:'gading',n:'Gading',desc:'Buff form, red print, typed tape strips',c:{show:1,lay:'pita',ground:'#efe5cc',sheet:'#f8f2e2',ink:'#2a2620',accent:'#9a2230',gold:'#a8834a',pagefg:'#2a2620',print:'#9a2230',tape:'#fbf8ef',typed:'#24211d',stamp:'#9a2230'}},
    {k:'nila',n:'Nila',desc:'Navy form in gold print, typed in cream',c:{show:1,lay:'borang',ground:'#1c2641',sheet:'#f6efdf',ink:'#1f2433',accent:'#22355f',gold:'#c4a35e',pagefg:'#ece4d2',print:'#cdb27a',tape:'#f3ead6',typed:'#f1e9d6',stamp:'#e58a7c'}},
    {k:'marun',n:'Marun',desc:'Maroon form, gold print, cream tape strips',c:{show:1,lay:'pita',ground:'#3d151c',sheet:'#f7efe1',ink:'#2d1d1c',accent:'#7a1b29',gold:'#c9a25e',pagefg:'#f1e3d2',print:'#d4b06e',tape:'#f5ead6',typed:'#2a1d1b',stamp:'#e9b6a0'}},
    {k:'zamrud',n:'Zamrud',desc:'Pale green form printed in green, typed in black',c:{show:1,lay:'borang',ground:'#e6ebdb',sheet:'#f5f6ec',ink:'#1f2a24',accent:'#1f4f3d',gold:'#9c8a52',pagefg:'#1f2a24',print:'#2a5a45',tape:'#fbfcf6',typed:'#1d211e',stamp:'#9a2230'}},
    {k:'jambu',n:'Merah Jambu',desc:'Pink form, rose print, typed tape strips',c:{lay:'pita',ground:'#f2ddd5',sheet:'#fbf3ea',ink:'#3a2a2a',accent:'#94394f',gold:'#b38d62',pagefg:'#3a2a2a',print:'#94394f',tape:'#fdf8f2',typed:'#2b2222',stamp:'#94394f'}},
    {k:'sage',n:'Sage',desc:'Sage form, typed in black, red stamp',c:{lay:'borang',ground:'#e1e4d3',sheet:'#f7f3e6',ink:'#2c3027',accent:'#3f5a3c',gold:'#a48d55',pagefg:'#2c3027',print:'#45603f',tape:'#fbfaf2',typed:'#22251f',stamp:'#9a2230'}},
    {k:'hitam',n:'Hitam',desc:'Black form, gold print, cream tape strips',c:{lay:'pita',ground:'#1a1918',sheet:'#f4eddd',ink:'#1b1916',accent:'#1b1916',gold:'#c9a35e',pagefg:'#ece4d4',print:'#cfae66',tape:'#f2ead8',typed:'#1d1b18',stamp:'#f2998a'}},
    {k:'terakota',n:'Terakota',desc:'Rust form in pale print, typed in cream',c:{lay:'borang',ground:'#5b2818',sheet:'#f7eee0',ink:'#33261f',accent:'#8e3f1f',gold:'#d4a46a',pagefg:'#f3e3d0',print:'#ebc392',tape:'#f5e9d6',typed:'#f6e9d6',stamp:'#f2c3a0'}},
  ]});
