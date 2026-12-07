/* monoline ("Moden", round 13): a modern minimal card drawn with one continuous hairline. The card is the screen: plain
   cotton stock, a single line in one ink that enters from the edge of the card, makes the one figure of the design and
   ends where the pen lifts (a small dot). Type is Instrument Serif for the names and Manrope for everything else.
   Three layouts (th.c.lay), each in light and dark stock:
     garis    the line runs in from the left edge and makes two linked loops across the head of the card; the names flush
              left below, the event and date as a two-column caption;
     bulat    the line drops from the top edge, draws one circle round the names, then runs on down between the date and the venue;
     gerbang  the line runs along the floor of the card and rises into an arched window (two hairlines) that holds the names.
   Cover: tap "Buka jemputan"; the line withdraws along its own path and the card fades (1.2 s).
   Page: the same composition as the first screen, the line drawn back in; below, the couple photo and the details hung
   on a vertical line with a dot at each stop.
   Skin: cotton sheets ruled by one hairline, headings in the serif under a small loop of the line, details as stops on a line. */
needFont('Instrument+Serif:ital@0;1');
needFont('Manrope:wght@300;400;500;600');
const mdF=v=>(+v).toFixed(1);
const mdLay=th=>th.c.lay||'garis';
const mdDate=o=>{const m=String(o.date||'').match(/^(\d{4})-(\d{2})-(\d{2})/),lg=o.lang==='en'?'en':'ms';if(!m)return null;
  const d=new Date(+m[1],m[2]-1,+m[3]);return {dd:m[3],mm:m[2],yy:m[1],day:d.getDate(),mon:MONTHS[lg][d.getMonth()],wd:DAYS[lg][d.getDay()]}};
