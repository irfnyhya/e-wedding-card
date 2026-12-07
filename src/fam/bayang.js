/* bayang (batch 3, redrawn): the card is plain paper with sunlight and shadow drawn on it. No object is shown, only
   the shadow it casts, drawn as crisp SVG shapes with a narrow penumbra and laid on the paper in the shade colour.
   Two layouts, each in light and dark paper:
     lubang  the light of a Malay house window falls across the card: the carved lubang angin (the fretted vent above
             the window) throws a band of diamond cuts at the head, the open casement a bright pane, the turned
             balusters of its sill a row of slim shadows below it. The rest of the card lies in shade.
             The wording sits in the bright pane, centred.
     daun    a spray of bamboo leaves hangs over the top of the card, in two depths (near leaves sharp and dark,
             far leaves soft and pale), and the wording is set flush left in the clear paper below it.
   Cover: tap "Buka Jemputan"; in lubang the shade lifts as the room fills with light, in daun the spray is drawn
   aside. Page: the same first screen with the venue; the photo, Hijri date and time below it.
   Skin: paper cards, a small shadow of the same object resting over each card's corner, italic headings. */
needFont('Rouge+Script');
const byF=v=>(+v).toFixed(1);
const byW=390,byH=760;
const bySvg=s=>K.uri(`<svg ${NS} viewBox="0 0 ${byW} ${byH}" preserveAspectRatio="none">${s}</svg>`);
const byBlur=(id,b)=>`<filter id="${id}" filterUnits="userSpaceOnUse" x="-60" y="-60" width="520" height="880"><feGaussianBlur stdDeviation="${b}"/></filter>`;

/* ---- lubang: the window. op = colour of the openings, wd = colour of the wood, in the mask's own terms ---- */
/* the sun is high and to the left, so the window's light lands skewed and a little keystoned: wider further from the wall */
const byP=(x,y)=>{const k=.9+.2*(y-70)/530;return [195+(x-195)*k+.14*(380-y),y]};
const byPt=(x,y)=>byP(x,y).map(byF).join(' ');
const byPoly=pts=>'M'+pts.map(([x,y])=>byPt(x,y)).join('L')+'Z';
const byRect=(x,y,w,h)=>byPoly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
const byWin=(op,wd)=>{
  // the lubang angin: a field of diamond cuts, each with a small diamond of wood left in its heart, rows offset
  let tr='';for(let r=0;r<4;r++){const y=95+r*28;for(let c=-1;c<11;c++){const x=60+c*30+(r%2?15:0)+15;
      tr+=byPoly([[x,y-13.5],[x+14,y],[x,y+13.5],[x-14,y]])+byPoly([[x,y-4.5],[x-4.5,y],[x,y+4.5],[x+4.5,y]])}}
  // small round cuts where four diamonds meet
  let dots='';for(let r=0;r<3;r++){const y=109+r*28;for(let c=0;c<10;c++){const x=60+c*30+(r%2?0:15)+15;if(x>62&&x<328){const [px,py]=byP(x,y);dots+=`<circle cx="${byF(px)}" cy="${byF(py)}" r="2.2"/>`}}}
  // the turned balusters of the sill: bulbous at the foot, slim at the neck
  const C=(a,b,c,d,e,f)=>`C${byPt(a,b)} ${byPt(c,d)} ${byPt(e,f)}`;
  let bal='';for(let x=52+13;x<338;x+=26){bal+=`M${byPt(x-3,540)}${C(x-3,548,x-7.5,554,x-7.5,566)}${C(x-7.5,579,x-3.5,583,x-3.5,590)}L${byPt(x-5.5,600)}L${byPt(x+5.5,600)}L${byPt(x+3.5,590)}${C(x+3.5,583,x+7.5,579,x+7.5,566)}${C(x+7.5,554,x+3,548,x+3,540)}Z`}
  return `<clipPath id="tc"><path d="${byRect(60,80,270,112)}"/></clipPath>
    <g fill="${op}"><g clip-path="url(#tc)"><path d="${tr}" fill-rule="evenodd"/>${dots}</g>
      <path d="${byRect(52,214,286,318)}${byRect(52,540,286,60)}"/></g>
    <path d="${bal}" fill="${wd}"/>`};
