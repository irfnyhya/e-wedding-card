/* pamor: a keris sheath made into a card. A carved kemuning wood warangka, its crescent crosspiece swept up at both ends
   and incised with awan larat, sits on a tall gandar that narrows to a rounded foot; a silver pendokok band is fitted
   round the lower sheath. Through a long window in the wood shows a plate of dark damascened steel, its pamor drawn in
   wavering silver lines, and on it the names in silver. The guest's name is incised on the crosspiece.
   Cover: tap "Buka Jemputan" on the silver band and the steel plate slides up out of the sheath.
   Page: the plate drawn out, standing on the sheath. Skin: dark steel cards with a silver hairline and a pamor edge. */
const pmF=n=>(+n).toFixed(1);
// damascened steel: a dark plate with silver layers that run together in one wavering flow, bunching and spreading
function pmSteel(c,seed,w,h){const R=rng(seed),p0=R()*6;let l='';
  const flow=(x0,y)=>10*Math.sin(y*.018+p0+x0*.02)+5*Math.sin(y*.051+x0*.06)+2.2*Math.sin(y*.13+x0*.3);
  for(let i=0;i<120;i++){const x0=-10+i/120*(w+20)+R()*2,op=(.12+R()*.45).toFixed(2),sw=(.3+R()*.6).toFixed(2);let d='';
    for(let y=-10;y<=h+10;y+=5)d+=(y===-10?'M':'L')+pmF(x0+flow(x0,y))+' '+y;
    l+=`<path d="${d}" fill="none" stroke="${c.pam}" stroke-opacity="${op}" stroke-width="${sw}"/>`}
  return `<svg ${NS} viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="${c.st1}"/><stop offset=".5" stop-color="${c.st2}"/><stop offset="1" stop-color="${c.st1}"/></linearGradient>
    <filter id="f" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".06 .02" numOctaves="2" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></defs>
    <rect width="${w}" height="${h}" fill="url(#g)"/><g filter="url(#f)">${l}</g></svg>`}
// kemuning wood: a golden ground with fine long grain and a soft flame figure
function pmWood(c,seed){return `<svg ${NS} viewBox="0 0 300 600" preserveAspectRatio="none"><filter id="w" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".5 .006" numOctaves="2" seed="${seed}"/>
    <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.6 0 0 0 -.62"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <filter id="v" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".02 .004" numOctaves="2" seed="${seed+4}"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.2 0 0 0 -.4"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <rect width="300" height="600" fill="${c.w1}"/><rect width="300" height="600" fill="${c.w2}" filter="url(#v)" opacity=".5"/><rect width="300" height="600" fill="${c.w2}" filter="url(#w)" opacity=".75"/></svg>`}
// the sheath outline in a 300x600 box: crosspiece (warangka) on top, the gandar below, the window cut through it
const PM_SHEATH='M8 60C30 70 70 64 96 54C120 46 132 40 150 40C168 40 180 46 204 54C230 64 270 70 292 60C296 76 286 98 262 108C250 113 246 116 244 122L248 132C252 146 254 160 254 176L250 500C250 552 206 590 150 590C94 590 50 552 50 500L46 176C46 160 48 146 52 132L56 122C54 116 50 113 38 108C14 98 4 76 8 60Z';
const PM_WAR='M8 60C30 70 70 64 96 54C120 46 132 40 150 40C168 40 180 46 204 54C230 64 270 70 292 60C296 76 286 98 262 108C236 118 196 116 150 116C104 116 64 118 38 108C14 98 4 76 8 60Z';
const PM_WIN='M70 150H230V480H70Z';
// carving on the crosspiece: scrolls cut into the wood, drawn as a dark groove with a light lip
function pmCarve(){const scroll=(x,y,s,m)=>`<path d="M0 0c8-10 24-10 28 0s-6 14-14 10-4-12 4-9" transform="translate(${x} ${y}) scale(${m*s} ${s})"/>`;
  const g=[scroll(20,76,.85,1),scroll(44,90,.7,1),scroll(280,76,.85,-1),scroll(256,90,.7,-1)].join('');
  return `<g fill="none" stroke-linecap="round"><g stroke="#fff" stroke-opacity=".35" stroke-width="1.6" transform="translate(.6 .9)">${g}</g><g stroke="#000" stroke-opacity=".55" stroke-width="1.2">${g}</g></g>`}
