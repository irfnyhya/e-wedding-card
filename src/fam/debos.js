/* debos (round 12, redone): blind deboss on thick cotton board. The impression is the design: a shape pressed into the
   board with no ink, seen only by its shadowed upper wall and the lit lower wall, the paper fibre still showing on its floor.
   One ink, letterpressed, carries the wording. Three ways of laying out the board, each in light and dark stock:
     tarikh  the date pressed huge, day high on the left and month low on the right; the wording flush left below;
     huruf   the couple's initials pressed as a large mark inside a beaded double ring; the wording centred;
     awan    a band of awan larat (the Malay cloud-scroll vine) pressed down the left edge; the wording in the column beside it.
   The open control is a thumb-cut in the foot of the board with "Buka jemputan" inked above it.
   Cover: tap, the board lifts off the desk and slides away (1.25 s).
   Page: the same board as the first screen; the couple photo tipped into a pressed window below it.
   Skin: board cards, italic inked headings over a pressed rule, form fields pressed as wells. */
let dbN=0;
const dbF2=v=>(+v).toFixed(2);
const dbParts=o=>{const m=String(o.date||'').match(/^(\d{4})-(\d{2})-(\d{2})/);return m?{d:m[3],m:m[2],y:m[1]}:{d:'00',m:'00',y:''}};
const dbLay=th=>th.c.lay||'tarikh';
/* the deboss: whatever is drawn (any colour) becomes a recess. s = depth in the svg's own units; light from the upper left.
   floor: a faint darkening; wall: shadow along the upper-left edges; lit wall along the lower-right; a fine lit crest outside the upper-left edge. */
function dbFilter(id,s,dk){
  return `<filter id="${id}" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
    <feComponentTransfer in="SourceAlpha" result="A"><feFuncA type="linear" slope="30"/></feComponentTransfer>
    <feComponentTransfer in="A" result="I"><feFuncA type="table" tableValues="1 0"/></feComponentTransfer>
    <feFlood class="dbs-fs" flood-opacity="${dk?.16:.13}"/><feComposite in2="A" operator="in" result="floor"/>
    <feOffset in="I" dx="${dbF2(s*.75)}" dy="${dbF2(s)}"/><feGaussianBlur stdDeviation="${dbF2(s*.55)}"/><feComposite in2="A" operator="in" result="w0"/>
    <feFlood class="dbs-fs" flood-opacity="${dk?.9:.72}"/><feComposite in2="w0" operator="in" result="wall"/>
    <feOffset in="I" dx="${dbF2(-s*.45)}" dy="${dbF2(-s*.6)}"/><feGaussianBlur stdDeviation="${dbF2(s*.28)}"/><feComposite in2="A" operator="in" result="l0"/>
    <feFlood class="dbs-fh" flood-opacity="${dk?.72:.8}"/><feComposite in2="l0" operator="in" result="lit"/>
    <feOffset in="A" dx="${dbF2(-s*.22)}" dy="${dbF2(-s*.3)}"/><feGaussianBlur stdDeviation="${dbF2(s*.12)}"/><feComposite in2="A" operator="out" result="c0"/>
    <feFlood class="dbs-fh" flood-opacity="${dk?.4:.45}"/><feComposite in2="c0" operator="in" result="crest"/>
    <feMerge><feMergeNode in="floor"/><feMergeNode in="wall"/><feMergeNode in="lit"/><feMergeNode in="crest"/></feMerge></filter>`}
/* tarikh: the day high on the left, the month low on the right, one svg so both share one light */
const dbDate=(o,dk)=>{const p=dbParts(o),id='dbf'+(++dbN);
  return `<div class="dbs-art dbs-date"><svg ${NS} viewBox="0 0 300 330" aria-hidden="true"><defs>${dbFilter(id,4.2,dk)}</defs>
    <g filter="url(#${id})" class="dbs-num"><text x="-6" y="150" font-size="196">${p.d}</text><text x="306" y="318" font-size="196" text-anchor="end">${p.m}</text></g></svg></div>`};
