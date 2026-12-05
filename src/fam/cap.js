/* cap: a copper batik block (cap) resting on a length of cotton it has just printed. The cloth is dyed with the block's
   kawung motif standing out in cream, each impression a little off true the way a hand stamp lands, with the fine crackle of
   dye through the wax; a plain reserve in the middle, edged with a stamped pucuk rebung border, carries the names. The block
   itself lies tilted below it: soldered copper strips in the same motif, a turned wooden handle, a long soft shadow.
   Cover: tap "Buka Jemputan" and the block lifts off the cloth, then the cloth rolls away into the card.
   Page: the printed cloth with the reserve grown into the card.
   Skin: cream reserves edged with stamped triangles over the printed cloth, headings in Didone italic. */
needFont('Bodoni+Moda:ital,wght@0,400;0,500;1,400;1,500');
needFont('Jost:wght@300;400;500');
const cF=v=>(+v).toFixed(1);
// the motif, 64 units: four kawung petals pointing to the corners, a star at the heart, seeds and dots (isen-isen)
const C_MOTIF=(()=>{let s='';[[16,16,45],[48,16,-45],[16,48,-45],[48,48,45]].forEach(([x,y,a])=>{
    s+=`<ellipse cx="${x}" cy="${y}" rx="14.5" ry="8.2" transform="rotate(${a} ${x} ${y})"/><ellipse cx="${x}" cy="${y}" rx="9" ry="4.2" transform="rotate(${a} ${x} ${y})"/>`;
    s+=`<circle cx="${x}" cy="${y}" r="1.5" class="f"/>`});
  s+=`<path d="M32 23L34.6 29.4 41 32 34.6 34.6 32 41 29.4 34.6 23 32 29.4 29.4Z"/><circle cx="32" cy="32" r="1.6" class="f"/>`;
  [[0,0],[64,0],[0,64],[64,64]].forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y}" r="5"/><circle cx="${x}" cy="${y}" r="1.4" class="f"/>`);
  [[32,6],[32,58],[6,32],[58,32]].forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y}" r="1.2" class="f"/>`);
  return s})();
const C_TILE=K.uri(`<svg ${NS} viewBox="0 0 64 64"><g fill="none" stroke="#000" stroke-width="1.7">${C_MOTIF.replace(/class="f"/g,'fill="#000" stroke="none"')}</g></svg>`);
// the pucuk rebung border: a row of triangles with a line under them
const C_TUMPAL=K.uri(`<svg ${NS} viewBox="0 0 24 18"><path d="M1 16L12 2 23 16Z" fill="none" stroke="#000" stroke-width="1.5"/><path d="M6.5 16L12 9 17.5 16Z"/><path d="M0 17.2H24" stroke="#000" stroke-width="1.2"/></svg>`);
// hand-stamped impressions: 128-unit blocks of 2x2 motifs, each landing a touch off true
const cField=(cols,rows,seed)=>{const r=rng(seed);let s='';for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)
  s+=`<i style="left:${cF(i*128+(r()-.5)*2.4)}px;top:${cF(j*128+(r()-.5)*2.4)}px;transform:rotate(${cF((r()-.5)*1.1)}deg);opacity:${cF(.82+r()*.18)}"></i>`;return `<div class="cap-field" aria-hidden="true">${s}</div>`};
let cFC=null,cFP=null;
// the copper block from above: copper strips in the motif on a dark base, a copper rim, a turned wooden handle
let cN=0;
const cBlock=()=>{const u=++cN,m=C_MOTIF.replace(/class="f"/g,'class="cap-dot"');
  return `<svg class="cap-blk" viewBox="-14 -14 156 156" aria-hidden="true"><defs>
    <linearGradient id="cu${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3c79a"/><stop offset=".3" stop-color="#c77a43"/><stop offset=".6" stop-color="#e5a172"/><stop offset="1" stop-color="#7c3e1c"/></linearGradient>
    <linearGradient id="cw${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b3a22"/><stop offset=".3" stop-color="#b07c4c"/><stop offset=".55" stop-color="#d9a572"/><stop offset=".8" stop-color="#8a5a33"/><stop offset="1" stop-color="#3e2614"/></linearGradient>
    <radialGradient id="cb${u}" r=".75"><stop offset="0" stop-color="#3a2416"/><stop offset="1" stop-color="#120a05"/></radialGradient></defs>
    <rect x="-2" y="-2" width="132" height="132" rx="3" fill="url(#cb${u})"/>
    <g fill="none" stroke-linecap="round"><g stroke="#000" stroke-opacity=".6" stroke-width="2.8" transform="translate(1.2 1.6)">${[0,64].map(y=>[0,64].map(x=>`<g transform="translate(${x} ${y})">${m}</g>`).join('')).join('')}</g>
      <g stroke="url(#cu${u})" stroke-width="2.1">${[0,64].map(y=>[0,64].map(x=>`<g transform="translate(${x} ${y})">${m}</g>`).join('')).join('')}</g>
      <g stroke="#fff3df" stroke-opacity=".55" stroke-width=".55" transform="translate(-.5 -.6)">${[0,64].map(y=>[0,64].map(x=>`<g transform="translate(${x} ${y})">${m}</g>`).join('')).join('')}</g></g>
    <rect x="-3" y="-3" width="134" height="134" rx="3" fill="none" stroke="url(#cu${u})" stroke-width="5"/><rect x="-5.5" y="-5.5" width="139" height="139" rx="4" fill="none" stroke="#4a2410" stroke-opacity=".7" stroke-width="1"/>
    <g transform="translate(64 64) rotate(-38)"><rect x="-10" y="-60" width="20" height="120" rx="10" fill="#000" opacity=".35" transform="translate(7 9)"/>
      <path d="M-6-44v88M6-44v88" stroke="url(#cu${u})" stroke-width="3"/><rect x="-11" y="-52" width="22" height="104" rx="11" fill="url(#cw${u})" transform="rotate(90)"/>
      <rect x="-11" y="-52" width="22" height="104" rx="11" fill="none" stroke="#2e1a0c" stroke-opacity=".5" transform="rotate(90)"/>
      <path d="M-44-4.5H44M-40 3H40" stroke="#3e2614" stroke-opacity=".28" stroke-width=".7" fill="none"/><rect x="-36" y="-11.5" width="5" height="23" fill="url(#cu${u})" opacity=".9"/><rect x="31" y="-11.5" width="5" height="23" fill="url(#cu${u})" opacity=".9"/></g></svg>`};
