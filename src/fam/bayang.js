/* bayang: a heavy cotton-rag card, deckle-edged, lying on a table at about five in the afternoon. Late sun comes through a
   four-pane window and lies across the card in warm slanted panes; the window bars and a coconut frond outside throw soft
   shadows over it. Nothing is printed but the words: a blind-debossed border and a large debossed day number, the names
   in a light serif set off-centre, the details in small spaced sans.
   Cover: tap "Buka Jemputan"; the shadows slide off as the light moves, then the card lifts away.
   Page: the same card in full light, a faint frond shadow in one corner. Skin: cotton cards with italic headings and a
   frond shadow resting over each card's corner. */
const byF=v=>(+v).toFixed(1);
// a coconut frond: a curved rachis with long narrow leaflets on both sides, shorter towards the tip
const byFrond=(x0,y0,cx,cy,x1,y1,n,len,seed)=>{const r=rng(seed);let s=`<path d="M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}" fill="none" stroke="#fff" stroke-width="3.2"/>`;
  for(let i=2;i<n;i++){const t=i/n,u=1-t,px=u*u*x0+2*u*t*cx+t*t*x1,py=u*u*y0+2*u*t*cy+t*t*y1;
    const tx=2*u*(cx-x0)+2*t*(x1-cx),ty=2*u*(cy-y0)+2*t*(y1-cy),a=Math.atan2(ty,tx),L=len*(1-t*.62)*(.85+r()*.3);
    [-1,1].forEach(sd=>{const b=a+sd*(.95+r()*.25),ex=px+Math.cos(b)*L,ey=py+Math.sin(b)*L+L*.18,mx=px+Math.cos(b)*L*.5,my=py+Math.sin(b)*L*.5,w=2.6+L*.03;
      const nx=-Math.sin(b)*w,ny=Math.cos(b)*w;
      s+=`<path d="M${byF(px)} ${byF(py)}Q${byF(mx+nx)} ${byF(my+ny)} ${byF(ex)} ${byF(ey)}Q${byF(mx-nx*.4)} ${byF(my-ny*.4)} ${byF(px)} ${byF(py)}Z" fill="#fff"/>`})}
  return s};
const byMask=(inner,blur,W=390,H=760)=>K.uri(`<svg ${NS} viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${blur}"/></filter></defs><g filter="url(#f)">${inner}</g></svg>`);
// the lit window: four slanted panes (white = light); everything else is in shade
const byPanes=()=>{const p=(x,y,w,h,k)=>`<path d="M${x} ${y}h${w}l${k} ${h}h-${w}z" fill="#000"/>`;
  return `<defs><mask id="w" maskUnits="userSpaceOnUse" x="-50" y="-50" width="500" height="860"><rect x="-50" y="-50" width="500" height="860" fill="#fff"/>
    ${p(18,40,150,300,70)}${p(186,40,150,300,70)}${p(96,358,150,330,76)}${p(264,358,150,330,76)}</mask></defs><rect x="-50" y="-50" width="500" height="860" fill="#fff" mask="url(#w)"/>`};