/* the couple's own monogram, pressed: an uploaded image (its shape only) or their Jawi initials; '' when neither */
const dbOwn=o=>{if(monoImgOk(o.monoImg))return `<image href="${esc(o.monoImg)}" x="46" y="46" width="108" height="108" preserveAspectRatio="xMidYMid meet"/>`;
  const j=String(o.jawi||'').trim();return j?`<text class="dbs-jw" x="100" y="124" font-size="${j.length>6?44:64}" text-anchor="middle">${esc(j)}</text>`:''};
/* huruf: the two initials, the second lower and overlapping, inside a beaded double ring */
const dbMark=(o,dk)=>{const [a,b]=K.initials(o),id='dbf'+(++dbN);
  const beads=K.ring(72,93,100,100).map(([x,y])=>`<circle cx="${dbF2(x)}" cy="${dbF2(y)}" r="1.05"/>`).join('');
  const tick=K.ring(4,82,100,100).map(([x,y,t])=>`<path d="M${dbF2(x)} ${dbF2(y)}l${dbF2(Math.cos(t)*-7)} ${dbF2(Math.sin(t)*-7)}" />`).join('');
  return `<div class="dbs-art dbs-mono"><svg ${NS} viewBox="0 0 200 200" aria-hidden="true"><defs>${dbFilter(id,2.3,dk)}</defs>
    <g filter="url(#${id})"><g fill="none" stroke="#000"><circle cx="100" cy="100" r="98" stroke-width="1.6"/><circle cx="100" cy="100" r="88" stroke-width=".8"/>
    <circle cx="100" cy="100" r="82" stroke-width=".8"/><g stroke-width="1.2" stroke-linecap="round">${tick}</g></g>${beads}
    ${dbOwn(o)||`<g class="dbs-ini"><text x="80" y="112" font-size="104" text-anchor="middle">${esc(a)}</text><text x="122" y="152" font-size="104" text-anchor="middle">${esc(b)}</text></g>`}</g></svg></div>`};
/* awan larat: a waving stem, a scroll curling into every bay, a leaf and a bud on the other side; one tile, mirrored half way */
const dbAwanTile=(()=>{const W=64,H=156,cx=32,A=10.5,f=dbF2,sx=y=>cx+A*Math.sin(2*Math.PI*y/H);
  let stem='';for(let y=0;y<=H;y+=2)stem+=(y?'L':'M')+f(sx(y))+' '+f(y);
  const spir=(x0,y0,r0,a0,turns,dir,k=.8)=>{let d='';for(let i=0;i<=72;i++){const t=i/72,a=a0+dir*t*turns*2*Math.PI,r=r0*(1-k*t);d+=(i?'L':'M')+f(x0+r*Math.cos(a))+' '+f(y0+r*Math.sin(a))}return d};
  const y1=8,xs=sx(y1),cxs=17,cys=46,r0=11.5;
  const one=`<path d="M${f(xs)} ${f(y1)}C${f(xs-2)} ${f(y1+14)} ${f(cxs+10)} ${f(cys-r0-3)} ${f(cxs)} ${f(cys-r0)}" stroke-width="2"/>
    <path d="${spir(cxs,cys,r0,-Math.PI/2,1.45,-1)}" stroke-width="2"/>
    <path d="M${f(cxs-3)} ${f(cys-r0+.4)}C${f(cxs-12)} ${f(cys-r0-2)} ${f(cxs-15)} ${f(cys-r0-9)} ${f(cxs-11)} ${f(cys-r0-13)}" stroke-width="1.3"/><circle cx="${f(cxs-10.4)}" cy="${f(cys-r0-14.6)}" r="2.1" stroke="none"/>
    <path d="M${f(sx(52))} 52C${f(sx(52)+5)} 50 ${f(sx(52)+13)} 53 ${f(sx(52)+17)} 61C${f(sx(52)+10)} 63 ${f(sx(52)+3)} 59 ${f(sx(52))} 52Z" stroke="none"/>
    <path d="M${f(sx(66))} 66C${f(sx(66)+6)} 70 ${f(sx(66)+5)} 77 ${f(sx(66)+11)} 80" stroke-width="1.2"/><circle cx="${f(sx(66)+11.6)}" cy="80.6" r="1.7" stroke="none"/>`;
  return `<path d="${stem}" stroke-width="2.4"/>${one}<g transform="translate(${2*cx} ${H/2}) scale(-1 1)">${one}</g><g transform="translate(${2*cx} ${-H/2}) scale(-1 1)">${one}</g>`})();
