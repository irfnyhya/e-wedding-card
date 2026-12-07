/* tipografi (round 12): a typographer's card. One type family, Bodoni Moda, used across its optical sizes, set on a
   six-column grid with hairline rules and no ornament. The type is the whole design. Three layouts (th.c.lay):
     poster   names-led: the names set as large as the measure allows, roman with an italic ampersand, over a ruled date line;
     tarikh   date-led: the day and month split huge (19 above, 12 below), the names in italic beside a small boxed side note;
     kolum    editorial: the two initials set as a type specimen between cap-height and baseline rules, then a ruled table.
   Cover: tap "Buka jemputan" and the printed sheet is lifted off the pad.
   Page: the counterpart of each cover (the date large under a names poster, the names large under a date cover,
   a pull quote for the editorial page), then a ruled table and two text links.
   Skin: one long printed page, numbered sections, hairlines only, square buttons. */
needFont('Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700');
const tyRoman=n=>{const m=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let s='';for(const [v,r] of m)while(n>=v){s+=r;n-=v}return s};
const tyDate=o=>{const m=String(o.date||'').match(/^(\d{4})-(\d{2})-(\d{2})/),lg=o.lang==='en'?'en':'ms';
  if(!m)return {day:'',dd:'',mm:'',yr:'',mon:'',wd:'',y:2026,mo:1};const d=new Date(+m[1],m[2]-1,+m[3]);
  return {day:String(d.getDate()),dd:m[3],mm:m[2],yr:m[1],mon:MONTHS[lg][d.getMonth()],wd:DAYS[lg][d.getDay()],y:+m[1],mo:d.getMonth()+1}};
