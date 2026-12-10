/* manik (2026-12-10): Manik Mutiara, beaded pearl couture on organza.
   Answers the trend for tactile luxury cards; the motifs and layout are our own:
   - a sirih leaf (or a round locket ringed with pearl scallops) outlined in hand-sewn beads: a row of pearls, a row of gold seed beads inside it and
     a finer row of small pearls, each bead a shaded sphere with its own highlight; a pearl drop hangs from the leaf;
   - the ground is organza: a fine weave, a diagonal sheen and a few scattered sequins;
   - a strand of pearls is swagged across the foot of the cover.
   Cover: tap "Leraikan Manik"; the strand unthreads, its pearls falling one after another, and the cover fades.
   On the page the outline sews itself in, bead by bead.
   Skin: organza-white cards edged top and bottom with a row of pearls, script headings. */
needFont('Corinthia:wght@400;700');
needFont('Tenor Sans');
const mnC={};let mnN=0;
const mnF=v=>(+v).toFixed(1);
const mnLay=th=>th.c.lay||'sirih';

/* walk a closed polyline and put a point every `step` along it */
const mnSample=(pts,step,closed=true)=>{const P=closed?[...pts,pts[0]]:pts,out=[];let carry=0;
  for(let i=0;i<P.length-1;i++){const [x0,y0]=P[i],[x1,y1]=P[i+1],L=Math.hypot(x1-x0,y1-y0);let d=carry;
    while(d<L){out.push([x0+(x1-x0)*d/L,y0+(y1-y0)*d/L]);d+=step}carry=d-L}
  return out};
const mnScale=(pts,s,cx,cy)=>pts.map(([x,y])=>[cx+(x-cx)*s,cy+(y-cy)*s]);
/* cubic segments [x0,y0,c1x,c1y,c2x,c2y,x1,y1,...] to a dense polyline */
const mnBez=d=>{const pts=[];let [x,y]=d;for(let i=2;i<d.length;i+=6){const [a,b,c,e,f,g]=d.slice(i,i+6);
    for(let k=1;k<=40;k++){const t=k/40,u=1-t;pts.push([u*u*u*x+3*u*u*t*a+3*u*t*t*c+t*t*t*f,u*u*u*y+3*u*u*t*b+3*u*t*t*e+t*t*t*g])}x=f;y=g}
  return pts};
/* the sirih leaf, point up: broad convex sides, round lobes and a shallow notch at the stalk */
const mnLeaf=()=>mnBez('150 30 166 66 262 108 264 186 266 250 218 282 180 274 166 271 155 262 150 252 145 262 134 271 120 274 82 282 34 250 36 186 38 108 134 66 150 30'.split(' ').map(Number));
/* the locket: a round medallion */
const mnLoket=()=>{const p=[];for(let i=0;i<200;i++){const t=i/200*Math.PI*2;p.push([150+112*Math.sin(t),168-112*Math.cos(t)])}return p};
const MN_SHAPE={sirih:{pts:mnLeaf,cx:150,cy:176,drop:[150,252]},loket:{pts:mnLoket,cx:150,cy:168,drop:[150,280]}};