// shade: everywhere but the openings; light: the openings only; glow: the openings, much softer
const byLub=(()=>{let c=null;return ()=>c||(c={
  shade:bySvg(`<defs>${byBlur('b',1.6)}<mask id="m" maskUnits="userSpaceOnUse" x="-60" y="-60" width="510" height="880"><rect x="-60" y="-60" width="510" height="880" fill="#fff"/>${byWin('#000','#fff')}</mask></defs>
    <g filter="url(#b)"><rect x="-60" y="-60" width="510" height="880" fill="#fff" mask="url(#m)"/></g>`),
  glow:bySvg(`<defs>${byBlur('b',14)}<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="390" height="760">${byWin('#fff','#000')}</mask></defs>
    <g filter="url(#b)"><rect width="390" height="760" fill="#fff" mask="url(#m)"/></g>`),
  corner:K.uri(`<svg ${NS} viewBox="0 0 160 120">${byBlur('b',1.1)}<g filter="url(#b)" fill="#fff"><path transform="skewX(-8)" fill-rule="evenodd" d="${[...Array(12)].map((_,i)=>{const r=i/4|0,c=i%4,x=40+c*30+(r%2?15:0),y=20+r*28;return `M${x} ${y-13.5}L${x+14} ${y}L${x} ${y+13.5}L${x-14} ${y}Z M${x} ${y-4.5}L${x-4.5} ${y}L${x} ${y+4.5}L${x+4.5} ${y}Z`}).join('')}"/></g></svg>`)})})();

/* ---- daun: a spray of bamboo leaves. Each leaf: a short stalk, widest a third of the way, a long drawn point ---- */
const byLeaf=(x,y,a,L,bend)=>{const c=Math.cos(a),s=Math.sin(a),nx=-s,ny=c,w=L*.12,p=(t,k)=>[x+c*L*t+nx*k,y+s*L*t+ny*k];
  const tip=p(1,bend*L*.12),a1=p(.06,0),c1=p(.3,w),c2=p(.66,w*.75+bend*L*.06),c3=p(.66,-w*.75+bend*L*.06),c4=p(.3,-w);
  return `M${byF(x)} ${byF(y)}L${byF(a1[0])} ${byF(a1[1])}C${byF(c1[0])} ${byF(c1[1])} ${byF(c2[0])} ${byF(c2[1])} ${byF(tip[0])} ${byF(tip[1])}C${byF(c3[0])} ${byF(c3[1])} ${byF(c4[0])} ${byF(c4[1])} ${byF(a1[0])} ${byF(a1[1])}Z`};
// a stem along a quadratic curve; at each node a fan of leaves hanging down and away from it
const bySpray=(x0,y0,cx,cy,x1,y1,nodes,len,seed,sw)=>{const r=rng(seed);let st=`M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`,lv='';
  for(let i=1;i<=nodes;i++){const t=i/(nodes+.4),u=1-t,px=u*u*x0+2*u*t*cx+t*t*x1,py=u*u*y0+2*u*t*cy+t*t*y1;
    const n=3+(r()*3|0),base=1.75+r()*.5;
    for(let j=0;j<n;j++){const a=base+(j-(n-1)/2)*(.32+r()*.08),L=len*(.75+r()*.4)*(1-t*.25),bend=(r()-.5)*1.6;
      const sx=px+Math.cos(a)*6,sy=py+Math.sin(a)*6;st+=`M${byF(px)} ${byF(py)}L${byF(sx)} ${byF(sy)}`;lv+=byLeaf(sx,sy,a,L,bend)}}
  return `<path d="${st}" fill="none" stroke="#fff" stroke-width="${sw}" stroke-linecap="round"/><path d="${lv}" fill="#fff"/>`};
