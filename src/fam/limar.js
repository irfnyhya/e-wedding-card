/* limar (round 12, rewoven): the card is a length of Terengganu songket, and the wording sits in the cloth's own plain
   field (tanah) between its woven borders. Nothing is pasted on: no panel, no slip, no pill.
   Every gold motif is woven, not drawn: each shape is sampled row by row on the weft and laid down as short
   supplementary-weft floats, tied down at staggered points, each float with a lit upper edge. So the pucuk rebung,
   awan larat, tampuk manggis and bunga cengkih all have the stepped edges and thread lustre of real songket.
   Three ways of laying out the cloth (th.c.lay), each in light and dark colourways:
     kepala  the head panel: rows of pucuk rebung point in from head and foot, the names in the plain field between;
             the open control is a woven band (jalur) across the foot.
     kain    the full kain: a sparse half-drop of bunga tabur on the body, wording set flush left, a deep kaki border
             (tampuk manggis, awan larat, tall pucuk rebung) across the foot, the open control woven in below it.
     lipat   the cloth with one corner folded back, showing the reverse with its gold border turned on its side;
             wording centred in the plain field. Opening unfolds the corner.
   Skin: cream cards with a woven pucuk rebung hem, headings in italic under a small tampuk manggis. */
const lmR=v=>Math.round(v*100)/100;
const lmHex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const lmMix=(a,b,t)=>'#'+lmHex(a).map((v,i)=>Math.round(v+(lmHex(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');

/* weave a shape: fn(x,y) -> 0 ground | 1 gold thread | 2 silk accent thread. Rows of weft P px apart; floats are tied
   down every L px, the ties staggered row to row. Returns an svg string w x h. */
function lmWeave(fn,w,h,c,P=2,L=6){const base={1:'',2:''},hi={1:'',2:''},hh=1.45;
  for(let j=0;j*P<h;j++){const y=j*P,yc=y+P/2,off=((j%2)*.5+(j%4>1?.25:0))*L;
    const seg=(s,e,v)=>{base[v]+=`M${lmR(s)} ${y}H${lmR(e)}v${hh}H${lmR(s)}z`;if(e-s>1.2)hi[v]+=`M${lmR(s+.3)} ${y}H${lmR(e-.3)}v.55H${lmR(s+.3)}z`};
    const emit=(a,b,v)=>{let s=a;for(let t=Math.ceil((a-off)/L)*L+off;t<b;t+=L){if(t-.4-s>.5)seg(s,t-.4,v);s=Math.max(s,t+.4)}if(b-s>.5)seg(s,b,v)};
    let a=0,cur=0;for(let xi=0;xi<=w*2;xi++){const x=xi/2,v=x<w?fn(x+.25,yc):0;if(v!==cur){if(cur)emit(a,x,cur);a=x;cur=v}}}
  return `<svg ${NS} viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><path fill="${c.g}" d="${base[1]}"/><path fill="${c.a2}" d="${base[2]}"/><path fill="${c.gh}" d="${hi[1]}"/><path fill="${c.a2h}" d="${hi[2]}"/></svg>`}

/* the motifs, as shapes on the cloth */
// pucuk rebung (bamboo shoot) pointing up in a w x H box: outline, a silk inner outline, a stem of lozenges and a lattice
const lmTooth=(w,H)=>(x,y)=>{const c=w/2,dx=Math.abs(x-c),half=(c-1)*y/H,din=half-dx;
  if(y>H-2.2)return 1;
  if(din<0){const ex=Math.min(x,w-x);return ex/3+Math.abs(y-H+8)/4.4<1?2:0}
  if(y<H*.1)return 1;
  if(din<2.3)return 1;if(din<4.3)return 0;if(din<5.7)return H>40?2:1;if(din<7.5)return 0;
  if(dx<4.4){if(y<H*.2)return 0;const k=(y-H*.2)/10,f=k-Math.floor(k);return dx/4.4+Math.abs(f-.5)*2.2<1?(Math.floor(k)%3===1?2:1):0}
  if(dx<6.2)return 0;
  const u=(dx+y)%8,v=((y-dx)%8+8)%8;return u<1.4||v<1.4?1:0};
// awan larat (trailing cloud): a running wave with a curl over each crest
const lmAwan=(w,h)=>(x,y)=>{const m=h/2,A=h*.2,yc=m+A*Math.sin(2*Math.PI*x/w);if(Math.abs(y-yc)<1.6)return 1;
  for(const [cx,cy,s] of [[w*.25,m+A-h*.3,1],[w*.75,m-A+h*.3,-1]]){const dx=x-cx,dy=y-cy,r=Math.hypot(dx,dy);
    if(r<1.3)return 2;if(Math.abs(r-3.7)<1.05&&!(dx*s>0&&dy*s>0))return 1}
  return 0};
// tampuk manggis (mangosteen calyx): four hollow lobes round a ringed centre, pointed sepals between
const lmTampuk=(cx,cy,s)=>(x,y)=>{const X=(x-cx)/s,Y=(y-cy)/s,r=Math.hypot(X,Y),ax=Math.abs(X),ay=Math.abs(Y);
  if(r<2)return 2;if(r<3)return 0;if(r<4.2)return 1;
  const lo=(p,q)=>((p-7.3)/3.4)**2+(q/2.9)**2,li=(p,q)=>((p-7.6)/1.5)**2+(q/1)**2;
  if(ax>=ay?lo(ax,Y)<1&&li(ax,Y)>=1:lo(ay,X)<1&&li(ay,X)>=1)return 1;
  const u=Math.abs(X+Y)/1.414,v=Math.abs(X-Y)/1.414;if(Math.abs(u-7.8)/2.3+v/1.4<1||Math.abs(v-7.8)/2.3+u/1.4<1)return 2;
  return 0};
// bunga cengkih (clove flower): a stepped centre with four arms, silk buds at the tips
const lmCengkih=(cx,cy,s)=>(x,y)=>{const X=Math.abs(x-cx)/s,Y=Math.abs(y-cy)/s;
  if(X+Y<3)return 1;if(X+Y<4.3)return 0;
  if((X<1.05&&Y<7.4)||(Y<1.25&&X<7.4))return 1;
  if(X+Math.abs(Y-9.2)<2||Y+Math.abs(X-9.2)<2)return 2;
  if(Math.abs(X-4.8)+Math.abs(Y-4.8)<1.7)return 1;return 0};
// stack shapes into a band: parts = [y0, y1, fn(x, yLocal) or a code]
const lmStack=parts=>(x,y)=>{for(const [a,b,f] of parts)if(y>=a&&y<b)return typeof f==='number'?f:f(x,y-a);return 0};
const lmFlip=(fn,h)=>(x,y)=>fn(x,h-y);
const lmDown=(w,H)=>lmFlip(lmTooth(w,H),H);

/* the bands, per colourway (colours are baked into the svg, so cache by theme) */
const lmCache={};
function lmArt(th){const c=th.c;if(lmCache[th.id])return lmCache[th.id];
  const col={g:c.g,gh:lmMix(c.g,'#ffffff',c.dark?.5:.32),a2:c.a2,a2h:lmMix(c.a2,'#ffffff',.35)};
  const W=(fn,w,h)=>K.uri(lmWeave(fn,w,h,col));
  // kepala: stripes, awan larat, stripe, pucuk rebung pointing in
  const kepala=lmStack([[4,6,1],[8,10,2],[12,36,lmAwan(46,24)],[38,40,1],[42,136,lmDown(46,94)]]);
  const kaki=lmStack([[0,2,1],[4,6,2],[8,10,1],[13,37,lmTampuk(26,12,.95)],[40,42,1],[44,68,lmAwan(52,24)],[70,72,1],[76,204,lmTooth(52,128)],[206,208,2],[210,212,1]]);
  const lipT=lmStack([[4,6,1],[8,10,2],[12,36,lmAwan(46,24)],[38,40,1],[42,108,lmDown(46,66)]]);
  const lipB=lmStack([[0,2,1],[4,6,2],[8,48,lmTooth(30,40)],[50,52,1]]);
  const tabur=(x,y)=>lmTampuk(26,26,1.05)(x,y)||lmCengkih(78,78,1)(x,y)||lmCengkih(78,-26,1)(x,y)||lmTampuk(130,26,1.05)(x,y)||lmTampuk(-26,26,1.05)(x,y);
  const rule=(x,y)=>Math.abs(x-80)<13?lmTampuk(80,11,.95)(x,y):(Math.abs(x-80)<17?0:(y>=6&&y<8?1:y>=14&&y<16?1:(y>=10&&y<12&&Math.abs(x-80)<60?2:0)));
  const a={
    kep:W(kepala,46,136),kepB:W(lmFlip(kepala,136),46,136),
    kaki:W(kaki,52,212),selv:W(lmStack([[2,4,1],[6,8,2],[10,22,lmDown(26,12)]]),26,22),
    tabur:W(tabur,104,104),
    lipT:W(lipT,46,108),lipB:W(lipB,30,52),
    rule:W(rule,160,22),
    hem:W(lmStack([[0,2,1],[3,15,lmDown(24,12)]]),24,15),
    mark:W(lmTampuk(13,13,1.05),26,26)};
  return lmCache[th.id]=a}
// slubs in the weft: noise stretched along the rows, as a faint darker streaking
const LM_SLUB=K.uri(`<svg ${NS} width="300" height="300"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".005 .42" numOctaves="2" seed="4" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.5 0 0 0 -.6"/></filter><rect width="300" height="300" filter="url(#n)"/></svg>`);
const lmLay=th=>th.c.lay||'kepala';
const lmV=th=>{const c=th.c,a=lmArt(th);
  return `--cl:${c.cl};--lane:${c.lane};--fg:${c.fg};--sub:${c.sub};--nm:${c.nm};--tb:${c.tb||c.ground};--g:${c.g};--wl:${c.dark?.05:.18};--wd:${c.dark?.14:.05};--slo:${c.dark?.45:.16};`+
    `--lk:${a.kep};--lkb:${a.kepB};--lkk:${a.kaki};--lsv:${a.selv};--ltb:${a.tabur};--llt:${a.lipT};--llb:${a.lipB};--lru:${a.rule};--lhm:${a.hem};--lmk:${a.mark};--lsl:${LM_SLUB}`};
// the cloth and its woven structure for each layout
const lmCloth=lay=>`<div class="lmr-cl"><i class="lmr-wv"></i>${lay==='kepala'?'<i class="lmr-b kt"></i><i class="lmr-b kb"></i>':lay==='kain'?'<i class="lmr-b sv"></i><i class="lmr-b tb"></i><i class="lmr-b kk"></i>':'<i class="lmr-b lt"></i><i class="lmr-b lb"></i>'}<i class="lmr-sh"></i></div>`;
const lmFlap=lay=>lay==='lipat'?`<div class="lmr-flapw"><div class="lmr-flap"><div class="lmr-rev"><i class="lmr-wv"></i><i class="lmr-b lt"></i><i class="lmr-sh"></i></div><i class="lmr-crease"></i></div></div>`:'';
const lmDay=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;return d&&!isNaN(d)?DAYS[o.lang][d.getDay()]:''};
const lmDate=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return esc(fmtDate(o.date,o.lang));
  return `<i>${esc(lmDay(o))}</i> ${d.getDate()} ${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}`};
// each name on its own line, never wrapping: the longer name sets the size (Cormorant italic runs about .45em a letter)
const lmWords=(o,L,n1,n2,tagN,rv)=>`<${tagN} class="lmr-n${rv?' reveal':''}" style="--nl:${Math.max(6,String(n1||'').length,String(n2||'').length)}"><b>${esc(n1)}</b><span>&amp;</span><b>${esc(n2)}</b></${tagN}>
  <i class="lmr-rule${rv?' reveal d1':''}"></i><p class="lmr-ev${rv?' reveal d1':''}">${ev(o,L)}</p><p class="lmr-d${rv?' reveal d2':''}">${lmDate(o)}</p>`;

FAMILY({key:'limar',name:'Limar',meaning:'Woven songket',
  blurb:'A length of gold-woven songket with your names set in the plain field between its borders.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Cormorant Garamond', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=lmLay(th),tm=timeRange(o.start,o.end,o.lang);
    return `<section class="page pg-limar lmr-${lay}${th.c.dark?' lmr-dk':''}" style="${lmV(th)}">
      <div class="lmr-fold">${lmCloth(lay)}
        <div class="lmr-front">${lmWords(o,L,n1,n2,'h1',1)}
          ${tm?`<p class="lmr-tm reveal d2">${tm}</p>`:''}
          ${o.venue?`<p class="lmr-ven reveal d2">${esc(o.venue)}</p>`:''}${o.hijri?`<p class="lmr-hj reveal d2">${esc(o.hijri)}</p>`:''}
          <a class="lmr-go reveal d2" data-go="when" href="#">${en?'Event details':'Maklumat majlis'}</a></div></div><div class="lmr-more"></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=lmLay(th);
    return `<div class="cover cv-limar lmr-${lay}${th.c.dark?' lmr-dk':''}" style="${lmV(th)}"><i class="lmr-table"></i>${lmCloth(lay)}${lmFlap(lay)}
      <div class="lmr-txt">${lmWords(o,L,n1,n2,'p')}</div>
      <div class="lmr-foot">${guest?`<p class="lmr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}</div>
      <${tag} class="lmr-open" ${attr}><span>${en?'Open invitation':'Buka jemputan'}</span></${tag}></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+lmV(th);el.classList.toggle('lmr-dk',!!th.c.dark);
    const sc=$('.scroller',el),pg=$('.pg-limar',el),ph=$('.couple-ph.front',el),more=$('.lmr-more',el);if(ph&&more)more.append(ph);else if(more)more.remove();
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // the same keys as before, so published cards keep working; lay = which of the three layouts
  themes:[
    {k:'merah',n:'Merah',desc:'Red songket, the names between rows of gold pucuk rebung',c:{show:1,lay:'kepala',dark:1,ground:'#2a1214',sheet:'#fbf4e6',ink:'#35201c',accent:'#8a1a26',gold:'#b8893a',pagefg:'#f6e8cc',
      cl:'#7d1622',lane:'#56101a',g:'#d8ad55',a2:'#efe0bf',fg:'#f7e9cc',sub:'#e8c98a',nm:'#f3dca6',tb:'#2a1214'}},
    {k:'kunyit',n:'Kunyit',desc:'Pale turmeric songket, the names between rows of gold pucuk rebung',c:{show:1,lay:'kepala',ground:'#efe3c8',sheet:'#fffaf0',ink:'#3a2617',accent:'#7a2a1c',gold:'#a67a2c',pagefg:'#3a2617',
      cl:'#f1e2bd',lane:'#7a2a1c',g:'#93661c',a2:'#9a3a2a',fg:'#3a2617',sub:'#7a2a1c',nm:'#6e2216',tb:'#d9c8a2'}},
    {k:'zamrud',n:'Zamrud',desc:'Emerald songket, the names between rows of gold pucuk rebung',c:{lay:'kepala',dark:1,ground:'#0f2a20',sheet:'#f8f3e4',ink:'#1f2b24',accent:'#165a40',gold:'#b08a42',pagefg:'#eef0e2',
      cl:'#14503a',lane:'#0c3527',g:'#d6b264',a2:'#ecdcb8',fg:'#f3ecd6',sub:'#dcc286',nm:'#f0dca8',tb:'#0f2a20'}},
    {k:'ungu',n:'Ungu',desc:'Plum songket with scattered tabur and a deep gold foot',c:{show:1,lay:'kain',dark:1,ground:'#24122a',sheet:'#fbf5ee',ink:'#33232f',accent:'#5a2350',gold:'#b08a48',pagefg:'#f3e7ee',
      cl:'#4a1d48',lane:'#2f1030',g:'#dab669',a2:'#e9b6c4',fg:'#f6eadf',sub:'#e4c58c',nm:'#f2dcae',tb:'#24122a'}},
    {k:'jambu',n:'Jambu',desc:'Blush songket with scattered tabur and a gold foot',c:{show:1,lay:'kain',ground:'#f1dcd6',sheet:'#fff8f4',ink:'#42262b',accent:'#7d2a3e',gold:'#a47c3e',pagefg:'#42262b',
      cl:'#efd3cc',lane:'#7d2a3e',g:'#946a28',a2:'#8e3a50',fg:'#42262b',sub:'#7d2a3e',nm:'#6f1f33',tb:'#e2c4bc'}},
    {k:'nila',n:'Nila',desc:'Indigo songket with scattered tabur and a gold foot',c:{lay:'kain',dark:1,ground:'#121a33',sheet:'#f8f4e9',ink:'#1f2638',accent:'#26386c',gold:'#b08c48',pagefg:'#ebe8df',
      cl:'#1e2c5a',lane:'#121c3e',g:'#d4b066',a2:'#e6dcc2',fg:'#f2ede0',sub:'#d8bf86',nm:'#efdcae',tb:'#121a33'}},
    {k:'hitam',n:'Hitam',desc:'Black songket with one corner folded back',c:{show:1,lay:'lipat',dark:1,ground:'#3b332c',sheet:'#f6f0e2',ink:'#221e1a',accent:'#4a3a1e',gold:'#b08c48',pagefg:'#efe8d8',
      cl:'#191716',lane:'#0d0c0b',g:'#d6b263',a2:'#b8463e',fg:'#f2ead6',sub:'#d6bb80',nm:'#efd9a4',tb:'#5a4d40'}},
    {k:'teal',n:'Hijau Laut',desc:'Sea-glass songket with one corner folded back',c:{show:1,lay:'lipat',ground:'#d3e1da',sheet:'#fbfaf3',ink:'#1f3230',accent:'#1d5652',gold:'#9c7a3a',pagefg:'#1f3230',
      cl:'#d2e3da',lane:'#1d5652',g:'#8c6a28',a2:'#2f6e66',fg:'#1f3230',sub:'#1d5652',nm:'#174a46',tb:'#8fa79c'}},
  ]});
