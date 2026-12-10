/* potret (2026-12-10): Potret Berdua, a flat illustrated portrait of the couple standing under a gerbang.
   Answers the trend for illustrated couple portraits; the figures, arch and layout are our own:
   - the couple are drawn faceless in flat shapes, so the portrait never looks "wrong" and never pretends to be a real face:
     he in baju Melayu cekak musang with a songket samping and a songkok, she in baju kurung and tudung holding bunga tangan;
   - their outfits match (sedondon) and take the colourway's colour, the samping is woven with a gold songket lattice;
   - they stand under a gerbang: an ogee arch in a gold double line, with bunga telur sprays in footed bekas on both sides
     and a strip of tiled floor;
   - two poses: "sanding" (side by side) and "payung" (he holds a ceremonial payung over them both).
   Pale paper grounds first, plus one deep colourway.
   Cover: tap "Buka Potret"; the arch steps forward and the cover fades. On the page the arch draws itself in gold, then
   the couple and the bunga telur rise into it.
   Skin: paper cards with an ogee-arched top edge in a gold line, a small bunga telur over each heading. */
needFont('Gloock');
needFont('Outfit:wght@300;400;500;600');
const ptC={};let ptN=0;
const ptF=v=>(+v).toFixed(1);
const ptLay=th=>th.c.lay||'sanding';

/* the gerbang: an ogee arch; i insets it */
const ptArch=i=>`M${40+i} 372V${170+i*.2}C${40+i} ${118+i*.6} ${128-i*.2} ${112+i*.9} 150 ${42+i*1.45}C${172+i*.2} ${112+i*.9} ${260-i} ${118+i*.6} ${260-i} ${170+i*.2}V372`;

/* a bunga telur spray in its footed bekas; s = 1 or -1 for the side it leans to */
const ptSpray=(x,s,c)=>{const tips=[[-24,206],[-6,184],[12,198],[-14,236],[22,232],[2,256],[-28,262]];
  let st='',fl='';
  tips.forEach(([dx,y],i)=>{const tx=x+dx*s,ty=y;
    st+=`<path d="M${x} 338Q${ptF(x+dx*s*.25)} ${ptF((ty+338)/2)} ${ptF(tx)} ${ty}"/>`;
    // a paper flower at the tip and an egg hanging under it
    let p='';for(let k=0;k<6;k++){const q=k/6*Math.PI*2+i;p+=`<ellipse cx="${ptF(tx+Math.cos(q)*4.6)}" cy="${ptF(ty+Math.sin(q)*4.6)}" rx="3.6" ry="2.6" transform="rotate(${ptF(q*57.3)} ${ptF(tx+Math.cos(q)*4.6)} ${ptF(ty+Math.sin(q)*4.6)})"/>`}
    fl+=`<g fill="${i%2?c.fw2:c.fw}">${p}</g><circle cx="${ptF(tx)}" cy="${ty}" r="2.2" fill="${c.line}"/>
      <ellipse cx="${ptF(tx+5*s)}" cy="${ty+15}" rx="4.2" ry="5.4" fill="${c.egg}"/><path d="M${ptF(tx+1.5*s)} ${ty+3}L${ptF(tx+5*s)} ${ty+10}" stroke="${c.lf}" stroke-width="1"/>`});
  const pot=`<path d="M${x-15} 334H${x+15}L${x+10} 352H${x-10}Z" fill="${c.pot}"/><path d="M${x-3} 352H${x+3}V362H${x-3}Z" fill="${c.pot}"/>
    <path d="M${x-11} 372L${x-7} 362H${x+7}L${x+11} 372Z" fill="${c.pot}"/><path d="M${x-15} 334H${x+15}" stroke="${c.line}" stroke-width="2"/>
    <path d="M${x-12} 342H${x+12}" stroke="${c.line}" stroke-width="1" stroke-dasharray="2 2.4"/>`;
  return `<g class="pot-spray"><g fill="none" stroke="${c.lf}" stroke-width="1.5" stroke-linecap="round">${st}</g>${fl}${pot}</g>`};

