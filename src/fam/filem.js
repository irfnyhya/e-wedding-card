/* filem (2026-12-10): Filem, the couple's own photos as a roll of medium-format film.
   Answers the trend for film-camera and scrapbook photo looks, made our own way:
   - a strip of square 120-film frames with backing-paper numbers on its edge, grain, a flash fall-off and a warm light leak;
   - the main frame carries the wedding date as an orange in-camera date stamp ('26 12 19);
   - the names are written in marker on a torn strip of paper tape stuck across the strip;
   - no photos yet? the frames show out-of-focus lights (bokeh) in the colourway's tones, never a stock face.
   Two layouts:  gulung  the strip runs down the cover at a slight tilt, the tape across its lower frame;
                 helai   the strip lies flat with one big frame, the tape over its corner, the wording typed below.
   Cover: tap "Buka Filem"; the strip winds on one frame and fades. Page: the big frame, the tape, the details typed
   as on a lab envelope, and a contact strip of the gallery photos.
   Skin: white contact-sheet cards, each with a sprocketed film edge on top and the heading numbered as a frame. */
needFont('Permanent+Marker');
needFont('IBM+Plex+Mono:wght@400;500;600');
const fC={};
const fLay=th=>th.c.lay||'gulung';
/* every usable photo: the couple photo first, then the gallery */
const fPhotos=o=>{const ok=p=>typeof couplePhotoOf==='function'?couplePhotoOf({couplePhoto:p}):'';const out=[];
  [o.couplePhoto,...(Array.isArray(o.photos)?o.photos:[])].forEach(p=>{const u=ok(p);if(u&&!out.includes(u))out.push(u)});return out};
