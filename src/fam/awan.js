/* awan: Awan Larat. A red-lacquered timber panel carved right through with awan larat (scrolling cloud-vines),
   the carving edged in gold leaf so warm light glows through the piercings, a plain lobed medallion in the middle
   for the names and a moulded rail below for the guest. It hangs under a carved lintel beam.
   Opening: the panel slides up into the lintel (1.3 s).
   Page: the lintel over a lacquer panel with a beaded gilt moulding and a scroll in each corner.
   Skin: lacquer cards with a beaded gilt edge and headings flanked by two little cloud scrolls. */
needFont('Playfair+Display:ital,wght@0,400;0,500;1,400;1,500');
const f1=n=>n.toFixed(1);
// a scroll: a spiral curling inward from (x,y), dir = 1 clockwise, -1 anti
const awSpiral=(x,y,R,a0,dir,turns=1.55)=>{let d='',k=.34;for(let i=0;i<=40;i++){const t=i/40*turns*Math.PI*2,r=R*Math.exp(-k*t),a=a0+dir*t;
  d+=(i?'L':'M')+f1(x+Math.cos(a)*r)+' '+f1(y+Math.sin(a)*r)}return d};
// a leaf: a curved, pointed blade from (x,y) at angle a
const awLeaf=(x,y,a,L,W,bend=1)=>{const c=Math.cos(a),s=Math.sin(a),px=-s*bend,py=c*bend,tx=x+c*L,ty=y+s*L;
  return `M${f1(x)} ${f1(y)}C${f1(x+c*L*.3+px*W*1.4)} ${f1(y+s*L*.3+py*W*1.4)} ${f1(x+c*L*.8+px*W*.9)} ${f1(y+s*L*.8+py*W*.9)} ${f1(tx)} ${f1(ty)}C${f1(x+c*L*.7+px*W*.1)} ${f1(y+s*L*.7+py*W*.1)} ${f1(x+c*L*.3)} ${f1(y+s*L*.3)} ${f1(x)} ${f1(y)}Z`};
// the left half of the carving; the right half is its mirror. Each entry: scroll centre, radius, start angle, turn
const AW_SC=[[66,64,34,-2.6,1],[150,34,24,0,-1],[44,160,30,-1.2,-1],[118,128,20,1.4,1],[52,262,36,-2.2,1],[40,372,30,1,-1],[112,404,20,-.8,1],[58,486,36,-2.8,-1],[150,520,26,3.4,1],[176,96,16,2.2,-1]];
const awCarve=()=>{let vine='',sp='',lf='';
  // the main vine: a wandering stem joining the scroll heads
  const pts=AW_SC.slice(0,9);vine+=`M${pts[0][0]+pts[0][2]} ${pts[0][1]}`;
  vine=`M196 10C150 8 110 20 ${f1(66+34)} 54C70 80 30 110 ${44+28} 150C90 190 20 220 ${52+34} 250C96 300 18 330 ${40+26} 362C86 380 120 380 112 404C100 440 30 450 ${58+34} 478C110 500 120 520 150 520C168 520 186 540 196 548`;
  AW_SC.forEach(([x,y,R,a,d],i)=>{sp+=`<path d="${awSpiral(x,y,R,a,d)}"/>`;
    const ao=a+(d>0?-.9:.9);lf+=`<path d="${awLeaf(x+Math.cos(a)*R,y+Math.sin(a)*R,ao,R*1.05,R*.32,d)}"/>`;
    lf+=`<path d="${awLeaf(x+Math.cos(a+d*2.2)*R*.55,y+Math.sin(a+d*2.2)*R*.55,a+d*2.9,R*.8,R*.26,-d)}"/>`;
    const sa=a+Math.PI*.85*d,sx=x+Math.cos(sa)*R*1.35,sy=y+Math.sin(sa)*R*1.35;sp+=`<path d="${awSpiral(sx,sy,R*.5,sa+Math.PI,-d,1.3)}"/>`;
    lf+=`<path d="${awLeaf(sx,sy,sa+d*.6,R*.9,R*.28,d)}"/>`});
  // little tendrils off the vine
  const tend=[[92,96,.4,1],[70,206,-.3,-1],[96,320,.5,1],[78,440,-.5,-1],[130,500,.9,1]];
  tend.forEach(([x,y,a,d])=>{sp+=`<path d="${awSpiral(x+Math.cos(a)*22,y+Math.sin(a)*22,11,a+Math.PI,d,1.2)}"/>`;lf+=`<path d="${awLeaf(x,y,a,24,6,d)}"/>`});
  return {vine,sp,lf}};