/* the groom at x G; arm = 'down' or 'up' (holding the payung pole at px) */
const ptGroom=(G,c,arm,px,sg)=>{
  const inner=arm==='up'?`<path d="M${G+20} 154L${G+33} 158L${px+6} 204L${px-6} 210Z" fill="${c.gm2}"/><circle cx="${px}" cy="205" r="5.4" fill="${c.sk}"/>`
    :`<path d="M${G+22} 166L${G+30} 156L${G+40} 248L${G+28} 250Z" fill="${c.gm2}"/><circle cx="${G+34}" cy="254" r="5.2" fill="${c.sk}"/>`;
  return `<g class="pot-fig pot-g">
    <path d="M${G-24} 294L${G-22} 360H${G-4}L${G-2} 300H${G+2}L${G+4} 360H${G+22}L${G+24} 294Z" fill="${c.gm}"/>
    <ellipse cx="${G-13}" cy="363" rx="11" ry="4.6" fill="${c.hd}"/><ellipse cx="${G+13}" cy="363" rx="11" ry="4.6" fill="${c.hd}"/>
    <path d="M${G-30} 160Q${G-30} 152 ${G-20} 151H${G+20}Q${G+30} 152 ${G+30} 160L${G+34} 262H${G-34}Z" fill="${c.gm}"/>
    <path d="M${G-36} 228H${G+36}L${G+39} 298H${G-39}Z" fill="${c.gs}"/><path d="M${G-36} 228H${G+36}L${G+39} 298H${G-39}Z" fill="url(#${sg})"/>
    <path d="M${G+12} 228H${G+24}L${G+26} 298H${G+13}Z" fill="${c.gsp}" opacity=".85"/><path d="M${G+14.5} 236V292M${G+23.5} 236V292" stroke="${c.gs}" stroke-width="1.2" stroke-dasharray="3 3"/>
    <path d="M${G-36} 228H${G+36}" stroke="${c.gsp}" stroke-width="3"/>
    <path d="M${G-30} 156L${G-40} 248L${G-28} 250L${G-22} 168Z" fill="${c.gm2}"/><circle cx="${G-34}" cy="254" r="5.2" fill="${c.sk}"/>
    ${inner}
    <path d="M${G-6} 140H${G+6}V153H${G-6}Z" fill="${c.sk}"/>
    <path d="M${G-9} 152V145.5H${G+9}V152Z" fill="${c.gm2}"/><g fill="${c.gsp}"><circle cx="${G}" cy="160" r="1.8"/><circle cx="${G}" cy="171" r="1.8"/><circle cx="${G}" cy="182" r="1.8"/></g>
    <ellipse cx="${G}" cy="128" rx="15" ry="19" fill="${c.sk}"/>
    <path d="M${G-16} 119L${G-15} 101Q${G} 96.5 ${G+15} 101L${G+16} 119Q${G} 116 ${G-16} 119Z" fill="${c.hd}"/></g>`};

/* the bride at x B, holding bunga tangan at her waist */
const ptBride=(B,c)=>{let bq='';
  [[-9,-3],[0,-7],[9,-3],[-5,5],[6,5],[0,0]].forEach(([dx,dy],i)=>{const x=B+dx,y=232+dy;
    bq+=`<circle cx="${x}" cy="${y}" r="5.6" fill="${i%2?c.fw2:c.fw}"/><circle cx="${x}" cy="${y}" r="1.7" fill="${c.line}"/>`});
  return `<g class="pot-fig pot-b">
    <path d="M${B-36} 270L${B-42} 362H${B+42}L${B+36} 270Z" fill="${c.bk}"/><path d="M${B+9} 272L${B+13} 362M${B+15} 272L${B+21} 362" stroke="${c.br2}" stroke-width="1.3" opacity=".6"/>
    <path d="M${B-30} 172L${B-38} 276H${B+38}L${B+30} 172Z" fill="${c.br}"/><path d="M${B-38} 275.5H${B+38}" stroke="${c.br2}" stroke-width="2.2"/>
    <path d="M${B-28} 176L${B-36} 226Q${B-30} 238 ${B-12} 234L${B-10} 224L${B-21} 218L${B-20} 180Z" fill="${c.br2}"/>
    <path d="M${B+28} 176L${B+36} 226Q${B+30} 238 ${B+12} 234L${B+10} 224L${B+21} 218L${B+20} 180Z" fill="${c.br2}"/>
    <path d="M${B-4} 232L${B-16} 252M${B} 232V256M${B+4} 232L${B+15} 252" stroke="${c.lf}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M${B-14} 228Q${B-24} 236 ${B-22} 246Q${B-14} 240 ${B-14} 228ZM${B+14} 228Q${B+24} 236 ${B+22} 246Q${B+14} 240 ${B+14} 228Z" fill="${c.lf}"/>${bq}
    <path d="M${B} 101C${B-22} 101 ${B-24} 128 ${B-21} 140C${B-30} 154 ${B-37} 172 ${B-34} 194L${B+34} 194C${B+37} 172 ${B+30} 154 ${B+21} 140C${B+24} 128 ${B+22} 101 ${B} 101Z" fill="${c.bt}"/>
    <path d="M${B-34} 194C${B-22} 199 ${B+22} 199 ${B+34} 194" fill="none" stroke="${c.bt2}" stroke-width="1.4"/>
    <ellipse cx="${B}" cy="129" rx="15.5" ry="19.5" fill="${c.bt2}"/><ellipse cx="${B}" cy="130" rx="12.5" ry="16" fill="${c.sk}"/>
    <circle cx="${B-15}" cy="141" r="1.6" fill="${c.gold}"/></g>`};

