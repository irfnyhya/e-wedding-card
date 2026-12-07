/* embun (redrawn): morning dew, drawn in fine line on plain paper. Grass blades and a pandan leaf are outlined with a
   hairline, a pale tint and two veins; every drop of dew is a ring of ink with a lit window at the upper left, a bright
   caustic along its lower edge and, where it sits on a leaf, a faint shadow. Three layouts:
     titis   one blade arches in from the right and a single drop hangs from its tip; the day of the month is seen
             through the drop; the names are set centred below;
     rumput  a strip of wet grass along the foot of the card; the wording flush left above it;
     daun    one long pandan leaf laid corner to corner with dew beaded down its fold; the names in the upper corner,
             the event, date and venue in the lower one.
   Cover: tap, the hanging drop falls (titis) and the sheet fades as the dew settles (1.2 s).
   Skin: paper cards, Caslon headings over a blade with one drop hanging from its tip. */
needFont('Libre+Caslon+Display');needFont('Libre+Caslon+Text:ital,wght@0,400;0,700;1,400');
const eF=n=>(+n).toFixed(1);
const eLay=th=>th.c.lay||'titis';
const eBz=(p,t)=>{const u=1-t;return [0,1].map(k=>u*u*u*p[0][k]+3*u*u*t*p[1][k]+3*u*t*t*p[2][k]+t*t*t*p[3][k])};
const eBd=(p,t)=>{const u=1-t;return [0,1].map(k=>3*u*u*(p[1][k]-p[0][k])+6*u*t*(p[2][k]-p[1][k])+3*t*t*(p[3][k]-p[2][k]))};
const eAt=(p,t,off=0)=>{const [x,y]=eBz(p,t),[dx,dy]=eBd(p,t),l=Math.hypot(dx,dy)||1;return [x-dy/l*off,y+dx/l*off]};
/* a blade or a long leaf along a cubic: the outline, the midrib (or the fold) and two fine veins.
   o.strap keeps the width almost even until the tip (pandan); otherwise it tapers like grass. */
function eBlade(p,w0,c,o={}){const n=o.n||56,L=[],R=[],M=[],M2=[],V=[[],[],[],[]];
  for(let i=0;i<=n;i++){const t=i/n,[x,y]=eBz(p,t),[dx,dy]=eBd(p,t),l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;
    const w=(o.strap?w0*Math.pow(Math.max(0,1-Math.pow(t,4)),.55)*(.72+.28*Math.min(1,t*5)):w0*Math.pow(1-t,o.tp||.8))/2;
    const at=k=>eF(x+nx*w*k)+' '+eF(y+ny*w*k);
    L.push(at(1));R.push(at(-1));if(t<.95){M.push(at(o.fold||0));if(o.strap)M2.push(at((o.fold||0)+.09))}
    if(t<.86){V[0].push(at(.5));V[1].push(at(-.5));if(o.strap){V[2].push(at(.78));V[3].push(at(-.76))}}}
  const out='M'+L.join('L')+'L'+R.reverse().join('L')+'Z',vs=V.filter(v=>v.length).map(v=>'M'+v.join('L')).join('');
  return `<g${o.op?` opacity="${o.op}"`:''}><path d="${out}" fill="${o.fill||c.t}" stroke="${c.k}" stroke-width="${o.sw||.9}" stroke-linejoin="round"/>
    <path d="${vs}" fill="none" stroke="${c.k}" stroke-width=".4" opacity=".5"/>
    <path d="M${M.join('L')}${M2.length?'M'+M2.join('L'):''}" fill="none" stroke="${c.k}" stroke-width="${o.mw||.6}"/></g>`}
