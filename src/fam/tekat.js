/* tekat (2026-12-10): Tekat Silang, a cross-stitch sampler on aida cloth.
   Answers the trend for stitched and hand-made cards; distinct from Sulaman (free embroidery in a hoop) because here
   everything is counted work on a strict grid, generated, not drawn:
   - the couple's names and the date are set in a stitched pixel alphabet, every lit cell one X-stitch whose top leg
     lies over the under leg, so the thread reads as thread;
   - bands of ketupat (woven diamonds) or bunga cengkih run across the top and the foot, inside a running border;
   - the cloth is aida: a soft grid of woven blocks with the holes showing.
   Cover: tap "Buka Tekat"; the stitches are unpicked from the bottom row up and the cloth fades.
   On the page the sampler sews itself in again, row by row from the top.
   Skin: aida cards with a dashed running-stitch edge and pixel headings. */
needFont('Pixelify Sans:wght@400;500;600');
needFont('Nunito:wght@400;600;700');
const tkC={};
/* 5 x 7 letters and figures, one string of 0/1 per row */
const TK_G=(()=>{const g={};`A 01110 10001 10001 11111 10001 10001 10001|B 11110 10001 10001 11110 10001 10001 11110|C 01110 10001 10000 10000 10000 10001 01110|D 11100 10010 10001 10001 10001 10010 11100|E 11111 10000 10000 11110 10000 10000 11111|F 11111 10000 10000 11110 10000 10000 10000|G 01110 10001 10000 10111 10001 10001 01111|H 10001 10001 10001 11111 10001 10001 10001|I 01110 00100 00100 00100 00100 00100 01110|J 00111 00010 00010 00010 00010 10010 01100|K 10001 10010 10100 11000 10100 10010 10001|L 10000 10000 10000 10000 10000 10000 11111|M 10001 11011 10101 10101 10001 10001 10001|N 10001 10001 11001 10101 10011 10001 10001|O 01110 10001 10001 10001 10001 10001 01110|P 11110 10001 10001 11110 10000 10000 10000|Q 01110 10001 10001 10001 10101 10010 01101|R 11110 10001 10001 11110 10100 10010 10001|S 01111 10000 10000 01110 00001 00001 11110|T 11111 00100 00100 00100 00100 00100 00100|U 10001 10001 10001 10001 10001 10001 01110|V 10001 10001 10001 10001 10001 01010 00100|W 10001 10001 10001 10101 10101 10101 01010|X 10001 10001 01010 00100 01010 10001 10001|Y 10001 10001 01010 00100 00100 00100 00100|Z 11111 00001 00010 00100 01000 10000 11111|- 00000 00000 00000 11111 00000 00000 00000|' 00100 00100 01000 00000 00000 00000 00000|. 00000 00000 00000 00000 00000 01100 01100|0 01110 10001 10011 10101 11001 10001 01110|1 00100 01100 00100 00100 00100 00100 01110|2 01110 10001 00001 00010 00100 01000 11111|3 11111 00010 00100 00010 00001 10001 01110|4 00010 00110 01010 10010 11111 00010 00010|5 11111 10000 11110 00001 00001 10001 01110|6 00110 01000 10000 11110 10001 10001 01110|7 11111 00001 00010 00100 01000 01000 01000|8 01110 10001 10001 01110 10001 10001 01110|9 01110 10001 10001 01111 00001 00010 01100`
  .split('|').forEach(s=>{const [k,...r]=s.split(' ');g[k]=r});return g})();