const AWC=awCarve();
// the plain medallion: a lobed oval with a pointed crown and foot (in a 390 x 676 box)
const awMedal=(cx=195,cy=272,rx=134,ry=182)=>{let d='';const n=192;for(let i=0;i<n;i++){const t=i/n*Math.PI*2-Math.PI/2,lob=1+.022*Math.cos(t*18);
    const pinch=Math.pow(Math.abs(Math.sin(t)),8)*.07;const x=cx+Math.cos(t)*rx*lob*(1-pinch),y=cy+Math.sin(t)*ry*lob*(1+pinch);
    d+=(i?'L':'M')+f1(x)+' '+f1(y)}return d+'Z'};
const awPanel=(c,cls)=>{const u=c.ground.slice(1),M=awMedal(),C=AWC,mir=g=>`<g>${g}</g><g transform="translate(390 0) scale(-1 1)">${g}</g>`;
  const carving=`<path d="${C.vine}" fill="none"/>${C.sp}`;
  return `<svg class="awn-svg ${cls||''}" ${NS} viewBox="0 0 390 676" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
    <linearGradient id="awG${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.gd}"/><stop offset=".25" stop-color="${c.gl}"/><stop offset=".5" stop-color="${c.gm}"/><stop offset=".75" stop-color="${c.gl}"/><stop offset="1" stop-color="${c.gd}"/></linearGradient>
    <radialGradient id="awGlow${u}" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="${c.glow}"/><stop offset=".6" stop-color="${c.glowd}"/><stop offset="1" stop-color="${c.lacd}"/></radialGradient>
    <linearGradient id="awL${u}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${c.lacl}"/><stop offset=".35" stop-color="${c.lac}"/><stop offset="1" stop-color="${c.lacd}"/></linearGradient>
    <radialGradient id="awMs${u}" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></radialGradient>
    <filter id="awSh${u}" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="1.2" dy="2.4" stdDeviation="1.6" flood-color="#000" flood-opacity=".55"/></filter>
    <clipPath id="awF${u}"><path d="M28 30H362V516H28Z${M}" clip-rule="evenodd"/></clipPath>
    <pattern id="awGr${u}" width="390" height="40" patternUnits="userSpaceOnUse"><path d="M0 8C80 4 160 12 260 7S360 10 390 8M0 22C100 26 180 18 270 23S370 20 390 22M0 33C90 30 200 36 390 32" stroke="${c.lacd}" stroke-opacity=".35" stroke-width=".7" fill="none"/></pattern></defs>
    <rect width="390" height="676" fill="url(#awL${u})"/><rect width="390" height="676" fill="url(#awGr${u})"/>
    <!-- the pierced field: light behind, the carved vines in lacquer edged with gold -->
    <g clip-path="url(#awF${u})">
      <rect x="28" y="30" width="334" height="486" fill="url(#awGlow${u})"/>
      <g filter="url(#awSh${u})">
        ${mir(`<g fill="none" stroke="url(#awG${u})" stroke-width="13" stroke-linecap="round" stroke-linejoin="round">${carving}</g><g fill="url(#awG${u})" stroke="url(#awG${u})" stroke-width="4.5">${C.lf}</g>`)}
        ${mir(`<g fill="none" stroke="${c.lac}" stroke-width="8.6" stroke-linecap="round" stroke-linejoin="round">${carving}</g><g fill="${c.lac}" stroke="${c.lac}" stroke-width="1.5">${C.lf}</g>`)}
        ${mir(`<g fill="none" stroke="${c.lacl}" stroke-opacity=".55" stroke-width="1" stroke-linecap="round" transform="translate(-.8 -1)">${carving}</g>`)}
      </g>
    </g>
    <!-- mouldings: gilt fillet, a row of beads, the medallion edge -->
    <path d="M28 30H362V516H28Z" fill="none" stroke="url(#awG${u})" stroke-width="3"/>
    <path d="M20 22H370V524H20Z" fill="none" stroke="${c.lacd}" stroke-width="2" stroke-opacity=".7"/>
    <path d="M14 16H376V530H14Z" fill="none" stroke="url(#awG${u})" stroke-width="1.6" stroke-dasharray=".1 5.2" stroke-linecap="round" style="stroke-width:3.6"/>
    <path d="${M}" fill="url(#awL${u})"/><path d="${M}" fill="url(#awGr${u})"/><path d="${M}" fill="url(#awMs${u})"/>
    <path d="${M}" fill="none" stroke="url(#awG${u})" stroke-width="3.2"/>
    <path d="${awMedal(195,272,124,172)}" fill="none" stroke="url(#awG${u})" stroke-width=".9"/>
    <path d="M10 540H380" stroke="url(#awG${u})" stroke-width="1.6"/><path d="M10 545H380" stroke="${c.lacd}" stroke-width="1.4" stroke-opacity=".7"/>
    <path d="M10 668H380" stroke="url(#awG${u})" stroke-width="1.2"/>
  </svg>`};
