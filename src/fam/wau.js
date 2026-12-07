/* wau (batch 2, redrawn): the Kelantan wau bulan drawn flat, the way it is built.
   A bamboo spine, a bowed wing spar and a tail spar bent into the crescent (the "bulan"), the edge bound with rattan;
   over it a coloured paper, then a gold strip, then an ivory top sheet cut with awan larat scrolls so the colour shows
   through; the dengung (humming bow) above the head and rambu tassels at the wing and tail tips.
   Three layouts, each in light and dark:
     rangka  the maker's drawing: one half bare frame, the other half dressed; the names above, the date on a
             dimension line across the wingspan;
     layang  one wau flying high on the right, its string running down to the wording set flush left;
     pasang  a pair of wau at different heights, their strings meeting above the names.
   Cover: tap "Buka Jemputan"; the wau rise away and the card fades into the page.
   Skin: ivory cards edged like the kite (colour, gold, ivory), each heading under a small wau. */
needFont('Pinyon+Script');
needFont('Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600');
const wF=v=>(+v).toFixed(1);
let wN=0;

/* the outline, right half from the head tip down to the bottom of the crescent; the left half is its mirror */
const W_START=[0,20];
const W_SEG=[[14,30,30,50,30,72],[30,88,22,98,18,104],[60,84,140,82,206,118],[190,170,130,214,66,220],[36,222,24,238,24,262],['L',24,282],
  [54,318,136,330,184,270],[214,360,160,490,0,494]];
const W_PATH=(()=>{let d=`M${W_START}`,p=W_START,pts=[p];
  W_SEG.forEach(s=>{d+=s[0]==='L'?`L${s[1]} ${s[2]}`:`C${s.join(' ')}`;p=s[0]==='L'?[s[1],s[2]]:[s[4],s[5]];pts.push(p)});
  for(let i=W_SEG.length;i--;){const s=W_SEG[i],a=pts[i];d+=s[0]==='L'?`L${-a[0]} ${a[1]}`:`C${-s[2]} ${s[3]} ${-s[0]} ${s[1]} ${-a[0]} ${a[1]}`}
  return d+'Z'})();

/* awan larat: a tendril whose curl tightens toward its tip (a clothoid), drawn as a tapering cut; side shoots curl the other way */
function wTen(x,y,a,L,dir,k1,w0,kids=[],out=[]){const N=Math.max(18,Math.round(L/1.6)),ds=L/N,P=[];
  for(let i=0;i<=N;i++){const t=i/N;P.push([x,y,a,w0*Math.pow(1-t,.7)+.45]);const k=dir*k1*(.18+.82*Math.pow(t,1.3));a+=k*ds;x+=Math.cos(a)*ds;y+=Math.sin(a)*ds}
  const l=P.map(([x,y,a,w])=>[x-Math.sin(a)*w/2,y+Math.cos(a)*w/2]),r=P.map(([x,y,a,w])=>[x+Math.sin(a)*w/2,y-Math.cos(a)*w/2]).reverse();
  out.push([...l,...r]);
  kids.forEach(k=>{const p=P[Math.round(k.t*N)];wTen(p[0],p[1],p[2]+k.da*dir,k.L,dir*(k.flip?1:-1),k.k1,k.w0,k.kids||[],out)});
  return out}
const wPoly=(list,m)=>list.map(p=>p.c?`<circle cx="${wF(m*p.c[0])}" cy="${wF(p.c[1])}" r="${wF(p.c[2])}"/>`:`<path d="M${p.map(([x,y])=>wF(m*x)+' '+wF(y)).join('L')}Z"/>`).join('');
/* the right half's scrolls: one on the wing, one along the crescent, a small one at the waist */
/* a running scroll: a tapering stem along a curve, curls springing off it to alternate sides, its tip curling in */
function wRun(p0,c1,c2,p3,w0,curls,tip,out){const N=60,P=[];
  for(let i=0;i<=N;i++){const t=i/N,u=1-t,x=u*u*u*p0[0]+3*u*u*t*c1[0]+3*u*t*t*c2[0]+t*t*t*p3[0],y=u*u*u*p0[1]+3*u*u*t*c1[1]+3*u*t*t*c2[1]+t*t*t*p3[1],
    dx=3*u*u*(c1[0]-p0[0])+6*u*t*(c2[0]-c1[0])+3*t*t*(p3[0]-c2[0]),dy=3*u*u*(c1[1]-p0[1])+6*u*t*(c2[1]-c1[1])+3*t*t*(p3[1]-c2[1]);
    P.push([x,y,Math.atan2(dy,dx),w0*(1-.55*t)])}
  const l=P.map(([x,y,a,w])=>[x-Math.sin(a)*w/2,y+Math.cos(a)*w/2]),r=P.map(([x,y,a,w])=>[x+Math.sin(a)*w/2,y-Math.cos(a)*w/2]).reverse();
  out.push([...l,...r]);const e=P[N];wTen(e[0],e[1],e[2],tip.L,tip.dir,tip.k1,e[3],[],out);
  curls.forEach(([t,side,L,w,k1=.2])=>{const p=P[Math.round(t*N)];
    wTen(p[0],p[1],p[2]-side*.55,L,-side,k1,w,[{t:.22,da:1.4,L:L*.34,k1:.22,w0:w*.5}],out)});
  return out}
