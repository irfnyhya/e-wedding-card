/* gelap (2026-12-11): Gelap Lukis, a dark still life in the manner of the old masters, painted in SVG.
   Answers the chiaroscuro idea; the objects and arrangement are our own and Malay:
   - a brass tepak sireh with its cembul and spilled sirih leaves, a clay kendi behind it, a bowl of bunga rampai
     (shredded pandan and petals) in front, loose petals and a jasmine sprig on a songket-edged runner;
   - lit only by cool window light from the top left (no candle, unlike Cahaya Lilin), the rest falls into deep shadow;
   - the painting hangs in a gilt frame with a small brass plaque carrying the date, like a gallery label.
   Cover: tap "Buka Kad"; the light swells over the painting and the card fades.
   Page: the room starts dark and the light slowly finds the objects, brightest on the tepak sireh.
   Skin: parchment cards with a thin gilt rule, small-caps headings. */
needFont('Gloock');
needFont('Spectral:ital,wght@0,300;0,400;1,300;1,400');
needFont('Spectral SC:wght@400');
let glN=0;
// one painting; ids are per instance so two on a page don't share gradients
const glArt=(c,cls='')=>{const u='gl'+(++glN),g=n=>`url(#${u}${n})`;
  const petals=[[64,392,0],[150,402,40],[232,396,-30],[318,404,70],[286,388,10],[118,410,-60],[352,392,20],[40,404,50]].map(([x,y,a],i)=>
    `<ellipse cx="${x}" cy="${y}" rx="5.5" ry="3.4" transform="rotate(${a} ${x} ${y})" fill="${i%3?c.flower:c.flower2}" opacity="${.65+(i%3)*.12}"/>`).join('');
  const rampai=Array.from({length:34},(_,i)=>{const a=(i*137.5)%360*Math.PI/180,r=6+((i*29)%22);const x=96+Math.cos(a)*r*1.5,y=352+Math.sin(a)*r*.42-((22-r)*.4);
    return i%3===0?`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${2.6+(i%4)*.5}" fill="${i%2?c.flower:c.flower2}"/>`
      :`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a*3)*9).toFixed(1)} ${(-3-Math.sin(a*2)*3).toFixed(1)}" stroke="${i%4?'#4f7a2e':'#7fa24a'}" stroke-width="1.6" stroke-linecap="round"/>`}).join('');
  const leaf=(x,y,a,s=1)=>`<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M0 0C-14 -6 -16 -24 0 -34C16 -24 14 -6 0 0Z" fill="${g('lf')}"/><path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M0 -2V-31M0 -12L-7 -18M0 -12L7 -18M0 -21L-5 -26M0 -21L5 -26" stroke="#c6d68a" stroke-opacity=".35" stroke-width=".8" fill="none"/>`;
  return `<svg class="gll-art${cls}" viewBox="24 86 360 354" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs>
    <radialGradient id="${u}lt" cx="22%" cy="12%" r="78%"><stop offset="0" stop-color="${c.glow}" stop-opacity=".55"/><stop offset=".45" stop-color="${c.glow}" stop-opacity=".14"/><stop offset="1" stop-color="${c.glow}" stop-opacity="0"/></radialGradient>
    <radialGradient id="${u}vg" cx="42%" cy="46%" r="70%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".78"/></radialGradient>
    <linearGradient id="${u}br" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="${c.brassHi}"/><stop offset=".28" stop-color="${c.brass}"/><stop offset=".7" stop-color="${c.brassLo}"/><stop offset="1" stop-color="#1a1208"/></linearGradient>
    <linearGradient id="${u}bt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c.brassHi}"/><stop offset=".5" stop-color="${c.brass}"/><stop offset="1" stop-color="${c.brassLo}"/></linearGradient>
    <radialGradient id="${u}cl" cx="34%" cy="30%" r="75%"><stop offset="0" stop-color="${c.clayHi}"/><stop offset=".5" stop-color="${c.clay}"/><stop offset="1" stop-color="#140a06"/></radialGradient>
    <linearGradient id="${u}tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.table}"/><stop offset="1" stop-color="#050302"/></linearGradient>
    <linearGradient id="${u}cf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c.clothHi}"/><stop offset=".55" stop-color="${c.cloth}"/><stop offset="1" stop-color="#0a0505"/></linearGradient>
    <radialGradient id="${u}bw" cx="35%" cy="25%" r="80%"><stop offset="0" stop-color="${c.bowlHi}"/><stop offset="1" stop-color="${c.bowl}"/></radialGradient>
    <linearGradient id="${u}lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ea24a"/><stop offset="1" stop-color="#1e3a16"/></linearGradient>
    <filter id="${u}tx" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .35  0 0 0 .22 0"/></filter>
  </defs>
  <rect width="400" height="440" fill="${c.bg}"/>
  <rect width="400" height="440" fill="${g('lt')}" class="gll-light"/>
  <rect y="318" width="400" height="122" fill="${g('tb')}"/><path d="M0 318H400" stroke="${c.glow}" stroke-opacity=".22"/>
  <g class="gll-obj">
    <path d="M150 316C200 312 300 318 400 314V440H180C170 400 150 360 150 316Z" fill="${g('cf')}"/>
    <path d="M168 334C210 330 300 336 400 332M174 346C214 342 300 348 400 344" stroke="${c.brass}" stroke-opacity=".55" stroke-width="2" stroke-dasharray="6 3" fill="none"/>
    <path d="M150 316C150 360 170 400 180 440" stroke="${c.brass}" stroke-opacity=".5" stroke-width="2.4" fill="none"/>
    <!-- kendi -->
    <ellipse cx="112" cy="316" rx="46" ry="7" fill="#000" opacity=".55"/>
    <path d="M100 172H124L126 196C162 206 172 236 168 266C164 296 142 314 112 314C82 314 60 296 56 266C52 236 62 206 98 196Z" fill="${g('cl')}"/>
    <path d="M96 168H128V176H96Z" fill="${c.clay}"/><path d="M96 168H128" stroke="${c.clayHi}" stroke-opacity=".7"/>
    <path d="M160 240C178 236 190 226 198 214L204 218C196 234 182 248 164 254Z" fill="${g('cl')}"/>
    <path d="M70 230C74 216 86 206 100 202" stroke="${c.glow}" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M62 262C70 258 80 256 92 257" stroke="#000" stroke-opacity=".25" stroke-width="1.4" fill="none"/>
    <!-- tepak sireh -->
    <ellipse cx="262" cy="362" rx="96" ry="10" fill="#000" opacity=".6"/>
    <path d="M176 300H348L338 360H186Z" fill="${g('br')}"/>
    <path d="M186 312H338M190 346H334" stroke="${c.brassLo}" stroke-width="1.2" opacity=".9"/>
    ${[0,1,2,3,4,5].map(i=>`<path d="M${204+i*22} 320q11 8 0 18q-11 -10 0 -18z" fill="none" stroke="${c.brassHi}" stroke-opacity="${.55-i*.07}" stroke-width="1.1"/>`).join('')}
    <path d="M170 292H354V302H170Z" fill="${g('bt')}"/><path d="M170 292H354" stroke="${c.brassHi}" stroke-width="1.4"/>
    <path d="M182 360L176 372H348L338 360" fill="${c.brassLo}"/>
    ${[[206,14],[248,17],[294,14]].map(([x,r])=>`<path d="M${x-r} 292C${x-r} ${292-r*1.4} ${x+r} ${292-r*1.4} ${x+r} 292Z" fill="${g('br')}"/><circle cx="${x}" cy="${292-r*1.05}" r="3" fill="${c.brassHi}"/><path d="M${x-r*.6} ${292-r*.7}q${r*.3} -${r*.4} ${r*.7} -${r*.5}" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" fill="none" stroke-linecap="round"/>`).join('')}
    ${leaf(330,292,38,1.05)}${leaf(342,300,70,.95)}${leaf(318,294,8,.85)}${leaf(356,318,104,.8)}
    <!-- bunga rampai -->
    <ellipse cx="96" cy="388" rx="54" ry="9" fill="#000" opacity=".6"/>
    <path d="M42 352C44 378 66 390 96 390C126 390 148 378 150 352Z" fill="${g('bw')}"/>
    <ellipse cx="96" cy="352" rx="54" ry="12" fill="#1a120c"/>
    <g>${rampai}</g>
    <path d="M48 356C52 372 66 382 84 386" stroke="#fff" stroke-opacity=".28" stroke-width="2" fill="none" stroke-linecap="round"/>
    <!-- melati sprig and loose petals -->
    <path d="M164 406C190 398 214 400 236 392" stroke="#3e5a26" stroke-width="1.6" fill="none"/>
    ${[[178,402],[200,398],[222,396],[238,390]].map(([x,y])=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-3.6" rx="2" ry="3.6" transform="rotate(${a})" fill="#f4efe2"/>`).join('')}<circle r="1.4" fill="#e8c86a"/></g>`).join('')}
    ${petals}
  </g>
  <rect width="400" height="440" fill="${g('vg')}"/>
  <rect width="400" height="440" filter="${g('tx')}" opacity=".5"/>
  <rect width="400" height="440" fill="#000" class="gll-dark"/>
  </svg>`};
const glFrame=(o,c,inner)=>`<div class="gll-frame"><div class="gll-can">${inner}</div><span class="gll-plq">${o.date?esc(fmtDate(o.date,o.lang)):''}</span></div>`;
const glNames=(n1,n2,tag,en)=>`<${tag} class="gll-names" style="--tl:${Math.max(6,String(n1).length,String(n2).length)}"><span>${esc(n1)}</span><i>${en?'and':'dan'}</i><span>${esc(n2)}</span></${tag}>`;
const glV=c=>`--glbg:${c.bg};--glglow:${c.glow};--glbr:${c.brass};--glbrhi:${c.brassHi};--glnm:${c.nm};--gllab:${c.lab}`;

FAMILY({key:'gelap',name:'Gelap Lukis',meaning:'A still life in the dark',
  blurb:'An old-master still life: a brass tepak sireh, a clay kendi and bunga rampai caught in window light, hung in a gilt frame.',
  fonts:{d:"'Spectral SC', serif",s:"'Gloock', serif",b:"'Spectral', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',c=th.c,tm=typeof timeRange==='function'?timeRange(o.start,o.end,o.lang):'';
    return `<section class="page pg-gelap" style="${glV(c)}"><div class="gll-fold">
      ${glFrame(o,c,glArt(c,' lit'))}
      <p class="gll-ev reveal">${ev(o,L)}</p><div class="reveal d1">${glNames(n1,n2,'h1',en)}</div>
      ${o.venue?`<p class="gll-ven reveal d2">${esc(o.venue)}</p>`:''}</div>
      <div class="gll-more">${o.bismillah?'<p class="gll-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}${o.hijri?`<p class="gll-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="gll-tm">${tm}</p>`:''}
        <a class="gll-btn" data-go="when" href="#">${en?'Date & venue':'Tarikh & tempat'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',c=th.c;
    return `<div class="cover cv-gelap" style="${glV(c)}">
      ${glFrame(o,c,glArt(c))}
      <div class="gll-head"><p class="gll-ev">${ev(o,L)}</p>${glNames(n1,n2,'p',en)}</div>
      <div class="gll-foot">${guest?`<p class="gll-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="gll-open" ${attr}>${en?'Open the card':'Buka Kad'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+glV(th.c);const sc=$('.scroller',el),pg=$('.pg-gelap',el);
    const fit=()=>{if(sc&&pg&&sc.clientHeight>300)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    const ph=$('.couple-ph.front',el),more=pg&&$('.gll-more',pg);if(ph&&more){more.prepend(ph);ph.classList.add('gll-ph')}
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // bg the dark room, glow the window light, cloth the runner, flower/flower2 the petals, clay the kendi, table the ledge
  themes:[
    {k:'tembaga',n:'Tembaga',desc:'Warm brass in a dark room',c:{show:1,ground:'#120d09',sheet:'#f6efe2',ink:'#2a2018',accent:'#7a4a1e',gold:'#b58a3e',pagefg:'#eadcc2',
      bg:'#1a130d',glow:'#f2d49a',cloth:'#5c1a1e',clothHi:'#8a2a2c',flower:'#c8404e',flower2:'#f0dcc8',clay:'#7a3e22',clayHi:'#c27a4a',table:'#2a1c12',bowl:'#2a2a30',bowlHi:'#8a8a94',brass:'#b88a36',brassHi:'#f4d88c',brassLo:'#5a3c12',nm:'#f2e2c2',lab:'#b09a78'}},
    {k:'zaitun',n:'Zaitun',desc:'Olive shadows, pink petals',c:{show:1,ground:'#121409',sheet:'#f4f1e4',ink:'#262818',accent:'#4a5a24',gold:'#a8944a',pagefg:'#e6e0c6',
      bg:'#1a1c10',glow:'#ecdca4',cloth:'#2e3e1e',clothHi:'#4e6430',flower:'#e8a0ae',flower2:'#f4e8d8',clay:'#6e4a28',clayHi:'#b8885a',table:'#22200f',bowl:'#3a3020',bowlHi:'#9a8a60',brass:'#b08c3a',brassHi:'#efd890',brassLo:'#544014',nm:'#efe6c8',lab:'#a8a07c'}},
    {k:'nila',n:'Nila',desc:'Indigo dark, white blooms',c:{show:1,ground:'#0b0f1a',sheet:'#f5f3ee',ink:'#1c2030',accent:'#2a3a6a',gold:'#b09a5c',pagefg:'#e2e2e6',
      bg:'#0f1424',glow:'#e6dcc0',cloth:'#1d2c58',clothHi:'#34488a',flower:'#ece6da',flower2:'#c8a0b8',clay:'#5a3a2a',clayHi:'#a07858',table:'#141828',bowl:'#20243a',bowlHi:'#8a90aa',brass:'#b0924a',brassHi:'#f0dc9e',brassLo:'#4e3c16',nm:'#eee8da',lab:'#a4a6b4'}},
    {k:'marun',n:'Marun',desc:'Maroon runner, marigold petals',c:{show:1,ground:'#160809',sheet:'#f8f0e8',ink:'#30181a',accent:'#7a1e2a',gold:'#b8884a',pagefg:'#eed8cc',
      bg:'#1e0c0e',glow:'#f2bf8e',cloth:'#6e1826',clothHi:'#a02a3a',flower:'#eeae3c',flower2:'#f6dcb0',clay:'#7a3a22',clayHi:'#c4784a',table:'#28120e',bowl:'#2c1a1a',bowlHi:'#9a7a6e',brass:'#bc8a3a',brassHi:'#f6d690',brassLo:'#5a3812',nm:'#f6e2cc',lab:'#b8968a'}},
    {k:'teh',n:'Teh Tarik',desc:'Milky light, tea browns',c:{show:1,ground:'#1a120c',sheet:'#f8f2e8',ink:'#33261c',accent:'#7a5232',gold:'#b8945a',pagefg:'#eee0cc',
      bg:'#21170f',glow:'#f6e2bc',cloth:'#7a5432',clothHi:'#a8784a',flower:'#c84452',flower2:'#f2e4cc',clay:'#6a3e24',clayHi:'#b47c52',table:'#2e2016',bowl:'#e6dccb',bowlHi:'#ffffff',brass:'#b88e44',brassHi:'#f4dc9a',brassLo:'#5a3e18',nm:'#f6e8d0',lab:'#b4a088'}},
    {k:'hijau',n:'Hijau Botol',desc:'Bottle-green room, blush petals',c:{show:1,ground:'#08120e',sheet:'#f2f2ea',ink:'#1a2620',accent:'#1e4a38',gold:'#a8944e',pagefg:'#dee6dc',
      bg:'#0d1813',glow:'#e4dcae',cloth:'#1c4836',clothHi:'#2e6a50',flower:'#eab0c0',flower2:'#f6ecdc',clay:'#6a4228',clayHi:'#b2805a',table:'#101c16',bowl:'#22302a',bowlHi:'#8aa096',brass:'#ae8e40',brassHi:'#eed894',brassLo:'#4e3c14',nm:'#ecead6',lab:'#9cac9e'}},
    {k:'perak',n:'Perak',desc:'Silver in cool grey light',c:{show:1,ground:'#16181c',sheet:'#f4f4f4',ink:'#24262c',accent:'#4a5060',gold:'#9aa0aa',pagefg:'#e4e6ea',
      bg:'#1c1e23',glow:'#e2e8f0',cloth:'#404858',clothHi:'#66708a',flower:'#d89aac',flower2:'#f4eef0',clay:'#5e4a40',clayHi:'#a08c80',table:'#22252b',bowl:'#2a2c34',bowlHi:'#a4a8b4',brass:'#9ea2aa',brassHi:'#f4f6fa',brassLo:'#40444c',nm:'#eceef2',lab:'#a4a8b0'}},
    {k:'koko',n:'Koko',desc:'Cocoa dark, gold light',c:{ground:'#140c08',sheet:'#f6efe6',ink:'#2e2018',accent:'#5a3a24',gold:'#b08c4a',pagefg:'#ead8c4',
      bg:'#1c120c',glow:'#f0cc90',cloth:'#4a2e1e',clothHi:'#74482e',flower:'#d8606a',flower2:'#f2dcc4',clay:'#6a3a20',clayHi:'#b27448',table:'#24180f',bowl:'#2a1e16',bowlHi:'#8a7460',brass:'#b6883a',brassHi:'#f2d48c',brassLo:'#563812',nm:'#f2e0c8',lab:'#ac9478'}},
  ]});
