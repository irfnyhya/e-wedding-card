/* conteng (2026-12-10): Conteng, ink doodles on a page of a dotted notebook.
   Answers the trend for hand-drawn, playful line-doodle cards; the drawings are our own, all in one wobbly pen line:
   - the couple as stick figures (he in a tilted songkok and a little samping, she in a tudung and a baju kurung
     drawn as a triangle), holding hands under a heart;
   - around them: two rings, a kompang mid-beat, a bunga telur, sparkles, and a small car with tin cans
     and "BARU KAHWIN" on the back; a doodled arrow says "kami!";
   - every line wobbles a little, seeded from the couple's names, so two cards never wobble alike;
   - the names are hand-lettered with a scribbled underline; the date sits under a stroke of highlighter.
   Cover: tap the sticky note; the page flips up over the top like a notepad. On the page every doodle draws itself in.
   Skin: notebook cards with a dot grid, a red margin line and taped corners. */
needFont('Gochi Hand');
needFont('Patrick Hand');
const ctC={};
const ctF=v=>(+v).toFixed(1);
/* a small seeded random, so the wobble belongs to the couple */
const ctRand=s=>{let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}
  return ()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return (h>>>0)/4294967296}};
/* a wobbly pen line through points (Catmull-Rom), each point nudged by up to j */
const ctLine=(R,pts,j=1.4,closed=false)=>{const p=pts.map(([x,y])=>[x+(R()-.5)*2*j,y+(R()-.5)*2*j]);if(closed)p.push(p[0],p[1],p[2]);
  let d=`M${ctF(p[0][0])} ${ctF(p[0][1])}`;for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],e=p[Math.min(p.length-1,i+2)];
    d+=`C${ctF(b[0]+(c[0]-a[0])/6)} ${ctF(b[1]+(c[1]-a[1])/6)} ${ctF(c[0]-(e[0]-b[0])/6)} ${ctF(c[1]-(e[1]-b[1])/6)} ${ctF(c[0])} ${ctF(c[1])}`}
  return d};
const ctCirc=(R,cx,cy,rx,ry=rx,n=12,j=1.2)=>{const p=[];const o=R()*6;for(let i=0;i<n;i++){const t=o+i/n*Math.PI*2;p.push([cx+Math.cos(t)*rx,cy+Math.sin(t)*ry])}return ctLine(R,p,j,true)};
const ctP=(d,cls='',extra='')=>`<path class="ct-ln${cls?' '+cls:''}" pathLength="1" d="${d}"${extra}/>`;