const W_CUTS=(()=>{const o=[];
  // wing: from beside the waist out to the tip, curls above and below
  wRun([34,212],[70,172],[128,150],[186,128],7,[[.1,1,112,5.6,.1],[.34,-1,72,4.4,.14],[.56,1,66,4,.15],[.78,-1,40,3,.2]],{L:40,dir:-1,k1:.2},o);
  // crescent: from the bottom centre along the curve and up into the horn; curls into the hollow and toward the rim
  wRun([6,414],[80,418],[160,388],[176,314],7.5,[[.1,1,118,5.8,.095],[.3,-1,66,4.4,.14],[.5,1,84,4.6,.12],[.7,-1,48,3.4,.18],[.88,1,36,2.8,.22]],{L:34,dir:-1,k1:.24},o);
  return o})();
const W_CENTRE=`<path d="M0 384C12 400 12 424 0 440C-12 424-12 400 0 384Z"/><path d="M0 450C7 456 7 466 0 472C-7 466-7 456 0 450Z"/>
  ${K.ring(4,6.5,0,70).map(([x,y,a])=>`<ellipse cx="${wF(x)}" cy="${wF(y)}" rx="5.4" ry="2.4" transform="rotate(${wF(a*180/Math.PI)} ${wF(x)} ${wF(y)})"/>`).join('')}
  ${[150,176,234,258,282].map(y=>`<path d="M0 ${y-8}l5 8-5 8-5-8z"/>`).join('')}`;

const W_CUTALL=wPoly(W_CUTS,1)+wPoly(W_CUTS,-1)+W_CENTRE;
/* rambu: a bound tuft of threads hanging from a tip */
const wRambu=(x,y,s)=>`<g class="wau-rb"><path d="${Array.from({length:7},(_,i)=>`M${x} ${y+3}q${wF((i-3)*1.6*s)} 16 ${wF((i-3)*3.2+s*4)} ${wF(34+Math.abs(i-3)*-2)}`).join('')}"/><circle cx="${x}" cy="${y+2}" r="2.6"/></g>`;
/* bamboo: two lines with a node every so often */
const wStick=(d,cls='')=>`<path class="wau-bm ${cls}" d="${d}"/><path class="wau-bl ${cls}" d="${d}"/>`;

/* one wau. half = 'frame' shows the left half as bare frame (the maker's drawing) */
function wKite(half){const id='wauk'+(++wN),cp=`url(#${id})`;
  const dress=`<path class="wau-fd" d="${W_PATH}"/>
      <path class="wau-hl" d="${W_PATH}" stroke-width="29"/><path class="wau-hf" d="${W_PATH}" stroke-width="27"/>
      <g class="wau-cut2">${W_CUTALL}</g><g class="wau-cut">${W_CUTALL}</g>
      <path class="wau-gd" d="${W_PATH}" stroke-width="18"/><path class="wau-pp" d="${W_PATH}" stroke-width="12"/>
      <path class="wau-ey" d="${W_PATH}" stroke-width="7.6" stroke-dasharray="1.5 3.6"/><path class="wau-pp" d="${W_PATH}" stroke-width="5.2"/>`;
  const frame=`<path class="wau-rt" d="${W_PATH}"/>
      ${wStick('M-206 118Q-110 92 0 100')}${wStick('M-184 270C-204 350-150 476 0 478')}
      <g class="wau-bd">${[[0,100],[0,478],[-184,270],[-206,118]].map(([x,y])=>`<path d="M${x-5} ${y-4}l10 5M${x-5} ${y}l10 5M${x-5} ${y+4}l10 5"/>`).join('')}</g>`;
  return `<svg class="wau-svg" viewBox="-212 -10 424 530" aria-hidden="true"><defs><clipPath id="${id}">${half?'<rect x="0" y="-20" width="230" height="560"/>':''}</clipPath>
      <clipPath id="${id}k"><path d="${W_PATH}"/></clipPath></defs>
    <path class="wau-str" d="M-176 82H176"/><path class="wau-bow" d="M-176 82Q0 -36 176 82"/><path class="wau-bow2" d="M-176 82Q0 -36 176 82"/>
    ${half?frame:''}
    <g ${half?`clip-path="${cp}"`:''}><g clip-path="url(#${id}k)">${dress}</g><path class="wau-ed" d="${W_PATH}"/></g>
    ${wStick('M0 2V510','spine')}
    ${half?'':wRambu(-206,118,-1)}${wRambu(206,118,1)}${half?'':wRambu(-184,270,-1)}${wRambu(184,270,1)}
  </svg>`}