// the lintel: a dark beam with a carved band of small running scrolls
const awLintel=c=>{const u=c.ground.slice(1);let w='';for(let i=0;i<16;i++){const x=12+i*24;w+=`<path d="${awSpiral(x+12,42,9,Math.PI,1,1.1)}"/><path d="M${x} 42C${x+6} 30 ${x+18} 30 ${x+24} 42"/>`}
  return `<svg class="awn-lintel-svg" ${NS} viewBox="0 0 390 84" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
    <linearGradient id="awB${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.beaml}"/><stop offset=".5" stop-color="${c.beam}"/><stop offset="1" stop-color="${c.beamd}"/></linearGradient>
    <linearGradient id="awG2${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c.gd}"/><stop offset=".3" stop-color="${c.gl}"/><stop offset=".6" stop-color="${c.gm}"/><stop offset=".85" stop-color="${c.gl}"/><stop offset="1" stop-color="${c.gd}"/></linearGradient></defs>
    <rect width="390" height="84" fill="url(#awB${u})"/>
    <path d="M0 18H390M0 66H390" stroke="url(#awG2${u})" stroke-width="1.6"/><path d="M0 22H390M0 62H390" stroke="${c.beamd}" stroke-width="1"/>
    <g fill="none" stroke="url(#awG2${u})" stroke-width="2" stroke-linecap="round">${w}</g>
    <path d="M0 80H390" stroke="#000" stroke-opacity=".5" stroke-width="6"/></svg>`};
const awNames=o=>{const [n1,n2]=coverNames(o);return `<h1 class="awn-names"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></h1>`};
const awPair=c=>`<svg class="awn-pair" viewBox="0 0 110 20" aria-hidden="true"><g fill="none" stroke="${c.gold}" stroke-width="1" stroke-linecap="round"><path d="${awSpiral(40,10,8,0,-1,1.2)}"/><path d="${awSpiral(70,10,8,Math.PI,1,1.2)}"/><path d="M48 10H62M4 10H32M78 10H106"/></g><circle cx="55" cy="10" r="2" fill="${c.gold}"/></svg>`;
const awV=['lac','lacl','lacd','gl','gm','gd','beam'];
const awVars=c=>awV.map(k=>`--${k}:${c[k]}`).join(';');
const awDay=o=>{if(!o.date)return'';const d=new Date(o.date+'T00:00:00');return isNaN(d)?'':DAYS[o.lang][d.getDay()]};
const awCorner=c=>`<svg viewBox="0 0 60 60" aria-hidden="true"><g fill="none" stroke="${c.gold}" stroke-width="1.6" stroke-linecap="round"><path d="${awSpiral(24,24,16,-2.4,1)}"/><path d="M8 58C8 40 10 30 14 24"/><path d="M58 8C40 8 30 10 24 14"/></g><g fill="${c.gold}"><path d="${awLeaf(30,40,1.1,18,4.5)}"/><path d="${awLeaf(40,30,.45,18,4.5,-1)}"/></g></svg>`;