// set width (em) of a name in Instrument Serif, a narrow face
const mdEm=t=>[...String(t)].reduce((w,c)=>w+(c===' '?.24:/[MW]/.test(c)?.82:/[A-Z]/.test(c)?.6:/[mw]/.test(c)?.68:/[ijlft.,']/.test(c)?.27:.45),0);
const mdSz=(o,max,budget,extra=0,min=7)=>{const [a,b]=coverNames(o);return Math.max(min,Math.min(max,budget/Math.max(2.2,mdEm(a),mdEm(b)+extra))).toFixed(1)+'cqi'};

/* garis: two linked loops of one line (a prolate trochoid, x = t - 6 sin t, y = 1 - 6 cos t), entering from the left
   edge, ending in the pen's dot near the right margin */
const mdLoops=(()=>{const P=[];for(let i=0;i<=360;i++){const t=-Math.PI+i*4*Math.PI/360;P.push([200+(t-6*Math.sin(t)-Math.PI)*19,20+(6-6*Math.cos(t))*16])}
  const e=P[P.length-1];
  return `<svg class="mdn-art mdn-loops" viewBox="0 0 400 232" aria-hidden="true"><path class="mdn-draw" pathLength="1" d="M-80 ${mdF(P[0][1])}L${P.map(p=>mdF(p[0])+' '+mdF(p[1])).join(' ')}L368 ${mdF(e[1])}"/><circle class="mdn-dot" cx="368" cy="${mdF(e[1])}" r="3.4"/></svg>`})();
/* bulat: the circle the line draws round the names (two hairlines and the pen's dot where the thread joins) */
const mdRing=`<svg class="mdn-art" viewBox="0 0 100 100" aria-hidden="true"><circle class="mdn-tint" cx="50" cy="50" r="49.4"/>
  <path class="mdn-draw" pathLength="1" d="M50 .6A49.4 49.4 0 1 1 49.99 .6" style="stroke-width:.36"/>
  <circle class="mdn-fine" cx="50" cy="50" r="47.2" style="stroke-width:.16"/><circle class="mdn-dot" cx="50" cy=".6" r="1.25"/></svg>`;
/* gerbang: an arched window, 70 x 113, two hairlines, the floor line drawn by css */
const mdArch=`<svg class="mdn-art" viewBox="0 0 70 113" preserveAspectRatio="none" aria-hidden="true"><path class="mdn-tint" d="M.3 113V35A34.7 34.7 0 0 1 69.7 35V113Z"/>
  <path class="mdn-draw" pathLength="1" d="M.3 113V35A34.7 34.7 0 0 1 69.7 35V113" style="stroke-width:.28"/>
  <path class="mdn-fine" d="M2.9 113V35.4A32.1 32.1 0 0 1 67.1 35.4V113" style="stroke-width:.14"/><circle class="mdn-dot" cx="35" cy=".3" r=".95"/></svg>`;
/* a small loop of the line for the skin's headings */
const mdLoop1=K.uri(`<svg ${NS} viewBox="0 0 64 30"><path d="M0 26.5${(()=>{let s='';for(let i=0;i<=80;i++){const t=-Math.PI+i*2*Math.PI/80;s+=`L${mdF(32+(t-2.6*Math.sin(t))*4.2)} ${mdF(3.5+(2.6-2.6*Math.cos(t))*4.4)}`}return s})()}L64 26.5" fill="none" stroke="#000" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`);

const mdNames=(o,tagN,size)=>{const [n1,n2]=coverNames(o);return `<${tagN} class="mdn-names" style="--nfs:${size};font-size:var(--nfs)"><span>${esc(n1)}</span><span class="mdn-n2"><i>&amp;</i> ${esc(n2)}</span></${tagN}>`};
const mdV=c=>`--mln:${c.ln};--mdot:${c.dot||c.accent};--mmut:${c.mut}`;

/* the composition, shared by the cover and the page */
function mdBody(o,L,lay,tagN){const en=o.lang==='en',d=mdDate(o),dt=d?`${esc(d.wd)}, ${d.day} ${esc(d.mon)} ${d.yy}`:esc(fmtDate(o.date,o.lang)),tm=o.start?esc(fmtTime(o.start,o.lang)):'';
  if(lay==='bulat')return `<div class="mdn-ring">${mdRing}<div class="mdn-in"><p class="mdn-ev">${ev(o,L)}</p>${mdNames(o,tagN,mdSz(o,15,64,.6,5))}</div></div>
    <div class="mdn-stem"><p>${d?`${esc(d.wd)}<b>${d.day} ${esc(d.mon)} ${d.yy}</b>`:dt}</p><i></i><p>${o.venue?`${tm||(en?'Venue':'Tempat')}<b>${esc(o.venue)}</b>`:''}</p></div>`;
  if(lay==='gerbang')return `<div class="mdn-arch">${mdArch}<div class="mdn-in"><p class="mdn-ev">${ev(o,L)}</p>${mdNames(o,tagN,mdSz(o,15,60,.6,5))}<i class="mdn-tick"></i><p class="mdn-dd">${d?`${d.day} ${esc(d.mon)} ${d.yy}`:dt}</p></div></div>
    <div class="mdn-floor"><p>${d?esc(d.wd):''}${tm?`<b>${tm}</b>`:''}</p><p>${o.venue?`${en?'Venue':'Tempat'}<b>${esc(o.venue)}</b>`:''}</p></div>`;
  return `${mdLoops}${mdNames(o,tagN,mdSz(o,19,84,.75))}
    <div class="mdn-cap"><p class="mdn-ev">${ev(o,L)}</p><p class="mdn-when"><b>${dt}</b>${o.venue?`<span>${esc(o.venue)}</span>`:''}</p></div>`}
const mdOpen=(o,tag,attr)=>`<${tag} class="mdn-open" ${attr}><i></i>${o.lang==='en'?'Open invitation':'Buka jemputan'}<svg viewBox="0 0 48 10" aria-hidden="true"><path d="M0 5H47M42 1 47 5 42 9"/></svg></${tag}>`;

FAMILY({key:'monoline',name:'Moden',meaning:'One continuous line',
  blurb:'A plain cotton card with one fine line drawn across it: two loops, a circle or an arch round your names.',
  fonts:{d:"'Manrope', sans-serif",s:"'Instrument Serif', serif",b:"'Manrope', sans-serif"},ms:1300,
  page(o,th,L){const en=o.lang==='en',lay=mdLay(th),tm=timeRange(o.start,o.end,o.lang),d=mdDate(o);
    return `<section class="page pg-monoline mdn-${lay}${th.c.dark?' mdn-dk':''}" style="${mdV(th.c)}">
      <div class="mdn-fold"><div class="mdn-body reveal">${mdBody(o,L,lay,'h1')}</div></div>
      <div class="mdn-more">
        ${o.bismillah?'<p class="mdn-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        ${o.hosts?`<p class="mdn-host"><span>${en?'Hosted by':'Majlis anjuran'}</span>${esc(o.hosts)}</p>`:''}
        <ol class="mdn-stops">
          <li><span>${en?'Date':'Tarikh'}</span><b>${esc(fmtDate(o.date,o.lang))}</b>${o.hijri?`<em>${esc(o.hijri)}</em>`:''}</li>
          ${tm?`<li><span>${en?'Time':'Masa'}</span><b>${tm}</b></li>`:''}
          ${o.venue?`<li><span>${en?'Venue':'Tempat'}</span><b>${esc(o.venue)}</b>${o.address?`<em>${esc(o.address)}</em>`:''}</li>`:''}
        </ol>
        <nav class="mdn-links"><a data-go="when" href="#">${en?'Event details':'Butiran majlis'}<svg viewBox="0 0 48 10" aria-hidden="true"><path d="M0 5H47M42 1 47 5 42 9"/></svg></a>${o.x_rsvp?`<a data-go="rsvp" href="#">RSVP<svg viewBox="0 0 48 10" aria-hidden="true"><path d="M0 5H47M42 1 47 5 42 9"/></svg></a>`:''}</nav>
      </div></section>`},
  cover(o,th,L,guest,tag,attr){const lay=mdLay(th);
    return `<div class="cover cv-monoline mdn-${lay}${th.c.dark?' mdn-dk':''}" style="${mdV(th.c)}">
      <div class="mdn-txt">${mdBody(o,L,lay,'p')}</div>
      <div class="mdn-foot">${guest?`<p class="mdn-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}${mdOpen(o,tag,attr)}</div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+mdV(th.c)+';--mloop:'+mdLoop1;el.classList.toggle('mdn-dk',!!th.c.dark);
    const sc=$('.scroller',el),pg=$('.pg-monoline',el),ph=$('.couple-ph.front',el),more=$('.mdn-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the three compositions
  themes:[
    {k:'kertas',n:'Kertas',desc:'White cotton, two loops in terracotta',c:{show:1,lay:'garis',ground:'#e9e4da',sheet:'#f8f5ef',ink:'#28241f',accent:'#28241f',gold:'#a3523a',pagefg:'#28241f',ln:'#a3523a',dot:'#a3523a',mut:'#6f665c'}},
    {k:'batu',n:'Batu',desc:'Slate, a circle in pale stone',c:{show:1,lay:'bulat',dark:1,ground:'#1f2225',sheet:'#2b2f33',ink:'#ecebe6',accent:'#f1efe9',gold:'#d6c7ab',pagefg:'#ecebe6',ln:'#d6c7ab',dot:'#d6c7ab',mut:'#a9a8a2'}},
    {k:'pasir',n:'Pasir',desc:'Sand, an arch in olive',c:{show:1,lay:'gerbang',ground:'#e2d7c4',sheet:'#f3ede2',ink:'#352c21',accent:'#352c21',gold:'#5f6034',pagefg:'#352c21',ln:'#5f6034',dot:'#5f6034',mut:'#71654f'}},
    {k:'sage',n:'Sage',desc:'Pale sage, a circle in forest green',c:{show:1,lay:'bulat',ground:'#d8ded0',sheet:'#eef1e8',ink:'#24301f',accent:'#24301f',gold:'#3c5a35',pagefg:'#24301f',ln:'#3c5a35',dot:'#3c5a35',mut:'#5c6855'}},
    {k:'biru',n:'Biru',desc:'Pale blue, two loops in navy',c:{lay:'garis',ground:'#dbe2e8',sheet:'#f1f4f7',ink:'#1d2836',accent:'#1d2836',gold:'#2a4a7a',pagefg:'#1d2836',ln:'#2a4a7a',dot:'#2a4a7a',mut:'#5b6878'}},
    {k:'jambu',n:'Jambu',desc:'Blush, an arch in berry',c:{lay:'gerbang',ground:'#ebdad3',sheet:'#f8efeb',ink:'#3c2a29',accent:'#3c2a29',gold:'#9c4257',pagefg:'#3c2a29',ln:'#9c4257',dot:'#9c4257',mut:'#7a6260'}},
    {k:'arang',n:'Arang',desc:'Charcoal, two loops in brass',c:{show:1,lay:'garis',dark:1,ground:'#161615',sheet:'#232322',ink:'#ece9e2',accent:'#f2efe8',gold:'#c9a86a',pagefg:'#ece9e2',ln:'#c9a86a',dot:'#c9a86a',mut:'#a5a097'}},
    {k:'nila',n:'Nila',desc:'Navy, an arch in ivory',c:{show:1,lay:'gerbang',dark:1,ground:'#121a28',sheet:'#1b2436',ink:'#ebe7dc',accent:'#f3efe4',gold:'#e2d2ad',pagefg:'#ebe7dc',ln:'#e2d2ad',dot:'#e2d2ad',mut:'#a8adba'}},
  ]});
