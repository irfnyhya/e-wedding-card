/* tigamajlis (2026-12-10): Tiga Majlis, one look for the three majlis of a Malay wedding, so a couple's cards match.
   Answers the event-set idea; the drawings and layout are our own:
   - the card follows the event the couple chose: a tunang card shows two rings in an open box, a nikah card a sirih
     junjung on its tray, every other majlis (walimah, sanding, resepsi, bertandang) the pelamin;
   - across the top runs the set itself: three medallions (cincin, sirih, pelamin) with this card's own lit up and
     numbered "1 / 3", "2 / 3" or "3 / 3", so guests see the cards belong together;
   - fine gold line drawing on a deep-coloured card inside a double rule, with corner brackets.
   Cover: tap "Buka Kad"; the big medallion turns on its axis and the card fades.
   On the page the drawing draws itself in gold and the three medallions light in turn, ending on this one.
   Skin: deep cards with a double gold rule and this event's medallion over each heading. */
needFont('Prata');
needFont('Josefin Sans:wght@300;400;600');
const tmC={};
const tmEvent=o=>o.eventTitle==='tunang'?0:o.eventTitle==='nikah'?1:2;
/* the three drawings, each in a 200 x 200 box, gold line */
const TM_ART=[
  // cincin: an open ring box, two rings standing in it, one with a stone and a glint
  `<path d="M40 128H160V170H40Z"/><path d="M40 128L52 116H148L160 128"/><path d="M52 116V70Q52 58 64 58H136Q148 58 148 70V116"/><path d="M60 110V74Q60 66 68 66H132Q140 66 140 74V110"/>
   <path d="M40 146H160" opacity=".6"/><path d="M96 150h8v6h-8z"/>
   <ellipse cx="86" cy="112" rx="20" ry="20"/><ellipse cx="86" cy="112" rx="15" ry="15" opacity=".55"/><ellipse cx="114" cy="112" rx="20" ry="20"/><ellipse cx="114" cy="112" rx="15" ry="15" opacity=".55"/>
   <path d="M114 92L107 84L111 77H117L121 84Z"/><path d="M107 84H121M111 77L114 84L117 77" opacity=".7"/><path d="M128 74l4 -6M134 80l7 -2M124 70l1 -7" opacity=".8"/>`,
  // sirih junjung: a cone of sirih leaves on a footed tray, a flower at the crown
  `<path d="M50 160H150L140 170H60Z"/><path d="M92 170V180H108V170M76 184H124"/>
   ${[[100,150,16,0],[82,148,14,-28],[118,148,14,28],[100,132,14,0],[86,128,12,-22],[114,128,12,22],[100,112,12,0],[90,106,10,-18],[110,106,10,18],[100,92,10,0],[100,76,8,0]].map(([x,y,r,a])=>
     `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 ${r*.4}C${-r*.9} ${-r*.2} ${-r*.8} ${-r} 0 ${-r*1.3}C${r*.8} ${-r} ${r*.9} ${-r*.2} 0 ${r*.4}Z"/><path transform="translate(${x} ${y}) rotate(${a})" d="M0 ${r*.3}V${-r*1.1}" opacity=".55"/>`).join('')}
   <circle cx="100" cy="58" r="5"/><path d="M100 53V46M95 56l-5 -4M105 56l5 -4" opacity=".8"/><path d="M60 160Q100 150 140 160" opacity=".5"/>`,
  // pelamin: an arched backdrop with a crown, two seats, flower stands either side, steps in front
  `<path d="M42 140V64Q42 40 66 36H134Q158 40 158 64V140"/><path d="M56 140V88C56 66 82 60 100 46C118 60 144 66 144 88V140" opacity=".7"/>
   <path d="M86 36L92 24L100 31L108 24L114 36"/><circle cx="100" cy="20" r="2.5"/>
   <path d="M66 140V104Q66 92 80 92Q94 92 94 104V140"/><path d="M106 140V104Q106 92 120 92Q134 92 134 104V140"/><path d="M62 124H98M102 124H138"/>
   <path d="M24 164V118M176 164V118"/><circle cx="24" cy="108" r="9"/><circle cx="176" cy="108" r="9"/><circle cx="16" cy="120" r="5"/><circle cx="32" cy="120" r="5"/><circle cx="168" cy="120" r="5"/><circle cx="184" cy="120" r="5"/>
   <path d="M50 140H150V148H50ZM42 148H158V156H42ZM34 156H166V164H34Z"/>`];
const tmSVG=(i,c,cls='')=>`<svg class="tmj-art${cls}" viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="${c.line}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${TM_ART[i].replace(/<path /g,'<path pathLength="1" ')}</g></svg>`;
const TM_NAME={ms:['Tunang','Nikah','Sanding'],en:['Engagement','Nikah','Reception']};
const tmSet=(o,c,cls='')=>{const cur=tmEvent(o),en=o.lang==='en';
  return `<div class="tmj-set${cls}">${[0,1,2].map(i=>`<div class="tmj-md${i===cur?' on':''}" style="--j:${i}"><span>${tmSVG(i,c)}</span><small>${(en?TM_NAME.en:TM_NAME.ms)[i]}</small></div>`).join('')}</div>`};
const tmCorner=c=>{const k='c'+c.line;return tmC[k]||(tmC[k]=K.uri(`<svg ${NS} width="40" height="40" viewBox="0 0 40 40"><path d="M2 38V2H38M8 32V8H32" fill="none" stroke="${c.line}" stroke-width="1.4"/><circle cx="8" cy="8" r="2.2" fill="${c.line}"/></svg>`))};
const tmIcon=(o,c)=>{const i=tmEvent(o),k='i'+i+c.line;return tmC[k]||(tmC[k]=K.uri(`<svg ${NS} width="44" height="44" viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" fill="none" stroke="${c.line}" stroke-width="5"/><g fill="none" stroke="${c.line}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" transform="translate(28 28) scale(.72)">${TM_ART[i]}</g></svg>`))};
const tmV=(o,c)=>`--tmcorner:${tmCorner(c)};--tmic:${tmIcon(o,c)};--tmline:${c.line};--tmcard:${c.card};--tmnm:${c.nm};--tmlab:${c.lab}`;
const tmWhen=o=>o.date?esc(fmtDate(o.date,o.lang)):'';
const tmNames=(n1,n2,tag)=>`<${tag} class="tmj-names" style="--tl:${Math.max(6,String(n1).length,String(n2).length)}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`;
const tmNo=o=>{const en=o.lang==='en',i=tmEvent(o);return `<p class="tmj-no">${en?'Three Majlis':'Tiga Majlis'} · ${i+1} / 3</p>`};

FAMILY({key:'tigamajlis',name:'Tiga Majlis',meaning:'One look for all three majlis',
  blurb:'Matching cards for the tunang, nikah and sanding: rings, sirih junjung or pelamin in gold, with the set of three across the top.',
  fonts:{d:"'Josefin Sans', sans-serif",s:"'Prata', serif",b:"'Prata', serif"},ms:1250,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',c=th.c,tm=typeof timeRange==='function'?timeRange(o.start,o.end,o.lang):'';
    return `<section class="page pg-tigamajlis" style="${tmV(o,c)}"><div class="tmj-fold"><div class="tmj-card">
      ${tmSet(o,c,' lit')}${tmNo(o)}
      <p class="tmj-ev reveal">${ev(o,L)}</p><div class="reveal d1">${tmNames(n1,n2,'h1')}</div>
      <div class="tmj-big">${tmSVG(tmEvent(o),c,' draw')}</div>
      <p class="tmj-date reveal d2">${tmWhen(o)}</p>${o.venue?`<p class="tmj-ven reveal d2">${esc(o.venue)}</p>`:''}</div></div>
      <div class="tmj-more">${o.bismillah?'<p class="tmj-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}${o.hijri?`<p class="tmj-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="tmj-tm">${tm}</p>`:''}
        <a class="tmj-btn" data-go="when" href="#">${en?'Date & venue':'Tarikh & tempat'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',c=th.c;
    return `<div class="cover cv-tigamajlis" style="${tmV(o,c)}"><div class="tmj-card">
      ${tmSet(o,c)}${tmNo(o)}
      <p class="tmj-ev">${ev(o,L)}</p>${tmNames(n1,n2,'p')}
      <div class="tmj-big">${tmSVG(tmEvent(o),c)}</div>
      <p class="tmj-date">${tmWhen(o)}</p>
      <div class="tmj-foot">${guest?`<p class="tmj-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="tmj-open" ${attr}>${en?'Open the card':'Buka Kad'}</${tag}></div></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+tmV(o,th.c);const sc=$('.scroller',el),pg=$('.pg-tigamajlis',el);
    const fit=()=>{if(sc&&pg&&sc.clientHeight>300)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    const ph=$('.couple-ph.front',el),more=pg&&$('.tmj-more',pg);if(ph&&more){more.prepend(ph);ph.classList.add('tmj-ph')}
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // card the deep card, line its gold line work, nm the names, lab the quieter words
  themes:[
    {k:'zamrud',n:'Zamrud',desc:'Gold line on emerald',c:{show:1,ground:'#0e2f25',sheet:'#fbf7ec',ink:'#1e2c26',accent:'#155040',gold:'#c9a55a',pagefg:'#f2ead6',card:'#154434',line:'#d4b36a',nm:'#f6ecd2',lab:'#c9b98e'}},
    {k:'marun',n:'Marun',desc:'Gold line on maroon',c:{show:1,ground:'#3a0e18',sheet:'#fcf6ee',ink:'#36191d',accent:'#6e1a28',gold:'#d0aa62',pagefg:'#f4e6d4',card:'#5a1522',line:'#d8b56e',nm:'#f8ead4',lab:'#d2b48e'}},
    {k:'nila',n:'Nila',desc:'Gold line on deep blue',c:{show:1,ground:'#111a36',sheet:'#f9f7f1',ink:'#1e2436',accent:'#22336a',gold:'#cdb06c',pagefg:'#ece8dc',card:'#1b2850',line:'#d4b874',nm:'#f2ead4',lab:'#bcb494'}},
    {k:'ungu',n:'Ungu Diraja',desc:'Gold line on royal purple',c:{show:1,ground:'#26123a',sheet:'#fbf8fc',ink:'#2c2036',accent:'#4a2a6a',gold:'#d0b06e',pagefg:'#f0e8f2',card:'#3a1e58',line:'#d6b878',nm:'#f6ecdc',lab:'#c8b4c4'}},
    {k:'gading',n:'Gading',desc:'Gold line on an ivory card',c:{show:1,ground:'#ece3cf',sheet:'#fffdf7',ink:'#3a3022',accent:'#8a6a2e',gold:'#a8823a',pagefg:'#3a3022',card:'#fbf6ea',line:'#a8823a',nm:'#5a4420',lab:'#8c7a5a'}},
    {k:'jambu',n:'Jambu',desc:'Rose gold line on blush',c:{show:1,ground:'#ead2cf',sheet:'#fffaf9',ink:'#3e2a2c',accent:'#9a4e58',gold:'#b07a68',pagefg:'#3e2a2c',card:'#f8ebe8',line:'#b07a68',nm:'#7a3a44',lab:'#957872'}},
    {k:'hitam',n:'Hitam',desc:'Gold line on black',c:{show:1,ground:'#0c0c0e',sheet:'#faf8f3',ink:'#222226',accent:'#3a3530',gold:'#d2b06a',pagefg:'#eee8dc',card:'#18181b',line:'#d6b46c',nm:'#f2e8d2',lab:'#b8ab8c'}},
    {k:'koko',n:'Koko',desc:'Gold line on cocoa',c:{ground:'#2a1a12',sheet:'#fbf6ef',ink:'#33251c',accent:'#5a3a26',gold:'#d2ad6a',pagefg:'#f2e6d6',card:'#3e2a1e',line:'#d8b672',nm:'#f6ead6',lab:'#ccb490'}},
  ]});