/* a drop sitting on a leaf, seen from above and lit from the upper left */
function eDrop(x,y,r,c){const sw=r>6?.85:.6,hw=Math.max(.7,r*.14);
  return `<g><ellipse cx="${eF(x+r*.34)}" cy="${eF(y+r*.5)}" rx="${eF(r*1.04)}" ry="${eF(r*.74)}" fill="${c.k}" opacity="${c.dk?.3:.12}"/>
    <circle cx="${eF(x)}" cy="${eF(y)}" r="${eF(r)}" fill="${c.dw}" stroke="${c.k}" stroke-width="${sw}"/>
    ${r>5?`<path d="M${eF(x+r*.7)} ${eF(y+r*.18)}A${eF(r*.72)} ${eF(r*.72)} 0 0 1 ${eF(x-r*.18)} ${eF(y+r*.7)}" fill="none" stroke="${c.hl}" stroke-width="${eF(hw)}" stroke-linecap="round"/>`:''}
    ${r>9?`<path d="M${eF(x+r*.2)} ${eF(y-r*.82)}A${eF(r*.84)} ${eF(r*.84)} 0 0 1 ${eF(x+r*.84)} ${eF(y-r*.1)}" fill="none" stroke="${c.k}" stroke-width=".45" opacity=".55"/>`:''}
    <ellipse cx="${eF(x-r*.36)}" cy="${eF(y-r*.38)}" rx="${eF(Math.max(.9,r*.27))}" ry="${eF(Math.max(.6,r*.16))}" transform="rotate(-38 ${eF(x-r*.36)} ${eF(y-r*.38)})" fill="${c.hl}"/></g>`}
/* a drop hanging from a tip, with the day of the month seen through it */
function eHang(tx,ty,R,c,day){const cx=tx,cy=ty+R*1.3;
  const d=`M${eF(tx)} ${eF(ty)}C${eF(tx-R*.1)} ${eF(ty+R*.34)} ${eF(cx-R)} ${eF(cy-R*.66)} ${eF(cx-R)} ${eF(cy)}A${R} ${R} 0 0 0 ${eF(cx+R)} ${eF(cy)}C${eF(cx+R)} ${eF(cy-R*.66)} ${eF(tx+R*.1)} ${eF(ty+R*.34)} ${eF(tx)} ${eF(ty)}Z`;
  const arc=(r,a0,a1)=>{const p=a=>eF(cx+r*Math.cos(a*Math.PI/180))+' '+eF(cy+r*Math.sin(a*Math.PI/180));return `M${p(a0)}A${eF(r)} ${eF(r)} 0 0 ${a1>a0?1:0} ${p(a1)}`};
  let hatch='';for(let i=0;i<7;i++)hatch+=arc(R*(.93-i*.035),-60+i*3,-8-i*2);
  return `<g class="emb-hang"><path d="${d}" fill="${c.dw}" stroke="${c.k}" stroke-width="1.05"/>
    <path d="${hatch}" fill="none" stroke="${c.k}" stroke-width=".4" opacity=".55"/>
    <path d="M${eF(cx-R*.62)} ${eF(cy+R*.62)}C${eF(cx-R*.2)} ${eF(cy+R*.48)} ${eF(cx+R*.2)} ${eF(cy+R*.56)} ${eF(cx+R*.5)} ${eF(cy+R*.74)}" fill="none" stroke="${c.k}" stroke-width=".5" opacity=".4"/>
    ${day?`<text x="${eF(cx)}" y="${eF(cy+R*.33)}" font-size="${eF(R*.98)}" text-anchor="middle" class="emb-dd">${day}</text>`:''}
    <path d="${arc(R*.84,34,146)}" fill="none" stroke="${c.hl}" stroke-width="${eF(R*.035+.4)}" stroke-linecap="round" opacity=".9"/>
    <path d="${arc(R*.74,200,238)}" fill="none" stroke="${c.hl}" stroke-width="${eF(R*.05+.6)}" stroke-linecap="round" opacity=".85"/>
    <circle cx="${eF(cx-R*.2)}" cy="${eF(cy-R*.68)}" r="1.6" fill="${c.hl}"/></g>`}