/* the whole doodle; viewBox 300 x 400 */
const ctSVG=(o,c,cls='')=>{const [n1,n2]=coverNames(o),k='s'+cls+n1+n2+Object.values(c).join('');if(ctC[k])return ctC[k];
  const R=ctRand(n1+'&'+n2),L=(pts,j)=>ctLine(R,pts,j),C=(...a)=>ctCirc(R,...a);let g='';
  const add=(d,cls2,extra)=>g+=ctP(d,cls2,extra);
  // the heart over them
  add(L([[150,178],[136,164],[132,152],[140,144],[150,150],[160,144],[168,152],[164,164],[150,178]],1),'ct-acc');
  add(L([[128,140],[122,134]],.6));add(L([[172,140],[178,134]],.6));add(L([[150,136],[150,128]],.6));
  // him: head, tilted songkok, body, samping, arms, legs
  add(C(116,206,15,16,12,1));
  add(L([[100,196],[103,182],[127,178],[133,191],[100,196]],.7),'ct-fill');
  add(L([[116,222],[117,252],[117,280]],1));
  add(L([[104,262],[130,261],[133,288],[102,289],[104,262]],.8));
  add(L([[106,270],[112,286]],.5),'ct-thin');add(L([[114,268],[121,287]],.5),'ct-thin');add(L([[123,267],[129,285]],.5),'ct-thin');
  add(L([[117,236],[104,250],[95,266]],1));add(L([[117,236],[133,248],[150,256]],1));
  add(L([[110,289],[104,320],[96,322]],1));add(L([[124,289],[130,320],[140,322]],1));
  // her: tudung round the head, the dress as a triangle, arms, a flower
  add(C(184,207,13,14,12,.9));
  add(L([[164,226],[163,206],[170,190],[184,185],[198,190],[205,206],[204,226],[196,234],[172,234],[164,226]],.9));
  add(L([[184,236],[156,318],[212,318],[184,236]],1.1));add(L([[168,286],[200,286]],.8),'ct-thin');
  add(L([[175,250],[163,254],[150,256]],1));add(L([[194,250],[206,262],[214,270]],1));
  add(C(220,264,5,5,8,.6),'ct-acc');add(L([[218,270],[216,290]],.6),'ct-thin');
  add(L([[172,318],[170,326]],.6));add(L([[196,318],[198,326]],.6));
  // two rings, one with a stone
  add(C(52,96,17,17,12,1));add(C(74,100,17,17,12,1));add(L([[68,80],[74,72],[80,80],[74,86],[68,80]],.5),'ct-acc');
  add(L([[64,66],[60,58]],.6),'ct-thin');add(L([[74,63],[74,55]],.6),'ct-thin');add(L([[84,66],[88,58]],.6),'ct-thin');
  // a kompang mid-beat
  add(C(246,96,30,11,14,1));add(L([[216,96],[220,118],[246,124],[272,118],[276,96]],1));add(C(246,96,22,7,12,.8),'ct-thin');
  for(let i=0;i<8;i++){const t=i/8*Math.PI;add(L([[246+Math.cos(t)*36,90-Math.sin(t)*15],[246+Math.cos(t)*42,86-Math.sin(t)*19]],.5),'ct-thin')}
  // a bunga telur in its cup
  add(L([[34,302],[60,302],[56,318],[38,318],[34,302]],.7));add(L([[47,302],[46,250]],.8),'ct-thin');
  add(C(46,244,7,7,8,.6),'ct-acc');add(C(40,266,4.5,6,8,.5));add(L([[46,262],[41,262]],.4),'ct-thin');add(C(53,280,4.5,6,8,.5));add(L([[46,276],[51,276]],.4),'ct-thin');
  // sparkles
  [[30,170],[270,180],[90,150],[226,150],[262,300]].forEach(([x,y])=>{add(L([[x-6,y],[x+6,y]],.5),'ct-thin');add(L([[x,y-6],[x,y+6]],.5),'ct-thin')});
  // the car with tin cans, and its words
  add(L([[150,352],[156,338],[176,334],[196,334],[212,344],[234,346],[238,362],[152,364],[150,352]],1));
  add(L([[170,340],[178,336],[196,336],[206,345],[170,345],[170,340]],.6),'ct-thin');
  add(C(172,366,7,7,10,.6));add(C(220,366,7,7,10,.6));
  add(L([[150,358],[134,364],[118,360]],.7),'ct-thin');add(L([[150,356],[130,352],[110,356]],.7),'ct-thin');
  add(L([[110,350],[104,352],[102,362],[110,362],[110,350]],.5));add(L([[118,354],[112,356],[110,366],[118,366],[118,354]],.5));
  add(L([[96,352],[88,352]],.4),'ct-thin');add(L([[96,360],[86,362]],.4),'ct-thin');
  // the arrow and its word
  add(L([[262,236],[250,226],[234,222]],.8));add(L([[240,216],[233,222],[240,228]],.5));
  const svg=`<svg class="ct-svg${cls}" viewBox="0 0 300 400" aria-hidden="true">
    <g fill="none" stroke="${c.pen}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${g}</g>
    <text class="ct-tx" x="268" y="250" fill="${c.pen}" transform="rotate(-8 268 250)">kami!</text>
    <text class="ct-tx ct-sm" x="194" y="357" fill="${c.pen}" text-anchor="middle">BARU KAHWIN</text></svg>`;
  return ctC[k]=svg};
const ctDots=c=>{const k='d'+c.dot;return ctC[k]||(ctC[k]=K.uri(`<svg ${NS} width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="1" fill="${c.dot}"/></svg>`))};
const ctV=c=>`--ctdots:${ctDots(c)};--ctpen:${c.pen};--ctacc:${c.acc};--cthl:${c.hl};--ctnote:${c.note};--ctlab:${c.lab};--ctmar:${c.margin}`;
const ctWhen=o=>o.date?esc(fmtDate(o.date,o.lang)):'';
const ctNames=(n1,n2,tag)=>`<${tag} class="ct-names" style="--cl:${Math.max(6,String(n1).length,String(n2).length)}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`;
const ctUnder=c=>`<svg class="ct-und" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path d="M4 8C40 3 80 11 120 6S180 4 196 8M20 11C60 8 120 12 170 9" fill="none" stroke="${c.acc}" stroke-width="2.2" stroke-linecap="round"/></svg>`;