/* the payung: a ceremonial umbrella over them both, held on a pole at px */
const ptPayung=(px,c)=>{let fr='',rb='';const l=px-76,r=px+76,n=12;
  for(let i=0;i<n;i++){const x=l+(r-l)*(i+.5)/n;fr+=`<path d="M${ptF(x-6.3)} 104Q${ptF(x)} 116 ${ptF(x+6.3)} 104Z"/>`;rb+=`<path d="M${px} 48Q${ptF((x+px)/2)} ${ptF(60)} ${ptF(x)} 104"/>`}
  let ts='';for(const x of [l+4,r-4])ts+=`<path d="M${x} 104V118" stroke="${c.line}" stroke-width="1.2"/><path d="M${x-3} 118L${x} 130L${x+3} 118Z" fill="${c.line}"/>`;
  return `<g class="pot-pay"><path d="M${px} 46V236" stroke="${c.pole}" stroke-width="3" stroke-linecap="round"/>
    <path d="M${l} 104Q${px} 14 ${r} 104Z" fill="${c.py}"/><g fill="none" stroke="${c.py2}" stroke-width="1.1" opacity=".75">${rb}</g>
    <g fill="${c.py2}">${fr}</g><path d="M${l} 104H${r}" stroke="${c.line}" stroke-width="2"/>${ts}
    <path d="M${px} 46V34" stroke="${c.line}" stroke-width="2"/><circle cx="${px}" cy="32" r="3.6" fill="${c.line}"/></g>`};

const ptSVG=(c,lay,cls='')=>{const k='s'+lay+cls+Object.values(c).join('');if(ptC[k])return ptC[k];
  const pay=lay==='payung',G=pay?116:118,B=pay?186:184,px=148,sg='pot-sg'+(++ptN);
  // the tiled floor under the arch: a row of diamond tiles
  let tiles='';for(let x=40;x<260;x+=20)tiles+=`<path d="M${x} 382L${x+10} 374L${x+20} 382L${x+10} 390Z"/>`;
  const svg=`<svg class="pot-svg${cls}" viewBox="0 0 300 410" aria-hidden="true">
    <defs><pattern id="${sg}" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M4.5 .8L8.2 4.5L4.5 8.2L.8 4.5Z" fill="none" stroke="${c.gsp}" stroke-width=".9"/><circle cx="4.5" cy="4.5" r="1" fill="${c.gsp}"/></pattern></defs>
    <path class="pot-afill" d="${ptArch(0)}Z" fill="${c.arch}"/>
    <path d="M30 372H270V392H30Z" fill="${c.fl}"/><g fill="${c.fl2}">${tiles}</g><path d="M30 372H270M30 392H270" stroke="${c.line}" stroke-width="1.4"/>
    <path class="pot-ln" pathLength="1" d="${ptArch(0)}" fill="none" stroke="${c.line}" stroke-width="2.4"/>
    <path class="pot-ln" pathLength="1" d="${ptArch(7)}" fill="none" stroke="${c.line}" stroke-width="1"/>
    <g class="pot-fin"><path d="M150 42V30" stroke="${c.line}" stroke-width="1.6"/><path d="M150 18L155 27L150 33L145 27Z" fill="${c.line}"/></g>
    <ellipse class="pot-shadow" cx="150" cy="366" rx="74" ry="6" fill="${c.sh}"/>
    ${pay?ptPayung(px,c):''}${ptGroom(G,c,pay?'up':'down',px,sg)}${ptBride(B,c)}
    ${ptSpray(24,1,c)}${ptSpray(276,-1,c)}</svg>`;
  return ptC[k]=svg};

