/* awan (round 11c): Awan Larat. Pale paper carved at its four corners with awan larat (scrolling cloud-vines), each
   vine in lacquer edged with gold leaf, curling round a plain lobed medallion with a pointed crown and foot. The
   medallion holds the kicker, the names in Parisienne, the date on one line and the venue, all else in Cormorant
   Garamond; on the cover the guest and the open control sit on the paper below it. Dark lacquer colourways stay as
   alternates. Opening: the carved panel lifts away upwards (1.3 s).
   Skin: paper or lacquer cards with a beaded gilt edge, headings in script over two little cloud scrolls. */
needFont('Parisienne');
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
const awMedal=(cx=195,cy=272,rx=134,ry=182)=>{let d='';const n=192;for(let i=0;i<n;i++){const t=i/n*Math.PI*2-Math.PI/2,lob=1+.014*Math.cos(t*18);
    const pinch=Math.pow(Math.abs(Math.sin(t)),8)*.07;const x=cx+Math.cos(t)*rx*lob*(1-pinch),y=cy+Math.sin(t)*ry*lob*(1+pinch);
    d+=(i?'L':'M')+f1(x)+' '+f1(y)}return d+'Z'};
/* the carved panel on pale paper: awan larat cut in the four spandrels round a plain lobed medallion, each vine in
   lacquer edged with gold leaf, a gilt rule and a beaded edge round the card. H: the panel height (390 wide);
   cy / ry: the medallion's centre and half-height */