/* the small wau over each heading of the skin, as a mask */
const W_ICON=K.uri(`<svg ${NS} viewBox="-224 -10 448 530"><defs><clipPath id="c"><path d="${W_PATH}"/></clipPath></defs><g clip-path="url(#c)"><path d="${W_PATH}" fill="none" stroke="#000" stroke-width="44"/></g>
  <path d="M-180 84Q0 -36 180 84M0 0V510" fill="none" stroke="#000" stroke-width="16"/><path d="M0 330l26 40-26 40-26-40z"/></svg>`);

const wLay=th=>th.c.lay||'layang';
const wDark=c=>parseInt(c.ground.slice(1,3),16)<110;
const wV=c=>`--pbl:${wDark(c)?'multiply':'soft-light'};--wk:${c.accent};--wk2:${c.k2||c.accent};--wb:${c.band||c.gold};--wb2:${c.band2||c.band||c.gold};--wf:${c.field||c.sheet};--wl:${c.ln};--wn:${c.nm};--wlab:${c.lab};--wicon:${W_ICON}`;
const wWhen=(o,lay)=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';const day=DAYS[o.lang][d.getDay()],rest=`${d.getDate()} ${MONTHS[o.lang][d.getMonth()]} ${d.getFullYear()}`;
  if(lay==='rangka')return `<p class="wau-dim"><span>${esc(day)}, ${esc(rest)}</span></p>`;
  if(lay==='layang')return `<p class="wau-when"><i>${esc(day)}</i>${esc(rest)}</p>`;
  return `<p class="wau-when"><i>${esc(day)}</i><b></b>${esc(rest)}</p>`};
const wArt=lay=>lay==='rangka'?`<div class="wau-k1">${wKite(1)}</div>`
  :lay==='pasang'?`<svg class="wau-strs" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M25 18Q28 34 50 41"/><path d="M78 20Q72 36 50 41"/></svg><i class="wau-knot"></i><div class="wau-k1">${wKite()}</div><div class="wau-k2">${wKite()}</div>`
  :`<svg class="wau-strs" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M71 20C78 46 94 66 98 100"/></svg><div class="wau-k1">${wKite()}</div>`;
// --nl: the longer name's length, so a long name steps the size down instead of wrapping
const wNames=(n1,n2,tagN)=>`<${tagN} class="wau-names" style="--nl:${Math.max(String(n1).length,String(n2).length,6)}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tagN}>`;