// estimated set width (in em) of a name in Bodoni: capitals are wide, spaces narrow; roman runs about 8% wider than italic
const tyEm=(t,k=1)=>k*[...String(t)].reduce((w,ch)=>w+(ch===' '?.26:/[MW]/.test(ch)?.95:/[A-Z]/.test(ch)?.7:/[mw]/.test(ch)?.78:/[ijlt.,']/.test(ch)?.3:.5),0);
// names as large as the measure allows: budget = usable width in cqi, extra = em added to the second line, k = width factor
const tySize=(o,max,budget,extra=0,k=1)=>{const [a,b]=coverNames(o);return Math.max(7,Math.min(max,budget/Math.max(2.4,tyEm(a,k),tyEm(b,k)+extra*k))).toFixed(1)+'cqi'};
// poster: each line set to fill the measure on its own, as a wood-type poster is
const tyFit=(t,extra)=>Math.max(7,Math.min(30,84/(tyEm(t,1.08)+extra)));
// ...but neither line more than 1.4x the other, so a short name does not dwarf a long one
const tyPair=(a,b)=>{let x=tyFit(a,0),y=tyFit(b,.62);x=Math.min(x,y*1.4);y=Math.min(y,x*1.4);return [x.toFixed(1),y.toFixed(1)]};
const tyLay=th=>th.c.lay||'poster';
const tyBar=(l,r,cls='')=>`<div class="ty-bar${cls}"><span>${l}</span><span>${r}</span></div>`;
const tyBtn=(o,tag,attr)=>`<${tag} class="ty-open" ${attr}>${o.lang==='en'?'Open the invitation':'Buka jemputan'}<i>→</i></${tag}>`;
const tyFoot=(o,L,guest,tag,attr)=>`<div class="ty-foot">${guest?`<p class="ty-to"><small>${L.dear}</small>${esc(guest)}</p>`:''}${tyBtn(o,tag,attr)}</div>`;
const tyAmp=o=>o.lang==='en'?'and':'dan';
// the ruled table: label in the first grid column, the entry across the rest
const tyTable=(o,rows)=>`<dl class="ty-dl">${rows.filter(r=>r[1]).map(([k,v,x])=>`<div><dt>${k}</dt><dd>${v}${x?`<em>${x}</em>`:''}</dd></div>`).join('')}</dl>`;
const tyRows=(o,L,full)=>{const en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang);
  return [[en?'Date':'Tarikh',esc(fmtDate(o.date,o.lang)),full&&o.hijri?esc(o.hijri):''],[en?'Time':'Masa',full?tm:esc(fmtTime(o.start,o.lang))],[en?'Venue':'Tempat',esc(o.venue||''),full&&o.address?esc(o.address):'']]};

FAMILY({key:'tipografi',name:'Tipografi',meaning:"Typographer's card",
  blurb:'One Bodoni set three ways on a ruled grid: the names as a poster, the date split large, or an editorial page with a table.',
  fonts:{d:"'Bodoni Moda', serif",s:"'Bodoni Moda', serif",b:"'Bodoni Moda', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',d=tyDate(o),lay=tyLay(th);
    const bis=o.bismillah?'<p class="ty-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':'';
    let hero;
    if(lay==='poster')hero=`<p class="ty-k kicker reveal">${ev(o,L)}</p>
        <h1 class="ty-pn reveal d1" style="font-size:${tySize(o,15,80,1.2)}"><span>${esc(n1)}</span><span><i>&amp;</i>${esc(n2)}</span></h1>
        <div class="ty-big reveal d2"><b>${esc(d.day)}</b><div><span>${esc(d.mon)} ${esc(d.yr)}</span>${d.wd?`<span>${esc(d.wd)}${o.start?`, ${esc(fmtTime(o.start,o.lang))}`:''}</span>`:''}</div></div>
        ${o.venue?`<p class="ty-ven reveal d2">${esc(o.venue)}</p>`:''}`;
    else if(lay==='tarikh')hero=`<p class="ty-k kicker reveal">${ev(o,L)}</p>
        <h1 class="ty-pn ty-it reveal d1" style="font-size:${tySize(o,19,82,1)}"><span>${esc(n1)}</span><span><i>&amp;</i>${esc(n2)}</span></h1>
        <div class="reveal d2">${tyTable(o,tyRows(o,L,1))}</div>`;
    else hero=`<p class="ty-k kicker reveal">${ev(o,L)}</p>
        <h1 class="ty-pn ty-line reveal d1" style="font-size:${tySize(o,11,80,1.4)}"><span>${esc(n1)}</span> <span><i>${tyAmp(o)}</i>${esc(n2)}</span></h1>
        <blockquote class="ty-q reveal d2"><p>${en?'And among His signs is that He created for you spouses from among yourselves, that you may find tranquillity in them.':'Dan di antara tanda-tanda kebesaran-Nya, Dia menciptakan untukmu pasangan dari jenismu sendiri, supaya kamu merasa tenteram kepadanya.'}</p><cite>Ar-Rum, 30:21</cite></blockquote>
        <div class="reveal d2">${tyTable(o,tyRows(o,L,0))}</div>`;
    return `<section class="page pg-tipografi2 ty-${lay}" style="--lp:${th.c.lp}"><div class="ty-paper"></div>
      <div class="ty-pg">${tyBar(en?'Invitation':'Jemputan',tyRoman(d.y),' reveal')}${bis}${hero}
        <nav class="ty-links reveal d3"><a data-go="when" href="#">${en?'Event details':'Butiran majlis'}<i>→</i></a>${o.x_rsvp?`<a data-go="rsvp" href="#">${en?'Reply (RSVP)':'Sahkan kehadiran'}<i>→</i></a>`:''}</nav>
      </div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',d=tyDate(o),lay=tyLay(th);let body;
    // long names leave no room beside the note: the names take the full measure and the note runs as one line under them
    const pf=tyPair(n1,n2);
    const wide=lay==='tarikh'&&52/Math.max(2.4,tyEm(n1),tyEm(n2)+1)<10.5;
    if(lay==='tarikh')body=`${tyBar(ev(o,L),esc(d.yr))}
      <div class="ty-dt" aria-label="${esc(fmtDate(o.date,o.lang))}"><b class="d">${esc(d.dd)}</b><span class="ty-dash"></span><b class="m">${esc(d.mm)}</b></div>
      <div class="ty-row${wide?' ty-wide':''}">
        <div class="ty-nmw"><p class="ty-nm ty-it" style="font-size:${wide?tySize(o,11,82,1):tySize(o,13.5,50,1)}"><span class="a">${esc(n1)}</span><span class="b"><i>&amp;</i>${esc(n2)}</span></p></div>
        <div class="ty-note"><small>${esc(d.wd)}</small><b>${esc(d.day)} ${esc(d.mon)}</b>${o.start?`<span>${esc(fmtTime(o.start,o.lang))}</span>`:''}</div></div>
      ${o.venue?`<p class="ty-vn"><small>${en?'Venue':'Tempat'}</small>${esc(o.venue)}</p>`:''}`;
    else if(lay==='kolum'){const [i1,i2]=K.initials(o);body=`<div class="ty-mast"><span>N<sup>o</sup> ${esc(d.dd)}</span><span>${ev(o,L)}</span><span>${tyRoman(d.mo)} · ${tyRoman(d.y)}</span></div>
      <div class="ty-plate"><span class="ty-gl" style="font-size:${Math.min(50,88/(tyEm(i1)+tyEm(i2)+.38)).toFixed(1)}cqi"><span class="i1">${esc(i1)}</span><i>&amp;</i><span class="i2">${esc(i2)}</span></span></div>
      <p class="ty-nm ty-line" style="font-size:${tySize(o,10,78,1.6)}"><span class="a">${esc(n1)}</span> <span class="b"><i>${tyAmp(o)}</i>${esc(n2)}</span></p>
      ${tyTable(o,tyRows(o,L,0))}`}
    else body=`${tyBar(ev(o,L),`${esc(d.dd)}.${esc(d.mm)}.${esc(d.yr)}`)}
      <p class="ty-lede">${en?'With joy, we invite you and your family to celebrate our wedding day.':'Dengan penuh kesyukuran, kami menjemput tuan dan puan sekeluarga meraikan hari bahagia kami.'}</p>
      <div class="ty-hero"><p class="ty-nm"><span class="a" style="font-size:${pf[0]}cqi">${esc(n1)}</span><span class="b" style="font-size:${pf[1]}cqi"><i>&amp;</i>${esc(n2)}</span></p></div>
      <div class="ty-meta"><div><small>${en?'Date':'Tarikh'}</small>${esc(d.wd)}${d.wd?', ':''}${esc(d.day)} ${esc(d.mon)} ${esc(d.yr)}</div><div><small>${en?'Time':'Masa'}</small>${esc(fmtTime(o.start,o.lang))}</div>${o.venue?`<div class="w"><small>${en?'Venue':'Tempat'}</small>${esc(o.venue)}</div>`:''}</div>`;
    return `<div class="cover cv-tipografi2 ty-${lay}" style="--lp:${th.c.lp}"><div class="ty-sheet"><div class="ty-paper"></div>${body}${tyFoot(o,L,guest,tag,attr)}</div></div>`},
  skin(el,o,th,L){const sc=$('.scroller',el);el.style.setProperty('--lp',th.c.lp);el.style.setProperty('--tyline',th.c.line);
    K.secs(el).forEach((s,i)=>s.dataset.no=String(i+1).padStart(2,'0'));
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the three layouts, show = shown in the gallery
  themes:[
    ['gading','Gading','Names poster in black ink on ivory.','poster','#f3eee4','#1a1816','#1a1816',0,1],
    ['arang','Arang','Names poster in ivory on charcoal.','poster','#1f1e1c','#efe9df','#d9c7a6',1,1],
    ['cili','Cili','Names poster with a chilli-red ampersand.','poster','#f6efe4','#1f1a17','#b3261e'],
    ['mauve','Mauve','Names poster with a mauve ampersand.','poster','#f4ecec','#2a2024','#6e4a5a'],
    ['fajar','Fajar','Names poster on dawn pink.','poster','#fdf3ec','#2a1e22','#a3465f'],
    ['lavender','Lavender','Names poster on lilac white.','poster','#f6f4fa','#22202e','#6f62a8'],
    ['marun','Marun','Names poster in maroon on blush.','poster','#f3e4e0','#2a1a1c','#6b1a2a'],
    ['kobalt','Kobalt','The date split large, cobalt on white.','tarikh','#f7f7f4','#16182a','#2341a8',0,1],
    ['zamrud','Zamrud','The date split large, gold on emerald.','tarikh','#0f3d2e','#eee9da','#d8b46a',1,1],
    ['terakota','Terakota','The date split large, terracotta on sand.','tarikh','#f5ece2','#2a201b','#b5593b'],
    ['kunyit','Kunyit','The date split large, turmeric on cream.','tarikh','#f7f0e1','#2a201b','#a24a22'],
    ['pic','Pic','The date split large, peach-brown on cream.','tarikh','#fcf4ed','#2a201b','#b4603f'],
    ['karang','Karang','The date split large, teal on coral white.','tarikh','#fcf5ef','#1d2626','#0f6b6b'],
    ['pandan','Pandan','The date split large, pandan on cream.','tarikh','#f6f1e2','#1d2620','#0d4a32'],
    ['zaitun','Zaitun','Editorial page in olive on putty.','kolum','#e6e3d6','#262a1c','#4a5630',0,1],
    ['batu','Batu','Editorial page in ivory on dark stone.','kolum','#3f3a36','#f4efe6','#e2cfae',1,1],
    ['sage','Sage','Editorial page in sage on chalk.','kolum','#f2f1ea','#262b22','#5c6b51'],
    ['biru-lembut','Biru Lembut','Editorial page in dusty blue on white.','kolum','#f6f7f8','#1e2632','#4d6584'],
    ['champagne','Champagne','Editorial page in cocoa on champagne.','kolum','#d6c4a1','#2a2018','#5e3f30'],
    ['kopi','Kopi','Editorial page in coffee on latte.','kolum','#f7efe4','#2a201b','#6b4a3a'],
    ['hujan','Hujan','Editorial page in rain blue on white.','kolum','#f4f6f8','#1e2632','#3a5570'],
  ].map(([k,n,desc,lay,ground,ink,accent,dark,show])=>({k,n,desc,c:{lay,...(show?{show:1}:{}),ground,sheet:ground,ink,accent,gold:accent,pagefg:ink,cover:accent,dark:dark?1:0,
    line:dark?'rgba(255,255,255,.2)':'rgba(30,25,20,.18)',lp:dark?'rgba(0,0,0,.28)':'rgba(255,255,255,.55)'}}))});