const dbBand=dk=>{const id='dbf'+(++dbN),pid='dbp'+dbN;
  return `<div class="dbs-art dbs-band"><svg ${NS} aria-hidden="true"><defs>${dbFilter(id,1.7,dk)}
    <pattern id="${pid}" patternUnits="userSpaceOnUse" width="64" height="156" x="8" y="-30" patternTransform="scale(1.25)"><g fill="#000" stroke="#000" stroke-linecap="round" stroke-linejoin="round" style="fill-opacity:1"><g fill="none">${dbAwanTile.replace(/stroke="none"/g,'stroke="none" fill="#000"')}</g></g></pattern></defs>
    <g filter="url(#${id})"><rect x="8" y="0" width="84" height="100%" fill="url(#${pid})"/><rect x="4" y="0" width="1.3" height="100%"/><rect x="98" y="0" width="1.4" height="100%"/><rect x="102.5" y="0" width=".7" height="100%"/></g></svg></div>`};
const dbArt=(o,lay,dk)=>lay==='huruf'?dbMark(o,dk):lay==='awan'?dbBand(dk):dbDate(o,dk);
// --nl: the longer of the two lines ("n1" and "& n2"), so the css can size the names to keep them on two lines
const dbNames=(o,tag,gone)=>{const [n1,n2]=coverNames(o),nl=Math.max(String(n1||'').trim().length,String(n2||'').trim().length+2,6);return `<${tag} class="dbs-names${gone?' cv-gone':''}" style="--nl:${nl}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`};
const dbIsDark=c=>!!c.dark;
const dbV=c=>`--nk:${c.nk||c.accent}`;