/* 3 x 5 figures for the date */
const TK_D=(()=>{const g={};'0 111 101 101 101 111|1 010 110 010 010 111|2 111 001 111 100 111|3 111 001 111 001 111|4 101 101 111 001 001|5 111 100 111 001 111|6 111 100 111 101 111|7 111 001 001 001 001|8 111 101 111 101 111|9 111 101 111 001 111|. 000 000 000 000 010'.split('|').forEach(s=>{const [k,...r]=s.split(' ');g[k]=r});return g})();
const tkPlain=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/[^A-Z0-9 '\-.]/g,'');

/* lay the whole sampler out on a grid, then draw it as X-stitches, one group per row */
const tkGrid=(o,c,lay)=>{const [n1,n2]=coverNames(o),a=tkPlain(n1),b=tkPlain(n2);
  const tw=s=>s.length*6-1,W=Math.max(52,tw(a)+8,tw(b)+8),cells=new Map();
  const put=(x,y,col)=>cells.set(x+','+y,col);
  const text=(s,y,col)=>{let x=Math.floor((W-tw(s))/2);for(const ch of s){const g=TK_G[ch];if(g)g.forEach((r,j)=>[...r].forEach((v,i)=>{if(v==='1')put(x+i,y+j,col)}));x+=6}};
  const d=o.date?new Date(o.date+'T00:00:00'):null,ds=d&&!isNaN(d)?`${d.getDate()}.${d.getMonth()+1}.${d.getFullYear()}`:'';
  const dw=[...ds].reduce((n,ch)=>n+(ch==='.'?2:4),0)-1;
  // the running border, one cell in
  for(let x=1;x<W-1;x++){if(x%2)put(x,1,'t2'),put(x,55,'t2')}for(let y=1;y<56;y++){if(y%2)put(1,y,'t2'),put(W-2,y,'t2')}
  // the bands of motifs
  const band=y0=>{const n=Math.floor((W-6)/8),x0=Math.floor((W-n*8)/2)+1;for(let m=0;m<n;m++){const ox=x0+m*8;
    for(let j=0;j<7;j++)for(let i=0;i<7;i++){const dx=Math.abs(i-3),dy=Math.abs(j-3);
      if(lay==='cengkih'){if((i===3&&j>0&&j<6)||(j===3&&i>0&&i<6))put(ox+i,y0+j,dx+dy===0?'t3':'t2');else if(dx===2&&dy===2)put(ox+i,y0+j,'t3')}
      else{if(dx+dy===3)put(ox+i,y0+j,'t2');else if(dx+dy===0||(dx+dy===1&&m%2))put(ox+i,y0+j,'t3')}}
    if(m<n-1)put(ox+7,y0+3,'t3')}};
  band(4);band(46);
  text(a,13,'t1');text(b,28,'t1');
  // between the names: a small bunga cengkih with two leaves
  [[0,0,'t3'],[0,-1,'t2'],[0,1,'t2'],[-1,0,'t2'],[1,0,'t2'],[-3,1,'lf'],[-2,0,'lf'],[3,1,'lf'],[2,0,'lf']].forEach(([i,j,col])=>put(Math.floor(W/2)+i,23+j,col));
  let x=Math.floor((W-dw)/2);for(const ch of ds){const g=TK_D[ch];if(g)g.forEach((r,j)=>[...r].forEach((v,i)=>{if(v==='1')put(x+i,38+j,'t2')}));x+=ch==='.'?2:4}
  return {W,H:57,cells}};
const tkSVG=(o,c,lay,cls='')=>{const [n1,n2]=coverNames(o),k='s'+lay+cls+n1+'|'+n2+o.date+Object.values(c).join('');if(tkC[k])return tkC[k];
  const {W,H,cells}=tkGrid(o,c,lay),u=6,rows={};
  cells.forEach((col,key)=>{const [x,y]=key.split(',').map(Number);(rows[y]||(rows[y]={}))[col]=((rows[y]||{})[col]||'')+`${x},`});
  let g='';Object.keys(rows).map(Number).sort((a,b)=>a-b).forEach(y=>{let under='',over='';
    Object.entries(rows[y]).forEach(([col,xs])=>{let du='',dov='';xs.split(',').filter(Boolean).forEach(xx=>{const x0=xx*u+1.1,x1=xx*u+u-1.1,y0=y*u+1.1,y1=y*u+u-1.1;
        du+=`M${x0} ${y0}L${x1} ${y1}`;dov+=`M${x1} ${y0}L${x0} ${y1}`});
      under+=`<path d="${du}" stroke="${c[col+'d']}"/>`;over+=`<path d="${dov}" stroke="${c[col]}"/>`});
    g+=`<g class="tks-r" style="--r:${y}">${under}${over}</g>`});
  const svg=`<svg class="tks-svg${cls}" viewBox="0 0 ${W*u} ${H*u}" role="img" aria-label="${esc(n1)} &amp; ${esc(n2)}"><g fill="none" stroke-width="2.1" stroke-linecap="round">${g}</g></svg>`;
  return tkC[k]=svg};
/* the aida cloth: woven blocks with the holes between them */
const tkAida=c=>{const k='a'+c.cloth+c.hole;return tkC[k]||(tkC[k]=K.uri(`<svg ${NS} width="6" height="6" viewBox="0 0 6 6"><rect width="6" height="6" fill="${c.cloth}"/><rect x=".6" y=".6" width="4.8" height="4.8" rx="1.2" fill="${c.block}"/><circle cx="0" cy="0" r=".75" fill="${c.hole}"/><circle cx="6" cy="0" r=".75" fill="${c.hole}"/><circle cx="0" cy="6" r=".75" fill="${c.hole}"/><circle cx="6" cy="6" r=".75" fill="${c.hole}"/></svg>`))};
const tkIcon=c=>{const k='i'+c.t2+c.t3;if(tkC[k])return tkC[k];let p='';
  [[3,1],[3,2],[3,4],[3,5],[1,3],[2,3],[4,3],[5,3]].forEach(([i,j])=>p+=`<path d="M${i*5+1} ${j*5+1}l3 3M${i*5+4} ${j*5+1}l-3 3" stroke="${c.t2}"/>`);
  p+=`<path d="M16 16l3 3M19 16l-3 3" stroke="${c.t3}"/>`;return tkC[k]=K.uri(`<svg ${NS} width="35" height="35" viewBox="0 0 35 35"><g stroke-width="1.6" stroke-linecap="round">${p}</g></svg>`)};
const tkV=c=>`--tkaida:${tkAida(c)};--tkic:${tkIcon(c)};--tkt1:${c.t1};--tkt2:${c.t2};--tklab:${c.lab};--tkbt:${c.bt||c.t1}`;
const tkWhen=o=>o.date?esc(fmtDate(o.date,o.lang)):'';

FAMILY({key:'tekat',name:'Tekat Silang',meaning:'A cross-stitch sampler',
  blurb:'Your names and date counted out in cross-stitch on aida cloth, between bands of ketupat or bunga cengkih.',
  fonts:{d:"'Pixelify Sans', sans-serif",s:"'Pixelify Sans', sans-serif",b:"'Nunito', sans-serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=th.c.lay||'ketupat',tm=typeof timeRange==='function'?timeRange(o.start,o.end,o.lang):'';
    return `<section class="page pg-tekat" style="${tkV(th.c)}"><div class="tks-fold">
      <p class="tks-ev reveal">${ev(o,L)}</p>
      <div class="tks-sw"><h1 class="tks-sr">${esc(n1)} &amp; ${esc(n2)}</h1>${tkSVG(o,th.c,lay,' sew')}</div>
      <div class="tks-txt"><p class="tks-date reveal d2">${tkWhen(o)}</p>${o.venue?`<p class="tks-ven reveal d2">${esc(o.venue)}</p>`:''}</div></div>
      <div class="tks-more">${o.bismillah?'<p class="tks-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}${o.hijri?`<p class="tks-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="tks-tm">${tm}</p>`:''}
        <a class="tks-btn" data-go="when" href="#">${en?'Date & venue':'Tarikh & tempat'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=th.c.lay||'ketupat';
    return `<div class="cover cv-tekat" style="${tkV(th.c)}">
      <p class="tks-ev">${ev(o,L)}</p>
      <div class="tks-sw"><p class="tks-sr">${esc(n1)} &amp; ${esc(n2)}</p>${tkSVG(o,th.c,lay)}</div>
      <div class="tks-foot">${guest?`<p class="tks-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="tks-open" ${attr}>${en?'Open the sampler':'Buka Tekat'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+tkV(th.c);const sc=$('.scroller',el),pg=$('.pg-tekat',el);
    const fit=()=>{if(sc&&pg&&sc.clientHeight>300)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    const ph=$('.couple-ph.front',el),more=pg&&$('.tks-more',pg);if(ph&&more){more.prepend(ph);ph.classList.add('tks-ph')}
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // cloth/block/hole the aida; t1 the names thread, t2 the bands and border, t3 the accents, lf the leaves, each with a darker
  // under-leg (…d); lab the quieter words
  themes:[
    {k:'merah',n:'Merah Klasik',desc:'Red thread on white aida',c:{show:1,lay:'ketupat',ground:'#f7f4ee',sheet:'#fdfbf7',ink:'#2e2624',accent:'#a3202c',gold:'#a3202c',pagefg:'#3a2a28',
      cloth:'#ece7dc',block:'#faf7f1',hole:'#d6cfc0',t1:'#b3222e',t1d:'#7d121c',t2:'#b3222e',t2d:'#7d121c',t3:'#2f6a44',t3d:'#1c4a2e',lf:'#3d7a50',lfd:'#25543a',lab:'#7a5a52'}},
    {k:'nila',n:'Nila',desc:'Indigo thread on natural aida',c:{show:1,lay:'cengkih',ground:'#efe9dd',sheet:'#fbf8f1',ink:'#232838',accent:'#2c3e7a',gold:'#2c3e7a',pagefg:'#262c40',
      cloth:'#e2dacb',block:'#f3eee3',hole:'#cbbfab',t1:'#2c3e7a',t1d:'#1a2654',t2:'#4a62a8',t2d:'#2c3e7a',t3:'#c0802e',t3d:'#8a5616',lf:'#4c7a5a',lfd:'#2e5a3c',lab:'#6a6a7a'}},
    {k:'kebun',n:'Kebun',desc:'Green and rose thread on cream aida',c:{show:1,lay:'cengkih',ground:'#f4f1e6',sheet:'#fcfbf5',ink:'#28302a',accent:'#2f6a44',gold:'#b8475a',pagefg:'#2c362e',
      cloth:'#e8e3d3',block:'#f8f5ea',hole:'#d1c9b4',t1:'#2f6a44',t1d:'#1c4a2e',t2:'#c4566a',t2d:'#8e3446',t3:'#d9a43a',t3d:'#9c701a',lf:'#4f8a5c',lfd:'#2e6040',lab:'#6c6a58'}},
    {k:'emas',n:'Emas',desc:'Gold and maroon thread on ivory aida',c:{show:1,lay:'ketupat',ground:'#f6f0e2',sheet:'#fdfaf2',ink:'#33281e',accent:'#7a1e2a',gold:'#b08430',pagefg:'#3a2c20',
      cloth:'#e9dfc9',block:'#f9f3e5',hole:'#d3c5a6',t1:'#7a1e2a',t1d:'#521018',t2:'#c4952e',t2d:'#8a6414',t3:'#7a1e2a',t3d:'#521018',lf:'#5a7a44',lfd:'#3a5a2a',lab:'#7c6a4e'}},
    {k:'jambu',n:'Jambu',desc:'Pink and teal thread on white aida',c:{show:1,lay:'cengkih',ground:'#f9f1f0',sheet:'#fffbfa',ink:'#3a2a2e',accent:'#c04a6e',gold:'#2a8080',pagefg:'#40282e',
      cloth:'#efe3e1',block:'#fdf8f7',hole:'#dccbc8',t1:'#c04a6e',t1d:'#8c2a4a',t2:'#2a8080',t2d:'#185a5a',t3:'#e0a23a',t3d:'#a8741a',lf:'#3a8a6a',lfd:'#22604a',lab:'#8a6a70'}},
    {k:'ungu',n:'Ungu',desc:'Plum thread on lavender aida',c:{show:1,lay:'ketupat',ground:'#f0ebf3',sheet:'#fcfafd',ink:'#2e2636',accent:'#6a3a7a',gold:'#6a3a7a',pagefg:'#33283c',
      cloth:'#e2dae8',block:'#f6f2f8',hole:'#cdc1d6',t1:'#6a3a7a',t1d:'#46224f',t2:'#9a6aaa',t2d:'#6a3a7a',t3:'#d08a3a',t3d:'#965e1a',lf:'#5a8a62',lfd:'#386040',lab:'#7a6c84'}},
    {k:'malam',n:'Malam',desc:'Cream and gold thread on black aida',c:{show:1,lay:'cengkih',ground:'#1c1b1e',sheet:'#fbf8f2',ink:'#26242a',accent:'#4a3e5a',gold:'#d8b062',pagefg:'#f1ebe0',
      cloth:'#1f1e22',block:'#2a292e',hole:'#141316',bt:'#2a2630',t1:'#f3ead8',t1d:'#b8ab92',t2:'#d8b062',t2d:'#9a7a36',t3:'#d0566a',t3d:'#963446',lf:'#6aa07a',lfd:'#447a54',lab:'#c9bb9a'}},
    {k:'koko',n:'Koko',desc:'Rust thread on oatmeal aida',c:{lay:'ketupat',ground:'#ece3d4',sheet:'#fbf7f0',ink:'#33281f',accent:'#9a4a22',gold:'#9a4a22',pagefg:'#3a2c22',
      cloth:'#ded2bd',block:'#efe6d6',hole:'#c6b79c',t1:'#9a4a22',t1d:'#6a2e12',t2:'#5a6a3a',t2d:'#3c4a24',t3:'#c98a2e',t3d:'#8e5e16',lf:'#5a7a44',lfd:'#3a5a2a',lab:'#7a6a56'}},
  ]});
