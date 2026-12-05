/* bayang (round 11c): a plain cotton card in late afternoon sun, brought to the Malaysian wedding-card convention.
   The window's light falls on the middle of the card as one bright pane; the edges lie in soft warm shade, and the
   shadows of coconut fronds rest along the top-right and bottom-left corners the way a printed floral corner would.
   A blind-debossed double border. Nothing sits behind the words: kicker, names in Rouge Script, the date, the guest.
   Cover: tap "Buka Jemputan"; the shadows slide off as the light moves, then the card lifts away.
   Page: one screen (kicker, names, date row, venue); the photo, Hijri date, time and button below it.
   Skin: cotton cards with italic headings and a frond shadow resting over each card's corner. */
needFont('Rouge+Script');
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
// the light: one bright slanted pane over the middle; everything round it lies in shade (white = shade in the mask)
const byPane=fill=>`<path d="M40 30h290l26 700h-290z" fill="${fill}"/>`;
const byShade=()=>`<defs><mask id="w" maskUnits="userSpaceOnUse" x="-50" y="-50" width="500" height="860"><rect x="-50" y="-50" width="500" height="860" fill="#fff"/>${byPane('#000')}</mask></defs><rect x="-50" y="-50" width="500" height="860" fill="#fff" mask="url(#w)"/>`;
let byCache=null;
// fronds along the top edge from the right corner and along the foot from the left corner; their leaflets stay in the margins
const byVars=()=>byCache||(byCache=`--byshade:${byMask(byShade(),16)};--bylit:${byMask(byPane('#fff'),18)};--byfrond:${byMask(byFrond(440,-34,330,46,196,30,26,78,5)+byFrond(424,40,372,190,398,330,18,62,8)+byFrond(-46,812,40,700,196,712,24,74,9)+byFrond(-30,480,26,600,-6,740,16,56,4),2.4)};--bysmall:${byMask(byFrond(200,-10,130,60,40,220,22,80,3),1.6,200,240)}`);
const byT=c=>`;--shade:${c.shade};--sun:${c.sun};--so:${c.so||.26};--fo:${c.fo||.3};--lb:${c.lb||'multiply'};--lo:${c.lo||.22};--lab:${c.lab}`;
/* the date row: day | big date | month year */
const byRow=o=>{const d=new Date((o.date||'')+'T00:00:00'),l=o.lang==='en'?'en':'ms';if(isNaN(d))return '';
  return `<div class="byg-row"><span>${DAYS[l][d.getDay()]}</span><b>${d.getDate()}</b><span>${MONTHS[l][d.getMonth()]} ${d.getFullYear()}</span></div>`};