FAMILY({key:'debos',name:'Debos',meaning:'Blind-pressed board',
  blurb:'Thick cotton board pressed without ink, with a huge date, the couple\'s initials or a band of awan larat, and the wording in one letterpress ink.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Cormorant Garamond', serif",b:"'Cormorant Garamond', serif"},ms:1350,
  page(o,th,L){const c=th.c,lay=dbLay(th),dk=dbIsDark(c),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang);
    return `<section class="page pg-debos dbs-${lay}${dk?' dbs-dark':''}" style="${dbV(c)}">
      <div class="dbs-card dbs-pcard reveal"><div class="dbs-face"><i class="dbs-sheen"></i>
        ${dbArt(o,lay,dk)}
        <div class="dbs-txt">
          ${o.bismillah?'<p class="dbs-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
          <p class="dbs-ev kicker">${ev(o,L)}</p>${dbNames(o,'h1')}
          <i class="dbs-rule"></i>
          <p class="dbs-when">${esc(fmtDate(o.date,o.lang))}</p>
          ${tm?`<p class="dbs-tm">${tm}</p>`:''}${o.hijri?`<p class="dbs-hj">${esc(o.hijri)}</p>`:''}
          ${o.venue?`<p class="dbs-ven">${esc(o.venue)}</p>`:''}
        </div></div></div>
      <div class="dbs-more"><a class="dbs-go" data-go="when" href="#">${en?'Event details':'Maklumat majlis'}</a></div></section>`},
  // the cover monogram is drawn here: the pressed mark itself on huruf, a letterpress monogram over the names elsewhere
  custom:{mono:1},
  cover(o,th,L,guest,tag,attr){const c=th.c,lay=dbLay(th),dk=dbIsDark(c),en=o.lang==='en',cs=o.coverShow;
    const mono=cs&&lay!=='huruf'?`<span class="cv-mono${cs==='mono'?' solo':''}" aria-hidden="true">${monoHTML(o)}</span>`:'';
    return `<div class="cover cv-debos dbs-${lay}${dk?' dbs-dark':''}" style="${dbV(c)}"><div class="dbs-desk"></div>
      <div class="dbs-card dbs-ccard"><div class="dbs-face"><i class="dbs-sheen"></i>
        ${dbArt(o,lay,dk)}
        ${lay==='tarikh'?`<p class="dbs-ev dbs-evtop">${ev(o,L)}</p>`:''}
        <div class="dbs-txt">${lay==='tarikh'?'':`<p class="dbs-ev">${ev(o,L)}</p>`}${mono}${dbNames(o,'p',cs==='mono')}
          <p class="dbs-when">${esc(fmtDate(o.date,o.lang))}</p>${o.venue?`<p class="dbs-ven">${esc(o.venue)}</p>`:''}</div>
        <div class="dbs-foot">${guest?`<p class="dbs-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}
          <${tag} class="dbs-open" ${attr}><span>${en?'Open invitation':'Buka jemputan'}</span></${tag}></div>
      </div></div></div>`},
  skin(el,o,th,L){K.cards(el);const c=th.c;el.classList.toggle('dbs-dark',dbIsDark(c));el.style.setProperty('--nk',c.nk||c.accent);
    const sc=$('.scroller',el),pg=$('.pg-debos',el);
    const ph=pg&&$('.couple-ph.front',pg),more=pg&&$('.dbs-more',pg);if(ph&&more){const w=document.createElement('div');w.className='dbs-window';w.append(ph);more.prepend(w)}
    const fit=()=>{if(sc&&pg&&sc.clientHeight>240)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();setTimeout(fit,900);if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the three pressings
  themes:[
    {k:'sage',n:'Sage',desc:'Sage board, the date pressed huge, forest ink',c:{lay:'tarikh',show:1,ground:'#8f9a84',sheet:'#bcc5b0',ink:'#2a3326',accent:'#26361f',gold:'#7f8c71',pagefg:'#1f281b'}},
    {k:'biru',n:'Biru',desc:'Dusty blue board, pressed initials, navy ink',c:{lay:'huruf',ground:'#8797a8',sheet:'#bcc8d4',ink:'#1e2b3b',accent:'#1b2a44',gold:'#7d8ea2',pagefg:'#162232'}},
    {k:'terakota',n:'Terakota',desc:'Terracotta board, a pressed awan larat band, rust ink',c:{lay:'awan',show:1,ground:'#a46f55',sheet:'#d2a68c',ink:'#3c2014',accent:'#5a2414',gold:'#b08068',pagefg:'#160904'}},
    {k:'jambu',n:'Jambu',desc:'Blush board, a pressed awan larat band, berry ink',c:{lay:'awan',ground:'#bf9d94',sheet:'#ead1c9',ink:'#46282a',accent:'#6e2a36',gold:'#c4a39a',pagefg:'#3a2022'}},
    {k:'pasir',n:'Pasir',desc:'Cotton-white board, pressed initials, umber ink',c:{lay:'huruf',show:1,ground:'#b9ad99',sheet:'#efe9dd',ink:'#3a3024',accent:'#4a3622',gold:'#c4b8a2',pagefg:'#2e261b'}},
    {k:'lumut',n:'Lumut',desc:'Olive board, a pressed awan larat band, cream ink',c:{lay:'awan',show:1,dark:1,ground:'#2f331f',sheet:'#555b3b',ink:'#ece8d3',accent:'#f3eed6',gold:'#7c8160',pagefg:'#ece8d3',nk:'#f1e9c9'}},
    {k:'nila',n:'Nila',desc:'Navy board, the date pressed huge, champagne ink',c:{lay:'tarikh',show:1,dark:1,ground:'#121a2a',sheet:'#26334d',ink:'#e6e9f0',accent:'#eadfc4',gold:'#53627f',pagefg:'#e6e9f0',nk:'#eadcbc'}},
    {k:'marun',n:'Marun',desc:'Oxblood board, pressed initials, blush ink',c:{lay:'huruf',show:1,dark:1,ground:'#2e1014',sheet:'#5d252c',ink:'#f6e4df',accent:'#f4dcd4',gold:'#80434a',pagefg:'#f6e4df',nk:'#f2d6cc'}},
  ]});