/* the in-camera date stamp: 'YY M D */
const fStamp=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';return `'${String(d.getFullYear()).slice(2)} ${d.getMonth()+1} ${d.getDate()}`};
const fWhen=o=>o.date?esc(fmtDate(o.date,o.lang)):'';
/* grain: fractal noise, as a tile */
const fGrain=()=>fC.g||(fC.g=K.uri(`<svg ${NS} width="160" height="160"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1.6 -.4"/></filter><rect width="160" height="160" filter="url(#n)"/></svg>`));
/* the film edge for the skin: a dark band with sprocket-like perforations */
const fEdge=c=>{const k='e'+c.film+c.hole;return fC[k]||(fC[k]=K.uri(`<svg ${NS} width="26" height="22" viewBox="0 0 26 22"><rect width="26" height="22" fill="${c.film}"/><rect x="7" y="6" width="12" height="10" rx="2.4" fill="${c.hole}"/></svg>`))};
const fV=c=>`--fgr:${fGrain()};--fedge:${fEdge(c)};--ffilm:${c.film};--fhole:${c.hole};--frim:${c.rim};--fb1:${c.b1};--fb2:${c.b2};--fb3:${c.b3};--fbg:${c.bk};--ftape:${c.tape};--fmark:${c.mark};--fstamp:${c.stamp};--flab:${c.lab}`;
/* one frame: a photo, or soft out-of-focus lights placed by its index */
const fFrame=(src,i,cls='',stamp='')=>{const p=[[22,30,70,64,80,18],[70,26,28,70,60,80],[40,72,80,34,18,40],[62,60,24,28,84,70]][i%4];
  const inner=src?`<img src="${esc(src)}" alt="" decoding="async">`:`<i class="flm-bk" style="--a:${p[0]}% ${p[1]}%;--b:${p[2]}% ${p[3]}%;--c:${p[4]}% ${p[5]}%"></i>`;
  return `<span class="flm-fr${cls}${src?' has':''}"><span class="flm-im">${inner}</span>${stamp?`<span class="flm-stamp" aria-hidden="true">${stamp}</span>`:''}</span>`};
const fNo=(n,en)=>`<span class="flm-no"><b>${n}</b><i>&#9656;</i><b>${n}A</b></span>`;
const fTape=(n1,n2,tag)=>`<${tag} class="flm-tape" style="--fl:${Math.max(6,String(n1).length+String(n2).length+3)}"><span class="flm-names"><span>${esc(n1)}</span> <i>&amp;</i> <span>${esc(n2)}</span></span></${tag}>`;
const fStrip=(o,lay,at)=>{const ph=fPhotos(o),st=fStamp(o);
  const frames=at==='cv'&&lay==='gulung'?[ph[1],ph[0],ph[2]]:[ph[0]];
  const main=at==='cv'&&lay==='gulung'?1:0;
  return `<div class="flm-strip">${frames.map((s,i)=>`${fNo(11+i)}${fFrame(s,i,i===main?' main':'',i===main?st:'')}`).join('')}${fNo(11+frames.length)}
    <span class="flm-side">FILEM 400 &nbsp; ${o.lang==='en'?'SAFETY':'KESELAMATAN'} &nbsp; 120</span></div>`};
const fContact=o=>{const ph=fPhotos(o).slice(1,4);while(ph.length<3)ph.push('');
  return `<div class="flm-contact">${ph.map((s,i)=>fFrame(s,i+1)).join('')}</div>`};

FAMILY({key:'filem',name:'Filem',meaning:'Roll of film',
  blurb:'Your photos on a roll of medium-format film, with grain, a light leak and the date stamped in the corner.',
  fonts:{d:"'IBM Plex Mono', monospace",s:"'Permanent Marker', cursive",b:"'IBM Plex Mono', monospace"},ms:1200,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=fLay(th),tm=typeof timeRange==='function'?timeRange(o.start,o.end,o.lang):'';
    return `<section class="page pg-filem flm-${lay}" style="${fV(th.c)}"><div class="flm-fold">
      <div class="flm-hold reveal">${fStrip(o,'helai','pg')}</div>
      <div class="flm-tw reveal d1">${fTape(n1,n2,'h1')}</div>
      <div class="flm-env reveal d2"><p class="flm-ev">${ev(o,L)}</p><p class="flm-dt">${fWhen(o)}</p>${o.venue?`<p class="flm-vn">${esc(o.venue)}</p>`:''}</div>
      ${fContact(o)}</div>
      <div class="flm-more">${o.bismillah?'<p class="flm-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}${o.hijri?`<p class="flm-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="flm-tm">${tm}</p>`:''}
        <a class="flm-btn" data-go="when" href="#">${en?'Date & venue':'Tarikh & tempat'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=fLay(th);
    return `<div class="cover cv-filem flm-${lay}" style="${fV(th.c)}">
      <div class="flm-hold">${fStrip(o,lay,'cv')}</div>
      <div class="flm-tw">${fTape(n1,n2,'p')}</div>
      <div class="flm-cap"><p class="flm-ev">${ev(o,L)}</p><p class="flm-dt">${fWhen(o)}</p></div>
      <div class="flm-foot">${guest?`<p class="flm-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="flm-open" ${attr}>${en?'Wind on':'Buka Filem'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+fV(th.c);const sc=$('.scroller',el),pg=$('.pg-filem',el);
    // the couple's photo is already the big frame: no second copy
    if(pg&&fPhotos(o).length)$$('.couple-ph.front',el).forEach(f=>f.remove());
    const fit=()=>{if(sc&&pg&&sc.clientHeight>300)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // film/hole/rim = the film base, its perforations and the frame line; b1-b3/bk = the out-of-focus lights and their dark;
  // tape = the paper tape, mark = the marker on it; stamp = the date stamp; lab = the typed wording on the ground
  themes:[
    {k:'hitam',n:'Bilik Gelap',desc:'The roll on a darkroom black',c:{show:1,lay:'gulung',ground:'#151311',sheet:'#fbfaf6',ink:'#24211d',accent:'#2b2724',gold:'#e2742a',pagefg:'#efe9df',
      film:'#2a1f17',hole:'#151311',rim:'#0b0806',b1:'#f2a65a',b2:'#e05a4f',b3:'#f6d98c',bk:'#2b1a14',tape:'#efe4cb',mark:'#1b1a1a',stamp:'#ff8a2a',lab:'#d9d0c2'}},
    {k:'kertas',n:'Kertas Kontak',desc:'The roll on warm contact-sheet paper',c:{show:1,lay:'helai',ground:'#f1ece2',sheet:'#fffdf8',ink:'#2a2622',accent:'#3a332c',gold:'#d06a22',pagefg:'#2a2622',
      film:'#3a2a1c',hole:'#f1ece2',rim:'#1a120b',b1:'#f3b06a',b2:'#d9675a',b3:'#f7e2a2',bk:'#3a2a20',tape:'#f6efd9',mark:'#1d1c1c',stamp:'#ff7d1f',lab:'#4a433b'}},
    {k:'merah',n:'Lampu Merah',desc:'The roll under a red safelight',c:{show:1,lay:'helai',ground:'#3a0c0e',sheet:'#fdf8f4',ink:'#2c1a1a',accent:'#8a1d22',gold:'#ff9a4a',pagefg:'#f6e3dc',
      film:'#2a1410',hole:'#3a0c0e',rim:'#100404',b1:'#ff9e6a',b2:'#e8434a',b3:'#ffd2a0',bk:'#3a1210',tape:'#f2e2cf',mark:'#1c1414',stamp:'#ffa03a',lab:'#f0c9bc'}},
    {k:'pudar',n:'Pudar',desc:'Faded peach, the roll at a tilt',c:{show:1,lay:'gulung',ground:'#f3e2d6',sheet:'#fffaf6',ink:'#3a2a26',accent:'#a5483e',gold:'#d66c2c',pagefg:'#3e2824',
      film:'#4a3226',hole:'#f3e2d6',rim:'#22150f',b1:'#ffbf90',b2:'#f08a86',b3:'#fff0c2',bk:'#5a3a32',tape:'#fbf3e4',mark:'#2a1f1d',stamp:'#ff7a24',lab:'#5e443c'}},
    {k:'hijau',n:'Hijau Filem',desc:'Film-green tones, the roll lying flat',c:{show:1,lay:'helai',ground:'#1f2c25',sheet:'#fbfbf6',ink:'#20291f',accent:'#2f4a3a',gold:'#e8862e',pagefg:'#e6ece2',
      film:'#22201a',hole:'#1f2c25',rim:'#0c0e0a',b1:'#c9d97a',b2:'#e7a65a',b3:'#f4efc0',bk:'#1e2a20',tape:'#ece6cf',mark:'#1b1c1a',stamp:'#ff8f2e',lab:'#cdd6c6'}},
    {k:'senja',n:'Biru Senja',desc:'Dusk blue, the roll at a tilt',c:{show:1,lay:'gulung',ground:'#1d2638',sheet:'#fafaf8',ink:'#1f2433',accent:'#2f3d5e',gold:'#f08a3a',pagefg:'#e8ebf2',
      film:'#2b211b',hole:'#1d2638',rim:'#0c0a08',b1:'#f7a96a',b2:'#a98ae0',b3:'#ffd9a8',bk:'#1d2236',tape:'#efe7d4',mark:'#1a1a1e',stamp:'#ff8c33',lab:'#cdd3e2'}},
    {k:'sepia',n:'Sepia',desc:'Sepia paper, the roll lying flat',c:{show:1,lay:'helai',ground:'#e7d8bf',sheet:'#fffaf0',ink:'#33271c',accent:'#5e4128',gold:'#c4651f',pagefg:'#33271c',
      film:'#3b2a1b',hole:'#e7d8bf',rim:'#1b120a',b1:'#e8b77c',b2:'#c98a5a',b3:'#f5e3b6',bk:'#3e2c1e',tape:'#f8efdc',mark:'#211a14',stamp:'#f2731c',lab:'#4e3c2a'}},
    {k:'putih',n:'Putih',desc:'Clean white, the roll at a tilt',c:{lay:'gulung',ground:'#f7f6f3',sheet:'#ffffff',ink:'#222222',accent:'#2a2a2a',gold:'#e06d22',pagefg:'#222222',
      film:'#2a2420',hole:'#f7f6f3',rim:'#0c0a09',b1:'#f2b07a',b2:'#e8787a',b3:'#ffe6b2',bk:'#2e2826',tape:'#f3ecdc',mark:'#151515',stamp:'#ff7a1e',lab:'#444444'}},
  ]});