const cV=c=>`--dye:${c.dye};--cloth:${c.cloth};--ctile:${C_TILE};--ctum:${C_TUMPAL}`;
FAMILY({key:'cap',name:'Batik Cap',meaning:'Copper batik block',
  blurb:'A copper batik block resting on the cotton it has just printed: a hand-stamped kawung field with a plain reserve for the names. The block lifts off and the cloth rolls away to open.',
  fonts:{d:"'Jost', sans-serif",s:"'Bodoni Moda', serif",b:"'Bodoni Moda', serif"},ms:1350,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-cap" style="${cV(th.c)}">${cFP||(cFP=cField(4,9,23))}<i class="cap-crk"></i>
      <div class="cap-res reveal"><i class="cap-tum t"></i><i class="cap-tum b"></i>
        ${o.bismillah?'<p class="cap-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <p class="cap-k kicker">${ev(o,L)}</p>
        <h1 class="cap-names">${esc(n1)}<i>&amp;</i>${esc(n2)}</h1>
        <p class="cap-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="cap-hj">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="cap-ven">${esc(o.venue)}</p>`:''}
        <a class="cap-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-cap" style="${cV(th.c)}"><div class="cap-cloth">${cFC||(cFC=cField(4,7,11))}<i class="cap-crk"></i><i class="cap-fold"></i>
        <div class="cap-cres"><i class="cap-tum t"></i><i class="cap-tum b"></i></div>
        <div class="cap-txt"><p class="cap-k">${ev(o,L)}</p><p class="cap-names">${esc(n1)}<i>&amp;</i>${esc(n2)}</p><p class="cap-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div>
        <div class="cap-sel">${guest?`<p class="cap-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="cap-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>
      <div class="cap-blkw">${cBlock()}</div></div>`},
  skin(el,o,th,L){K.cards(el);const c=th.c;el.style.setProperty('--dye',c.dye);el.style.setProperty('--cloth',c.cloth);el.style.setProperty('--ctile',C_TILE);el.style.setProperty('--ctum',C_TUMPAL);el.style.setProperty('--ctilec',K.uri(`<svg ${NS} viewBox="0 0 64 64"><g fill="none" stroke="${c.cloth}" stroke-opacity=".85" stroke-width="1.7">${C_MOTIF.replace(/class="f"/g,`fill="${c.cloth}" stroke="none"`)}</g></svg>`));
    const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'nila',n:'Nila',desc:'Indigo dye, cream wax lines',c:{ground:'#1f2d5c',sheet:'#f4ecda',ink:'#1f2440',accent:'#22306a',gold:'#b87a4a',pagefg:'#f4ecda',dye:'#1f2d5c',cloth:'#f1e8d4'}},
    {k:'soga',n:'Soga',desc:'Soga brown, the old Javanese dye',c:{ground:'#5e3719',sheet:'#f6ecd8',ink:'#3a2412',accent:'#6b3c18',gold:'#b8804a',pagefg:'#f6ecd8',dye:'#5e3719',cloth:'#f2e3c4'}},
    {k:'marun',n:'Marun',desc:'Maroon dye, ivory lines',c:{ground:'#5b1a24',sheet:'#f8eee2',ink:'#3a1a1e',accent:'#6e1d2a',gold:'#b8804a',pagefg:'#f8eee2',dye:'#5b1a24',cloth:'#f4e6d6'}},
    {k:'jed',n:'Jed',desc:'Jade green dye, pale celadon',c:{ground:'#1c5446',sheet:'#f1f2e6',ink:'#1d3029',accent:'#1c5446',gold:'#b8804a',pagefg:'#f1f2e6',dye:'#1c5446',cloth:'#ecefe0'}},
    {k:'kunyit',n:'Kunyit',desc:'Turmeric dye, cream lines',c:{ground:'#7e561a',sheet:'#fcf4de',ink:'#3e2a0e',accent:'#7a5214',gold:'#b8804a',pagefg:'#fcf4de',dye:'#7e561a',cloth:'#fbf1d6'}},
    {k:'ungu',n:'Ungu',desc:'Plum dye, blush lines',c:{ground:'#47203e',sheet:'#f8eef0',ink:'#341a2e',accent:'#57264b',gold:'#b8804a',pagefg:'#f8eef0',dye:'#47203e',cloth:'#f3e5e8'}},
    {k:'arang',n:'Arang',desc:'Charcoal dye, bone lines',c:{ground:'#29292c',sheet:'#f1ede4',ink:'#232326',accent:'#2b2b2e',gold:'#b8804a',pagefg:'#f1ede4',dye:'#29292c',cloth:'#ece6da'}},
    {k:'mawar',n:'Mawar',desc:'Rose dye, shell-pink lines',c:{ground:'#9c4a5e',sheet:'#fcf1f2',ink:'#3e2028',accent:'#8a3a4e',gold:'#b8804a',pagefg:'#fff6f6',dye:'#9c4a5e',cloth:'#fbedef'}},
  ]});