const byLit=()=>{const p=(x,y,w,h,k)=>`<path d="M${x} ${y}h${w}l${k} ${h}h-${w}z" fill="#fff"/>`;return p(18,40,150,300,70)+p(186,40,150,300,70)+p(96,358,150,330,76)+p(264,358,150,330,76)};
let byCache=null;
const byVars=()=>byCache||(byCache=`--byshade:${byMask(byPanes(),7)};--bylit:${byMask(byLit(),9)};--byfrond:${byMask(byFrond(420,-30,250,120,120,430,30,120,5)+byFrond(430,250,330,330,250,560,22,90,9),2.2)};--bysmall:${byMask(byFrond(200,-10,130,60,40,220,22,80,3),1.6,200,240)}`);
const byT=c=>`;--shade:${c.shade};--sun:${c.sun};--so:${c.so||.3};--fo:${c.fo||.3};--lb:${c.lb||'multiply'};--lo:${c.lo||.38}`;
const byDay=o=>{const d=new Date((o.date||'')+'T00:00:00');return isNaN(d)?'':String(d.getDate())};
FAMILY({key:'bayang',name:'Bayang',meaning:'Window shadows',
  blurb:'A plain cotton card in late afternoon sun, the shadow of a window and a coconut frond lying across it, the names in a light serif. The shadows slide off and the card lifts to open.',
  fonts:{d:"'Jost', sans-serif",s:"'Cormorant Garamond', serif",b:"'Cormorant Garamond', serif"},ms:1400,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-bayang" style="${byVars()+byT(th.c)}"><i class="byg-desk"></i>
      <div class="byg-pcard reveal"><i class="byg-small"></i><i class="byg-deb"></i>
        <span class="byg-num" aria-hidden="true" data-n="${esc(byDay(o))}"></span>
        <p class="byg-k kicker">${ev(o,L)}</p>
        <h1 class="byg-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <ul class="byg-list">
          <li><a href="#" data-go="when"><small>${en?'Date':'Tarikh'}</small><b>${esc(fmtDate(o.date,o.lang))}</b></a></li>
          ${t?`<li><a href="#" data-go="when"><small>${en?'Time':'Masa'}</small><b>${esc(t)}</b></a></li>`:''}
          ${o.venue?`<li><a href="#" data-go="when"><small>${en?'Venue':'Tempat'}</small><b>${esc(o.venue)}</b></a></li>`:''}
        </ul>
        ${o.x_rsvp?`<a class="byg-pill" href="#" data-go="rsvp">${en?'Kindly reply':'Sahkan Kehadiran'}</a>`:''}
      </div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-bayang" style="${byVars()+byT(th.c)}"><i class="byg-desk"></i>
      <div class="byg-card"><i class="byg-deb"></i><span class="byg-num" aria-hidden="true" data-n="${esc(byDay(o))}"></span>
        <div class="byg-foot">${guest?`<p class="byg-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="byg-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>
      <i class="byg-lit"></i><i class="byg-shade"></i><i class="byg-frond"></i><i class="byg-sun"></i>
      <div class="byg-zone"><div class="byg-txt"><p class="byg-k">${ev(o,L)}</p><p class="byg-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p><p class="byg-d">${esc(fmtShort(o.date))}</p></div></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+byVars()+byT(th.c);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'putih',n:'Putih',desc:'Warm white cotton in late sun',c:{ground:'#d9cfc0',sheet:'#fbf8f2',ink:'#3b3631',accent:'#4a3f36',gold:'#b99a6a',pagefg:'#3b3631',shade:'#5a4a3c',sun:'#ffd9a0'}},
    {k:'pasir',n:'Pasir',desc:'Sand cotton on a warm oak table',c:{ground:'#b99f80',sheet:'#efe4d2',ink:'#3e3225',accent:'#5b4430',gold:'#b08a58',pagefg:'#2e241a',shade:'#4e3a28',sun:'#ffcf8a'}},
    {k:'sage',n:'Sage',desc:'Sage cotton with green shadows',c:{ground:'#c9cdbd',sheet:'#e9ecdf',ink:'#2f3a2f',accent:'#3f5342',gold:'#a39a6c',pagefg:'#2f3a2f',shade:'#36443a',sun:'#ffe2a8'}},
    {k:'jambu',n:'Jambu',desc:'Blush cotton, rosy afternoon light',c:{ground:'#dcc4bc',sheet:'#f6e8e2',ink:'#46302d',accent:'#7a4a48',gold:'#c09270',pagefg:'#46302d',shade:'#6a4440',sun:'#ffc9a6'}},
    {k:'batu',n:'Batu',desc:'Stone-grey cotton on a limestone sill',c:{ground:'#bfbcb5',sheet:'#e8e6e1',ink:'#33322f',accent:'#45433f',gold:'#a39a88',pagefg:'#262523',shade:'#3e3c38',sun:'#ffdcae'}},
    {k:'senja',n:'Senja Biru',desc:'Dusk-blue cotton under the last light',c:{ground:'#8c97a8',sheet:'#dde3ea',ink:'#26303e',accent:'#2f3d55',gold:'#b69a78',pagefg:'#1b2230',shade:'#2a3348',sun:'#ffc89c'}},
    {k:'zaitun',n:'Zaitun',desc:'Olive card, cream type, gold light',c:{ground:'#3d3b2a',sheet:'#5e5c40',ink:'#f1ecd8',accent:'#f6f0da',gold:'#d6bf86',pagefg:'#f1ecd8',shade:'#000',sun:'#ffd28a',so:.5,fo:.45,lb:'soft-light',lo:.6}},
    {k:'arang',n:'Arang',desc:'Charcoal card, ivory type, a thin band of sun',c:{ground:'#1f1e1d',sheet:'#3a3836',ink:'#efe9de',accent:'#f5efe4',gold:'#cdb48a',pagefg:'#efe9de',shade:'#000',sun:'#ffc88a',so:.55,fo:.5,lb:'soft-light',lo:.55}},
  ]});