function pmLines(){return `<svg class="pmr-lines" viewBox="0 0 300 600" preserveAspectRatio="none" ${NS} aria-hidden="true">
  <path d="${PM_SHEATH}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1"/>
  <path d="M20 66C40 74 74 70 98 61C122 52 134 47 150 47C166 47 178 52 202 61C226 70 260 74 280 66" fill="none" stroke="#000" stroke-opacity=".3" stroke-width=".7"/>
  <path d="M30 96C56 104 80 104 100 112M270 96C244 104 220 104 200 112" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width=".7"/>
  ${pmCarve()}
  <rect x="65" y="145" width="170" height="340" rx="2" fill="none" stroke="#000" stroke-opacity=".55" stroke-width="1.4"/><rect x="61" y="141" width="178" height="348" rx="3" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width=".8"/>
  <path d="M150 128l6 7-6 7-6-7z" fill="#000" fill-opacity=".35"/><path d="M150 488l5 6-5 6-5-6z" fill="#000" fill-opacity=".35"/>
  <path d="M80 556C110 580 190 580 220 556" fill="none" stroke="#000" stroke-opacity=".3" stroke-width=".8"/></svg>`}
const pmCache={};
const pmUri=(k,fn)=>pmCache[k]||(pmCache[k]=K.uri(fn()));
const pmSeed=k=>[...k].reduce((a,ch)=>a+ch.charCodeAt(0),0)%83+5;
const pmVars=th=>{const c=th.c,k=th.id||'x',s=pmSeed(k);
  return `--st:${pmUri(k+'s',()=>pmSteel(c,s,200,600))};--wd:${pmUri(k+'w',()=>pmWood(c,s))};--msk:${K.uri(`<svg ${NS} viewBox="0 0 300 600" preserveAspectRatio="none"><path fill-rule="evenodd" d="${PM_SHEATH}${PM_WIN}"/></svg>`)};--war:${K.uri(`<svg ${NS} viewBox="0 36 300 84" preserveAspectRatio="none"><path d="${PM_WAR}"/></svg>`)};--w1:${c.w1};--w2:${c.w2};--sil:${c.sil};--pam:${c.pam};--st2:${c.st2}`};