FAMILY({key:'wau',name:'Wau',meaning:'Moon kite',
  blurb:'The Kelantan wau bulan drawn flat, bamboo frame and cut-paper scrolls, flying above your names.',
  fonts:{d:"'Marcellus', serif",s:"'Pinyon Script', cursive",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=wLay(th);
    return `<section class="page pg-wau wau-${lay}" style="${wV(th.c)}">
      <div class="wau-fold">
        <div class="wau-art reveal">${wArt(lay)}</div>
        <div class="wau-txt">
          <p class="wau-ev kicker reveal d1">${ev(o,L)}</p>
          <div class="reveal d1">${wNames(n1,n2,'h1')}</div>
          <div class="reveal d2">${wWhen(o,lay)}${o.venue?`<p class="wau-ven">${esc(o.venue)}</p>`:''}</div>
        </div></div>
      <div class="wau-more">
        ${o.bismillah?'<p class="wau-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="wau-ico"></i>
        ${o.hijri?`<p class="wau-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="wau-tm">${tm}</p>`:''}
        <a class="wau-btn" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=wLay(th);
    return `<div class="cover cv-wau wau-${lay}" style="${wV(th.c)}">
      <div class="wau-art">${wArt(lay)}</div>
      <div class="wau-txt"><p class="wau-ev">${ev(o,L)}</p>${wNames(n1,n2,'p')}${wWhen(o,lay)}${o.venue?`<p class="wau-ven">${esc(o.venue)}</p>`:''}</div>
      <div class="wau-foot">${guest?`<p class="wau-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="wau-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+wV(th.c);const sc=$('.scroller',el),pg=$('.pg-wau',el);
    const ph=$('.couple-ph.front',el),more=$('.wau-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the three layouts
  themes:[
    {k:'merah',n:'Merah',desc:'Ivory paper, a red wau drawn half frame, half dressed',c:{show:1,lay:'rangka',ground:'#f4eee2',sheet:'#fffcf5',ink:'#2c2420',accent:'#a3262a',gold:'#b08a46',pagefg:'#2c2420',field:'#fbf5e6',ln:'#6a4630',nm:'#8a2125',lab:'#6b5236'}},
    {k:'kuning',n:'Kuning Diraja',desc:'Deep blue, a royal yellow wau flying high',c:{show:1,lay:'layang',ground:'#1b2b4d',sheet:'#fff8e8',ink:'#2a2320',accent:'#d6a021',gold:'#c9a050',band:'#a8262c',pagefg:'#f1ece0',field:'#fff6df',ln:'#e3c779',nm:'#f5dc92',lab:'#cdbf98'}},
    {k:'hijau',n:'Hijau',desc:'Deep green, a red and a gold wau side by side',c:{show:1,lay:'pasang',ground:'#17302a',sheet:'#fbf5e8',ink:'#2d2420',accent:'#b3302b',k2:'#d4a23a',gold:'#c4a055',band:'#d4a23a',band2:'#1f5e44',pagefg:'#eef0e4',field:'#fbf3e1',ln:'#d2b064',nm:'#f0dcae',lab:'#d0b46a'}},
    {k:'biru',n:'Biru',desc:'Pale sky paper, an indigo wau flying high',c:{show:1,lay:'layang',ground:'#e1e9ef',sheet:'#fdfaf2',ink:'#1d2533',accent:'#23417a',gold:'#b38f4a',pagefg:'#1d2533',field:'#fdf9ef',ln:'#3a4a66',nm:'#1f3768',lab:'#4d5f7a'}},
    {k:'ungu',n:'Ungu',desc:'Lilac paper, a pair of plum wau',c:{lay:'pasang',ground:'#ebe5ee',sheet:'#fdf9f4',ink:'#2a2330',accent:'#6b2d5c',k2:'#b58a4a',gold:'#b8924a',band2:'#6b2d5c',pagefg:'#2a2330',field:'#fdf8f1',ln:'#5c4560',nm:'#5e2550',lab:'#6a566c'}},
    {k:'jingga',n:'Jingga',desc:'Warm paper, an orange and a teal wau side by side',c:{show:1,lay:'pasang',ground:'#f3e6d6',sheet:'#fff8ec',ink:'#2a2320',accent:'#cf6129',k2:'#2f5f6c',gold:'#b88d45',band2:'#d9a441',pagefg:'#2a2320',field:'#fff8ec',ln:'#6a4630',nm:'#a3441a',lab:'#6e5034'}},
    {k:'malam',n:'Malam',desc:'Night blue, the maker\'s drawing in gold',c:{show:1,lay:'rangka',ground:'#141b2e',sheet:'#f6efdc',ink:'#1b1712',accent:'#9a2232',gold:'#cfa651',pagefg:'#efe6d0',field:'#f3ead3',ln:'#cfa651',nm:'#f0dcae',lab:'#cfb47a'}},
    {k:'pastel',n:'Pastel',desc:'Blush paper, a rose wau drawn half frame, half dressed',c:{lay:'rangka',ground:'#f6ece8',sheet:'#fffdf8',ink:'#3a2f2b',accent:'#b86776',gold:'#b5975a',pagefg:'#3a2f2b',field:'#fffaf4',ln:'#7a5a56',nm:'#9a4858',lab:'#7a605a'}},
  ]});