FAMILY({key:'conteng',name:'Conteng',meaning:'Doodles in a notebook',
  blurb:'The two of you as stick figures, with rings, a kompang and a car with tin cans, doodled in pen on a dotted notebook page.',
  fonts:{d:"'Patrick Hand', cursive",s:"'Gochi Hand', cursive",b:"'Patrick Hand', cursive"},ms:1100,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=typeof timeRange==='function'?timeRange(o.start,o.end,o.lang):'';
    return `<section class="page pg-conteng" style="${ctV(th.c)}"><div class="ct-fold">
      <div class="ct-head"><p class="ct-ev reveal">${ev(o,L)}</p><div class="reveal d1">${ctNames(n1,n2,'h1')}</div>${ctUnder(th.c)}</div>
      <div class="ct-dw">${ctSVG(o,th.c,' draw')}</div>
      <div class="ct-on"><p class="ct-date reveal d2"><mark>${ctWhen(o)}</mark></p>${o.venue?`<p class="ct-ven reveal d2">${esc(o.venue)}</p>`:''}</div></div>
      <div class="ct-more">${o.bismillah?'<p class="ct-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}${o.hijri?`<p class="ct-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="ct-tm">${tm}</p>`:''}
        <a class="ct-btn" data-go="when" href="#">${en?'Date & venue →':'Tarikh & tempat →'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-conteng" style="${ctV(th.c)}"><div class="ct-sheet">
      <div class="ct-head"><p class="ct-ev">${ev(o,L)}</p>${ctNames(n1,n2,'p')}${ctUnder(th.c)}</div>
      <div class="ct-dw">${ctSVG(o,th.c)}</div>
      <div class="ct-foot"><p class="ct-date"><mark>${ctWhen(o)}</mark></p>${guest?`<p class="ct-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}
        <${tag} class="ct-open" ${attr}>${en?'Turn the page':'Selak halaman'}</${tag}></div></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+ctV(th.c);const sc=$('.scroller',el),pg=$('.pg-conteng',el);
    const fit=()=>{if(sc&&pg&&sc.clientHeight>300)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    const ph=$('.couple-ph.front',el),more=pg&&$('.ct-more',pg);if(ph&&more){more.prepend(ph);ph.classList.add('ct-ph')}
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // pen the ink, acc the second pen (heart, rings' stone, underline), hl the highlighter, dot the dot grid, margin the margin line,
  // note the sticky note, lab the quieter words
  themes:[
    {k:'biro',n:'Pen Biro',desc:'Blue biro on a white dotted page',c:{show:1,ground:'#fbfaf6',sheet:'#ffffff',ink:'#1e2a5a',accent:'#2343a8',gold:'#e2473b',pagefg:'#1e2a5a',
      pen:'#2343a8',acc:'#e2473b',hl:'rgba(255,226,64,.62)',dot:'#cfd0d8',margin:'#f2a0a0',note:'#ffe97a',lab:'#5a6488'}},
    {k:'dakwat',n:'Dakwat',desc:'Black ink on a cream page',c:{show:1,ground:'#f6f1e4',sheet:'#fffcf3',ink:'#1e1c1a',accent:'#1e1c1a',gold:'#d2463a',pagefg:'#1e1c1a',
      pen:'#1e1c1a',acc:'#d2463a',hl:'rgba(255,180,190,.6)',dot:'#d8d0bd',margin:'#e6a08e',note:'#ffd3dc',lab:'#6a645a'}},
    {k:'pink',n:'Merah Jambu',desc:'Purple gel pen on a pink page',c:{show:1,ground:'#fbe9ee',sheet:'#fff7f9',ink:'#4a2a6a',accent:'#6a3aa0',gold:'#e0458a',pagefg:'#4a2a6a',
      pen:'#6a3aa0',acc:'#e0458a',hl:'rgba(160,240,220,.6)',dot:'#ecc9d4',margin:'#c9a6e6',note:'#d7f6ea',lab:'#8a6a8a'}},
    {k:'hijau',n:'Hijau',desc:'Green ink on a mint page',c:{show:1,ground:'#ebf4ec',sheet:'#f8fcf8',ink:'#1c4a32',accent:'#1f7a4c',gold:'#e8743a',pagefg:'#1c4a32',
      pen:'#1f7a4c',acc:'#e8743a',hl:'rgba(255,224,90,.6)',dot:'#c8dccb',margin:'#f0b08a',note:'#fff1a6',lab:'#5a7a64'}},
    {k:'kraft',n:'Kraft',desc:'Black pen on a kraft-paper page',c:{show:1,ground:'#d9c4a2',sheet:'#efe2c9',ink:'#211a12',accent:'#211a12',gold:'#b8322a',pagefg:'#211a12',
      pen:'#211a12',acc:'#b8322a',hl:'rgba(255,255,255,.55)',dot:'#bfa77f',margin:'#a8584a',note:'#fff6d8',lab:'#5a4a32'}},
    {k:'kuning',n:'Kuning',desc:'Blue pen on a yellow notepad',c:{show:1,ground:'#fdf3b8',sheet:'#fffbe0',ink:'#1e2a5a',accent:'#1f4aa8',gold:'#e2473b',pagefg:'#1e2a5a',
      pen:'#1f4aa8',acc:'#e2473b',hl:'rgba(120,230,255,.5)',dot:'#e2d488',margin:'#ef8f8f',note:'#ffffff',lab:'#6a6440'}},
    {k:'hitam',n:'Kapur',desc:'White gel pen on a black page',c:{show:1,ground:'#1d1d21',sheet:'#fbf9f4',ink:'#26252a',accent:'#3a3a48',gold:'#ff8fb0',pagefg:'#f2efe6',
      pen:'#f2efe6',acc:'#ff8fb0',hl:'rgba(255,214,80,.42)',dot:'#3a3a42',margin:'#7a4a5a',note:'#ffe97a',lab:'#bdb8aa'}},
    {k:'biru',n:'Biru',desc:'Navy pen on a pale blue page',c:{ground:'#e8f0f8',sheet:'#f8fbfe',ink:'#1a2a4a',accent:'#1a3a7a',gold:'#e0563a',pagefg:'#1a2a4a',
      pen:'#1a3a7a',acc:'#e0563a',hl:'rgba(255,220,90,.6)',dot:'#c6d4e4',margin:'#f0a898',note:'#ffe0a8',lab:'#5a6a84'}},
  ]});