const byLight=()=>`<i class="byg-lit"></i><i class="byg-shade"></i><i class="byg-frond"></i><i class="byg-sun"></i>`;
FAMILY({key:'bayang',name:'Bayang',meaning:'Window shadows',
  blurb:'A plain cotton card in late afternoon sun: the window light on the middle, soft shade and coconut-frond shadows over the corners, the names in a flowing script. The shadows slide off and the card lifts to open.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Rouge Script', cursive",b:"'Cormorant Garamond', serif"},ms:1400,
  page(o,th,L){const [n1,n2]=coverNames(o);
    return `<section class="page pg-bayang" style="${byVars()+byT(th.c)}"><i class="byg-desk"></i>
      <div class="byg-first">${byLight()}<i class="byg-deb"></i>
        <div class="byg-top">
          <p class="byg-k kicker reveal">${ev(o,L)}</p>
          <h1 class="byg-names reveal d1"><span class="byg-nm">${esc(n1)}</span><span class="byg-amp">&amp;</span><span class="byg-nm">${esc(n2)}</span></h1>
          <div class="reveal d2">${byRow(o)}</div>
          ${o.venue?`<p class="byg-ven reveal d2">${esc(o.venue)}</p>`:''}
        </div>
      </div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-bayang" style="${byVars()+byT(th.c)}"><div class="byg-card"><i class="byg-desk"></i><i class="byg-deb"></i>
        <div class="byg-foot">${guest?`<p class="byg-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="byg-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>
      ${byLight()}
      <div class="byg-txt"><p class="byg-k">${ev(o,L)}</p><p class="byg-n"><span class="byg-nm">${esc(n1)}</span><span class="byg-amp">&amp;</span><span class="byg-nm">${esc(n2)}</span></p><p class="byg-d">${esc(fmtDate(o.date,o.lang))}</p></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+byVars()+byT(th.c);const sc=$('.scroller',el),pg=$('.pg-bayang',el),sh=$('.sheet',el);
    // below the first screen, as the first card: the couple's photo, the Hijri date, the time and the button
    if(pg&&sh){const en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
      sh.insertAdjacentHTML('afterbegin',`<section class="sec byg-lead" data-s="photo">
        <i class="byg-rule"></i>${o.hijri?`<p class="byg-hj">${esc(o.hijri)}</p>`:''}${t?`<p class="byg-time"><small>${en?'Time':'Masa'}</small>${esc(t)}</p>`:''}
        <a class="byg-pill" href="#" data-go="${o.x_rsvp?'rsvp':'when'}">${o.x_rsvp?(en?'Kindly reply':'Sahkan Kehadiran'):(en?'Event details':'Maklumat Majlis')}</a></section>`);
      const ph=$('.couple-ph.front',pg),ld=$('.byg-lead',sh);if(ph&&ld){ph.classList.add('byg-ph');ld.prepend(ph)}}
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'putih',n:'Putih',desc:'Warm ivory cotton in late sun',c:{ground:'#f3eee5',sheet:'#fbf8f2',ink:'#3b3631',accent:'#5b4535',gold:'#b39368',pagefg:'#3b3631',lab:'#6a5f55',shade:'#6a5646',sun:'#ffd9a0'}},
    {k:'pasir',n:'Pasir',desc:'Sand cotton, honey light',c:{ground:'#efe5d4',sheet:'#f8f1e5',ink:'#3e3225',accent:'#6a4a2c',gold:'#ad8854',pagefg:'#3e3225',lab:'#6d5a45',shade:'#5e4630',sun:'#ffcf8a'}},
    {k:'sage',n:'Sage',desc:'Sage-tint cotton, green shadows',c:{ground:'#e9ecdf',sheet:'#f4f6ee',ink:'#2f3a2f',accent:'#3d5341',gold:'#a0976a',pagefg:'#2f3a2f',lab:'#556353',shade:'#3e4c40',sun:'#ffe2a8'}},
    {k:'jambu',n:'Jambu',desc:'Blush cotton, rosy afternoon light',c:{ground:'#f6e9e4',sheet:'#fcf4f1',ink:'#46302d',accent:'#7a4646',gold:'#bf9070',pagefg:'#46302d',lab:'#78585a',shade:'#7a4e48',sun:'#ffc9a6'}},
    {k:'batu',n:'Batu',desc:'Pale stone cotton on a limestone sill',c:{ground:'#ebe9e4',sheet:'#f6f5f2',ink:'#33322f',accent:'#474440',gold:'#a69c88',pagefg:'#33322f',lab:'#5e5b55',shade:'#4a4640',sun:'#ffdcae'}},
    {k:'senja',n:'Senja Biru',desc:'Powder-blue cotton under the last light',c:{ground:'#e4e9f0',sheet:'#f2f5f9',ink:'#26303e',accent:'#2f4060',gold:'#ad9576',pagefg:'#26303e',lab:'#4f5b6d',shade:'#33405a',sun:'#ffc89c'}},
    {k:'zaitun',n:'Zaitun',desc:'Olive card, cream type, gold light',c:{ground:'#434130',sheet:'#57553d',ink:'#f1ecd8',accent:'#f6f0da',gold:'#d6bf86',pagefg:'#f1ecd8',lab:'#fcf8ea',shade:'#000',sun:'#ffd28a',so:.22,fo:.4,lb:'soft-light',lo:.3}},
    {k:'arang',n:'Arang',desc:'Charcoal card, ivory type, a band of sun',c:{ground:'#2b2a28',sheet:'#363432',ink:'#efe9de',accent:'#f5efe4',gold:'#cdb48a',pagefg:'#efe9de',lab:'#ddd0b6',shade:'#000',sun:'#ffc88a',so:.5,fo:.45,lb:'soft-light',lo:.45}},
  ]});