const awPanel=(c,H,cy,ry,rx,cls)=>{const u=c.ground.slice(1)+H,M=awMedal(195,cy,rx,ry),C=AWC,sy=f1(cy/338),
    // the top-left quarter of the carving, mirrored into all four corners about the medallion's centre
    mir=g=>[`scale(1 ${sy})`,`translate(390 0) scale(-1 ${sy})`,`translate(0 ${2*cy}) scale(1 -${sy})`,`translate(390 ${2*cy}) scale(-1 -${sy})`].map(t=>`<g transform="${t}"><g clip-path="url(#awQ${u})">${g}</g></g>`).join('');
  // where the lower carving ends above the card's foot, a gilt rail closes it off
  const B=Math.min(H-18,Math.round(2*cy-18*cy/338)),rail=B<H-40;
  const G=c.lt?[c.gd,c.gm,c.gold,c.gm,c.gd]:[c.gd,c.gl,c.gm,c.gl,c.gd];
  const carving=`<path d="${C.vine}" fill="none"/>${C.sp}`;
  return `<svg class="awn-svg ${cls||''}" ${NS} viewBox="0 0 390 ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
    <linearGradient id="awG${u}" x1="0" y1="0" x2="1" y2="1">${G.map((g,i)=>`<stop offset="${i/4}" stop-color="${g}"/>`).join('')}</linearGradient>
    <clipPath id="awQ${u}"><rect width="196" height="338"/></clipPath>
    <filter id="awSh${u}" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx=".6" dy="1.2" stdDeviation=".8" flood-color="#000" flood-opacity="${c.lt?'.22':'.5'}"/></filter>
    <clipPath id="awF${u}"><path d="M18 18H372V${B}H18Z${M}" clip-rule="evenodd"/></clipPath></defs>
    <g clip-path="url(#awF${u})" filter="url(#awSh${u})">
      ${mir(`<g fill="none" stroke="url(#awG${u})" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round">${carving}</g><g fill="url(#awG${u})" stroke="url(#awG${u})" stroke-width="2.2">${C.lf}</g>`)}
      ${mir(`<g fill="none" stroke="${c.lac}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${carving}</g><g fill="${c.lac}">${C.lf}</g>`)}
    </g>
    <path d="M18 18H372V${H-18}H18Z" fill="none" stroke="url(#awG${u})" stroke-width="1.4"/>
    ${rail?`<path d="M18 ${B}H372" stroke="${c.gm}" stroke-width="1.4"/><path d="M18 ${B+5}H372" stroke="${c.gm}" stroke-dasharray=".1 5" stroke-linecap="round" stroke-width="2.4"/>`:''}
    <path d="M10 10H380V${H-10}H10Z" fill="none" stroke="url(#awG${u})" stroke-dasharray=".1 5" stroke-linecap="round" stroke-width="2.6"/>
    <path d="${M}" fill="none" stroke="url(#awG${u})" stroke-width="2.2"/>
    <path d="${awMedal(195,cy,rx-7,ry-7)}" fill="none" stroke="${c.lac}" stroke-width=".8" stroke-opacity=".75"/>
  </svg>`};
const awNames=(o,tag)=>{const [n1,n2]=coverNames(o);return `<${tag} class="awn-names"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`};
const awPair=c=>`<svg class="awn-pair" viewBox="0 0 110 20" aria-hidden="true"><g fill="none" stroke="${c.gold}" stroke-width="1" stroke-linecap="round"><path d="${awSpiral(40,10,8,0,-1,1.2)}"/><path d="${awSpiral(70,10,8,Math.PI,1,1.2)}"/><path d="M48 10H62M4 10H32M78 10H106"/></g><circle cx="55" cy="10" r="2" fill="${c.gold}"/></svg>`;
const awV=['lac','lacd','gl','gm','gd'];
const awVars=c=>awV.map(k=>`--${k}:${c[k]}`).join(';');
// the date on one line between two carved scrolls: Sabtu, 19 Disember 2026
const awDate=o=>`<div class="awn-date">${esc(fmtDate(o.date,o.lang))}</div>`;

FAMILY({key:'awan',name:'Awan Larat',meaning:'Carved cloud panel',
  blurb:'Pale paper carved at its corners with gilt awan larat, cloud-vines curling round a plain lobed medallion that holds the names; the carved panel lifts away to open the card.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Parisienne', cursive",b:"'Cormorant Garamond', serif"},ms:1400,
  page(o,th,L){const c=th.c,en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-awan${c.lt?' awn-lt':''}" style="${awVars(c)}">
      <div class="awn-hero">${awPanel(c,720,360,318,158)}
        <div class="awn-pbody reveal">
          <p class="awn-k kicker">${ev(o,L)}</p>
          ${awNames(o,'h1')}
          ${awPair(c)}
          ${awDate(o)}
          ${o.venue?`<p class="awn-ven">${esc(o.venue)}</p>`:''}
        </div></div>
      <div class="awn-more">
        ${o.bismillah?`<p class="awn-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>`:''}
        ${o.hijri?`<p class="awn-hj">${esc(o.hijri)}</p>`:''}${t?`<p class="awn-tm"><small>${en?'Time':'Masa'}</small>${esc(t)}</p>`:''}
        ${o.x_rsvp?`<a class="awn-pill" data-go="rsvp" href="#">${en?'Kindly reply':'Sahkan Kehadiran'}</a>`:`<a class="awn-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a>`}
      </div>
    </section>`},
  cover(o,th,L,guest,tag,attr){const c=th.c,en=o.lang==='en';
    return `<div class="cover cv-awan${c.lt?' awn-lt':''}" style="${awVars(c)}">
      <div class="awn-slide">${awPanel(c,720,292,244,156)}
        <div class="awn-text"><p class="awn-k">${ev(o,L)}</p>${awNames(o,'p')}${awPair(c)}${awDate(o)}</div>
        <div class="awn-foot">${guest?`<p class="awn-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="awn-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>
      </div>
    </div>`},
  skin(el,o,th,L){K.cards(el);awV.forEach(k=>el.style.setProperty('--'+k,th.c[k]));if(th.c.lt)el.classList.add('awn-light');
    const pg=$('.pg-awan',el),sc=$('.scroller',el);
    // the couple photo goes below the first screen, above the Hijri date and the time
    const ph=pg&&$('.couple-ph.front',pg),more=pg&&$('.awn-more',pg);if(ph&&more){ph.classList.add('awn-ph');more.insertBefore(ph,more.firstElementChild)}
    // and it sits after the front page, so it stays clear when the front page fades while scrolling
    if(more)pg.after(more);
    // the first screen is the visible card above the dock
    const hero=pg&&$('.awn-hero',pg),dock=$('.dock',el);
    const fit=()=>{if(hero&&sc&&sc.clientHeight>300)hero.style.minHeight=(sc.clientHeight-(dock?dock.offsetHeight:0))+'px'};fit();requestAnimationFrame(fit);
    if(typeof ResizeObserver!=='undefined'&&sc)new ResizeObserver(fit).observe(sc);
    $$('.sheet > .sec h2',el).forEach(h=>{if(!h.querySelector('.awn-pair'))h.insertAdjacentHTML('beforeend',awPair(th.c))});
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const k=a.dataset.go;
      if(k==='loc'){$('[data-dock="loc"]',el)?.click();return}
      const s=$(`[data-s="${k}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  /* lac: the carving's lacquer; gl / gm / gd: the gold leaf that edges it */
  themes:[
    {k:'krim',n:'Krim Emas',desc:'Red lacquer and gold leaf carved on cream',c:{ground:'#f5eddc',sheet:'#fbf6ea',ink:'#3a2c18',accent:'#7a2318',gold:'#a37c2c',pagefg:'#3a2c18',lt:1,lac:'#9a2a1e',lacd:'#5a140e',gl:'#f6dc94',gm:'#b88b38',gd:'#5a3c0e'}},
    {k:'merah',n:'Merah Sepuh',desc:'Red lacquer and gold leaf carved on blush',c:{ground:'#f7e7e2',sheet:'#fdf6f3',ink:'#3e1f1a',accent:'#8a1f1c',gold:'#a8793a',pagefg:'#3e1f1a',lt:1,lac:'#a3241f',lacd:'#5c100d',gl:'#f6dc94',gm:'#b88b38',gd:'#5a3c0e'}},
    {k:'hijau',n:'Hijau Pucuk',desc:'Green lacquer and gold leaf carved on sage',c:{ground:'#e8eee2',sheet:'#f7faf3',ink:'#22301f',accent:'#2c4a2a',gold:'#957330',pagefg:'#22301f',lt:1,lac:'#4f7a52',lacd:'#2a4a2c',gl:'#f6dc94',gm:'#b88b38',gd:'#5a3c0e'}},
    {k:'nila',n:'Nila',desc:'Indigo lacquer and gold leaf carved on powder blue',c:{ground:'#e7edf5',sheet:'#f6f8fc',ink:'#1d2638',accent:'#25366a',gold:'#977a3a',pagefg:'#1d2638',lt:1,lac:'#2f4a8a',lacd:'#16244a',gl:'#f6dc94',gm:'#b88b38',gd:'#5a3c0e'}},
    {k:'hitam',n:'Hitam',desc:'Black lacquer, gold leaf',c:{ground:'#141210',sheet:'#1d1a17',ink:'#f1e7d4',accent:'#ebca82',gold:'#c9a050',pagefg:'#f1e7d4',lac:'#3d3630',lacd:'#080706',gl:'#fbe6a4',gm:'#cfa04a',gd:'#5e3f10'}},
    {k:'marun',n:'Marun',desc:'Maroon lacquer, gold leaf',c:{ground:'#3a0d16',sheet:'#52121f',ink:'#f6e6d6',accent:'#efcd88',gold:'#d0a656',pagefg:'#f6e6d6',lac:'#8a2a3e',lacd:'#2a0610',gl:'#fbe6a4',gm:'#cfa04a',gd:'#5e3f10'}},
    {k:'laut',n:'Laut',desc:'Teal lacquer, gold leaf',c:{ground:'#0f2f33',sheet:'#1a4a4d',ink:'#eef1e6',accent:'#f6dea0',gold:'#cfa65a',pagefg:'#eef1e6',lac:'#2f7a7b',lacd:'#0b2a2c',gl:'#fbe6a4',gm:'#cfa04a',gd:'#5e3f10'}},
    {k:'perang',n:'Perang',desc:'Brown timber, gold leaf',c:{ground:'#2a190e',sheet:'#5a3620',ink:'#f5e8d2',accent:'#f0cf8c',gold:'#d2a85a',pagefg:'#f5e8d2',lac:'#8e5a33',lacd:'#2e1a0c',gl:'#fbe6a4',gm:'#cfa04a',gd:'#5e3f10'}},
  ]});