/* the small bunga telur over each heading, and the arched top of each card */
const ptIcon=c=>{const k='i'+c.line+c.egg+c.fw;return ptC[k]||(ptC[k]=K.uri(`<svg ${NS} width="40" height="40" viewBox="0 0 40 40"><path d="M20 38V14" stroke="${c.lf}" stroke-width="1.4"/>${[0,1,2,3,4,5].map(i=>{const q=i/6*Math.PI*2;return `<ellipse cx="${ptF(20+Math.cos(q)*5)}" cy="${ptF(11+Math.sin(q)*5)}" rx="3.8" ry="2.8" fill="${c.fw}" transform="rotate(${ptF(q*57.3)} ${ptF(20+Math.cos(q)*5)} ${ptF(11+Math.sin(q)*5)})"/>`}).join('')}<circle cx="20" cy="11" r="2.4" fill="${c.line}"/><ellipse cx="26" cy="27" rx="4.6" ry="6" fill="${c.egg}"/><path d="M21 14L26 21" stroke="${c.lf}" stroke-width="1"/><path d="M12 38H28" stroke="${c.line}" stroke-width="1.6"/></svg>`))};
const ptTop=c=>{const k='t'+c.line+c.sheet;return ptC[k]||(ptC[k]=K.uri(`<svg ${NS} width="300" height="36" viewBox="0 0 300 36" preserveAspectRatio="none"><path d="M0 36V30H112C130 30 138 22 150 4C162 22 170 30 188 30H300V36Z" fill="${c.sheet}"/><path d="M0 30H112C130 30 138 22 150 4C162 22 170 30 188 30H300" fill="none" stroke="${c.line}" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>`))};
const ptV=c=>`--ptic:${ptIcon(c)};--pttop:${ptTop(c)};--ptnm:${c.nm};--ptlab:${c.lab};--ptline:${c.line};--ptarch:${c.arch}`;
const ptWhen=o=>o.date?esc(fmtDate(o.date,o.lang)):'';
const ptNames=(n1,n2,tag)=>`<${tag} class="pot-names" style="--pl:${Math.max(6,String(n1).length,String(n2).length)}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`;