const byDaun=(()=>{let c=null;return ()=>c||(c={
  near:bySvg(`<defs>${byBlur('b',1.3)}</defs><g filter="url(#b)">${bySpray(430,-14,300,40,150,170,6,92,11,2.6)}${bySpray(420,210,382,250,352,350,3,70,7,2)}</g>`),
  far:bySvg(`<defs>${byBlur('b',4.2)}</defs><g filter="url(#b)">${bySpray(250,-40,170,30,20,96,5,84,23,3)}${bySpray(440,90,360,150,250,250,4,80,5,3)}</g>`),
  corner:K.uri(`<svg ${NS} viewBox="0 0 180 160">${byBlur('b',1)}<g filter="url(#b)">${bySpray(196,-8,150,20,80,70,3,64,3,2)}</g></svg>`)})})();

const byLay=th=>th.c.lay||'lubang';
const byDark=c=>parseInt(c.ground.slice(1,3),16)<128;
const byV=c=>{const l=c.lay||'lubang',dk=byDark(c),m=l==='daun'?byDaun():byLub();
  return `--shade:${c.shade};--sun:${c.sun};--lab:${c.lab};--nm:${c.nm||c.accent};--so:${c.so||(dk?.5:l==='daun'?.36:.2)};--fo:${c.fo||(dk?.32:.15)};--go:${dk?.55:.22};--gb:${dk?'soft-light':'normal'};--pbl:${dk?'multiply':'soft-light'}`+
    (l==='daun'?`;--bynear:${m.near};--byfar:${m.far};--bycorner:${m.corner}`:`;--byshade:${m.shade};--byglow:${m.glow};--bycorner:${m.corner}`)};
const byLight=lay=>lay==='daun'?'<i class="byg-sun"></i><i class="byg-far"></i><i class="byg-near"></i>':'<i class="byg-glow"></i><i class="byg-shd"></i>';
const byWhen=(o,lay)=>{const d=new Date((o.date||'')+'T00:00:00'),l=o.lang==='en'?'en':'ms';if(isNaN(d))return '';
  return lay==='daun'?`<p class="byg-d"><i>${DAYS[l][d.getDay()]}</i><span>${d.getDate()} ${MONTHS[l][d.getMonth()]} ${d.getFullYear()}</span></p>`
    :`<p class="byg-d"><i class="byg-dm"></i>${esc(fmtDate(o.date,o.lang))}<i class="byg-dm"></i></p>`};
const byNames=(n1,n2,tagN,cls='')=>`<${tagN} class="byg-n${cls}"><span class="byg-nm">${esc(n1)}</span><span class="byg-amp">&amp;</span><span class="byg-nm">${esc(n2)}</span></${tagN}>`;