/* the beaded outline; viewBox 300 x 340 */
const mnSVG=(c,lay,ini,cls='')=>{const k='s'+lay+cls+ini+Object.values(c).join('');if(mnC[k])return mnC[k];
  const S=MN_SHAPE[lay]||MN_SHAPE.sirih,base=S.pts(),id='mn'+(++mnN);
  const outer=mnSample(base,10.6),seeds=mnSample(mnScale(base,.87,S.cx,S.cy),6.4),inner=mnSample(mnScale(base,.79,S.cx,S.cy),8.4);
  let i=0;const bead=(x,y,r,g)=>`<circle class="mnk-bd" style="--i:${i++}" cx="${mnF(x)}" cy="${mnF(y)}" r="${r}" fill="url(#${id}${g})"/>`;
  const [dx,dy]=S.drop;
  let sc='';if(lay==='loket')for(let j=0;j<16;j++){const a0=j/16*Math.PI*2;for(let q=1;q<6;q++){const a=a0+q/6*(Math.PI*2/16),rr=124+Math.sin(q/6*Math.PI)*12;sc+=bead(150+rr*Math.sin(a),168-rr*Math.cos(a),2.3,'p')}sc+=bead(150+126*Math.sin(a0),168-126*Math.cos(a0),2.6,'g')}
  // the drop: three seed beads and a teardrop pearl hanging from the leaf
  const drop=`<g class="mnk-drop">${[0,1,2].map(j=>`<circle cx="${dx}" cy="${dy+7+j*6.4}" r="2.4" fill="url(#${id}g)"/>`).join('')}
    <path d="M${dx} ${dy+24}C${dx+7} ${dy+32} ${dx+9} ${dy+40} ${dx} ${dy+46}C${dx-9} ${dy+40} ${dx-7} ${dy+32} ${dx} ${dy+24}Z" fill="url(#${id}p)"/></g>`;
  const svg=`<svg class="mnk-svg${cls}" viewBox="0 0 300 ${lay==='loket'?330:300}" aria-hidden="true"><defs>
    <radialGradient id="${id}p" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="${c.plh}"/><stop offset=".35" stop-color="${c.pl}"/><stop offset="1" stop-color="${c.pls}"/></radialGradient>
    <radialGradient id="${id}g" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#fff8e4"/><stop offset=".4" stop-color="${c.sd}"/><stop offset="1" stop-color="${c.sds}"/></radialGradient></defs>
    <g class="mnk-n">${sc}</g><g class="mnk-o">${outer.map(([x,y])=>bead(x,y,4.6,'p')).join('')}</g><g class="mnk-s">${seeds.map(([x,y])=>bead(x,y,2.3,'g')).join('')}</g>
    <g class="mnk-n">${inner.map(([x,y])=>bead(x,y,2.6,'p')).join('')}</g>${drop}
    ${ini?`<text x="${S.cx}" y="${S.cy+20}" text-anchor="middle" class="mnk-ini" fill="${c.ini}">${esc(ini)}</text>`:''}</svg>`;
  return mnC[k]=svg};

/* the swag strand across the foot of the cover; each pearl falls on its own */
const mnStrand=c=>{const id='mn'+(++mnN),pts=[];for(let t=0;t<=1.0001;t+=1/40){const x=-6+312*t,y=6+48*4*t*(1-t);pts.push([x,y])}
  return `<svg class="mnk-str" viewBox="0 0 300 64" preserveAspectRatio="none" aria-hidden="true"><defs><radialGradient id="${id}" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="${c.plh}"/><stop offset=".35" stop-color="${c.pl}"/><stop offset="1" stop-color="${c.pls}"/></radialGradient></defs>
    ${pts.map(([x,y],i)=>`<circle style="--i:${i}" cx="${mnF(x)}" cy="${mnF(y)}" r="4.4" fill="url(#${id})"/>`).join('')}</svg>`};

/* the organza: a fine weave and a few sequins */
const mnWeave=c=>{const k='w'+c.wv;return mnC[k]||(mnC[k]=K.uri(`<svg ${NS} width="4" height="4" viewBox="0 0 4 4"><path d="M0 .5H4M.5 0V4" stroke="${c.wv}" stroke-width=".6"/></svg>`))};
const mnSeq=c=>{const k='q'+c.sq;return mnC[k]||(mnC[k]=K.uri(`<svg ${NS} width="180" height="220" viewBox="0 0 180 220"><g fill="${c.sq}"><circle cx="22" cy="30" r="2.2"/><circle cx="140" cy="18" r="1.6"/><circle cx="96" cy="88" r="2"/><circle cx="12" cy="150" r="1.5"/><circle cx="160" cy="132" r="2.3"/><circle cx="70" cy="196" r="1.7"/></g><g fill="#fff" opacity=".8"><circle cx="21.3" cy="29.2" r=".7"/><circle cx="95.4" cy="87.3" r=".6"/><circle cx="159.2" cy="131.2" r=".7"/></g></svg>`))};
const mnV=c=>`--mnwv:${mnWeave(c)};--mnsq:${mnSeq(c)};--mnpl:${c.pl};--mnpls:${c.pls};--mnplh:${c.plh};--mnnm:${c.nm};--mnlab:${c.lab}`;
const mnWhen=o=>o.date?esc(fmtDate(o.date,o.lang)):'';
const mnNames=(n1,n2,tag)=>`<${tag} class="mnk-names" style="--nl:${Math.max(6,String(n1).length,String(n2).length)}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`;