/* titis: viewBox 390 x 290; the main blade comes in from the right and its tip droops at x 196 */
const eTitis=(c,day)=>{const main=[[440,232],[372,26],[252,14],[200,178]],back=[[-40,250],[12,58],[112,24],[150,128]],low=[[420,340],[360,282],[330,250],[300,236]];
  return `<svg class="emb-art emb-a-titis" ${NS} viewBox="0 0 390 340" aria-hidden="true">
    ${eBlade(back,16,c,{op:.5,fill:c.paper})}${eDrop(...eAt(back,.42),3.4,c)}${eDrop(...eAt(back,.64,1),2.4,c)}${eDrop(...eAt(back,.97),2,c)}
    ${eBlade(low,11,c,{op:.45,fill:c.paper})}
    ${eBlade(main,30,c,{fold:.12})}
    ${eDrop(...eAt(main,.28,3),6,c)}${eDrop(...eAt(main,.45,-2),3.8,c)}${eDrop(...eAt(main,.6,1),2.8,c)}${eDrop(...eAt(main,.17,-5),2.6,c)}${eDrop(...eAt(main,.36,-6),2,c)}
    ${eHang(200,177,50,c,day)}</svg>`};
/* rumput: a strip of grass, viewBox 390 x 300, the tallest blades at the right */
const eRumput=c=>{const R=rng(7);let back='',front='',drops='';
  for(let i=0;i<34;i++){const x=-14+i*12.4+R()*7,right=x>250,h=(right?150:62)+R()*(right?120:70)+(x>330?20:0),lean=(R()-.42)*(h*.5),w=4.5+R()*4.5;
    const p=[[x,314],[x+lean*.05,314-h*.4],[x+lean*.55,314-h*.82],[x+lean,314-h]];
    if(i%3===1)back+=eBlade(p,w*.8,c,{op:.42,fill:c.paper,veins:0,sw:.7,mw:.4});
    else{front+=eBlade(p,w,c,{sw:.8,mw:.45});if(R()<.5||right){const t=.6+R()*.22;drops+=eDrop(...eAt(p,t),Math.min(w*.62,2.2+R()*3.2),c)}}}
  // one tall blade bowing over at the right, a drop hanging from its tip
  const bow=[[352,314],[344,170],[318,62],[262,86]];
  return `<svg class="emb-art emb-a-rumput" ${NS} viewBox="0 0 390 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${back}${front}${eBlade(bow,9,c,{sw:.8})}${drops}${eHang(262,85,9,c,'')}</svg>`};
/* daun: a pandan leaf corner to corner, a slimmer one behind it; viewBox 390 x 760 */
const eDaun=c=>{const leaf=[[-50,720],[40,330],[290,160],[396,330]],back=[[-40,640],[10,400],[140,270],[244,232]];
  const beads=[[.14,4],[.24,6.5],[.33,3.2],[.44,14],[.52,4.4],[.6,7.5],[.69,3],[.77,5],[.86,2.6]].map(([t,r],i)=>eDrop(...eAt(leaf,t,i%2?3:-2),r,c)).join('');
  return `<svg class="emb-art emb-a-daun" ${NS} viewBox="0 0 390 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${eBlade(back,22,c,{strap:1,op:.45,fill:c.paper,fold:.1})}${eDrop(...eAt(back,.55),2.6,c)}${eDrop(...eAt(back,.7,2),3.6,c)}
    ${eBlade(leaf,50,c,{strap:1,fold:-.08,mw:.7,sw:1,n:90})}${beads}</svg>`};

const eDate=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;return d&&!isNaN(d)?d:null};
const eNames=(o,tag,cls='')=>{const [n1,n2]=coverNames(o);return `<${tag} class="emb-n${cls}"><span>${esc(n1)}</span> <i>&amp;</i> <span>${esc(n2)}</span></${tag}>`};
const eV=c=>`--embk:${c.k};--embnm:${c.nm};--emblab:${c.lab};--embpaper:${c.paper}`;
/* the wording of each layout; pg = front page (reveal classes, h1) */
function eText(o,th,L,pg){const lay=eLay(th),d=eDate(o),en=o.lang==='en',rv=s=>pg?` reveal${s?' '+s:''}`:'',N=eNames(o,pg?'h1':'p',pg?' reveal':'');
  const dayName=d?DAYS[o.lang][d.getDay()]:'',my=d?`${MONTHS[o.lang][d.getMonth()]} ${d.getFullYear()}`:'';
  const ven=o.venue?`<p class="emb-ven">${esc(o.venue)}</p>`:'';
  if(lay==='titis')return `<div class="emb-txt emb-t-titis">${N}<p class="emb-ev${rv('d1')}">${ev(o,L)}</p>
      <div class="emb-when${rv('d2')}"><p>${esc(dayName)}${my?` · ${esc(my)}`:''}</p>${ven}</div></div>`;
  if(lay==='rumput')return `<div class="emb-txt emb-t-rumput"><p class="emb-ev${rv()}">${ev(o,L)}</p>${N}
      <div class="emb-when${rv('d2')}"><p><i>${esc(dayName)}</i>${d?`${d.getDate()} ${esc(my)}`:''}</p>${ven}</div></div>`;
  return `<div class="emb-txt emb-t-daun">${N}</div>
    <div class="emb-low${rv('d2')}"><p class="emb-ev">${ev(o,L)}</p><p class="emb-dt">${esc(fmtDate(o.date,o.lang))}</p>${ven}</div>`}