FAMILY({key:'bayang',name:'Bayang',meaning:'Light and shadow',
  blurb:'Sunlight on plain paper: the shadow of a carved window, or of bamboo leaves, falls across your names.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Rouge Script', cursive",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),lay=byLay(th);
    return `<section class="page pg-bayang byg-${lay}" style="${byV(th.c)}">
      <div class="byg-first"><i class="byg-paper"></i>${byLight(lay)}
        <div class="byg-top">
          <p class="byg-k kicker reveal">${ev(o,L)}</p>
          ${byNames(n1,n2,'h1',' reveal d1')}
          <div class="reveal d2">${byWhen(o,lay)}</div>
          ${o.venue?`<p class="byg-ven reveal d2">${esc(o.venue)}</p>`:''}
        </div>
      </div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=byLay(th);
    return `<div class="cover cv-bayang byg-${lay}" style="${byV(th.c)}"><i class="byg-paper"></i>${byLight(lay)}
      <div class="byg-txt"><p class="byg-k">${ev(o,L)}</p>${byNames(n1,n2,'p')}${byWhen(o,lay)}</div>
      <div class="byg-foot">${guest?`<p class="byg-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="byg-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+byV(th.c);el.classList.add('byg-'+byLay(th));
    const sc=$('.scroller',el),pg=$('.pg-bayang',el),sh=$('.sheet',el);
    const fit=()=>{if(sc&&pg&&sc.clientHeight>240)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();setTimeout(fit,900);if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    // below the first screen, as the first card: the couple's photo, the Hijri date, the time and the button
    if(pg&&sh){const en=o.lang==='en',t=timeRange(o.start,o.end,o.lang);
      sh.insertAdjacentHTML('afterbegin',`<section class="sec byg-lead" data-s="photo">
        ${o.bismillah?'<p class="byg-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}<i class="byg-rule"></i>${o.hijri?`<p class="byg-hj">${esc(o.hijri)}</p>`:''}${t?`<p class="byg-time"><small>${en?'Time':'Masa'}</small>${t}</p>`:''}
        <a class="byg-btn" href="#" data-go="${o.x_rsvp?'rsvp':'when'}">${o.x_rsvp?(en?'Kindly reply':'Sahkan Kehadiran'):(en?'Event details':'Maklumat Majlis')}</a></section>`);
      const ph=$('.couple-ph.front',pg),ld=$('.byg-lead',sh);if(ph&&ld){ph.classList.add('byg-ph');ld.prepend(ph)}}
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the two layouts
  themes:[
    {k:'putih',n:'Putih',desc:'Ivory paper in the light of a carved window',c:{show:1,lay:'lubang',ground:'#f4efe6',sheet:'#fbf8f2',ink:'#3a342e',accent:'#5a3f2e',gold:'#a88a5e',pagefg:'#3a342e',lab:'#6a5a4a',nm:'#563a28',shade:'#5e4c3c',sun:'#ffc985'}},
    {k:'pasir',n:'Pasir',desc:'Sand paper under bamboo leaves',c:{lay:'daun',ground:'#efe5d3',sheet:'#f9f2e6',ink:'#3e3225',accent:'#6a4a2c',gold:'#ad8854',pagefg:'#3e3225',lab:'#6d5a45',nm:'#5e3f22',shade:'#5a4430',sun:'#ffcf8a'}},
    {k:'sage',n:'Sage',desc:'Pale sage paper under bamboo leaves',c:{show:1,lay:'daun',ground:'#e8ece0',sheet:'#f4f6ee',ink:'#2c372d',accent:'#34503a',gold:'#988f62',pagefg:'#2c372d',lab:'#4d5d4c',nm:'#2f4a35',shade:'#33463a',sun:'#ffe2a8'}},
    {k:'jambu',n:'Jambu',desc:'Blush paper in the light of a carved window',c:{show:1,lay:'lubang',ground:'#f5e8e2',sheet:'#fcf4f1',ink:'#46302d',accent:'#7a4646',gold:'#bf9070',pagefg:'#46302d',lab:'#7a5856',nm:'#73393a',shade:'#7a4a44',sun:'#ffc29a'}},
    {k:'batu',n:'Batu',desc:'Stone-grey paper in window light',c:{lay:'lubang',ground:'#ebe9e4',sheet:'#f6f5f2',ink:'#33322f',accent:'#474440',gold:'#a69c88',pagefg:'#33322f',lab:'#5e5b55',nm:'#3e3b37',shade:'#46423c',sun:'#ffdcae'}},
    {k:'senja',n:'Senja Biru',desc:'Powder-blue paper under bamboo leaves',c:{lay:'daun',ground:'#e3e9f0',sheet:'#f2f5f9',ink:'#26303e',accent:'#2f4060',gold:'#ad9576',pagefg:'#26303e',lab:'#4c596c',nm:'#2b3c5e',shade:'#2e3b55',sun:'#ffc89c'}},
    {k:'zaitun',n:'Zaitun',desc:'Olive paper, bamboo shadows, cream type',c:{show:1,lay:'daun',ground:'#45432f',sheet:'#57553d',ink:'#f1ecd8',accent:'#f6f0da',gold:'#d6bf86',pagefg:'#f1ecd8',lab:'#e0d6b2',nm:'#f8f1d8',shade:'#000',sun:'#ffd28a',so:.5,fo:.3}},
    {k:'arang',n:'Arang',desc:'Charcoal paper, a pane of warm window light',c:{show:1,lay:'lubang',ground:'#2c2a27',sheet:'#383532',ink:'#efe9de',accent:'#f5efe4',gold:'#cdb48a',pagefg:'#efe9de',lab:'#dccdb0',nm:'#f7efe0',shade:'#000',sun:'#ffbf7a',so:.55}},
  ]});