FAMILY({key:'manik',name:'Manik Mutiara',meaning:'Pearls sewn on organza',
  blurb:'A sirih leaf or a locket sewn in pearls and gold seed beads on sheer organza; a strand of pearls unthreads to open it.',
  fonts:{d:"'Tenor Sans', sans-serif",s:"'Corinthia', cursive",b:"'Tenor Sans', sans-serif"},ms:1500,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=mnLay(th),tm=typeof timeRange==='function'?timeRange(o.start,o.end,o.lang):'';
    return `<section class="page pg-manik mnk-${lay}" style="${mnV(th.c)}"><div class="mnk-fold">
      <p class="mnk-ev reveal">${ev(o,L)}</p>
      <div class="mnk-mw">${mnSVG(th.c,lay,K.initials(o).join(''),' sew')}</div>
      <div class="mnk-txt"><div class="reveal d1">${mnNames(n1,n2,'h1')}</div><p class="mnk-date reveal d2">${mnWhen(o)}</p>${o.venue?`<p class="mnk-ven reveal d2">${esc(o.venue)}</p>`:''}</div></div>
      <div class="mnk-more">${o.bismillah?'<p class="mnk-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}${o.hijri?`<p class="mnk-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="mnk-tm">${tm}</p>`:''}
        <a class="mnk-btn" data-go="when" href="#">${en?'Date & venue':'Tarikh & tempat'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=mnLay(th);
    return `<div class="cover cv-manik mnk-${lay}" style="${mnV(th.c)}">
      <p class="mnk-ev">${ev(o,L)}</p>
      <div class="mnk-mw">${mnSVG(th.c,lay,K.initials(o).join(''))}</div>
      <div class="mnk-txt">${mnNames(n1,n2,'p')}<p class="mnk-date">${mnWhen(o)}</p></div>
      <div class="mnk-foot">${guest?`<p class="mnk-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="mnk-open" ${attr}>${en?'Unthread the pearls':'Leraikan Manik'}</${tag}></div>
      ${mnStrand(th.c)}</div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+mnV(th.c);const sc=$('.scroller',el),pg=$('.pg-manik',el);
    const fit=()=>{if(sc&&pg&&sc.clientHeight>300)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    const ph=$('.couple-ph.front',el),more=pg&&$('.mnk-more',pg);if(ph&&more){more.prepend(ph);ph.classList.add('mnk-ph')}
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // pl/pls/plh the pearl, its shade and highlight; sd/sds the gold seed beads; wv the organza weave, sq the sequins;
  // ini the initials inside the leaf, nm the names, lab the quieter words
  themes:[
    {k:'blush',n:'Blush',desc:'Ivory pearls on blush organza',c:{show:1,lay:'sirih',ground:'#f4e3df',sheet:'#fffbf9',ink:'#3e2c2c',accent:'#9a5a5e',gold:'#b8916a',pagefg:'#4a3232',
      pl:'#f7f1ea',pls:'#c9b6ab',plh:'#ffffff',sd:'#d8b77a',sds:'#8c6a34',wv:'#ead2cc',sq:'#e9c6a6',ini:'#9a5a5e',nm:'#7c4448',lab:'#9a7a72'}},
    {k:'gading',n:'Gading',desc:'Pearls on ivory organza',c:{show:1,lay:'loket',ground:'#f5f0e6',sheet:'#fffdf8',ink:'#33302a',accent:'#8a7448',gold:'#b8975a',pagefg:'#3a352c',
      pl:'#fbf8f2',pls:'#cdbfa8',plh:'#ffffff',sd:'#d9b872',sds:'#876530',wv:'#ebe3d2',sq:'#e2cfa2',ini:'#8a7448',nm:'#6a5530',lab:'#8f846c'}},
    {k:'champagne',n:'Champagne',desc:'Pearls on champagne organza',c:{show:1,lay:'sirih',ground:'#eedfc8',sheet:'#fffaf1',ink:'#3a3024',accent:'#8c6a3a',gold:'#a8823e',pagefg:'#3e3224',
      pl:'#fbf5ea',pls:'#c7b192',plh:'#ffffff',sd:'#cfa65a',sds:'#7c5a22',wv:'#e3d1b4',sq:'#d9b97a',ini:'#8c6a3a',nm:'#6e5028',lab:'#8f7a5c'}},
    {k:'sage',n:'Sage',desc:'Pearls on sage organza',c:{show:1,lay:'loket',ground:'#e3e8dc',sheet:'#fbfcf8',ink:'#2c342a',accent:'#5d7356',gold:'#a8925a',pagefg:'#303a2c',
      pl:'#fbfbf6',pls:'#b9c0ad',plh:'#ffffff',sd:'#d3b674',sds:'#836530',wv:'#d6ddcc',sq:'#cfd8c2',ini:'#5d7356',nm:'#4a5e44',lab:'#7a8670'}},
    {k:'biru',n:'Biru Debu',desc:'Pearls on dusty blue organza',c:{show:1,lay:'sirih',ground:'#dfe6ee',sheet:'#fbfcfe',ink:'#26303c',accent:'#4e6684',gold:'#a8925e',pagefg:'#2a3444',
      pl:'#fbfbfa',pls:'#b4bfcc',plh:'#ffffff',sd:'#d6bb7e',sds:'#866832',wv:'#d2dbe6',sq:'#c8d4e2',ini:'#4e6684',nm:'#3e5470',lab:'#76849a'}},
    {k:'lilac',n:'Lilac',desc:'Pearls on lilac organza',c:{show:1,lay:'loket',ground:'#ebe3f0',sheet:'#fdfbfe',ink:'#332a3c',accent:'#7a5e94',gold:'#ad9160',pagefg:'#382c44',
      pl:'#fcfafb',pls:'#c4b6cc',plh:'#ffffff',sd:'#d6b97c',sds:'#866632',wv:'#e0d5e8',sq:'#dccbe6',ini:'#7a5e94',nm:'#634a7c',lab:'#8a7c96'}},
    {k:'hitam',n:'Hitam',desc:'Pearls on black organza',c:{show:1,lay:'sirih',ground:'#17161a',sheet:'#fbf9f5',ink:'#26242a',accent:'#4a4250',gold:'#cdb07a',pagefg:'#efe9df',
      pl:'#f6f1e8',pls:'#8e8780',plh:'#ffffff',sd:'#d9b872',sds:'#7a5a24',wv:'#222126',sq:'#5a5560',ini:'#f1e6d2',nm:'#f4ecdf',lab:'#c9b998'}},
    {k:'moka',n:'Moka',desc:'Pearls on mocha organza',c:{lay:'loket',ground:'#4a3a32',sheet:'#fcf8f3',ink:'#33281f',accent:'#6e5444',gold:'#d6b47a',pagefg:'#f3e9dc',
      pl:'#f8f2e8',pls:'#a8988a',plh:'#ffffff',sd:'#ddbd7a',sds:'#7d5c26',wv:'#54433a',sq:'#7a665a',ini:'#f3e6d0',nm:'#f6ecdc',lab:'#d6c09a'}},
  ]});