FAMILY({key:'potret',name:'Potret Berdua',meaning:'A portrait of the two of you',
  blurb:'The two of you drawn in matching baju, standing under a gerbang of bunga telur.',
  fonts:{d:"'Outfit', sans-serif",s:"'Gloock', serif",b:"'Gloock', serif"},ms:1150,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=ptLay(th),tm=typeof timeRange==='function'?timeRange(o.start,o.end,o.lang):'';
    return `<section class="page pg-potret" style="${ptV(th.c)}"><div class="pot-fold">
      <div class="pot-head"><p class="pot-ev reveal">${ev(o,L)}</p><div class="reveal d1">${ptNames(n1,n2,'h1')}</div></div>
      <div class="pot-pw">${ptSVG(th.c,lay,' draw')}</div>
      <div class="pot-on"><p class="pot-date reveal d2">${ptWhen(o)}</p>${o.venue?`<p class="pot-ven reveal d2">${esc(o.venue)}</p>`:''}</div></div>
      <div class="pot-more">${o.bismillah?'<p class="pot-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}${o.hijri?`<p class="pot-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="pot-tm">${tm}</p>`:''}
        <a class="pot-btn" data-go="when" href="#">${en?'Date & venue':'Tarikh & tempat'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=ptLay(th);
    return `<div class="cover cv-potret" style="${ptV(th.c)}">
      <div class="pot-head"><p class="pot-ev">${ev(o,L)}</p>${ptNames(n1,n2,'p')}</div>
      <div class="pot-pw">${ptSVG(th.c,lay)}</div>
      <div class="pot-foot"><p class="pot-date">${ptWhen(o)}</p>${guest?`<p class="pot-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="pot-open" ${attr}>${en?'Open the portrait':'Buka Potret'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+ptV(th.c);const sc=$('.scroller',el),pg=$('.pg-potret',el);
    const fit=()=>{if(sc&&pg&&sc.clientHeight>300)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    // a real photo of the couple goes below the portrait, in an arched frame of its own
    const ph=$('.couple-ph.front',el),more=pg&&$('.pot-more',pg);if(ph&&more){more.prepend(ph);ph.classList.add('pot-ph')}
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // gm/gm2 his baju and its shade, gs/gsp the samping and its songket gold, hd songkok and shoes; br/br2 her baju kurung, bk her kain,
  // bt/bt2 her tudung and its edge; sk skin; fw/fw2 paper flowers, egg the bunga telur, lf stems, pot the bekas;
  // arch the arch's tint, line its gold line, fl/fl2 the floor tiles, sh the shadow; py/py2 the payung, pole its pole; nm names, lab the quieter words
  themes:[
    {k:'zamrud',n:'Zamrud',desc:'Emerald sedondon on ivory',c:{show:1,lay:'sanding',ground:'#f6f0e2',sheet:'#fffcf4',ink:'#24302a',accent:'#1d5e47',gold:'#b8903c',pagefg:'#2a3a32',
      arch:'#ece2c9',line:'#b8903c',gm:'#1f6a50',gm2:'#18563f',gs:'#6e1a2a',gsp:'#d8b25a',hd:'#1d1a1a',br:'#1f6a50',br2:'#18563f',bk:'#1a5a44',bt:'#e9e1cf',bt2:'#d9cdb3',sk:'#c99069',
      fw:'#fffaf0',fw2:'#f2c9cf',egg:'#d4a84a',lf:'#5d8a5a',pot:'#b8903c',fl:'#efe5cf',fl2:'#e2d3b2',sh:'#d8ccaf',py:'#e6b422',py2:'#c08a12',pole:'#7a5a2a',nm:'#1d5e47',lab:'#8a6f3c'}},
    {k:'jambu',n:'Jambu Debu',desc:'Dusty rose sedondon under a payung',c:{show:1,lay:'payung',ground:'#f7e9e4',sheet:'#fffaf7',ink:'#3e2a2c',accent:'#a5545e',gold:'#b8875a',pagefg:'#4a2c30',
      arch:'#f0d9d2',line:'#b8875a',gm:'#c0828a',gm2:'#a96b74',gs:'#5a2a3a',gsp:'#e0bb7a',hd:'#2a1e20',br:'#c0828a',br2:'#a96b74',bk:'#a86c74',bt:'#f6ede6',bt2:'#e4d2c8',sk:'#c99069',
      fw:'#fffaf6',fw2:'#e9a9b3',egg:'#d9a86a',lf:'#7a9a72',pot:'#b8875a',fl:'#f3e0d9',fl2:'#e8cbc1',sh:'#e2c7bf',py:'#f0e1c4',py2:'#c9a56a',pole:'#7a5a3a',nm:'#9a4a56',lab:'#8c6a5c'}},
    {k:'nila',n:'Nila',desc:'Navy sedondon on powder blue',c:{show:1,lay:'sanding',ground:'#e8eef5',sheet:'#fbfcfe',ink:'#1e2a3c',accent:'#24396a',gold:'#b89348',pagefg:'#1f2c44',
      arch:'#d7e1ee',line:'#b89348',gm:'#26386a',gm2:'#1c2b54',gs:'#b89348',gsp:'#f1d790',hd:'#14161f',br:'#26386a',br2:'#1c2b54',bk:'#22325e',bt:'#eef0f4',bt2:'#d3d9e3',sk:'#b97f5a',
      fw:'#ffffff',fw2:'#c9d6ea',egg:'#d4ae5a',lf:'#5e8070',pot:'#b89348',fl:'#dde6f0',fl2:'#c9d5e4',sh:'#c3cfdf',py:'#e6b422',py2:'#c08a12',pole:'#5a4a2a',nm:'#24396a',lab:'#6c7a92'}},
    {k:'sage',n:'Sage',desc:'Sage sedondon under a payung',c:{show:1,lay:'payung',ground:'#eef0e4',sheet:'#fcfdf7',ink:'#2a3226',accent:'#566e4c',gold:'#a88a4a',pagefg:'#2e3a2a',
      arch:'#e0e5d2',line:'#a88a4a',gm:'#8ea383',gm2:'#78906d',gs:'#f3ecd8',gsp:'#b99a5a',hd:'#232523',br:'#8ea383',br2:'#78906d',bk:'#7c9171',bt:'#f6f3e8',bt2:'#dcdac8',sk:'#d1a07a',
      fw:'#ffffff',fw2:'#f1dcc4',egg:'#cfae66',lf:'#5f7a52',pot:'#a88a4a',fl:'#e4e8d6',fl2:'#d3d9c0',sh:'#d0d6bf',py:'#f3ecd8',py2:'#b99a5a',pole:'#6a5a3a',nm:'#4c6342',lab:'#7c7a5a'}},
    {k:'marun',n:'Marun',desc:'Maroon and gold sedondon on cream',c:{show:1,lay:'sanding',ground:'#f6ecdd',sheet:'#fffaf2',ink:'#3a1e20',accent:'#7a1e2e',gold:'#b8873a',pagefg:'#3e1e22',
      arch:'#efdcc0',line:'#b8873a',gm:'#7a1e2e',gm2:'#641624',gs:'#d4ac5a',gsp:'#7a1e2e',hd:'#1e1416',br:'#7a1e2e',br2:'#641624',bk:'#6c1a28',bt:'#f3e3c6',bt2:'#dcc39a',sk:'#c58a62',
      fw:'#fffaf0',fw2:'#e8c07a',egg:'#c99a3c',lf:'#6e8a52',pot:'#b8873a',fl:'#f0e0c8',fl2:'#e3cba6',sh:'#dcc6a3',py:'#e6b422',py2:'#b07c10',pole:'#5a3a22',nm:'#7a1e2e',lab:'#8c6a42'}},
    {k:'ungu',n:'Lavender',desc:'Lilac sedondon on pale lilac',c:{show:1,lay:'sanding',ground:'#f1ecf5',sheet:'#fdfbfe',ink:'#2e2638',accent:'#6a4e8c',gold:'#b39056',pagefg:'#33284a',
      arch:'#e5dcee',line:'#b39056',gm:'#9d86bf',gm2:'#8770aa',gs:'#4a3a6a',gsp:'#e2c486',hd:'#1e1a26',br:'#9d86bf',br2:'#8770aa',bk:'#8b74ad',bt:'#f7f2ea',bt2:'#e0d6e6',sk:'#c99069',
      fw:'#ffffff',fw2:'#e7c9e0',egg:'#d2ae66',lf:'#6c8a66',pot:'#b39056',fl:'#e8e0ef',fl2:'#d8cde3',sh:'#d6cbe0',py:'#e6b422',py2:'#c08a12',pole:'#5a4a3a',nm:'#5e4380',lab:'#7c6c8c'}},
    {k:'malam',n:'Malam',desc:'Ivory sedondon on a midnight ground',c:{show:1,lay:'payung',ground:'#172036',sheet:'#fbf8f1',ink:'#1e2436',accent:'#2c3c6a',gold:'#d6b46a',pagefg:'#f1ebdc',
      arch:'#212d4a',line:'#d6b46a',gm:'#f1e8d6',gm2:'#ddd0b6',gs:'#2c3c6a',gsp:'#d6b46a',hd:'#0e1220',br:'#f1e8d6',br2:'#ddd0b6',bk:'#e6dac2',bt:'#fbf6ec',bt2:'#d9ccb0',sk:'#c99069',
      fw:'#fffaf0',fw2:'#e8c07a',egg:'#d6b46a',lf:'#7aa07a',pot:'#d6b46a',fl:'#1d2740',fl2:'#27334f',sh:'#0f1628',py:'#e6b422',py2:'#a87c12',pole:'#c9a45a',nm:'#f6e7c4',lab:'#d6b46a'}},
    {k:'putih',n:'Putih Nikah',desc:'White akad nikah outfits on pale grey',c:{lay:'sanding',ground:'#eef0ee',sheet:'#ffffff',ink:'#2a2e2c',accent:'#4a5a54',gold:'#b09a62',pagefg:'#2c3230',
      arch:'#e2e6e3',line:'#b09a62',gm:'#fbfaf6',gm2:'#e6e3da',gs:'#d9cfb4',gsp:'#b09a62',hd:'#1e2020',br:'#fbfaf6',br2:'#e6e3da',bk:'#f2efe6',bt:'#ffffff',bt2:'#dedbd2',sk:'#c99069',
      fw:'#ffffff',fw2:'#e9e1cc',egg:'#cbb37a',lf:'#6e8a72',pot:'#b09a62',fl:'#e6e9e6',fl2:'#d6dbd7',sh:'#d3d8d4',py:'#e6b422',py2:'#c08a12',pole:'#6a5a3a',nm:'#3e4c46',lab:'#7a7c6c'}},
  ]});