const PM_BAND=K.uri(`<svg ${NS} viewBox="0 0 24 12"><path d="M0 6C6 0 6 12 12 6S18 0 24 6" fill="none" stroke="#000" stroke-width="1.2"/></svg>`);
FAMILY({key:'pamor',name:'Pamor',meaning:'Keris steel',
  blurb:'A carved kemuning wood keris sheath with a window onto dark damascened steel, the pamor waves in silver and the names in silver. The steel plate slides up out of the sheath.',
  fonts:{d:"'Cinzel', serif",s:"'Cormorant Garamond', serif",b:"'Cormorant Garamond', serif"},ms:1350,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-pamor" style="${pmVars(th)};--pmband:${PM_BAND}"><i class="pmr-ground"></i>
      <div class="pmr-pplate reveal"><i class="pmr-steel"></i>
        <p class="pmr-k kicker">${ev(o,L)}</p><i class="pmr-orn"></i>
        <h1 class="pmr-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <p class="pmr-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="pmr-hj">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="pmr-ven">${esc(o.venue)}</p>`:''}</div>
      <div class="pmr-pfoot reveal d1"><i class="pmr-wood"></i></div>
      <a class="pmr-pill reveal d2" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-pamor" style="${pmVars(th)};--pmband:${PM_BAND}"><i class="pmr-ground"></i>
      <div class="pmr-obj"><i class="pmr-shadow"></i><div class="pmr-plate"><i class="pmr-steel"></i></div>
        <div class="pmr-sheath"><i class="pmr-wood"></i>${pmLines()}</div>
        ${guest?`<p class="pmr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}
        <div class="pmr-band"><${tag} class="pmr-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>
      <div class="pmr-txt"><p class="pmr-k">${ev(o,L)}</p><i class="pmr-orn"></i><p class="pmr-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>
        <p class="pmr-d">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+pmVars(th)+`;--pmband:${PM_BAND}`;const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'emas',n:'Besi Emas',desc:'Grey steel and gold on kemuning wood',c:{ground:'#16171a',sheet:'#25272c',ink:'#ece6da',accent:'#e3c886',gold:'#c9a55a',pagefg:'#ece6da',st1:'#1c1e22',st2:'#3a3d44',pam:'#e9e4d6',sil:'#e3c886',w1:'#c99a45',w2:'#7a4f1c'}},
    {k:'kemuning',n:'Kemuning',desc:'Golden kemuning wood on warm cream',c:{ground:'#ede3d0',sheet:'#2b2a2a',ink:'#efe9df',accent:'#e6e2da',gold:'#a98a52',pagefg:'#3a2c1a',st1:'#232427',st2:'#44474e',pam:'#f1efe8',sil:'#e6e2da',w1:'#d9aa52',w2:'#8a5a1e'}},
    {k:'perak',n:'Hitam Perak',desc:'Black steel and silver on ebony',c:{ground:'#0e0e0f',sheet:'#1d1d20',ink:'#e8e8ea',accent:'#e8e8ec',gold:'#a9abb2',pagefg:'#e8e8ea',st1:'#121214',st2:'#2c2d31',pam:'#f2f2f4',sil:'#e8e8ec',w1:'#3a2c24',w2:'#120c09'}},
    {k:'gangsa',n:'Gangsa',desc:'Bronze-toned steel on sena wood',c:{ground:'#24170f',sheet:'#2c2420',ink:'#efe3d2',accent:'#e2b884',gold:'#b8864a',pagefg:'#efe3d2',st1:'#22201e',st2:'#463c34',pam:'#ecd3ad',sil:'#e2b884',w1:'#9a5a30',w2:'#4a2412'}},
    {k:'marun',n:'Marun',desc:'Steel and silver on an oxblood ground',c:{ground:'#3a1014',sheet:'#2a2224',ink:'#f1e6e2',accent:'#ead9cf',gold:'#c4a070',pagefg:'#f1e6e2',st1:'#1e1c1e',st2:'#3e3a3e',pam:'#efe6e2',sil:'#ead9cf',w1:'#7a2e24',w2:'#33100c'}},
    {k:'hutan',n:'Hutan',desc:'Steel and gold on a forest-green ground',c:{ground:'#12241c',sheet:'#222a26',ink:'#e8ece4',accent:'#dcc890',gold:'#b49a5a',pagefg:'#e8ece4',st1:'#1a1e1c',st2:'#373f3a',pam:'#e4e9de',sil:'#dcc890',w1:'#b5893e',w2:'#5c3a14'}},
    {k:'nila',n:'Nila',desc:'Blued steel and silver on navy',c:{ground:'#111a2e',sheet:'#1f2533',ink:'#e6eaf2',accent:'#d9e0ee',gold:'#a8b2c6',pagefg:'#e6eaf2',st1:'#161b26',st2:'#34405a',pam:'#e6ecf6',sil:'#d9e0ee',w1:'#a87a42',w2:'#4e2e12'}},
    {k:'gading',n:'Gading',desc:'Pale steel on ivory, kemuning wood',c:{ground:'#f1ebdf',sheet:'#2b2b2e',ink:'#f0ece4',accent:'#e9e4d8',gold:'#a59066',pagefg:'#2e2820',st1:'#34363c',st2:'#686c76',pam:'#f7f5f0',sil:'#ece8dc',w1:'#ead6ad',w2:'#a88552'}},
  ]});