FAMILY({key:'awan',name:'Awan Larat',meaning:'Carved cloud panel',
  blurb:'A red-lacquered timber panel pierced with gilt awan larat, cloud-vines curling round a plain medallion that holds the names, under a carved lintel. The panel slides up into the lintel.',
  fonts:{d:"'Marcellus', serif",s:"'Playfair Display', serif",b:"'Cormorant Garamond', serif"},ms:1400,
  page(o,th,L){const c=th.c,en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-awan${c.lt?' awn-lt':''}" style="${awVars(c)}">
      <div class="awn-lintel">${awLintel(c)}</div>
      <div class="awn-board reveal">${['tl','tr','bl','br'].map(k=>`<i class="awn-cn ${k}">${awCorner(c)}</i>`).join('')}
        ${o.bismillah?`<p class="awn-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>`:''}
        <p class="awn-k kicker">${ev(o,L)}</p>
        ${awNames(o)}
        ${awPair(c)}
        <p class="awn-date">${esc(fmtDate(o.date,o.lang,false))}</p>${o.hijri?`<p class="awn-hj">${esc(o.hijri)}</p>`:''}
        <div class="awn-row">
          <a href="#" data-go="when"><small>${esc(awDay(o))}</small><b>${esc(fmtShort(o.date))}</b></a>
          <a href="#" data-go="when"><small>${en?'Time':'Masa'}</small><b>${esc(t)}</b></a>
          <a href="#" data-go="loc"><small>${en?'Venue':'Tempat'}</small><b>${esc(o.venue)}</b></a>
        </div>
        ${o.x_rsvp?`<a class="awn-pill" data-go="rsvp" href="#">${en?'Kindly reply':'Sahkan Kehadiran'}</a>`:`<a class="awn-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a>`}
      </div>
    </section>`},
  cover(o,th,L,guest,tag,attr){const c=th.c,en=o.lang==='en';
    return `<div class="cover cv-awan${c.lt?' awn-lt':''}" style="${awVars(c)}">
      <div class="awn-slide">${awPanel(c)}
        <div class="awn-text"><p class="awn-k">${ev(o,L)}</p>${awNames(o)}${awPair(c)}<p class="awn-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div>
        <div class="awn-foot">${guest?`<p class="awn-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="awn-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>
      </div>
      <div class="awn-lintel">${awLintel(c)}</div>
    </div>`},
  skin(el,o,th,L){K.cards(el);awV.forEach(k=>el.style.setProperty('--'+k,th.c[k]));if(th.c.lt)el.classList.add('awn-light');
    const pg=$('.pg-awan',el),ph=pg&&$('.couple-ph.front',pg);if(ph)ph.classList.add('awn-ph');
    $$('.sheet > .sec h2',el).forEach(h=>{if(!h.querySelector('.awn-pair'))h.insertAdjacentHTML('beforeend',awPair(th.c))});
    const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const k=a.dataset.go;
      if(k==='loc'){$('[data-dock="loc"]',el)?.click();return}
      const s=$(`[data-s="${k}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'merah',n:'Merah Sepuh',desc:'Red lacquer, gold leaf',c:{ground:'#2a0c0a',sheet:'#7a1a17',ink:'#f7e7cf',accent:'#f2d08a',gold:'#d6ab5a',pagefg:'#f7e7cf',lac:'#8c1d18',lacl:'#b8352a',lacd:'#4a0c0a',gl:'#fbe6a4',gm:'#d1a24c',gd:'#6e4512',glow:'#ffcf7a',glowd:'#a5481a',beam:'#3a1d12',beaml:'#5b3420',beamd:'#1e0e08'}},
    {k:'hitam',n:'Hitam',desc:'Black lacquer, gold leaf',c:{ground:'#0c0b0a',sheet:'#1d1a17',ink:'#f1e7d4',accent:'#ebca82',gold:'#c9a050',pagefg:'#f1e7d4',lac:'#1f1b18',lacl:'#3d3630',lacd:'#080706',gl:'#fbe6a4',gm:'#cfa04a',gd:'#5e3f10',glow:'#f3c06a',glowd:'#6b3a14',beam:'#2c1d14',beaml:'#4a3222',beamd:'#120b07'}},
    {k:'laut',n:'Laut',desc:'Teal lacquer, gold leaf',c:{ground:'#0b2629',sheet:'#1a4a4d',ink:'#eef1e6',accent:'#f6dea0',gold:'#cfa65a',pagefg:'#eef1e6',lac:'#1d5457',lacl:'#2f7a7b',lacd:'#0b2a2c',gl:'#fbe6a4',gm:'#cfa04a',gd:'#5e3f10',glow:'#f6d58a',glowd:'#2f6b5a',beam:'#3a2616',beaml:'#5a3d24',beamd:'#1a1009'}},
    {k:'perang',n:'Perang',desc:'Brown timber, gold leaf',c:{ground:'#22140c',sheet:'#5a3620',ink:'#f5e8d2',accent:'#f0cf8c',gold:'#d2a85a',pagefg:'#f5e8d2',lac:'#6a3f22',lacl:'#8e5a33',lacd:'#2e1a0c',gl:'#fbe6a4',gm:'#cfa04a',gd:'#5e3f10',glow:'#ffd58a',glowd:'#8a4f1e',beam:'#2a180c',beaml:'#4a2e18',beamd:'#120a05'}},
    {k:'marun',n:'Marun',desc:'Maroon lacquer, gold leaf',c:{ground:'#1e070d',sheet:'#52121f',ink:'#f6e6d6',accent:'#efcd88',gold:'#d0a656',pagefg:'#f6e6d6',lac:'#5a1424',lacl:'#7f2236',lacd:'#2a0610',gl:'#fbe6a4',gm:'#cfa04a',gd:'#5e3f10',glow:'#ffc77a',glowd:'#8a2a2a',beam:'#2c1512',beaml:'#4a2620',beamd:'#140807'}},
    {k:'nila',n:'Nila',desc:'Indigo lacquer, gold leaf',c:{ground:'#0b1124',sheet:'#1c2950',ink:'#ecedf3',accent:'#ebcd8a',gold:'#cfa65a',pagefg:'#ecedf3',lac:'#1f2d5a',lacl:'#33458a',lacd:'#0a1028',gl:'#fbe6a4',gm:'#cfa04a',gd:'#5e3f10',glow:'#f6d08a',glowd:'#3a3a6a',beam:'#2a1d16',beaml:'#463226',beamd:'#120c08'}},
    {k:'hijau',n:'Hijau Pucuk',desc:'Celadon lacquer, gold leaf',c:{ground:'#dfe6da',sheet:'#c9d8c6',ink:'#22301f',accent:'#3d2c0a',gold:'#9a7630',pagefg:'#22301f',lt:1,lac:'#b9cdb5',lacl:'#dbe7d6',lacd:'#7f9a7a',gl:'#f6dc94',gm:'#b88b38',gd:'#5a3c0e',glow:'#fff3cf',glowd:'#c5b07a',beam:'#5a4632',beaml:'#7a6248',beamd:'#3a2c1e'}},
    {k:'krim',n:'Krim Emas',desc:'Cream lacquer, gold leaf',c:{ground:'#efe6d2',sheet:'#e9dcc0',ink:'#3a2c18',accent:'#6e1f1a',gold:'#a8822e',pagefg:'#3a2c18',lt:1,lac:'#e6d6b4',lacl:'#f7eedb',lacd:'#b39a6a',gl:'#f6dc94',gm:'#b88b38',gd:'#5a3c0e',glow:'#fff6dc',glowd:'#c9a86a',beam:'#6a2a1c',beaml:'#8a3e2a',beamd:'#3e160e'}},
  ]});