const eArt=(th,o)=>{const c=th.c,lay=eLay(th),d=eDate(o);return lay==='rumput'?eRumput(c):lay==='daun'?eDaun(c):eTitis(c,d?d.getDate():'')};
const eTheme=c=>({...c,paper:c.ground});
const EMB_HEAD=c=>K.uri(`<svg ${NS} viewBox="0 0 120 40"><path d="M4 14C34 4 70 2 98 12C92 9 60 7 4 14Z" fill="none" stroke="#000" stroke-width="1"/><path d="M8 13C40 6 72 5 96 11.5" fill="none" stroke="#000" stroke-width=".5"/>
  <path d="M98 12C97 16 91 20 91 25A7 7 0 0 0 105 25C105 20 99 16 98 12Z" fill="none" stroke="#000" stroke-width="1"/><path d="M93.6 22.6A4.6 4.6 0 0 1 96 19.8" fill="none" stroke="#000" stroke-width="1.3" stroke-linecap="round"/></svg>`);

FAMILY({key:'embun',name:'Embun',meaning:'Morning dew',
  blurb:'Dew on a grass blade or a pandan leaf, drawn in fine line on plain paper.',
  fonts:{d:"'Libre Caslon Text', serif",s:"'Libre Caslon Display', serif",b:"'Libre Caslon Text', serif"},ms:1250,
  page(o,th,L){const c=eTheme(th.c),lay=eLay(th),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang);
    return `<section class="page pg-embun emb-${lay}${c.dk?' emb-dk':''}" style="${eV(c)}">
      <div class="emb-fold">${eArt({c},o)}${eText(o,th,L,1)}</div>
      <div class="emb-more">
        ${o.bismillah?'<p class="emb-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <dl class="emb-leg">
          <div><dt>${en?'Date':'Tarikh'}</dt><dd>${esc(fmtDate(o.date,o.lang))}${o.hijri?`<small>${esc(o.hijri)}</small>`:''}</dd></div>
          ${tm?`<div><dt>${en?'Time':'Masa'}</dt><dd>${tm}</dd></div>`:''}
          ${o.venue?`<div><dt>${en?'Venue':'Tempat'}</dt><dd>${esc(o.venue)}${o.address?`<small>${esc(o.address)}</small>`:''}</dd></div>`:''}
        </dl>
        <a class="emb-go" data-go="when" href="#">${en?'Event details':'Maklumat majlis'}</a></div></section>`},
  // wording in the middle is laid out here per layout (the leaf and the grass make room), not by the engine
  custom:{mid:1},
  cover(o,th,L,guest,tag,attr){const c=eTheme(th.c),lay=eLay(th),en=o.lang==='en';
    return `<div class="cover cv-embun emb-${lay}${c.dk?' emb-dk':''}${o.coverPos==='mid'?' emb-mid':''}" style="${eV(c)}">
      ${eArt({c},o)}${eText(o,th,L,0)}
      <div class="emb-foot">${guest?`<p class="emb-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="emb-open" ${attr}>${en?'Open invitation':'Buka jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);const c=eTheme(th.c);el.classList.toggle('emb-dark',!!c.dk);el.style.cssText+=';'+eV(c)+';--embhead:'+EMB_HEAD(c);
    const sc=$('.scroller',el),pg=$('.pg-embun',el);
    const ph=pg&&$('.couple-ph.front',pg),more=pg&&$('.emb-more',pg);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg&&sc.clientHeight>240)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();setTimeout(fit,900);if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before; lay = which layout. k = line ink, t = leaf tint, dw = drop, hl = the light in a drop, nm = names, lab = small wording
  themes:[
    {k:'hijau',n:'Hijau Daun',desc:'Cream paper, one drop hanging from a grass blade',c:{lay:'titis',show:1,ground:'#f4f1e6',sheet:'#fbf9f1',ink:'#25301f',accent:'#1f3a24',gold:'#6d8456',pagefg:'#25301f',k:'#2b4630',t:'#e2e9cf',dw:'#eef2e2',hl:'#ffffff',nm:'#1f3a24',lab:'#4d6346'}},
    {k:'teal',n:'Teal',desc:'Deep teal, wet grass in pale line',c:{lay:'rumput',show:1,dk:1,ground:'#132e2e',sheet:'#1b3a3a',ink:'#e6f1ec',accent:'#eef6f2',gold:'#8fb8ad',pagefg:'#e6f1ec',k:'#cfe4dc',t:'#1c4140',dw:'#245150',hl:'#f4fffb',nm:'#f1f8f4',lab:'#a9cdc2'}},
    {k:'pucuk',n:'Pucuk',desc:'Pale lime paper, wet grass in green line',c:{lay:'rumput',show:1,ground:'#f2f2df',sheet:'#fafaee',ink:'#283318',accent:'#2f4a14',gold:'#6e8a33',pagefg:'#283318',k:'#33501a',t:'#e1eabb',dw:'#eef3d6',hl:'#ffffff',nm:'#2a4512',lab:'#5a6d3a'}},
    {k:'biru',n:'Biru Kabus',desc:'Misty white paper, a hanging drop in blue line',c:{lay:'titis',ground:'#eef2f2',sheet:'#f8fafa',ink:'#1c2b33',accent:'#1d3442',gold:'#5d7d8b',pagefg:'#1c2b33',k:'#24404f',t:'#d9e5e8',dw:'#e9f1f2',hl:'#ffffff',nm:'#1b3443',lab:'#4c6573'}},
    {k:'ungu',n:'Daun Ungu',desc:'Plum paper, a pandan leaf in pale line',c:{lay:'daun',show:1,dk:1,ground:'#24152a',sheet:'#2e1d35',ink:'#f1e6ef',accent:'#f6ecf3',gold:'#c7a6bf',pagefg:'#f1e6ef',k:'#e6d3e2',t:'#34213c',dw:'#44304c',hl:'#fff6fd',nm:'#f8eef5',lab:'#cdb3c7'}},
    {k:'jambu',n:'Keladi Jambu',desc:'Blush paper, a pandan leaf in berry line',c:{lay:'daun',show:1,ground:'#f8eeea',sheet:'#fcf6f3',ink:'#3a1e26',accent:'#5a2434',gold:'#a0596b',pagefg:'#3a1e26',k:'#5d2a37',t:'#f1dcd8',dw:'#f6e8e5',hl:'#ffffff',nm:'#56202f',lab:'#7d4a56'}},
    {k:'zaitun',n:'Zaitun',desc:'Olive paper, wet grass in cream line',c:{lay:'rumput',dk:1,ground:'#23230f',sheet:'#2d2d16',ink:'#f2eed8',accent:'#f4efd4',gold:'#c9c28c',pagefg:'#f2eed8',k:'#e6dfba',t:'#333318',dw:'#3e3d22',hl:'#fffbe6',nm:'#f6f1d8',lab:'#cbc49a'}},
    {k:'malam',n:'Malam',desc:'Near-black paper, a hanging drop in moonlit line',c:{lay:'titis',show:1,dk:1,ground:'#0c1315',sheet:'#141e21',ink:'#e6eeec',accent:'#eef4f2',gold:'#9fbdb5',pagefg:'#e6eeec',k:'#d3e2de',t:'#16262a',dw:'#1d3034',hl:'#f2fbf8',nm:'#f0f6f4',lab:'#a8c0ba'}},
  ]});
